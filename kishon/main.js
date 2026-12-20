import { create, tick, flag, command, rally, blowHorn, dodge, clamp, troop } from './battle.js'
import { chapters } from './chapters.js'
import { recorder } from './replay.js'
import { field } from './field.js'
import { call } from './sound.js'
import { overlay, icon, color } from './effects.js'
const $ = (s) => document.querySelector(s),
  el = (id) => $('#' + id)
const canvas = el('field'),
  view = field(canvas),
  fx = overlay(el('map'), view)
const roman = ['I', 'II', 'III']
let c,
  g,
  side = 0,
  mode,
  chapter = 0,
  selected = [],
  paused,
  speed,
  muted = false,
  camera,
  cx,
  cz,
  zoom,
  changed = true,
  age = 0
let tape, clips, elapsed, clipIndex, burst
let drum = -1
let message = '',
  until = 0,
  seen = 0,
  shots = 0,
  down,
  autoDuel = true
const play = (s) => {
  if (!muted) call(s)
}
const now = () => performance.now() / 1000
const duration = (t) =>
  [Math.floor(t / 60), Math.floor(t % 60)].map((n) => ('0' + n).slice(-2)).join(':')
const ours = () => g.units.filter((u) => u.hp && u.s === side)
const focus = () => ours().find((u) => selected.includes(u.id)) || ours()[0]
function say(s, n = 3) {
  message = s
  until = now() + n
  changed = true
}
function show(name) {
  last = now()
  mode = name
  age = 0
  changed = true
  document.body.dataset.mode = mode
  for (const m of ['menu', 'film', 'play', 'memory']) el(m).hidden = m !== mode
  el('lobby').hidden = name !== 'menu'
  el('return').hidden = name === 'menu'
  el('pause').hidden = name !== 'play'
  el('clock').textContent = ''
}
function choose(s) {
  side = s
  for (const [i, id] of ['blue', 'red'].entries()) {
    el(id).classList.toggle('on', side === i)
    el(id).setAttribute('aria-pressed', i === side)
  }
}
el('chapters').innerHTML = chapters
  .map(
    (v, i) =>
      '<button data-chapter="' +
      i +
      '"><i>' +
      roman[i] +
      '</i>' +
      v.title +
      '<span>' +
      v.land +
      '</span></button>',
  )
  .join('')
