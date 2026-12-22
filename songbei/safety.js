import { barrierAt, skirtBarrier } from './barriers.js'
import { impound } from './vehicles.js'
import { outdoor } from './outskirts.js'
import { exchangeFire } from './standoff.js'
import { hurt as upset, note } from './residents.js'
import { overlap, taxi, blocked, walker } from './life.js'
import { buildings } from './addresses.js'

const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const street = (v) => Math.round(v / 40) * 40
const point = (a) => ({ x: a.x, z: a.z })

// Dispatch from a valid lane. A second unit approaches from the other end
// when possible, never appearing at the player's current position.
function dispatch(g, slot, delay, wantCar) {
  const row = Math.abs(street(g.z) - g.z)
  const col = Math.abs(street(g.x) - g.x)
  const along = col >= 11.5 || (row < 11.5 && Math.abs(Math.sin(g.angle)) > 0.707)
  const axis = along ? g.x : g.z
  const side = along ? g.z : g.x
  const dir = along ? Math.sin(g.angle) : Math.cos(g.angle)
  const sign = Math.abs(dir) > 0.4 ? -Math.sign(dir) : axis > 0 ? -1 : 1
  const aim = point(g)
  const unit = { arrival: g.time + delay, path: [aim], cruiser: false }
  // Curve-aware dispatch on the outer ring. Prefer a valid lane with an
  // unobstructed approach, then try a foot patrol on the riverside.
  if (Math.abs(g.x) > 76 || g.z < -76 || g.z > 124) {
    for (const car of wantCar ? [true, false] : [false]) {
      for (const range of [21 + 6 * slot, 17, 12, 8]) {
        for (let j = 0; j < 36; j++) {
          const a = g.angle + slot * 2.08 + ((j % 2 ? 1 : -1) * Math.ceil(j / 2) * Math.PI) / 18
          const x = g.x + Math.sin(a) * range,
            z = g.z + Math.cos(a) * range
          if (barrierAt(x, z) || !outdoor(x, z, car) || !clearLine({ x, z }, g, outdoor)) continue
          const angle = Math.atan2(g.x - x, g.z - z)
          if (car && blocked(g, taxi({ x, z }, angle))) continue
          return { ...unit, x, z, angle, cruiser: car }
        }
      }
    }
  }
  for (const turn of [1, -1]) {
    const offset = (20 + 7 * slot) * sign * (slot === 1 ? -1 : 1) * turn
    for (const lane of [0, 4, -4, 2, -2, 6, -6]) {
      const u = axis + offset,
        v = Math.min(120, Math.max(-76, street(side))) + lane
      const x = along ? u : v,
        z = along ? v : u
      if (Math.abs(x) >= 76 || z <= -76 || z >= 125 || barrierAt(x, z)) continue
      const angle = Math.atan2(g.x - x, g.z - z)
      Object.assign(unit, { x, z, angle })
      if (!wantCar) return unit
      if (!blocked(g, taxi(unit))) {
        unit.cruiser = true
        return unit
      }
    }
  }
  // A legacy save may have its player outside today's map. Keep coordinates finite.
  return Number.isFinite(unit.x) ? unit : { ...unit, x: g.x, z: g.z, angle: g.angle }
}

function reinforcements(g) {
  const p = g.patrol
  p.backup ??= []
  if (p.backup.length >= g.heat) p.backup.length = g.heat - 1
  while (p.backup.length < g.heat - 1) {
    const slot = p.backup.length + 1
    const delay = Math.max(0, p.arrival - g.time) + (slot === 1 ? 2.8 : 5.4)
    p.backup.push(dispatch(g, slot, delay, true))
  }
}

export function alarm(g, level, reason) {
  g.heat = Math.min(3, g.heat + level)
  g.crime = g.time
  const robbery = reason.endsWith('抢劫案')
  const delay = reason === '撞伤行人' ? 5 : reason === '交通事故' ? 1.6 : robbery ? 2.5 : 0
  g.patrol ??= dispatch(g, 0, delay, g.drive || robbery)
  const p = g.patrol
  p.dispatched = true
  // The grace period runs once per pursuit. Further offences cannot renew it.
  p.grace ??= g.time + [0, 5.4, 4.5, 4][g.heat]
  p.hold ??= 0
  p.lost = 0
  p.reason = reason
  reinforcements(g)
}

