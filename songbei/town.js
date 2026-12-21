import { deflect } from './clearance.js'
import { barrierAt } from './barriers.js'
import { nearestRide, enterRide } from './fleet.js'
import { vaultStep } from './vault.js'
import { advanceArms } from './standoff.js'
import { stride, stepPose, resetMotion, getMotion } from './motion.js'
import { bounds, outdoor, roadDistance } from './outskirts.js'
import { topSpeed, wheel } from './garage.js'
import { followUp } from './family.js'
import { cityTalk } from './residents.js'
import { checkRiver, frozen, moor, sail, weather } from './seasons.js'
import { initLiving, tradeTick, skateTick, cars } from './living.js'
import { initNight, meals, garage } from './night.js'
import { initPolice, patrolTick } from './police.js'
import { encounter } from './encounters.js'
import { pins, buildings } from './addresses.js'
import { business, clock } from './clock.js'
import { initCity, broadcast, stopAt, report, story } from './radio.js'
import { alarm, endChase, impact, pursue } from './safety.js'
import { populate, reschedule, blocked, solid, taxi, walker, tickStreet, overlap } from './life.js'
export { pins }
export const roles = ['民警', '出租车司机', '机修工']
// Each clue is earned in the world. A wrong deduction leaves the case open.
export const stories = [
  [
    [
      0,
      '雪地里的失物',
      '文化宫散场，放映员老周说装着全班工钱的蓝布包没了。台阶上只有一道拖痕，通向录像厅。',
      '登记报案',
    ],
    [
      1,
      '借来的推车',
      '老板递来一本磁带租借簿。八点十分，穿棉大衣的送货员借走了独轮车，说是要给食杂店送汽水。',
      '记下口供',
    ],
    [
      2,
      '汽水箱底',
      '木箱卡着一块蓝布，车把上系着顺发修理部的牌子。店主说送货员一路都在找失主。',
      '封存物证',
    ],
    [
      3,
      '蓝布包的去向',
      '修车师傅打开寄存柜。包里的钱一分没少，布角破口与箱底的碎布吻合。有人报过失物吗？',
      '核对登记',
    ],
    [
      4,
      '写下结案意见',
      '值班簿上八点十五分有送货员的报失电话。结合现在的证据，应该如何处理？',
      '核实身份，归还失物',
      '以盗窃罪拘留送货员',
    ],
  ],
  [
    [5, '末班车以后', '南边来的旅客提着一兜冻梨，想去职工医院陪护。路滑，师傅慢点开。', '让乘客上车'],
    [6, '一碗热汤', '到医院了。护士说夜班的同事都没顾上吃饭，能再跑一趟吗？', '接下夜班订单'],
    [8, '韭菜鸡蛋馅', '老王把饭盒摞成一摞，用棉被仔细裹好。', '装车送往医院'],
    [6, '雪夜的灯', '白大褂们站在雪里等你。有人掏出两张十块钱，塞进了副驾驶的手套箱。', '交付热饭'],
  ],
  [
    [7, '车间停电', '老师傅拍了拍一台老电机。家属院锅炉的水泵停了，去顺发领一套轴承。', '接下检修单'],
    [3, '旧件换新', '师傅从油纸里找出轴承，又借你一把扳手。', '领走工具'],
    [11, '暖气回来了', '地下室的灯亮了，铁管里又有了水声。快回厂报平安。', '装好水泵'],
    [7, '交班', '夜班师傅往你手里塞了杯热茶。再过五分钟，交班的汽笛就响了。', '签字交班'],
  ],
]
export const sideJobs = [
  [10, 12, '最后一捆晚报', '给公交总站捎一捆晚报。', '报纸分到了末班车司机手里。'],
  [9, 4, '电话亭里的钱包', '把遗失的钱包送到派出所。', '失主赶了回来，连声道谢。'],
  [13, 8, '澡堂子的饭票', '替退休工人捎回一叠饭票。', '老王给工友们留了热菜。'],
]
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
export function begin(role) {
  const g = {
    role,
    x: 0,
    z: 0,
    angle: 0,
    cash: 18,
    rep: 0,
    heat: 0,
    step: 0,
    time: 0,
    walk: 0,
    drive: role === 1,
    car: role === 1 ? { x: 0, z: 0, angle: 0 } : { x: 3.46, z: -1.23, angle: -0.94 },
    used: [],
    jobs: [],
    job: null,
    patrol: null,
    crime: 0,
  }
  initCity(g)
  initLiving(g)
  cityTalk(g)
  followUp(g)
  checkRiver(g)
  initNight(g)
  initPolice(g)
  populate(g)
  return g
}
export const current = (g) => stories[g.role][g.step]
export const target = (g) =>
  g.job !== null
    ? sideJobs[g.job][1]
    : (current(g)?.[0] ?? sideJobs.find((_, i) => !g.jobs.includes(i))?.[0])
