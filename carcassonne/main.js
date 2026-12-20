import { createBoard } from './board.js'
import { colors, paint } from './landscape.js'
import { ai, newGame, shape, placements, followers, play } from './rules.js'
import { Music } from './sound.js'

const $ = (id) => document.querySelector(id),
  dialog = $('dialog')
const music = new Music(),
  key = 'cc.valley.1'
const board = createBoard(pick)
const terms = { C: '骑士', R: '盗贼', M: '修士', F: '农夫' },
  landforms = { C: '城堡', R: '道路', M: '修道院', F: '农田' }
let n = 2,
  humans = 1,
  river = false,
  g,
  move,
  index = -1,
  moves = [],
  rotation = 0,
  legal = [],
  record = [],
  aiClock,
  replayClock,
  toastClock,
  saved,
  on = true,
  aiActing = false
const name = (p) =>
  p < humans ? (humans === 1 ? '你' : '玩家 ' + (p + 1)) : ['', '阿黛尔', '雨果', '西蒙', '埃莉诺'][p]
function button(s, fn, parent, active = false) {
  const el = document.createElement('button')
  el.textContent = s
  el.onclick = fn
  el.classList.toggle('selected', active)
  parent.appendChild(el)
  return el
}
function popup(title, body, actions = []) {
  $('dialog h2').textContent = title
  const box = $('dialog div')
  box.textContent = body
  for (const [s, fn] of actions)
    button(
      s,
      () => {
        dialog.close()
        fn()
      },
      box,
    )
  if (!dialog.open) dialog.showModal()
  box.scrollTop = 0
}
$('#close').onclick = () => dialog.close()
function toast(s) {
  clearTimeout(toastClock)
  $('output').textContent = s
  toastClock = setTimeout(() => ($('output').textContent = ''), 2350)
}
$('#help').onclick = () =>
  popup(
    '晨雾城垣 · 规则书',
    `① 拼放　亮起的金框包括可以旋转后放置的位置。点一下选址，再点同一格或按 R 切换合法方向。也可先转左下角的牌，再选位置。四边必须吻合，接角不算。无合法位置的牌自动弃掉。

② 派遣　点地块上的标记或底部按钮，选择新地块上的一处地貌。连通区域里只要已有任何人的随从，就不能再派。可以跳过。每人有七名随从，农夫留到终局。

③ 结算　封闭道路每块 1 分。完整城市每块与每枚盾徽各 2 分，只有两段的小城改为各 1 分。修道院周围八格集齐得 9 分。建筑完工，区域内随从都回手。合并区域中人数最多者得分，平手各得全分。

④ 终局　未完成的路和城每块 1 分，盾徽 1 分，修道院按自身加周围地块数计。每座完整城市分别比较所有相邻农田的农夫总数，多数者各得 4 分。总分最高者胜。

河流开局　以泉眼替代起始地块。依次铺十段河道与湖泊，再抽常规牌。不可连续同向转弯，不能在河水上派人。

拖动桌面平移，滚轮或双指缩放。点「全景」看全部领土。进度保存在本机。`,
  )
$('#sound').onclick = () => {
  on = !on
  music.set(on)
  $('#sound').textContent = on ? '♫ 音乐' : '音乐关'
}
$('#tilt').onclick = board.tilt
$('#fit').onclick = board.fit
$('#plus').onclick = () => board.zoom(1.27)
$('#minus').onclick = () => board.zoom(0.78)
function controls() {
  for (const [selector, labels, k, fn] of [
    [
      '#seats',
      [2, 3, 4, 5],
      n - 2,
      (i) => {
        n = i + 2
        humans = Math.min(humans, n)
      },
    ],
    [
      '#humans',
      Array.from({ length: n }, (_, i) => (i === 0 ? '1 + AI' : i + 1)),
      humans - 1,
      (i) => (humans = i + 1),
    ],
    ['#modes', ['经典 72', '河流 83'], Number(river), (i) => (river = !!i)],
  ]) {
    const box = $(selector)
    box.replaceChildren()
    labels.forEach((s, i) =>
      button(
        s,
        () => {
          fn(i)
          controls()
        },
        box,
        k === i,
      ),
    )
  }
  $('#resume').hidden = !saved
  if (saved) $('#resume').textContent = '继续上局 · 已铺 ' + saved.g.board.length + ' 块'
}
function menu() {
  clearTimeout(replayClock)
  clearTimeout(aiClock)
  $('main').hidden = $('#menu').hidden = true
  $('#setup').hidden = false
  g = null
  controls()
  const sample = [
    ['W1', 'U1', 'V3', 'B0', 'E2'],
    ['V0', 'M1', 'T1', 'O2', 'W2'],
    ['E1', 'S0', 'C0', 'Q2', 'D3'],
    ['E0', 'P0', 'T3', 'M3', 'A0'],
    ['B0', 'V3', 'W0', 'U1', 'V0'],
  ]
  const tiles = sample.flatMap((row, z) =>
    row.map((v, x) => ({ id: v[0], x: x - 2, z: z - 2, r: +v[1] })),
  )
  tiles[10].pawn = { player: 0, index: 1 }
  tiles[18].pawn = { player: 1, index: 0 }
  board.update(tiles, [], null, [], -1, [], false, true)
}
try {
  saved = JSON.parse(localStorage.getItem(key))
} catch {}
menu()
function save() {
  saved = g.over ? null : { g, humans, record }
  try {
    localStorage.setItem(key, JSON.stringify(saved))
  } catch {}
}
function start(prior) {
  music.set(on)
  if (prior) {
    g = prior.g
    humans = prior.humans
    record = prior.record
    river = g.river
    n = g.scores.length
  } else {
    g = newGame(n, river)
    record = []
  }
  $('#setup').hidden = true
  $('main').hidden = $('#menu').hidden = false
  save()
  toast('')
  turn()
}
$('#start').onclick = () =>
  saved
    ? popup('另开一局？', '开始新游戏会覆盖尚未结束的这一局。', [['开新局', () => start()]])
    : start()
