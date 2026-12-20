import { connect, invited, resume } from './network.js'
import { nickname, guides } from './room.js'
import { createBoard } from './board.js'
import { colors, paint } from './landscape.js'
import { ai, newGame, shape, placements, followers, play, forecast } from './rules.js'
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
let online = !!invited(),
  session,
  state,
  pending = false,
  disconnected = false,
  previewing = false
const mine = () => !session || state?.seat === g?.turn
const name = (p) =>
  state
    ? nickname(state.seats[p].name, p)
    : p < humans
      ? humans === 1
        ? '你'
        : '玩家 ' + (p + 1)
      : guides[p]
const remaining = () => g.remaining ?? g.deck.length
const actor = (p) => (session && p === state.seat ? name(p) + ' · 你' : name(p))
const outcome = (e, names) =>
  landforms[e.type] +
  ' ' +
  e.players.map((p) => (names ? names[p] : name(p))).join('、') +
  ' +' +
  e.points
function describe({ names, player, x, z, kind, awards }, step) {
  return (
    step +
    1 +
    ' · ' +
    names[player] +
    '　(' +
    x +
    '，' +
    z +
    ') ' +
    (terms[kind] || '保留随从') +
    (awards.length ? '\n' + awards.map((e) => outcome(e, names)).join(' / ') : '')
  )
}
function rememberName() {
  const el = $('#nickname')
  if (el.value.trim())
    try {
      localStorage.setItem('cc.name', nickname(el.value))
    } catch {}
  return el.value
}
try {
  $('#nickname').value = localStorage.getItem('cc.name') || ''
} catch {}
function mode(enabled) {
  online = enabled
  const joining = online && !!invited()
  $('#tabs').hidden = joining
  $('#named').hidden = !online
  $('#online').classList.toggle('selected', enabled)
  $('#local').classList.toggle('selected', !enabled)
  $('#humans').parentElement.hidden = online
  $('#seats').parentElement.hidden = $('#modes').parentElement.hidden = joining
  $('#start').textContent = joining
    ? resume()
      ? '重连房间'
      : '加入好友房间'
    : online
      ? '创建房间'
      : '铺下第一块领土'
  $('#resume').hidden = joining ? false : online || !saved
  $('#resume').textContent = joining
    ? '返回主画面'
    : saved
      ? '继续上局 · 已铺 ' + saved.g.board.length + ' 块'
      : ''
}
$('#online').onclick = () => mode(true)
$('#local').onclick = () => mode(false)
function exitRoom() {
  session?.close()
  session = state = null
  pending = disconnected = previewing = false
  history.replaceState(null, '', location.pathname + location.search)
  online = false
  $('#menu').textContent = '本局'
  $('#connection').hidden = true
  $('#configure').hidden = false
  $('#waiting').hidden = true
  toast('')
  dialog.close()
  menu()
}
function confirmLeave() {
  if (!g || g.over) return exitRoom()
  popup(
    '离开房间？',
    session.host ? '你是房主，离开会结束所有人的联机对局。' : '你的座位会离线，房主可以让电脑接手。',
    [['确认离开', exitRoom]],
  )
}
function status(text, failed = false) {
  disconnected = true
  pending = false
  if (!g) $('#waiting p').textContent = text
  else {
    $('#connection').hidden = false
    $('#connection').textContent = text
    draw()
  }
  if (failed) {
    popup('房间连接', text, [
      ['重新连接', () => location.reload()],
      ['返回主画面', exitRoom],
    ])
  }
}
function launch() {
  music.set(on)
  const restore = resume()
  $('#waiting').hidden = false
  $('#configure').hidden = true
  $('#guests').replaceChildren()
  $('#begin').hidden = $('#inviteBar').hidden = true
  $('#waiting h3').textContent = invited() ? '加入好友牌桌' : '准备联机'
  session = connect(
    invited()
      ? { restore, name: restore?.name ?? rememberName() }
      : { name: rememberName(), limit: n, river },
    receive,
    status,
  )
}
$('#cancel').onclick = exitRoom
$('#begin').onclick = () => session?.start()
$('#link').onclick = (e) => e.target.select()
async function share(native) {
  const url = session.link
  try {
    if (native) await navigator.share({ title: '卡卡颂 · 晨雾城垣', url })
    else {
      await navigator.clipboard.writeText(url)
      if (g) toast('邀请已复制')
      else $('#waiting p').textContent = '已复制邀请链接，发给朋友即可入座。'
    }
  } catch (e) {
    if (e.name === 'AbortError') return
    if (g) popup('复制邀请链接', url)
    else {
      $('#link').select()
      $('#waiting p').textContent = '请长按或选中上面的链接复制。'
    }
  }
}
$('#share').onclick = () => share(true)
$('#copy').onclick = () => share(false)
function seatLabel(s, i) {
  return (
    i +
    1 +
    '　' +
    name(i) +
    (i === state.seat ? ' · 你' : '') +
    '　' +
    (!i ? '房主' : s.ai ? '电脑' : s.online ? '在线' : '离线')
  )
}
function lobby() {
  const { river, limit, seats } = state
  $('#waiting h3').textContent =
    (river ? '河流' : '经典') + '牌桌　' + seats.filter((s) => s.online).length + ' / ' + limit + ' 人'
  $('#guests').replaceChildren()
  for (let i = 0; i < limit; i++) {
    const li = document.createElement('li')
    li.textContent = seats[i] ? seatLabel(seats[i], i) : i + 1 + '　等待入座'
    li.style.setProperty('--tint', colors[i])
    $('#guests').appendChild(li)
  }
  $('#link').value = session.link
  $('#inviteBar').hidden = false
  $('#share').hidden = !navigator.share
  $('#begin').hidden = !session.host
  $('#begin').textContent =
    seats.filter((s) => s.online).length < limit ? '开局 · 电脑补足空位' : '所有人已到齐 · 开局'
  $('#waiting p').textContent = session.host
    ? '分享链接邀请朋友。开局后请保持房主页面在线。'
    : '已入座，等待房主开局。'
}
function roomInfo() {
  const options = []
  if (session.host && !g.over)
    state.seats.forEach((s, i) => {
      if (!s.online && !s.ai)
        options.push([
          '让电脑接替 ' + name(i),
          () => popup('确认托管？', '本局不能再切回真人。', [['确认接替', () => session.replace(i)]]),
        ])
    })
  popup(
    '好友房间 · ' + (state.river ? '河流' : '经典'),
    state.seats.map(seatLabel).join('\n') +
      '\n\n保留此标签页，刷新可重新连接。' +
      (session.host ? '房主需保持在线。' : ''),
    [...options, ['查看战报', report], ['离开房间', confirmLeave]],
  )
}
$('#connection').onclick = roomInfo
function receive(next) {
  if (!session) return
  if (next.preview) {
    if (!g || g.over || mine() || next.revision !== state.revision) return
    move = next.move
    index = move?.index ?? -1
    rotation = next.rotation
    previewing = !!move
    draw()
    return
  }
  const previous = state
  state = next
  disconnected = false
  pending = false
  if (!next.game) return lobby()
  const ended = next.game.over
  const changed = next.revision !== previous?.revision
  const drop = changed && !!previous?.game && next.history.length > 0
  const away = next.seats.find((s) => !s.ai && !s.online)
  $('#connection').hidden = !away || ended
  if (away) $('#connection').textContent = nickname(away.name) + ' 离线 · 查看房间'
  if (!changed) {
    if (!ended) {
      if (!mine() && !next.seats[g.turn].online) {
        move = null
        index = -1
        previewing = false
      }
      draw()
    }
    return
  }
  clearTimeout(replayClock)
  previewing = false
  g = next.game
  n = next.limit
  river = next.river
  record = next.history.map(describe)
  $('#setup').hidden = true
  $('main').hidden = $('#menu').hidden = false
  $('#menu').textContent = '房间'
  if (ended || !record.length) dialog.close()
  const last = next.history.at(-1)
  if (drop) {
    if (!mine() || !next.events.length) toast(record.at(-1).split('\n')[0])
    feedback(next.events)
  } else toast('已入座 · ' + name(next.seat))
  turn(drop ? next.events : [], drop, last)
}
function syncPreview() {
  if (!session || !mine() || g.over || pending || disconnected) return
  session.preview({
    revision: state.revision,
    rotation,
    move: move ? { x: move.x, z: move.z, r: move.r, index } : null,
  })
}
function feedback(events) {
  if (events.length)
    toast(
      events
        .slice(0, 3)
        .map((e) => outcome(e))
        .join('　'),
    )
  music.hit(
    events.length ? { R: 'road', C: 'city', M: 'abbey', F: 'farm' }[events[0].type] || 'score' : 'land',
  )
}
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