export function nearest(g) {
  if (g.inside) return buildings[g.inside.key].id
  const id = pins.findIndex((p) => dist(g, p) < 5.4)
  return id
}
export const walkable = outdoor
// Older saves can place the centre of a car on the doorstep. Project it back to the curb.
export function parkAtCurb(point) {
  if (Math.abs(point.x) > 80 || point.z < -80) return { x: point.x, z: point.z }
  const dx = point.x - Math.round(point.x / 40) * 40,
    dz = point.z - Math.round(point.z / 40) * 40
  const { x, z } = point
  if (Math.abs(dx) < Math.abs(dz)) return { x: x - dx + clamp(dx, -8, 8), z }
  return { x, z: z - dz + clamp(dz, -8, 8) }
}
// Preserve the direction of the parked car, and step out onto the open side.
export function changeSeat(g) {
  g.boarding = ''
  if (g.inside || g.block.boat || getMotion(g).vault) return false
  if (!g.drive) {
    const next = nearestRide(g)
    const switched = next !== g.car
    const result = enterRide(g, next)
    if (switched) g.boarding = result
    return !!result
  }
  g.speed = 0
  resetMotion(g)
  g.runup = 0
  // Prefer the sidewalk that faces the nearest doorway. Either door works if the other is blocked.
  const exits = []
  for (const side of [-1, 1])
    for (const along of [0, 0.92, -0.92]) {
      const x = g.x + Math.cos(g.angle) * side * 1.76 + Math.sin(g.angle) * along
      const z = g.z - Math.sin(g.angle) * side * 1.76 + Math.cos(g.angle) * along
      if (walkable(x, z) && !blocked(g, walker({ x, z }))) {
        const distance = Math.min(...buildings.map((b) => dist(b, { x, z }))) + Math.abs(along) * 0.31
        exits.push({ x, z, distance })
      }
    }
  const best = exits.sort((a, b) => a.distance - b.distance)[0]
  if (best) {
    Object.assign(g, { x: best.x, z: best.z, drive: false })
    return true
  }
  return false
}
// Swept in short substeps so even a slow render frame cannot skip a pedestrian.
export function update(g, dx, dz, dt, assist = false, input = null) {
  if (g.inside) return
  let result
  while (dt > 1e-8) {
    const h = Math.min(dt, 0.025)
    result = advance(g, dx, dz, h, assist, input)
    if (result) return result
    dt -= h
  }
}
export function waitUntil(g, h, daysAhead) {
  if (g.patrol || g.inside) return
  if (daysAhead != null && (!Number.isInteger(daysAhead) || daysAhead < 1 || daysAhead > 16)) return
  moor(g)
  g.minutes +=
    daysAhead == null
      ? (h * 60 - (g.minutes % 1440) + 1440) % 1440 || 1440
      : daysAhead * 1440 + h * 60 - (g.minutes % 1440)
  checkRiver(g)
  if (!g.bulletin.taken && g.minutes >= g.bulletin.until) broadcast(g)
  g.meeting = null
  g.nextMeeting = g.minutes + 10
  g.contact = ''
  cityTalk(g)
  followUp(g)
  tradeTick(g)
  reschedule(g)
  g.runup = 0
  return '街钟指向 ' + clock(g)
}
export function surrender(g) {
  if (!g.patrol) return
  const msg = endChase(g, true)
  restoreStreet(g)
  return msg
}
function advance(g, dx, dz, dt, assist, input) {
  g.time += dt
  advanceArms(g, dt, walkable)
  g.minutes += dt * 2
  const warning = checkRiver(g)
  if (warning) return warning
  cityTalk(g)
  followUp(g)
  tradeTick(g)
  if (!g.bulletin.taken && g.minutes >= g.bulletin.until) broadcast(g)
  patrolTick(g, dt, !assist && (dx !== 0 || dz !== 0))
  tickStreet(g, dt, route, assist)
  if (g.block.boat) {
    sail(g, dx, dz, dt)
    return
  }
  encounter(g)
  const sky = g.drive ? weather(g) : ''
  const limit = g.drive ? topSpeed(g, sky === '雷雨', cars[g.block.car].speed) : 0
  const steering = input && g.drive ? wheel(g, input, dt, limit, sky) : null
  if (steering) ({ dx, dz } = steering)
  else if (g.gear) {
    g.speed = 0
    if (g.drive) resetMotion(g)
  }
  const manual = input && !g.drive && !assist
  const vaulting = !g.drive && vaultStep(g, dx, dz, dt, manual ? input : null)
  if (!vaulting && manual) ({ dx, dz } = stride(g, dx, dz, dt, input, g.z >= 128))
  const n = vaulting ? 0 : Math.hypot(dx, dz)
  if (n <= 0.01 && !g.drive && !vaulting) stepPose(g, 0, dt, manual)
  g.contact = ''
  if (n <= 0.01 || assist) g.runup = 0
  if (n > 0.01) {
    const x = g.x,
      z = g.z,
      len =
        dt *
        (manual
          ? n
          : g.drive
            ? steering
              ? n
              : limit
            : g.hp < 40
              ? 4
              : g.hp < 70
                ? 6
                : g.z >= 128
                  ? 11.6
                  : 7.6 * (g.gear?.wear.coat === 'wind' ? 1.22 : 1) * (g.gear?.rush > g.time ? 1.32 : 1))
    const angle = steering?.yaw ?? Math.atan2(dx, dz)
    const obstructed = (u, v, yaw) => {
      if (v >= 128 && !frozen(g)) return '江岸 · 生活簿可坐船'
      if (!walkable(u, v, g.drive)) return '街道边界'
      const body = g.drive ? taxi({ x: u, z: v }, yaw) : walker({ x: u, z: v })
      return blocked(g, body)
    }
    const tryMove = (u, v) => {
      const obstacle = obstructed(u, v, angle)
      if (obstacle) {
        g.contact = obstacle
        return false
      }
      g.x = u
      g.z = v
      g.angle = angle
      return true
    }
    // Stop at a turn before steering to the next waypoint. Overshooting a
    // corner can strand a car on the wrong side of a curb or brick wall.
    const travel = assist ? Math.min(len, n) : len
    const u = x + (dx * travel) / n,
      v = z + (dz * travel) / n
    let collision
    if (!tryMove(u, v)) {
      if (steering) collision = deflect(g, u - x, v - z, dt, obstructed, angle)
      else {
        if (dx && dz && !tryMove(u, z)) tryMove(x, v)
        if (manual) {
          const pose = getMotion(g)
          if (g.x === x) pose.vx = 0
          if (g.z === z) pose.vz = 0
        }
      }
    }
    if (!g.drive) g.angle = angle
    const moved = Math.hypot(g.x - x, g.z - z)
    if (!g.drive) stepPose(g, moved, dt, manual)
    g.walk += moved
    if (!moved && g.contact && !assist) {
      const msg = impact(g, g.drive ? taxi({ x: u, z: v }, angle) : walker({ x: u, z: v }), collision)
      g.runup = 0
      if (msg) {
        if (!g.drive) restoreStreet(g)
        return msg
      }
    }
    g.runup = assist ? 0 : (g.runup || 0) + moved
  }
  const result = skateTick(g, dt)
  if (result) return result
  if (g.drive) Object.assign(g.car, { x: g.x, z: g.z, angle: g.angle })
  if (g.patrol) {
    const msg = pursue(g, dt, walkable)
    if (msg) {
      restoreStreet(g)
      return msg
    }
  }
}
const venues = pins.map((_, i) => buildings.find((b) => b.id === i))
export function choices(g, id) {
  if (id < 0 || !venues[id] || g.heat) return []
  const out = [],
    task = current(g),
    side = sideJobs.findIndex((q) => q[0] === id)
  if (g.bulletin.taken && stopAt(g)[0] === id) {
    out.push(['电台 · ' + stopAt(g)[2], 'report'])
    if (g.bulletin.step === 1 && story(g).fork) out.push([story(g).fork[0], 'alternate'])
  }
  if (task && task[0] === id) {
    out.push([task[3], 'solve'])
    if (task[4]) out.push([task[4], 'wrong'])
  }
  if (g.job !== null && sideJobs[g.job][1] === id) out.push(['交付 · ' + sideJobs[g.job][2], 'deliver'])
  const store = business(g, venues[id])
  if (!store.open) {
    if (!g.inside) out.push(['等到 ' + store.start + ' 时开门', 'wait'])
    return out
  }
  if (id === 3 && g.condition < 100 && dist(g.car, pins[id]) < 7)
    out.push([
      garage(g) ? '长明灯 · 免费检修' : g.role === 2 ? '自己修车 · 免费' : '钣金检修 · 12 元，可减免',
      'repair',
    ])
  if (id === 6 && (g.hp < 100 || !g.kits)) out.push(['治疗并补充绷带 · 6 元，可减免', 'heal'])
  if (id === 8 && g.hp < 100 && (meals(g) || g.cash >= 3))
    out.push([meals(g) ? '夜班留饭 · 免费，健康 +25' : '吃碗热饺子 · 3 元，健康 +25', 'eat'])
  if (side >= 0 && !g.jobs.includes(side) && g.job === null) out.push([sideJobs[side][3], 'accept'])
  if (!g.inside && !g.used.includes(id))
    out.push(
      [(frozen(g) ? '帮忙扫雪' : '清扫门前') + ' · +3 元', 'help'],
      ['顺走零钱 · +15 元 / 触发追捕', 'steal'],
    )
  return out
}
export function action(g, id, op) {
  if (nearest(g) !== id || !choices(g, id).some((a) => a[1] === op)) return '请在地点旁选择可用行动'
  if (op === 'report' || op === 'alternate') return report(g, id, op === 'alternate')
  if (op === 'wait') return waitUntil(g, business(g, venues[id]).start)
  if (op === 'repair') {
    const price = garage(g) || g.role === 2 ? 0 : Math.min(g.cash, 12)
    g.cash -= price
    g.condition = 100
    return '车修好了，实付 ' + price + ' 元。'
  }
  if (op === 'heal') {
    const price = Math.min(g.cash, 6)
    g.cash -= price
    g.kits = Math.max(1, g.kits)
    g.hp = 100
    return '健康恢复，补好绷带。实付 ' + price + ' 元。'
  }
  if (op === 'eat') {
    g.hp = Math.min(100, g.hp + 25)
    if (!meals(g)) g.cash -= 3
    return '吃好了，身子暖和了。'
  }
  if (op === 'wrong') {
    g.rep--
    return '证据不足。箱底的碎布和报失时间都支持意外，重新核对案卷。'
  }
  if (op === 'solve') {
    if (g.role === 1 && !g.drive && !(g.inside && dist(g.car, pins[id]) < 6))
      return '先回到黄色出租车旁上车。'
    if (g.heat) return '先处理追捕，再继续任务。'
    g.step++
    g.rep += 2
    if (current(g)) return '下一站 · ' + pins[current(g)[0]].name
    g.cash += g.role === 1 ? 30 : 24
    return [
      '失物已归还，送货员洗清嫌疑。案件办结。',
      '夜班跑完了。车里还留着饺子香。',
      '暖气恢复，家属院亮起了一盏盏灯。',
    ][g.role]
  }
  if (op === 'accept') {
    g.job = sideJobs.findIndex((q) => q[0] === id)
    return '请去' + pins[target(g)].name
  }
  if (op === 'deliver') {
    const msg = sideJobs[g.job][4]
    g.cash += 9
    g.rep += 3
    g.jobs.push(g.job)
    g.job = null
    return msg
  }
  g.used.push(id)
  if (op === 'steal') {
    g.cash += 15
    g.rep -= 5
    alarm(g, 1, '顺走零钱')
    return '有人报了警，巡警正在追你！'
  }
  g.cash += 3
  g.rep += 1
  return '门口扫干净了，街坊记下了你的人情。'
}
// A one-metre grid leaves room to turn. Keep static clearance separate from moving traffic.
const { west, east, north, south } = bounds
const size = south - north + 1,
  cells = (east - west + 1) * size,
  encode = (x, z) => (x - west) * size + z - north
