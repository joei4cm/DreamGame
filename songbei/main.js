import { street } from './street.js'
import {
  route,
  roles,
  pins,
  stories,
  sideJobs,
  current,
  target,
  begin,
  nearest,
  choices,
  action,
  update,
  dist,
  clamp,
} from './town.js'
const $ = (q) => document.querySelector(q),
  store = 'songbei.1996.v1',
  canvas = $('#hud'),
  ctx = canvas.getContext('2d'),
  dlg = $('dialog')
let world,
  markers = []
try {
  world = street($('#street'))
} catch (e) {
  console.warn('3D 不可用，启用街区地图', e.message)
}
let path = [],
  goal = null,
  role = -1,
  g = begin(0),
  flat = !world,
  dirty = true,
  save = {},
  keys = new Set(),
  stick = [0, 0],
  notice,
  keyTime = 0
try {
  save = JSON.parse(localStorage.getItem(store)) || {}
} catch {}
function persist() {
  if (role < 0) return
  save[role] = g
  try {
    localStorage.setItem(store, JSON.stringify(save))
  } catch {}
}
function resize() {
  world?.resize()
  canvas.width = innerWidth * 2
  canvas.height = innerHeight * 2
  canvas.style.width = innerWidth + 'px'
  canvas.style.height = innerHeight + 'px'
  ctx.setTransform(2, 0, 0, 2, 0, 0)
  markers = []
  dirty = true
}
window.onresize = resize
resize()
const message = (s) => {
  clearTimeout(notice)
  $('output').textContent = s
  notice = setTimeout(() => ($('output').textContent = ''), 3600)
}
function switchMap() {
  flat = !flat || !world
  document.body.classList.toggle('flat', flat)
  $('#street').hidden = flat
  $('#view').textContent = !world ? '2D' : flat ? '3D 街景' : '2D 地图'
  dirty = true
}
if (!world) switchMap()
$('#view').onclick = switchMap
function choose(i, reset = false) {
  persist()
  path = []
  goal = null
  role = i
  g = (!reset && save[i]) || begin(i)
  $('main').hidden = false
  $('section').hidden = true
  keys.clear()
  dirty = true
  message('摇杆或 WASD 移动 · 点任务栏自动寻路 · E 互动')
  persist()
}
for (const b of document.querySelectorAll('[data-role]')) b.onclick = () => choose(+b.dataset.role)
$('#menu').onclick = () => {
  persist()
  role = -1
  $('main').hidden = true
  $('section').hidden = false
  $('b').textContent = ''
  dirty = true
}
function popup(title, body, options) {
  keys.clear()
  resetStick()
  $('dialog h2').textContent = title
  $('dialog p').textContent = body
  const list = $('dialog div')
  list.replaceChildren()
  for (const [name, fn] of options) {
    const b = document.createElement('button')
    b.textContent = name
    b.onclick = () => {
      dlg.close()
      fn()
      persist()
      dirty = true
    }
    list.appendChild(b)
  }
  dlg.showModal()
}
$('#close').onclick = () => dlg.close()
function interact() {
  path = []
  goal = null
  const i = nearest(g),
    task = current(g)
  if (i < 0) return message('靠近街边的地点标记，再按互动。M 可切换街区地图。')
  const list = choices(g, i)
  popup(
    pins[i].name,
    task?.[0] === i
      ? task[2]
      : list.length
        ? '大雪还没停，店门前又积了厚厚一层雪。'
        : '门前清静了。去别处转转吧。',
    list.map(([title, op]) => [title, () => message(action(g, i, op))]),
  )
}
$('#act').onclick = interact
$('#book').onclick = () => {
  const rows = stories[role].slice(0, g.step).map((a) => '✓ ' + a[1] + '　' + a[2])
  popup(
    roles[role] + '手记 · ' + g.step + '/' + stories[role].length,
    [
      ...rows,
      current(g)
        ? '下一步　' + pins[current(g)[0]].name + ' · ' + current(g)[1]
        : '主线已完成，可继续自由探索。',
      g.job !== null
        ? '顺路委托　' + sideJobs[g.job][2] + ' → ' + pins[target(g)].name
        : '街坊委托　' + g.jobs.length + '/3　去报刊亭、电话亭、澡堂看看。',
      '摇杆或 WASD 移动，E 互动，F 上下车，M 切换地图。点任务栏或 2D 地图上的地点自动寻路。黄色为目标，蓝色为出租车。切换角色各自存档。',
    ].join('\n\n'),
    [
      [
        '重新开始本角色',
        () =>
          popup('重开这个雪夜？', '本角色的任务与金额将重置。', [
            ['确认重开', () => choose(role, true)],
          ]),
      ],
    ],
  )
}
$('#car').onclick = () => {
  if (!g.drive && dist(g, g.car) > 4) return message('出租车在蓝色方块处，靠近后按 F 上车。')
  if (!g.drive && role !== 1) {
    g.rep--
    message('私自开走别人的车，街坊好感下降。')
  }
  g.drive = !g.drive
  persist()
  dirty = true
}
function resetStick() {
  stick = [0, 0]
  $('#pad i').style.transform = ''
}
const pad = $('#pad')
function steer(e) {
  const box = pad.getBoundingClientRect(),
    x = e.clientX - box.left - box.width / 2,
    z = e.clientY - box.top - box.height / 2,
    l = Math.hypot(x, z)
  stick = l < 5 ? [0, 0] : [x / l, z / l]
  $('#pad i').style.transform = 'translate(' + stick[0] * 29 + 'px,' + stick[1] * 29 + 'px)'
}
pad.onpointerdown = (e) => {
  pad.setPointerCapture(e.pointerId)
  steer(e)
}
pad.onpointermove = (e) => {
  if (pad.hasPointerCapture(e.pointerId)) steer(e)
}
pad.onlostpointercapture = resetStick
window.onkeydown = (e) => {
  if (role < 0 || dlg.open) return
  const k = e.key.toLowerCase()
  keys.add(k)
  if (!e.repeat) ({ e: interact, m: switchMap, f: $('#car').onclick, j: $('#book').onclick })[k]?.()
}
window.onkeyup = (e) => keys.delete(e.key.toLowerCase())
window.onblur = () => {
  keys.clear()
  resetStick()
  persist()
}
window.onpagehide = persist
const button = (k, b) => +(keys.has(k) || keys.has(b))
function label(x, y, name, on = false) {
  ctx.font = mapFont()
  ctx.textAlign = 'center'
  const w = ctx.measureText(name).width + 14
  ctx.fillStyle = on ? '#ffca61' : '#132532d9'
  ctx.beginPath()
  ctx.roundRect(x - w / 2, y - 18, w, 24, 5)
  ctx.fill()
  ctx.fillStyle = on ? '#322111' : '#fce7ba'
  ctx.fillText(name, x, y - 2)
}
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const mapFont = () =>
  flat && (innerWidth < 440 || innerHeight < 480) ? 'bold 11px sans-serif' : 'bold 12px sans-serif'

