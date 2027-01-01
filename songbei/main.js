import { prepareOutfit } from './wardrobe.js'
import { actorTextures } from './actorTextures.js'
import { opening } from './opening.js'
import { witnessNames } from './cast.js'
import { pursuit, caseTitle } from './crossfire.js'
import { streetFile } from './fieldCases.js'
import { onFoot } from './stationHud.js'
import { evidenceCards, deskView, followView, platformFrame, releasePlatform } from './platformView.js'
import { caseArt } from './caseArt.js'
import { threadBoard, threadTarget, threadNear } from './thread.js'
import { roomAxes, frameSpeaker } from './shopLens.js'
import { liveFixtures } from './shopRoutine.js'
import { lineText, shopOffer, nextLine, nearestFixture, shopAt } from './premises.js'
import { shopGreeting, roomVoice, dailyVoice } from './everyday.js'
import { recordStreet, tapeMeter, stopCapture } from './cassette.js'
import { roomSound, playFieldTape } from './motor.js'
import takes from './voices.json' with { type: 'json' }
import { hearStreet, speak, silence, initSpeech, performanceAt } from './speech.js'
import { echoBoard, echoActive, echoNear, echoTarget } from './echo.js'
import { testimonyFrame, witness as closeUp } from './testimony.js'
import { echoStage } from './echoStage.js'
import { beginBoarding } from './boarding.js'
import { seriesBoard, seriesTarget, seriesTick, seriesActive, seriesNearby, seriesHint } from './series.js'
import { chaseYaw } from './followCamera.js'
import { getMotion } from './motion.js'
import { noirBoard, noirHint, noirTick, noirNearby, noirTarget, noirActive } from './noir.js'
import { curbActions, curbCaption } from './curb.js'
import { vaultHint } from './vault.js'
import { nearestRide, rideName } from './fleet.js'
import { fieldControls } from './fieldControls.js'
import { initArms } from './standoff.js'
import { streetTarget, streetNearby, streetBoard, streetTick } from './streetStories.js'
import { localized } from '../languages/display.js'
import { atlas, drawMap, radar, mapTap, bindAtlas, hitRadar } from './atlas.js'
import { dashboard, storefront } from './dashboard.js'
import { startRoam, initGear, checkpoint, raceTick, circuits } from './garage.js'
import { dropLoot } from './heist.js'
import { motor, ignite, doorSounds } from './motor.js'
import { residents, history, gathering, appointments, exchange } from './residents.js'
import { almanac } from './almanac.js'
import { invite, moor, frozen, dayTitle, weather, season, festival } from './seasons.js'
import { neighbourhood } from './neighbourhood.js'
import { at, homeRoom, vehicle, gates, switchCar } from './living.js'
import { camera } from './camera.js'
import { album } from './album.js'
import { tracks, byKey, done, venueFor, page, available, closeTo, ending } from './night.js'
import { startSiren, setAudible, endCue } from './siren.js'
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
import { roomOf, enter, leave, inspect, walkToCounter, approachCounter, within } from './rooms.js'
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
let world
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
if (world) {
  document.body.classList.add('developing')
  actorTextures(() => {
    document.body.classList.remove('developing')
    dirty = true
  })
}
try {
  save = JSON.parse(localStorage.getItem(store)) || {}
} catch {}
function persist() {
  if (role < 0) return
  save[g.free ? 'roam' : role] = g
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
  dirty = true
}
window.onresize = resize
resize()
const message = (s) => {
  clearTimeout(notice)
  $('output').textContent = s
  notice = setTimeout(() => ($('output').textContent = ''), 3600)
}
initSpeech()
const field = fieldControls(
  () => g,
  message,
  persist,
  () => {
    goal = null
    path = []
    turnTo = null
    dirty = true
  },
)
let investigation
function startInvestigation(ledger, station) {
  if (g.drive) $('#car').click()
  if (g.drive) return
  field.reset()
  high = false
  zoom = 1
  orbit = null
  if (
    station.phase === 'trail' &&
    station.resume &&
    Math.hypot(station.resume.x - g.x, station.resume.z - g.z) > 2
  )
    station.phase = 'brief'
  delete station.resume
  station.inStreet = true
  investigation = onFoot(g, station, {
    stop,
    persist,
    orient: (a) => {
      yaw = a
      turnTo = null
    },
    leave: (open) => {
      stop()
      investigation.dispose()
      investigation = null
      g.thread.atStation = false
      delete station.inStreet
      if (station.phase === 'done') delete g.thread.retake
      else if (g.x > 45 && g.x < 86 && g.z > -12 && g.z < 0) station.resume = { x: g.x, z: g.z }
      dirty = true
      if (open) ledger()
      persist()
    },
  })
  dirty = true
}
function intercept() {
  if (
    investigation ||
    g.heat ||
    flat ||
    !world ||
    g.inside ||
    g.arms?.drawn ||
    g.circuit ||
    g.block.race ||
    g.block.boat ||
    g.streetJobs?.active ||
    ['act', 'chase'].includes(g.duty?.phase)
  )
    return message('先结束竞速或警情再接活。')
  if (noirActive(g) || seriesActive(g) || echoActive(g)) return message('请先搁置正在调查的案件。')
  if (!g.drive && (dist(g, g.car) > 2.86 || !changeSeat(g))) {
    navigate({ ...g.car, name: carName(), frontX: g.car.x, raid: 'car' })
    return
  }
  if (g.condition <= 0) return message('先修好车，再去饺子馆。')
  if (dist(g, pins[8]) > 6.2) return navigate({ ...pins[8], raid: 'diner' })
  stop()
  high = hood = false
  orbit = null
  zoom = 1
  field.reset()
  investigation = pursuit(g, (action) => {
    investigation = null
    stop()
    dirty = true
    yaw = g.angle + Math.PI
    persist()
    if (action === 'again') intercept()
    if (action === true) thread()
  })
  dirty = true
}
function thread(evidence) {
  if (investigation) return
  threadBoard(g, {
    stop,
    popup,
    navigate,
    message,
    evidence,
    raid: !flat && world ? intercept : null,
    onStreet: !flat && world ? startInvestigation : null,
    exhibits: (s) => evidenceCards(dlg, s),
    shelve: (leave) => {
      const b = document.createElement('button')
      b.className = 'replay shelve'
      b.textContent = '搁置调查 · 保留进度'
      b.onclick = () => {
        dlg.close()
        leave()
        persist()
      }
      dlg.querySelector('#close').before(b)
    },
    desk: (s) => deskView(dlg, s, persist),
    trail: (s, done) => followView(dlg, s, persist, done, !!world, g.role, g.gear?.wear?.coat),
    illustrate: (done) => caseArt(dlg, done),
    open: [nightShift, film, echo],
    interview: (id, mood, line) => {
      dlg.className = 'wire serial'
      closeUp(dlg, id, mood, line, !!world)
    },
  })
}
function runFile(key, near, loc, board, extra = {}) {
  if (investigation) return
  const active =
    !!world && !flat && !g.inside && !g.heat && !g.circuit && !g.block.boat && !g.block.race && !g.arms?.drawn
  let file
  const show = (title, body, options) => {
    if (g[key]?.end != null)
      options.push([
        '拼合案卷',
        () => {
          file?.close()
          thread(key)
        },
      ])
    if (file && !g.heat && g[key]?.end != null)
      options.push([
        caseTitle,
        () => {
          file.close()
          intercept()
        },
      ])
    if (file) file.show(title, body, options)
    else popup(title, body, options)
  }
  const run = () =>
    board(g, {
      stop,
      message,
      popup: show,
      dlg: file ? null : dlg,
      onArrival: file
        ? () => {
            file.close()
            ;({ echo, series: film, noir: nightShift })[key]()
          }
        : null,
      navigate: (p) => (file ? file.travel(() => navigate(p)) : navigate(p)),
      stage: (scene, s) => (file ? file.stage(scene, s) : echoStage(dlg, scene, s, !!world)),
      ...extra,
    })
  if (!active) return run()
  stop()
  high = hood = false
  field.reset()
  orbit = null
  zoom = 1
  investigation = file = streetFile(g, key, near ? loc : null, {
    stop,
    persist,
    notify: message,
    orient: (a) => {
      yaw = a
      turnTo = null
    },
    leave: () => {
      investigation = null
      dirty = true
    },
  })
  file.begin(run)
  dirty = true
}
function echo() {
  runFile('echo', echoNear(g), echoTarget(g), echoBoard)
}
function film() {
  if (echoActive(g)) return message('请先搁置来电调查。')
  const loaded = () => {
    turnTo = null
    yaw = g.angle + Math.PI
    zoom = 1
    released = 1
    dirty = true
  }
  runFile('series', seriesNearby(g), seriesTarget(g), seriesBoard, { loaded })
}
function nightShift() {
  if (echoActive(g)) return message('请先搁置来电调查。')
  if (seriesActive(g) && g.noir?.end == null) return message('先搁置底片调查。')
  if (g.inside) return message('请先出门。')
  runFile('noir', noirNearby(g), noirTarget(g), noirBoard)
}
function streetJobs() {
  if (threadTarget(g)) return thread()
  if (echoActive(g)) return echo()
  if (seriesActive(g)) return film()
  if (noirActive(g)) return nightShift()
  if (g.inside || g.heat || g.block.boat || g.circuit || chasing(g)) return
  streetBoard(g, {
    play: playFieldTape,
    popup: (...args) => {
      popup(...args)
      dlg.classList.add('pager')
    },
    message,
    navigate,
    stop,
  })
}
const stall = $('#stall')
let inspecting, turnRoom
function switchMap() {
  flat = !flat || !world
  document.body.classList.toggle('flat', flat)
  $('#street').hidden = flat
  refreshRoom()
  dirty = true
}
if (!world) switchMap()
$('#view').onclick = switchMap
let preview = 3,
  hood = false,
  released = 1,
  yaw = -0.56,
  high = false,
  orbit = null,
  zoom = 1,
  turnTo = null,
  arrivalZoom = false