拖动桌面平移，滚轮或双指缩放。点「全景」看全部领土。试放时，分数旁的绿色加分只预估即时得分。

本地对局自动保存。联机时房主需保持在线，断线请用原标签页重连。房主可在「房间」里让电脑接管离线座位。`,
  )
const soundKey = 'cc.mix.1'
try {
  const prefs = JSON.parse(localStorage.getItem(soundKey))
  if (prefs) {
    on = !!prefs.on
    music.mix(prefs.level)
    if (!on) music.set(false)
  }
} catch {}
function soundLabel() {
  $('#sound').textContent = on ? '♫ 音乐' : '已静音'
}
function saveSound() {
  try {
    localStorage.setItem(soundKey, JSON.stringify({ on, level: music.level }))
  } catch {}
  soundLabel()
}
soundLabel()
$('#sound').onclick = () => {
  popup('城邦之声', (g?.river || (!g && river) ? '《河湾》' : '《晨雾城垣》') + ' · 竖琴与长笛')
  const box = $('dialog div')
  const master = document.createElement('button')
  const toggle = (enabled) => {
    on = enabled
    music.set(on)
    master.textContent = on ? '全部静音' : '开启声音'
    saveSound()
  }
  toggle(on)
  for (const [key, label] of Object.entries({ music: '配乐', ambience: '环境', effects: '音效' })) {
    const row = document.createElement('label')
    row.className = 'volume'
    row.textContent = label
    const slider = document.createElement('input'),
      value = document.createElement('span')
    slider.type = 'range'
    slider.value = Math.round(music.level[key] * 100)
    value.textContent = slider.value + '%'
    slider.oninput = () => {
      value.textContent = slider.value + '%'
      music.mix({ [key]: Number(slider.value) / 100 })
      if (!on) toggle(true)
      saveSound()
    }
    slider.onchange = () => {
      if (key === 'effects') music.hit('land')
    }
    row.append(slider, value)
    box.append(row)
  }
  master.onclick = () => toggle(!on)
  box.append(master)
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
  mode(online)
}
function menu() {
  if (session) return confirmLeave()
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
  online
    ? launch()
    : saved
      ? popup('另开一局？', '开始新游戏会覆盖尚未结束的这一局。', [['开新局', () => start()]])
      : start()
$('#resume').onclick = () => (invited() ? exitRoom() : start(saved))
$('#menu').onclick = () =>
  session
    ? roomInfo()
    : popup('晨雾城垣', g.over ? '本局已结算。' : '每次确认落子后自动保存进度。', [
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
      ...(session?.host ? [['原桌再战', () => session.start()]] : []),
      [session ? '离开房间' : '再来一局', menu],
    ],
  )
}
function turn(events = [], drop = false, last = null) {
  move = null
  index = -1
  legal = []
  rotation = 0
  moves = !mine() ? [] : (state?.riverMoves ?? placements(g))
  aiActing = !g.over && (session ? !mine() : g.turn >= humans)
  music.scene?.({ river: g.river, remaining: remaining() })
  draw(events, drop, last?.index >= 0 ? { player: last.player, index: last.index } : null)
  if (g.over) {
    music.hit('win')
    result()
    return
  }
  if (!aiActing || session) return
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
  if (!move || g.over || !mine() || pending || disconnected) return
  if (session) {
    pending = true
    $('#play').disabled = true
    session.move({ revision: state.revision, move: { x: move.x, z: move.z, r: move.r, index } })
    return
  }
  const seat = g.turn
  const kind = index < 0 ? null : shape(g.current, move.r).features[index].type
  const events = play(g, move, index)
  const last = {
    x: move.x,
    z: move.z,
    kind,
    index,
    player: seat,
    awards: events,
    names: g.scores.map((_, i) => name(i)),
  }
  record.push(describe(last, record.length))
  if (!events.length) toast(name(seat) + ' · ' + (terms[kind] || '保留随从'))
  feedback(events)
  save()
  turn(events, true, last)
}
function pick(pos, pawn) {
  if (!g || g.over || pending || disconnected || aiActing || dialog.open) return
  if (pawn != null) {
    if (!legal.includes(pawn)) return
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
  legal = m.legal ?? followers(g, m)
  index = -1
  $('output').textContent = ''
  music.hit('rotate')
  draw()
}
function rotate() {
  if (!g || aiActing || pending || disconnected || g.over) return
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
  if (
    !g ||
    dialog.open ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    e.repeat ||
    pending ||
    disconnected ||
    aiActing ||
    g.over
  )
    return
  if (e.key.toLowerCase() === 'r') rotate()
  if (e.key === 'Escape' && move) undo()
}
function undo() {
  move = null
  index = -1
  legal = []
  draw()
}
function draw(events = [], drop = false, entrant = null) {
  const ghost = move ? { ...move, id: g.current, player: g.turn } : null
  board.update(g.board, aiActing ? [] : moves, ghost, legal, index, events, drop, false, entrant)
  const gains = g.scores.map(() => 0)
  if (ghost)
    for (const event of forecast(g, move, index)) {
      for (const seat of event.players) gains[seat] += event.points
    }
  $('#scores').innerHTML = g.scores
    .map(
      (s, i) =>
        '<div class="seat ' +
        (!g.over && i === g.turn ? 'active' : '') +
        '"><div><i style="background:' +
        colors[i] +
        '"></i>' +
        (session && state.seat === i ? '你' : name(i)) +
        '</div><span>随从 ' +
        g.left[i] +
        '</span><b>' +
        s +
        (gains[i] ? '<em aria-label="预计得分">+' + gains[i] + '</em>' : '') +
        '</b></div>',
    )
    .join('')
  if (session && mine() && !drop) syncPreview()
  const choices = $('#options'),
    btn = $('#play')
  choices.replaceChildren()
  $('#rotate').disabled = btn.disabled = aiActing || pending || disconnected
  $('#rotate').hidden = g.over
  if (g.over) {
    $('#prompt').textContent = '终局 · 全部地貌已结算'
    button('回看城邦生长', replay, choices)
    if (!session || session.host)
      button(session ? '原桌再战' : '再来一局', session ? () => session.start() : menu, choices)
    if (session) button('离开', menu, choices)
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
  const turnTitle = actor(g.turn) + ' · 第 ' + g.board.length + ' 手　余牌 ' + remaining()
  $('#prompt').textContent = turnTitle
  btn.textContent = aiActing
    ? session && !state.seats[g.turn].ai
      ? '等待中'
      : '思考中'
    : move
      ? index >= 0
        ? '确认派遣'
        : '只铺地块'
      : '预览'
  btn.onclick = () => {
    if (move) commit()
    else {
      const m = moves.find((m) => m.r === rotation) || moves[0]
      setMove(m)
    }
  }
  if (!move || aiActing) {
    choices.textContent = aiActing
      ? previewing
        ? '正在试放 · ' +
          (index < 0 ? '选择地貌' : terms[shape(g.current, rotation).features[index].type])
        : '正在规划下一处领地…'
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
  button('撤回', undo, choices)
}
