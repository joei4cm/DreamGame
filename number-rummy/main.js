import { points, number, color, wild, palette, ranks, ai, inspect, meld } from './rules.js'
import { connect, invited, resume, local, saved } from './network.js'
import { switcher, stamp, emblem, theme, sceneTo, gallery } from './theme.js'
import { unlock, clack, sound, toggle, setTheme } from './sound.js'
import { sizeBoard, toggleFit, fitControl } from './board-fit.js'
setTheme(theme)
const $ = (s) => document.querySelector(s)
const app = $('#app'),
  modal = $('#modal')
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
const suit = ['♦', '●', '▲', '✦'],
  colors = ['珊瑚', '靛蓝', '蜜橙', '墨绿']
const esc = (s) => String(s).replace(/[<>&"']/g, '')
const signed = (x) => (x > 0 ? '+' + x : x)
const btn = (id, label, cls = '', disabled = false) =>
  '<button data-act="' +
  id +
  '" class="' +
  cls +
  '" ' +
  (disabled ? 'disabled' : '') +
  '>' +
  label +
  '</button>'
let state,
  g,
  seat,
  session,
  localMode = false,
  pass = false,
  curtain = false
let draft = [],
  rack = [],
  picked = new Set(),
  undo = [],
  order = palette,
  arrangements = [],
  noticeTimer,
  scene = 'menu',
  drawn = null
let name = '旅人',
  limit = 2,
  rounds = 1,
  mode = invited() ? 'join' : 'ai',
  connectionText = ''
const musicTitle = () => ({
  coast: '白帆', israel: '石巷霍拉', sakura: '樱吹雪', fjord: '雪线', nile: '金色河岸',
})[theme]
const mine = () => g?.phase === 'play' && seat === g.turn && !curtain
const label = (i) => esc(state.seats[i].name)
const delta = () => draft.flat().filter((id) => g.hands[seat].includes(id))
const locked = (i) => !g.opened[seat] && i < g.table.length
const title = (id) => (wild(id) ? '百搭' : colors[color(id)] + number(id))
function tile(id, interactive = true, extra = '') {
  const joker = wild(id)
  const cls = 'tile ' + (joker ? 'wild' : 'c' + color(id)) + ' ' + extra
  const inner =
    '<span class="num">' +
    (joker ? '✹' : number(id)) +
    '</span><i>' +
    (joker ? '✦' : suit[color(id)]) +
    '</i>'
  return interactive
    ? '<button data-tile="' +
        id +
        '" class="' +
        cls +
        '" aria-label="' +
        title(id) +
        '" aria-pressed="' +
        picked.has(id) +
        '">' +
        inner +
        '</button>'
    : '<span class="' + cls + '">' + inner + '</span>'
}
const sample = (ids) => ids.map((id) => tile(id, false)).join('')
const logo = '<span class="brand"><i>' + emblem + '</i> 海风拉密</span>'
const utilities = (compact = true) =>
  switcher(compact) +
  btn('sound', ['静音', '音效', '乐声'][sound], 'quiet') +
  btn('guide', '玩法', 'quiet')
function toast(text) {
  const n = $('#toast')
  n.textContent = text
  n.classList.add('in')
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => n.classList.remove('in'), 2600)
}
function show(html) {
  modal.innerHTML = html
  if (!modal.open) modal.showModal()
}
function guide() {
  show(
    '<h2>第一次入座</h2><h3>同色连续，或同点不同色</h3><div class="examples">' +
      sample([7, 8, 9]) +
      '<span>或</span>' +
      sample([10, 23, 36]) +
      '</div><p>两套四色 1–13 和两张太阳百搭。每人 14 张，先出完获胜。顺子不跨 13，每组至少三张。百搭可代任意牌，歧义取较高组分。</p><h3>第一手需要 30 点</h3><p>点选或拖动手牌到空处，另选几张可再建一组。第一手只能用自己的牌，几组点数可以相加。凑不齐就摸一张，轮到下家。</p><h3>破冰后自由拆搭</h3><p>把选牌拖到目标组，或点组旁的加号。加号变金色表示合并后这组有效。拖到桌边可自动滚动。点桌上的牌也能选中它，允许拆组、重排、替换百搭。原桌牌必须全部留在有效牌组里，每轮至少出一张手牌。选回本轮的牌可放回架上。整理只改变顺序。电脑按 Ctrl + Z 撤步，Ctrl + Enter 暂放或确认。</p><h3>结算</h3><p>手牌按牌面扣分，百搭扣 30。赢家收下所有扣分。无牌可摸时可以过牌，一圈无人出牌则按剩余点数最低者获胜，其余人只扣与最低分之差。并列时平分，余数从本局先手起按座次分。多局累计最高获胜。</p>' +
      btn('dismiss', '知道了', 'primary wide'),
  )
}
function lobby() {
  scene = 'menu'
  const joining = mode === 'join'
  const option = (key, v, label, ok) => btn(key + v, label, ok ? 'on' : '')
  const record = saved()
  app.innerHTML =
    '<div class="home"><header><a href="../">‹ 游戏大厅</a><div>' +
    utilities(false) +
    '</div></header>' +
    '<div class="mast"><div>' +
    stamp +
    '</div><h1>海风拉密</h1><b>数 字 牌 桌　 /　 N U M B E R　 R U M M Y</b></div>' +
    '<div class="glint" aria-hidden="true"></div><div class="welcome"><div class="sample rack">' +
    sample([10, 23, 36, 49]) +
    '<span class="gap"></span>' +
    sample([4, 5, 104, 7, 8]) +
    '</div>' +
    '<div class="options">' +
    (joining
      ? '<h2>朋友邀你入座</h2>'
      : '<div class="switch">' +
        ['人机对战', '同机轮流', '联机邀友']
          .map((v, i) => option('mode:', i, v, ['ai', 'pass', 'host'][i] === mode))
          .join('') +
        '</div>' +
        '<div class="setup"><div><b>人数</b>' +
        [2, 3, 4].map((n) => option('count:', n, n + ' 人', n === limit)).join('') +
        '</div><div><b>赛制</b>' +
        [1, 3, 5].map((n) => option('round:', n, n + ' 局', n === rounds)).join('') +
        '</div></div>') +
    (joining || mode === 'host'
      ? '<input id="name" maxlength="8" placeholder="你的昵称" value="' +
        esc(name) +
        '" aria-label="昵称">'
      : '') +
    '<p class="sub">' +
    {
      ai: '与 ' + (limit - 1) + ' 名牌友切磋　·　每次行动自动存档',
      pass: '交接设备前自动盖住手牌，私密轮流出牌',
      host: '把房间链接发给朋友，空位开局时由电脑补齐',
      join: '在同一张牌桌上碰面，联机需要房主在线',
    }[mode] +
    '</p>' +
    btn(
      'start',
      { ai: '发牌入座', pass: '开始轮流', host: '创建房间', join: '进入房间' }[mode] + '　⟶',
      'primary wide',
    ) +
    (joining
      ? btn('leave', '返回我的牌桌', 'link')
      : record
        ? btn('continue', '继续上次 · ' + record.limit + '人桌　第 ' + record.game.round + ' 局', 'link')
        : '') +
    '</div></div></div>'
}
function launch(record = null, restore = null) {
  session?.close()
  state = g = null
  seat = null
  modal.close()
  localMode = !restore && (mode === 'ai' || mode === 'pass')
  pass = localMode && (record ? record.seats.every((s) => !s.ai) : mode === 'pass')
  curtain = false
  order = palette
  if (localMode) {
    session = local({ name: '玩家1', limit, rounds, humans: pass ? limit : 1, record }, update)
  } else {
    scene = 'lounge'
    session = connect(
      { name: restore?.name || name, limit: mode === 'host' && !restore ? limit : 0, rounds, restore },
      update,
      status,
    )
  }
}
function status(message, error) {
  connectionText = message
  if (g && !error) {
    toast(message)
    return
  }
  app.innerHTML =
    '<div class="center"><div class="floating-tools">' +
    utilities() +
    '</div><section class="panel"><h2>' +
    esc(message) +
    '</h2>' +
    (error ? btn('retry', '重新连接', 'primary') : '') +
    btn('leave', '离开', 'link') +
    '</section></div>'
}
function lounge() {
  scene = 'lounge'
  const link = esc(session.link)
  app.innerHTML =
    '<div class="center"><div class="floating-tools">' +
    utilities() +
    '</div><section class="panel"><div class="eyebrow">私人牌局</div><h2>等待牌友</h2><p>' +
    state.limit +
    ' 人桌　共 ' +
    state.options.rounds +
    ' 局</p>' +
    '<div class="seating">' +
    Array.from(
      { length: state.limit },
      (_, i) =>
        '<div class="seat"><i>' +
        (i + 1) +
        '</i><b>' +
        (state.seats[i]?.online ? label(i) : '等待入座') +
        '</b><small>' +
        (i === 0 ? '房主' : i === seat ? '你' : '') +
        '</small></div>',
    ).join('') +
    '</div>' +
    '<input id="invite" readonly aria-label="邀请链接" value="' +
    link +
    '">' +
    btn('copy', '复制邀请链接', 'wide') +
    (session.host
      ? '<p>开局后空位由电脑补齐。请保持此页面在线。</p>' + btn('deal', '开始发牌', 'primary wide')
      : '<p>请等房主发牌</p>') +
    btn('leave', '离开房间', 'link') +
    '</section></div>'
}
function leave() {
  clearOverlays()
  modal.close()
  session?.close()
  session = null
  state = g = null
  curtain = false
  history.replaceState(null, '', location.pathname + location.search)
  mode = 'ai'
  lobby()
}
function resetDraft() {
  draft = g.table.map((row) => row.slice())
  const hand = g.hands[seat],
    arranged = arrangements[seat]
  rack = arranged
    ? arranged.filter((id) => hand.includes(id)).concat(hand.filter((id) => !arranged.includes(id)))
    : hand.slice().sort(order)
  undo = []
  picked.clear()
}
function clearOverlays() {
  clearTimeout(noticeTimer)
  $('#toast').classList.remove('in')
  for (const fly of document.querySelectorAll('.fly')) fly.remove()
}
function update(next) {
  if (!next?.seats || !Number.isInteger(next.seat) || !next.seats[next.seat]) return
  const old = state,
    before = g
  state = next
  g = next.game
  seat = next.seat
  if (!g) {
    lounge()
    return
  }
  const fresh = !before || before.round !== g.round
  const changed = fresh || old.revision !== next.revision
  if (changed) {
    if (fresh) arrangements = []
    clearDrag()
    clearOverlays()
    if (fresh || g.last?.id === seat || pass) {
      drawn =
        !pass && !fresh && g.last?.kind === 'draw' && g.last.id === seat ? g.hands[seat].at(-1) : null
    }
    resetDraft()
    curtain = pass && g.phase === 'play'
    if (modal.open) modal.close()
  }
  if (g.phase !== 'play') {
    end()
    return
  }
  if (curtain) {
    cover()
    return
  }
  scene = 'game'
  render(changed ? (fresh ? 'deal' : 'turn') : '')
}
function cover() {
  scene = 'cover'
  if (g.last) clack(g.last.put?.length || 1, g.last.kind === 'open', g.last.kind)
  app.innerHTML =
    '<div class="center"><div class="floating-tools">' +
    utilities() +
    '</div><section class="panel"><div class="eyebrow">第 ' +
    g.round +
    ' 局 · 交接牌架</div><h2>请交给 ' +
    label(seat) +
    '</h2><p>手牌已盖好。由下一位玩家亲自揭开。</p>' +
    btn('reveal', '查看我的手牌', 'primary wide') +
    '</section></div>'
}
function move(a) {
  if (a.kind !== 'next' && arrangements[seat]) arrangements[seat] = rack.slice()
  session.move({ revision: state.revision, action: a })
}
function seatCard(s, i) {
  return (
    '<div class="seat ' +
    (i === g.turn ? 'active' : '') +
    '"><i>' +
    (i + 1) +
    '</i><div><b>' +
    label(i) +
    (i === seat ? ' · 我' : s.ai ? ' · AI' : '') +
    '</b><small>' +
    (s.online || s.ai ? (g.opened[i] ? '已破冰' : '未破冰') : '离线') +
    '　' +
    (i === seat ? g.hands[i].length : g.hands[i]) +
    ' 张</small></div><strong>' +
    signed(g.totals[i]) +
    '</strong>' +
    (!localMode && session.host && !s.online && !s.ai ? btn('replace:' + i, '托管', 'tiny') : '') +
    '</div>'
  )
}
function eventLine() {
  const e = g.last
  if (!e) return '开局 · 每人十四张，先出完获胜'
  return (
    label(e.id) +
    '　' +
    {
      draw: '摸了一张',
      pass: '过牌',
      play: '打出 ' + e.put?.length + ' 张',
      open: '破冰 ' + e.value + ' 点 · ' + e.put?.length + ' 张',
    }[e.kind]
  )
}
function groupView(row, i) {
  const fixed = locked(i),
    valid = meld(row)
  const target = mine() && !fixed && picked.size && [...picked].some((id) => !row.includes(id))
  const fits = target && meld([...new Set([...row, ...picked])])
  const cls = (fixed ? 'fixed' : valid ? 'valid' : 'invalid') + (fits ? ' fits' : '')
  return (
    '<div class="group ' +
    cls +
    '" data-row="' +
    i +
    '">' +
    row.map((id) => tile(id, true, g.last?.put?.includes(id) ? 'recent' : '')).join('') +
    (target
      ? '<button type="button" data-act="add:' +
        i +
        '" class="add" aria-label="加入第' +
        (i + 1) +
        '组">+</button>'
      : '') +
    (valid && !fixed && row.some((id) => g.hands[seat].includes(id))
      ? '<small class="badge">' + valid.value + ' 点</small>'
      : '') +
    '</div>'
  )
}
function progress() {
  if (!mine())
    return (
      label(g.turn) +
      (state.seats[g.turn].ai || state.seats[g.turn].online ? ' 正在思考…' : ' 离线，等待重连')
    )
  const opening = !g.opened[seat],
    result = inspect(g, draft),
    n = delta().length
  if (picked.size)
    return (
      '已选 ' +
      picked.size +
      ' 张　·　' +
      (meld([...picked])?.value || [...picked].reduce((s, id) => s + (wild(id) ? 0 : number(id)), 0)) +
      ' 点'
    )
  if (!undo.length) return opening ? '破冰需要 30 点' : '可拆搭桌牌'
  return result.error || (opening ? '破冰 ' + result.value + ' 点' : '打出 ' + n + ' 张')
}
function render(animation = '', focusCard = null) {
  if (scene !== 'game') return
  const prev = animation ? positions() : new Map(),
    offset = $('.board')?.scrollTop || 0,
    slide = $('.tray')?.scrollTop || 0
  for (const old of document.querySelectorAll('.fly')) old.remove()
  const active = mine()
  const allow = active && !inspect(g, draft).error
  const clean = !undo.length || JSON.stringify(draft) === JSON.stringify(g.table)
  const tableCount = draft.flat().length
  const canReturn = active && [...picked].some((id) => g.hands[seat].includes(id) && !rack.includes(id))
  const deck = btn(
    'draw',
    '<span class="back">' +
      emblem +
      '</span><span>' +
      (g.pool ? '摸牌' : '过牌') +
      ' <strong>' +
      g.pool +
      '</strong></span>',
    'deck',
    !active || !clean,
  )
  app.innerHTML =
    '<div class="match"><header>' +
    btn('pause', '‹ 牌局', 'quiet') +
    logo +
    '<span class="round">第 ' +
    g.round +
    ' / ' +
    g.rounds +
    ' 局</span><div>' +
    btn('scores', '记分', 'quiet') +
    utilities() +
    '</div></header>' +
    '<div class="seats">' +
    state.seats.map(seatCard).join('') +
    '</div>' +
    '<div class="desk"><div class="marker"><b>' +
    (active ? '轮到你' : label(g.turn) + ' 的回合') +
    '</b><span>' +
    eventLine() +
    '</span><span>桌面 ' +
    tableCount +
    ' 张</span>' +
    (tableCount ? fitControl() : '') + '</div>' +
    '<div class="board" data-drop="new"><div class="groups">' +
    draft.map(groupView).join('') +
    (!draft.length
      ? '<div class="empty"><i>' +
        emblem +
        '</i><b>' +
        (active ? '把牌放到这里' : '等待第一组牌') +
        '</b><small>同色顺子　/　异色同点　·　至少三张</small></div>'
      : '') +
    '</div></div></div>' +
    '<div class="hand"><div class="tools"><b class="' +
    (allow ? 'ready' : '') +
    '">' +
    progress() +
    '</b><div>' +
    btn('undo', '撤步', 'compact', !active || !undo.length) +
    btn('reset', '重置', 'compact', !active || !undo.length) +
    btn('help', '提示', 'compact', !active) +
    btn('sort', order === palette ? '按点数' : '按颜色', 'compact') +
    '</div></div>' +
    '<div class="playzone">' +
    deck +
    '<div class="tray" data-drop="return" style="--perrow:' +
    Math.min(17, Math.max(14, rack.length)) +
    ';--half:' +
    Math.min(9, Math.max(7, Math.ceil(rack.length / 2))) +
    '"><div class="rack">' +
    rack.map((id) => tile(id, true, id === drawn ? 'drawn' : '')).join('') +
    '</div></div>' +
    '<div class="actions">' +
    (active && picked.size
      ? btn('new', meld([...picked]) ? '成组' : '暂放', 'smallGold') +
        (canReturn ? btn('return', '收回', 'compact') : '')
      : btn(
          'submit',
          '出牌 <small>' + (allow ? '确认' : '余 ' + rack.length + ' 张') + '</small>',
          'primary',
          !allow,
        )) +
    '</div></div></div></div>'
  sizeBoard($('.board'), draft)
  $('.board').scrollTop = offset
  $('.tray').scrollTop = slide
  if (focusCard !== null) {
    const el = app.querySelector('[data-tile="' + focusCard + '"]')
    if (el) el.scrollIntoView({ block: 'nearest' })
  }
  if (animation === 'turn' && g.last?.kind === 'draw' && g.last.id === seat)
    app.querySelector('.drawn')?.scrollIntoView({ block: 'nearest' })
  if (animation === 'turn' && g.last?.put)
    $('[data-tile="' + g.last.put.at(-1) + '"]')?.scrollIntoView({ block: 'nearest' })
  animate(prev, animation)
}
function positions() {
  return new Map(
    [...document.querySelectorAll('[data-tile]')].map((n) => [
      +n.dataset.tile,
      n.getBoundingClientRect(),
    ]),
  )
}
function animate(prev, kind) {
  if (kind === 'deal') clack(11, false, 'deal')
  if (kind === 'turn') clack(g.last?.put?.length || 1, g.last?.kind === 'open', g.last?.kind)
  if (!motion || !kind) return
  const deck = $('.deck').getBoundingClientRect()
  const source = g.last
    ? document.querySelectorAll('.seats .seat')[g.last.id]?.getBoundingClientRect()
    : null
  const cards = [...app.querySelectorAll('[data-tile]')].map((n) => [n, n.getBoundingClientRect()])
  const boardRect = $('.board').getBoundingClientRect(),
    trayRect = $('.tray').getBoundingClientRect()
  let index = 0
  for (const [n, to] of cards) {
    const id = +n.dataset.tile
    let from = prev.get(id)
    if (!from && kind === 'turn' && g.last?.put?.includes(id)) from = source
    const deal = !from && (kind === 'turn' || kind === 'deal') && n.closest('.tray')
    if (deal) from = deck
    if (!from) continue
    const viewport = n.closest('.board') ? boardRect : trayRect
    if (to.y + to.height <= viewport.top || to.y >= viewport.bottom) continue
    const dx = from.x - to.x + (from.width - to.width) / 2,
      dy = from.y - to.y + (from.height - to.height) / 2
    if (Math.abs(dx) + Math.abs(dy) < 1) continue
    // A temporary overlay can fly across the board without clipping against scroll panels.
    const ghost = n.cloneNode(true)
    ghost.removeAttribute('data-tile')
    ghost.classList.add('fly')
    Object.assign(ghost.style, {
      width: to.width + 'px',
      height: to.height + 'px',
      left: to.x + 'px',
      top: to.y + 'px',
      '--tile': to.width + 'px',
    })
    ghost.style.setProperty('--tile', to.width + 'px')
    ghost.setAttribute('aria-hidden', 'true')
    ghost.tabIndex = -1
    if (deal) {
      const verso = document.createElement('span')
      verso.className = 'verso'
      verso.innerHTML = emblem
      ghost.append(verso)
      ghost.classList.add('flip')
    }
    document.body.append(ghost)
    n.style.opacity = '0'
    const end = n.getAttribute('aria-pressed') === 'true' ? 'translateY(-8px)' : 'none'
    ghost
      .animate(
        [
          {
            transform:
              'translate(' +
              dx +
              'px,' +
              dy +
              'px) rotate(' +
              -dx * 0.013 +
              'deg) rotateY(' +
              (deal ? 180 : 0) +
              'deg) scale(.95)',
          },
          {
            transform:
              'translate(' +
              dx * 0.44 +
              'px,' +
              (dy * 0.44 - 30) +
              'px) rotateX(-20deg) rotateY(' +
              (deal ? 62 : 0) +
              'deg) scale(1.14)',
            offset: 0.45,
          },
          { transform: 'translateY(2px) rotateX(3deg) scale(.985)', offset: 0.91 },
          { transform: end },
        ],
        {
          duration: kind ? 425 : 255,
          delay: kind === 'deal' ? index++ * 27 : 0,
          easing: 'cubic-bezier(.24,.72,.28,1)',
          fill: 'backwards',
        },
      )
      .finished.then(() => {
        ghost.remove()
        n.style.opacity = ''
      })
  }
  if (kind === 'turn' && g.last?.kind === 'draw' && g.last.id !== seat && source) {
    const back = $('.back').cloneNode(true)
    back.classList.add('fly')
    Object.assign(back.style, { left: deck.x + 'px', top: deck.y + 'px' })
    document.body.append(back)
    back
      .animate(
        [
          { transform: 'rotate(-8deg)' },
          {
            transform:
              'translate(' +
              (source.x - deck.x) +
              'px,' +
              (source.y - deck.y) +
              'px) rotate(160deg) scale(.4)',
          },
        ],
        { duration: 510, easing: 'ease-out' },
      )
      .finished.then(() => back.remove())
  }
}
function remember() {
  if (undo.length >= 60) undo.shift()
  undo.push({ draft, rack, arrangement: arrangements[seat] })
}
function editable(id) {
  return mine() && (rack.includes(id) || draft.some((row, i) => row.includes(id) && !locked(i)))
}
function choose(id) {
  if (!editable(id)) {
    toast(mine() ? '先用自己手牌破冰，下一轮再拆桌牌' : '请等自己的回合')
    return
  }
  const selected = !picked.has(id)
  if (!selected) picked.delete(id)
  else picked.add(id)
  clack(1, false, wild(id) ? 'joker' : undefined)
  const focus =
    document.activeElement?.matches('[data-tile]') && document.activeElement.matches(':focus-visible')
  render()
  const n = app.querySelector('[data-tile="' + id + '"]')
  if (focus) n?.focus({ preventScroll: true })
  if (n && motion)
    n.animate(
      [
        { transform: selected ? 'translateY(0)' : 'translateY(-8px)' },
        { transform: getComputedStyle(n).transform },
      ],
      { duration: 150, easing: 'ease-out' },
    )
}
function place(target, index = -1) {
  if (!mine() || !picked.size) return
  const row = [...picked]
  if (!row.every(editable)) return
  if (target === 'add' && (locked(index) || !draft[index])) return invalid('破冰前不能改动其他牌组')
  if (target === 'return' && row.some((id) => !g.hands[seat].includes(id)))
    return invalid('原桌牌不能收回牌架')
  if (target === 'return' && picked.has(index)) {
    picked.clear()
    render()
    return
  }
  remember()
  const result = draft.map((list) => list.filter((id) => !picked.has(id)))
  let next = rack.filter((id) => !picked.has(id))
  if (target === 'return') {
    const at = next.indexOf(index)
    next.splice(at < 0 ? next.length : at, 0, ...row)
    arrangements[seat] = next.concat(g.hands[seat].filter((id) => !next.includes(id)))
  } else if (target === 'new') result.push(row)
  else result[index] = result[index].concat(row)
  draft = result.filter((a) => a.length).map((a) => meld(a)?.group || a)
  rack = next
  picked.clear()
  if (!meld(row) && row.length < 3 && target === 'new') toast('继续加牌，满三张才能出牌')
  clack(row.length)
  render('place', row.at(-1))
}
function invalid(message) {
  clack(1, false, 'invalid')
  render()
  toast(message)
}
function hint() {
  if (!mine()) return
  const play = ai(g)
  if (!play || play.kind === 'draw') {
    toast('暂未找到可行出法，可摸一张再等机会')
    return
  }
  remember()
  picked.clear()
  const result = inspect(g, play.table)
  draft = play.table
  rack = result.hand.sort(order)
  clack(result.put.length, false, 'hint')
  render('place', result.put.at(-1))
  toast('试摆 ' + result.put.length + ' 张　·　确认出牌或撤步')
}
function ledger() {
  return (
    '<div class="ledger"><table><thead><tr><th>牌手</th>' +
    g.history.map((_, i) => '<th>第' + (i + 1) + '局</th>').join('') +
    '<th>总分</th></tr></thead><tbody>' +
    state.seats
      .map(
        (s, i) =>
          '<tr><th>' +
          label(i) +
          '</th>' +
          g.history
            .map(
              (h) =>
                '<td class="' +
                (h.winners.includes(i) ? 'won' : '') +
                '">' +
                signed(h.diff[i]) +
                '</td>',
            )
            .join('') +
          '<td>' +
          signed(g.totals[i]) +
          '</td></tr>',
      )
      .join('') +
    '</tbody></table></div>'
  )
}
function end() {
  scene = 'result'
  const final = g.phase === 'end',
    last = g.history.at(-1)
  const leaders = g.totals.flatMap((t, i) => (t === Math.max(...g.totals) ? [label(i)] : []))
  const again = localMode ? btn('again', '再开一桌', 'primary') : btn('leave', '返回大厅', 'primary')
  app.innerHTML =
    '<div class="center"><div class="floating-tools">' +
    utilities() +
    '</div><section class="panel results"><div class="eyebrow">第 ' +
    g.round +
    ' 局　·　' +
    (last.empty ? '清空牌架' : '牌池已空，最少余点胜') +
    '</div><h2>' +
    last.winners.map(label).join(' · ') +
    ' 胜出</h2>' +
    ledger() +
    '<div class="hands">' +
    g.hands
      .map(
        (hand, i) =>
          '<div><p>' + label(i) + '　·　余 ' + points(hand) + ' 点</p>' + sample(hand) + '</div>',
      )
      .join('') +
    '</div>' +
    (final
      ? '<h3>总冠军　' + leaders.join(' · ') + '</h3>' + again
      : session.host
        ? btn('next', '进入第 ' + (g.round + 1) + ' 局', 'primary')
        : '<p>等待房主开始下一局</p>') +
    (final && !localMode ? '' : btn('leave', '退出', 'link')) +
    '</section></div>'
  clack(3, true, 'win')
  if (motion)
    for (let i = 0; i < 56; i++) {
      const piece = document.createElement('i')
      piece.className = 'confetti'
      piece.style.left = Math.random() * 100 + 'vw'
      piece.style.background = ['#ef9159', '#f8ca6a', '#9adbc9', '#fbe4aa'][i % 4]
      document.body.append(piece)
      piece
        .animate(
          [
            { transform: 'translateY(-6vh)' },
            { transform: 'translateY(108vh) rotateX(890deg) rotate(560deg)' },
          ],
          { duration: 1450 + Math.random() * 1650, delay: Math.random() * 700, fill: 'backwards' },
        )
        .finished.then(() => piece.remove())
    }
}
let drag = null,
  ignore = 0
function clearDrag() {
  if (drag?.scrollId) cancelAnimationFrame(drag.scrollId)
  drag?.clone?.remove()
  document.querySelectorAll('.lifting').forEach((el) => el.classList.remove('lifting'))
  $('.hot')?.classList.remove('hot')
  drag = null
}
// Keep distant groups reachable on small screens while holding a tile.
function edgeScroll() {
  if (!drag?.clone) return
  const { x, y } = drag
  const target = document.elementFromPoint(x, y)?.closest('.board,.tray')
  if (target && target.scrollHeight > target.clientHeight) {
    const bounds = target.getBoundingClientRect()
    const edge = Math.min(43, bounds.height * 0.18)
    const n = Math.max(0, y - bounds.bottom + edge) - Math.max(0, bounds.top + edge - y)
    if (n) target.scrollTop += n * 0.22
  }
  drag.scrollId = requestAnimationFrame(edgeScroll)
}
app.addEventListener('pointerdown', (e) => {
  unlock()
  const el = e.target.closest('[data-tile]')
  if (!el || !mine() || !editable(+el.dataset.tile) || e.button !== 0 || drag) return
  drag = { id: +el.dataset.tile, startX: e.clientX, startY: e.clientY, pid: e.pointerId, node: el }
})
addEventListener('pointermove', (e) => {
  if (!drag || drag.pid !== e.pointerId) return
  if (!drag.clone) {
    if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < 8) return
    if (!picked.has(drag.id)) picked.add(drag.id)
    const clone = document.createElement('div')
    clone.className = 'drag'
    clone.innerHTML =
      sample([...picked].slice(0, 4)) + (picked.size > 4 ? '<b>+' + (picked.size - 4) + '</b>' : '')
    for (const id of picked) app.querySelector('[data-tile="' + id + '"]')?.classList.add('lifting')
    drag.scrollId = requestAnimationFrame(edgeScroll)
    document.body.append(clone)
    drag.clone = clone
  }
  drag.x = e.clientX
  drag.y = e.clientY
  drag.clone.style.left = e.clientX + 'px'
  drag.clone.style.top = e.clientY + 'px'
  $('.hot')?.classList.remove('hot')
  document
    .elementFromPoint(e.clientX, e.clientY)
    ?.closest('[data-row],[data-drop]')
    ?.classList.add('hot')
})
addEventListener('pointerup', (e) => {
  if (!drag || drag.pid !== e.pointerId) return
  if (!drag.clone) {
    clearDrag()
    return
  }
  const el = document.elementFromPoint(e.clientX, e.clientY)
  const group = el?.closest('[data-row]'),
    drop = el?.closest('[data-drop]')
  ignore = performance.now() + 180
  clearDrag()
  if (group) place('add', +group.dataset.row)
  else if (drop) place(drop.dataset.drop, +(el.closest('[data-tile]')?.dataset.tile ?? -1))
  else render()
})
addEventListener('pointercancel', clearDrag)
addEventListener('blur', clearDrag)
document.addEventListener('input', (e) => {
  if (e.target.id === 'name') name = esc(e.target.value)
})
document.addEventListener('click', async (e) => {
  if (performance.now() < ignore) return
  unlock()
  const card = e.target.closest('[data-tile]')
  if (card) return choose(+card.dataset.tile)
  const button = e.target.closest('[data-act]')
  if (!button) {
    if (e.target.classList.contains('board') || e.target.classList.contains('groups')) place('new')
    return
  }
  const [key, idx] = button.dataset.act.split(':'),
    i = Number(idx)
  if (key === 'fit') {
    toggleFit($('.board'))
    button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') !== 'true')
    return toast(button.getAttribute('aria-pressed') === 'true' ? '自动适配牌桌' : '原始牌面大小')
  }
  if (key === 'themes') {
    show(gallery() + btn('dismiss', '返回', 'link'))
    modal.querySelector('[aria-pressed="true"]').focus()
    return
  }
  if (key === 'scenery') {
    modal.close()
    const next = idx
    if (next === theme) return
    sceneTo(next)
    setTheme(next)
    if (motion) {
      const panel = $('.home,.match,.panel')
      panel?.animate([{ filter: 'brightness(.83)' }, { filter: 'brightness(1)' }], { duration: 410 })
    }
    if (sound === 2) toast('乐曲　《' + musicTitle() + '》')
    return
  }
  if (key === 'guide') return guide()
  if (key === 'sound') {
    toggle()
    button.textContent = ['静音', '音效', '乐声'][sound]
    return toast(['已静音', '牌桌音效', '《' + musicTitle() + '》与牌桌音效'][sound])
  }
  if (key === 'mode') {
    mode = ['ai', 'pass', 'host'][i]
    return lobby()
  }
  if (key === 'count') {
    limit = i
    return lobby()
  }
  if (key === 'round') {
    rounds = i
    return lobby()
  }
  if (key === 'start') return launch()
  if (key === 'continue') return launch(saved())
  if (key === 'retry') return launch(null, resume())
  if (key === 'leave') return leave()
  if (key === 'dismiss') return modal.close()
  if (key === 'copy') {
    try {
      await navigator.clipboard.writeText(session.link)
      toast('链接已复制')
    } catch {
      $('#invite')?.select()
      toast('请复制所选链接')
    }
    return
  }
  if (key === 'deal') return session.start()
  if (key === 'replace') return session.replace(i)
  if (key === 'reveal') {
    curtain = false
    scene = 'game'
    return render('deal')
  }
  if (key === 'next') return move({ kind: 'next' })
  if (key === 'again') {
    mode = pass ? 'pass' : 'ai'
    limit = state.limit
    rounds = g.rounds
    return launch()
  }
  if (key === 'pause')
    return show(
      '<h2>牌桌菜单</h2><p>' +
        (localMode
          ? '已保存到上一次出牌或摸牌。离开后可以继续。'
          : session.host
            ? '房主离开会结束本桌联机。'
            : '重新打开相同邀请链接可在本标签页重连。') +
        '</p>' +
        btn('dismiss', '回到桌边', 'primary wide') +
        btn('leave', '离开牌桌', 'link'),
    )
  if (key === 'scores')
    return show(
      '<h2>记分簿</h2>' +
        ledger() +
        '<p>我的手牌还剩 ' +
        points(g.hands[seat]) +
        ' 点，百搭每张 30 点。</p>' +
        btn('dismiss', '返回', 'primary wide'),
    )
  if (key === 'sort') {
    order = order === palette ? ranks : palette
    arrangements[seat] = null
    rack = rack.slice().sort(order)
    return render('place')
  }
  if (!mine()) return
  if (key === 'undo' && undo.length) {
    clack(1, false, 'undo')
    const old = undo.pop()
    arrangements[seat] = old.arrangement
    rack = old.rack
    draft = old.draft
    picked.clear()
    return render('place')
  }
  if (key === 'reset') {
    arrangements[seat] = undo[0]?.arrangement
    resetDraft()
    return render('place')
  }
  if (key === 'new' || key === 'add' || key === 'return') return place(key, i)
  if (key === 'help') return hint()
  if (key === 'submit' && !inspect(g, draft).error) return move({ kind: 'play', table: draft })
  if (key === 'draw' && (!undo.length || JSON.stringify(draft) === JSON.stringify(g.table)))
    return move({ kind: 'draw' })
})
document.addEventListener('keydown', (e) => {
  if (!modal.open && mine() && scene === 'game') {
    if (e.ctrlKey && e.key.toLowerCase() === 'z') {
      e.preventDefault()
      return $('[data-act=undo]')?.click()
    }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      return $(picked.size ? '[data-act=new]' : '[data-act=submit]')?.click()
    }
  }
  if (e.key === 'Escape' && picked.size && scene === 'game' && !modal.open) {
    picked.clear()
    render()
  }
})
const restore = resume()
if (restore) launch(null, restore)
else lobby()