const decode = (i) => ({ x: Math.floor(i / size) + west, z: (i % size) + north })
const masks = [new Int8Array(cells), new Int8Array(cells)]
export function route(from, to, detour = false) {
  const drive = !!from.drive,
    mask = masks[+drive]
  // Store-to-store commuters stay in the city grid even when a curb is blocked.
  const inner = Math.abs(from.x) <= 80 && from.z >= -80 && Math.abs(to.x) <= 80 && to.z >= -80
  const start = encode(
    clamp(Math.round(from.x), west + 1, east - 1),
    clamp(Math.round(from.z), north + 1, south - 1),
  )
  // Closest reachable bay to the real entrance wins, even when a tree blocks the curb.
  const prev = new Int32Array(cells).fill(-1),
    queue = [start]
  prev[start] = start
  // Rasterize each moving obstacle once. Scanning every actor at every
  // grid point caused stalls when several commuters replanned together.
  if (detour || from.parked?.length) {
    const obstacles = detour ? [...from.people, ...from.traffic, ...(from.parked || [])] : from.parked
    for (const actor of obstacles) {
      if (actor.hidden) continue
      const reach = (actor.r || 2.55) + (drive ? 2.58 : 0.68)
      for (
        let x = Math.max(west + 1, Math.ceil(actor.x - reach));
        x <= Math.min(east - 1, actor.x + reach);
        x++
      )
        for (
          let z = Math.max(north + 1, Math.ceil(actor.z - reach));
          z <= Math.min(south - 1, actor.z + reach);
          z++
        ) {
          const k = encode(x, z)
          if (k !== start && overlap(walker({ x, z }, drive ? 2.58 : 0.68), actor)) prev[k] = -2
        }
    }
  }
  const parked = !drive && from.car ? taxi(from.car) : null
  let best = start,
    score = dist(decode(start), to)
  for (let i = 0; i < queue.length; i++) {
    const a = queue[i]
    if (score <= (drive ? 1 : 0)) break
    for (const delta of [1, -1, size, -size]) {
      const k = a + delta
      if (prev[k] !== -1) continue
      const p = decode(k)
      if (inner && (Math.abs(p.x) > 80 || p.z < -80)) continue
      const body = walker(p, drive ? 2.58 : 0.68)
      if (!mask[k]) {
        // The route grid samples every metre. At the junction of two curved
        // shoulders the midpoint may be off the road despite both ends being
        // legal. Keep half a cell of reserve along those shoulders.
        const outer = Math.abs(p.x) > 80 || p.z < -80
        const clear =
          drive && outer ? p.z < 126 && roadDistance(p.x, p.z) < 6.94 : walkable(p.x, p.z, drive)
        mask[k] = clear && !solid(body) ? 1 : -1
      }
      if (mask[k] < 0 || (p.z >= 128 && from.minutes != null && !frozen(from))) continue
      if (parked && dist(p, parked) < 4 && overlap(walker(p, 0.692), parked)) continue
      prev[k] = a
      queue.push(k)
      const d = dist(p, to)
      if (d < score) {
        best = k
        score = d
      }
    }
  }
  const path = []
  let delta = 0
  for (let a = best; a !== start; a = prev[a]) {
    if (a - prev[a] !== delta) path.unshift(decode(a))
    delta = a - prev[a]
  }
  return path
}

