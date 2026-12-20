import { residents, history, gathering, appointments, exchange } from './residents.js'
import { almanac } from './almanac.js'
import { invite, moor, frozen, dayTitle, weather, season, festival } from './seasons.js'
import { neighbourhood } from './neighbourhood.js'
import { at, homeRoom, vehicle, gates, switchCar } from './living.js'
import { camera } from './camera.js'
import { album } from './album.js'
import { tracks, byKey, done, venueFor, page, available, closeTo, ending } from './night.js'
import { startSiren, setAudible } from './siren.js'
import {
  file,
  scene,
  chasing,
  active,
  points,
  range,
  signal,
  onSite,
  stopRange,
  stopDuration,
} from './police.js'
import { desk } from './desk.js'
import { meetings, settle, witness } from './encounters.js'
import { business, clock, period, daylight, routine } from './clock.js'
import { story, episodes, news, stopAt, broadcast } from './radio.js'
import { fine, aid, searchTime } from './safety.js'
import { buildings, doorway } from './addresses.js'
import { nearby, converse, deliver, identity, trade, parcelFor } from './life.js'
import { occupants } from './decor.js'
import { roomOf, enter, leave, inspect, moveRoom, within } from './rooms.js'
import { floor } from './floor.js'
import { street } from './street.js'
import {
  route,
  waitUntil,
  surrender,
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
  tailSuspect,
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
  fieldLabels = []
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
      ? homeRoom(g)
        ? '到家了 · 点生活簿安排今天'
        : '走近屋主或查看金色标记'
      : i === 0
        ? '点「警情」出警 · P 键打开值班簿'
        : '新街区开放 · 点「生活」或按 G 去江边',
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
  dlg.className = ''
  dlg.querySelectorAll('fieldset,canvas,.replay').forEach((el) => el.remove())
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
  dlg.scrollTop = 0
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
function shoot() {
  if (!available(g)) return message('回到平静的街头再拍照。')
  if (!world) return message('拍照需要支持 WebGL 2 的 3D 街景。')
  if (flat) {
    switchMap()
    draw()
  }
  camera(g, $('#street'), { popup, dialog: dlg, stop, persist })
}
function year() {
  return almanac(g, {
    popup,
    dialog: dlg,
    stop,
    navigate,
    enterDoor,
    leaveDoor,
    message,
    persist,
    life: lifeBook,
    face: () => {
      stop()
      yaw = Math.PI
      zoom = 1
      high = false
      $('#camera').textContent = '俯视'
    },
  })
}
$('#almanac').onclick = () => year().open()
function lifeBook() {
  return neighbourhood(g, {
    year,
    popup,
    stop,
    navigate,
    dialog: dlg,
    enterDoor,
    leaveDoor,
    message,
  })
}
$('#living').onclick = () => lifeBook().hub()
function playerAlbum() {
  return album(g, { popup, stop, navigate, dialog: dlg, persist, shoot: world ? shoot : null })
}
function focus() {
  return available(g) ? g.night?.focus : null
}
function listen() {
  if (!available(g)) return message(g.inside ? '出门后再去听街坊的故事。' : '请先处理眼前的警情。')
  playerAlbum().open()
}
$('#night').onclick = listen
const destination = () =>
  focus()
    ? pins[venueFor(g, focus())]
    : g.bulletin.taken
      ? pins[stopAt(g)[0]]
      : (parcel()?.approach ?? pins[target(g)])
const venue = pins.map((_, i) => buildings.find((b) => b.id === i))
function waitFor(b) {
  const shop = business(g, b)
  stop()
  popup(b.name + ' · 已打烊', shop.text + '。可在门口等开门，已接的任务会保留。', [
    [
      '等到 ' + shop.start + ' 时进屋',
      () => {
        waitUntil(g, shop.start)
        enterDoor()
      },
    ],
  ])
}
function radio() {
  if (chasing(g) && !g.heat) return openDesk()
  stop()
  if (g.patrol) {
    popup(
      '巡警通报 · ' + '★'.repeat(g.heat),
      g.patrol.reason + '。拉开距离或绕过楼角躲开视线，等搜寻结束。追捕期间无法进屋或自动带路。',
      [['主动接受处理 · 罚款至多 ' + fine(g) + ' 元', () => message(surrender(g))]],
    )
    return
  }
  const scene = story(g),
    b = g.bulletin
  const options = []
  if (!g.inside) {
    if (g.meeting) {
      const n = witness(g)
      options.push([
        '街头 · ' + meetings[g.meeting.id][0] + ' · 找' + identity(n),
        () => navigate({ ...n, name: identity(n), frontX: n.x, person: true }),
      ])
    }
    options.push([
      b.taken ? '带路 · ' + pins[stopAt(g)[0]].name : '接下求助并带路',
      () => {
        b.taken = true
        navigate(destination())
      },
    ])
    options.push([
      b.taken ? '交回值班室，换条消息' : '收听下一条',
      () => {
        broadcast(g)
        radio()
      },
    ])
  }
  if (g.hp < 100 && g.kits)
    options.push([
      '用绷带 · 健康 +35（剩 ' + g.kits + '）',
      () => {
        g.kits--
        g.hp = Math.min(100, g.hp + 35)
        message('包扎好了 · 健康 ' + g.hp)
      },
    ])
  if (!g.inside) {
    if (g.hp < 100 || !g.kits) options.push(['去职工医院 · 治疗补给', () => guide(6)])
    if (!g.drive)
      options.push([
        '找' + carName(),
        () => navigate({ ...g.car, name: carName(), frontX: g.car.x }),
      ])
    if (g.condition < 100) options.push(['去修车铺 · 需把车开到门口', () => guide(3)])
    options.push([
      '等到其他时段',
      () =>
        popup(
          '松北街钟 · ' + clock(g),
          '等候会改变人流和店铺营业状态。已接的任务会保留。',
          [6, 12, 19, 1].map((h, i) => [
            [
              '清晨 06:00 · 赶早市',
              '中午 12:00 · 午休',
              '傍晚 19:00 · 看夜场',
              '凌晨 01:00 · 夜班',
            ][i],
            () => {
              message(waitUntil(g, h))
              persist()
            },
          ]),
        ),
    ])
  }
  if (g.clippings.length)
    options.push([
      '翻看剪报 · ' + g.completed.length + '/' + episodes.length,
      () => popup('松北晚报', g.clippings.join('\n\n'), []),
    ])
  const stats =
    '第 ' +
    (Math.floor(g.minutes / 1440) + 1) +
    ' 天　' +
    clock(g) +
    ' · ' +
    period(g) +
    '　街上 ' +
    g.people.filter((n) => !n.hidden).length +
    ' 人'
  popup(
    '松北电台 · ' + scene.title,
    stats +
      '\n健康 ' +
      g.hp +
      '　车况 ' +
      g.condition +
      '　绷带 ' +
      g.kits +
      '\n\n' +
      news(g) +
      (g.inside ? '\n出门后可接听和带路。' : ''),
    options,
  )
}
$('#radio').onclick = radio
function caption(id) {
  const status = business(g, venue[id])
  const lines = [status.text]
  if (g.bulletin.taken && stopAt(g)[0] === id)
    lines.push('【' + story(g).title + '】' + stopAt(g)[1])
  if (current(g)?.[0] === id) lines.push(current(g)[2])
  if (!status.open) lines.push('仅限已约好的任务在门口交接。')
  if (id === 3 && dist(g.car, pins[id]) >= 7) lines.push('修车请先把车开到门口。')
  return lines.join('\n')
}
function enterDoor() {
  if (chasing(g)) return message('嫌疑车还在逃离，先结束追踪。')
  if (g.drive) return message('请先靠边停车下车。')
  if (g.heat) return message('先处理追捕，再进屋。')
  const b = doorway(g)
  if (b && !business(g, b).open) return waitFor(b)
  if (!enter(g)) return message('走近门口再进屋。')
  stop()
  refreshRoom()
  persist()
  message(
    homeRoom(g)
      ? '到家了 · 点「生活」休息、布置或请客'
      : '走近屋主交谈 · 靠近' + roomOf[g.inside.key].focus.kind + '收集印记',
  )
}
function leaveDoor() {
  leave(g)
  stop()
  refreshRoom()
  persist()
  message('回到街上')
}
function chat() {
  if (onSite(g)) {
    const person = points(g).find((pt) => pt.slot >= 3 && dist(g, pt) < 3.2)
    if (person) return caseUI().visit(person.slot)
  }
  const n = nearby(g)
  if (!n) return message('走近街坊再打招呼。')
  stop()
  n.angle = Math.atan2(g.x - n.x, g.z - n.z)
  g.angle = Math.atan2(n.x - g.x, n.z - g.z)
  if (witness(g) !== n) n.rest = 3
  dirty = true
  const b = parcelFor(n),
    [job, line, item] = trade(n),
    options = []
  if (n.hurtUntil > g.minutes)
    return popup(identity(n) + ' · 扭伤', '他扶着膝盖，正在等人帮忙。', [
      ['扶到路旁并呼叫急诊', () => message(aid(g, n))],
    ])
  if (g.heat) return radio()
  if (witness(g) === n) {
    const [title, intro, choices] = meetings[g.meeting.id]
    return popup(
      title + ' · ' + identity(n),
      intro,
      choices.map(([name], i) => [name, () => message(settle(g, n, i))]),
    )
  }
  const meeting = gathering(g, n.id)
  if (meeting) options.push(['听听街坊聊天', () => lifeBook().social().pairTalk(meeting)])
  if (g.met.includes(n.id)) options.push(['聊聊近况 · 送礼', () => lifeBook().friend(n.id)])
  const completed = done(g)
  if (completed.length) {
    const t = completed[n.id % completed.length]
    options.push([
      '聊聊最近的松北',
      () => popup(identity(n), t.ends[ending(g, t.id)][7], [['打开夜话', listen]]),
    ])
  }
  const plan = routine(n, g)
  if (!g.met.includes(n.id))
    options.push(['打个招呼 · 人缘 +1', () => message(converse(g, n, 'greet'))])
  if (!g.sent.includes(n.id) && !parcel())
    options.push(['帮送' + item + ' · 报酬 8 元', () => message(converse(g, n, 'accept'))])
  const place = pins[target(g)]
  if (place) options.push(['问路 · ' + place.name, () => guide(target(g))])
  const request = g.sent.includes(n.id)
    ? '上回那趟，多亏你帮忙！'
    : parcel()
      ? '路上可别急，东西送到就好。'
      : '能把这份' + item + '捎给' + b.name + '的' + b.host + '吗？就在' + b.address + '。'
  popup(
    residents[n.id].name + ' · ' + job,
    residents[n.id].trait +
      '。' +
      (history(g, n.id).upset || history(g, n.id).log[0]?.text || line) +
      '\n' +
      plan.verb +
      ' · ' +
      buildings[plan.key].name +
      '\n\n' +
      request,
    options,
  )
}
function roomAction() {
  const p = g.inside,
    b = buildings[p.key],
    room = roomOf[p.key]
  if (!within(p, room.host)) {
    if (within(p, room.focus)) return useItem()
    return message(
      '沿地毯走近' + (p.guest != null ? identity({ id: p.guest }) : b.host) + '，再按互动。',
    )
  }
  if (homeRoom(g)) {
    if (p.guest != null) return lifeBook().friend(p.guest)
    return lifeBook().visit(b.id)
  }
  const options = []
  if (b.id >= 14) options.push(['生活 · ' + b.name, () => lifeBook().visit(b.id)])
  if (parcel() === b)
    options.push(['交付' + trade({ id: g.delivery })[2] + ' · +8 元', () => message(deliver(g))])
  if (b.id >= 0)
    for (const [title, op] of choices(g, b.id))
      options.push([title, () => message(action(g, b.id, op))])
  options.push([
    '聊聊这间屋子',
    () => popup(b.host, b.line + '\n\n走到' + room.focus.kind + '旁边试试。', []),
  ])
  popup(
    b.name + ' · ' + b.host,
    b.id >= 0 && (current(g)?.[0] === b.id || (g.bulletin.taken && stopAt(g)[0] === b.id))
      ? caption(b.id)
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
        ' 米 · ' +
        business(g, b).text,
      () => navigate(b.approach),
    ]),
  )
  dlg.classList.add('directory')
  $('dialog div').scrollTop = 0
}
$('#places').onclick = directory
$('#talk').onclick = chat
$('#enter').onclick = () => (g.inside ? useItem() : enterDoor())