export const fine = (g) => 24 + 12 * g.heat
export function endChase(g, caught) {
  if (!g.patrol) return
  const { store, loot, witness } = g.patrol
  const price = Math.min(fine(g), g.cash)
  if (caught) {
    g.cash -= price
    Object.assign(g, { x: 26, z: -6, drive: false, runup: 0 })
  } else if (loot) g.cash += loot
  if (store != null) {
    const b = buildings[store]
    const result = caught ? '嫌疑人已归案。' : '搜寻结束，' + b.host + '仍心有余悸。'
    g.clippings.unshift(
      '第' +
        (Math.floor(g.minutes / 1440) + 1) +
        '天 · ' +
        b.name +
        '被抢\n' +
        b.address +
        '，' +
        (witness == null ? '店主报案。' : '有街坊目击。') +
        (caught || !loot ? '赃款全部追回。' : '损失 ' + loot + ' 元。') +
        result,
    )
    g.clippings.length = Math.min(10, g.clippings.length)
  }
  if (g.arms) {
    Object.assign(g.arms, {
      drawn: false,
      loadUntil: 0,
      reload: 0,
      lock: null,
      target: -1,
      messageUntil: 0,
    })
    g.traces = []
  }
  const recovered = caught && impound(g)
  if (caught) g.speed = 0
  g.heat = 0
  g.patrol = null
  if (caught)
    return (
      (recovered ? '涉案车辆已扣留。' : '') +
      (loot ? '赃款被追回。' : '') +
      '带回派出所，实缴 ' +
      price +
      ' 元。'
    )
  return '摆脱追捕。' + (loot ? '赃款 +' + loot + ' 元。' : '') + '街坊还记得这件事。'
}
export const searchTime = (g) => 4 + g.heat * 1.5

function clearLine(a, b, walkable) {
  const n = Math.ceil(distance(a, b))
  for (let i = 1; i < n; i++)
    if (!walkable(a.x + ((b.x - a.x) * i) / n, a.z + ((b.z - a.z) * i) / n)) return false
  return true
}

function beside(car, side, forward) {
  const c = Math.cos(car.angle),
    s = Math.sin(car.angle)
  return { x: car.x + side * c + forward * s, z: car.z + forward * c - side * s }
}
// Leave the cruiser at its actual stopping point. Prefer the forward door
// facing the player and retry next tick if both sides are obstructed.
export function dismount(g, p, walkable) {
  const car = { ...point(p), angle: p.angle ?? 0 }
  const options = []
  for (const side of [-1.68, 1.68])
    for (const offset of [1.6, 0.25, -1.6]) options.push(beside(car, side, offset))
  options.sort((a, b) => distance(a, g) - distance(b, g))
  options.push(beside(car, 0, 2.96), beside(car, 0, -2.96))
  const player = g.drive ? taxi(g) : walker(g)
  const exit = options.find((q) => {
    const body = walker(q)
    return walkable(q.x, q.z) && !overlap(body, player) && !blocked(g, body) && clearLine(p, q, walkable)
  })
  if (!exit) return false
  Object.assign(p, exit, { cruiser: false, parked: car })
  p.angle = Math.atan2(g.x - p.x, g.z - p.z)
  return true
}

function stepAround(car, p, next, walkable, step) {
  const c = Math.cos(car.angle),
    s = Math.sin(car.angle)
  const dx = p.x - car.x,
    dz = p.z - car.z
  const u = dx * c - dz * s,
    v = dx * s + dz * c
  const corners = []
  for (const side of [-1.68, 1.68])
    for (const depth of [-2.98, 2.98]) {
      if (u * Math.sign(side) < 1.42 && v * Math.sign(depth) < 2.71) continue
      const q = beside(car, side, depth)
      if (distance(q, p) > 0.38 && walkable(q.x, q.z)) corners.push(q)
    }
  const cost = (q) => distance(q, p) + distance(q, next)
  const q = corners.sort((a, b) => cost(a) - cost(b))[0]
  if (!q) return
  const f = Math.min(1, step / distance(q, p))
  const spot = { x: p.x + f * (q.x - p.x), z: p.z + f * (q.z - p.z) }
  if (walkable(spot.x, spot.z) && !overlap(walker(spot), taxi(car))) Object.assign(p, spot)
}