// Wait for crossing traffic, then route around obstacles that are still there.
export function follow(g, path, destination, dt) {
  while (path.length && dist(path[0], g) < 0.09) path.shift()
  const p = path[0],
    before = g.walk
  if (path.backUp > 0) {
    path.backUp -= dt
    const msg = update(g, path.rx, path.rz, dt, true)
    if (path.backUp <= 0) {
      const next = route(g, destination, true)
      path.splice(
        0,
        path.length,
        ...(next.length && dist(next.at(-1), destination) < 3.65 ? next : route(g, destination)),
      )
    }
    return msg
  }
  const msg = update(g, p ? p.x - g.x : 0, p ? p.z - g.z : 0, dt, destination.activity ? 'outing' : true)
  if (!p || msg) return msg
  if (g.walk - before > 0.05 && path.wait === 0) path.attempts = 0
  // A slower person ahead can allow tiny steps each frame. Accumulate
  // time lost to them so the route passes them instead of following in line.
  const waited = path.wait || 0
  path.wait = g.drive
    ? g.walk - before < 0.001
      ? waited + dt
      : 0
    : Math.max(0, waited + (g.walk - before < dt * 2.8 ? dt : -dt))
  if (path.wait > 0.38) {
    const next = route(g, destination, true)
    path.wait = 0
    path.attempts = (path.attempts || 0) + 1
    if (next.length && dist(next.at(-1), destination) < 3.65) path.splice(0, path.length, ...next)
    if ((g.drive || destination.activity) && path.attempts % 3 === 2) {
      path.rx = -Math.sin(g.angle)
      path.rz = -Math.cos(g.angle)
      path.backUp = 0.34
    }
    if (path.attempts > 12) {
      path.length = 0
      return '前面堵住了，挪开一点再试。'
    }
  }
}

