import { walkAlong, streetPoses } from './curb.js'
import { weather } from './seasons.js'
import { barriers } from './barriers.js'
import { getMotion } from './motion.js'
import { roadVelocity, coast, span } from './crash.js'
import { outdoor } from './outskirts.js'
import { identityFor } from './vehicles.js'
import { note, gathering, commute } from './residents.js'
import { remember, vehicle } from './living.js'
import { buildings, busStop, streetLamp, oldTownCount } from './addresses.js'
import { routine } from './clock.js'

const trades = [
  ['送报员', '今晚的报纸印晚了。我得赶在夜班下工前跑完这条街。', '晚报'],
  ['电工', '大雪压弯了线。你看，家属院最上头那扇窗终于亮了。', '保险丝'],
  ['食堂师傅', '夜班的工人吃饭晚，酸菜馅儿得等人快到了再下锅。', '饭盒'],
  ['售票员', '我这一兜子硬币，跑两步就跟敲锣似的。', '月票'],
  ['纺织工', '这双棉手套是我拿厂里剩的毛线织的，挡风。', '手套'],
  ['邮递员', '快过年了，手里这封信绕了半个中国才到。', '家书'],
  ['修鞋匠', '鞋跟打滑就来找我，钉两块胶皮，开春都磨不坏。', '鞋垫'],
  ['药房学徒', '来取药的大爷忘了带眼镜，我把用量全写成了大字。', '药包'],
  ['小学老师', '放假前孩子们画了座城，连烟囱上的白汽都画进去了。', '画册'],
  ['照相师傅', '雪越大，冲出来的相片越亮。小心别把底片折了。', '相片'],
  ['锅炉工', '暖气管子一响，我就知道这一炉煤烧透了。', '扳手'],
  ['放映员', '电影散场了，有个小孩还坐在前排等片尾曲。', '录像带'],
]
const names = '高宋姜曹梁谢关邱顾赵王孙钱彭史胡于邵曲周李石郑徐马秦田姚程苏唐杨郭汤吴韩'
const surnames = ['师傅', '姐', '叔', '哥']
export const identity = (n) => names[n.id] + surnames[n.id % 4]
export const trade = (n) => trades[n.id % trades.length]
export const parcelFor = (n) => buildings[(n.id * 17 + 33) % oldTownCount]
export function nearby(g) {
  if (g.drive || g.inside) return
  let near,
    d = 3.45
  for (const p of g.people) {
    if (p.hidden) continue
    const r = Math.hypot(g.x - p.x, g.z - p.z)
    if (r < 3.45 && (p.hurtUntil > g.minutes || g.meeting?.person === p.id)) return p
    if (r < d) {
      near = p
      d = r
    }
  }
  return near
}
export function converse(g, n, op) {
  if (!n || n.hidden || g.drive || g.inside || Math.hypot(n.x - g.x, n.z - g.z) > 3.5)
    return '走近一点再聊吧。'
  n.rest = 3
  n.angle = Math.atan2(g.x - n.x, g.z - n.z)
  if (op === 'accept' && g.delivery == null && !g.sent.includes(n.id)) {
    g.delivery = n.id
    return '收下' + trade(n)[2] + '，送到' + parcelFor(n).name + '室内。'
  }
  if (op === 'greet' && !g.met.includes(n.id)) {
    remember(g, n.id, 1)
    note(g, n.id, '相识', '还记得第一次在街上跟我打招呼吗？')
    g.rep++
    return identity(n) + '记住了你。人缘 +1'
  }
  return '路滑，慢点走！'
}
export function deliver(g) {
  if (g.delivery == null || g.inside?.key !== parcelFor({ id: g.delivery }).key) return '请送到约好的地方。'
  remember(g, g.delivery, 2)
  note(g, g.delivery, '送件', '那份' + trade({ id: g.delivery })[2] + '，多亏你帮忙送到了。')
  g.sent.push(g.delivery)
  g.delivery = null
  g.rep += 2
  g.cash += 8
  return '收件人签了字。跑腿费 +8 元，人缘 +2'
}

