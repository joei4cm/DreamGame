import { withNames } from '../languages/display.js'
import { Peer, util } from 'peerjs'
import { newRoom, nickname, begin, join, replaceOffline, snapshot, applyAction, playAI } from './room.js'

const randomID = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (x) => x.toString(16).padStart(2, '0')).join('')
export const invited = () => location.hash.match(/^#room=([a-f0-9]{32})$/)?.[1]
function cache(id, record) {
  try {
    const key = 'jaffa.room.v1.' + id
    if (record === null) sessionStorage.removeItem(key)
    else if (record) sessionStorage.setItem(key, JSON.stringify(record))
    else return JSON.parse(sessionStorage.getItem(key))
  } catch {}
}
export const resume = () => invited() && cache(invited())

// Only loopback builds explicitly launched with ?signal=local use the test server.
const loopback =
  ['localhost', '127.0.0.1'].includes(location.hostname) &&
  new URLSearchParams(location.search).get('signal') === 'local'
const rtc = {
  ...util.defaultConfig,
  iceServers: util.defaultConfig.iceServers.map((server) => {
    if (!Array.isArray(server.urls)) return server
    return {
      ...server,
      urls: server.urls.flatMap((url) =>
        url.startsWith('turn:') ? [url, url + '?transport=tcp'] : [url],
      ),
    }
  }),
}
const options = loopback
  ? {
      host: location.hostname,
      port: 9100,
      path: '/signal',
      secure: false,
      config: {
        iceServers: [
          { urls: 'turn:127.0.0.1:3499?transport=tcp', username: 'test', credential: 'local' },
        ],
      },
    }
  : { config: rtc }

export function connect({ name, limit, restore, rounds = 1 }, receiveState, onStatus) {
  const onState = withNames(receiveState)
  const id = limit ? randomID() : invited()
  const hostID = 'jaffa1-' + id
  const room = limit ? newRoom(name, limit, { rounds }) : restore?.room
  const token = restore?.token ?? randomID()
  if (room) for (const s of room.seats.slice(1)) s.online = false
  history.replaceState(null, '', '#room=' + id)
  const save = () => cache(id, room ? { room } : { token, name })
  save()
  let peer,
    upstream,
    stopped = false,
    retry,
    timeout,
    aiTimer,
    attempt = 0
  const clients = new Map()
  function send(c, data) {
    if (c?.open) c.send(JSON.stringify(data))
  }
  function receive(c, callback) {
    let seen = Date.now()
    const beat = setInterval(() => {
      if (stopped || Date.now() - seen > 22000) {
        clearInterval(beat)
        c.close()
      } else if (c.open) c.send('ping')
    }, 4500)
    c.on('close', () => clearInterval(beat))
    c.on('data', (raw) => {
      if (stopped || typeof raw !== 'string' || raw.length > 150000) return
      seen = Date.now()
      if (raw === 'ping') {
        if (c.open) c.send('pong')
        return
      }
      if (raw === 'pong') return
      let msg
      try {
        msg = JSON.parse(raw, (_, value) => {
          if (typeof value === 'string' && /[<>&"']/.test(value)) throw Error('Invalid text')
          return value
        })
      } catch {
        return
      }
      if (msg && typeof msg === 'object') callback(msg)
    })
  }
  function broadcast() {
    if (stopped) return
    save()
    for (const [i, c] of clients) send(c, snapshot(room, i))
    // Isolate UI state from future host mutations, like a remote browser.
    onState(structuredClone(snapshot(room, 0)))
    clearTimeout(aiTimer)
    const g = room.game
    if (g && g.phase === 'play' && room.seats[g.turn].ai)
      aiTimer = setTimeout(() => {
        if (playAI(room)) broadcast()
      }, delay(g))
  }
  function hostConnection(c) {
    let seat = -1
    const expire = setTimeout(() => {
      if (seat < 0) c.close()
    }, 15000)
    receive(c, (msg) => {
      if (msg.leave) {
        c.close()
        return
      }
      if (seat < 0) {
        seat = join(room, msg.token, msg.name)
        if (msg.leave) {
          c.close()
          return
        }
        if (seat < 0) {
          send(c, { rejected: true })
          setTimeout(() => c.close(), 600)
          return
        }
        clearTimeout(expire)
        const old = clients.get(seat)
        clients.set(seat, c)
        old?.close()
        broadcast()
      } else if (clients.get(seat) === c) {
        if (applyAction(room, seat, msg)) broadcast()
        else send(c, snapshot(room, seat))
      }
    })
    function leave() {
      clearTimeout(expire)
      if (clients.get(seat) !== c || stopped) return
      clients.delete(seat)
      room.seats[seat].online = false
      if (peer) broadcast()
    }
    c.on('close', leave)
    c.on('error', leave)
  }
  function disconnect() {
    clearTimeout(timeout)
    clearTimeout(retry)
    clearTimeout(aiTimer)
    const previous = peer
    peer = upstream = null
    if (room) {
      for (const seat of clients.keys()) room.seats[seat].online = false
      clients.clear()
    }
    previous?.destroy()
  }
  function reconnect() {
    if (stopped || retry) return
    clearTimeout(timeout)
    if (attempt++ >= 4) {
      onStatus('连接中断，请检查网络和房主页面后重试。', true)
      return
    }
    onStatus('连接中断，正在重连…')
    retry = setTimeout(() => {
      retry = null
      open()
    }, 2200)
  }
  function open() {
    disconnect()
    if (stopped) return
    const p = (peer = new Peer(room ? hostID : 'dg-guest-' + randomID(), options))
    timeout = setTimeout(reconnect, 18000)
    p.on('open', () => {
      if (stopped || peer !== p) return
      if (room) {
        clearTimeout(timeout)
        attempt = 0
        broadcast()
        return
      }
      const c = (upstream = p.connect(hostID, { reliable: true }))
      c.on('open', () => send(c, { token, name: nickname(name) }))
      receive(c, (state) => {
        if (c !== upstream) return
        // Remote strings are displayed in tooltips, action history and score tables.
        if (!state.rejected && !Array.isArray(state.seats)) return
        if (state.rejected) {
          stopped = true
          disconnect()
          onStatus('房间已满或对局已经开始。请联系房主重新邀请。', true)
          return
        }
        clearTimeout(timeout)
        attempt = 0
        onState(state)
      })
      c.on('close', () => {
        if (upstream === c) reconnect()
      })
      c.on('error', () => {
        if (upstream === c) reconnect()
      })
    })
    p.on('connection', (c) => {
      if (room && peer === p) hostConnection(c)
      else c.close()
    })
    p.on('disconnected', () => {
      if (peer === p && !stopped) {
        // Keep healthy WebRTC channels alive while restoring signaling.
        setTimeout(() => {
          if (peer === p && !p.destroyed && p.disconnected) p.reconnect()
        }, 2500)
      }
    })
    p.on('error', (err) => {
      if (peer !== p || stopped) return
      if (room && (err.type === 'webrtc' || err.type === 'peer-unavailable')) return
      if (!room && upstream?.open && err.type === 'network') return
      reconnect()
    })
  }
  onStatus(room ? '正在创建房间…' : '正在连接房主…')
  window.addEventListener('pagehide', () => {
    send(upstream, { leave: true })
    stopped = true
    disconnect()
  })
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) location.reload()
  })
  open()
  return {
    host: !!room,
    link: location.href,
    start() {
      if (room) {
        begin(room)
        broadcast()
      }
    },
    replace(i) {
      if (room) {
        replaceOffline(room, i)
        broadcast()
      }
    },
    move(packet) {
      if (room) {
        applyAction(room, 0, packet)
        broadcast()
      } else if (upstream?.open) send(upstream, packet)
      else reconnect()
    },
    close() {
      send(upstream, { leave: true })
      stopped = true
      clearTimeout(aiTimer)
      disconnect()
      if (room) cache(id, null)
    },
  }
}
function delay() {
  return 1300
}
const key = 'jaffa.local.v1'
export function saved() {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}
export function local({ name, limit, humans = 1, rounds = 1, record }, onState) {
  const room = record || newRoom(name, limit, { rounds })
  if (!record) {
    for (let i = 1; i < Math.min(limit, humans); i++)
      room.seats.push({ name: '玩家' + (i + 1), online: true })
    begin(room)
  }
  let timer,
    stopped = false,
    seat = 0
  function emit() {
    if (stopped) return
    clearTimeout(timer)
    const g = room.game,
      bot = g.phase === 'play' && room.seats[g.turn].ai
    if (!bot) seat = g.phase === 'play' ? g.turn : 0
    try {
      if (g.phase === 'end') localStorage.removeItem(key)
      else localStorage.setItem(key, JSON.stringify(room))
    } catch {}
    onState(structuredClone(snapshot(room, seat)))
    if (bot)
      timer = setTimeout(() => {
        if (playAI(room)) emit()
      }, delay())
  }
  queueMicrotask(emit)
  return {
    host: true,
    link: '',
    move(packet) {
      if (!stopped && applyAction(room, seat, packet)) emit()
    },
    close() {
      stopped = true
      clearTimeout(timer)
    },
  }
}