// The first version had no street furniture or traffic in its saves.
// Find the closest free location only when a saved position has become occupied.
export function restoreStreet(g) {
  if (getMotion(g).vault) resetMotion(g)
  function relocate(p, driving, ignore) {
    const open = (x, z) => {
      const body = driving ? taxi({ x, z }, p.angle ?? 0) : walker({ x, z })
      return walkable(x, z, driving) && !blocked(g, body, ignore)
    }
    if (open(p.x, p.z)) return
    for (let radius = 0.5; radius < 16; radius += 0.5)
      for (let i = 0; i < 24; i++) {
        const x = p.x + radius * Math.cos((i * Math.PI) / 12),
          z = p.z + radius * Math.sin((i * Math.PI) / 12)
        if (open(x, z)) {
          p.x = x
          p.z = z
          return
        }
      }
  }
  if (!g.people) {
    Object.assign(g.car, parkAtCurb(g.car))
    if (g.drive) Object.assign(g, parkAtCurb(g))
  }
  initCity(g)
  initLiving(g)
  cityTalk(g)
  followUp(g)
  checkRiver(g)
  initNight(g)
  initPolice(g)
  populate(g)
  // A pedestrian saved in a newly fenced spot cannot replan from inside
  // the fence. Free the old position before relocating any occupied car.
  for (const n of g.people) {
    if (barrierAt(n.x, n.z) && solid(walker(n))) {
      relocate(n, false, n)
      n.path = null
    }
  }
  if (g.drive) {
    relocate(g, true, g.car)
    Object.assign(g.car, { x: g.x, z: g.z, angle: g.angle })
  } else {
    relocate(g.car, true, g.car)
    relocate(g, false)
  }
  g.contact = ''
}

// Optional steering help. The player still controls the stop signal and
// can take the wheel at any time. Reuse the regular traffic-aware route.
export function tailSuspect(g, dt) {
  const d = g.duty,
    c = d?.fugitive
  if (!g.drive || !c || d.phase !== 'chase') return update(g, 0, 0, dt)
  if (dist(g, c) < 6.4) return update(g, 0, 0, dt, true)
  if (g.time >= d.nextRoute || !d.route?.length) {
    d.nextRoute = g.time + 0.55
    d.route = route(g, { x: Math.round(c.x), z: Math.round(c.z) }, true)
    if (!d.route.length) d.route = [{ x: c.x, z: c.z }]
  }
  return follow(g, d.route, c, dt)
}
