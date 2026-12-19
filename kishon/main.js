import { call } from './sound.js'
import { chapters } from './chapters.js'
let chapter = 0
import { field } from './field.js'
import { create, command, tick, flag, clamp, distance } from './battle.js'
const $ = (q) => document.querySelector(q),
  view = field($('#field')),
  map = $('#map'),
  ctx = map.getContext('2d'),
  dlg = $('dialog')
let g = create(),
  started = false,
  paused = false,
  zoom = 1,
  cx = 0,
  cz = 0,
  selected = [],
  speed = 1,
  dirty = true
const tint = ['#204a73', '#933424'],
  armies = ['以色列', '迦南']
const centralZoom = () => (innerWidth < 600 ? 0.95 : 1)
function resize() {
  view.resize()
  map.width = innerWidth * 2
  map.height = innerHeight * 2
  map.style.width = innerWidth + 'px'
  map.style.height = innerHeight + 'px'
  ctx.setTransform(2, 0, 0, 2, 0, 0)
  dirty = true
}
window.onresize = resize
resize()
function popup(title, text, done = false) {
  $('article').innerHTML = '<h2>' + title + '</h2>' + text
  $('#close').textContent = done ? '再战一场' : '返回战场'
  dlg.showModal()
}
dlg.onclose = () => {
  if (g.winner !== null) start(null)
}
$('#close').onclick = () => dlg.close()
function loadChapter(i) {
  chapter = i
  const c = chapters[i]
  armies[1] = c.army
  $('header small').textContent = c.verse
  $('h1').textContent = c.title
  $('#blue').textContent = '以色列 · ' + c.leader
  $('#red').textContent = c.army + ' · ' + c.enemy
  $('#location').textContent = c.place
  $('#scenario').textContent = c.tip
  for (const btn of document.querySelectorAll('[data-chapter]'))
    btn.classList.toggle('on', +btn.dataset.chapter === i)
  start(null)
}
for (const btn of document.querySelectorAll('[data-chapter]'))
  btn.onclick = () => loadChapter(+btn.dataset.chapter)