for (const [i, b] of [...el('chapters').children].entries()) b.onclick = () => menu(i)
function menu(i) {
  chapter = i
  c = chapters[i]
  g = create(side, Math.random, i)
  camera = 'menu'
  show('menu')
  for (const [j, b] of [...el('chapters').children].entries()) b.classList.toggle('on', i === j)
  el('chapter').textContent = 'CHRONICLES　 /　 ' + roman[i]
  $('h1').textContent = c.title
  el('verse').textContent = c.verse + '　·　' + c.weather
  el('intro').textContent = c.intro
  el('place').innerHTML = c.place + '<br><small>地形采样　 NASA SRTM</small>'
  el('blue').textContent = '以色列 · ' + c.leader
  el('red').textContent = c.army + ' · ' + c.enemy
  choose(side)
}
el('blue').onclick = () => choose(0)
el('red').onclick = () => choose(1)
el('sound').onclick = () => {
  muted = !muted
  el('sound').textContent = muted ? '音效关' : '音效开'
  play('step')
}
el('return').onclick = () => {
  if (mode === 'play') {
    historyPanel(true)
    return
  }
  menu(chapter)
}
function film(end = false) {
  show('film')
  camera = end ? 'end' : 'fly'
  if (end) {
    // Let the camera linger on the survivors without replaying the last impact.
    g.arrows = []
    g.effects = []
    for (const u of g.units) {
      u.moving = false
      u.attackTime = -9
      if (!u.hp) u.death = g.time - 1
    }
  }
  const [quote, ref] = end ? c.after : c.before
  const title = end ? (g.winner === side ? '战役胜利' : '战役失利') : c.title
  const outcome =
    (g.winner ? c.army : '以色列') +
    (g.capture[g.winner] >= 8 ? '夺下战旗' : '击溃敌军') +
    '　·　' +
    duration(g.time) +
    '　·　我方余 ' +
    ours().length +
    ' 队'
  el('filmhead').innerHTML =
    '<small>' +
    (end ? '战局推演　/　' + roman[chapter] : c.place + '　·　' + c.verse) +
    '</small><h2>' +
    title +
    '</h2>' +
    (end ? outcome : '')
  $('blockquote').textContent = '「' + quote + '」'
  el('ref').textContent = ref
  el('narrative').textContent = end ? '经文后记　' + c.end : c.story
  el('mission').textContent = end
    ? g.winner === 1
      ? '此结局为架空推演，下文按经文记述。'
      : ''
    : '指挥' + (side ? c.army : '以色列') + '　·　击溃对方，或独占敌旗 8 秒'
  el('again').hidden = !end
  el('replay').hidden = !end || !tape.clips(g).length
  el('begin').textContent = end ? (chapter === 2 ? '返回战役' : '下一战　⟶') : '率军出战　⟶'
  el('begin').onclick = end ? () => menu((chapter + 1) % 3) : start
  play(end ? 'end' : 'start')
}
el('enter').onclick = () => film()
el('again').onclick = start
function nextClip() {
  const clip = clips[++clipIndex]
  if (!clip) {
    film(true)
    return
  }
  elapsed = clip.start
  burst = false
  el('moment').innerHTML = '<small>战况回放　·　' + c.title + '</small><h2>' + clip.event.title + '</h2>'
  el('excerpt').innerHTML = '「' + clip.event.quote + '」 <small>' + clip.event.ref + '</small>'
}
el('finish').onclick = () => film(true)
el('replay').onclick = () => {
  clips = tape.clips(g)
  clipIndex = -1
  show('memory')
  nextClip()
}
function replayFrame(dt) {
  const { end, start, event, rate } = clips[clipIndex]
  elapsed += dt * rate
  const sample = tape.sample(elapsed)
  if (!burst && elapsed >= event.time) {
    burst = true
    play(chapter === 0 && event.id ? 'thunder' : 'signal')
  }
  const progress = (elapsed - start) / (end - start)
  let shot = 'track'
  let focus = sample.units.find((u) => u.s && u.kind === 'cart')
  if (chapter === 0 && event.id === 2) shot = 'torrent'
  if (chapter === 1) focus = sample.units[event.id === 1 ? 1 : 2]
  if (chapter === 2) {
    if (event.id === 1) shot = 'duel'
    else focus = sample.units.find((u) => u.hero && u.hp) || sample.units[1]
  }
  view.draw(sample, { time: animTime, shot, progress, focus })
  fx.draw(sample, animTime, [], false, 1)
  if (elapsed >= end) nextClip()
}
function resetCamera() {
  camera = null
  cx = 0
  cz = 0
  zoom = 1
  changed = true
}
function start() {
  resetCamera()
  g = create(side, Math.random, chapter)
  tape = recorder()
  tape.record(g)
  show('play')
  paused = false
  speed = 1
  seen = 0
  shots = 0
  until = 0
  drum = -1
  autoDuel = true
  down = null
  selected = g.duel ? [ours()[0].id] : ours().map((u) => u.id)
  el('speed').textContent = '1×'
  el('balance').innerHTML = '<div><span></span><b></b></div>'.repeat(2)
  el('units').innerHTML = ours()
    .map(
      (u, i) =>
        '<button style="--team:' +
        color[side] +
        '" title="' +
        u.tip +
        '" data-unit="' +
        u.id +
        '"><em>' +
        (i + 1) +
        '</em>' +
        icon(u.kind) +
        u.name +
        '<b></b></button>',
    )
    .join('')
  for (const b of el('units').children) b.onclick = (e) => select(+b.dataset.unit, e.shiftKey)
  update()
}
function historyPanel(exit = false) {
  const dlg = $('dialog')
  $('article').innerHTML =
    (exit
      ? '<h3>离开会结束本局</h3><p><button id="leave">返回战役选择</button>　<button id="retry">重新开战</button></p>'
      : '') +
    '<small>' +
    c.verse +
    '　·　' +
    c.place +
    '</small><h2>' +
    c.title +
    '</h2><p>' +
    c.intro +
    c.story +
    '</p>' +
    '<h3>作战目标</h3><p>击溃对方，或独占敌旗周围 8 秒。' +
    c.tip +
    '</p>' +
    '<p>点兵牌选队，按住 Shift 可加选。点地面行军，点敌军集火。坚守原地迎敌，出击自动寻敌，夺旗直奔敌营。振军让全军加速、增强攻击 7 秒并重整阵形，冷却 27 秒。坡度影响行军，高地增加远程射程。</p>' +
    '<p>拖动俯视地图，滚轮缩放。随军跟拍选中部队，点战场返回俯视。数字键选队，A 全选，空格暂停。暂停中仍可下令。</p>' +
    '<h3>双方兵种</h3><p>' +
    [...new Set(g.units.map((u) => u.kind))]
      .map((k) => '<b>' + troop[k].name + '</b>　' + troop[k].tip)
      .join('<br>') +
    '</p>' +
    '<h3>经文与战局</h3>' +
    g.events
      .map(
        (e) =>
          '<p><b>' +
          duration(e.time) +
          '　' +
          e.title +
          '</b>　' +
          e.desc +
          '<br>' +
          e.quote +
          ' <small>' +
          e.ref +
          '</small></p>',
      )
      .join('') +
    '<p>节选自《和合本》。战局可偏离记载，胜负不代表神的评判。地图取自现代 SRTM 高程，每单位约 ' +
    c.unit +
    ' 米。古水道、营地、武备、天气时序与兵力比例为推演。</p>'
  if (exit) {
    el('leave').onclick = () => {
      dlg.close()
      menu(chapter)
    }
    el('retry').onclick = () => {
      dlg.close()
      start()
    }
  }
  dlg.showModal()
  dlg.scrollTop = 0
}
el('info').onclick = () => historyPanel()
el('close').onclick = () => $('dialog').close()
function select(id, add = false) {
  const u = g.units[id]
  if (!u.hp || u.s !== side || (g.duel && !u.hero)) return
  selected = add ? (selected.includes(id) ? selected.filter((v) => v !== id) : [...selected, id]) : [id]
  say(u.name + ' · ' + u.tip)
  play('step')
}
function issue(order, label) {
  if (!selected.length) {
    say('请先选择部队')
    return
  }
  command(g, selected, order)
  say(label, 1.7)
  play('step')
}
el('all').onclick = () => {
  selected = ours()
    .filter((u) => !g.duel || u.hero)
    .map((u) => u.id)
  say('已选中 ' + selected.length + ' 支部队')
}
el('hold').onclick = () => issue({ type: 'hold' }, '坚守阵地')
el('advance').onclick = () => issue(null, '自主迎敌')
el('raid').onclick = () =>
  issue({ type: 'move', ...flag(1 - side), raid: true }, '直取敌营 · 独占战旗 8 秒')
