// A short animation drives both the trajectory and the character pose. Only
// ordinary street coordinates are saved, so older saves use restoreStreet.
import { barriers } from './barriers.js'
import { blocked, overlap, taxi, walker } from './life.js'
import { outdoor } from './outskirts.js'
import { getMotion } from './motion.js'

const label = { wall: '翻过矮墙', rail: '跨过护栏', timber: '翻过木栏' }
function occupied(g, body) {
  if (blocked(g, body)) return true
  if (!g.patrol) return false
  return [g.patrol, ...(g.patrol.backup ?? [])].some((unit) => {
    if (unit.arrival > g.time) return false
    return (
      overlap(body, unit.cruiser ? taxi(unit) : walker(unit)) ||
      (unit.parked && overlap(body, taxi(unit.parked)))
    )
  })
}
function approach(g, dx, dz) {
  if (g.inside || g.drive || g.block.boat || g.hp <= 0) return
  for (const b of barriers) {
    const axis = b.across ? 'z' : 'x',
      along = b.across ? 'x' : 'z'
    const reach = b[axis] - g[axis],
      distance = Math.abs(reach)
    if (distance > 1.54 || distance < 0.42 || Math.abs(g[along] - b[along]) > 2.43) continue
    const dir = Math.sign(reach)
    const speed = Math.hypot(dx, dz)
    const forward =
      speed > 0.1 ? (b.across ? dz : dx) / speed : b.across ? Math.cos(g.angle) : Math.sin(g.angle)
    if (forward * dir < 0.55) continue
    const end = { x: g.x, z: g.z }
    end[axis] = b[axis] + dir * 1.16
    // Check the whole downstroke. An occupied far curb is never a valid shortcut.
    const clear = [0.82, 1.16].every((k) => {
      const p = { ...end, [axis]: b[axis] + dir * k }
      return outdoor(p.x, p.z) && !occupied(g, walker(p, 0.48))
    })
    return { b, axis, dir, end, clear, distance }
  }
}
export function vaultHint(g) {
  const m = getMotion(g)
  if (m.vault || m.height || m.landing > 0.6) return ''
  const p = approach(g, 0, 0)
  return p ? (p.clear ? label[p.b.kind] : '落点被挡') : ''
}
function begin(g, p, m) {
  const { b, axis, dir, distance, end } = p
  g.angle = b.across ? (dir === 1 ? 0 : Math.PI) : (dir * Math.PI) / 2
  m.vx = m.vz = m.vertical = m.landing = 0
  m.takeoff++
  m.vault = {
    phase: 0,
    side: dir,
    axis,
    dir,
    height: b.height,
    reach: distance,
    duration: 0.57 + distance * 0.095 + b.height * 0.08,
    start: walker(g),
    end: walker(end),
    wall: b[axis],
    distance,
  }
  g.contact = ''
  g.runup = 0
}
function finish(m) {
  m.height = 0
  m.landing = 1
  m.touchdown++
  m.vault = null
}
export function vaultStep(g, dx, dz, h, input) {
  const m = getMotion(g)
  if (!m.vault) {
    if (!input?.jump || m.hold || m.height || m.vertical || m.landing > 0.6) return false
    const p = approach(g, dx, dz)
    if (!p) return false
    if (!p.clear) {
      // Do not turn a refused vault into a normal jump inside the fence.
      m.hold = true
      return false
    }
    begin(g, p, m)
  }
  const v = m.vault
  m.hold = !!input?.jump
  // Teleports (hospital, arrest, etc.) must never snap the player back.
  if (Math.hypot(g.x - v.start.x, g.z - v.start.z) > 3) {
    finish(m)
    return false
  }
  const u = (v.phase = Math.min(1, v.phase + h / v.duration))
  const former = g[v.axis]
  // Ease each half independently so the hand always plants at phase 0.5.
  const x = 1 - Math.cos(Math.PI * u)
  v.reach = (1 - x) * (u < 0.5 ? v.distance : 1.16)
  g[v.axis] = v.wall - v.dir * v.reach
  g.walk += Math.abs(g[v.axis] - former)
  m.height = (v.height - 0.214) * Math.sin(Math.PI * u) ** 1.17
  m.pace *= Math.exp(-8 * h)
  if (u === 1) {
    // A scripted vehicle can appear after takeoff. Moving pedestrians and
    // traffic normally respect both reserved points in life.free.
    if (occupied(g, v.end)) {
      g.x = v.start.x
      g.z = v.start.z
    }
    finish(m)
  }
  return true
}