$('#info').onclick = () => {
  const c = chapters[chapter]
  popup(
    c.verse + ' · ' + c.title,
    `<p>${c.story}</p><p>${c.end}</p><p>本作按经文叙事改编，参考古代黎凡特地貌与武备。确切年代、地形与阵形并无定论，数值和双方可改写的结局属于游戏推演。</p><p>${c.tip} 点选军队，再点地面移动或点敌军集火。长矛克战车。拖动平移，滚轮缩放。守住敌旗 8 秒或击溃全军获胜。</p>`,
  )
}
function start(side) {
  if (side !== null) call('start')
  started = side !== null
  g = create(side ?? 0, Math.random, chapter)
  selected = []
  cx = cz = 0
  zoom = centralZoom()
  speed = 1
  paused = false
  dirty = true
  $('#speed').textContent = '1×'
  $('#pause').textContent = '暂停'
  $('#pause').disabled = !started
  $('#start').hidden = started
  $('footer').hidden = !started
  $('#units').innerHTML = g.units
    .filter((u) => u.s === g.side)
    .map((u, i) => `<button data-id="${u.id}">${i + 1} ${u.name}<i></i></button>`)
    .join('')
}
$('#blue').onclick = () => start(0)
$('#red').onclick = () => start(1)
$('#restart').onclick = () => start(null)
$('#pause').onclick = () => {
  paused = !paused
  $('#pause').textContent = paused ? '继续' : '暂停'
  dirty = true
}
$('#speed').onclick = () => {
  $('#speed').textContent = (speed = speed === 1 ? 2 : 1) + '×'
}
function select(ids) {
  selected = ids.filter((i) => g.units[i].hp > 0)
  dirty = true
}
const friendly = () => g.units.filter((u) => u.s === g.side && u.hp > 0).map((u) => u.id)
$('#units').onclick = (e) => {
  const b = e.target.closest('button')
  if (b) select([+b.dataset.id])
}
$('#all').onclick = () => select(friendly())
function order(o) {
  call('step')
  if (!selected.length) select(friendly())
  command(g, selected, o)
  dirty = true
}
$('#advance').onclick = () => order(null)
$('#hold').onclick = () => order({ type: 'hold' })
$('#raid').onclick = () => order({ type: 'move', ...flag(1 - g.side) })
function scale(k) {
  zoom = clamp(zoom * k, 0.72, 3.3)
  dirty = true
}
$('#plus').onclick = () => scale(1.23)
$('#minus').onclick = () => scale(0.81)
$('#home').onclick = () => {
  cx = cz = 0
  zoom = centralZoom()
  dirty = true
}
const canvas = $('#field')
canvas.onwheel = (e) => {
  e.preventDefault()
  scale(e.deltaY < 0 ? 1.14 : 0.88)
}
let down
canvas.onpointerdown = (e) => {
  down = { x: e.clientX, y: e.clientY, cx, cz }
  canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove = (e) => {
  if (!down) return
  const x = e.clientX - down.x,
    z = e.clientY - down.y
  if (Math.hypot(x, z) < 6 && !down.drag) return
  down.drag = true
  const portrait = innerWidth < innerHeight
  const k = (2 * view.span()) / innerHeight / zoom
  cx = clamp(down.cx - (portrait ? -z * 1.414 : x) * k, -36, 36)
  cz = clamp(down.cz - (portrait ? x : z * 1.414) * k, -21, 21)
  dirty = true
}
canvas.onpointercancel = () => (down = null)
canvas.onpointerup = (e) => {
  const click = down && !down.drag
  down = null
  if (!click || !started) return
  const x = e.clientX,
    y = e.clientY
  const nearest = g.units
    .filter((u) => u.hp > 0)
    .map((u) => {
      const [a, b] = view.screen(u.x, u.z, 2)
      return { u, d: Math.hypot(x - a, y - b) }
    })
    .sort((a, b) => a.d - b.d)[0]
  if (nearest && nearest.d < Math.max(16, innerWidth * 0.033 * zoom)) {
    const u = nearest.u
    if (u.s === g.side) return select(e.shiftKey ? [...new Set([...selected, u.id])] : [u.id])
    return order({ type: 'attack', id: u.id })
  }
  const p = view.point(x, y)
  if (p && selected.length) order({ type: 'move', ...p })
}
function overlay() {
  ctx.clearRect(0, 0, innerWidth, innerHeight)
  selected = selected.filter((i) => g.units[i].hp > 0)
  for (const u of g.units) {
    if (u.hp <= 0) continue
    const [x, y] = view.screen(u.x, u.z, 2),
      on = selected.includes(u.id)
    const [a, b] = view.screen(u.x, u.z)
    const size = clamp(Math.min(innerWidth / 30, innerHeight / 18) * zoom, 10, 64)
    ctx.strokeStyle = on ? '#ffec78' : tint[u.s]
    ctx.lineWidth = on ? 2 : 1
    if (on) {
      ctx.beginPath()
      ctx.ellipse(a, b, size * 1.24, size * 0.8, 0, 0, Math.PI * 2)
      ctx.stroke()
      const dest =
        u.order?.type === 'move' ? u.order : u.order?.type === 'attack' ? g.units[u.order.id] : null
      if (dest) {
        const [dx, dy] = view.screen(dest.x, dest.z)
        ctx.setLineDash([4, 5])
        ctx.beginPath()
        ctx.moveTo(a, b)
        ctx.lineTo(dx, dy)
        ctx.stroke()
        ctx.setLineDash([])
        ctx.fillStyle = '#ffe591'
        ctx.fillRect(dx - 3, dy - 3, 6, 6)
      }
    }
    const width = clamp(size * 1.42, 20, 60)
    ctx.fillStyle = '#172127'
    ctx.fillRect(x - width / 2 - 1, y - size - 2, width + 2, 6)
    ctx.fillStyle = g.time - u.hit < 0.16 ? 'white' : u.s ? '#ff7550' : '#73cbff'
    ctx.fillRect(x - width / 2, y - size - 1, (width * u.hp) / u.max, 4)
    if (u.hero || u.stun > 0) {
      ctx.fillStyle = '#1d2328'
      ctx.fillRect(x - 24, y - size - 24, 48, 20)
      ctx.fillStyle = '#ffe097'
      ctx.textAlign = 'center'
      ctx.font = 'bold 12px sans-serif'
      ctx.fillText(u.stun > 0 ? '惊乱' : u.name, x, y - size - 9)
    } else if (on) {
      ctx.fillStyle = '#fff2bb'
      ctx.textAlign = 'center'
      ctx.font = 'bold 12px sans-serif'
      ctx.fillText('▼', x, y - size - 6)
    }
  }
  for (const s of [0, 1]) {
    const f = flag(s),
      [x, y] = view.screen(f.x, 0, 7)
    const pct = g.capture[1 - s]
    ctx.fillStyle = tint[s]
    ctx.fillRect(x - 31, y - 15, 62, 21)
    ctx.textAlign = 'center'
    ctx.fillStyle = '#fff5bd'
    ctx.font = 'bold 12px sans-serif'
    ctx.fillText(pct ? '占领 ' + Math.floor((pct / 8) * 100) + '%' : armies[s] + '旗', x, y)
  }
  for (const b of document.querySelectorAll('#units button')) {
    const u = g.units[+b.dataset.id]
    b.classList.toggle('on', selected.includes(u.id))
    b.disabled = u.hp <= 0
    b.style.setProperty('--hp', Math.max(0, (u.hp / u.max) * 100) + '%')
  }
  $('#weather').textContent =
    (started ? armies[g.side] + ' · ' + Math.floor(g.time) + 's　' : '') +
    (chapter === 1
      ? '中更'
      : chapter === 2
        ? g.duel
          ? '对阵'
          : '追击'
        : g.flood
          ? '暴雨'
          : g.signal
            ? '雨歇'
            : '晴间多云')
  $('#msg').textContent = paused
    ? '已暂停 · 可继续下达命令'
    : g.time < g.messageUntil
      ? g.message
      : selected.length
        ? '已选 ' + selected.length + ' 队 · 点地面行军，点敌方集火'
        : '点选部队下令 · 击溃敌军或占领敌旗 8 秒'
}
let last = 0
function loop(now) {
  requestAnimationFrame(loop)
  if (document.hidden || dlg.open) {
    last = now
    return
  }
  const dt = Math.min(0.65, (now - last) / 1000) * speed
  if (!dirty && (!started || paused || now - last < (view.software ? 240 : 32))) {
    if (paused) last = now
    return
  }
  last = now
  if (started && !paused) {
    const wasSignal = g.signal,
      duel = g.duel
    const n = Math.ceil(dt / 0.04)
    for (let i = 0; i < n; i++) tick(g, dt / n)
    if ((!wasSignal && g.signal) || (duel && !g.duel)) call('signal')
    if (g.winner !== null) call('end')
    if (g.winner !== null)
      popup(
        armies[g.winner] + '获胜 · ' + (g.side === g.winner ? '胜利' : '失利'),
        '<p>' +
          (g.capture[g.winner] >= 8 ? '敌方营地已被控制。' : '对方已无作战部队。') +
          ' 战斗历时 ' +
          Math.floor(g.time) +
          ' 秒。</p><p>' +
          (g.winner === 0
            ? '底波拉的歌记念自愿出战的百姓。士师记以四十年的平安为这段故事作结。'
            : '这是架空的战术结果。经文中，军力占优的西西拉败退，受压迫的百姓得了解救。') +
          '</p>',
        true,
      )
  }
  view.draw(g, cx, cz, zoom)
  overlay()
  dirty = false
}
loadChapter(0)
requestAnimationFrame(loop)
