import { themes, themeDeck, tradeRules } from './editions.js'
import { GOODS, createGame, forecast, contractLabel, wind } from './rules.js'
import { connect, local, resume, invited } from './network.js'
import { harbor } from './scene.js'
import { Sound } from './audio.js'
const $ = (id) => document.getElementById(id)
const audio = Sound(),
  chart = harbor($('harbor'), (action) => choose(action.id))
const color = ['#bc3d35', '#2379bc', '#f6bc32', '#33835c', '#a75995']
const icons = {
  ship: 'M2 15L6 20H18L22 15Z M12 2V15 M11 4L4 13H11 M14 5Q20 6 20 13H14',
  back: 'M15 5L8 12L15 19',
  invite:
    'M10 13A5 5 0 0 1 11 6L14 3A5 5 0 0 1 21 10L18 13 M14 11A5 5 0 0 1 13 18L10 21A5 5 0 0 1 3 14L6 11',
  sound: 'M3 9H7L12 5V19L7 15H3Z M16 8Q20 12 16 16 M19 5Q26 12 19 19',
  mute: 'M3 9H7L12 5V19L7 15H3Z M16 9L22 15 M16 15L22 9',
  rules: 'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
  journal: 'M6 3H20V21H6Q3 21 3 18V6Q3 3 6 3 M7 3V21 M10 8H17M10 12H16',
  solo: 'M10 7A2 2 0 1 1 14 7A2 2 0 1 1 10 7M12 9V21 M3 13Q3 20 12 21Q21 20 21 13M1 16L3 13L6 16 M18 16L21 13L23 16 M7 11H17',
  multi:
    'M4 8A4 4 0 1 1 12 8A4 4 0 1 1 4 8 M15 4A4 4 0 0 1 15 12 M1 20Q1 14 8 14Q15 14 15 20 M16 14Q23 14 23 20',
  online: 'M2 12A10 10 0 1 1 22 12A10 10 0 1 1 2 12M12 2Q3 12 12 22Q21 12 12 2 M2 12H22',
  pawn: 'M9 11L8 17L5 20V21H19V20L16 17L15 11H17V10H14A4 4 0 1 0 10 10H7V11Z',
  bank: 'M1 8L12 2L23 8ZM3 20H21 M5 11V17 M10 11V17 M14 11V17 M19 11V17',
  good0: 'M13 7C18 -2 27 11 18 18Q13 22 10 18 M5 10Q15 6 13 16C10 26 -4 17 5 10 M5 19L11 11 M15 14L19 7',
  good1: 'M3 7L13 2Q19 1 20 7L20 14L9 21L9 11Q7 5 3 7C0 10 7 15 7 11Q6 8 5 10M10 11L20 5 M11 17L17 13',
  good2:
    'M13 2L12 6L6 3 M12 6L18 3 M12 6Q5 6 8 13L4 19 M11 12L9 22 M12 6Q17 7 15 11L18 16L21 14 M13 11L14 16L12 20',
  good3: 'M2 9L7 4H17L22 9L12 21Z M2 9H22 M12 21L8 9L12 4L16 9L12 21',
}
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="' +
  icons[k] +
  '"/></svg>'