// People are discs. Vehicles use oriented rectangles measured to the bumpers.
export const taxi = (p, angle = p.angle ?? 0) => ({ x: p.x, z: p.z, angle, w: 1.02, l: 2.31 })
export const walker = (p, r = 0.4) => ({ x: p.x, z: p.z, r })
export function overlap(a, b) {
  const x = a.x - b.x,
    z = a.z - b.z
  if (a.r && b.r) return x * x + z * z < (a.r + b.r) ** 2
  if (a.r || b.r) {
    const box = a.r ? b : a,
      c = Math.cos(box.angle),
      s = Math.sin(box.angle)
    return (
      Math.max(0, Math.abs(x * c - z * s) - box.w) ** 2 +
        Math.max(0, Math.abs(x * s + z * c) - box.l) ** 2 <
      (a.r || b.r) ** 2
    )
  }
  if (Math.abs(x) > 8 || Math.abs(z) > 8) return false
  for (const q of [a, b]) {
    const c = Math.cos(q.angle),
      s = Math.sin(q.angle),
      p = q === a ? b : a
    if (Math.abs(x * c - z * s) >= q.w + span(p, c, -s) || Math.abs(x * s + z * c) >= q.l + span(p, s, c))
      return false
  }
  return true
}
const grid = new Map()
function cell(x, z) {
  return Math.floor(x / 6) * 100 + Math.floor(z / 6)
}
function obstacle(body) {
  const k = cell(body.x, body.z)
  if (!grid.has(k)) grid.set(k, [])
  grid.get(k).push(body)
}
for (const x of [-60, -20, 20, 60])
  for (const z of [-60, -20, 20, 60]) {
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2,
        c = Math.cos(a),
        s = Math.sin(a)
      const pos = (u, v) => ({ x: x + s * (12 + v) + c * u, z: z + c * (12 + v) - s * u })
      obstacle({ ...pos(streetLamp(x, z, i), 0), r: 0.16 })
      obstacle({ ...pos(7, -0.48), r: 0.17 })
      if (i % 2 === 0) obstacle({ ...pos(0, 0), r: 0.14 })
      if (!i && !(x === 60 && z === -20)) obstacle({ ...pos(1.129, -2.966), angle: -0.213, w: 1, l: 0.24 })
    }
  }
