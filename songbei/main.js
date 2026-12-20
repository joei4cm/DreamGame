import { buildings, doorway } from './addresses.js'
import { nearby, converse, deliver, identity, trade, parcelFor } from './life.js'
import { roomOf, enter, leave, inspect, moveRoom, within } from './rooms.js'
import { floor } from './floor.js'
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
  follow,
  update,
  changeSeat,
  restoreStreet,
  dist,
  clamp,
} from './town.js'
const $ = (q) => document.querySelector(q),
  store = 'songbei.1996.v1',
  canvas = $('#hud'),
  ctx = canvas.getContext('2d'),
  dlg = $('dialog')
let world,
  markers = [],
  mapHouses = []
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
  refreshRoom()
  dirty = true
}
if (!world) switchMap()
$('#view').onclick = switchMap
let preview = 0,
  yaw = -0.56,
  high = false,
  orbit = null,
  zoom = 1,
  turnTo = null,
  arrivalZoom = false
function toggleCamera() {
  if (flat || !world || g.inside) return
  high = !high
  $('#camera').textContent = high ? '街景' : '俯视'
  dirty = true
}
$('#camera').onclick = toggleCamera
canvas.onpointerdown = (e) => {
  if (flat || g.inside || role < 0 || orbit) return
  canvas.setPointerCapture(e.pointerId)
  orbit = { x: e.clientX, y: e.clientY, id: e.pointerId, yaw, zoom }
}
canvas.onpointermove = (e) => {
  if (orbit?.id !== e.pointerId || flat) return
  turnTo = null
  yaw = orbit.yaw + ((orbit.x - e.clientX) * 5) / innerWidth
  zoom = clamp(orbit.zoom + ((e.clientY - orbit.y) * 1.6) / innerHeight, 0.63, 1.57)
  dirty = true
}
canvas.onlostpointercapture = () => {
  orbit = null
}
canvas.onwheel = (e) => {
  if (flat || role < 0 || g.inside) return
  arrivalZoom = false
  zoom = clamp(zoom + e.deltaY * 0.001, 0.63, 1.57)
  dirty = true
}
function choose(i, reset = false) {
  persist()
  path = []
  goal = null
  yaw = innerWidth < innerHeight ? -0.814 : -0.56
  turnTo = null
  zoom = 1
  role = i
  g = (!reset && save[i]) || begin(i)
  restoreStreet(g)
  refreshRoom()
  lastImpact = -10
  $('main').hidden = false
  $('section').hidden = true
  keys.clear()
  dirty = true
  message(
    g.inside
      ? '走近屋主或查看金色标记'
      : flat
        ? '点地名带路，街区可查全部门牌'
        : '点街区找门牌 · 靠近街坊可以交谈',
  )
  persist()
}
for (const b of document.querySelectorAll('[data-role]')) {
  b.onfocus = b.onpointerenter = () => {
    preview = +b.dataset.role
    dirty = true
  }
  b.onclick = () => choose(+b.dataset.role)
}
$('#menu').onclick = () => {
  persist()
  role = -1
  document.body.classList.remove('indoors')
  $('main').hidden = true
  $('section').hidden = false
  $('b').textContent = ''
  dirty = true
}
function popup(title, body, options) {
  dlg.classList.remove('directory')
  keys.clear()
  resetStick()
  $('#close').textContent = g.inside ? '回到屋里' : '返回街头'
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
function stop() {
  path = []
  goal = null
  turnTo = null
  keys.clear()
  resetStick()
}
function refreshRoom() {
  document.body.classList.toggle('indoors', role >= 0 && !!g.inside)
  $('#view').textContent = !world
    ? '2D'
    : flat
      ? g.inside
        ? '3D 房间'
        : '3D 街景'
      : g.inside
        ? '2D 平面'
        : '2D 地图'
  dirty = true
}
const parcel = () => (g.delivery == null ? null : parcelFor({ id: g.delivery }))
const destination = () => parcel()?.approach ?? pins[target(g)]
function enterDoor() {
  if (g.drive) return message('请先靠边停车下车。')
  if (g.heat) return message('先处理追捕，再进屋。')
  if (!enter(g)) return message('走近门口再进屋。')
  stop()
  refreshRoom()
  persist()
  message('走近屋主交谈 · 靠近' + roomOf[g.inside.key].focus.kind + '收集印记')
}
function leaveDoor() {
  leave(g)
  stop()
  refreshRoom()
  persist()
  message('回到街上')
}
function chat() {
  const n = nearby(g)
  if (!n) return message('走近街坊再打招呼。')
  stop()
  n.angle = Math.atan2(g.x - n.x, g.z - n.z)
  g.angle = Math.atan2(n.x - g.x, n.z - g.z)
  n.rest = 3
  dirty = true
  const b = parcelFor(n),
    [job, line, item] = trade(n),
    options = []
  if (!g.met.includes(n.id)) options.push(['打个招呼 · 人缘 +1', () => message(converse(g, n, 'greet'))])
  if (!g.sent.includes(n.id) && !parcel())
    options.push(['帮送' + item + ' · 报酬 8 元', () => message(converse(g, n, 'accept'))])
  const place = pins[target(g)]
  if (place) options.push(['问路 · ' + place.name, () => guide(target(g))])
  const request = g.sent.includes(n.id)
    ? '上回那趟，多亏你帮忙！'
    : parcel()
      ? '大雪天可别急，东西送到就好。'
      : '能把这份' + item + '捎给' + b.name + '的' + b.host + '吗？就在' + b.address + '。'
  popup(
    identity(n) + ' · ' + job,
    (g.met.includes(n.id) ? '又见面啦！' : '') + line + '\n\n' + request,
    options,
  )
}
function roomAction() {
  const p = g.inside,
    b = buildings[p.key],
    room = roomOf[p.key]
  if (!within(p, room.host)) {
    if (within(p, room.focus)) return useItem()
    return message('沿地毯走近' + b.host + '，再按互动。')
  }
  const options = []
  if (parcel() === b)
    options.push(['交付' + trade({ id: g.delivery })[2] + ' · +8 元', () => message(deliver(g))])
  if (b.id >= 0)
    for (const [title, op] of choices(g, b.id)) options.push([title, () => message(action(g, b.id, op))])
  options.push([
    '聊聊这间屋子',
    () => popup(b.host, b.line + '\n\n走到' + room.focus.kind + '旁边试试。', []),
  ])
  popup(
    b.name + ' · ' + b.host,
    current(g)?.[0] === b.id
      ? current(g)[2]
      : parcel() === b
        ? '有捎给我的东西？辛苦你跑一趟！'
        : '外边冷，进来暖和暖和。',
    options,
  )
}
function useItem() {
  const p = g.inside,
    b = buildings[p.key],
    first = !g.memories.includes(p.key)
  const line = inspect(g)
  if (!line) return message('走近金色菱形标出的物件。')
  if (first)
    popup(
      '松北印记 · ' + b.stamp,
      line + '\n\n' + b.address + '　' + g.memories.length + ' / ' + buildings.length + '　人缘 +1',
      [],
    )
  else message(p.active ? line : '已复原')
  persist()
}
function directory() {
  const list = [...buildings].sort((a, b) => dist(a.approach, g) - dist(b.approach, g))
  popup(
    '松北街区　' + g.visited.length + ' / ' + buildings.length,
    '按距离排列，点选门牌带路。✓ 已进屋　★ 已收集印记',
    list.map((b) => [
      (g.memories.includes(b.key) ? '★ ' : g.visited.includes(b.key) ? '✓ ' : '') +
        b.name +
        ' · ' +
        b.address +
        '　' +
        Math.round(dist(b.approach, g)) +
        ' 米',
      () => navigate(b.approach),
    ]),
  )
  dlg.classList.add('directory')
  $('dialog div').scrollTop = 0
}
$('#places').onclick = directory
$('#talk').onclick = chat
$('#enter').onclick = () => (g.inside ? useItem() : enterDoor())

function interact() {
  if (g.inside) return roomAction()
  if (doorway(g) && nearest(g) < 0) return enterDoor()
  if (nearby(g) && nearest(g) < 0) return chat()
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
    [
      ...list.map(([title, op]) => [title, () => message(action(g, i, op))]),
      ...(doorway(g) ? [['进屋看看', enterDoor]] : []),
    ],
  )
}
$('#act').onclick = interact
$('#book').onclick = () => {
  const rows = stories[role].slice(0, g.step).map((a) => '✓ ' + a[1] + '　' + a[2])
  popup(
    roles[role] + '手记 · ' + g.step + '/' + stories[role].length,
    [
      `进屋 ${g.visited.length}/${buildings.length}　印记 ${g.memories.length}/${buildings.length}　认识街坊 ${g.met.length} 人　送件 ${g.sent.length} 次`,
      ...(parcel()
        ? [
            '送' +
              trade({ id: g.delivery })[2] +
              '到' +
              parcel().name +
              '，进屋交给' +
              parcel().host +
              '。',
          ]
        : []),
      ...rows,
      current(g)
        ? '下一步　' + pins[current(g)[0]].name + ' · ' + current(g)[1]
        : '主线已完成，可继续自由探索。',
      g.job !== null
        ? '顺路委托　' + sideJobs[g.job][2] + ' → ' + pins[target(g)].name
        : '街坊委托　' + g.jobs.length + '/3　去报刊亭、电话亭、澡堂看看。',
      '摇杆或 WASD 移动，E 互动，R 进屋或查看物件，Q 交谈，F 上下车或出门，M 切换地图，C 切换俯视。横拖转动镜头，竖拖或滚轮缩放。点任务栏或 2D 地图上的地点自动寻路。黄色为目标，蓝色为出租车。切换角色各自存档。',
    ].join('\n\n'),
    [
      ...(!g.inside && current(g)
        ? [['主线带路 · ' + pins[current(g)[0]].name, () => guide(current(g)[0])]]
        : []),
      ...(g.memories.length
        ? [
            [
              '翻看松北印记',
              () => {
                popup(
                  '松北印记',
                  g.memories
                    .map((key) => {
                      const b = buildings[key]
                      return '【' + b.stamp + '】 ' + b.name + ' · ' + b.address + '\n' + b.line
                    })
                    .join('\n\n'),
                  [],
                )
                dlg.scrollTop = 0
              },
            ],
          ]
        : []),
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
  if (g.inside) return leaveDoor()
  if (!changeSeat(g))
    return message(
      g.drive ? '车旁没有空位，往路边挪一点再下车。' : '靠近黄色出租车再上车。地图蓝点标着停车的位置。',
    )
  path = []
  goal = null
  if (g.drive && role !== 1) {
    g.rep--
    message('私自开走别人的车，街坊好感下降。')
  }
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
  if (!e.repeat)
    ({
      r: $('#enter').onclick,
      q: g.inside ? roomAction : chat,
      c: toggleCamera,
      e: interact,
      m: switchMap,
      f: $('#car').onclick,
      j: $('#book').onclick,
    })[k]?.()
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
    rows.get(street).push({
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
  navigate(pins[i])
}
function navigate(place) {
  if (!place || g.inside) return
  goal = place
  path = route(g, goal)
  dirty = true
  if (path.length) {
    $('#enter').hidden = true
    $('article').textContent = goal.name + ' · 行进中'
  }
  message('前往' + goal.name + ' · 移动可取消')
}
$('article').onclick = () => navigate(destination())
canvas.onclick = (e) => {
  if (!flat || role < 0 || g.inside) return
  const x = e.clientX,
    y = e.clientY
  const tag = markers.find((m) => Math.abs(m.a - x) < m.w / 2 + 1 && Math.abs(m.b - y) <= 13)
  if (tag) return guide(tag.i)
  const nearest = markers
    .map((m) => ({ i: m.i, d: Math.hypot(m.x - x, m.y - y) }))
    .sort((a, b) => a.d - b.d)[0]
  const house = mapHouses.find((b) => Math.hypot(b.mx - x, b.my - y) < 9)
  if (house) return navigate(house.approach)
  if (nearest?.d < 30) guide(nearest.i)
}
function drawMap() {
  const W = innerWidth,
    H = innerHeight,
    t = reduce.matches ? 0 : performance.now() / 1000
  const k = Math.min((W - 14) / 157, (H - 102) / 157)
  const X = (x) => W / 2 + k * x,
    Y = (z) => H * 0.54 + z * k
  ctx.fillStyle = '#233542'
  ctx.fillRect(0, 0, W, H)
  for (const x of [-80, -40, 0, 40, 80])
    for (const z of [-80, -40, 0, 40, 80]) {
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
  mapHouses = []
  for (const b of buildings) {
    const u = X(b.approach.x),
      v = Y(b.approach.z)
    mapHouses.push({ mx: X(b.x), my: Y(b.z - b.face * 3.9), approach: b.approach })
    ctx.fillStyle =
      b.approach === goal || b === parcel()
        ? '#ffd267'
        : g.visited.includes(b.key)
          ? '#8de0bd'
          : '#f1dec0'
    ctx.fillRect(u - 2.4, v - 2.4, 4.8, 4.8)
  }
  if (role >= 0) {
    for (const n of g.people) {
      ctx.fillStyle = '#8de8bf'
      ctx.beginPath()
      ctx.arc(X(n.x), Y(n.z), 2.14, 0, Math.PI * 2)
      ctx.fill()
    }
    for (const b of g.traffic) {
      ctx.fillStyle = b.braking ? '#e56940' : '#9eabbd'
      const w = b.horizontal ? 8 : 4,
        h = b.horizontal ? 4 : 8
      ctx.fillRect(X(b.x) - w / 2, Y(b.z) - h / 2, w, h)
    }
  }
  if (!markers.length) markers = markerLayout(X, Y)
  const selectedPlace = goal ?? destination()
  for (const { i, x, y, a, b } of markers) {
    const on = pins[i] === selectedPlace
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
  for (const { i, a, b } of markers)
    label(a, b + 6, pins[i].name, pins[i] === selectedPlace || buildings[selectedPlace?.key]?.id === i)
  if (selectedPlace?.key != null) {
    ctx.strokeStyle = '#ffab3a'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(X(selectedPlace.x), Y(selectedPlace.z), 8, 0, 2 * Math.PI)
    ctx.stroke()
  }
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
  if (flat && g.inside && role >= 0) floor(ctx, g.inside)
  else if (flat) drawMap()
  else
    world.draw(
      g,
      role < 0,
      reduce.matches ? 0 : role < 0 ? performance.now() / 1000 : g.time,
      yaw,
      high,
      zoom,
      preview,
    )
  if (role < 0) return
  const p = destination()
  if (!flat && !g.inside) {
    const active = goal || p
    for (const pin of active && !pins.includes(active) ? [active, ...pins] : pins) {
      const selected = pin === active
      if (dist(pin, g) < 2 || (!selected && dist(pin, g) > 16)) continue
      const [x, y, depth] = world.project(pin, 1.15)
      const visible =
        depth > 0 && depth <= 1 && x > 18 && x < innerWidth - 18 && y > 100 && y < innerHeight - 70
      if (!visible) {
        if (!selected) continue
        // Project the bearing even when the destination is behind the camera.
        const dx = pin.x - g.x,
          dz = pin.z - g.z
        const direction = Math.atan2(dx, dz) - yaw
        const u = Math.sin(direction),
          v = Math.cos(direction)
        const range =
          1 /
          Math.max(
            Math.abs(u) / (innerWidth * 0.5 - 28),
            Math.abs(v) / Math.max(32, innerHeight * 0.5 - 136),
          )
        ctx.save()
        ctx.translate(innerWidth * 0.5 + range * u, innerHeight * 0.5 + range * v)
        ctx.rotate(-direction)
        ctx.fillStyle = '#ffbe45'
        ctx.strokeStyle = '#443126'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(0, 13)
        ctx.lineTo(-9, -8)
        ctx.lineTo(0, -4)
        ctx.lineTo(9, -8)
        ctx.closePath()
        ctx.stroke()
        ctx.fill()
        ctx.restore()
      } else {
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(Math.PI / 4)
        ctx.lineWidth = 2
        ctx.strokeStyle = '#1d2536'
        ctx.fillStyle = selected ? '#ffbc47' : '#fff3c5'
        const size = selected ? 14 : 8
        ctx.fillRect(-size / 2, -size / 2, size, size)
        ctx.strokeRect(-size / 2, -size / 2, size, size)
        ctx.restore()
        if (high) label(x, y - 16, pin.name, selected)
      }
    }
  }
  const inside = g.inside,
    place = inside ? buildings[inside.key] : doorway(g),
    n = nearby(g)
  const status =
    roles[role] + '　¥' + g.cash + '　人缘 ' + g.rep + (g.heat ? '　' + '★'.repeat(g.heat) : '')
  if ($('b').textContent !== status) $('b').textContent = status
  const talk = $('#talk'),
    door = $('#enter')
  talk.hidden = !n
  if (n) {
    talk.textContent = '交谈 · ' + identity(n)
    if (!flat) {
      const [x, y, depth] = world.project(n, 2.29)
      if (depth > 0 && depth < 1 && x > 32 && x < innerWidth - 32 && y > 135 && y < innerHeight - 111)
        label(x, y, identity(n))
    }
  }
  if (inside) {
    const room = roomOf[inside.key]
    const near = within(inside, room.host),
      item = within(inside, room.focus)
    door.hidden = !item
    door.textContent = place.task
    const hint = near ? '交谈 · ' + place.host : item ? place.task : '沿地毯走近' + place.host
    $('article').textContent = place.name + '　' + hint
    $('#act').textContent = near ? '交谈' : item ? '查看' : '互动'
    $('#car').textContent = '出门'
    return
  }
  door.hidden = !place || path.length > 0
  if (place) door.textContent = '进屋 · ' + place.name
  const task =
    goal && goal !== p
      ? '街区寻路'
      : parcel()
        ? '捎带' + trade({ id: g.delivery })[2]
        : g.job !== null
          ? sideJobs[g.job][2]
          : current(g)?.[1] || '自由活动'
  const dst = goal || p
  const line =
    '<strong>' +
    task +
    '</strong>　' +
    (dst
      ? dst.name + ' · ' + Math.round(dist(dst, g)) + ' 米 · ' + (path.length ? '行进中' : '带路 ↗')
      : '街坊委托全部完成')
  if ($('article').innerHTML !== line) $('article').innerHTML = line
  const near = nearest(g)
  $('#act').classList.toggle('near', near >= 0)
  $('#act').textContent = near === -1 ? '互动' : pins[near].name
  $('#car').textContent = g.drive ? '下车' : '上车'
  if (g.contact && !path.length && g.time - lastImpact > 2) {
    lastImpact = g.time
    message(g.drive ? '刹车 · ' + g.contact : '前面有' + g.contact + '，绕一下')
  }
}
let lastImpact = -10
let last = 0
function frame(now) {
  requestAnimationFrame(frame)
  if (dlg.open && dirty && !document.hidden) {
    draw()
    dirty = false
  }
  if (dlg.open || document.hidden) {
    last = now
    return
  }
  if (
    !dirty &&
    ((role < 0 && (flat || reduce.matches || world.software)) ||
      now - last < (flat ? 20 : world.software ? 240 : role < 0 ? 50 : 32))
  )
    return
  let dt = Math.min(goal ? 0.56 : 0.26, (now - last) / 1000)
  last = now
  if (role >= 0) {
    const x = stick[0] + button('d', 'arrowright') - button('a', 'arrowleft'),
      z = stick[1] + button('s', 'arrowdown') - button('w', 'arrowup')
    if (x || z) turnTo = null
    if (!flat && turnTo !== null) {
      if (arrivalZoom) zoom += (1.23 - zoom) * (reduce.matches ? 1 : 1 - Math.exp(-6 * dt))
      const diff = turnTo - yaw
      yaw += Math.atan2(Math.sin(diff), Math.cos(diff)) * (reduce.matches ? 1 : 1 - Math.exp(-6 * dt))
    }
    const c = flat ? 1 : Math.cos(yaw),
      s = flat ? 0 : Math.sin(yaw)
    if (g.inside) moveRoom(g, x, z, dt)
    while (!g.inside && dt > 0) {
      const step = Math.min(0.025, dt)
      if (x || z) {
        path = []
        goal = null
      }
      const msg = goal ? follow(g, path, goal, step) : update(g, c * x + s * z, c * z - s * x, step)
      if (msg) {
        message(msg)
        path = []
      }
      if (goal && !path.length) {
        if (!msg && dist(goal, g) < 4.9) {
          message('已到达' + goal.name + (g.drive ? '，下车可进屋' : '，可以进屋了'))
          if (!flat && !orbit && !high) {
            const north =
              goal.key != null ? buildings[goal.key].face === -1 : goal.z === 9 || goal.z === -31
            const facadeX = goal.frontX
            arrivalZoom = innerWidth < innerHeight && zoom === 1
            turnTo = (north ? Math.PI : 0) + Math.atan2((north ? 1 : -1) * (facadeX - g.x), 3.7)
          }
        } else if (!msg) message('前面没有通路，换个方向再试。')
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
