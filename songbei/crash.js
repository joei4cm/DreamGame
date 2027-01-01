// Planar rigid bodies. We retain the street's existing metre-sized oriented
// boxes for consistent collision, navigation and line-of-sight queries.
// Kinetic state is transient. Saving a knocked car preserves its displaced
// position, orientation and damage, never a stale velocity after a load.
import { getMotion } from './motion.js'
import { driverMass, mass, vehicleContact } from './chassis.js'
const { abs, min, max, hypot, cos, sin } = Math
const clamp = (n, bound) => max(-bound, min(bound, n))
const bodies = new WeakMap()
const recoil = new WeakMap()

// A stopped car's springs still settle. Keep recoil independent of the
// traffic controller, which can resume braking immediately after impact.
export function bodyRecoil(car, time) {
  const motion = recoil.get(car)
  if (!motion || time < motion.time || time - motion.time > 1.15) return null
  const age = time - motion.time
  const pulse = Math.exp(-4.35 * age) * Math.sin(age * 14)
  return {
    pitch: motion.pitch * pulse,
    roll: motion.roll * pulse,
    impact: motion.impact * Math.max(0, 1 - age * 3.4),
  }
}

// Select the last separating axis crossed during this integration step.
// Merely picking the smallest penetration can swap front and side at a corner.
export function span(b, x, z) {
  const c = cos(b.angle),
    s = sin(b.angle)
  return abs(x * c - z * s) * b.w + abs(x * s + z * c) * b.l
}
export function manifold(a, b, before) {
  let nx,
    nz,
    first = -Infinity
  for (const obj of [a, b]) {
    const c = cos(obj.angle),
      s = sin(obj.angle)
    for (const [x, z] of [
      [c, -s],
      [s, c],
    ]) {
      const center = (a.x - b.x) * x + (a.z - b.z) * z
      const depth = span(a, x, z) + span(b, x, z) - abs(center)
      if (depth <= 0) return
      const gap = abs((before.x - b.x) * x + (before.z - b.z) * z) - span(before, x, z) - span(b, x, z)
      const t = gap >= 0 ? gap / (gap + depth) : -depth - 1
      if (t > first) {
        first = t
        nx = x * Math.sign(center || 1)
        nz = z * Math.sign(center || 1)
      }
    }
  }
  // The overlapping part of the opposing faces determines the lever arm.
  const offset = (b.x - a.x) * nz - (b.z - a.z) * nx
  const ta = span(a, nz, -nx),
    tb = span(b, nz, -nx)
  const lever = (max(-ta, offset - tb) + min(ta, offset + tb)) * 0.5
  const reach = span(a, nx, nz)
  return {
    nx,
    nz,
    x: a.x + lever * nz - reach * nx,
    z: a.z - lever * nx - reach * nz,
    lever,
    other: lever - offset,
  }
}

// Estimate the closing velocity of a yielding driver, even when the last
// discrete movement was vetoed to keep the traffic grid overlap-free.
export function roadVelocity(b, dt) {
  const old = bodies.get(b)
  const speed = b.braking ? max(0, (old?.speed ?? b.speed) - dt * 17) : b.speed
  const v = speed * b.dir
  bodies.set(b, { speed, vx: b.horizontal ? v : 0, vz: b.horizontal ? 0 : v })
}

// Move an impacted NPC only through verified free poses. Drift parallel to
// a wall can continue, but secondary impacts never teleport or tunnel.
export function coast(b, dt, free) {
  const state = bodies.get(b)
  if (!state?.coast) return false
  if (dt <= 0) return true
  // Subdivide by the fastest corner, not just centre speed. Previously
  // truncating the time here made a fast or spinning car travel less far
  // at lower frame rates. Roll along the wheel axis, scrub across it.
  let remaining = dt
  while (remaining > 1e-7) {
    const { vx, vz, spin } = state
    const speed = hypot(vx, vz)
    const h = min(remaining, 0.025, 0.29 / max(0.1, speed + 2.55 * abs(spin)))
    remaining -= h
    const s = sin(b.angle),
      c = cos(b.angle)
    const along = vx * s + vz * c
    const across = vx * c - vz * s
    const scale = max(0, 1 - (h * state.drag) / max(speed, 1e-6))
    const slide = across * scale * Math.exp(-h * 2.12)
    const roll = along * scale
    const endX = roll * s + slide * c,
      endZ = roll * c - slide * s
    const yaw = spin * Math.exp(-5 * h)
    const next = {
      ...b,
      x: b.x + (vx + endX) * h * 0.5,
      z: b.z + (vz + endZ) * h * 0.5,
      angle: b.angle + (spin + yaw) * h * 0.5,
    }
    state.spin = yaw
    if (!free(next, b)) {
      next.angle = b.angle
      if (!free(next, b)) {
        bodies.set(b, { speed: 0, vx: 0, vz: 0 })
        return true
      }
      state.spin = 0
    }
    Object.assign(b, { x: next.x, z: next.z, angle: next.angle, braking: true })
    state.vx = endX
    state.vz = endZ
    if (hypot(endX, endZ) < 0.04 && abs(state.spin) < 0.02) {
      bodies.set(b, { speed: 0, vx: 0, vz: 0 })
      break
    }
  }
  return true
}