el('rally').onclick = () => {
  if (blowHorn(g)) {
    say('号令已下 · 破瓶举火')
    changed = true
    return
  }
  if (g.duel && dodge(g)) {
    say('侧步躲闪 · 向大卫突进')
    play('step')
    return
  }
  if (rally(g)) {
    say('重整阵形 · 强攻 7 秒')
    play('signal')
  }
}
el('speed').onclick = () => {
  speed = speed === 1 ? 2 : speed === 2 ? 0.5 : 1
  el('speed').textContent = speed + '×'
}
el('pause').onclick = () => {
  paused = !paused
  changed = true
  update()
}
el('cam').onclick = () => {
  autoDuel = false
  camera = camera ? null : g.duel ? 'duel' : 'track'
  changed = true
}
function mapMode() {
  autoDuel = false
  camera = null
  changed = true
}
function magnify(f) {
  mapMode()
  zoom = clamp(zoom * f, 0.8, 3.5)
}
el('plus').onclick = () => magnify(1.27)
el('minus').onclick = () => magnify(1 / 1.27)
el('home').onclick = () => {
  mapMode()
  resetCamera()
}
canvas.onwheel = (e) => {
  if (mode === 'play') magnify(e.deltaY < 0 ? 1.14 : 0.88)
}
canvas.onpointerdown = (e) => {
  if (mode !== 'play') return
  canvas.setPointerCapture(e.pointerId)
  down = { x: e.clientX, y: e.clientY, cx, cz, moved: false }
}
canvas.onpointermove = (e) => {
  if (!down || camera || mode !== 'play') return
  const dx = e.clientX - down.x,
    dz = e.clientY - down.y
  if (Math.hypot(dx, dz) < 6 && !down.moved) return
  down.moved = true
  changed = true
  const k = (2 * view.span()) / innerHeight / zoom,
    portrait = innerWidth < innerHeight
  cx = clamp(down.cx - (portrait ? -dz * 1.414 : dx) * k, -36, 36)
  cz = clamp(down.cz - (portrait ? dx : dz * 1.414) * k, -21, 21)
}
canvas.onpointercancel = () => {
  down = null
}
canvas.onpointerup = (e) => {
  const click = down && !down.moved
  down = null
  if (!click || mode !== 'play') return
  if (camera) {
    mapMode()
    return
  }
  const x = e.clientX,
    y = e.clientY
  const u = fx.pins
    .map((p) => [
      Math.abs(p.a - x) < p.w / 2 + 4 && Math.abs(p.b - y) < 13 ? 0 : Math.hypot(p.x - x, p.y - y),
      g.units[p.id],
    ])
    .filter(([d]) => d < 20)
    .sort((a, b) => a[0] - b[0])[0]?.[1]
  if (u) {
    if (g.duel && !u.hero) {
      say('勇士对阵期间，主力待命')
      return
    }
    if (u.s === side) select(u.id, e.shiftKey)
    else issue({ type: 'attack', id: u.id }, '集火 · ' + u.name)
  } else {
    const p = view.point(x, y)
    if (p) issue({ type: 'move', ...p }, '向指定位置行军')
  }
}
onkeydown = (e) => {
  if (mode !== 'play' || $('dialog').open) return
  if (e.code === 'Space') {
    e.preventDefault()
    el('pause').click()
  }
  if (e.code === 'KeyA') el('all').click()
  if (e.code === 'Escape') {
    mapMode()
    resetCamera()
  }
  if (+e.key) el('units').children[+e.key - 1]?.click()
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && mode === 'play' && !paused) el('pause').click()
})
function update() {
  const e = g.events.at(-1)
  if (seen !== g.events.length) {
    seen = g.events.length
    if (e.id) play('signal')
    if (chapter === 1 && e.id === 1) play('clash')
    if (g.duel && e.id === 1 && autoDuel) camera = 'duel'
    if (chapter === 2 && e.id === 2) {
      selected = ours().map((u) => u.id)
    }
    if (e.id === 2 && chapter === 2) play('clash')
    if (!chapter && e.id === 1) play('thunder')
  }
  if (camera === 'duel' && !g.duel && g.time - e.time > 0.95) camera = null
  selected = selected.filter((id) => g.units[id].hp)
  if (!selected.length && focus()) selected = [focus().id]
  if (!paused && !g.duel && (chapter !== 1 || g.signal) && drum !== Math.floor(g.time / 0.57)) {
    drum = Math.floor(g.time / 0.57)
    if ([0, 3, 4, 6].includes(drum % 8)) play(drum % 4 === 0 ? 'bass' : 'march')
  }
  if (g.time > shots && g.effects.some((v) => v.kind === 'hit' && g.time - v.time < 0.25)) {
    shots = g.time + 0.46
    play('clash')
  }
  const weather = chapter === 0 && g.signal ? (g.flood ? '暴雨' : '雨歇') : c.weather
  el('clock').textContent = duration(g.time) + '　' + weather
  el('pause').textContent = paused ? '继续' : '暂停'
  el('cam').textContent = camera ? '俯视' : '随军'
  const active = g.fervor[side] - g.time,
    wait = g.ability[side] - g.time
  const evade = g.duel && side === 1
  const horn = chapter === 1 && !side && !g.signal
  el('rally').disabled = horn
    ? g.time < 2
    : g.duel
      ? !evade || !g.arrows.some((a) => a.hero && !a.dodged)
      : wait > 0
  el('rally').classList.toggle('ready', (evade || horn) && !el('rally').disabled)
  document.body.classList.toggle('cinema', !!camera)
  el('raid').disabled = g.duel
  el('rally').textContent = horn
    ? '吹角' + Math.ceil(g.horn - g.time)
    : evade
      ? '闪避'
      : active > 0
        ? '强攻' + Math.ceil(active)
        : wait > 0
          ? Math.ceil(wait) + 's'
          : '振军'
  for (const b of el('units').children) {
    const u = g.units[+b.dataset.unit]
    b.disabled = !u.hp || (g.duel && !u.hero)
    b.classList.toggle('on', selected.includes(u.id))
    b.classList.toggle('hit', g.time - u.hit < 0.34)
    b.classList.toggle('retreat', u.retreat > 0 || u.stun > 0)
    b.lastElementChild.style.width = (100 * u.hp) / u.max + '%'
  }
  for (const s of [0, 1]) {
    const army = g.units.filter((u) => u.s === s)
    const strength = army.reduce((a, u) => a + u.hp, 0) / army.reduce((a, u) => a + u.max, 0)
    const team = el('balance').children[s]
    const caption =
      (s ? c.army : '以色列') + (s === side ? ' · 我方' : '') + ' ' + Math.ceil(strength * 100) + '%'
    if (team.firstChild.textContent !== caption) team.firstChild.textContent = caption
    team.lastChild.style.width = strength * 100 + '%'
  }
  const orders = selected.map((id) => g.units[id].order)
  for (const [id, match] of [
    ['hold', (o) => o?.type === 'hold'],
    ['advance', (o) => !o],
    ['raid', (o) => o?.raid],
  ]) {
    el(id).classList.toggle('issued', !g.duel && orders.length > 0 && orders.every(match))
  }
  const prompt = horn
    ? '近营后吹角破瓶，倒计时结束自动吹角'
    : g.duel
      ? '慢镜 · 大卫余 ' +
        g.units[0].stones +
        ' 石　' +
        (side ? '石子飞来时点「闪避」' : camera ? '点战场返回俯视' : '点地面走位，进入射程自动投石')
      : '点选部队 · 点地移动 · 点敌集火'
  const capture = g.capture.findIndex((n) => n > 0)
  el('msg').textContent = paused
    ? now() < until
      ? '暂停 · ' + message
      : '已暂停 · 可下令'
    : now() < until
      ? message
      : capture >= 0
        ? (capture === side ? '我方' : '敌方') + '夺旗中　' + Math.floor(g.capture[capture]) + ' / 8 秒'
        : g.duel
          ? prompt
          : camera
            ? '随军视角 · 点战场返回俯视'
            : prompt
  const recent = g.time - e.time < (e.id === 0 && chapter === 2 ? 3 : 4.9)
  const banner = recent
    ? '<strong>' +
      e.title +
      '</strong>' +
      e.desc +
      '<div>' +
      e.quote +
      '　<span>' +
      e.ref +
      '</span>' +
      '</div>'
    : ''
  if (el('notice').innerHTML !== banner) el('notice').innerHTML = banner
}
function resize() {
  view.resize()
  fx.resize()
  changed = true
}
onresize = resize
let last = 0,
  animTime = 0