function chaseUnit(g, p, dt, walkable) {
  if (g.time < p.arrival) return { visible: false, close: false }
  if (p.restUntil > g.time) return { visible: false, close: false }
  if (p.restUntil) {
    p.health = 100
    p.restUntil = 0
    p.arms.down = false
  }
  let d = distance(g, p)
  let visible = d < 24 + g.heat * 2 && clearLine(p, g, walkable)
  if (
    visible &&
    p.cruiser &&
    d < 15 &&
    !g.drive &&
    (g.arms?.drawn || g.patrol.hostile) &&
    dismount(g, p, walkable)
  ) {
    d = distance(g, p)
    visible = clearLine(p, g, walkable)
  }
  if (exchangeFire(g, p, d, visible, walkable)) {
    p.path.length = 0
    return { visible, close: false }
  }
  if (visible) {
    // At low heat a following car tracks turns instead of cutting corners.
    // Losing sight leaves a finite trail rather than live GPS through walls.
    if (p.cruiser && g.heat < 3 && d >= 12 && p.path.length < 55) {
      if (distance(g, p.path.at(-1) || p) > 0.65) p.path.push(point(g))
    } else {
      const target = p.path[0] ?? (p.path[0] = {})
      Object.assign(target, point(g))
      p.path.length = 1
    }
  }
  const trail = p.path[0]
  if (!trail) return { visible, close: false }
  const next = skirtBarrier(p, trail) || trail
  const length = distance(p, next)
  p.angle = Math.atan2(next.x - p.x, next.z - p.z)
  if (p.cruiser && !g.drive && length < 8 && dismount(g, p, walkable)) return { visible, close: false }
  const radius = p.cruiser ? 5.2 : g.drive ? 2.95 : 1.75
  const close = visible && d < radius && next === trail && !barrierAt(g.x, g.z, 0)
  if (close && d < radius * 0.87) return { visible, close }
  const speed = p.cruiser ? 9.8 + g.heat * 1.1 : 4.95 + g.heat * 0.55
  const a = Math.min(1, (dt * speed) / Math.max(length, 0.001))
  const x = p.x + (next.x - p.x) * a,
    z = p.z + (next.z - p.z) * a
  if (!walkable(x, z)) {
    p.path.length = 0
    return { visible, close }
  }
  if (p.cruiser && (!walkable(x, z, true) || blocked(g, taxi({ x, z }, p.angle)))) {
    dismount(g, p, walkable)
    return { visible, close: false }
  }
  if (p.parked && overlap(walker({ x, z }, 0.01), { ...taxi(p.parked), w: 1.42, l: 2.71 })) {
    stepAround(p.parked, p, next, walkable, speed * dt)
    return { visible, close: false }
  }
  Object.assign(p, { x, z })
  if (a === 1 && next === trail) p.path.shift()
  return { visible, close }
}