$('#resume').onclick = () => start(saved)
$('#menu').onclick = () =>
  popup('晨雾城垣', g.over ? '本局已结算。' : '每次确认落子后自动保存进度。', [
    [g.over ? '返回主画面' : '保存并返回', menu],
    ['查看战报', report],
  ])
$('#log').onclick = report
function report() {
  const totals = g.scores.map((v, i) => name(i) + '　' + v + ' 分').join('　')
  popup(
    '领地战报',
    totals +
      '\n\n' +
      (record.slice().reverse().join('\n') || '还没有人落子。') +
      (g.discarded.length ? '\n\n无处拼放的弃牌 ' + g.discarded.length + ' 张' : ''),
  )
}
// The final board keeps insertion order. Show the expansion without placing
// end-game farmers early or changing the persisted game.
function replay() {
  clearTimeout(replayClock)
  toast('')
  let i = 1,
    playing = true
  const box = $('#options')
  box.replaceChildren()
  const track = document.createElement('input')
  track.type = 'range'
  track.min = 1
  track.max = g.board.length
  track.setAttribute('aria-label', '回看拼放顺序')
  const pause = button(
    '暂停',
    () => {
      playing = !playing
      if (playing && i === g.board.length) i = 0
      tick()
    },
    box,
  )
  box.appendChild(track)
  $('#play').textContent = '回终局'
  $('#play').onclick = () => {
    clearTimeout(replayClock)
    draw()
    board.fit()
  }
  function paintFrame() {
    track.value = i
    const tiles = g.board.slice(0, i).map(({ id, x, z, r }) => ({ id, x, z, r }))
    board.update(tiles, [], null, [], -1, [], playing)
    $('#prompt').textContent =
      '城邦生长　' +
      i +
      ' / ' +
      g.board.length +
      '　' +
      (i > 1 ? record[i - 2].split('\n')[0].replace(/^.*?· /, '') : '起始地块')
    pause.textContent = playing ? '暂停' : i === g.board.length ? '重播' : '继续'
  }
  track.oninput = () => {
    clearTimeout(replayClock)
    playing = false
    i = +track.value
    paintFrame()
  }
  function tick() {
    clearTimeout(replayClock)
    if (!playing) {
      pause.textContent = '继续'
      return
    }
    if (document.hidden || dialog.open) {
      replayClock = setTimeout(tick, 300)
      return
    }
    i++
    if (i === g.board.length) playing = false
    else replayClock = setTimeout(tick, 320)
    if (i % 4 === 0) music.hit('land')
    paintFrame()
  }
  paintFrame()
  replayClock = setTimeout(tick, 500)
}
function result() {
  const best = Math.max(...g.scores)
  const winners = g.scores.flatMap((s, i) => (s === best ? [name(i)] : []))
  const lines = g.scores
    .map((v, i) => ({ v, i }))
    .sort((a, b) => b.v - a.v)
    .map(
      ({ i, v }, j) =>
        '第 ' + (g.scores.filter((w) => w > v).length + 1) + ' 名　' + name(i) + '　' + v + ' 分',
    )
  popup(
    winners.join('、') + (winners.length > 1 ? ' 并列获胜' : ' 获胜'),
    lines.join('\n') +
      '\n\n共铺 ' +
      g.board.length +
      ' 块 · 弃牌 ' +
      g.discarded.length +
      ' 张\n' +
      record.at(-1),
    [
      ['回看城邦生长', replay],
      ['逐手计分', report],
      ['再来一局', menu],
    ],
  )
}
function turn(events = [], drop = false) {
  move = null
  index = -1
  legal = []
  rotation = 0
  moves = placements(g)
  aiActing = !g.over && g.turn >= humans
  draw(events, drop)
  if (g.over) {
    music.hit('win')
    result()
    return
  }
  if (!aiActing) return
  function act() {
    if (dialog.open) {
      aiClock = setTimeout(act, 450)
      return
    }
    const plan = ai(g)
    move = { x: plan.x, z: plan.z, r: plan.r }
    index = plan.index
    rotation = plan.r
    draw()
    aiClock = setTimeout(commit, 640)
  }
  aiClock = setTimeout(act, events.length ? 1430 : 790)
}
function commit() {
  if (aiActing && dialog.open) {
    aiClock = setTimeout(commit, 400)
    return
  }
  if (!move || g.over) return
  const seat = g.turn
  const position = move.x + '，' + move.z
  const who = index < 0 ? '保留随从' : terms[shape(g.current, move.r).features[index].type]
  const events = play(g, move, index)
  const lines = events.map(
    (e) => landforms[e.type] + ' ' + e.players.map(name).join('、') + ' +' + e.points,
  )
  record.push(
    g.board.length -
      1 +
      ' · ' +
      name(seat) +
      '　(' +
      position +
      ') ' +
      who +
      (lines.length ? '\n' + lines.join(' / ') : ''),
  )
  toast(lines.length ? lines.slice(0, 3).join('　') : name(seat) + ' · ' + who)
  music.hit(lines.length ? 'score' : 'land')
  save()
  turn(events, true)
}
function pick(pos, pawn) {
  if (!g || g.over || aiActing || dialog.open) return
  if (pawn != null) {
    index = index === pawn ? -1 : pawn
    music.hit('pawn')
    draw()
    return
  }
  const valid = moves.filter((t) => t.x === pos.x && t.z === pos.z)
  if (!valid.length) return toast('点带有 ＋ 的金框，选择相邻的地块')
  if (move && move.x === pos.x && move.z === pos.z) return rotate()
  setMove(valid.find((t) => t.r === rotation) || valid[0])
}
function setMove(m) {
  move = m
  rotation = m.r
  legal = followers(g, m)
  index = -1
  music.hit('rotate')
  draw()
}
function rotate() {
  if (!g || aiActing || g.over) return
  if (move) {
    const options = moves.filter((t) => t.x === move.x && t.z === move.z)
    if (options.length < 2) return toast('该位置只有一个方向能拼合')
    setMove(options[(options.indexOf(move) + 1) % options.length])
  } else {
    rotation = (rotation + 1) % 4
    music.hit('rotate')
    draw()
  }
}
$('#rotate').onclick = rotate
document.onkeydown = (e) => {
  if (!dialog.open && e.key.toLowerCase() === 'r') rotate()
}
function draw(events = [], drop = false) {
  const ghost = move ? { ...move, id: g.current, player: g.turn } : null
  board.update(g.board, aiActing ? [] : moves, ghost, legal, index, events, drop)
  $('#scores').innerHTML = g.scores
    .map(
      (s, i) =>
        '<div class="seat ' +
        (!g.over && i === g.turn ? 'active' : '') +
        '"><div><i style="background:' +
        colors[i] +
        '"></i>' +
        name(i) +
        '</div><span>随从 ' +
        g.left[i] +
        '</span><b>' +
        s +
        '</b></div>',
    )
    .join('')
  const choices = $('#options'),
    btn = $('#play')
  choices.replaceChildren()
  $('#rotate').disabled = btn.disabled = aiActing
  $('#rotate').hidden = g.over
  if (g.over) {
    $('#prompt').textContent = '终局 · 全部地貌已结算'
    button('回看城邦生长', replay, choices)
    button('再来一局', menu, choices)
    btn.textContent = '计分榜'
    btn.onclick = result
    return
  }
  const tile = $('#rotate canvas')
  tile.title = shape(g.current, rotation)
    .edges.split('')
    .map((kind, i) => '北东南西'[i] + ' · ' + { F: '草地', C: '城墙', R: '道路', W: '河流' }[kind])
    .join('　')
  tile.getContext('2d').drawImage(paint(g.current, rotation), 0, 0)
  const turnTitle =
    name(g.turn) +
    (aiActing ? ' · 电脑行动' : ' · 第 ' + g.board.length + ' 手') +
    '　余牌 ' +
    g.deck.length
  $('#prompt').textContent = turnTitle
  btn.textContent = aiActing ? '思考中' : move ? (index >= 0 ? '确认派遣' : '只铺地块') : '预览'
  btn.onclick = () => {
    if (move) commit()
    else {
      const m = moves.find((m) => m.r === rotation) || moves[0]
      setMove(m)
    }
  }
  if (!move || aiActing) {
    choices.textContent = aiActing
      ? '正在规划下一处领地…'
      : g.current.length > 1
        ? '沿河口拼放 · 河上不能派人'
        : '点金框选址 · 再点同一格旋转'
    return
  }
  const fs = shape(g.current, rotation).features
  if (!legal.length)
    choices.textContent = g.left[g.turn] ? '地貌已被占领，可直接落子' : '随从已用完，可直接落子'
  for (const i of legal) {
    const f = fs[i],
      kind = terms[f.type]
    const label =
      kind +
      (fs.filter((e) => e.type === f.type).length > 1
        ? '·' +
          (f.type === 'F'
            ? ['北左', '北右', '东上', '东下', '南右', '南左', '西下', '西上'][f.sides[0]]
            : '北东南西'[f.sides[0]])
        : '')
    button(label, () => pick(null, i), choices, index === i)
  }
  button(
    '撤回',
    () => {
      move = null
      index = -1
      legal = []
      draw()
    },
    choices,
  )
}
