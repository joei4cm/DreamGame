import { hurt as upset, note } from './residents.js'
import { overlap, taxi, blocked } from './life.js'

export function alarm(g, level, reason) {
  g.heat = Math.min(3, g.heat + level)
  g.crime = g.time
  const row = Math.abs(Math.round(g.z / 40) * 40 - g.z)
  const col = Math.abs(Math.round(g.x / 40) * 40 - g.x)
  const along = col >= 11.5 || (row < 11.5 && Math.abs(Math.sin(g.angle)) > 0.707)
  const v = along ? g.x : g.z
  // Start behind a moving car where possible, inside the street bounds.
  const dir = along ? Math.sin(g.angle) : Math.cos(g.angle)
  const sign =
    Math.abs(dir) > 0.4 && Math.abs(v - 20 * Math.sign(dir)) < 76 ? -Math.sign(dir) : v > 0 ? -1 : 1
  g.patrol ??= {
    x: g.x + (along ? 20 * sign : 0),
    z: g.z + (along ? 0 : 20 * sign),
    path: [{ x: g.x, z: g.z }],
  }
  const p = g.patrol
  Object.assign(p, { lost: 0, reason })
  if (!p.dispatched) {
    p.dispatched = true
    p.arrival = g.time + (reason === '撞伤行人' ? 5 : reason === '交通事故' ? 1.6 : 0)
    p.angle = Math.atan2(g.x - p.x, g.z - p.z)
    p.cruiser = g.drive && !blocked(g, taxi(p))
  }
}
export const fine = (g) => 24 + 12 * g.heat
export function endChase(g, caught) {
  const price = Math.min(fine(g), g.cash)
  if (caught) {
    g.cash -= price
    Object.assign(g, { x: 26, z: -6, drive: false, runup: 0 })
  }
  g.heat = 0
  g.patrol = null
  return caught ? '带回派出所，实缴 ' + price + ' 元。' : '摆脱追捕。街坊还记得这件事。'
}
export const searchTime = (g) => 4 + g.heat * 1.5
export function pursue(g, dt, walkable) {
  const p = g.patrol
  if (g.time < p.arrival) return
  const dx = g.x - p.x,
    dz = g.z - p.z,
    d = Math.hypot(dx, dz)
  if (d < (g.drive ? (p.cruiser ? 4.7 : 2.65) : 1.7)) return endChase(g, true)
  let visible = d < 24 + g.heat * 2
  for (let i = 1; visible && i < d; i++) visible = walkable(p.x + (dx * i) / d, p.z + (dz * i) / d)
  if (!visible) {
    p.lost = (p.lost || 0) + dt
    if (p.lost >= searchTime(g)) return endChase(g, false)
  } else {
    p.lost = 0
    const last = p.path.at(-1) || p
    if (Math.hypot(g.x - last.x, g.z - last.z) > 0.65) p.path.push({ x: g.x, z: g.z })
    // Cut across open intersections, but do not continue tracking through walls.
    if (d < 12 || p.path.length > 55) p.path = [{ x: g.x, z: g.z }]
  }
  if (p.cruiser && !g.drive && d < 10) p.cruiser = false
  const next = p.path[0]
  if (!next) return
  const l = Math.hypot(next.x - p.x, next.z - p.z)
  const speed = (p.cruiser ? 10.5 : 5.75) + g.heat * 1.05
  const a = Math.min(1, (dt * speed) / Math.max(l, 0.001))
  p.angle = Math.atan2(next.x - p.x, next.z - p.z)
  if (p.cruiser) {
    const body = taxi({ x: p.x + (next.x - p.x) * a, z: p.z + (next.z - p.z) * a }, p.angle)
    if (!walkable(body.x, body.z, true) || blocked(g, body)) p.cruiser = false
  }
  p.x += (next.x - p.x) * a
  p.z += (next.z - p.z) * a
  if (a === 1) p.path.shift()
}
export function impact(g, body) {
  if (g.contact === '涉案车辆') return
  if (!g.contact || (g.runup || 0) < (g.drive ? 1.55 : 1.3) || g.time < g.safeUntil) return
  const human = g.contact === '行人'
  const other = g.contact === '来车'
  if (!g.drive && !other) return
  if (!g.drive && !g.traffic.some((b) => overlap(body, b) && b.speed > 0)) return
  const hard = g.runup > 5
  g.hit = g.time
  g.safeUntil = g.time + 1.1
  const damage = g.drive ? (human ? 9 : other ? 29 : 22) + (hard ? 9 : 0) : 0
  const hurt = g.drive ? (human ? 0 : hard ? 18 : 8) : 24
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
    const b = g.traffic.find((b) => overlap(b, body))
    if (b) b.crashed = g.time + 6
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
  if (
    !n ||
    g.drive ||
    n.hidden ||
    !(n.hurtUntil > g.minutes) ||
    Math.hypot(n.x - g.x, n.z - g.z) > 3.5
  )
    return
  note(g, n.id, '救助', '你下车扶我去了路边，还打了急救电话。')
  n.hurtUntil = 0
  n.rest = 4
  g.rep += 2
  if (g.patrol?.reason === '撞伤行人') g.heat = Math.max(1, g.heat - 1)
  return '扶到路旁，联系急诊。人缘 +2，仍需承担事故责任。'
}