export function feedback(g, contact, relative, delta, scrape, material) {
  const m = getMotion(g)
  // Renew a sustained scrape in short pulses, not a new hit every frame.
  const last = m.crash
  if (delta < 0.65 || (last && g.time - last.time < 0.18 && last.delta >= delta * 0.7)) return
  const force = min(1, delta / 12)
  const { x, z, nx, nz } = contact
  m.crash = { time: g.time, x, z, nx, nz, relative, delta, force, scrape, material }
  m.impact = max(m.impact, force)
}

// Equal and opposite impulses along the collision normal. The denominator
// includes each car's yaw inertia about its centre, so an off-centre hit
// rotates both cars while preserving more of their original travel.
export function strikeCar(g, a, b, contact, vx, vz, parked) {
  const { nx, nz, lever, other } = contact
  const m = getMotion(g)
  const v = bodies.get(b) || { vx: 0, vz: 0 }
  const ma = driverMass(g)
  const mb = mass(b.style)
  const ia = (ma * (a.w * a.w + a.l * a.l)) / 3
  const ib = (mb * (b.w * b.w + b.l * b.l)) / 3
  const forward = (vx - v.vx) * nx + (vz - v.vz) * nz
  const tangent = (vx - v.vx) * nz - (vz - v.vz) * nx
  const relative = hypot(forward, tangent)
  const angular = m.roadYaw ?? m.spin
  const closing = max(0, -forward + lever * angular - other * (v.spin || 0))
  const scrape = closing < 3.4 || (closing < 4.8 && abs(tangent) > closing * 2)
  const rebound = closing > 4 ? 0.14 : 0.02
  const solved = closing > 0.12 ? vehicleContact(a, b, contact, ma, mb, vx, vz, angular, v, rebound) : null
  const impulse =
    solved?.impulse ?? ((1 + rebound) * closing) / (1 / ma + 1 / mb + lever ** 2 / ia + other ** 2 / ib)
  const friction = clamp(-tangent / (1 / ma + 1 / mb), impulse * 0.2)
  const jx = solved?.jx ?? impulse * nx + friction * nz,
    jz = solved?.jz ?? impulse * nz - friction * nx
  const delta = impulse / ma
  const c = cos(g.angle),
    s = sin(g.angle)
  const px = vx + jx / ma,
    pz = vz + jz / ma
  g.speed = px * s + pz * c
  m.slip = px * c - pz * s
  m.roadYaw = m.yawRate = 0
  m.contactSolver = solved ? 'rapier' : 'sat'
  m.spin = clamp(solved?.spinA ?? (m.spin || 0) - (impulse * lever) / ia, 2.75)
  m.rollRate = clamp(m.rollRate + ((jx * c - jz * s) / ma) * 0.17, 1.9)
  m.pitchRate = clamp(m.pitchRate - ((jx * s + jz * c) / ma) * 0.16, 1.5)
  if (delta > 1.75) m.throttle = 0
  if (!scrape) {
    const x = -jx / mb,
      z = -jz / mb
    recoil.set(b, {
      time: g.time,
      pitch: clamp(-(x * sin(b.angle) + z * cos(b.angle)) * 0.015, 0.091),
      roll: clamp((x * cos(b.angle) - z * sin(b.angle)) * 0.023, 0.14),
      impact: min(1, impulse / mb / 12),
    })
    bodies.set(b, {
      vx: v.vx - jx / mb,
      vz: v.vz - jz / mb,
      spin: clamp(solved?.spinB ?? (impulse * other) / ib, 2.7),
      coast: true,
      drag: (parked ? 13 : 10) * (m.surfaceGrip ?? 1),
    })
  }
  feedback(g, contact, relative, delta, scrape, 'metal')
  return { delta, otherDelta: impulse / mb, closing, scrape, b, recoiling: !!v.coast }
}
