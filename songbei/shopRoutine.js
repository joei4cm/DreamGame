// Keep the printed floor plan immutable. One set of live anchors per visit is
// shared by rendering, collision, tap routing and conversations.
import { fixtures } from './premises.js'
import { overlap, walker } from './life.js'
const visits = new WeakMap()
const pi = Math.PI
export function liveFixtures(b, room, p) {
  const base = fixtures(b, room)
  if (!base.driver) return base
  if (visits.has(p)) return visits.get(p)
  const live = { ...base }
  for (const [key, delay] of [
    ['host', 1.2],
    ['driver', 2.3],
    ['patron', 0.45],
  ]) {
    if (key === 'patron' && base.diner) continue
    const o = base[key]
    const state = p.shift?.[key]
    live[key] = {
      ...o,
      angle: o.angle ?? Math.atan2(-o.x, 2 - o.z),
      wait: delay,
      away: false,
      walk: 0,
      pace: 0,
      work: '',
    }
    if (
      state &&
      Number.isFinite(state.x) &&
      Number.isFinite(state.z) &&
      Number.isFinite(state.angle) &&
      Math.abs(state.x) < 4.54 &&
      Math.abs(state.z) < 3.54
    )
      Object.assign(live[key], { x: state.x, z: state.z, angle: state.angle, away: !!state.away, wait: 0 })
  }
  visits.set(p, live)
  return live
}
function face(o, dest, dt) {
  const delta = dest - o.angle
  const turn = Math.atan2(Math.sin(delta), Math.cos(delta))
  o.angle += Math.sign(turn) * Math.min(Math.abs(turn), 4.2 * dt)
  return Math.abs(turn) < 0.24
}
export function tendShop(b, room, p, dt, target, navigating) {
  const points = liveFixtures(b, room, p)
  if (!points.driver) return
  p.shift ??= {}
  const base = fixtures(b, room),
    side = Math.sign(base.host.x)
  const mechanic = b.kind === '车间',
    books = b.kind === '书店'
  // In the narrow east workshop aisle the customer must pass on the
  // inside of the tyres. Keep the door and the centre line clear.
  const stations = {
    host: [side * 2.64, -2.29, pi, books ? 'read' : mechanic ? 'work' : 'carry', 3.6],
    driver: [Math.sign(base.driver.x) * 3.25, base.driver.z, pi, '', 2.8],
    patron:
      side < 0
        ? [mechanic ? 1.02 : 0.77, 1.58, pi / 2, mechanic ? 'work' : books ? 'read' : 'carry', 3.9]
        : [-2.26, -0.68, pi, books ? 'read' : mechanic ? 'work' : 'carry', 4.3],
  }
  for (const key of ['host', 'driver', 'patron']) {
    const o = points[key],
      start = base[key]
    if (o === start) continue
    const [x, z, angle, task, delay] = stations[key]
    const dx = (o.away ? start.x : x) - o.x,
      dz = (o.away ? start.z : z) - o.z
    const dist = Math.hypot(dx, dz)
    const near = Math.hypot(p.x - o.x, p.z - o.z)
    const attending = o === target || near < 1.19
    let speed = 0
    o.work = ''
    if (attending) {
      face(o, Math.atan2(p.x - o.x, p.z - o.z), dt)
      if (!target && key === 'host' && !o.greeted) {
        o.greeting = (o.greeting || 0) + dt
        o.work = 'wave'
        if (o.greeting > 1.08) o.greeted = true
      }
    } else if (o.wait > 0) {
      o.wait -= dt
      if (face(o, o.away ? angle : (start.angle ?? Math.atan2(-o.x, 2.6 - o.z)), dt) && o.away) o.work = task
    } else if (!navigating && face(o, Math.atan2(dx, dz), dt)) {
      const length = Math.min(dist, dt * (key === 'host' ? 1.19 : 0.96))
      const step = length / Math.max(dist, 0.0001)
      const next = walker({ x: o.x + dx * step, z: o.z + dz * step }, o.r)
      if (
        ![...room.objects, points.host, points.driver, points.patron, points.diner, walker(p)].some(
          (other) => other && other !== o && overlap(next, other),
        )
      ) {
        o.x = next.x
        o.z = next.z
        o.walk += length
        speed = 1
        if (o.away && task === 'carry') o.work = task
        if (dist <= length + 0.001) {
          o.away = !o.away
          o.wait = o.away ? delay : delay * 0.73
        }
      } else o.wait = 0.3
    }
    // Persist poses only. Neither an in-progress conversation nor a click
    // target should be resurrected when a player loads inside a shop.
    const state = (p.shift[key] ??= {})
    state.x = o.x
    state.z = o.z
    state.angle = o.angle
    state.away = o.away
    o.pace += (speed - o.pace) * (1 - Math.exp(-dt * 15))
  }
}