for (const b of buildings) {
  if (b.id >= 14) {
    for (const side of [-1, 1]) {
      obstacle({ x: b.x + side * 7.3, z: b.z + b.face, r: 0.1 })
      if (b.id === 16) obstacle({ x: b.x + side * 4.7, z: 90.6, angle: 0, w: 2.02, l: 0.85 })
    }
  }
  if (b.id === 0 || b.id === 5)
    for (const s of [-1, 1])
      for (const offset of [0.223, 0.45])
        obstacle({ x: b.x + s * offset * (b.big ? 16 : 8.097), z: b.z + 0.656, r: 0.32 })
  if (b.id === 9)
    for (const s of [-1, 1]) obstacle({ x: b.x + s * 1.706, z: b.z - 0.893, angle: 0, w: 0.71, l: 0.71 })
  if (b.id === 3) obstacle({ x: b.x - 2.486, z: b.z + 1, r: 0.5 })
}
for (const z of [10.86, -10.86, -29.14]) obstacle({ x: 12.8, z, angle: 0, w: 0.88, l: 0.36 })
for (const b of barriers) obstacle({ x: b.x, z: b.z, angle: 0, w: b.halfX, l: b.halfZ })
export function solid(body) {
  if (overlap(body, busStop)) return true
  const k = cell(body.x, body.z)
  for (let i = -100; i <= 100; i += 100)
    for (let j = -1; j <= 1; j++) {
      const list = grid.get(k + i + j)
      if (list) for (const b of list) if (overlap(body, b)) return true
    }
  return false
}
export function blocked(g, body, skip) {
  const fleeing = g.duty?.fugitive
  if (fleeing && skip !== fleeing && overlap(body, fleeing)) return '涉案车辆'
  if (solid(body)) return '路边设施'
  if (!g.drive && skip !== g.car && overlap(body, taxi(g.car))) return vehicle(g)
  if (g.parked) for (const b of g.parked) if (b !== skip && overlap(body, b)) return '路边车辆'
  for (const b of g.traffic) if (b !== skip && overlap(body, b)) return '来车'
  for (const b of g.people) if (!b.hidden && b !== skip && overlap(body, b)) return '行人'
  return ''
}
export function populate(g) {
  g.met ??= []
  g.sent ??= []
  g.visited ??= []
  g.memories ??= []
  if (g.people && g.traffic) return populateCars(g)
  g.people = []
  g.traffic = []
  const available = (b) => !blocked(g, b) && !overlap(g.drive ? taxi(g) : walker(g), b)
  for (let i = 0; i < 12; i++) {
    const horizontal = i % 2 === 0,
      dir = i % 4 < 2 ? 1 : -1
    const lane = (Math.floor(i / 4) - 1) * 40 + (horizontal ? -3 : 3) * dir
    for (let offset = 0; offset < 140; offset += 6) {
      const v = ((i * 37 + offset + 7) % 144) - 72
      const b = {
        ...taxi(
          { x: horizontal ? v : lane, z: horizontal ? lane : v },
          horizontal ? (dir * Math.PI) / 2 : dir > 0 ? 0 : Math.PI,
        ),
        horizontal,
        lane,
        dir,
        speed: 4.7 + (i % 4),
      }
      if (available(b)) {
        g.traffic.push(b)
        break
      }
    }
  }
  for (let i = 0; i < 36; i++) {
    const horizontal = i % 2 === 1,
      dir = i % 4 < 2 ? 1 : -1
    const lane = (Math.floor(((i + 4) % 12) / 4) - 1) * 40 + dir * 9.82
    for (let offset = 0; offset < 140; offset += 3) {
      const v = ((i * 31 + offset + 53) % 144) - 72
      const b = {
        id: i,
        x: horizontal ? v : lane,
        z: horizontal ? lane : v,
        r: 0.4,
        horizontal,
        dir,
        angle: 0,
        step: 0,
        rest: 0,
        wait: 0,
        lane,
      }
      const pair = !offset && gathering(g, i)
      if (pair) {
        const site = buildings.find((v) => v.id === pair.place)
        b.x = site.approach.x + (pair.a === i ? -1.44 : 1.44)
        b.z = site.approach.z
        b.angle = pair.a === i ? Math.PI / 2 : -Math.PI / 2
      }
      if (i === 0 && !offset)
        Object.assign(b, {
          x: g.drive ? -2.23 : 0.67,
          z: g.drive ? -1.74 : -2.58,
          angle: g.drive ? 0.87 : -0.275,
          rest: 14,
          lane: 9.82,
        })
      if (available(b)) {
        g.people.push(b)
        break
      }
    }
  }
  populateCars(g)
}
function populateCars(g) {
  for (const [i, b] of g.traffic.entries()) if (!b.style) Object.assign(b, identityFor(i))
  g.nextPlate ??= 40
  if (g.parked) return
  g.parked = []
  // Curb parking bays are outside the main lanes. Check each one against
  // pedestrians, furniture and the loaded player's car before spawning it.
  const bays = [
    [-6, 15, 2],
    [6, -15, 0],
    [34, 17, 0],
    [-34, -16, 2],
    [-46, -56, 0],
    [-74, 58, 2],
    [46, 57, 0],
    [74, -58, 2],
    [6, 60, 2],
    [34, 104, 0],
    [46, -20, 0],
    [-34, 59, 2],
  ]
  for (const [i, [x, z, dir]] of bays.entries()) {
    const b = { ...taxi({ x, z }, (dir * Math.PI) / 2), ...identityFor(i + 2, 20 + i) }
    if (free(g, b, b)) g.parked.push(b)
  }
}
function returnTraffic(g) {
  for (let i = (g.inbound?.length || 0) - 1; i >= 0; i--) {
    const incoming = g.inbound[i]
    if (incoming.after > g.time) continue
    const { horizontal, dir, lane, speed } = incoming
    const edge = dir === 1 ? -76 : horizontal ? 76 : 123
    const b = taxi(
      { x: horizontal ? edge : lane, z: horizontal ? lane : edge },
      horizontal ? (dir * Math.PI) / 2 : dir === 1 ? 0 : Math.PI,
    )
    if (Math.hypot(g.x - b.x, g.z - b.z) > 36 && free(g, b, b)) {
      g.traffic.push({ ...b, horizontal, dir, lane, speed, ...identityFor(g.nextPlate++) })
      g.inbound.splice(i, 1)
    }
  }
  // Recovered abandoned vehicles are removed out of view. An owned car,
  // including a damaged work vehicle, is never towed.
  for (let i = g.parked.length - 1; i >= 0; i--) {
    const b = g.parked[i]
    if (b.stolen && g.time - b.abandoned > 120 && Math.hypot(g.x - b.x, g.z - b.z) > 45)
      g.parked.splice(i, 1)
  }
}
function free(g, body, actor) {
  const flight = getMotion(g).vault
  if (flight && (overlap(body, flight.start) || overlap(body, flight.end))) return false
  return !blocked(g, body, actor) && !overlap(body, g.drive ? taxi(g) : walker(g))
}
// Witnesses first look towards a drawn weapon. A shot sends them running.
// They remember the incident once and replan from the place they reached.
function startled(g, n, dt) {
  if (
    n.hidden ||
    !g.arms ||
    (!g.arms.drawn && !g.patrol?.hostile && !(n.fleeUntil > g.time) && g.arms.shot == null)
  )
    return false
  const range = Math.hypot(g.x - n.x, g.z - n.z)
  const heard = g.time - g.arms.shot < 0.7
  const danger = heard || g.patrol?.hostile
  if ((danger && range < 15) || (g.arms.drawn && range < 5.6)) {
    if (heard && !(n.alertUntil > g.time)) {
      n.alertUntil = g.time + 65
      note(g, n.id, '街头', '那一声响过去，我跑掉了一只鞋。')
    }
    n.fleeUntil = Math.max(n.fleeUntil || 0, g.time + (danger ? 1.35 + 0.18 * (n.id % 5) : 0.44))
    n.fleeX = g.x
    n.fleeZ = g.z
    n.running = danger || n.running
  }
  if (!(n.fleeUntil > g.time)) {
    n.running = false
    return false
  }
  const yaw = Math.atan2(n.x - n.fleeX, n.z - n.fleeZ)
  const length = dt * (n.running ? 3.95 + 0.21 * (n.id % 5) : 1.83)
  n.path = null
  n.rest = 0.43
  for (const adjust of [0, 0.71, -0.71, 1.37, -1.37]) {
    const angle = yaw + (n.id % 2 ? -adjust : adjust)
    const next = walker({ x: n.x + length * Math.sin(angle), z: n.z + length * Math.cos(angle) })
    const edge = (v) => Math.abs(v - Math.round(v / 40) * 40)
    if (
      Math.abs(next.x) > 76 ||
      next.z < -76 ||
      next.z > 123 ||
      Math.min(edge(next.x), edge(next.z)) > 11.4 ||
      !free(g, next, n)
    )
      continue
    n.x = next.x
    n.z = next.z
    n.moving = true
    n.step += length
    n.angle = angle
    return true
  }
  n.angle = yaw + Math.PI
  return true
}
export function tickStreet(g, dt, route, assist = false) {
  if (!g.parked) populateCars(g)
  returnTraffic(g)
  const clear = (pose, body) => outdoor(pose.x, pose.z, true) && free(g, pose, body)
  for (const b of g.parked) coast(b, dt, clear)
  for (const b of g.traffic) {
    if (coast(b, dt, clear)) continue
    if (b.speed === 0 || b.crashed > g.time) {
      b.braking = true
      roadVelocity(b, dt)
      continue
    }
    const axis = b.horizontal ? 'x' : 'z'
    const cross = b.horizontal ? 'z' : 'x'
    b.lane ??= b[cross]
    // Merge towards the free side of the road before reaching a parked taxi.
    let lane = b.lane
    for (let i = g.drive ? 0 : -1; i < g.parked.length; i++) {
      const parked = i < 0 ? g.car : g.parked[i]
      const gap = Math.abs(parked[axis] - b[axis])
      if (gap >= 18 || Math.abs(parked[cross] - lane) > 4) continue
      const reach = span(i < 0 ? taxi(parked) : parked, b.horizontal ? 0 : 1, b.horizontal ? 1 : 0) + 1.24
      const centre = Math.round(lane / 40) * 40
      const side = Math.sign(lane - centre)
      const outer = parked[cross] + reach * side
      const inner = parked[cross] - reach * side
      if (Math.abs(parked[cross] - lane) < reach) {
        const pass = Math.abs(outer - centre) < 7.33 ? outer : inner
        lane += (pass - lane) * Math.min(1, (18 - gap) / 10)
      }
    }
    const offset = Math.max(-dt * 3, Math.min(dt * 3, lane - b[cross]))
    const next = { ...b, [axis]: b[axis] + b.dir * dt * b.speed, [cross]: b[cross] + offset }
    const far = b.horizontal ? 77 : 125
    if (next[axis] > far) next[axis] = -77
    if (next[axis] < -77) next[axis] = far
    const nose = { ...next, [axis]: next[axis] + b.dir * 1.62 }
    b.braking = !free(g, next, b) || !free(g, nose, b)
    roadVelocity(b, dt)
    if (!b.braking) {
      // Rejoin the traffic lane smoothly once the driver has recovered.
      const target = b.horizontal ? b.dir * Math.PI * 0.5 : b.dir < 0 ? Math.PI : 0
      const diff = Math.atan2(Math.sin(target - b.angle), Math.cos(target - b.angle))
      if (Math.abs(diff) > 1e-6) {
        const angle = b.angle + Math.sign(diff) * Math.min(dt * 1.8, Math.abs(diff))
        if (free(g, { ...next, angle }, b)) b.angle = angle
      }
      b[axis] = next[axis]
      b[cross] = next[cross]
    } else if (offset && free(g, { ...b, [cross]: next[cross] }, b)) b[cross] = next[cross]
  }
  const rainy = weather(g).endsWith('雨')
  for (const n of g.people) {
    n.moving = false
    const stroll = walkAlong(g, n)
    if (n.hurtUntil > g.minutes) continue
    if (startled(g, n, dt)) continue
    // A pedestrian who sees a moving car coming has time to step aside.
    // A sudden turn, blocked pavement or an injured pedestrian can still cause an impact.
    if (g.drive && !n.hidden && Math.abs(g.speed) > 4) {
      const sx = Math.sin(g.angle),
        sz = Math.cos(g.angle)
      const dx = n.x - g.x,
        dz = n.z - g.z
      const ahead = (dx * sx + dz * sz) * Math.sign(g.speed)
      const side = dx * sz - dz * sx
      if (ahead > 0 && ahead < Math.min(14, 3 + Math.abs(g.speed) * 0.65) && Math.abs(side) < 1.88) {
        const offset = Math.sign(side || 1) * dt * 3.95
        const next = walker({ x: n.x + offset * sz, z: n.z - offset * sx })
        const edge = (v) => Math.abs(v - Math.round(v / 40) * 40)
        if (Math.min(edge(next.x), edge(next.z)) <= 11.4 && free(g, next, n)) {
          Object.assign(n, {
            x: next.x,
            z: next.z,
            moving: true,
            angle: Math.atan2(offset * sz, -offset * sx),
            path: null,
            step: n.step + Math.abs(offset),
            rest: 0.8,
          })
          continue
        }
      }
    }
    // Yield to sirens and leave room for auto-navigation on crowded market days.
    if (
      !n.hidden &&
      ((g.drive && g.duty?.signal) || (assist && (g.drive || g.z > 70 || assist === 'outing'))) &&
      Math.hypot(n.x - g.x, n.z - g.z) < (g.drive ? 5.4 : 1.65)
    ) {
      const yaw = Math.atan2(n.x - g.x, n.z - g.z)
      for (const turn of g.duty?.signal ? [0, 0.81, -0.81, 1.4, -1.4] : [1.21, -1.21, 0.81, -0.81, 0]) {
        const angle = yaw + turn
        const next = walker({
          x: n.x + Math.sin(angle) * dt * 3.5,
          z: n.z + Math.cos(angle) * dt * 3.5,
        })
        const edge = (v) => Math.abs(v - Math.round(v / 40) * 40)
        if (Math.min(edge(next.x), edge(next.z)) > 11.4 || !free(g, next, n)) continue
        Object.assign(n, {
          x: next.x,
          z: next.z,
          moving: true,
          angle,
          path: null,
          step: n.step + dt * 3.5,
        })
        n.rest = 0.7
        break
      }
      if (n.moving) continue
    }
    if (stroll?.wait) continue
    if (n.rest > 0) {
      n.rest -= dt
      continue
    }
    if (n.checkAt == null || g.minutes >= n.checkAt) {
      n.checkAt = g.minutes + 3
      const date = !stroll && !gathering(g, n.id) && commute(g, n)
      const plan = date
        ? {
            key: buildings.find((v) => v.id === date.place).key,
            indoors: false,
            approach: true,
            right: date.b === n.id,
          }
        : routine(n, g)
      if (
        n.plan?.key !== plan.key ||
        n.plan?.indoors !== plan.indoors ||
        n.plan?.approach !== plan.approach
      ) {
        n.plan = plan
        n.path = null
      }
    }
    if (n.hidden && n.at === n.plan.key && n.plan.indoors) continue
    if (n.hidden && !free(g, n, n)) continue
    n.hidden = false
    const date = !stroll && gathering(g, n.id)
    const dest = buildings[n.plan.key].approach
    const sideSeat = date ? date.b === n.id : n.plan.right
    const door = stroll
      ? stroll.door
      : date || n.plan.approach
        ? { ...dest, x: dest.x + (sideSeat ? 1.44 : -1.44) }
        : dest
    if (!stroll && Math.hypot(n.x - door.x, n.z - door.z) < 1.45) {
      n.at = n.plan.key
      n.hidden = n.plan.indoors
      n.rest = 1.5
      n.angle = date ? ((date.a === n.id ? 1 : -1) * Math.PI) / 2 : buildings[n.at].face > 0 ? Math.PI : 0
      continue
    }
    n.at = null
    if (stroll && n.path?.length && Math.hypot(n.path.at(-1).x - door.x, n.path.at(-1).z - door.z) > 1.5)
      n.path = null
    if (!n.path?.length) n.path = stroll ? [] : route(n, door)
    while (n.path.length && Math.hypot(n.x - n.path[0].x, n.z - n.path[0].z) < 0.26) n.path.shift()
    const goal = n.path[0] ?? door
    const heading = Math.atan2(goal.x - n.x, goal.z - n.z)
    const pace = dt * (stroll ? stroll.speed : (1.45 + (n.id % 5) * 0.14) * (rainy ? 1.27 : 1))
    const side = n.id % 2 ? 1 : -1
    for (const turn of [0, 0.86 * side, -0.86 * side, 1.48 * side, -1.48 * side]) {
      const angle = heading + turn
      const next = walker({ x: n.x + Math.sin(angle) * pace, z: n.z + Math.cos(angle) * pace })
      const edge = (v) => Math.abs(v - Math.round(v / 40) * 40)
      if (Math.min(edge(next.x), edge(next.z)) > 11.45 || !free(g, next, n)) continue
      n.angle = angle
      n.x = next.x
      n.z = next.z
      n.step += pace
      n.moving = true
      if (!turn) n.wait = 0
      else n.wait += dt
      break
    }
    if (!n.moving) n.wait += dt
    if (n.wait > 1.15) {
      n.path = route(
        {
          ...n,
          car: g.drive ? null : g.car,
          people: g.people.filter((other) => other !== n),
          traffic: g.traffic,
        },
        door,
        true,
      )
      n.wait = 0
      n.rest = 0.45
    }
  }
  streetPoses(g)
}

// A time jump skips the commute. Re-enter through the last door when the
// pavement is clear. A blocked exit must never spawn someone inside a car.
export function reschedule(g) {
  if (g.block) delete g.block.stroll
  for (const n of g.people) n.hidden = true
  for (const n of g.people) {
    n.plan = routine(n, g)
    delete n.emote
    delete n.pose
    n.running = false
    n.fleeUntil = 0
    n.path = null
    n.wait = n.rest = 0
    n.checkAt = g.minutes + 3
    n.hidden = true
    const date = gathering(g, n.id)
    n.at = n.plan.indoors || date ? n.plan.key : routine(n, { minutes: g.minutes + 1440 - 100 }).key
    const door = buildings[n.at].approach
    n.x = door.x
    n.z = door.z
    if (!n.plan.indoors) {
      for (const offset of [0, 1.12, -1.12, 2.24, -2.24, 3.36, -3.36]) {
        n.x = door.x + offset + (date ? (n.id === date.a ? -1.44 : 1.44) : 0)
        if (free(g, n, n)) {
          n.hidden = false
          break
        }
      }
    }
  }
}