// Group addresses on the same street. Pack left to right, then back from the
// right edge so that adjacent hit boxes do not overlap on narrow phones.
function markerLayout(X, Y) {
  ctx.font = mapFont()
  const rows = new Map()
  for (const [i, p] of pins.entries()) {
    const street = Math.round(p.z / 10)
    if (!rows.has(street)) rows.set(street, [])
    const x = X(p.x),
      y = Y(p.z)
    rows
      .get(street)
      .push({
        i,
        x,
        y,
        w: ctx.measureText(p.name).width + 14,
        b: clamp(y + (p.z < 0 ? -20 : 20), 76, innerHeight - 20),
      })
  }
  for (const row of rows.values()) {
    row.sort((a, b) => a.x - b.x)
    let edge = 3
    for (const m of row) {
      m.a = Math.max(m.x, edge + m.w / 2)
      edge = m.a + m.w / 2 + 3
    }
    edge = innerWidth - 3
    for (const m of row.reverse()) {
      m.a = Math.min(m.a, edge - m.w / 2)
      edge = m.a - m.w / 2 - 3
    }
  }
  return [...rows.values()].flat()
}
function guide(i) {
  if (role < 0 || i == null) return
  path = route(g, pins[i])
  goal = pins[i]
  message('前往' + goal.name + ' · 移动可取消')
}
$('article').onclick = () => guide(target(g))
canvas.onclick = (e) => {
  if (!flat || role < 0) return
  const x = e.clientX,
    y = e.clientY
  const tag = markers.find((m) => Math.abs(m.a - x) < m.w / 2 + 1 && Math.abs(m.b - y) <= 13)
  if (tag) return guide(tag.i)
  const nearest = markers
    .map((m) => ({ i: m.i, d: Math.hypot(m.x - x, m.y - y) }))
    .sort((a, b) => a.d - b.d)[0]
  if (nearest?.d < 30) guide(nearest.i)
}
function drawMap() {
  const W = innerWidth,
    H = innerHeight,
    t = reduce.matches ? 0 : performance.now() / 1000
  const k = Math.min((W - 14) / 125, (H - 102) / 125)
  const X = (x) => W / 2 + k * x,
    Y = (z) => H * 0.54 + z * k
  ctx.fillStyle = '#233542'
  ctx.fillRect(0, 0, W, H)
  for (const x of [-40, 0, 40])
    for (const z of [-40, 0, 40]) {
      ctx.fillStyle = '#49606c'
      ctx.fillRect(X(x - 7), 0, 14 * k, H)
      ctx.fillRect(0, Y(z - 7), W, 14 * k)
    }
  for (let x = -60; x <= 60; x += 40)
    for (let z = -60; z <= 60; z += 40) {
      ctx.fillStyle = '#162832'
      ctx.fillRect(X(x - 10), Y(z - 10), k * 20, k * 20)
      for (let a of [-1, 1])
        for (let b of [-1, 1]) {
          ctx.fillStyle = '#997867'
          ctx.fillRect(X(x + 5 * a - 4), Y(z + b * 5 - 4), k * 8, k * 8)
          ctx.fillStyle = '#d0d6d6'
          ctx.fillRect(X(x + 5 * a - 4), Y(z + b * 5 - 4), k * 8, k * 6)
        }
    }
  ctx.save()
  ctx.strokeStyle = '#f3f2d950'
  ctx.lineWidth = 1
  ctx.setLineDash([5, 5])
  for (const n of [-40, 0, 40]) {
    ctx.beginPath()
    ctx.moveTo(0, Y(n))
    ctx.lineTo(W, Y(n))
    ctx.moveTo(X(n), 0)
    ctx.lineTo(X(n), H)
    ctx.stroke()
  }
  ctx.restore()
  if (path.length) {
    ctx.save()
    ctx.strokeStyle = '#15212a'
    ctx.lineWidth = 7
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(X(g.x), Y(g.z))
    for (const p of path) ctx.lineTo(X(p.x), Y(p.z))
    ctx.stroke()
    ctx.strokeStyle = '#ffb440'
    ctx.lineWidth = 4
    ctx.stroke()
    ctx.setLineDash([4, 12])
    ctx.lineDashOffset = -t * 32
    ctx.strokeStyle = '#fff7ce'
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.restore()
  }
  if (!markers.length) markers = markerLayout(X, Y)
  const destination = goal ?? pins[target(g)]
  for (const { i, x, y, a, b } of markers) {
    const on = pins[i] === destination
    ctx.strokeStyle = on ? '#ffbb4d' : '#d3edfbad'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(a, b)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(x, y, on ? 5 : 3.5, 0, 2 * Math.PI)
    ctx.fillStyle = on ? '#ffd57c' : '#fff'
    ctx.fill()
    if (on) {
      ctx.beginPath()
      ctx.arc(x, y, 9 + 3 * Math.sin(t * 4), 0, 2 * Math.PI)
      ctx.stroke()
    }
  }
  for (const { i, a, b } of markers) label(a, b + 6, pins[i].name, pins[i] === destination)
  ctx.fillStyle = '#59cbfc'
  ctx.fillRect(X(g.car.x) - 6, Y(g.car.z) - 6, 12, 12)
  ctx.fillStyle = '#fff'
  ctx.strokeStyle = '#ff802e'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.arc(X(g.x), Y(g.z), 6, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  if (g.patrol) {
    ctx.fillStyle = '#ff4642'
    ctx.fillRect(X(g.patrol.x) - 5, Y(g.patrol.z) - 5, 10, 10)
  }
}
function draw() {
  ctx.clearRect(0, 0, innerWidth, innerHeight)
  if (flat) drawMap()
  else {
    world.draw(g)
    for (const [id, p] of pins.entries()) {
      if (dist(p, g) > 20) continue
      const [x, y] = world.project(p, 2.4)
      if (role >= 0) label(x, y, p.name, id === target(g))
      ctx.fillStyle = id === target(g) ? '#ffbc47' : '#fff3b6'
      ctx.beginPath()
      ctx.moveTo(x - 6, y + 9)
      ctx.lineTo(x + 6, y + 9)
      ctx.lineTo(x, y + 18)
      ctx.fill()
    }
  }
  if (role < 0) return
  const id = target(g),
    p = pins[id]
  if (p && !flat) {
    const [px, py] = world.project(p)
    const x = clamp(px, 49, innerWidth - 49),
      y = clamp(py, 146, innerHeight - 112)
    if (x !== px || y !== py) label(x, y, '◆ ' + p.name, true)
  }
  const task = g.job !== null ? sideJobs[g.job][2] : current(g)?.[1] || '自由活动'
  const line =
    '<strong>' +
    task +
    '</strong>　' +
    (p
      ? p.name + ' · ' + Math.round(dist(p, g)) + ' 米 · ' + (path.length ? '行进中' : '带路 ↗')
      : '街坊委托全部完成')
  if ($('article').innerHTML !== line) $('article').innerHTML = line
  const status =
    roles[role] + '　¥' + g.cash + '　人缘 ' + g.rep + (g.heat ? '　' + '★'.repeat(g.heat) : '')
  if ($('b').textContent !== status) $('b').textContent = status
  const near = nearest(g)
  $('#act').classList.toggle('near', near >= 0)
  $('#act').textContent = near === -1 ? '互动' : pins[near].name
  $('#car').textContent = g.drive ? '下车' : '上车'
}
let last = 0
function frame(now) {
  requestAnimationFrame(frame)
  if (dlg.open || document.hidden) {
    last = now
    return
  }
  if (!dirty && (role < 0 || now - last < (flat ? 20 : world.software ? 160 : 32))) return
  let dt = Math.min(0.26, (now - last) / 1000)
  last = now
  if (role >= 0) {
    const x = stick[0] + button('d', 'arrowright') - button('a', 'arrowleft'),
      z = stick[1] + button('s', 'arrowdown') - button('w', 'arrowup')
    while (dt > 0) {
      const step = Math.min(0.03, dt)
      if (x || z) path = []
      while (path.length && dist(path[0], g) < 0.51) path.shift()
      const point = path[0]
      const msg = update(g, point ? point.x - g.x : x, point ? point.z - g.z : z, step)
      if (msg) {
        message(msg)
        path = []
      }
      if (goal && !path.length) {
        if (!msg && dist(goal, g) < 3) message('已到达' + goal.name + '，点击右下角互动')
        goal = null
      }
      dt -= step
    }
    if (now - keyTime > 1800) {
      keyTime = now
      persist()
    }
  }
  draw()
  dirty = false
}
requestAnimationFrame(frame)