const carName = () => vehicle(g)
function caseUI() {
  return desk(g, {
    popup,
    stop,
    navigate: (pin) => {
      if (pin.dispatch && g.drive && g.block.car) switchCar(g, 0)
      navigate(pin)
    },
    seat: () => {
      const ok = changeSeat(g)
      if (!ok) message(g.drive ? '车门被挡住了，请挪车。' : '靠近警车后再次出警。')
      return ok
    },
    go: openDesk,
    dialog: dlg,
  })
}
function openDesk() {
  if (role !== 0) return
  if (g.heat) return radio()
  caseUI().board()
}
$('#duty').onclick = openDesk
let fieldLabels = []
$('#tail').onclick = () => {
  if (!chasing(g) || !g.drive) return
  stop()
  g.duty.follow = !g.duty.follow
  g.duty.nextRoute = 0
  persist()
  message(g.duty.follow ? '正在跟车 · 请按鸣笛示意停车' : '手动驾驶')
}
function interact() {
  if (g.block.boat) return year().game('fish')
  if (chasing(g) && g.drive && !g.heat) {
    signal(g)
    if (g.duty.signal) startSiren()
    persist()
    return message(g.duty.signal ? '警笛已开 · 请跟紧目标' : '警笛已关')
  }

  if (g.heat) {
    const n = nearby(g)
    if (n?.hurtUntil > g.minutes) return chat()
    return radio()
  }
  if (g.inside) {
    const kin = occupants(g).find((o) => within(g.inside, o, 1.46))
    if (kin) return lifeBook().social().greetFamily(kin)
    return homeRoom(g) && g.inside.guest == null ? lifeBook().visit(g.block.home) : roomAction()
  }
  if (doorway(g) && nearest(g) < 0) return enterDoor()
  if (nearby(g) && nearest(g) < 0) return chat()
  path = []
  goal = null
  const i = nearest(g)
  if (i < 0) return message('靠近街边的地点标记，再按互动。M 可切换街区地图。')
  const list = choices(g, i)
  popup(pins[i].name, caption(i), [
    ...(i >= 14 ? [['生活 · ' + pins[i].name, () => lifeBook().visit(i)]] : []),
    ...list.map(([title, op]) => [title, () => message(action(g, i, op))]),
    ...tracks
      .filter((t) => venueFor(g, t.id) === i && available(g))
      .map((t) => ['夜话 · ' + t.name, () => playerAlbum().visit(t.id)]),
    ...(available(g) && i === 0 && done(g).length >= 3
      ? [['夜话 · 文化宫返场', () => playerAlbum().visit('show')]]
      : []),
    ...(onSite(g) && i === file(g).pin ? [['勘查与问询', () => caseUI().survey()]] : []),
    ...(doorway(g) ? [['进屋看看', enterDoor]] : []),
  ])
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
      '点电台或按 T 接听求助、等候、用绷带或找车。开车撞到行人或来车会被追捕。重伤会送医，车况越低车越慢。到修车铺、医院、饺子馆按 E 可恢复。',
      '摇杆或 WASD 移动，E 互动，R 进屋或查看物件，Q 交谈，F 上下车或出门，M 切换地图，C 切换俯视。横拖转动镜头，竖拖或滚轮缩放。点任务栏或 2D 地图上的地点自动寻路。黄色为目标，蓝色为本角色车辆。切换角色各自存档。',
    ].join('\n\n'),
    [
      ['松北电台 · ' + story(g).title, radio],
      ['生活簿 · 回家、工作与生意', $('#living').onclick],
      ['夜话 · 最后一盘磁带　' + done(g).length + '/5', listen],
      ...(!g.inside && parcel()
        ? [['送件带路 · ' + parcel().name, () => navigate(parcel().approach)]]
        : []),
      ...(!g.inside && g.job !== null
        ? [['委托带路 · ' + pins[target(g)].name, () => guide(target(g))]]
        : []),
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
          popup('重回除夕夜？', '本角色的任务与金额将重置。', [
            ['确认重开', () => choose(role, true)],
          ]),
      ],
    ],
  )
}
$('#car').onclick = () => {
  if (g.block.boat) return year().land()
  if (g.inside) return leaveDoor()
  if (!changeSeat(g))
    return message(
      g.drive
        ? '车旁没有空位，往路边挪一点再下车。'
        : '请靠近' + carName() + '再上车。蓝点标着停车的位置。',
    )
  path = []
  goal = null
  if (onSite(g) && !flat && !orbit) turnTo = Math.atan2(g.x - scene(g).x, g.z - scene(g).z)
  if (g.drive && role === 2 && !g.block.car) {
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
      y: $('#almanac').onclick,
      g: $('#living').onclick,
      b: listen,
      h: shoot,
      p: openDesk,
      l: $('#tail').onclick,
      t: radio,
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
document.addEventListener('visibilitychange', () => {
  if (document.hidden) setAudible(false)
})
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
function atlas() {
  const W = innerWidth,
    H = innerHeight
  const k = Math.min((W - 16) / 157, (H - 132) / 234)
  const sx = Math.min((W - 16) / 157, Math.max(k, Math.min(3.1, W / 240)))
  const mid = H * 0.5 + (H > 500 ? 8 : 10)
  return { X: (x) => W / 2 + x * sx, Y: (z) => mid + (z - 36) * k, k, sx }
}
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
      b: clamp(
        y + (p.z === 89 || p.z < 0 ? -1 : 1) * Math.min(18, innerHeight * 0.029),
        70,
        innerHeight - 20,
      ),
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
  if (i >= 14) return lifeBook().go(i)
  navigate(pins[i])
}
function navigate(place) {
  if (g.block.boat) {
    moor(g)
    restoreStreet(g)
  }
  if (!place || g.inside) return
  if (g.heat) return message('追捕中，请手动移动。')
  if (chasing(g)) g.duty.follow = false
  if (!place.nightId) g.night.focus = null
  if (!place.gate) delete g.block.race
  else if (!g.block.race.next) turnTo = Math.PI
  goal = place
  path = route(g, goal, !!goal.activity)
  if (goal.activity && (!path.length || dist(path.at(-1), goal) > 2.1)) path = route(g, goal)
  dirty = true
  if (path.length) {
    $('#enter').hidden = true
    $('article').textContent = goal.name + ' · 行进中'
  }
  message('前往' + goal.name + ' · 移动可取消')
}
$('article').onclick = () => {
  if (chasing(g)) return openDesk()
  if (parkedAtScene()) return openDesk()
  if (g.block.race) return navigate({ ...gates[g.block.race.next], gate: true })
  if (focus()) return playerAlbum().go(focus())
  if (onSite(g)) return caseUI().survey()
  navigate(destination())
}
canvas.onclick = (e) => {
  if (role === 0 && !flat && onSite(g) && !chasing(g)) {
    const mark = fieldLabels.find(
      (m) => Math.abs(m.x - e.clientX) < m.w && Math.abs(m.y - e.clientY) < 20,
    )
    if (mark) {
      stop()
      if (dist(mark.pt, g) < 3.25) caseUI().visit(mark.pt.slot)
      else navigate(mark.pt)
      return
    }
  }
  if (!flat || role < 0 || g.inside) return
  const x = e.clientX,
    y = e.clientY
  if (available(g)) {
    const { X, Y } = atlas()
    const found = tracks.find((t) => {
      const pin = pins[venueFor(g, t.id)]
      if (ending(g, t.id) != null && t.id !== focus()) return false
      return Math.hypot(x - (X(pin.x) - 8), y - Y(pin.z)) < 8
    })
    if (found) return playerAlbum().visit(found.id)
  }
  if (g.meeting) {
    const npc = witness(g)
    const { X, Y } = atlas()
    if (Math.hypot(x - X(npc.x), y - Y(npc.z)) < 12)
      return navigate({ ...npc, name: identity(npc), frontX: npc.x, person: true })
  }
  const tag = markers.find((m) => Math.abs(m.a - x) < m.w / 2 + 1 && Math.abs(m.b - y) <= 13)
  if (tag) return guide(tag.i)
  const nearest = markers
    .map((m) => ({ i: m.i, d: Math.hypot(m.x - x, m.y - y) }))
    .sort((a, b) => a.d - b.d)[0]
  const house = mapHouses.find((b) => Math.hypot(b.mx - x, b.my - y) < 9)
  if (house) return navigate(house.approach)
  if (nearest?.d < 30) guide(nearest.i)
}
function parkedAtScene() {
  return (
    active(g) &&
    g.drive &&
    !goal &&
    !g.heat &&
    ['scene', 'lost'].includes(g.duty.phase) &&
    range(scene(g), g) < 8.5
  )
}
function drawMap() {
  const W = innerWidth,
    H = innerHeight,
    t = reduce.matches ? 0 : performance.now() / 1000
  const { X, Y, k, sx } = atlas()
  const day = daylight(g) > 0.45
  ctx.fillStyle = day
    ? ['#5e8194', '#678874', '#397b6a', '#946342'][season(g)]
    : ['#233542', '#223837', '#163639', '#493531'][season(g)]
  ctx.fillRect(0, 0, W, H)
  for (const x of [-80, -40, 0, 40, 80])
    for (const z of [-80, -40, 0, 40, 80, 120]) {
      ctx.fillStyle = day ? '#849eac' : '#49606c'
      ctx.fillRect(X(x - 7), 0, 14 * sx, H)
      ctx.fillRect(0, Y(z - 7), W, 14 * k)
    }
  for (let x = -60; x <= 60; x += 40)
    for (let z = -60; z <= 100; z += 40) {
      ctx.fillStyle = '#162832'
      ctx.fillRect(X(x - 10), Y(z - 10), sx * 20, k * 20)
      for (let a of [-1, 1])
        for (let b of [-1, 1]) {
          ctx.fillStyle = '#997867'
          ctx.fillRect(X(x + 5 * a - 4), Y(z + b * 5 - 4), sx * 8, k * 8)
          ctx.fillStyle = '#d0d6d6'
          ctx.fillRect(X(x + 5 * a - 4), Y(z + b * 5 - 4), sx * 8, k * 6)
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
  const ice = ctx.createLinearGradient(0, Y(127), 0, Y(179))
  ice.addColorStop(0, frozen(g) ? (day ? '#7dcbdc' : '#286795') : day ? '#20a6a3' : '#0b6275')
  ice.addColorStop(1, '#122e49')
  ctx.fillStyle = ice
  ctx.fillRect(0, Y(127), W, H)
  ctx.fillStyle = '#aedce9'
  ctx.fillRect(0, Y(127), W, 2)
  ctx.fillStyle = '#d9f8ff90'
  ctx.font = 'bold 12px serif'
  ctx.textAlign = 'center'
  ctx.fillText('松　花　江', X(30), Y(147))
  for (let i = 0; i < 52; i++)
    ctx.fillRect(X(((i * 37) % 156) - 78), Y(130 + ((i * 19) % 41)), 10 + (i % 13), 0.7)
  if (frozen(g)) {
    ctx.strokeStyle = '#c7e8fa'
    ctx.lineWidth = 1.4
    ctx.beginPath()
    ctx.ellipse(X(-14), Y(140), 20 * sx, 10 * k, 0, 0, 2 * Math.PI)
    ctx.stroke()
    for (const [i, p] of gates.entries()) {
      const active = g.block.race?.next === i
      if (i === 6 && !active) continue
      ctx.fillStyle = active ? '#ffe543' : '#fc8b72'
      ctx.beginPath()
      ctx.arc(X(p.x), Y(p.z), active ? 7 : 2.7, 0, Math.PI * 2)
      ctx.fill()
    }
  } else {
    ctx.fillStyle = '#ffedbf'
    ctx.fillText('⚓ 松北码头', X(56), Y(136))
    if (g.block.boat) {
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 16px sans-serif'
      ctx.fillText('船', X(g.x), Y(g.z) - 12)
    }
  }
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
        : !business(g, b).open
          ? '#543e44'
          : g.visited.includes(b.key)
            ? '#8de0bd'
            : '#f1dec0'
    ctx.fillRect(u - 2.4, v - 2.4, 4.8, 4.8)
  }
  if (role >= 0) {
    for (const n of g.people) {
      if (n.hidden) continue
      ctx.fillStyle = n.hurtUntil > g.minutes ? '#ff8063' : '#8de8bf'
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
  const pursuit = chasing(g)
  const selectedPlace = g.block.race
    ? null
    : pursuit
      ? null
      : goal?.dispatch || goal?.field || (onSite(g) && !goal)
        ? scene(g)
        : goal?.life != null
          ? pins[goal.life]
          : (goal ?? destination())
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
    label(
      a,
      b + 6,
      pins[i].name,
      pins[i] === selectedPlace || buildings[selectedPlace?.key]?.id === i,
    )
  if (selectedPlace?.key != null) {
    ctx.strokeStyle = '#ffab3a'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(X(selectedPlace.x), Y(selectedPlace.z), 8, 0, 2 * Math.PI)
    ctx.stroke()
  }
  if (pursuit && g.drive) {
    const suspect = g.duty.fugitive
    ctx.save()
    ctx.translate(X(g.x), Y(g.z))
    ctx.beginPath()
    ctx.arc(0, 0, k * stopRange, 0, Math.PI * 2)
    ctx.fillStyle = '#71bfff20'
    ctx.fill()
    ctx.setLineDash([4, 3])
    ctx.strokeStyle = range(g, suspect) <= stopRange ? '#61f6bc' : '#acdfff'
    ctx.stroke()
    ctx.setLineDash([])
    ctx.rotate(-Math.atan2(suspect.x - g.x, suspect.z - g.z))
    ctx.fillStyle = '#fff'
    ctx.beginPath()
    ctx.moveTo(-4, 10)
    ctx.lineTo(4, 10)
    ctx.lineTo(0, 16)
    ctx.fill()
    ctx.restore()
  }
  ctx.fillStyle = '#59cbfc'
  ctx.fillRect(X(g.car.x) - 6, Y(g.car.z) - 6, 12, 12)
  ctx.fillStyle = '#fff'
  ctx.strokeStyle =
    pursuit && g.drive ? (g.duty.signal && t % 0.6 > 0.3 ? '#ff5757' : '#278dff') : '#ff802e'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.arc(X(g.x), Y(g.z), 6, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  if (active(g)) {
    const p = scene(g)
    ctx.strokeStyle = '#ffe8ae'
    ctx.lineWidth = 2
    ctx.beginPath()
    if (!pursuit) ctx.arc(X(p.x), Y(p.z), 9, 0, Math.PI * 2)
    ctx.stroke()
    if (!pursuit && g.duty.phase !== 'call') {
      for (const point of points(g)) {
        ctx.fillStyle = g.duty.seen.includes(point.slot) ? '#91e6dc' : '#ffb84b'
        ctx.fillRect(X(point.x) - 2.2, Y(point.z) - 2.2, 4.4, 4.4)
      }
    }
    const car = g.duty.fugitive
    if (car) {
      ctx.save()
      ctx.translate(X(car.x), Y(car.z))
      ctx.rotate(-car.angle)
      ctx.fillStyle = '#fe602e'
      ctx.fillRect(-4, -7, 8, 14)
      ctx.strokeStyle = '#ff744d'
      ctx.beginPath()
      ctx.arc(0, 0, 11 + Math.sin(t * 5) * 2, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()
    }
  }
  if (!pursuit && role >= 0 && available(g)) {
    for (const t of tracks) {
      const p = pins[venueFor(g, t.id)]
      if (!p || (ending(g, t.id) != null && t.id !== focus())) continue
      ctx.save()
      ctx.translate(X(p.x) - 8, Y(p.z))
      ctx.fillStyle = page(g, t.id) ? '#ffbf57' : '#f05a39'
      ctx.strokeStyle = '#fbd692'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.roundRect(-4, -5, 8, 10, 3)
      ctx.fill()
      ctx.stroke()
      ctx.fillRect(-1, 5, 2, 4)
      ctx.restore()
    }
  }
  if (g.patrol) {
    ctx.fillStyle = t % 1 > 0.5 ? '#67baff' : '#ff4642'
    ctx.strokeStyle = ctx.fillStyle
    ctx.beginPath()
    ctx.arc(X(g.patrol.x), Y(g.patrol.z), 10 + 3 * Math.sin(t * 4), 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillRect(X(g.patrol.x) - 5, Y(g.patrol.z) - 5, 10, 10)
  }
}
function draw() {
  ctx.clearRect(0, 0, innerWidth, innerHeight)
  if (flat && g.inside && role >= 0) floor(ctx, g)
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
  if (!g.inside && !reduce.matches) skyEffects()
  const badge = $('#almanac')
  const call = g.block.invite
  badge.textContent =
    dayTitle(g) + (call ? ' · ' + identity(call) + (call.accepted ? '有约' : '来电') : ' · 日历')
  badge.classList.toggle('call', !!call && !call.accepted)
  const duty = $('#duty')
  duty.hidden = role !== 0
  const running = chasing(g) && !g.heat
  $('#tail').hidden = !running || !g.drive
  if (role === 0) {
    const d = g.duty
    const title = d.closed
      ? '已结 · 切换案件'
      : d.phase === 'call'
        ? '警情 · ' + file(g).title
        : d.phase === 'lost'
          ? '跟丢 · 回查线索'
          : d.phase === 'act'
            ? '案发 · 注意现场'
            : running
              ? '追缉 · ' + file(g).car
              : '勘查 · ' + file(g).title
    if (duty.textContent !== title) duty.textContent = title
    duty.classList.toggle('urgent', running || d.phase === 'act')
    $('#tail').textContent = d.follow ? '取消跟车' : '跟车'
  }
  const radioButton = $('#radio')
  const age = g.time - g.hit
  const hurt = age >= 0 && age < 0.55
  if (hurt && !reduce.matches) {
    const red = ctx.createRadialGradient(
      innerWidth / 2,
      innerHeight / 2,
      innerWidth * 0.12,
      innerWidth / 2,
      innerHeight / 2,
      Math.hypot(innerWidth, innerHeight) * 0.55,
    )
    red.addColorStop(0, 'transparent')
    red.addColorStop(1, 'rgba(255,63,16,' + (0.65 - age) + ')')
    ctx.fillStyle = red
    ctx.fillRect(0, 0, innerWidth, innerHeight)
  }
  radioButton.classList.toggle('alert', !!g.heat)
  $('#vitals').textContent =
    clock(g) + ' · ' + period(g) + '　健康 ' + g.hp + '　车况 ' + g.condition
  $('#vitals').classList.toggle('low', g.hp < 70 || g.condition < 70)
  const dispatch = g.patrol
    ? (g.patrol.arrival > g.time
        ? '出警中 · ' + Math.ceil(g.patrol.arrival - g.time) + ' 秒'
        : g.patrol.lost > 0
          ? '搜寻剩 ' + Math.ceil(searchTime(g) - g.patrol.lost) + ' 秒'
          : '追捕 · ' + Math.round(dist(g.patrol, g)) + ' 米') + '　处理 ↗'
    : (g.meeting ? '街头 !　' : '') + '电台 · ' + story(g).title + ' ↗'
  if ($('#dispatch').textContent !== dispatch) $('#dispatch').textContent = dispatch
  const nightId = focus()
  const nightButton = $('#night')
  nightButton.hidden = !available(g)
  nightButton.classList.toggle('current', !!nightId)
  const inField = onSite(g) && !running && !goal && !nightId
  fieldLabels = []
  const p = g.block.race
    ? gates[g.block.race.next]
    : running
      ? { ...g.duty.fugitive, name: file(g).car }
      : inField
        ? scene(g)
        : destination()
  if (!flat && !g.inside) {
    if (g.patrol) {
      const [x, y, d] = world.project(g.patrol, 2.7)
      if (d > 0 && d < 1 && y > 105 && y < innerHeight - 90)
        label(x, y, g.patrol.lost ? '搜寻中' : g.patrol.cruiser ? '警车' : '巡警')
    }
    if (
      role === 0 &&
      !g.duty.closed &&
      g.duty.phase !== 'call' &&
      !running &&
      dist(g, scene(g)) < 20
    ) {
      for (const pt of points(g)) {
        const [u, v, d] = world.project(pt, pt.slot < 3 ? 0.7 : 2.42)
        const w = pt.slot < 3 ? 16 : 44
        const [ax, ay] = world.project(g, g.drive ? 1.6 : 1.9)
        const y = Math.abs(u - ax) < 45 && Math.abs(v - ay) < 54 ? ay - 48 : v
        if (
          d > 0 &&
          d < 1 &&
          u > w &&
          u < innerWidth - w &&
          y > 98 &&
          y < innerHeight - 95 &&
          !(u < 250 && y < 200)
        ) {
          fieldLabels.push({ x: u, y, pt, w })
          label(u, y, pt.slot < 3 ? String(pt.slot + 1) : pt.name, !g.duty.seen.includes(pt.slot))
        }
      }
    }
    const active = running ? p : goal || p
    for (const pin of active && !pins.includes(active) ? [active, ...pins] : pins) {
      if (inField || (running && pin !== active)) continue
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
  if (!flat && !inside && !g.heat && !goal) {
    for (const m of appointments(Math.floor(g.minutes / 60))) {
      const a = g.people.find((n) => n.id === m.a),
        b = g.people.find((n) => n.id === m.b)
      if (
        !a ||
        !b ||
        a.hidden ||
        b.hidden ||
        dist(a, b) > 5 ||
        dist(g, a) > 14 ||
        dist(a, pins[m.place]) > 5 ||
        !gathering(g, a.id)
      )
        continue
      const j = Math.floor(g.time / 4) % 2
      const [x, y, d] = world.project(j ? b : a, 2.98)
      if (d > 0 && d < 1 && y > 163 && y < innerHeight - 75)
        label(clamp(x, 114, innerWidth - 114), y, exchange(g, m)[j].slice(0, 16))
    }
  }
  if (g.meeting && !g.heat) {
    const npc = witness(g)
    const { X, Y } = atlas()
    const [x, y, d] = flat ? [X(npc.x), Y(npc.z), 0.5] : world.project(npc, 2.7)
    if (d > 0 && d < 1 && y > 80 && (!flat ? dist(g, npc) < 26 : true)) {
      ctx.fillStyle = '#fcce6a'
      ctx.beginPath()
      ctx.arc(x, y, flat ? 7 : 10, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#341e09'
      ctx.font = 'bold 13px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('!', x, y + 4)
    }
  }
  const status =
    roles[role] + '　¥' + g.cash + '　人缘 ' + g.rep + (g.heat ? '　' + '★'.repeat(g.heat) : '')
  if ($('b').textContent !== status) $('b').textContent = status
  const talk = $('#talk'),
    door = $('#enter')
  talk.hidden = !n || (g.heat > 0 && !(n.hurtUntil > g.minutes))
  if (n) {
    talk.textContent =
      (n.hurtUntil > g.minutes ? '施救 · ' : witness(g) === n ? '求助 · ' : '交谈 · ') + identity(n)
    if (!flat && !talk.hidden) {
      const [x, y, depth] = world.project(n, 2.29)
      if (
        depth > 0 &&
        depth < 1 &&
        x > 32 &&
        x < innerWidth - 32 &&
        y > 135 &&
        y < innerHeight - 111
      )
        label(x, y, identity(n))
    }
  }
  if (inside) {
    const room = roomOf[inside.key]
    const near = (!homeRoom(g) || inside.guest != null) && within(inside, room.host),
      item = within(inside, room.focus)
    door.hidden = !item
    door.textContent = place.task
    const host = inside.guest != null ? identity({ id: inside.guest }) : place.host
    const kin = occupants(g).find((o) => within(inside, o, 1.46))
    const hint = kin
      ? '说话 · ' + kin.name
      : near
        ? '交谈 · ' + host
        : item
          ? place.task
          : homeRoom(g)
            ? '我的家 · G 生活簿'
            : '沿地毯走近' + host
    $('article').textContent = place.name + '　' + hint
    $('#act').textContent = kin
      ? '说话'
      : homeRoom(g) && inside.guest == null
        ? '家里'
        : near
          ? '交谈'
          : item
            ? '查看'
            : '互动'
    $('#car').textContent = '出门'
    return
  }
  door.hidden = !!g.heat || !place || path.length > 0
  if (place) door.textContent = (business(g, place).open ? '进屋 · ' : '打烊 · ') + place.name
  const task = inField
    ? '现场 · ' + file(g).title
    : goal && goal !== p
      ? '街区寻路'
      : g.bulletin.taken
        ? '电台 ' + (g.bulletin.step + 1) + '/3'
        : parcel()
          ? '捎带' + trade({ id: g.delivery })[2]
          : g.job !== null
            ? sideJobs[g.job][2]
            : current(g)?.[1] || '自由活动'
  const dst = goal || p
  const line =
    '<strong>' +
    (nightId && (!goal || goal.nightId)
      ? '夜话 · ' + (nightId === 'show' ? '返场' : byKey[nightId].name)
      : task) +
    '</strong>　' +
    (dst
      ? dst.name +
        ' · ' +
        Math.round(dist(dst, g)) +
        ' 米 · ' +
        (path.length ? '行进中' : '带路 ↗')
      : '街坊委托全部完成')
  if ($('article').innerHTML !== line) $('article').innerHTML = line
  const near = nearest(g)
  $('#act').classList.toggle('near', near >= 0)
  $('#act').textContent = g.heat
    ? n?.hurtUntil > g.minutes
      ? '施救'
      : '处理追捕'
    : near === -1
      ? '互动'
      : pins[near].name
  $('#car').textContent = g.drive ? '下车' : role === 0 && !g.block.car ? '上警车' : '上车'
  if (running) {
    const d = g.duty
    const gap = Math.ceil(range(g, d.fugitive))
    const progress =
      d.gap > 0
        ? '失联 ' + Math.ceil(3.6 - d.gap) + ' 秒'
        : !g.drive
          ? '上警车'
          : !d.signal
            ? '请鸣笛'
            : gap > stopRange
              ? '靠近至 13 米'
              : '逼停 ' + Math.floor((d.lock / stopDuration) * 100) + '%'
    $('article').textContent =
      '追缉 ' + gap + ' 米 · ' + progress + ' · ' + Math.ceil(38 - d.elapsed) + ' 秒'
    if (g.drive) $('#act').textContent = d.signal ? '关警笛' : '鸣笛'
    talk.hidden = door.hidden = true
  } else if (active(g) && g.duty.phase === 'act') $('article').textContent = file(g).act
  else if (parkedAtScene()) $('article').textContent = '现场 · ' + file(g).title + '　下车勘查 ↗'
  else if (inField)
    $('article').textContent =
      '现场 · ' +
      file(g).title +
      '　物证 ' +
      g.duty.seen.filter((i) => i < 3).length +
      '/3　追问 ' +
      g.duty.asked.length +
      '/2'

  if (nightId && closeTo(g, nightId) && !goal) {
    $('article').textContent =
      '夜话 · ' + (nightId === 'show' ? '文化宫返场' : byKey[nightId].name) + '　继续 ↗'
  }
  if (g.block.race) {
    const r = g.block.race
    $('article').textContent =
      '滑冰 · 第 ' + (r.next + 1) + '/7 旗　' + r.time.toFixed(1) + ' 秒 · 带路 ↗'
  }
  if (g.block.boat) {
    $('#act').textContent = '钓鱼'
    $('#car').textContent = '靠岸'
    $('article').textContent = '松花江 · 驾船中'
  }
  if (g.contact && !path.length && g.time - lastImpact > 2) {
    lastImpact = g.time
    message(g.drive ? '刹车 · ' + g.contact : '前面有' + g.contact + '，绕一下')
  }
}
let lastImpact = -10
let last = 0
function frame(now) {
  requestAnimationFrame(frame)
  setAudible(role === 0 && !document.hidden && !dlg.open && !!g.duty?.signal)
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
    if (x || z) {
      turnTo = null
      if (chasing(g)) g.duty.follow = false
    }
    if (!flat && turnTo !== null) {
      if (arrivalZoom) zoom += (1.23 - zoom) * (reduce.matches ? 1 : 1 - Math.exp(-6 * dt))
      const diff = turnTo - yaw
      yaw +=
        Math.atan2(Math.sin(diff), Math.cos(diff)) * (reduce.matches ? 1 : 1 - Math.exp(-6 * dt))
    }
    const c = flat ? 1 : Math.cos(yaw),
      s = flat ? 0 : Math.sin(yaw)
    if (g.inside) moveRoom(g, x, z, dt)
    while (!g.inside && dt > 1e-8) {
      const step = Math.min(0.025, dt)
      if (x || z) {
        path = []
        goal = null
      }
      const gate = g.block.race?.next
      const phase = g.duty?.phase
      const msg =
        chasing(g) && g.drive && g.duty.follow
          ? tailSuspect(g, step)
          : goal
            ? follow(g, path, goal, step)
            : update(g, c * x + s * z, c * z - s * x, step)
      if (g.duty && phase !== g.duty.phase) {
        const d = g.duty
        if (d.phase === 'act') {
          if (goal?.dispatch && g.drive) {
            path = []
            goal = null
          }
          if (!flat && !orbit) turnTo = Math.atan2(g.x - scene(g).x, g.z - scene(g).z)
          message(file(g).act)
        }
        if (d.phase === 'chase') {
          g.duty.nextRoute = 0
          if (!flat && !orbit && g.drive) high = true
          $('#camera').textContent = high ? '街景' : '俯视'
          message(g.drive ? '点跟车或手动追踪，13 米内鸣笛' : '上警车追踪，跟丢后可问证人')
        }
        if (d.phase === 'lost') {
          high = false
          $('#camera').textContent = '俯视'
          message('目标消失 · 点案卷回现场询问证人')
        }
        if (d.phase === 'scene' && phase === 'chase') {
          stop()
          high = false
          $('#camera').textContent = '俯视'
          persist()
          popup('涉案车已停 · ' + file(g).car, file(g).driver + '\n\n司机笔录已归档。', [
            ['返回现场勘查', () => navigate({ ...scene(g), field: true })],
            ['查看案卷', openDesk],
          ])
          break
        }
        if (d.phase === 'scene' && phase === 'act')
          message((g.drive ? '下车后' : '') + '点「勘查」查看现场')
        persist()
      }
      if (msg) {
        lastImpact = g.time + 1
        persist()
        message(msg)
        path = []
      }
      if (
        goal?.activity &&
        dist(g, goal) < (g.drive ? 4.6 : goal.activity === 'visit' ? 2.2 : 4.1)
      ) {
        const picked = goal
        stop()
        message('')
        yaw = picked.z === 89 ? Math.PI : 0
        if (picked.activity === 'join') {
          const m = gathering(g, picked.personId)
          if (m && picked.slotHour === Math.floor(g.minutes / 60)) lifeBook().social().pairTalk(m)
          else message('街坊们已经散了，去小报看看下次聚会。')
        } else if (picked.activity === 'date') {
          if (g.block.family?.id === picked.withId) lifeBook().social().arrive(picked.outing)
        } else year().arrive(picked)
        persist()
        break
      }
      if (goal?.gate && gate !== g.block.race?.next) {
        stop()
        if (g.block.race) {
          const next = gates[g.block.race.next]
          turnTo = Math.atan2(g.x - next.x, g.z - next.z)
          arrivalZoom = false
          message('')
        }
        persist()
        break
      }
      if (goal?.life != null && at(g, goal.life) && dist(g, goal) < (g.drive ? 3.65 : 2.27)) {
        const { life, enterHome } = goal
        stop()
        message('')
        yaw = pins[life].z === 89 ? Math.PI : 0
        if (life === 21) yaw = Math.PI
        if (enterHome && doorway(g)?.id === life) enterDoor()
        else lifeBook().visit(life)
        persist()
        break
      }
      if (goal?.river && dist(g, goal) < 2) {
        stop()
        g.block.arrival = g.time
        yaw = Math.PI
        high = false
        zoom = 1
        $('#camera').textContent = '俯视'
        message('松花江 · 列车正沿江桥驶来')
        break
      }
      if (goal?.nightId && closeTo(g, goal.nightId)) {
        const id = goal.nightId
        stop()
        message('')
        playerAlbum().visit(id)
        persist()
        break
      }
      if (goal?.person && g.meeting?.person !== goal.id) {
        stop()
        message('街坊已经离开了。')
      }
      if (goal?.person && dist(goal, g) < (g.drive ? 4.5 : 2.95)) path = []
      if (goal?.field && dist(g, goal) < (g.drive ? 6.45 : 3.25)) {
        if (!flat && !orbit) turnTo = Math.atan2(g.x - goal.x, g.z - goal.z)
        path = []
        goal = null
        message(g.drive ? '下车后点「勘查」查看现场' : '点「勘查」查看现场')
      }
      if (goal?.slot != null && !g.drive && range(g, goal) < 2.24) {
        const slot = goal.slot
        stop()
        caseUI().visit(slot)
        persist()
        break
      }
      if (goal && !path.length) {
        if (!msg && dist(goal, g) < 4.9) {
          message(
            '已到达' +
              goal.name +
              (goal.name === carName() ? '，按上车' : g.drive ? '，可互动或下车' : '，可以互动了'),
          )
          if (!flat && !orbit && !high && !goal.person && goal.name !== carName()) {
            const north =
              goal.key != null ? buildings[goal.key].face === -1 : goal.z === 9 || goal.z === -31
            const facadeX = goal.frontX ?? goal.x
            arrivalZoom = innerWidth < innerHeight && zoom === 1
            turnTo = (north ? Math.PI : 0) + Math.atan2((north ? 1 : -1) * (facadeX - g.x), 3.7)
          }
        } else if (!msg) message('前面没有通路，换个方向再试。')
        goal = null
      }
      dt -= step
    }
    if (!dlg.open) {
      const call = invite(g)
      if (call) {
        message(identity(call) + '来电 · 点右侧节气簿接听')
        persist()
      }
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

// Weather is layered below the fixed HUD so rain never interferes with taps.
function skyEffects() {
  const w = innerWidth,
    h = innerHeight,
    t = g.time,
    sky = weather(g)
  ctx.save()
  if (flat && sky === '雪') {
    ctx.fillStyle = '#fff9'
    for (let i = 0; i < 60; i++)
      ctx.fillRect((734.17 * i + t * 13) % w, (234 * i + t * (30 + (i % 6))) % h, 2, 2)
  }
  if (sky.includes('雨')) {
    ctx.strokeStyle = flat ? '#d4f1ff47' : '#d4f1ff80'
    ctx.beginPath()
    for (let i = 0; i < (flat ? 48 : sky === '雷雨' ? 300 : 130); i++) {
      const x = (i * 734.17 - ((t * 110) % w) + w) % w,
        y = (i * 563.44 + t * (610 + (i % 6) * 42)) % h
      ctx.moveTo(x, y)
      ctx.lineTo(x - 2, y + 15)
    }
    ctx.stroke()
  }
  const f = g.block.fireworks
  const launch = f && t - f.at >= 0 && t - f.at < 8
  if (launch || (!flat && festival(g) && g.minutes % 1440 > 1080)) {
    const time = launch ? t - f.at : t
    for (let j = 0; j < 3; j++) {
      const p = (time + 1.3 * j) % 4
      if (p > 1.55) continue
      const x = w * (0.25 + 0.23 * j),
        y = h * (0.27 + 0.11 * (j % 2))
      for (let i = 0; i < 56; i++) {
        const a = (6.283 * i) / 56,
          r = (50 + (i % 3) * 21) * (1 - Math.exp(-p * 3))
        ctx.fillStyle = ['#ffe099', '#fb6051', '#8be2fe'][(j + (launch ? f.palette : 0)) % 3]
        ctx.globalAlpha = Math.max(0, 1 - p / 1.56)
        ctx.fillRect(x + r * Math.cos(a), y + r * Math.sin(a) + 38 * p * p, 3, 3)
      }
    }
  }
  ctx.restore()
}