function toggleCamera() {
  if (g.inside && world && !flat) {
    g.inside.overhead = !g.inside.overhead
    if (!g.inside.overhead && inspecting)
      turnRoom = Math.atan2(g.inside.x - inspecting.x, g.inside.z - inspecting.z)
    dirty = true
    return
  }
  if (flat || !world || g.inside) return
  if (g.drive && !high && !hood) {
    hood = true
    turnTo = null
    yaw = g.angle + Math.PI
  } else {
    hood = false
    high = !high
  }
  $('#camera').textContent = high ? '街景' : hood ? '俯视' : g.drive ? '车头' : '俯视'
  dirty = true
}
$('#camera').onclick = toggleCamera
const excerpts = ['shift', 'call', 'video', 'slip', 'film']
const showcase = { mode: 0, index: 0, yaw: 0, zoom: 1 }
function exhibit(mode, index = 0) {
  const names =
    mode === 1 ? [...roles, ...witnessNames] : ['枣红旅行车', '白桦双门跑车', '林场皮卡', '面包车', '轿车']
  index = (index + names.length) % names.length
  if (showcase.clip) {
    silence()
    showcase.clip = null
    showcase.expression = null
    $('#excerpt').hidden = true
  }
  if (mode !== showcase.mode) showcase.full = false
  $('#reading').hidden = mode !== 1 || index < 3 || showcase.full
  if (!showcase.full) showcase.stride = 0
  $('#stride').hidden = mode !== 1 || !showcase.full
  $('#stride').textContent = ['步行', '奔跑', '站立'][showcase.stride]
  Object.assign(showcase, { mode, index, yaw: mode === 1 ? -0.54 : -0.25, zoom: 1 })
  $('#framing').hidden = mode !== 1
  $('#framing').textContent = showcase.full ? '近景' : '全身'
  preview = mode === 1 ? index : 3
  $('body').classList.toggle('exhibit', !!mode)
  for (const id of ['#previous', '#showname', '#next', '#backstage']) $(id).hidden = !mode
  for (const id of ['#faces', '#motors']) $(id).hidden = !!mode
  $('#showname').textContent = names[index]
  dirty = true
}
$('#reading').onclick = () => {
  const id = excerpts[showcase.index - 3]
  const panel = $('#excerpt')
  panel.hidden = false
  panel.querySelector('span').textContent = takes[id][1]
  $('#reading').hidden = true
  showcase.clip = speak(panel, id)
  dirty = true
}
$('#stride').onclick = () => {
  showcase.stride = (showcase.stride + 1) % 3
  $('#stride').textContent = ['步行', '奔跑', '站立'][showcase.stride]
  dirty = true
}
$('#framing').onclick = () => {
  showcase.full = !showcase.full
  exhibit(1, showcase.index)
}
$('#faces').onclick = () => exhibit(1, 3)
$('#motors').onclick = () => exhibit(2)
$('#previous').onclick = () => exhibit(showcase.mode, showcase.index - 1)
$('#next').onclick = () => exhibit(showcase.mode, showcase.index + 1)
$('#backstage').onclick = () => exhibit(0)
const freeAim = () => role >= 0 && !g.inside && !g.drive && g.arms?.drawn && g.arms.free
// Immediate drag orbits. Holding still briefly engages a momentary shoulder sight.
let quickDraw = null,
  restoreLock = false
document.addEventListener('contextmenu', (e) => {
  if (
    (role >= 0 || showcase.mode) &&
    !dlg.open &&
    (e.target === canvas || e.target === $('#street') || e.target.closest('main, #showcase'))
  )
    e.preventDefault()
})
function secondary(e) {
  if (g.drive || g.inside || flat || role < 0 || investigation || dlg.open || g.spar || g.block.boat) return
  if (!g.arms?.drawn) {
    field.operate('draw')
    if (!g.arms?.drawn) return
    quickDraw = g.arms
    restoreLock = !g.arms.free
    if (restoreLock) field.operate('aim', true)
  } else if (g.arms === quickDraw && g.arms.free) {
    if (restoreLock) field.operate('aim', true)
    field.operate('draw')
    quickDraw = null
  } else {
    quickDraw = null
    field.operate('aim', true)
  }
  if (freeAim()) field.pointAt(e.clientX, e.clientY, world)
  dirty = true
}
function engageSight(o) {
  if (
    orbit !== o ||
    o.dragged ||
    o.focus ||
    g.drive ||
    g.inside ||
    flat ||
    role < 0 ||
    investigation ||
    dlg.open ||
    g.spar ||
    g.block.boat
  )
    return
  if (field.holdAim()) {
    o.focus = true
    field.pointAt(o.x, o.y, world)
    dirty = true
  }
}
let draggedRoom = false
canvas.onpointerdown = (e) => {
  if (field.wheel.active()) return
  draggedRoom = false
  if (g.inside && !flat && role >= 0) {
    if (g.inside.overhead || orbit) return
    canvas.setPointerCapture(e.pointerId)
    orbit = {
      room: g.inside,
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      yaw: g.inside.orbit || 0,
      pitch: g.inside.pitch || 0,
    }
    return
  }
  if (e.button === 2 && e.pointerType === 'mouse' && role >= 0) {
    e.preventDefault()
    if (orbit || g.inside || flat || investigation?.talking || investigation?.tail || (g.drive && hood))
      return
    canvas.setPointerCapture(e.pointerId)
    orbit = { x: e.clientX, y: e.clientY, id: e.pointerId, yaw, zoom, right: true, dragged: false }
    setTimeout(engageSight, 175, orbit)
    return
  }
  if (investigation?.tail || (investigation?.talking && !investigation.file)) return
  if (freeAim() && !flat && hitRadar(e.clientX, e.clientY)) return
  if (freeAim() && field.pointer(e, flat, world)) {
    dirty = true
    return
  }
  if (showcase.mode && !orbit) {
    canvas.setPointerCapture(e.pointerId)
    orbit = { x: e.clientX, y: e.clientY, id: e.pointerId, yaw: showcase.yaw, zoom: showcase.zoom }
    return
  }
  if (flat || g.inside || role < 0 || orbit || (g.drive && hood)) return
  canvas.setPointerCapture(e.pointerId)
  orbit = { x: e.clientX, y: e.clientY, id: e.pointerId, yaw, zoom }
}
canvas.onpointermove = (e) => {
  if (orbit?.room && orbit.id === e.pointerId) {
    if (Math.hypot(e.clientX - orbit.x, e.clientY - orbit.y) < 6 && !draggedRoom) return
    draggedRoom = true
    turnRoom = null
    orbit.room.orbit = orbit.yaw + ((orbit.x - e.clientX) * 5) / innerWidth
    orbit.room.pitch = clamp(orbit.pitch + ((e.clientY - orbit.y) * 1.9) / innerHeight, -0.48, 1.24)
    dirty = true
    return
  }
  if (!orbit && freeAim() && field.pointer(e, flat, world)) return
  if (orbit?.id !== e.pointerId || flat || investigation?.talking) return
  // While the right button owns capture, the second mouse button arrives
  // as pointermove with a changed buttons mask (not another pointerdown).
  if (orbit.right && !orbit.dragged && (e.buttons & 3) === 3 && !orbit.focus) engageSight(orbit)
  if (orbit.focus) {
    if (!(e.buttons & 2)) {
      field.releaseAim()
      orbit = null
      dirty = true
      return
    }
    if (freeAim()) field.pointAt(e.clientX, e.clientY, world)
    const fire = !!(e.buttons & 1)
    if (fire !== !!orbit.trigger) {
      orbit.trigger = fire
      field.chord(fire)
    }
    dirty = true
    return
  }
  if (orbit.right && !orbit.dragged) {
    if (Math.hypot(e.clientX - orbit.x, e.clientY - orbit.y) < 6) return
    orbit.dragged = true
  }
  if (showcase.mode) {
    showcase.yaw = orbit.yaw + ((orbit.x - e.clientX) * 5) / innerWidth
    showcase.zoom = clamp(orbit.zoom + ((e.clientY - orbit.y) * 1.6) / innerHeight, 0.65, 1.7)
    dirty = true
    return
  }
  turnTo = null
  yaw = orbit.yaw + ((orbit.x - e.clientX) * 5) / innerWidth
  zoom = clamp(orbit.zoom + ((e.clientY - orbit.y) * 1.6) / innerHeight, 0.63, 1.57)
  dirty = true
}
canvas.onpointerup = (e) => {
  if (orbit?.right && orbit.id === e.pointerId) {
    if (orbit.focus) {
      field.releaseAim()
      orbit = null
      dirty = true
      return
    }
    if (!orbit.dragged && e.button === 2 && Math.hypot(e.clientX - orbit.x, e.clientY - orbit.y) < 6)
      secondary(e)
    return
  }
  if (investigation && orbit?.id === e.pointerId && Math.hypot(e.clientX - orbit.x, e.clientY - orbit.y) < 8)
    investigation.tap(world, e.clientX, e.clientY)
}
canvas.onlostpointercapture = () => {
  if (orbit?.focus) field.releaseAim()
  if (orbit && g.drive) released = -0.34
  orbit = null
}
canvas.onwheel = (e) => {
  if (showcase.mode) {
    showcase.zoom = clamp(showcase.zoom + e.deltaY * 0.001, 0.65, 1.7)
    dirty = true
    return
  }
  if (g.inside && !flat && role >= 0) {
    g.inside.range = clamp((g.inside.range || 1) + e.deltaY * 0.001, 0.66, 1.25)
    dirty = true
    return
  }
  if (flat || role < 0 || g.inside) return
  arrivalZoom = false
  zoom = clamp(zoom + e.deltaY * 0.001, 0.63, 1.57)
  dirty = true
}
const touch = matchMedia('(pointer: coarse)')
const driveHint = () =>
  touch.matches ? '左手转向 · 右侧油门和脚刹' : 'W 加速 · Shift 刹车 · C 换视角 · F 下车'
