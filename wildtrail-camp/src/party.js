import { capacity, checkedPose, pose, campKey, validCode, revision, validSky } from './circle.js';

const randomID = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) => n.toString(16).padStart(2, '0')).join('');
const options =
  ['127.0.0.1', 'localhost'].includes(location.hostname) &&
  new URLSearchParams(location.search).get('signal') === 'local'
    ? { host: location.hostname, port: 9078, path: '/', secure: false, config: { iceServers: [] } }
    : {};

// The host owns a single revision stream. Concurrent edits are rejected and
// resynced rather than replayed on a different plot or a different building.
export function createParty({ state, apply, validLayout, change, toast }) {
  const peers = new Map();
  let peer,
    code,
    up,
    role = 'solo',
    status = '',
    timer,
    deadline,
    retry,
    saved,
    rev = 0,
    slot = 0,
    waveUntil = 0;
  let members = [],
    attempt = 0,
    waiting = false,
    generation = 0;
  const me = () => pose(state(), performance.now() < waveUntil);
  const emit = (c, obj) => {
    if (c?.open) c.send(obj);
  };
  const layout = () => ({ kind: 'layout', rev, layout: state().campBuild });
  const broadcast = (data) => {
    for (const c of peers.keys()) emit(c, data);
  };
  const setStatus = (s) => {
    status = s;
    change();
  };
  function checkpoint() {
    try {
      localStorage.setItem(campKey, JSON.stringify(state().campBuild));
    } catch {
      toast('共建存档空间不足');
    }
  }
  function accept(packet, c) {
    const edit = revision(state().campBuild, rev, packet, apply);
    if (!edit) {
      if (c) emit(c, { ...layout(), failed: true });
      else toast('位置已变化，请重新放置');
      return false;
    }
    rev = edit.rev;
    state().campBuild = edit.layout;
    checkpoint();
    broadcast({ ...layout(), author: c ? peers.get(c)?.slot : 0 });
    return true;
  }
  function submit(command) {
    if (role === 'host') return accept({ command, rev });
    if (!up?.open || waiting) {
      toast('请等待营地同步');
      return false;
    }
    waiting = true;
    emit(up, { kind: 'edit', rev, command });
    return true;
  }
  function closePeer() {
    generation++;
    clearInterval(timer);
    clearTimeout(deadline);
    clearTimeout(retry);
    const old = peer;
    peer = null;
    up = null;
    peers.clear();
    members = [];
    waiting = false;
    old?.destroy();
  }
  function leave(message = '') {
    if (role === 'host') broadcast({ kind: 'end' });
    closePeer();
    if (saved) Object.assign(state(), saved);
    saved = null;
    role = 'solo';
    slot = rev = attempt = 0;
    code = null;
    if (location.hash.startsWith('#camp='))
      history.replaceState(null, '', location.pathname + location.search);
    setStatus(message);
    if (message) toast(message);
  }
  function capture() {
    const { campBuild, day, time, weatherIdx, weatherTimer } = state();
    saved = { campBuild: campBuild || [] };
    if (role !== 'host') Object.assign(saved, { day, time, weatherIdx, weatherTimer });
  }
  function frame() {
    if (role === 'host') {
      const { time, day, weatherIdx, weatherTimer } = state();
      const roster = [{ ...me(), slot: 0 }];
      for (const { slot, info } of peers.values()) if (info) roster.push({ ...info, slot });
      const changed = members.length !== roster.length;
      members = roster;
      broadcast({ kind: 'frame', roster, time, day, weatherIdx, weatherTimer });
      if (changed) change();
    } else if (role === 'guest') emit(up, { kind: 'pose', data: me() });
  }
  function admit(c, p) {
    if (role !== 'host' || peers.size >= capacity - 1) {
      c.on('open', () => {
        emit(c, { kind: 'full' });
        setTimeout(() => c.close(), 500);
      });
      return;
    }
    const id = [1, 2, 3].find((i) => ![...peers.values()].some((v) => v.slot === i));
    const entry = { slot: id, info: null };
    peers.set(c, entry);
    const remove = () => {
      if (peers.delete(c)) frame();
    };
    c.on('close', remove);
    c.on('error', () => {
      remove();
      c.close();
    });
    const expire = setTimeout(() => {
      if (!entry.info) {
        remove();
        c.close();
      }
    }, 15000);
    c.on('open', () => {
      if (p !== peer || !peers.has(c)) return c.close();
      emit(c, { ...layout(), kind: 'welcome', slot: id });
    });
    c.on('data', (msg) => {
      if (p !== peer || !peers.has(c)) return;
      if (msg?.kind === 'pose') {
        const info = checkedPose(msg.data);
        if (!info) return;
        if (!entry.info) {
          clearTimeout(expire);
          toast('新伙伴加入了营地');
        }
        entry.info = info;
      } else if (msg?.kind === 'edit' && entry.info) accept(msg, c);
    });
  }
  function handle(msg) {
    if (!msg) return;
    if (msg.kind === 'full') return leave('营地已满');
    if (msg.kind === 'end') return leave('房主已结束露营');
    if (msg.kind === 'welcome' || msg.kind === 'layout') {
      if (
        !Number.isSafeInteger(msg.rev) ||
        msg.rev < 0 ||
        !Array.isArray(msg.layout) ||
        !validLayout(msg.layout)
      )
        return leave('营地数据无效');
      if (msg.kind === 'welcome') {
        if (![1, 2, 3].includes(msg.slot)) return leave('营地数据无效');
        if (!saved) capture();
        clearTimeout(deadline);
        attempt = 0;
        slot = msg.slot;
        role = 'guest';
        history.replaceState(null, '', location.pathname + location.search + '#camp=' + code);
        toast('已加入共建营地');
      } else if (role !== 'guest') return;
      if (msg.failed || msg.author === slot) waiting = false;
      if (msg.failed) toast('位置已变化，请重新放置');
      state().campBuild = msg.layout;
      rev = msg.rev;
      if (msg.kind === 'welcome') {
        frame();
        setStatus('');
      }
    } else if (
      role === 'guest' &&
      msg.kind === 'frame' &&
      validSky(msg) &&
      Array.isArray(msg.roster) &&
      msg.roster.length <= capacity
    ) {
      const roster = [];
      for (const item of msg.roster) {
        const info = checkedPose(item);
        if (info && [0, 1, 2, 3].includes(item.slot)) roster.push({ ...info, slot: item.slot });
      }
      const changed = members.length !== roster.length;
      members = roster;
      const { time, day, weatherIdx, weatherTimer } = msg;
      Object.assign(state(), { time, day, weatherIdx, weatherTimer });
      if (changed) change();
    }
  }
  async function connect(host) {
    closePeer();
    const ticket = generation;
    let Peer;
    try {
      ({ Peer } = await import('peerjs'));
    } catch {
      if (ticket === generation) leave('连接未成功，请重试');
      return;
    }
    if (ticket !== generation) return;
    if (!window.RTCPeerConnection) return leave('浏览器不支持联机');
    const p = (peer = new Peer('wt2-' + (host ? code : randomID()), options));
    function lost() {
      if (peer !== p) return;
      closePeer();
      if (!host && attempt++ < 2) {
        role = 'joining';
        setStatus('正在重连…');
        retry = setTimeout(() => connect(false), 1200 * attempt);
      } else leave('连接未成功，请重试');
    }
    deadline = setTimeout(lost, 14000);
    p.on('error', (e) => {
      if (peer !== p) return;
      if (role === 'host' && ['webrtc', 'peer-unavailable'].includes(e.type)) return;
      lost();
    });
    p.on('disconnected', () => {
      if (peer === p && !p.destroyed && p.disconnected) p.reconnect();
    });
    p.on('connection', (c) => {
      if (p === peer && host) admit(c, p);
      else c.close();
    });
    p.on('open', () => {
      if (p !== peer || role === 'host' || up) return;
      timer = setInterval(frame, 110);
      if (host) {
        clearTimeout(deadline);
        role = 'host';
        capture();
        let old;
        try {
          old = JSON.parse(localStorage.getItem(campKey));
        } catch {}
        state().campBuild = Array.isArray(old) && validLayout(old) ? old : [...saved.campBuild];
        checkpoint();
        frame();
        setStatus('');
      } else {
        const c = (up = p.connect('wt2-' + code, { reliable: true, serialization: 'json' }));
        c.on('close', lost);
        c.on('error', lost);
        c.on('data', (msg) => {
          if (peer === p) handle(msg);
        });
      }
    });
  }
  function start(id) {
    if (role !== 'solo' || (id && !validCode(id))) return;
    code = id || randomID();
    role = id ? 'joining' : 'creating';
    setStatus('正在连接…');
    connect(!id);
  }
  return {
    get role() {
      return role;
    },
    get status() {
      return status;
    },
    get code() {
      return code;
    },
    get members() {
      return members;
    },
    get slot() {
      return slot;
    },
    get active() {
      return role !== 'solo';
    },
    get remote() {
      return role === 'guest' || role === 'joining';
    },
    get waving() {
      return performance.now() < waveUntil;
    },
    wave() {
      waveUntil = performance.now() + 2300;
      frame();
    },
    start,
    leave,
    submit,
    forSave() {
      return saved ? { ...state(), ...saved } : state();
    },
  };
}
