import { bookmark, leaves, vignette, textURL } from './reading.js'
import { newGame, actions, apply, chooseAI, scores } from './rules.js'
import { CAMPS, MOVES, WORDS, LEADERS } from './cards.js'
import { face, portrait, icon } from './art.js'
import { createBoard } from './board.js'
import { connect, invited, resume } from './network.js'
import { nickname } from './room.js'
import { Music } from './sound.js'
const $ = (s) => document.querySelector(s),
  music = new Music(),
  dialog = $('dialog')
const colors = ['#ffc758', '#98d857', '#ff7056', '#54c6ec', '#d196ff']
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
const key = 'pilgrims.trail.v1'
let game,
  board,
  session,
  state,
  choices = [],
  timer,
  toastClock,
  busy = false,
  blocked = false,
  passed = false,
  filter = '',
  on = true,
  save
let mode = invited() ? 'online' : 'solo',
  count = 2,
  difficulty = 'medium',
  advanced = false,
  side = 'A',
  role = 0,
  human = 1,
  fast = false
let username = ''
try {
  save = JSON.parse(localStorage.getItem(key))
  username = localStorage.getItem('pil.name') || ''
  on = localStorage.getItem('pil.sound') !== 'off'
  fast = localStorage.getItem('pil.fast') === '1'
} catch {}
function el(tag, cls, ...kids) {
  const n = document.createElement(tag)
  n.className = cls
  n.append(...kids.filter((x) => x !== undefined && x !== null && x !== false))
  return n
}
const box = (cls, ...kids) => el('div', cls, ...kids)
function button(content, fn, cls = '', id) {
  const b = el('button', cls, ...(Array.isArray(content) ? content : [content]))
  if (id) b.id = id
  if (!fn) b.disabled = true
  else b.onclick = fn
  return b
}
const cache = new WeakMap()
function print(canvas, cls, alt = '') {
  if (!cache.has(canvas)) cache.set(canvas, canvas.toDataURL('image/png'))
  const img = el('img', cls)
  img.src = cache.get(canvas)
  img.alt = alt
  img.draggable = false
  return img
}
const glyph = (k) => print(icon(k), 'icon', WORDS[k] || '')
const avatar = (i) => print(portrait(i), 'avatar')
const cardImage = (c) => print(face(c), 'face', c.name)
function panel(title, ...body) {
  $('#modal').replaceChildren(el('h2', '', title), ...body.filter(Boolean))
  $('#modal').scrollTop = 0
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
}
function close() {
  dialog.close()
}
$('#close').onclick = close
function onBackdrop(e) {
  const r = dialog.getBoundingClientRect()
  return (
    e.target === dialog &&
    (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
  )
}
let backdrop = false
dialog.onpointerdown = (e) => {
  backdrop = onBackdrop(e)
}
dialog.onclick = (e) => {
  if (backdrop && onBackdrop(e)) close()
  backdrop = false
}
dialog.onclose = () => {
  backdrop = false
}
function toast(s) {
  const out = $('output')
  clearTimeout(toastClock)
  out.textContent = s
  out.hidden = !s
  toastClock = setTimeout(() => (out.hidden = true), 2000)
}
function remember(k, value) {
  try {
    localStorage.setItem(k, value)
  } catch {}
}
function audio() {
  music.set(on)
  $('#sound').textContent = on ? '♫ 声音' : '静音'
}
$('#sound').textContent = on ? '♫ 声音' : '静音'
$('#sound').onclick = () => {
  on = !on
  audio()
  remember('pil.sound', on ? 'on' : 'off')
  music.hit('tap')
}
function readLeaf(page = bookmark(game)) {
  const [title, quote, excerpt] = leaves[page]
  const source = el('a', 'source', '英文原文 ↗')
  source.href = textURL
  source.target = '_blank'
  source.rel = 'noopener noreferrer'
  const prev = button('上一页', page > 0 ? () => readLeaf(page - 1) : null)
  const next = button('下一页', page + 1 < leaves.length ? () => readLeaf(page + 1) : null)
  panel(
    '天路历程 · ' + title,
    box(
      'leaf',
      vignette(page),
      el('p', 'rubric', '约翰·班扬　第一部　·　第 ' + (page + 1) + ' / 12 页'),
      el('blockquote', '', '“' + quote + '”'),
      el('p', 'excerpt', excerpt),
      box('turn-leaf', prev, game ? button('当前书签', () => readLeaf(bookmark(game))) : source, next),
      box(
        'fine',
        '原著选读 · 英文摘句与中文梗概。四天十二轮各对应一页，独立于桌游角色、任务与计分。',
        game && source,
      ),
    ),
    game?.over && button('返回计分册', results, 'wide'),
  )
  music.hit('draw')
}
$('#reading').onclick = () => readLeaf()
$('#help').onclick = () =>
  panel(
    '林间旅行手记',
    button('班扬《天路历程》 · 原著伴读', () => readLeaf(), 'wide'),
    box('intro', '四天旅程，每天每人行动三次。完成冒险和公共任务，赢得最多星星。'),
    ...[
      [
        'map',
        '启程',
        '从角落拿一件物品。点地图上的亮牌查看目的地和可用走法，或先点交通工具筛选。手指拖动棋盘、双指缩放，点「全景」重置。',
      ],
      ...MOVES.map((m) => [m.id, m.name, m.desc]),
      [
        'fire',
        '每天选四种走法中的三种',
        '每种当天只能用一次。抵达营火招募同伴，其余格子拾取物品。同格没有牌就从对应牌堆补抽。',
      ],
      [
        'companion',
        '激活伙伴',
        '手牌的方形标记与角色匹配时，可出牌发动能力，也可以拿一枚幸运草。领队可再次移动和预留冒险。每位角色只保留一件物品。',
      ],
      [
        'adventure',
        '完成一件冒险',
        '检查同伴类型和物品颜色。力量为红，交谈为蓝，荒野为绿，金色万能。手中与角色持有的物品都能支付。按要求让参与的同伴退休。也可以跳过。',
      ],
      [
        'quill',
        '或报名公共任务',
        '交三件对应物品，每人有两支羽毛笔。每个任务的前三席额外得 2、1、0 分。收集 1、2、3、4 张匹配卡分别得 1、2、4、6 分，退休同伴也算。',
      ],
      [
        'clover',
        '幸运草',
        '一枚可改变一次物品颜色或激活符号。两枚可改一次同伴类型，也能直接抽一张物品。终局每三枚得一分。',
      ],
      [
        'journey',
        '进阶旅程',
        '走访路标后翻开新路线。未完成的旅程每个已访地点得一分。总分相同先比较手牌数量，再平手则共享胜利。',
      ],
      [
        'sun',
        '单人挑战',
        '紫色驯鹰人每回合翻两张指令，先飞鹰、再猎人。他忽略同伴要求，余牌每张一分，开启旅程时额外加五分。',
      ],
    ].map(([ic, t, d]) => box('entry', glyph(ic), box('', el('strong', '', t), el('p', '', d)))),
    el(
      'p',
      'fine',
      '依据用户提供的 Pilgrims V17 制作。原作设计 Radim Jurda。未在说明书出现的单卡采用本作配置。',
    ),
  )
for (let i = 0; i < 22; i++) {
  const f = el('i', '')
  f.style.cssText =
    'left:' +
    Math.random() * 100 +
    '%;top:' +
    Math.random() * 100 +
    '%;animation-delay:-' +
    Math.random() * 13 +
    's;animation-duration:' +
    (6 + Math.random() * 7) +
    's'
  $('#motes').append(f)
}
function segment(label, items, selected, change, cls = '') {
  return box(
    'setting ' + cls,
    label && el('small', '', label),
    box(
      'segments',
      ...items.map(([id, title]) =>
        button(
          title,
          () => {
            change(id)
            setup()
          },
          id === selected ? 'picked' : '',
        ),
      ),
    ),
  )
}
function nameInput() {
  const input = el('input', 'name')
  input.maxLength = 8
  input.placeholder = '输入旅人昵称'
  input.value = username
  input.oninput = () => {
    username = input.value
  }
  return input
}
function setup() {
  const joined = !!invited(),
    solo = mode === 'solo'
  const root = $('#config')
  root.replaceChildren()
  if (joined) {
    root.append(
      box('desc', resume() ? '旅伴还在等你' : '朋友邀请你同行'),
      nameInput(),
      button(resume() ? '重连房间' : '加入房间', start, 'primary', 'start'),
      button('返回主画面', exitRoom, 'wide'),
    )
    return
  }
  root.append(
    segment(
      '',
      [
        ['solo', '驯鹰人'],
        ['ai', '人机'],
        ['pass', '同机'],
        ['online', '联机'],
      ],
      mode,
      (x) => (mode = x),
      'tabs',
    ),
  )
  root.append(
    box(
      'desc',
      {
        solo: '独自上路，与猎人和他的鹰一决高下。',
        ai: '一人带队，与电脑旅团比拼四天的收获。',
        pass: '轮流传递设备，交接时自动收起手牌。',
        online: '分享链接邀请朋友，电脑补足空位。',
      }[mode],
    ),
  )
  if (mode === 'online') root.append(nameInput())
  if (solo)
    root.append(
      segment(
        '难度',
        [
          ['easy', '轻松'],
          ['medium', '普通'],
          ['hard', '困难'],
          ['hardcore', '极限'],
        ],
        difficulty,
        (x) => (difficulty = x),
      ),
    )
  else
    root.append(
      segment(
        '人数',
        [2, 3, 4].map((n) => [n, n + ' 人']),
        count,
        (x) => (count = x),
      ),
    )
  root.append(
    segment(
      '领队',
      LEADERS[side].map((c, i) => [i, [avatar(i), c.name]]),
      role,
      (x) => (role = x),
      'roles',
    ),
  )
  root.append(
    box(
      'checks',
      button(
        '进阶旅程',
        () => {
          advanced = !advanced
          setup()
        },
        advanced ? 'enabled' : '',
      ),
      button(
        '领队 B 面',
        () => {
          side = side === 'A' ? 'B' : 'A'
          setup()
        },
        side === 'B' ? 'enabled' : '',
      ),
    ),
  )
  root.append(button(mode === 'online' ? '创建营地' : '踏上旅程　→', start, 'primary', 'start'))
  if (save)
    root.append(
      button('继续上次　·　第 ' + save.g.round + ' 天', () => beginLocal(save), 'wide', 'resume'),
    )
}
function settings() {
  return { count, advanced, side, roles: [role, ...[0, 1, 2, 3].filter((x) => x !== role)] }
}
function start() {
  if (mode === 'online') {
    audio()
    remember('pil.name', username)
    const restore = resume()
    $('#config').replaceChildren(box('desc', '正在点亮营火…'), button('退出', exitRoom))
    session = connect(
      {
        name: restore?.name || nickname(username),
        limit: invited() ? undefined : count,
        settings: settings(),
        restore,
      },
      receive,
      status,
    )
  } else if (save)
    panel(
      '开始新旅程？',
      box('intro', '本地只保留一局，开始后会覆盖上一次进度。'),
      button('出发', () => beginLocal(), 'primary'),
    )
  else beginLocal()
}
async function beginLocal(prior) {
  close()
  audio()
  if (!board) {
    // Paint an immediate acknowledgement before the first set of illustrated textures.
    const status = box('dealing', '正在铺开地图，分发旅途卡牌…')
    status.setAttribute('role', 'status')
    document.body.append(status)
    document.querySelector('header').inert = true
    $('#home').inert = true
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    status.remove()
    document.querySelector('header').inert = false
    $('#home').inert = false
  }
  if (prior) {
    game = prior.g
    human = prior.human
    mode = prior.mode
    count = prior.count
    advanced = game.advanced
    side = game.side
    role = game.players[0].role
    difficulty = game.difficulty || 'medium'
  } else {
    human = mode === 'pass' ? count : 1
    game = newGame({ ...settings(), difficulty, solo: mode === 'solo' })
  }
  enter()
  refresh(null, true)
}
function enter() {
  $('#home').hidden = true
  $('main').hidden = $('#menu').hidden = false
  document.body.classList.add('playing')
  if (!board) board = createBoard($('#world'), selectTile)
  music.hit('start')
}
function home() {
  clearTimeout(timer)
  close()
  game = null
  busy = passed = blocked = false
  filter = ''
  $('main').hidden = $('#menu').hidden = $('#veil').hidden = true
  $('#home').hidden = false
  $('#clock').replaceChildren()
  $('#reading').textContent = '伴读'
  document.body.classList.remove('playing')
  toast('')
  $('#flight').replaceChildren()
  setup()
}
function exitRoom() {
  session?.close()
  session = state = null
  history.replaceState(null, '', location.pathname + location.search)
  home()
}
function status(msg, failed = false) {
  blocked = true
  if (!game) $('#config').replaceChildren(box('desc', msg), button('退出', exitRoom, 'wide'))
  else {
    toast(msg)
    render()
  }
  if (failed)
    panel(
      '连接中断',
      box('intro', msg),
      button('重新连接', () => location.reload()),
      button('返回主画面', exitRoom),
    )
}
function lobby() {
  const label = state.seats.filter((s) => s.online).length + ' / ' + state.limit + ' 位旅人'
  const invite = el('input', 'name')
  invite.value = session.link
  invite.readOnly = true
  invite.onclick = () => invite.select()
  const copy = button(
    '复制邀请链接',
    async () => {
      try {
        await navigator.clipboard.writeText(session.link)
        copy.textContent = '已复制'
      } catch {
        invite.select()
        copy.textContent = '请手动复制'
      }
    },
    'wide',
  )
  $('#config').replaceChildren(
    box('desc', label + '　·　房主请保持在线'),
    box(
      'guests',
      ...state.seats.map((s, i) =>
        box('', s.name, i === state.seat ? ' · 你' : '', !s.online ? ' · 已离线' : ''),
      ),
    ),
    invite,
    copy,
    session.host
      ? button('全员出发　→', () => session.start(), 'primary', 'begin')
      : box('desc', '等待房主出发'),
    button('退出房间', exitRoom, 'wide'),
  )
}
function receive(data) {
  if (!session) return
  const prev = game,
    changed = state?.revision !== data.revision
  state = data
  blocked = busy = false
  if (!data.game) return lobby()
  game = data.game
  if (!prev) enter()
  if (changed) refresh(prev?.turn, !prev)
  else render()
}
const mine = () => (session ? state.seat === game.turn : game.turn < human)
const viewer = () => (session ? state.seat : mode === 'pass' ? game.turn : 0)
const totals = () => (session ? game.totals : scores(game))
function name(id) {
  const p = game.players[id]
  if (session) return state.seats[id].name + (id === state.seat ? ' · 你' : '')
  if (p.role === 4) return '驯鹰人'
  return (mode === 'pass' ? '玩家' + (id + 1) : id ? '电脑' : '你') + ' · ' + p.leader.name
}
function refresh(previous, opening = false) {
  close()
  filter = ''
  busy = false
  clearTimeout(timer)
  if (!session) {
    save = game.over ? null : { g: game, human, mode, count }
    remember(key, JSON.stringify(save))
  }
  choices = game.over ? [] : session ? state.choices : actions(game)
  passed = !session && mode === 'pass' && !game.over && (opening || previous !== game.turn)
  music.scene({ day: game.round, solo: game.solo })
  render()
  if (game.over) {
    music.hit('win')
    return results()
  }
  if (passed) {
    $('#flight').replaceChildren()
    toast('')
    const veil = $('#veil')
    veil.hidden = false
    veil.replaceChildren(
      avatar(game.players[game.turn].role),
      el('h2', '', name(game.turn)),
      box('', '请把设备交给这位旅人'),
      button(
        '查看我的行囊',
        () => {
          passed = false
          veil.hidden = true
          render()
        },
        'primary',
        'reveal',
      ),
    )
  }
  if (!opening) showEvent()
  if (!session && !mine()) {
    const act = () => {
      if (!game || game.over || session || mine()) return
      if (dialog.open) {
        timer = setTimeout(act, 300)
        return
      }
      play(chooseAI(game), true)
    }
    timer = setTimeout(act, fast ? 150 : game.event?.pos != null ? 1150 : 790)
  }
}
function play(i, auto = false) {
  if (!game || game.over || passed || busy || blocked || (!auto && !mine()) || !choices[i]) return
  close()
  const turn = game.turn
  if (session) {
    busy = true
    session.move({ action: i, revision: state.revision })
    return
  }
  if (apply(game, i)) refresh(turn)
  else toast('此行动已不可用')
}
setup()
const coordinate = (i) => 'ABCDE'[i % 5] + (Math.floor(i / 5) + 1)
function legal() {
  return !mine() || busy || blocked || passed ? [] : choices.map((a, i) => ({ ...a, i }))
}
function related(c) {
  return legal().filter((a) => a.card?.id === c.id || a.target === c.id)
}
function summary(c) {
  if (!c) return ''
  const t = []
  if (c.level) t.push('第 ' + c.level + ' 级')
  if (c.types?.length) t.push(c.types.map((k) => WORDS[k]).join(' / '))
  if (c.symbols) t.push(c.symbols.map((k) => WORDS[k]).join(' / ') + ' 激活')
  if (c.needs?.length) t.push('需要 ' + c.needs.map((k) => WORDS[k]).join('、'))
  if (c.retire) t.push('告别 ' + c.retire + ' 名')
  if (c.cost) t.push('支付 ' + c.cost.map((k) => WORDS[k]).join('、'))
  if (c.held) t.push('持有 ' + c.held.name)
  if (c.spots) t.push('路标 ' + c.spots.map(coordinate).join(' · '))
  return t.join('　')
}
function tile(c, cls = '', openCard = true) {
  if (!c) return box('card empty')
  const b = button(
    cardImage(c),
    openCard ? () => inspect(c) : undefined,
    'card ' + cls + (related(c).length ? ' available' : ''),
  )
  b.title = c.name + '　' + c.desc
  if (c.held) b.append(el('small', 'badge', c.held.name))
  if (c.signers?.length) b.append(el('small', 'badge', c.signers.length + '/3'))
  return b
}
function actionButton(a) {
  const hint = a.desc || ''
  const b = button(
    [a.card && cardImage(a.card), box('text', el('strong', '', a.label), hint && el('small', '', hint))],
    () => play(a.i),
    'choice ' + a.kind + (a.confirm ? ' confirm' : ''),
  )
  b.dataset.action = a.i
  return b
}
function details(c) {
  return c
    ? box(
        'details',
        cardImage(c),
        box(
          '',
          el('h3', '', c.name),
          el('p', '', summary(c)),
          box('benefit', c.desc),
          c.signers?.length ? el('p', '', '已报名　' + c.signers.map(name).join('、')) : null,
          c.held && button('查看 ' + c.held.name, () => inspect(c.held)),
        ),
      )
    : box('intro', '此处没有明牌，抵达后从对应牌堆抽牌。')
}
function inspect(c) {
  const options = related(c)
  panel(
    c.name,
    details(c),
    ...options.map(actionButton),
    !options.length &&
      game.phase === 'adventure' &&
      ['quest', 'adventure'].includes(c.kind) &&
      box('intro', '当前无法完成，请查看费用、同伴与羽毛笔余量。'),
  )
}
function selectTile(i) {
  if (!game || passed || dialog.open) return
  music.hit('tap')
  const card = game.board[i]
  const list = destinations().filter((a) => a.pos === i)
  panel(
    coordinate(i) + '　' + (CAMPS.includes(i) ? '篝火营地' : '林间小径'),
    details(card),
    ...list.map(actionButton),
    !list.length && box('intro', filter ? '已筛选走法，换一种走法再试。' : '该位置当前仅可查看。'),
  )
}
function destinations() {
  return legal().filter((a) => Number.isInteger(a.pos) && (!filter || !a.mode || a.mode === filter))
}
function library() {
  return box(
    'library',
    el('h3', '', glyph('adventure'), '冒险委托'),
    box('shelf', ...game.display.map((c) => tile(c))),
    el('h3', '', glyph('quill'), '公共任务'),
    box('shelf', ...game.quests.map((c) => tile(c))),
    box('fine', '每人两支羽毛笔。先报名额外得分。'),
  )
}
function party(p) {
  const members = [p.leader, ...p.party].filter(Boolean)
  return box(
    'company',
    box(
      'shelf',
      ...members.map((c) => tile(c)),
      ...p.reserve.map((c) => tile(c)),
      p.journey && tile(p.journey),
    ),
  )
}
function inspectPlayer(id) {
  const p = game.players[id]
  const group = (title, cards) =>
    cards.length && box('collection', el('h3', '', title), box('shelf', ...cards.map((c) => tile(c))))
  panel(
    name(id),
    box('intro', '行囊 ' + p.hand.length + '　幸运草 ' + p.clovers + '　羽毛笔 ' + p.quills),
    p.journey &&
      box(
        'benefit',
        '旅程　' +
          p.journey.name +
          '　' +
          p.journey.spots.map((i) => coordinate(i) + (p.visited.includes(i) ? ' ✓' : '')).join('　'),
      ),
    party(p),
    (id === viewer() || game.over) && group('行囊', p.hand),
    group('已完成冒险', p.done),
    group('退休同伴', p.retired),
    group('走过的旅程', p.trips),
  )
}
function results() {
  const tally = totals()
  panel(
    game.over ? '营火夜话 · 旅程终章' : '旅行计分册',
    game.over &&
      box(
        'victory',
        game.winners.map(name).join('、') + (game.winners.length > 1 ? ' 共享胜利' : ' 获胜'),
      ),
    ...tally.map((s, id) =>
      button(
        [
          avatar(game.players[id].role),
          box(
            'text',
            el('strong', '', name(id)),
            el(
              'small',
              '',
              '冒险 ' +
                s.adventures +
                '  ·  任务 ' +
                s.quests +
                '  ·  旅程 ' +
                s.journeys +
                '  ·  幸运草 ' +
                s.clovers +
                (game.players[id].role === 4 ? '  ·  物品 ' + s.items : ''),
            ),
          ),
          el('b', '', s.total + ' ★'),
        ],
        () => inspectPlayer(id),
        'score',
      ),
    ),
    box('fine', '同分先比较行囊中的剩余手牌。点名字查看旅程和伙伴。'),
    game.over && button('翻开终页 · 天城', () => readLeaf(11), 'wide'),
    game.over &&
      (!session || session.host) &&
      button(
        '再走一程',
        () => {
          if (session) session.start()
          else beginLocal()
        },
        'primary',
      ),
    game.over && button('回主画面', session ? exitRoom : home, 'wide'),
  )
}
function journal() {
  panel(
    '沿途见闻',
    ...game.log
      .slice()
      .reverse()
      .map((s) => box('line', s)),
  )
}
function menu() {
  panel(
    '林间营地',
    box('intro', session ? '本桌采用好友联机。房主须保持页面在线。' : '每次行动都会自动保存。'),
    ...(session
      ? state.seats.map((s, id) =>
          box(
            'line',
            s.name + '　' + (s.ai ? '电脑' : id === 0 ? '房主' : s.online ? '在线' : '离线'),
            !s.online &&
              !s.ai &&
              session.host &&
              !game.over &&
              button('电脑接管', () =>
                panel(
                  '接管后本局不能再回座',
                  button(
                    '确认接管',
                    () => {
                      session.replace(id)
                      close()
                    },
                    'primary',
                  ),
                ),
              ),
          ),
        )
      : []),
    !session &&
      mode !== 'pass' &&
      button(
        fast ? '电脑速度 · 快' : '电脑速度 · 正常',
        () => {
          fast = !fast
          remember('pil.fast', fast ? '1' : '0')
          menu()
        },
        'wide',
      ),
    button('沿途见闻', journal, 'wide'),
    button('计分册', results, 'wide'),
    button(
      session ? '离开房间' : '返回主画面',
      session
        ? () =>
            panel(
              '确认离开？',
              box('intro', session.host ? '离开后将结束整个房间。' : '离开将释放你的回座凭据。'),
              button('离开房间', exitRoom, 'primary'),
            )
        : home,
      'wide',
    ),
  )
}
$('#menu').onclick = menu
$('#fit').onclick = () => board.fit()
$('#tilt').onclick = () => board.tilt()
$('#plus').onclick = () => board.zoom(1.25)
$('#minus').onclick = () => board.zoom(0.8)
function showEvent() {
  const ev = game.event
  if (!ev) return
  const kind = {
    corner: 'move',
    take: 'draw',
    activate: 'activate',
    quest: 'quest',
    adventure: 'quest',
    falcon: 'bird',
    retire: 'recruit',
    move: 'move',
    clover: 'clover',
    journey: 'quest',
    draw: 'draw',
  }[ev.kind]
  const pos = ev.pos,
    card = ev.card
  const actor = game.players[ev.seat]
  music.hit(ev.bird ? 'bird' : card?.kind === 'companion' ? 'recruit' : kind || 'tap')
  if (passed) return
  const message = game.log.at(-1)
  if (ev.text && message) toast(message)
  if (
    (ev.private && ev.seat !== viewer()) ||
    !motion ||
    !actor ||
    !Number.isInteger(pos) ||
    pos < 0 ||
    !card ||
    !board.point
  )
    return
  const origin = board.point(pos)
  if (!origin) return
  const dest = $('#players').children[ev.seat].getBoundingClientRect()
  const node = cardImage(card)
  $('#flight').replaceChildren(node)
  const anim = node.animate(
    [
      {
        left: origin.x + 'px',
        top: origin.y + 'px',
        transform: 'translate(-50%,-50%) rotate(-9deg) scale(.5)',
      },
      { offset: 0.5, left: '50%', top: '42%', transform: 'translate(-50%,-50%) rotate(4deg) scale(1)' },
      {
        left: dest.x + dest.width / 2 + 'px',
        top: dest.y + 'px',
        transform: 'translate(-50%,-50%) scale(.22)',
        opacity: 0,
      },
    ],
    { duration: 850, easing: 'ease-in-out' },
  )
  anim.onfinish = () => node.remove()
}
function drawTable() {
  const e = game.event
  board.update({
    tiles: game.board.map((c) => (c ? face(c) : null)),
    players: game.players.map((p) => ({
      pos: p.pos,
      bird: p.bird < 0 ? null : p.bird,
      role: p.role,
      color: colors[p.role],
    })),
    turn: game.turn,
    legal: [...new Set(destinations().map((a) => a.pos))],
    selected: null,
    camps: CAMPS,
    waypoints:
      game.players[viewer()].journey?.spots.filter((i) => !game.players[viewer()].visited.includes(i)) ||
      [],
    last: e && e.pos >= 0 ? { from: e.from, to: e.pos, player: e.seat, bird: e.bird } : null,
  })
}
const stageNames = {
  corner: '选起点',
  move: '出行',
  retire: '道别',
  ability: '能力',
  activate: '激活',
  journey: '旅程',
  adventure: '冒险',
  pay: '支付',
  falcon: '放鹰',
  end: '终章',
}
function render() {
  const p = game.players[viewer()],
    active = game.players[game.turn]
  const title = stageNames[game.phase] || '旅行'
  const canAct = mine() && !passed && !game.over && !blocked
  const list = legal()
  const tally = totals()
  const page = bookmark(game)
  const reading = $('#reading')
  if (reading.dataset.page !== String(page) || reading.textContent === '伴读') {
    reading.dataset.page = page
    reading.replaceChildren('伴读', el('span', 'leaf-title', ' · ' + leaves[page][0]))
    reading.title = leaves[page][0]
  }
  $('#clock').replaceChildren(
    glyph('sun'),
    el('b', '', '第 ' + Math.min(4, game.round) + ' 天'),
    box('pips', ...[1, 2, 3, 4].map((n) => el('i', n <= game.round ? 'lit' : ''))),
    el('span', '', game.over ? '终章' : game.step + ' / 3'),
  )
  $('#players').replaceChildren(
    ...game.players.map((hero, i) => {
      const b = button(
        [
          avatar(hero.role),
          box(
            'stats',
            el('b', '', name(i)),
            box('tokens', glyph('clover'), hero.clovers, glyph('item'), hero.hand.length),
          ),
          el('strong', '', tally[i].total + '★'),
        ],
        () => inspectPlayer(i),
        'player' + (i === game.turn && !game.over ? ' active' : ''),
      )
      b.style.setProperty('--player', colors[hero.role])
      return b
    }),
  )
  $('#market').replaceChildren(
    library(),
    ...(p.journey
      ? [
          button(
            [glyph('journey'), p.journey.name + '　' + p.visited.length + '/3'],
            () => inspect(p.journey),
            'wide',
          ),
        ]
      : []),
    button('计分册', results, 'wide'),
    button('沿途见闻', journal, 'wide'),
    box(
      'history',
      ...game.log
        .slice(-3)
        .reverse()
        .map((s) => box('', s)),
    ),
  )
  $('#team').replaceChildren(
    box('heading', glyph('hat'), '同行旅伴', el('span', '', glyph('quill'), p.quills)),
    party(p),
  )
  $('#shortcuts').replaceChildren(
    button([glyph('companion'), '队伍'], () => inspectPlayer(viewer())),
    button([glyph('adventure'), '冒险'], () => panel('悬赏栏', library())),
    button([glyph('vp'), '计分'], results),
    button([glyph('map'), '见闻'], journal),
  )
  $('#hand').replaceChildren(
    box('bag', glyph('item'), '行囊', p.hand.length),
    box('cards', ...(!passed && p.hand.length ? p.hand.map((c) => tile(c)) : [box('fine', '暂无物品')])),
  )
  const prompt = $('#prompt')
  const notice = game.over
    ? '旅程结束'
    : blocked
      ? '正在重连…'
      : !canAct
        ? name(game.turn) + ' 正在行动'
        : game.prompt
  prompt.replaceChildren(box('stageName', title), el('strong', '', notice))
  const options = $('#options')
  options.replaceChildren()
  if (game.over) {
    options.append(button('查看终局', results, 'primary'))
  } else if (canAct) {
    if (game.phase === 'move' && list.some((a) => a.mode)) {
      options.append(
        box(
          'transport',
          ...MOVES.map((m) => {
            const available = list.some((a) => a.mode === m.id)
            const b = button(
              [
                glyph(m.id),
                box(
                  '',
                  el('b', '', m.name),
                  el('small', '', p.used.includes(m.id) ? '今日已用' : m.desc),
                ),
              ],
              available
                ? () => {
                    filter = filter === m.id ? '' : m.id
                    render()
                  }
                : null,
              filter === m.id ? 'current' : '',
            )
            b.dataset.mode = m.id
            return b
          }),
        ),
      )
    }
    if (destinations().length)
      options.append(
        button(
          [
            glyph('map'),
            filter ? MOVES.find((m) => m.id === filter).desc : '点亮牌查看去向',
            el('b', '', destinations().length + ' ›'),
          ],
          () => panel('可选地点', ...destinations().map(actionButton)),
          'routes',
        ),
      )
    const nonMap = list.filter((a) => a.pos == null)
    const priority = (a) =>
      a.confirm ? 0 : ['clover', 'skip', 'cancel'].includes(a.kind) ? 1 : a.kind === 'draw' ? 3 : 2
    nonMap.sort((a, b) => priority(a) - priority(b))
    for (const a of nonMap) options.append(actionButton(a))
    if (['move', 'corner'].includes(game.phase))
      options.append(
        box(
          'tip',
          glyph('fire'),
          game.phase === 'corner'
            ? '先从金色角落选一张牌。出发后，营火格带来新伙伴，其他地点可以收集物品。'
            : '同一天只能用一次相同走法。选中后再点一次即可取消筛选。',
        ),
      )
    if (list.length > 1 && list.some((a) => a.pos == null))
      options.append(
        button('全部行动　' + list.length, () => panel('全部行动', ...list.map(actionButton)), 'more'),
      )
  } else {
    options.append(
      box('waiting', avatar(active.role), box('text', game.log.at(-1) || '在林间寻找方向…')),
    )
    if (game.falconCard)
      options.append(button('查看指令 · ' + game.falconCard.name, () => inspect(game.falconCard)))
  }
  if (session && state.seats.some((s) => !s.ai && !s.online))
    options.prepend(button('有人掉线 · 查看房间', menu, 'wide warn'))
  options.scrollTop = 0
  drawTable()
}

window.addEventListener('dream-language', () => {
  if (game) render()
})