export function pursue(g, dt, walkable) {
  const p = g.patrol
  // Saves from before the dispatcher used a single police unit.
  p.arrival ??= g.time
  p.path ??= [point(g)]
  reinforcements(g)
  if (g.time < p.arrival) return
  let { visible, close } = chaseUnit(g, p, dt, walkable)
  for (const unit of p.backup) {
    const status = chaseUnit(g, unit, dt, walkable)
    visible ||= status.visible
    close ||= status.close
  }
  if (g.hp === 0) {
    const result = endChase(g, true)
    Object.assign(g, { x: -14, z: 29, drive: false, hp: 65, runup: 0 })
    g.cash = Math.max(0, g.cash - 8)
    return result + '紧急送医，体力恢复至 65。'
  }
  // Sample displacement, including keyboard/route movement which may have no g.speed.
  const pace = p.lastSpot && dt > 0 ? distance(g, p.lastSpot) / dt : 0
  p.lastSpot = point(g)
  p.breaking = close && (g.drive ? pace > 3.4 : pace > 4.7)
  const canHold = close && !p.breaking && !(p.grace > g.time)
  const duration = (g.drive ? 4.2 : 3.6) - 0.32 * g.heat
  p.hold = Math.max(0, (p.hold || 0) + (canHold ? dt / duration : -dt * 0.86))
  if (p.hold >= 1) return endChase(g, true)
  p.lost = visible ? 0 : (p.lost || 0) + dt
  if (p.lost >= searchTime(g)) return endChase(g, false)
}
export function impact(g, body, collision) {
  if (g.contact === '涉案车辆') return
  if (!g.contact || g.time < g.safeUntil) return
  // Manual driving has an actual impulse. Legacy route controls only
  // report distance, so retain the approach-distance rule for those.
  if (collision ? collision.scrape : (g.runup || 0) < (g.drive ? 1.55 : 1.3)) return
  const human = g.contact === '行人'
  const other = g.contact === '来车' || g.contact === '路边车辆'
  if (!g.drive && !other) return
  if (!g.drive && !g.traffic.some((b) => overlap(body, b) && b.speed > 0)) return
  const hard = g.runup > 5
  g.hit = g.time
  g.safeUntil = g.time + 1.1
  let damage = g.drive ? (human ? 9 : other ? 29 : 22) + (hard ? 9 : 0) : 0
  let hurt = g.drive ? (human ? 0 : hard ? 18 : 8) : 24
  if (collision) {
    const dv = collision.delta
    damage = Math.max(1, Math.min(67, Math.round((dv - 1.4) * 3.2)))
    hurt = Math.max(0, Math.min(37, Math.round((dv - 5) * 1.85)))
  }
  if (g.gear?.wear?.motor === 'guard') damage = Math.ceil(damage / 2)
  if (g.gear?.wear?.coat === 'jacket') hurt = Math.ceil(hurt / 2)
  g.condition = Math.max(0, g.condition - damage)
  g.hp = Math.max(0, g.hp - hurt)
  if (human) {
    const n = g.people.find((n) => !n.hidden && overlap(n, body))
    if (n) {
      upset(g, n.id, '你开车撞伤了我，那天我连楼梯都上不去。')
      n.hurtUntil = g.minutes + 60
      n.moving = false
    }
    g.rep -= 5
    alarm(g, 2, '撞伤行人')
  } else if (other && g.drive) {
    g.rep -= 2
    alarm(g, 1, '交通事故')
    const b = collision?.b ?? [...g.traffic, ...(g.parked || [])].find((b) => overlap(b, body))
    if (b) {
      b.crashed = g.time + 6
      const loss = collision
        ? Math.max(1, Math.min(67, Math.round((collision.otherDelta - 1.4) * 3.2)))
        : hard
          ? 39
          : 23
      b.condition = Math.max(0, (b.condition ?? 100) - loss)
      if (b.own != null) g.block.garage[b.own] = b.condition
    }
  }
  if (!g.hp) {
    const caught = g.patrol ? endChase(g, true) : ''
    Object.assign(g, { x: -14, z: 29, drive: false, hp: 65, runup: 0 })
    g.cash = Math.max(0, g.cash - 8)
    return caught + '紧急送医，体力恢复至 65。'
  }
  return (
    (human ? '撞伤行人！下车可施救' : other ? '发生碰撞' : '撞上' + g.contact) +
    (damage ? ' · 车况 −' + damage : '') +
    (hurt ? ' · 健康 −' + hurt : '') +
    (g.heat ? ' · 巡警出动' : '')
  )
}
export function aid(g, n) {
  if (!n || g.drive || n.hidden || !(n.hurtUntil > g.minutes) || Math.hypot(n.x - g.x, n.z - g.z) > 3.5)
    return
  note(g, n.id, '救助', '你下车扶我去了路边，还打了急救电话。')
  n.hurtUntil = 0
  n.rest = 4
  g.rep += 2
  if (g.patrol?.reason === '撞伤行人') g.heat = Math.max(1, g.heat - 1)
  return '扶到路旁，联系急诊。人缘 +2，仍需承担事故责任。'
}