function frame() {
  requestAnimationFrame(frame)
  const t = now()
  if ($('dialog').open) {
    last = t
    return
  }
  if (
    !changed &&
    ((mode === 'play' && paused) ||
      (view.software && mode !== 'play' && mode !== 'memory' && (camera !== 'fly' || age > 11)))
  ) {
    last = t
    return
  }
  const diff = t - last
  if (!changed && diff < (view.software ? 0.19 : mode === 'menu' ? 0.031 : 0.015)) return
  last = t
  if (!paused || mode !== 'play') {
    age += Math.min(diff, 0.5)
    animTime += Math.min(diff, 0.5)
  }
  if (mode === 'memory') {
    changed = false
    replayFrame(Math.min(diff, 0.4))
    return
  }
  if (mode === 'play') {
    if (!paused) {
      let pending =
        Math.min(diff, 0.42) * speed * (g.duel ? (g.signal ? 0.22 : 0.54) : camera === 'duel' ? 0.46 : 1)
      while (pending > 0) {
        const step = Math.min(0.035, pending)
        tick(g, step)
        tape.record(g)
        pending -= step
      }
    }
    if (g.winner !== null) {
      film(true)
    } else update()
  }
  const progress = camera === 'fly' ? Math.min(1, age / 11) : Math.sin(0.24 * age)
  view.draw(g, { cx, cz, zoom, time: animTime, shot: camera, progress, focus: focus() })
  const bounds =
    mode === 'play' && !camera
      ? {
          top: Math.max(
            el('notice').getBoundingClientRect().bottom,
            el('balance').getBoundingClientRect().bottom,
            $('header').getBoundingClientRect().bottom,
          ),
          bottom: el('msg').getBoundingClientRect().top,
        }
      : null
  fx.draw(g, animTime, selected, !camera, zoom, bounds)
  changed = false
}
menu(0)
resize()
frame()
