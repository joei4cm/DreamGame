import { connect, invited, resume } from './network.js'
import { active } from './rules.js'

export function multiplayer(update) {
  const panel = document.createElement('dialog')
  panel.className = 'party'
  document.body.append(panel)
  let session,
    state,
    blocked = false,
    busy = false,
    chosen = null
  function show(title, html, buttons = []) {
    panel.innerHTML = '<h2>' + title + '</h2>' + html + '<div class="options"></div>'
    const actions = panel.querySelector('.options')
    for (const [label, handler] of buttons) {
      const b = document.createElement('button')
      b.className = 'primary'
      b.textContent = label
      b.onclick = handler
      actions.append(b)
    }
    if (!panel.open) panel.showModal()
  }
  function leave() {
    session?.close()
    history.replaceState(null, '', location.pathname + location.search)
    location.reload()
  }
  function confirmLeave() {
    show(
      session.host ? '解散房间？' : '退出房间？',
      session.host
        ? '所有玩家将断开，联机进度将丢失。'
        : '可以在当前标签页重新打开邀请链接，回到原座位。',
      [
        ['取消', roomPanel],
        ['确认退出', leave],
      ],
    )
  }
  const close = () => panel.close()
  function status(message, failed = false) {
    blocked = true
    show(
      '在线联机',
      '<p>' + message + '</p>',
      failed
        ? [
            ['重新连接', () => location.reload()],
            ['返回单机', leave],
          ]
        : [['取消', leave]],
    )
  }
  function accept(next) {
    const old = state

    busy = blocked = false
    state = next
    if (!next.game) return roomPanel()
    if (!old?.game || blockedView) {
      close()
      blockedView = false
    } else if (panel.open) roomPanel()
    update(next, old)
  }
  let blockedView = false
  function launch(config) {
    session = connect(config, accept, (...args) => {
      blockedView = true
      status(...args)
    })
  }
  function setup() {
    if (session) return roomPanel()
    const guest = !!invited()
    if (location.protocol === 'file:') {
      return show(
        '在线联机',
        '<p>请从网页版创建房间，分享给朋友。</p><p><a href="https://joei4cm.github.io/DreamGame/burgundy/">打开在线版</a></p>',
        [['关闭', close]],
      )
    }
    show(
      guest ? '加入好友房间' : '创建联机房间',
      `
      <label>领主昵称<input id="nick" maxlength="6" placeholder="最多 6 个字" autocomplete="off"></label>
      ${
        guest
          ? ''
          : `<label>对局人数<select id="limit"><option value="4">4 人</option><option value="3">3 人</option><option value="2">2 人</option></select></label>
      <p>分享链接，等好友到齐后开局。空位由 AI 补齐，开局后不再接受新玩家。</p>`
      }
      <p>通过 PeerJS 和 WebRTC 联机，参与者可能看到彼此的 IP 地址。请只邀请信任的朋友，房主需保持页面在线。</p>`,
      [
        [
          guest ? '加入房间' : '创建房间',
          () =>
            launch({
              name: panel.querySelector('#nick').value,
              limit: guest ? null : Number(panel.querySelector('#limit').value),
            }),
        ],
        ['返回单机', guest ? leave : close],
      ],
    )
  }
  function roomPanel() {
    if (!state || blocked) return
    const { game, seats, limit, id } = state
    const rows = Array.from({ length: limit }, (_, i) => {
      const s = seats[i]
      const role = s?.ai
        ? 'AI'
        : s?.online
          ? game?.setup && s.ready
            ? '已选址'
            : i === 0
              ? '房主'
              : '在线'
          : s
            ? '已离线'
            : '等待好友'
      return `<li><b>${i + 1}</b><strong>${s?.name || '空位'}${id === i ? ' · 你' : ''}</strong><span>${role}</span>${game && !game.over && id === 0 && s && !s.online && !s.ai ? '<button data-replace="' + i + '">改为 AI</button>' : ''}</li>`
    }).join('')
    const actions = []
    if (!game && id === 0) actions.push(['开始对局', () => session.start()])
    if (game) actions.push(['返回对局', close])
    actions.push([id === 0 ? '解散房间' : '退出房间', confirmLeave])
    show(
      '好友房间',
      `<ol>${rows}</ol>
     <div class="share"><input readonly aria-label="邀请链接"><button>复制链接</button></div>
     <p>${game ? '掉线后请用原标签页刷新重连。房主可将离线座位永久交给 AI。' : id === 0 ? '请等好友到齐再开始，剩余空位将由 AI 补齐。' : '已加入，正在等待房主开始对局。'}</p>`,
      actions,
    )
    const link = panel.querySelector('input')
    link.value = session.link
    link.onclick = () => link.select()
    panel.querySelector('.share button').onclick = async (e) => {
      const button = e.currentTarget
      try {
        await navigator.clipboard.writeText(session.link)
        button.textContent = '已复制'
      } catch {
        link.select()
        button.textContent = '请手动复制'
      }
    }
    for (const button of panel.querySelectorAll('[data-replace]')) {
      button.onclick = () =>
        show('交给 AI？', '该玩家将无法再加入本局。', [
          ['取消', roomPanel],
          ['确认接管', () => session.replace(Number(button.dataset.replace))],
        ])
    }
  }
  panel.oncancel = (e) => {
    if (session || invited()) e.preventDefault()
    if (state?.game && !blocked) close()
  }
  return {
    init() {
      if (invited()) {
        const previous = resume()
        if (previous) launch({ name: previous.name, restore: previous })
        else setup()
      }
    },
    open: setup,
    get online() {
      return !!state?.game
    },
    get me() {
      return state?.id ?? 0
    },
    get seats() {
      return state?.seats
    },
    get chosen() {
      return chosen
    },
    get label() {
      return session ? '好友房间' : '在线联机'
    },
    canPlay() {
      if (!state?.game) return !session
      if (blocked || busy) return false
      return state.game.setup ? !state.seats[state.id].ready : active(state.game).id === state.id
    },
    submit(index, discard, site) {
      if (!this.canPlay()) return
      if (state.game.setup) chosen = site
      busy = true
      session.move({ index, discard, version: state.version })
    },
  }
}