function choose(i, reset = false, free = false) {
  prepareOutfit(i)
  if (showcase.mode) exhibit(0)
  persist()
  path = []
  goal = null
  yaw = innerWidth < innerHeight ? -0.814 : -0.56
  turnTo = null
  zoom = 1
  role = i
  fieldLabels = []
  const prior = !reset && save[free ? 'roam' : i]
  g = prior || begin(i)
  if (free && !prior) startRoam(g)
  initGear(g)
  initArms(g)
  field.reset()
  dashWalk = g.walk
  dashClock = g.time
  navSpeed = 0
  if (g.drive) yaw = g.angle + Math.PI
  high = hood = false
  released = 1
  $('#camera').textContent = '俯视'
  ignite()
  startSiren()
  setAudible(!!g.heat)
  restoreStreet(g)
  refreshRoom()
  lastImpact = -10
  resetStick()
  $('main').hidden = false
  $('section').hidden = true
  document.body.classList.remove('title-screen', 'casting', 'files')
  keys.clear()
  dirty = true
  message(
    g.inside
      ? homeRoom(g)
        ? '到家了 · 点生活簿安排今天'
        : '走近屋主或查看金色标记'
      : g.heat
        ? '正在被追捕 · 拉开距离，避开视线'
        : g.drive
          ? driveHint()
          : g.free
            ? '街头可选竞速、商铺和装备 · 点找车返回停车处'
            : i === 0
              ? touch.matches
                ? '点「警情」出警'
                : '点「警情」出警 · P 键打开值班簿'
              : '街头菜单 → 生活 · 去江边',
  )
  persist()
}
$('#roam').onclick = () => {
  choose(1, false, true)
  if (!flat && g.thread?.atStation && (g.thread.retake || g.thread.station)?.inStreet && !g.drive) thread()
}
for (const id of ['#roam', '#premiere', '#film', '#echo', '#thread']) {
  $(id).onfocus = $(id).onpointerenter = () => {
    preview = 3
    dirty = true
  }
}
$('#thread').onclick = () => {
  choose(1, false, true)
  message('')
  thread()
}
$('#echo').onclick = () => {
  choose(1, false, true)
  message('')
  echo()
}
$('#film').onclick = () => {
  choose(1, false, true)
  message('')
  film()
}
$('#premiere').onclick = () => {
  choose(1, false, true)
  message('')
  nightShift()
}
const title = opening({
  highlight: (i) => {
    preview = i
  },
  refresh: () => {
    dirty = true
  },
  hasDrive: () => !!save.roam,
})
for (const b of document.querySelectorAll('[data-role]')) {
  b.onclick = () => choose(+b.dataset.role)
}
$('#menu').onclick = () => {
  persist()
  role = -1
  if (flat && world) switchMap()
  hood = high = false
  preview = 3
  document.body.classList.remove('armed', 'hot')
  field.reset()
  motor(false)
  document.body.classList.add('title-screen')
  title.reset()
  document.body.classList.remove('indoors')
  $('main').hidden = true
  $('section').hidden = false
  $('b').textContent = ''
  dirty = true
}
function popup(title, body, options, autoVoice = true) {
  dismissOffer()
  releasePlatform()
  field.reset()
  endCue()
  silence()
  dlg.className = ''
  dlg.querySelector('div').classList.remove('exhibits')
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
  const host = g.inside && buildings[g.inside.key]
  const voice =
    host && (title === host.host || title === host.name + ' · ' + host.host || title.startsWith('松北印记'))
      ? roomVoice(host, body)
      : title.endsWith('的心事') || residents.some((r) => title.includes(r.name))
        ? dailyVoice(body)
        : null
  if (autoVoice && voice && !voice.startsWith('chance')) {
    if (host && (title === host.host || title === host.name + ' · ' + host.host))
      closeUp(dlg, 5 + host.key, 3, voice, !!world && !flat, host)
    else speak(dlg, voice)
  }
  dlg.scrollTop = 0
}
dlg.addEventListener('close', () => {
  if (!dlg.open) {
    releasePlatform()
    endCue()
    if (!investigation) silence()
  }
})
$('#close').onclick = () => dlg.close()
$('#city').onclick = () => {
  if (role < 0 || investigation || dlg.open) return
  const actions = ['radio', 'hub', 'living', 'night', 'places', 'almanac', 'camera', 'bag', 'view', 'menu']
    .filter((id) => !$('#' + id).hidden && (id !== 'camera' || !flat))
    .map((id) => [
      id === 'menu' ? '回到主菜单' : id === 'radio' ? '电台' : $('#' + id).textContent,
      () => $('#' + id).click(),
    ])
  popup('街头菜单', dayTitle(g) + '　' + clock(g), actions, false)
  dlg.classList.add('cityMenu')
}
function stop() {
  path = []
  goal = null
  turnTo = null
  keys.clear()
  resetStick()
}
function refreshRoom() {
  stopCapture(g)
  dismissOffer()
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
const destination = (
  job = !chasing(g) &&
    (threadTarget(g) || echoTarget(g) || seriesTarget(g) || noirTarget(g) || streetTarget(g)),
) =>
  g.circuit
    ? checkpoint(g)
    : g.heat
      ? null
      : job
        ? job
        : g.free && !focus() && !g.bulletin.taken && !parcel() && g.job === null
          ? null
          : focus()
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
$('#wanted').onclick = radio
function radio() {
  if (chasing(g) && !g.heat) return openDesk()
  stop()
  if (g.patrol) {
    popup(
      '巡警通报 · ' + '★'.repeat(g.heat),
      g.patrol.reason + '。拉开距离或绕过楼角躲开视线，等搜寻结束。追捕期间无法进屋或自动带路。',
      [
        ...(g.patrol.loot
          ? [['交回赃款 ¥' + g.patrol.loot + ' · 减轻警情', () => message(dropLoot(g))]]
          : []),
        ['主动接受处理 · 罚款至多 ' + fine(g) + ' 元', () => message(surrender(g))],
      ],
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
      options.push(['找' + carName(), () => navigate({ ...g.car, name: carName(), frontX: g.car.x })])
    if (g.condition < 100) options.push(['去修车铺 · 需把车开到门口', () => guide(3)])
    options.push([
      '等到其他时段',
      () =>
        popup(
          '松北街钟 · ' + clock(g),
          '等候会改变人流和店铺营业状态。已接的任务会保留。',
          [6, 12, 19, 1].map((h, i) => [
            ['清晨 06:00 · 赶早市', '中午 12:00 · 午休', '傍晚 19:00 · 看夜场', '凌晨 01:00 · 夜班'][i],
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
  if (g.bulletin.taken && stopAt(g)[0] === id) lines.push('【' + story(g).title + '】' + stopAt(g)[1])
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
  roomSound(g.inside, b.kind, 'enter')
  stop()
  refreshRoom()
  persist()
  message(
    homeRoom(g)
      ? '到家了 · 点「生活」休息、布置或请客'
      : flat
        ? '靠近交谈 · E 互动'
        : touch.matches
          ? '拖动看四周 · 点人或商品走近'
          : '拖动环视 · 点击走近 · C 换视角',
  )
}
function leaveDoor() {
  dismissOffer()
  roomSound(g.inside, null, 'exit')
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
  function showPortrait(...args) {
    popup(...args, false)
    const take = dailyVoice(args[1], n.id)
    const affect = n.hurtUntil > g.minutes ? 2 : history(g, n.id).upset ? 4 : g.met.includes(n.id) ? 3 : 0
    closeUp(dlg, n.id + 5, affect, take, !!world && !flat)
  }
  if (n.hurtUntil > g.minutes)
    return showPortrait(identity(n) + ' · 扭伤', '他扶着膝盖，正在等人帮忙。', [
      ['扶到路旁并呼叫急诊', () => message(aid(g, n))],
    ])
  if (g.heat) return radio()
  if (witness(g) === n) {
    const [title, intro, choices] = meetings[g.meeting.id]
    return showPortrait(
      title + ' · ' + identity(n),
      intro,
      choices.map(([name], i) => [name, () => message(settle(g, n, i))]),
    )
  }
  const meeting = gathering(g, n.id)
  options.push(...curbActions(g, n, message))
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
  if (!g.met.includes(n.id)) options.push(['打个招呼 · 人缘 +1', () => message(converse(g, n, 'greet'))])
  if (!g.sent.includes(n.id) && !parcel())
    options.push(['帮送' + item + ' · 报酬 8 元', () => message(converse(g, n, 'accept'))])
  const place = pins[target(g)]
  if (place) options.push(['问路 · ' + place.name, () => guide(target(g))])
  const request = g.sent.includes(n.id)
    ? '上回那趟，多亏你帮忙！'
    : parcel()
      ? '路上可别急，东西送到就好。'
      : '能把这份' + item + '捎给' + b.name + '的' + b.host + '吗？就在' + b.address + '。'
  showPortrait(
    residents[n.id].name + ' · ' + job,
    residents[n.id].trait +
      '。' +
      [line, history(g, n.id).upset || history(g, n.id).log[0]?.text].filter(Boolean).join('\n') +
      '\n' +
      plan.verb +
      ' · ' +
      buildings[plan.key].name +
      '\n\n' +
      request,
    options,
  )
}
function dismissOffer() {
  if (!stall.hidden) {
    silence()
    dirty = true
  }
  inspecting = null
  turnRoom = null
  stall.hidden = true
  $('#accept').onclick = null
}
$('#stepAway').onclick = dismissOffer
function showOffer(target, result) {
  dismissOffer()
  dirty = true
  inspecting = target
  clearTimeout(notice)
  $('output').textContent = ''
  frameSpeaker(g.inside, target)
  if (!g.inside.overhead) {
    turnRoom = Math.atan2(g.inside.x - target.x, g.inside.z - target.z)
    g.inside.angle = turnRoom + Math.PI
  }
  stall.hidden = false
  stall.querySelector('h2').textContent = target.label
  stall.querySelector('p').textContent = [lineText(result.line), result.text].filter(Boolean).join('　')
  if (result.line) speak(stall, result.line)
  const accept = $('#accept')
  accept.hidden = !result.button
  if (result.button) {
    accept.textContent = result.button
    accept.onclick = () => {
      if (!g.inside || !within(g.inside, target)) return dismissOffer()
      const outcome = result.run()
      if (outcome) {
        roomSound(g.inside, shopAt(g).kind, 'item')
        showOffer(target, outcome)
        persist()
      }
    }
  }
}
function roomTargets() {
  return liveFixtures(shopAt(g), roomOf[g.inside.key], g.inside)
}
function directAction(key) {
  const target = roomTargets()[key]
  if (!target || !within(g.inside, target)) return message('再走近点儿')
  dismissOffer()
  if (key === 'focus') return useItem()
  if (key === 'host') {
    const b = shopAt(g)
    if (!roomTargets().driver || parcel() === b || flat) return roomAction()
    return showOffer(target, {
      line: nextLine(g, b, shopGreeting(b)),
      button: '聊聊这家店',
      run: () => roomAction(),
    })
  }
  const offer = shopOffer(g, shopAt(g), target)
  if (offer.line) offer.line = nextLine(g, shopAt(g), offer.line)
  showOffer(target, offer)
}
function roomAction() {
  const p = g.inside,
    b = buildings[p.key],
    room = roomOf[p.key]
  if (!within(p, roomTargets().host)) {
    if (within(p, room.focus)) return useItem()
    return message('沿地毯走近' + (p.guest != null ? identity({ id: p.guest }) : b.host) + '，再按互动。')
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
    for (const [title, op] of choices(g, b.id)) options.push([title, () => message(action(g, b.id, op))])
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
        : (b.hint ?? lineText(shopGreeting(b))),
    options,
  )
}
function useItem() {
  const p = g.inside,
    b = buildings[p.key],
    first = !g.memories.includes(p.key)
  const line = inspect(g)
  if (line) roomSound(g.inside, b.kind, 'item')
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
function directory(filter = 'all', page = 0) {
  const size = 10
  const list = buildings
    .filter(
      (b) =>
        filter === 'all' ||
        (filter === 'new' ? b.outer : filter === 'gates' ? b.gate : !g.visited.includes(b.key)),
    )
    .sort((a, b) => dist(a.approach, g) - dist(b.approach, g))
  const pages = Math.max(1, Math.ceil(list.length / size))
  popup(
    '松北街区　' + g.visited.length + ' / ' + buildings.length,
    '按距离排列，点选门牌带路。✓ 已进屋　★ 已收集印记',
    list
      .slice(page * size, (page + 1) * size)
      .map((b) => [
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
  const shelf = document.createElement('fieldset')
  shelf.className = 'districtTabs'
  for (const [id, name] of [
    ['all', '附近'],
    ['new', '新城区'],
    ['gates', '五处地标'],
    ['fresh', '未探访'],
  ]) {
    const b = document.createElement('button')
    b.textContent = name
    b.setAttribute('aria-pressed', id === filter)
    b.onclick = () => {
      dlg.close()
      directory(id)
    }
    shelf.append(b)
  }
  const listBox = $('dialog div')
  listBox.before(shelf)
  if (pages > 1) {
    const bar = document.createElement('fieldset')
    bar.className = 'pages'
    for (const delta of [-1, 1]) {
      const b = document.createElement('button')
      b.textContent = delta < 0 ? '‹' : '›'
      b.disabled = page + delta < 0 || page + delta >= pages
      b.onclick = () => {
        dlg.close()
        directory(filter, page + delta)
      }
      bar.append(b)
      if (delta < 0) bar.append(page + 1 + ' / ' + pages)
    }
    listBox.after(bar)
  }
  listBox.scrollTop = 0
}
$('#places').onclick = () => directory()
$('#talk').onclick = chat
$('#enter').onclick = () => (g.inside ? useItem() : enterDoor())

const carName = () => (g.car.style ? rideName(g) : vehicle(g))
function caseUI() {
  let file
  return desk(g, {
    popup: (...args) => {
      file?.close()
      popup(...args)
    },
    inspect:
      world && !flat && !g.arms?.drawn
        ? (heading, body, options, slot) => {
            if (!file) {
              stop()
              field.reset()
              high = hood = false
              orbit = null
              zoom = 1
              investigation = file = streetFile(g, 'duty', null, {
                stop,
                persist,
                notify: message,
                leave: () => {
                  investigation = null
                  dirty = true
                },
              })
            }
            const point = points(g)[slot]
            file.focus(point && { ...point, side: -Math.sign(scene(g).z - Math.round(scene(g).z / 40) * 40) })
            file.show(heading, body, options)
            persist()
            dirty = true
          }
        : null,
    stop,
    navigate: (pin) => {
      file?.close()
      if (pin.dispatch && g.drive && g.block.car) switchCar(g, 0)
      navigate(pin)
    },
    seat: () => {
      const ok = changeSeat(g)
      if (!ok) message(g.drive ? '车门被挡住了，请挪车。' : '靠近警车后再次出警。')
      return ok
    },
    go: () => {
      file?.close()
      openDesk()
    },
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
  if (inspecting) return dismissOffer()
  if (g.inside && !homeRoom(g) && !flat) return directAction(nearestFixture(g.inside, roomTargets()))
  if (threadNear(g)) return thread()
  if (echoNear(g)) return echo()
  if (seriesNearby(g)) return film()
  if (noirNearby(g)) return nightShift()
  if (!g.inside && !g.heat && !g.circuit && !g.block.boat && !chasing(g) && streetNearby(g))
    return streetJobs()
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
  if (storefront(g) && nearest(g) < 0) return panel().counter()
  if (doorway(g) && nearest(g) < 0) return enterDoor()
  if (nearby(g) && nearest(g) < 0) return chat()
  path = []
  goal = null
  const i = nearest(g)
  if (i < 0) return message('靠近街边的地点标记，再按互动。M 可切换街区地图。')
  const list = choices(g, i)
  popup(pins[i].name, caption(i), [
    ...(storefront(g) ? [['收银台 · 补给或抢店', () => panel().counter()]] : []),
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
        ? ['送' + trade({ id: g.delivery })[2] + '到' + parcel().name + '，进屋交给' + parcel().host + '。']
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
      ...(!g.inside && parcel() ? [['送件带路 · ' + parcel().name, () => navigate(parcel().approach)]] : []),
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
            ['确认重开', () => choose(role, true, g.free)],
          ]),
      ],
    ],
  )
}
const recordingAfter = new WeakMap()
$('#car').onclick = () => {
  if (g.block.boat) return year().land()
  if (g.inside) return leaveDoor()
  if (!g.drive && !nearestRide(g) && dist(g, g.car) > 4 && !g.heat)
    return navigate({ ...g.car, name: carName(), frontX: g.car.x })
  const before = { x: g.x, z: g.z, angle: g.angle }
  delete g.boarding
  if (!changeSeat(g))
    return message(
      g.drive ? '车旁没有空位，往路边挪一点再下车。' : '请靠近' + carName() + '再上车。蓝点标着停车的位置。',
    )
  path = []
  goal = null
  stopCapture(g)
  recordingAfter.delete(g)
  if (!flat && !reduce.matches) {
    const timing = beginBoarding(g, before)
    doorSounds(g, timing)
    if (!g.drive) recordingAfter.set(g, g.time + timing.close)
  }
  g.speed = 0
  hood = false
  released = 1
  if (g.drive) {
    yaw = g.angle + Math.PI
    turnTo = null
    zoom = 1
  }
  if (g.boarding) {
    message(g.boarding)
    delete g.boarding
  } else if (!g.heat && !chasing(g)) {
    if (g.drive) message(driveHint())
    else {
      const store = storefront(g)
      if (store)
        message(
          store.name +
            (matchMedia('(pointer: coarse)').matches
              ? ' · 点收银台 · 长按拔枪滑选装备'
              : ' · Shift 跑 · 空格跳 · 按住 Tab 选装备 · X 收银台'),
        )
      else message('已停好车 · 在车旁可重新上车')
    }
  }
  if (onSite(g) && !flat && !orbit) turnTo = Math.atan2(g.x - scene(g).x, g.z - scene(g).z)
  if (g.drive && !g.car.stolen && role === 2 && !g.block.car) {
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
  // Retain analogue travel; a thumb at the edge gives full throttle.
  const strength = clamp((l - 5) / (box.width * 0.34 - 5), 0, 1)
  stick = !strength ? [0, 0] : [(x * strength) / l, (z * strength) / l]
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
  if (showcase.mode) {
    if (e.key === 'Escape') exhibit(0)
    if (e.key === 'ArrowLeft') $('#previous').click()
    if (e.key === 'ArrowRight') $('#next').click()
    return
  }
  if (role < 0) return title.key(e)
  if (dlg.open) return
  if (!investigation && !orbit && field.wheel.key(e)) return
  if ([' ', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'].includes(e.key)) e.preventDefault()
  const k = e.key.toLowerCase()
  keys.add(k)
  if (investigation) {
    if (!e.repeat) investigation.key(k)
    return
  }
  if (!e.repeat)
    ({
      escape: () => {
        e.preventDefault()
        $('#city').click()
      },
      shift: () => g.arms?.drawn && field.operate('duck'),
      z: () => {
        quickDraw = null
        field.operate('draw')
      },
      k: () => field.operate(g.arms?.drawn ? 'fire' : 'punch'),
      u: () => field.operate(g.arms?.drawn ? 'reload' : 'block'),
      n: () => field.operate('cycle'),
      o: streetJobs,
      j: $('#book').onclick,
      5: nightShift,
      6: () => field.operate('spar'),
      7: film,
      8: echo,
      9: thread,
      0: () => field.operate('swap'),
      ' ': () => field.operate('jump'),
      i: () => panel().bag(),
      x: () => panel().counter(),
      v: () => panel().hub(),
      1: () => message(panel().quick(1)),
      2: () => message(panel().quick(2)),
      3: () => message(panel().quick(3)),
      4: () => message(panel().quick(4)),
      y: $('#almanac').onclick,
      g: $('#living').onclick,
      b: listen,
      h: shoot,
      p: openDesk,
      l: g.arms?.drawn ? () => field.operate('aim') : $('#tail').onclick,
      t: radio,
      r: $('#enter').onclick,
      q: g.inside ? interact : chat,
      c: toggleCamera,
      e: interact,
      m: switchMap,
      f: $('#car').onclick,
    })[k]?.()
}
window.onkeyup = (e) => {
  keys.delete(e.key.toLowerCase())
  field.wheel.release(e)
}
window.onblur = () => {
  orbit = null
  investigation?.release()
  field.reset()
  keys.clear()
  resetStick()
  persist()
}
window.onpagehide = persist
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    setAudible(false)
    motor(false)
  }
})
const button = (k, b) => +(keys.has(k) || keys.has(b))
function label(x, y, name, on = false) {
  ctx.font = mapFont()
  ctx.textAlign = 'center'
  const w = ctx.measureText(localized(name)).width + 14
  ctx.fillStyle = on ? '#ffca61' : '#132532d9'
  ctx.beginPath()
  ctx.roundRect(x - w / 2, y - 18, w, 24, 5)
  ctx.fill()
  ctx.fillStyle = on ? '#322111' : '#fce7ba'
  ctx.fillText(localized(name), x, y - 2)
}
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const mapFont = () =>
  flat && (innerWidth < 440 || innerHeight < 480) ? 'bold 11px sans-serif' : 'bold 12px sans-serif'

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
  if (seriesTarget(g)?.manual) return message(seriesHint(g))
  if (noirTarget(g)?.manual) return message(noirHint(g))
  if (g.circuit) return message('计时赛须手动驾驶 · 点街头可放弃')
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
    turnTo = null
    $('#enter').hidden = true
    $('article').textContent = goal.name + ' · 行进中'
  }
  message('前往' + goal.name + ' · 移动可取消')
}
$('article').onclick = () => {
  if (g.heat) return radio()
  if (threadTarget(g)) return threadNear(g) ? thread() : navigate(threadTarget(g))
  const wire = echoTarget(g)
  if (wire) return echoNear(g) ? echo() : navigate(wire)
  const chapter = seriesTarget(g)
  if (chapter) return chapter.manual || seriesNearby(g) ? film() : navigate(chapter)
  const clue = noirTarget(g)
  if (clue) return clue.manual || noirNearby(g) ? nightShift() : navigate(clue)
  if (!g.circuit && !chasing(g) && streetTarget(g))
    return streetNearby(g) ? streetJobs() : navigate(streetTarget(g))
  if (g.circuit) return panel().hub()
  if (!goal && g.free && !destination()) return streetJobs()
  if (chasing(g)) return openDesk()
  if (parkedAtScene()) return openDesk()
  if (g.block.race) return navigate({ ...gates[g.block.race.next], gate: true })
  if (focus()) return playerAlbum().go(focus())
  if (onSite(g)) return caseUI().survey()
  navigate(destination())
}
bindAtlas(
  canvas,
  () => flat && role >= 0 && !g.inside && !freeAim(),
  () => {
    dirty = true
  },
)
canvas.onclick = (e) => {
  if (investigation) return
  if (inspecting) {
    dismissOffer()
    return
  }
  if (!flat && role >= 0 && g.inside && !homeRoom(g)) {
    if (draggedRoom) {
      draggedRoom = false
      return
    }
    dismissOffer()
    const key = world.roomPick(g, e.clientX, e.clientY)
    if (key && !walkToCounter(g, key)) message('往旁边挪一步，再试试')
    return
  }
  if (!flat && role >= 0 && !g.inside && hitRadar(e.clientX, e.clientY)) return switchMap()
  if (freeAim()) return
  if (role === 0 && !flat && onSite(g) && !chasing(g)) {
    const mark = fieldLabels.find((m) => Math.abs(m.x - e.clientX) < m.w && Math.abs(m.y - e.clientY) < 20)
    if (mark) {
      stop()
      if (dist(mark.pt, g) < 3.25) caseUI().visit(mark.pt.slot)
      else navigate(mark.pt)
      return
    }
  }
  if (!flat || role < 0 || g.inside) return
  mapTap(e, g, { guide, navigate, visit: (id) => playerAlbum().visit(id), focus: focus() })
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
function draw() {
  ctx.clearRect(0, 0, innerWidth, innerHeight)
  if (flat && g.inside && role >= 0) floor(ctx, g)
  else if (flat)
    drawMap(ctx, g, { goal, path, destination: destination(), parcel: parcel(), role, focus: focus() })
  else
    world.draw(
      g,
      role < 0,
      reduce.matches && !(role < 0 && showcase.stride) ? 0 : role < 0 ? performance.now() / 1000 : g.time,
      yaw,
      high,
      zoom,
      preview,
      role >= 0 && hood && !high && g.drive,
      showcase,
      investigation?.scene(zoom),
    )
  if (role < 0) return
  if (!flat && g.inside && !inspecting) world.roomMarks(ctx)
  if (!g.inside && !reduce.matches && !investigation?.talking && !investigation?.tail) skyEffects()
  if (investigation) return investigation.draw(world)
  if (!flat && !g.inside) radar(ctx, g, { yaw, goal, path, destination: destination() })
  driverHUD()
  tapeMeter(ctx, g, innerWidth, innerHeight, reduce.matches)
  field.draw(ctx, g, flat, world, yaw, keys.has('shift'))
  if (!g.drive && !g.inside && !g.block.boat) {
    const action = vaultHint(g) || '跳跃'
    const btn = $('#jump')
    if (btn.dataset.caption !== action) {
      btn.querySelector('span').textContent = action
      btn.dataset.caption = action
      btn.setAttribute('aria-label', action)
      btn.title = action + ' · Space'
    }
  }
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
  $('#vitals').textContent = clock(g) + ' · ' + period(g) + '　健康 ' + g.hp + '　车况 ' + g.condition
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
    if (role === 0 && !g.duty.closed && g.duty.phase !== 'call' && !running && dist(g, scene(g)) < 20) {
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
      const tracking = selected && pin.noir && g.noir.phase === 'tail'
      const [x, y, depth] = world.project(pin, tracking ? 2.6 : 1.15)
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
          Math.max(Math.abs(u) / (innerWidth * 0.5 - 28), Math.abs(v) / Math.max(32, innerHeight * 0.5 - 136))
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
      } else if (tracking) {
        // The band's green segment corresponds to the safe distance.
        const gap = dist(pin, g)
        ctx.save()
        ctx.translate(clamp(x, 53, innerWidth - 53), y)
        ctx.fillStyle = '#081b27ed'
        ctx.beginPath()
        ctx.roundRect(-48, -35, 96, 31, 5)
        ctx.fill()
        ctx.fillStyle = '#ed8762'
        ctx.fillRect(-42, -12, 84, 4)
        ctx.fillStyle = '#70d6ac'
        ctx.fillRect(-28, -12, 54, 4)
        ctx.fillStyle = '#ffedc9'
        ctx.fillRect(-43 + 2 * clamp(gap, 0, 42), -14, 3, 8)
        ctx.textAlign = 'center'
        ctx.font = 'bold 13px monospace'
        ctx.fillText('1806  ' + Math.round(gap) + ' m', 0, -18)
        ctx.beginPath()
        ctx.moveTo(-6, 0)
        ctx.lineTo(0, 6)
        ctx.lineTo(6, 0)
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
    (g.free ? '车手' : roles[role]) +
    '　¥' +
    g.cash +
    '　人缘 ' +
    g.rep +
    (g.heat ? '　' + '★'.repeat(g.heat) : '')
  if ($('b').textContent !== status) $('b').textContent = status
  const talk = $('#talk'),
    door = $('#enter')
  talk.hidden = !n || (g.heat > 0 && !(n.hurtUntil > g.minutes))
  if (n) {
    talk.textContent =
      (n.hurtUntil > g.minutes ? '施救 · ' : witness(g) === n ? '求助 · ' : '交谈 · ') + identity(n)
    if (!flat && !talk.hidden) {
      const [x, y, depth] = world.project(n, 2.29)
      if (depth > 0 && depth < 1 && x > 32 && x < innerWidth - 32 && y > 135 && y < innerHeight - 111)
        label(x, y, curbCaption(g, n) || identity(n))
    }
  }
  if (!flat && !inside && !freeAim() && !g.heat && !g.drive && !n) {
    for (const person of g.people) {
      if (person.hidden || dist(g, person) > 10) continue
      const caption = curbCaption(g, person)
      if (!caption) continue
      const [x, y, d] = world.project(person, 2.34)
      if (d > 0 && d < 1 && x > 70 && x < innerWidth - 70 && y > 165 && y < innerHeight - 130) {
        label(x, y, caption)
        break
      }
    }
  }
  if (inside) {
    const room = roomOf[inside.key]
    const near = (!homeRoom(g) || inside.guest != null) && within(inside, roomTargets().host),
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
            : flat
              ? '沿地毯走近' + host
              : '点' + host + '交谈 · 点' + room.focus.kind + '查看'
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
    if (!flat && !homeRoom(g)) {
      const targets = roomTargets(),
        key = nearestFixture(inside, targets)
      const action = key === 'focus' ? '查看' : targets[key]?.item ? '选购' : key ? '交谈' : '互动'
      $('#act').textContent = inspecting ? '返回' : action
      $('article').textContent =
        place.name + '　' + (key ? action + ' · ' + targets[key].label : '点击人物或商品走近')
    }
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
      ? dst.name + ' · ' + Math.round(dist(dst, g)) + ' 米 · ' + (path.length ? '行进中' : '带路 ↗')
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
  const ride = !g.drive && nearestRide(g)
  $('#car').textContent = g.drive
    ? '下车'
    : ride && ride !== g.car
      ? ride.own != null || ride.stolen
        ? '换乘'
        : '夺车'
      : dist(g, g.car) > 4 && !g.heat
        ? '找车'
        : role === 0 && !g.block.car && !g.car.stolen
          ? '上警车'
          : '上车'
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
    $('article').textContent = '追缉 ' + gap + ' 米 · ' + progress + ' · ' + Math.ceil(38 - d.elapsed) + ' 秒'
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
    $('article').textContent = '滑冰 · 第 ' + (r.next + 1) + '/7 旗　' + r.time.toFixed(1) + ' 秒 · 带路 ↗'
  }
  if (g.block.boat) {
    $('#act').textContent = '钓鱼'
    $('#car').textContent = '靠岸'
    $('article').textContent = '松花江 · 驾船中'
  }
  if (g.heat)
    $('article').textContent = g.patrol.reason + ' · ' + (g.patrol.arrival > g.time ? '已报警' : '巡警追捕中')
  else if (g.circuit) {
    const { track, next, start } = g.circuit,
      [name, limit, , points] = circuits[track]
    $('article').textContent =
      name +
      ' · ' +
      (next
        ? next +
          '/' +
          (points.length - 1) +
          '　剩 ' +
          Math.max(0, limit - (g.time - start)).toFixed(1) +
          ' 秒'
        : '前往起点') +
      ' · ' +
      Math.round(dist(g, checkpoint(g))) +
      ' 米'
  } else if (g.free && !goal && !dst) $('article').textContent = '传呼台 · 城外来信 ↗'
  const chapter = seriesTarget(g)
  const nightTarget = noirTarget(g)
  const wire = threadTarget(g) || echoTarget(g)
  $('article').classList.toggle('noir', !!nightTarget || !!wire)
  if (wire) {
    $('article').textContent = wire.task + ' · ' + wire.name + ' ' + Math.round(dist(g, wire)) + ' 米 ↗'
    if (threadNear(g)) $('#act').textContent = g.thread.atStation ? '搜查' : '放映'
    else if (echoNear(g)) $('#act').textContent = '来电'
  } else if (chapter) {
    $('article').textContent =
      seriesHint(g) + ' · ' + chapter.name + ' ' + Math.round(dist(g, chapter)) + ' 米 ↗'
    if (seriesNearby(g)) $('#act').textContent = '底片'
  } else if (nightTarget) {
    $('article').textContent =
      noirHint(g) + ' · ' + nightTarget.name + ' ' + Math.round(dist(g, nightTarget)) + ' 米 ↗'
    if (noirNearby(g)) $('#act').textContent = '夜班'
  } else if (!g.heat && !g.circuit && !running && dst?.story) {
    $('article').textContent =
      (streetTarget(g)?.name ?? dst.name) + ' · ' + Math.round(dist(g, dst)) + ' 米 ↗'
    if (streetNearby(g)) $('#act').textContent = '委托'
  }
  if (g.contact && !path.length && g.time - lastImpact > 2) {
    lastImpact = g.time
    message(g.drive ? '刹车 · ' + g.contact : '前面有' + g.contact + '，绕一下')
  }
}
function engine() {
  startSiren()
  setAudible(!!g.patrol)
}
function panel() {
  return dashboard(g, {
    nightShift,
    film,
    echo,
    thread,
    streetJobs,
    popup,
    dlg,
    message,
    navigate,
    stop,
    refreshRoom,
    radio,
    persist,
    engine,
  })
}
$('#bag').onclick = () => panel().bag()
$('#counter').onclick = () => panel().counter()
$('#hub').onclick = () => panel().hub()
for (const [id, key] of [
  ['brake', ' '],
  ['pedal', 'pedal'],
  ['gas', 'gas'],
]) {
  const button = $('#' + id)
  button.onpointerdown = (e) => {
    button.setPointerCapture(e.pointerId)
    button.classList.add('pressed')
    keys.add(key)
  }
  button.onlostpointercapture = () => {
    keys.delete(key)
    button.classList.remove('pressed')
  }
}
let dashClock = 0,
  dashWalk = 0,
  navSpeed = 0
function driverHUD() {
  $('#counter').hidden = !!g.heat || !!g.drive || !!goal || !storefront(g)
  $('#dash').hidden = !g.drive
  const motion = getMotion(g)
  const time = g.time
  if (g.drive && goal && g.walk >= dashWalk && time > dashClock)
    navSpeed = (g.walk - dashWalk) / (time - dashClock)
  else if (!goal) navSpeed = 0
  dashClock = time
  dashWalk = g.walk
  $('#camera').textContent = g.inside
    ? g.inside.overhead
      ? '跟随'
      : '俯视'
    : high
      ? '街景'
      : g.drive && !hood
        ? '车头'
        : '俯视'
  if (!g.drive) hood = false
  $('#gear').textContent = goal ? '导航' : g.speed < -0.1 ? 'R' : g.speed > 0.1 ? 'D' + motion.gear : 'N'
  $('#dash').style.setProperty('--rpm', clamp(motion.rpm / 65, 0, 100) + '%')
  $('#dash').classList.toggle('skid', Math.abs(motion.slip) > 1.9)
  $('#dash').classList.toggle('slowing', !!motion.braking)
  $('#speed').textContent = String(Math.round(Math.abs(goal ? navSpeed : g.speed || 0) * 3.6)).padStart(
    2,
    '0',
  )
  $('#hub').hidden = !!g.inside || !!g.block.boat || !!g.heat
  const alert = $('#wanted')
  alert.hidden = !g.patrol
  if (g.patrol) {
    const p = g.patrol
    alert.style.setProperty('--hold', (p.hold || 0) * 100 + '%')
    alert.textContent =
      '★'.repeat(g.heat) +
      '　' +
      (p.arrival > g.time
        ? '出警中 ' + Math.ceil(p.arrival - g.time) + '秒'
        : p.breaking
          ? '正在挣脱'
          : p.hold > 0
            ? '抓捕 ' + Math.floor(p.hold * 100) + '%'
            : p.lost > 0
              ? '脱离视线 · ' + Math.ceil(searchTime(g) - p.lost) + '秒'
              : p.hostile
                ? '交火中'
                : p.challenge > g.time && g.arms?.drawn
                  ? '收枪 ' + Math.max(0, Math.ceil(p.challenge - g.time)) + '秒'
                  : p.grace > g.time
                    ? '警告 ' + Math.ceil(p.grace - g.time) + '秒'
                    : '被追捕') +
      (p.loot ? '　赃款 ¥' + p.loot : '')
  }
}
let lastSpeechFrame = 0
let lastImpact = -10
let last = 0
function frame(now) {
  requestAnimationFrame(frame)
  if (role < 0 && !showcase.mode && !document.body.classList.contains('casting')) {
    last = now
    return
  }
  const voice = showcase.clip
  if (voice) {
    const speaking = !voice.paused && !voice.ended
    if (speaking || showcase.expression) {
      const id = voice.dataset.line
      const face = performanceAt(id, voice.currentTime)
      showcase.expression = speaking
        ? {
            ...face,
            speaking,
            mood: id === 'call' ? 5 : id === 'slip' ? 4 : 0,
            nod: 0.04 * face.emphasis + 0.023 * Math.sin(voice.currentTime * 3.7),
          }
        : null
      if (!speaking || (!reduce.matches && now - last >= (world?.software ? 110 : 33))) dirty = true
    }
  }
  const sound = role >= 0 && !document.hidden && !dlg.open
  hearStreet(g, sound && !investigation && !g.arms?.drawn)
  if (sound && g.inside) roomSound(g.inside, buildings[g.inside.key].kind)
  setAudible(sound && (!!g.patrol || !!g.duty?.signal))
  motor(sound && g.drive, g.speed, keys.has('w') || stick[1] < 0, sound ? g : null, flat ? 0 : yaw)
  if (
    dlg.open &&
    role >= 0 &&
    g.inside &&
    !flat &&
    !document.hidden &&
    !reduce.matches &&
    now - lastSpeechFrame > 100 &&
    !dlg.classList.contains('streetChat')
  ) {
    dirty = true
    lastSpeechFrame = now
  }
  if (dlg.open && dirty && !document.hidden) {
    draw()
    dirty = false
  }
  if (dlg.open) platformFrame(now, document.hidden)
  if (!document.hidden) testimonyFrame(dlg, now, reduce.matches)
  if (dlg.open || document.hidden) {
    last = now
    return
  }
  if (
    !dirty &&
    ((role < 0 && (flat || (!showcase.stride && (reduce.matches || world.software)))) ||
      now - last <
        (flat ? 20 : world.software ? (g.inside ? 60 : investigation ? 100 : 240) : role < 0 ? 50 : 32))
  )
    return
  let dt = Math.min(goal ? 0.56 : 0.26, (now - last) / 1000)
  last = now
  if (role >= 0) {
    if (field.wheel.active()) dt *= 0.18
    const pedal = g.drive && (keys.has('pedal') || keys.has('shift'))
    const boost = g.drive && keys.has('gas')
    const x = stick[0] + button('d', 'arrowright') - button('a', 'arrowleft'),
      z = pedal ? 0 : boost ? -1 : stick[1] + button('s', 'arrowdown') - button('w', 'arrowup')
    if (x || z || pedal || keys.has(' ')) {
      turnTo = null
      if (chasing(g)) g.duty.follow = false
    }
    if (!flat && turnTo !== null) {
      if (arrivalZoom) zoom += (1.23 - zoom) * (reduce.matches ? 1 : 1 - Math.exp(-6 * dt))
      const diff = turnTo - yaw
      yaw += Math.atan2(Math.sin(diff), Math.cos(diff)) * (reduce.matches ? 1 : 1 - Math.exp(-6 * dt))
    }
    const facing = investigation?.tail ? -Math.PI / 2 : yaw
    const c = flat ? 1 : Math.cos(facing),
      s = flat ? 0 : Math.sin(facing)
    const jump = field.consumeJump()
    if (g.inside) {
      const action = approachCounter(g, ...roomAxes(g.inside, x, z, flat), dt, inspecting)
      if (inspecting && !within(g.inside, inspecting)) dismissOffer()
      if (action) directAction(action)
      if (x || z || orbit || g.inside.overhead) turnRoom = null
      const framing = inspecting && !inspecting.item && turnRoom != null ? 1 : 0
      const k = reduce.matches ? 1 : 1 - Math.exp(-7 * dt)
      const old = g.inside.framing || 0
      g.inside.framing = old + k * (framing - old)
      if (turnRoom != null) {
        const yaw = g.inside.orbit || 0,
          d = turnRoom - yaw
        g.inside.orbit = yaw + Math.atan2(Math.sin(d), Math.cos(d)) * k
      }
    }
    while (!g.inside && dt > 1e-8) {
      const step = Math.min(0.025, dt)
      if (x || z || pedal || keys.has(' ') || jump) {
        path = []
        goal = null
      }
      const gate = g.block.race?.next
      const phase = g.duty?.phase
      const beforeX = g.x,
        beforeZ = g.z
      const dx = c * x + s * z,
        dz = c * z - s * x
      const move = investigation?.input(dx, dz, keys.has('e'))
      const msg = investigation?.simulate
        ? investigation.simulate(step, keys)
        : chasing(g) && g.drive && g.duty.follow
          ? tailSuspect(g, step)
          : goal
            ? follow(g, path, goal, step)
            : update(
                g,
                move?.[0] ?? dx,
                move?.[1] ?? dz,
                step,
                false,
                g.drive
                  ? {
                      turn: investigation ? 0 : clamp(x, -1, 1),
                      gas: investigation ? 0 : clamp(-z, -1, 1),
                      footBrake: pedal,
                      brake: !!investigation || keys.has(' '),
                    }
                  : {
                      run: keys.has('shift') || field.sprinting(),
                      jump: !investigation?.talking && (jump || keys.has(' ')),
                    },
              )
      if (investigation?.file && g.heat) {
        investigation.key('escape')
        persist()
        break
      }
      if (investigation) {
        investigation.tick(step, Math.hypot(g.x - beforeX, g.z - beforeZ) > step * 0.09)
        if (investigation && !investigation.file && !threadTarget(g)) investigation.key('escape')
      }
      const wasRescuing = g.noir?.phase === 'ambulance' && noirActive(g)
      const tip =
        seriesTick(g, step) ||
        noirTick(g, step) ||
        streetTick(g, step) ||
        (g.tape?.armed &&
          recordStreet(
            g,
            step,
            investigation ||
              jump ||
              getMotion(g).height ||
              g.time < (recordingAfter.get(g) || 0) ||
              Math.hypot(g.x - beforeX, g.z - beforeZ) > step * 0.08,
            playFieldTape,
          ))
      if (wasRescuing && g.noir?.end === 1) nightShift()
      if (tip) {
        message(tip)
        persist()
      }
      if (g.arms?.drawn && !flat && (!orbit || orbit.focus) && !high && !g.drive) {
        if (g.arms.free) yaw += field.edge() * step
        else if (g.arms.target >= 0 && g.patrol) {
          const diff = g.arms.angle + Math.PI - yaw
          yaw += Math.atan2(Math.sin(diff), Math.cos(diff)) * (1 - Math.exp(-7 * step))
        }
      }
      const raceMessage = raceTick(g)
      if (raceMessage) {
        message(raceMessage)
        persist()
      }
      if (g.drive && !flat && !high && !orbit) {
        released += step
        if (hood) yaw = g.angle + Math.PI
        else if (goal || x || z || Math.abs(g.speed) > 0.25)
          yaw = chaseYaw(yaw, g, getMotion(g), step, released)
      }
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
        if (d.phase === 'scene' && phase === 'act') message((g.drive ? '下车后' : '') + '点「勘查」查看现场')
        persist()
      }
      if (msg) {
        lastImpact = g.time + 1
        persist()
        message(msg)
        path = []
      }
      if (
        goal?.story &&
        (goal.thread
          ? threadNear(g)
          : goal.echo
            ? echoNear(g)
            : goal.series
              ? seriesNearby(g)
              : goal.noir
                ? noirNearby(g)
                : streetNearby(g))
      ) {
        const facing = goal.arrivalYaw
        stop()
        if (!flat && !orbit && !high && facing != null) turnTo = facing
        message(noirNearby(g) ? '到达 · 按 E 或点夜班' : '已到达路标')
        persist()
        break
      }
      if (goal?.activity && dist(g, goal) < (g.drive ? 4.6 : goal.activity === 'visit' ? 2.2 : 4.1)) {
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
      if (goal?.raid && dist(g, goal) < (g.drive ? 6.2 : 2.8)) {
        stop()
        if (!g.drive && !changeSeat(g)) message('走近车辆后上车。')
        else intercept()
        break
      }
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
        if (!msg && dist(goal, g) < (!g.drive && buildings[goal.key]?.outer ? 3.23 : 4.9)) {
          message(
            goal.counter != null
              ? '到达' + goal.name + ' · ' + (g.drive ? '先下车，再点收银台' : '点收银台或 X')
              : '已到达' +
                  goal.name +
                  (goal.name === carName() ? '，按上车' : g.drive ? '，可互动或下车' : '，可以互动了'),
          )
          if (!flat && !orbit && !high && !goal.person && goal.name !== carName()) {
            const north = goal.key != null ? buildings[goal.key].face === -1 : goal.z === 9 || goal.z === -31
            const facadeX = goal.frontX ?? goal.x
            arrivalZoom = innerWidth < innerHeight && zoom === 1
            turnTo =
              goal.arrivalYaw ?? (north ? Math.PI : 0) + Math.atan2((north ? 1 : -1) * (facadeX - g.x), 3.7)
          }
        } else if (!msg) message('前面没有通路，换个方向再试。')
        goal = null
      }
      dt -= step
    }
    if (!dlg.open) {
      const call = invite(g)
      if (call) {
        if (!g.heat && !g.circuit && !$('output').textContent)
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
  if (flat && sky.includes('雨')) {
    ctx.strokeStyle = '#d4f1ff47'
    ctx.beginPath()
    for (let i = 0; i < 48; i++) {
      const x = (i * 734.17 - ((t * 110) % w) + w) % w,
        y = (i * 563.44 + t * (610 + (i % 6) * 42)) % h
      ctx.moveTo(x, y)
      ctx.lineTo(x - 2, y + 15)
    }
    ctx.stroke()
  }
  const f = g.block.fireworks
  const launch = f && t - f.at >= 0 && t - f.at < 8
  if (flat && !investigation && launch) {
    const time = launch ? t - f.at : t
    for (let j = 0; j < 3; j++) {
      const p = (time + 1.3 * j) % 4
      if (p > 1.55) continue
      const x = w * (0.21 + 0.28 * j),
        y = h * (0.09 + 0.045 * (j % 2)),
        size = Math.min(95, h * 0.106, w * 0.13)
      const color = ['#ffe099', '#ff7251', '#8be2fe'][(j + (launch ? f.palette : 0)) % 3]
      const glow = ctx.createRadialGradient(x, y, 0, x, y, size)
      glow.addColorStop(0, color)
      glow.addColorStop(1, color + '00')
      ctx.fillStyle = glow
      ctx.globalAlpha = 0.34 * Math.exp(-p * 4)
      ctx.fillRect(x - size, y - size, size * 2, size * 2)
      ctx.strokeStyle = color
      ctx.lineCap = 'round'
      for (let i = 0; i < 56; i++) {
        const a = i * 2.39996 + j,
          r = size * (0.48 + 0.44 * Math.abs(Math.sin(i * 35.26))),
          fall = size * 0.34,
          tail = Math.max(0, p - 0.063 - (i % 3) * 0.024)
        ctx.globalAlpha = Math.max(0, 1 - p / 1.56) * (0.77 + 0.22 * Math.sin(23 * p + i))
        ctx.lineWidth = 1 + (i % 3) * 0.33
        ctx.beginPath()
        for (const age of [tail, p]) {
          const dist = r * (1 - Math.exp(-age * 3.1))
          ctx.lineTo(
            x + dist * Math.cos(a) + age * age * size * 0.1,
            y + dist * Math.sin(a) + fall * age * age,
          )
        }
        ctx.stroke()
      }
    }
  }
  ctx.restore()
}