const esc = (value) => String(value ?? '').replace(/[<>&"']/g, (c) => '&#' + c.charCodeAt() + ';')
const cargo = (i) =>
  '<span class="cargo" style="--g:' + GOODS[i].color + '">' + icon('good' + i) + GOODS[i].name + '</span>'
const coin = (value) => '<span class="money"><i class="medal"></i>' + value + '</span>'
const pin = (i) => '<i class="pawn" style="--p:' + color[i] + '">' + (i + 1) + '</i>'
const button = (key, label, cls = '', disabled = false) =>
  '<button data-key="' +
  esc(key) +
  '" class="' +
  cls +
  '" ' +
  (disabled ? 'disabled' : '') +
  '>' +
  label +
  '</button>'
const action = (id, label, cls = '', disabled = false) => button('go/' + id, label, cls, disabled)
const flow = {
  contract: '贸易合约',
  auction: '竞选船长',
  buy: '认购股票',
  load: '装载货物',
  start: '安排起航',
  place: '派遣工人',
  roll: '掷骰航行',
  pilot: '领航',
  board: '海盗登船',
  plunder: '瓜分战利品',
  pay: '结算分红',
  redeem: '赎回股票',
  end: '航季结束',
}
let session,
  snap,
  mode = invited() ? 'join' : 'solo',
  limit = 3,
  first = 0,
  humans = 3,
  variant = false,
  advanced = false,
  theme = 'classic',
  name = '',
  muted = false
let bid = 1,
  moves = [],
  noticeTimer,
  handed = -1,
  dialogKind = '',
  pending = false
const book = $('book')
const seats = () => snap.seats.map((p, i) => esc(p.name) || '玩家' + (i + 1))
const options = (n, start, f) => Array.from({ length: n }, (_, i) => f(i + start)).join('')
const format = (n) => (n > 0 ? '+' + n : String(n))
function notice(text) {
  clearTimeout(noticeTimer)
  $('notice').textContent = text
  noticeTimer = setTimeout(() => ($('notice').textContent = ''), 3400)
}
function popup(kind, title, html) {
  $('book').querySelector('h2').textContent = title
  $('book').querySelector('article').innerHTML = html
  $('book').querySelector('article').scrollTop = 0
  dialogKind = kind
  if (!book.open) book.showModal()
}
function hud() {
  const game = snap?.game,
    home = !session && !game
  document.body.dataset.state = game ? 'game' : 'home'
  $('themes').hidden = !!game
  $('game').hidden = !game
  $('lounge').hidden = $('hero').hidden = !!game
  $('ticker').hidden = $('log').hidden = !game
  $('exit').title = $('exit').ariaLabel = home ? '返回游戏大厅' : '退出对局'
  $('exit').innerHTML = icon('back')
  $('room').hidden = !game || !session?.link
  $('room').innerHTML = icon('invite') + '<span>房间</span>'
  $('log').innerHTML = icon('journal') + '<span>日志</span>'
  $('sound').innerHTML = icon(muted ? 'mute' : 'sound') + '<span>' + (muted ? '静音' : '声音') + '</span>'
  $('sound').ariaPressed = String(!muted)
  $('help').innerHTML = icon('rules') + '<span>规则</span>'
  if (!game) $('steps').innerHTML = ''
}
let drag
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const soundMix = { music: 1, ambience: 1, effects: 1 }
function mixer() {
  const tracks = { music: '背景音乐', ambience: '海风与港湾', effects: '棋子与船只' }
  const channels = Object.entries(tracks)
    .map(
      ([k, title]) =>
        '<label class="track">' +
        title +
        '<input type="range" min="0" max="100" value="' +
        Math.round(soundMix[k] * 100) +
        '" data-mix="' +
        k +
        '"><output>' +
        Math.round(soundMix[k] * 100) +
        '%</output></label>',
    )
    .join('')
  popup(
    'mixer',
    '港湾留声机',
    '<div class="disc">' +
      icon('ship') +
      '<div>季风回航<small>原创配乐　·　6/8 拍</small></div></div>' +
      channels +
      button('mute', muted ? '开启全局声音' : '全部静音', 'big'),
  )
  for (const slider of book.querySelectorAll('[data-mix]')) {
    slider.oninput = () => {
      soundMix[slider.dataset.mix] = Number(slider.value) / 100
      slider.nextElementSibling.textContent = slider.value + '%'
      audio.mix?.(soundMix)
    }
  }
}
const workerToken = (i) => '<span class="deckhand" style="--p:' + color[i] + '"><i></i></span>'
const waiting = () => !$('curtain').hidden
function dragFinish() {
  const was = drag
  drag = null
  $('hand').hidden = true
  chart.aim()
  if (was?.target.hasPointerCapture(was.pointer)) was.target.releasePointerCapture(was.pointer)
}
function dragAim(e) {
  if (!drag || e.pointerId !== drag.pointer) return
  if (!drag.started && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return
  drag.started = true
  const hand = $('hand')
  hand.hidden = false
  hand.style.left = e.clientX + 'px'
  hand.style.top = e.clientY + 'px'
  const a = chart.aim(e.clientX, e.clientY)
  const hint = hand.querySelector('b')
  hint.classList.toggle('target', !!a)
  hint.textContent = a?.label || '移到亮起的空位'
  const d =
    Math.min(innerWidth - hint.offsetWidth / 2 - 8, Math.max(hint.offsetWidth / 2 + 8, e.clientX)) -
    e.clientX
  hint.style.left = d + 'px'
  hint.style.top = e.clientY < 96 ? '26px' : '-91px'
}
$('orders').addEventListener('click', (e) => {
  if (e.detail === 0 && e.target.closest('.drag-worker')) popup('jobs', '派工到哪里？', jobs(snap.game))
})
$('orders').addEventListener('pointerdown', (e) => {
  const target = e.target.closest('.drag-worker')
  if (!target || !e.isPrimary || e.button !== 0 || waiting() || pending) return
  e.preventDefault()
  drag = {
    target,
    pointer: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    revision: snap.revision,
    started: false,
  }
  target.setPointerCapture(e.pointerId)
  $('hand').innerHTML = workerToken(snap.seat) + '<b></b>'
})
$('orders').addEventListener('pointermove', dragAim)
$('orders').addEventListener('pointerup', (e) => {
  if (!drag || e.pointerId !== drag.pointer) return
  dragAim(e)
  const valid = drag.started && drag.revision === snap.revision
  const choice = valid && chart.pick(e.clientX, e.clientY)
  const moved = drag.started
  dragFinish()
  if (choice) choose(choice.id)
  else if (!moved) popup('jobs', '派工到哪里？', jobs(snap.game))
})
for (const event of ['lostpointercapture', 'pointercancel'])
  $('orders').addEventListener(event, (e) => {
    if (e.pointerId === drag?.pointer) dragFinish()
  })
window.addEventListener('blur', () => {
  if (drag) dragFinish()
})
function renderMap(previous) {
  const { game: g, seat, revision } = snap
  const draft =
    !waiting() && seat === g.turn && ['start', 'pilot'].includes(g.phase)
      ? g.boats.map((b, i) => moves[i] + (g.phase === 'start' ? 0 : b.pos))
      : null
  chart.draw(g, waiting() ? [] : g.actions, {
    seat,
    names: snap.seats.map((p) => p.name),
    revision,
    previous,
    draft,
  })
}
// The public chart can stay visible during a handover. All personal graphics live in the covered desk.
function blackMarket(g) {
  const mine = g.players[snap.seat]
  const personal = !waiting() && mine.shares && (mode !== 'multi' || g.turn === snap.seat)
  return (
    GOODS.map((v, i) => {
      const paid = personal ? mine.shares[i] : 0,
        debt = personal ? mine.loans[i] : 0
      const owned =
        paid || debt
          ? '<em class="owned" aria-label="持有 ' +
            paid +
            ' 股，抵押 ' +
            debt +
            ' 股">' +
            (paid ? '×' + paid : '') +
            (debt ? ' 押' + debt : '') +
            '</em>'
          : ''
      return button('bank', cargo(i) + '<b>' + g.prices[i] + '</b>' + owned, 'stock')
    }).join('') + button('bank', icon('bank') + '账房', 'bank')
  )
}
function detail(i) {
  const { game: g, seats } = snap,
    p = g.players[i]
  const deployments = []
  const row = (title, n) => {
    if (n) deployments.push('<div class="item">' + title + '<strong>× ' + n + '</strong></div>')
  }
  g.boats.forEach((b) => row(cargo(b.good) + '船', b.crew.filter((v) => v === i).length))
  for (const [key, label] of [
    ['dock', '港口'],
    ['repair', '修船区'],
    ['pilots', '领航员'],
    ['pirates', '海盗'],
  ]) {
    g[key].forEach((s, j) => {
      const suffix =
        key === 'pirates' ? ['船头', '船尾'][j] : key === 'pilots' ? ' ±' + (j + 1) : ' ' + 'ABC'[j]
      if (s === i) row(label + suffix, 1)
    })
  }
  if (g.advanced && contractLabel(g, i)) deployments.push('<p>' + esc(contractLabel(g, i)) + '</p>')
  if (g.insurer === i) row('保险公司', 1)
  popup(
    'detail',
    seats[i].name,
    '<div class="item">' +
      pin(i) +
      (g.master === i && g.phase !== 'auction' ? '船长' : '海商') +
      '　' +
      coin(p.cash) +
      '<strong>' +
      icon('pawn') +
      ' ' +
      p.workers +
      ' 待命</strong></div>' +
      '<p>在手 ' +
      p.shareCount +
      ' 股　抵押 ' +
      p.loanCount +
      ' 股</p>' +
      '<h3>本航次派工</h3>' +
      (deployments.join('') || '<p>暂无在岗工人</p>') +
      (i === snap.seat ? button('bank', '管理我的股票', 'primary big') : ''),
  )
}
// Prices can advance by different amounts. Animate only values that actually changed.
function updateFeedback(g, old) {
  const event = g.event
  if (!event || !old || reduced.matches) return
  const seats = $('seats').children
  g.players.forEach((p, i) => {
    const d = p.cash - old.players[i].cash
    if (!d) return
    const label = document.createElement('i')
    label.textContent = format(d)
    label.className = 'receipt ' + (d > 0 ? 'earn' : 'spent')
    seats[i].appendChild(label)
  })
  g.prices.forEach((n, i) => {
    if (n === old.prices[i]) return
    const target = $('market').children[i]
    target.classList.add('rise')
    target.title = GOODS[i].name + '从 ' + old.prices[i] + ' 涨至 ' + n
  })
  if (event.type === 'pay') {
    const bill = $('dividend')
    bill.hidden = false
    bill.innerHTML =
      '<b>第 ' +
      event.round +
      ' 航次分红</b>' +
      g.ledger.map((d, i) => '<span>' + pin(i) + ' ' + format(d) + '</span>').join('')
    const token = String(snap.revision)
    bill.dataset.show = token
    setTimeout(() => {
      if (bill.dataset.show === token) bill.hidden = true
    }, 2250)
  }
}

function switchTheme(value) {
  const selected = themes.find(([id]) => id === value)
  if (!selected) return
  theme = value
  document.querySelector('#hero .ribbon').textContent = theme === 'classic' ? '季 风 航 线' : selected[1]
  document.body.dataset.theme = theme
  $('themes').innerHTML = themeDeck(theme)
  chart.theme(theme)
  if (snap?.game) renderMap()
  else preview()
}
function preview() {
  const g = createGame({ count: 3, seed: 1821 })
  g.boats = [0, 1, 3].map((good, i) => ({
    good,
    pos: [2, 6, 10][i],
    crew: [i, (i + 1) % 3],
    dock: null,
    repair: null,
    looted: false,
  }))
  g.pirates = [1, null]
  g.pilots = [null, 2]
  g.dock = [2, null, 0]
  g.repair = [0, 1, null]
  chart.draw(g, [], { preview: true, seat: 0, names: ['', '', ''] })
}
const option = (i, value, text) =>
  '<option value="' + i + '" ' + (value === i ? 'selected' : '') + '>' + text + '</option>'
function menu() {
  hud()
  const join = mode === 'join',
    multi = mode === 'multi'
  const subtitles = {
    solo: '一人掌舵，电脑海商与你竞逐。',
    multi: '轮流交接设备，私人持股只向本人展示。',
    online: '分享专属链接，空位由电脑海商补齐。',
  }
  const field = (title, inside) => '<div class="field"><span>' + title + '</span>' + inside + '</div>'
  $('lounge').innerHTML =
    '<div class="crest">' +
    icon('ship') +
    '</div><div class="intro"><h2>' +
    (join ? '同航邀请' : '筹备航季') +
    '</h2><small>三艘商船　四种货物　3 – 5 人</small></div>' +
    (join
      ? ''
      : '<div class="segments" id="tabs">' +
        ['solo', 'multi', 'online']
          .map((k, i) => button('mode/' + k, icon(k) + ['人机', '同机', '联机'][i], k === mode ? 'on' : ''))
          .join('') +
        '</div>') +
    (join
      ? ''
      : '<div id="edition"><div class="segments">' +
        button('edition/classic', '经典版', advanced ? '' : 'on') +
        button('edition/advanced', '丰富版', advanced ? 'on' : '') +
        '</div>' +
        button(
          'differences',
          advanced ? '季风预报 · 签约押船 ↗' : '标准航程 · 查看版本区别 ↗',
          'differences',
        ) +
        '</div>') +
    field(
      '海商名号',
      '<input id="nickname" aria-label="海商名号" placeholder="海商1" maxlength="8" autocomplete="off" value="' +
        esc(name) +
        '">',
    ) +
    (join
      ? ''
      : field(
          '总席位',
          '<div class="segments">' +
            options(3, 3, (i) => button('size/' + i, i + ' 人', limit === i ? 'on' : '')).toString() +
            '</div>',
        ) +
        (multi
          ? field(
              '真人席位',
              '<select id="human" aria-label="真人席位">' +
                options(limit - 1, 2, (i) => option(i, humans, i + ' 人 · 电脑 ' + (limit - i) + ' 人')) +
                '</select>',
            )
          : '') +
        field(
          '率先竞价',
          '<select id="first" aria-label="率先竞价">' +
            options(limit, 0, (i) => option(i, first, '第 ' + (i + 1) + ' 席' + (!i ? ' · 你' : ''))) +
            '</select>',
        ) +
        '<label class="variant"><input type="checkbox" id="variant" ' +
        (variant ? 'checked' : '') +
        '>海盗变体　满船也可挤下船员</label>') +
    (join && resume() ? button('resume', '恢复上次连接', 'primary big') : '') +
    button(
      'start',
      join ? '加入房间' : mode === 'online' ? '创建房间' : '开始航季',
      join && resume() ? '' : 'primary big',
    ) +
    (join ? button('cancel', '返回主菜单') : '<p class="intro-note">' + subtitles[mode] + '</p>')
  $('nickname').oninput = (e) => (name = e.target.value)
  if (join) return
  $('first').onchange = (e) => (first = +e.target.value)
  $('variant').onchange = (e) => (variant = e.target.checked)
  if (multi) $('human').onchange = (e) => (humans = +e.target.value)
}
function status(text, failed) {
  pending = false
  if (snap?.game && !failed) {
    notice(text)
    return
  }
  const message = '<p role="status">' + esc(text) + '</p>' + button('leave', '返回主菜单')
  if (snap?.game) popup('connection', '航线中断', message)
  else $('lounge').innerHTML = message
  $('exit').title = '返回主菜单'
}
function start(reconnect) {
  audio.enable(!muted)
  handed = -1
  const opts = { name, limit, first, humans: mode === 'multi' ? humans : 1, variant, advanced }
  if (mode === 'online' || mode === 'join') {
    const restore = reconnect ? resume() : null
    session = connect(mode === 'join' ? { name: restore?.name ?? name, restore } : opts, receive, status)
  } else session = local(opts, receive)
  hud()
}
function leave() {
  if (book.open) book.close()
  session?.close()
  session = snap = null
  mode = 'solo'
  pending = false
  handed = -1
  history.replaceState(null, '', location.pathname + location.search)
  $('curtain').hidden = true
  $('game').inert = $('sea').inert = document.querySelector('header').inert = false
  $('dividend').hidden = true
  if (drag) dragFinish()
  $('effects').innerHTML = ''
  preview()
  menu()
}
function rooms() {
  const rows = options(snap.limit, 0, (i) => {
    const p = snap.seats[i],
      mayFill = snap.game && !p?.online && !p?.ai && i && session.host && snap.game.phase !== 'end'
    return (
      '<div>' +
      pin(i) +
      esc(p?.name || '空位') +
      '<small>' +
      (!p ? '等待加入' : p.ai ? '电脑' : p.online ? (i ? '在线' : '房主') : '离线') +
      '</small>' +
      (mayFill ? button('fill/' + i, '电脑接手') : '') +
      '</div>'
    )
  })
  return (
    '<strong>' +
    ((snap.game?.advanced ?? snap.advanced) ? '丰富版' : '经典版') +
    '</strong><div class="waitlist">' +
    rows +
    '</div>' +
    (!snap.game ? '<p>开局后空位由电脑补齐。房主请保持本页打开。</p>' : '') +
    '<div class="segments">' +
    button('copy', '复制邀请链接') +
    (navigator.share ? button('share', '分享') : '') +
    '</div><input id="link" aria-label="邀请链接" value="' +
    esc(session.link) +
    '" readonly style="width:100%;font-size:12px">' +
    (!snap.game && session.host ? button('begin', '船长就位，开航', 'primary big') : '')
  )
}
function receive(next) {
  if (drag) dragFinish()
  const old = snap
  pending = false
  snap = next
  const { game: g, seat } = snap
  hud()
  if (!g) {
    $('lounge').innerHTML =
      '<div class="intro"><h2>海商会馆</h2><small>等待船队集结</small></div>' +
      rooms() +
      button('leave', '退出房间')
    return
  }
  const changed = old?.revision !== snap.revision,
    active = g.turn === seat && g.phase !== 'end' && g.actions.length
  if (changed) {
    bid = g.bid + 1
    moves = g.phase === 'start' ? [3, 3, 3] : [0, 0, 0]
    if (g.event) {
      audio.play(g.event)
      if (g.event.type === 'roll') dice(g)
      if (g.phase === 'end') audio.play({ type: 'end' })
    }
  }
  const handoff = mode === 'multi' && active && handed !== seat
  $('curtain').hidden = !handoff
  $('game').inert = $('sea').inert = !!handoff
  document.querySelector('header').inert = !!handoff
  if (handoff) {
    if (book.open) book.close()
    $('curtain').innerHTML =
      '<div>' +
      pin(seat) +
      '<h2>请交给 ' +
      seats()[seat] +
      '</h2><p>第 ' +
      g.round +
      ' 航次 · ' +
      flow[g.phase] +
      '</p>' +
      button('reveal', '接手 · 查看我的股票', 'primary') +
      '</div>'
  }
  // Never keep another player's assets in a dialog or the covered UI.
  if (
    book.open &&
    (((handoff || changed) && ['bank', 'jobs', 'confirm'].includes(dialogKind)) ||
      dialogKind === 'connection')
  )
    book.close()
  if (book.open && changed && dialogKind === 'detail') book.close()
  if (book.open && dialogKind === 'room') popup('room', '联机房间', rooms())
  renderMap(old?.game)
  const phase = ['auction', 'buy', 'load', 'start', 'contract'].includes(g.phase)
    ? 0
    : ['place', 'roll', 'board', 'pilot', 'plunder'].includes(g.phase)
      ? 1
      : 2
  const steps = ['竞标备航', '第 ' + g.leg + ' 段', '分红结算']
  $('steps').innerHTML =
    '<b>第 ' +
    g.round +
    ' 航次</b>' +
    steps
      .map((x, i) =>
        g.advanced && phase !== i
          ? ''
          : '<span class="' + (phase === i ? 'active' : '') + '">' + x + '</span>',
      )
      .join('') +
    (g.advanced ? button('report', esc(forecast(g)) + ' ↗', 'weather') : '')
  $('seats').innerHTML = g.players
    .map((p, i) => {
      const peer = snap.seats[i],
        mine = seat === i && mode !== 'multi'
      return (
        '<button data-key="detail/' +
        i +
        '" style="--p:' +
        color[i] +
        '" class="seat ' +
        (g.phase !== 'end' && i === g.turn ? 'active' : '') +
        '">' +
        pin(i) +
        '<strong>' +
        seats()[i] +
        '</strong><small>' +
        (!peer.ai && !peer.online ? '离线' : mine ? '你' : peer.ai ? '电脑' : '') +
        (g.phase !== 'auction' && i === g.master
          ? ' ⚓'
          : g.phase === 'auction' && g.passed.includes(i)
            ? ' 已退'
            : '') +
        '</small>' +
        coin(p.cash) +
        '<span class="worker">' +
        icon('pawn') +
        p.workers +
        '</span></button>'
      )
    })
    .join('')
  $('market').innerHTML = blackMarket(g)
  if (changed) updateFeedback(g, old?.game)
  $('ticker').textContent = g.event
    ? seats()[g.event.seat] + ' · ' + g.event.text
    : '第 ' + g.round + ' 航次　' + seats()[g.turn] + ' 率先出价'
  orders()
  if (g.phase === 'end' && changed) results()
  if (session.link && session.host && snap.seats.some((p) => !p.online && !p.ai) && !book.open)
    popup('room', '海商暂时离线', rooms())
}
// Explicit recessed pips remain legible on devices without Unicode dice glyphs.
function face(n) {
  const cells = [[], [5], [1, 9], [1, 5, 9], [1, 3, 7, 9], [1, 3, 5, 7, 9], [1, 3, 4, 6, 7, 9]][n]
  return (
    '<i>' +
    cells
      .map(
        (k) => '<b style="grid-column:' + (((k - 1) % 3) + 1) + ';grid-row:' + Math.ceil(k / 3) + '"></b>',
      )
      .join('') +
    '</i>'
  )
}
function dice(g) {
  $('effects').innerHTML = g.dice
    .map((n, i) => {
      if (!n) return ''
      const [a, b] = [1, 2, 3].filter((k) => k !== Math.min(n, 7 - n))
      return (
        '<div class="cube" style="--g:' +
        GOODS[g.boats[i].good].color +
        '">' +
        [n, a, 7 - n, 7 - a, b, 7 - b].map(face).join('') +
        '</div>'
      )
    })
    .join('')
}
const mainActs = (g) => g.actions.filter((a) => !/^mortgage:|^redeem:/.test(a.id))
function jobs(g, hideSkip = false) {
  return (
    '<div class="choices">' +
    mainActs(g)
      .map((a) => {
        if (a.id === 'skip') return hideSkip ? '' : action(a.id, '不派工', 'skip')
        const insurance = a.id === 'insurance',
          label = a.label.split('　')[0].split(' · ')[0]
        const hint = insurance
          ? '代付修理费'
          : a.stowaway
            ? '盲人旅客'
            : a.label.split('　')[0].split(' · ')[1] || ''
        return action(
          a.id,
          esc(label) +
            ' <span class="cost ' +
            (insurance ? 'earn' : '') +
            '">' +
            format(-a.fee) +
            '</span>' +
            (hint ? '<small>' + esc(hint) + '</small>' : ''),
          insurance ? 'wide' : '',
        )
      })
      .join('') +
    '</div>'
  )
}
function configure(g) {
  const all = mainActs(g)
  if (g.phase === 'contract')
    return (
      '<div class="contracts">' +
      all
        .map((a) =>
          a.id === 'skip'
            ? action('skip', '放弃')
            : action(
                a.id,
                '<b>' +
                  'ABC'[a.boat] +
                  '</b>' +
                  cargo(g.boats[a.boat].good) +
                  '<strong>' +
                  coin(a.reward) +
                  '</strong>',
              ),
        )
        .join('') +
      '</div>'
    )
  if (g.phase === 'auction') {
    const max = all.at(-2)?.amount
    return (
      (max
        ? '<div class="bid">' +
          button('adjust/-1', '−', '', bid <= g.bid + 1) +
          '<output>' +
          bid +
          ' 元</output>' +
          button('adjust/1', '＋', '', bid >= max) +
          '</div><input type="range" aria-label="竞价金额" id="bid" class="price-slider" min="' +
          (g.bid + 1) +
          '" value="' +
          bid +
          '" max="' +
          max +
          '">'
        : '') +
      '<div class="segments">' +
      action('pass', '退出竞价') +
      (max ? action('bid:' + bid, '出价 ' + bid, 'primary') : '') +
      '</div>'
    )
  }
  if (g.phase === 'start' || g.phase === 'pilot') {
    const start = g.phase === 'start',
      sum = moves.reduce((n, x) => n + (start ? x : Math.abs(x)), 0),
      budget = start ? 9 : g.pilotIndex + 1
    const choice = (start ? 'start:' : 'pilotMove:') + moves.join(':')
    const tip =
      sum > budget
        ? '超出 ' + (sum - budget) + ' 步'
        : start && sum < budget
          ? '余 ' + (budget - sum) + ' 步'
          : (start ? '起航' : '领航') + ' ' + sum + '/' + budget
    const rows = g.boats
      .map((b, i) => {
        if (!start && (b.dock !== null || b.repair !== null)) return ''
        return (
          '<div class="offset">' +
          cargo(b.good) +
          button('offset/' + i + '/-1', '−', '', moves[i] <= (start ? 0 : -Math.min(b.pos, budget))) +
          '<b>' +
          (start ? moves[i] : format(moves[i])) +
          '</b>' +
          button('offset/' + i + '/1', '＋', '', moves[i] >= (start ? 5 : budget)) +
          '</div>'
        )
      })
      .join('')
    return (
      rows +
      '<div class="segments">' +
      (start ? button('even', '平分') : action('skip', '放弃')) +
      action(choice, tip, 'primary', !all.some((a) => a.id === choice)) +
      '</div>'
    )
  }
  if (g.phase === 'place')
    return (
      '<div class="dispatch"><button class="drag-worker" aria-label="拖动工人上船或点按选择空位">' +
      workerToken(snap.seat) +
      '<span>拖到空位</span></button>' +
      button('jobs', '空位表', 'fieldpick') +
      action('skip', '不派工') +
      '</div><div class="alljobs">' +
      jobs(g, true) +
      '</div>'
    )
  const choices = g.phase === 'redeem' ? g.actions : all
  return (
    '<div class="buttons">' +
    choices
      .map((a) => {
        const goods = /^(buy|load|redeem):/.test(a.id) ? cargo(+a.id.split(':')[1]) : ''
        return action(
          a.id,
          goods
            ? goods + '<br>' + esc(a.label.replace(/买|股|赎回|豆蔻|丝绸|人参|玉石/g, ''))
            : esc(a.label),
          choices.length === 1 ? 'primary' : '',
        )
      })
      .join('') +
    '</div>'
  )
}
function orders() {
  const { game: g, seat } = snap
  if (g.phase === 'end') {
    $('orders').innerHTML = button('results', '查看最终排名', 'primary big') + button('leave', '返回主菜单')
    return
  }
  const me = seat === g.turn && g.actions.length && $('curtain').hidden
  const money = g.players[seat]
  const status =
    g.phase === 'auction' && g.bid ? seats()[g.bidder] + '　' + g.bid + ' 元' : seats()[g.turn] + ' 行动'
  const body = me
    ? configure(g)
    : '<div class="working"><strong>' + seats()[g.turn] + ' 正在行动</strong><b>◆ ◆ ◆</b></div>'
  $('orders').innerHTML =
    '<div class="prompt"><h2>' +
    (me ? '<sup>你的回合</sup>' : '') +
    flow[g.phase] +
    '</h2><small>' +
    status +
    '</small><p>' +
    esc(g.phase === 'place' && me ? '直接点工位，或把小人拖上棋盘' : g.hint) +
    '</p></div><div class="actions">' +
    body +
    '</div>'
  // The share certificates stay hidden during a handover or another player's turn on one screen.
  if (g.phase !== 'place' && money.shares && $('curtain').hidden && (mode !== 'multi' || me)) {
    const paper = GOODS.flatMap((good, i) => {
      const amount = money.shares[i] + money.loans[i]
      if (!amount) return []
      return (
        '<button data-key="bank" class="share" style="--g:' +
        good.color +
        '">' +
        icon('good' + i) +
        '<b>' +
        good.name +
        ' × ' +
        amount +
        '</b><small>' +
        (money.loans[i] ? '已抵押 ' + money.loans[i] : '市值 ' + g.prices[i] * amount) +
        '</small></button>'
      )
    })
    $('orders').insertAdjacentHTML(
      'beforeend',
      '<div class="holding"><strong>私人持股</strong><div>' +
        paper.join('') +
        '</div><p>抵押每股可借 12 元　·　赎回 15 元</p></div>',
    )
  }
  const slider = $('bid')
  if (slider) {
    slider.oninput = () => {
      bid = +slider.value
      document.querySelector('.bid output').textContent = bid + ' 元'
      const confirm = document.querySelector('[data-key^="go/bid:"]')
      confirm.textContent = '出价 ' + bid
      confirm.dataset.key = 'go/bid:' + bid
      document.querySelector('[data-key="adjust/-1"]').disabled = bid <= g.bid + 1
      document.querySelector('[data-key="adjust/1"]').disabled = bid >= +slider.max
    }
  }
}
function choose(id, confirmed = false) {
  const { game: g, seat, revision } = snap
  const a = g.actions.find((a) => a.id === id)
  if (!a || !$('curtain').hidden || pending || seat !== g.turn) return
  const p = g.players[seat]
  const price = a.fee ?? a.amount ?? (id.startsWith('buy:') ? Math.max(5, g.prices[+id.slice(4)]) : 0)
  if (!confirmed && (price > p.cash || id === 'insurance')) {
    popup(
      'confirm',
      id === 'insurance' ? '承保航次' : '需要抵押',
      '<p>' +
        (id === 'insurance'
          ? '立即领取 10 元，结算时要为所有送修船只支付修理费。'
          : '现金不足，系统将优先抵押低价股，每股借 12 元。也可以先到账房自选抵押。') +
        '</p><div class="segments">' +
        button('close', '返回') +
        button('confirm/' + id, '确认', 'primary') +
        '</div>',
    )
    return
  }
  if (book.open) book.close()
  pending = true
  session.move({ revision, action: id })
}
function bank() {
  const { game: g, seat } = snap,
    p = g.players[seat]
  popup(
    'bank',
    '黑市与账房',
    '<p>任一股价涨至 30 时结束。每股可借 12 元，赎回付 15 元。</p>' +
      (p.shares
        ? '<div class="totals">' +
          [
            ['现金', p.cash],
            ['股票市值', p.shares.reduce((n, x, i) => n + x * g.prices[i], 0)],
            ['欠款', p.loanCount * 15],
          ]
            .map(([label, n]) => '<div><small>' + label + '</small>' + coin(n) + '</div>')
            .join('') +
          '</div>'
        : '') +
      GOODS.map((v, i) => {
        const acts = g.actions.filter((a) => a.id === 'mortgage:' + i || a.id === 'redeem:' + i)
        return (
          '<div class="certificate" style="--g:' +
          v.color +
          '"><div>' +
          cargo(i) +
          '　' +
          coin(g.prices[i]) +
          '<small>余股 ' +
          g.stock[i] +
          (p.shares ? '　持有 ' + p.shares[i] + '　抵押 ' + p.loans[i] : '') +
          '</small></div>' +
          acts.map((a) => action(a.id, esc(a.label))).join('') +
          '</div>'
        )
      }).join('') +
      '<p>剩余额度 ' +
      coin(p.shareCount * 12) +
      '　' +
      (g.turn === seat ? '抵押与赎回不消耗行动。' : '轮到你时可办理。') +
      '</p>',
  )
}
function log() {
  const g = snap.game
  popup(
    'log',
    '航海日志',
    '<p>本航次的骰点　' +
      (g.dice.some(Boolean)
        ? g.boats.map((b, i) => cargo(b.good) + ' ' + (g.dice[i] || '—')).join('　')
        : '未掷骰') +
      '</p>' +
      (g.ledger.length
        ? '<p>最近分红　' + g.ledger.map((n, i) => pin(i) + ' ' + format(n)).join('　') + '</p>'
        : '') +
      '<ol>' +
      g.log
        .slice()
        .reverse()
        .map((l) => '<li>' + esc(l) + '</li>')
        .join('') +
      '</ol>',
  )
}
function results() {
  const g = snap.game
  const winners = g.winners.map((i) => seats()[i]).join('、')
  const rows = g.players.map((p, i) => ({ p, i })).sort((a, b) => b.p.score - a.p.score)
  popup(
    'results',
    '航季落幕',
    '<div class="stamp">' +
      winners +
      ' 胜出</div><table><tr><th>海商</th><th>现金</th><th>持股</th><th>欠款</th><th>资产</th></tr>' +
      rows
        .map(
          ({ p, i }) =>
            '<tr><td>' +
            pin(i) +
            ' ' +
            seats()[i] +
            '</td><td>' +
            p.cash +
            '</td><td>' +
            p.shares.reduce((n, x, j) => n + g.prices[j] * x, 0) +
            '</td><td>' +
            p.loanCount * 15 +
            '</td><td><b>' +
            p.score +
            '</b></td></tr>',
        )
        .join('') +
      '</table><div class="segments">' +
      button('close', '查看港口') +
      button('leave', '返回主菜单', 'primary') +
      '</div>',
  )
}
const guideHtml = () => tradeRules.map(([h, p]) => '<h3>' + h + '</h3><p>' + p + '</p>').join('')
function report() {
  const g = snap?.game
  if (!g?.advanced) return
  const rows = g.boats
    .map(
      (b, i) =>
        '<div class="item">' +
        'ABC'[i] +
        cargo(b.good) +
        '<strong>' +
        format(wind(g, i)) +
        '</strong></div>',
    )
    .join('')
  const trades = seats()
    .map(
      (n, i) =>
        '<div class="item">' +
        pin(i) +
        n +
        '<strong>' +
        esc(contractLabel(g, i) || '—') +
        '</strong></div>',
    )
    .join('')
  const settled = (g.lastContracts || [])
    .map((c, i) =>
      c
        ? '<div class="item">' +
          pin(i) +
          seats()[i] +
          cargo(c.good) +
          '<strong>' +
          (c.fulfilled ? coin(c.reward) : '未兑现') +
          '</strong></div>'
        : '',
    )
    .join('')
  popup(
    'report',
    '丰富版 · 第 ' + g.round + ' 航次',
    '<h3>' +
      esc(forecast(g)) +
      '</h3>' +
      (rows ? '<p>首段步数修正</p>' + rows : '') +
      '<h3>贸易合约</h3>' +
      trades +
      (settled ? '<h3>最近结算</h3>' + settled : '') +
      guideHtml(),
  )
}
function help() {
  popup(
    'help',
    '航海手册',
    '<div class="harborThemes">' +
      themeDeck(theme) +
      '</div>' +
      ((snap?.game?.advanced ?? advanced) ? guideHtml() : '') +
      [
        [
          '海商的目标',
          '每人起手 30 元和两股秘密股票。任意货物股价达到 30 元后，现金加未抵押股票市值，再扣掉每股 15 元的未赎回贷款，资产最高者胜。',
        ],
        [
          '一　竞选船长',
          '轮流加价或退出，最后一人支付出价，当选船长。船长可以购买一股股票，最低 5 元。选一种货物留岸，给其余三船分配 9 步，每船 0 到 5 步。',
        ],
        [
          '二　派工与掷骰',
          '点棋盘空位、拖动木工人，或点小人打开空位表。点席位查看每人的派工去向。三人局每人四个工人，第一掷前派两轮。四至五人局每人三个工人。每次派工后由船长掷骰，各船按同色骰点前进。每航次共掷三次。',
        ],
        [
          '三　到港或送修',
          '超过 13 的船依次进港，末掷停在 13 的船按海盗规则结算。其他未抵港的船依次送修。押对泊位的工人获得相应收入。只有入港货物的船员能平分该船报酬，保险公司先收 10 元，再负担全体修理费用。',
        ],
        [
          '领航员与海盗',
          '第三掷前，领航员可让船前进或后退，正好到 13 也能进港。第二掷停在 13，海盗可上船。第三掷停在 13，海盗可分走薪水并决定船只去向。无人劫掠时正常入港。被劫船员立即归队，没有薪水。',
        ],
        [
          '四　分红与黑市',
          '入港货物的股票依次从 0 涨到 5、10、20、30。个人持股用红签标记，押字表示抵押。点账房管理股票。现金不足时优先自动抵押低价股。资金和抵押额度连最便宜的工位都付不起，可按盲人旅客规则派工。',
        ],
        [
          '一起玩',
          '同机模式按提示交接设备。联机模式由房主发送邀请链接，空位可用电脑补齐。房主请保留页面及网络连接。',
        ],
      ]
        .map(([h, p]) => '<h3>' + h + '</h3><p>' + p + '</p>')
        .join(''),
  )
}
$('help').onclick = help
$('log').onclick = $('ticker').onclick = log
$('room').onclick = () => popup('room', '联机房间', rooms())
$('sound').onclick = () => {
  audio.enable(!muted)
  mixer()
}
$('exit').onclick = () => {
  if (!session) {
    location.href = '../'
    return
  }
  if (!snap?.game || snap.game.phase === 'end') {
    leave()
    return
  }
  popup(
    'exit',
    '退出这一局？',
    '<p>' +
      (session.link
        ? session.host
          ? '退出将结束整个房间的游戏。'
          : '离开后，同伴可能会改由电脑接手你的席位。'
        : '退出会放弃当前航季。') +
      '</p><div class="segments">' +
      button('close', '继续游戏') +
      button('leave', '退出', 'primary') +
      '</div>',
  )
}
$('close').onclick = () => book.close()
async function share(copy) {
  if (!copy && navigator.share) {
    try {
      await navigator.share({ title: '马尼拉 · 季风航线', url: session.link })
      return
    } catch (e) {
      if (e.name === 'AbortError') return
    }
  }
  try {
    await navigator.clipboard.writeText(session.link)
    if (book.open) $('link').select()
    else notice('已复制，发给朋友即可加入')
  } catch {
    $('link')?.select()
    notice('请复制选中的链接')
  }
}
document.addEventListener('click', (e) => {
  const key = e.target.closest('[data-key]')?.dataset.key
  if (!key) return
  const [op, value, num] = key.split('/')
  switch (op) {
    case 'theme':
      switchTheme(value)
      if (dialogKind === 'help' && book.open) help()
      break
    case 'edition':
      advanced = value === 'advanced'
      menu()
      break
    case 'report':
      report()
      break
    case 'differences':
      popup(
        'edition',
        '版本区别',
        '<h3>经典版</h3><p>竞标、装船、派工、三段航行和分红。两个版本均可另选海盗变体。</p>' + guideHtml(),
      )
      break
    case 'mode':
      mode = value
      menu()
      break
    case 'size':
      if (humans === limit || humans > +value) humans = +value
      limit = +value
      first = Math.min(first, limit - 1)
      menu()
      break
    case 'resume':
      start(true)
      break
    case 'start':
      start(false)
      break
    case 'copy':
    case 'share':
      share(op === 'copy')
      break
    case 'begin':
      session.start()
      break
    case 'fill':
      session.replace(+value)
      break
    case 'cancel':
    case 'leave':
      leave()
      break
    case 'bank':
      bank()
      break
    case 'close':
      book.close()
      break
    case 'reveal':
      handed = snap.seat
      receive(snap)
      break
    case 'jobs':
      popup('jobs', '选择空位', jobs(snap.game))
      break
    case 'adjust':
      bid += +value
      orders()
      break
    case 'detail':
      detail(+value)
      break
    case 'mute':
      muted = !muted
      audio.enable(!muted)
      hud()
      mixer()
      break
    case 'offset':
      moves[+value] += +num
      renderMap(snap.game)
      orders()
      break
    case 'even':
      moves = [3, 3, 3]
      renderMap(snap.game)
      orders()
      break
    case 'go':
    case 'confirm':
      choose(value, op === 'confirm')
      break
    case 'results':
      results()
      break
  }
})
$('themes').innerHTML = themeDeck(theme)
preview()
menu()
