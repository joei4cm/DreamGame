import { update } from './town.js'
import { resetMotion } from './motion.js'
import { length, van } from './noir.js'
import { blocked, overlap, taxi } from './life.js'

// Project onto the suspect's route for road markings and the dashboard only.
// Manual steering never uses that projection to move the player's car.
const track = []
for (let d = 0; d < length; d += 2) track.push(van(d))
track.push(van(length))
function locate(g, s) {
  let best = Infinity
  for (let i = 1; i < track.length; i++) {
    const a = track[i - 1],
      b = track[i]
    const dx = b.x - a.x,
      dz = b.z - a.z
    const q = Math.max(0, Math.min(1, ((g.x - a.x) * dx + (g.z - a.z) * dz) / (dx * dx + dz * dz)))
    const x = g.x - a.x - q * dx,
      z = g.z - a.z - q * dz
    if (x * x + z * z < best) {
      best = x * x + z * z
      s.us = 2 * (i - 1 + q)
      s.offset = (z * dx - x * dz) / Math.hypot(dx, dz)
    }
  }
  if (g.x < 31 && g.z > -15) {
    s.us = g.x - 31
    s.offset = g.z
  }
}

export function startRoad(g, s, manual) {
  s.phase = 'road'
  s.manual = manual
  s.started = !manual
  if (!manual) return
  // Turn the parked car out of the diner towards the eastbound street once.
  // If the kerb is occupied, keep the player's existing heading.
  const angle = Math.atan2(60 - g.x, -g.z)
  if (!blocked(g, taxi(g, angle))) g.car.angle = g.angle = angle
  resetMotion(g)
  g.speed = 0
  s.camYaw = g.angle
  locate(g, s)
}
export function controls(keys, touches) {
  const held = (k, alt) => keys?.has(k) || keys?.has(alt) || touches.has(k)
  return {
    gas: +!!held('w', 'arrowup') - +!!held('s', 'arrowdown'),
    turn: +!!held('d', 'arrowright') - +!!held('a', 'arrowleft'),
    brake: !!held(' ', 'shift'),
  }
}
export function steer(g, s, dt, input) {
  const prevX = g.x,
    prevZ = g.z
  // Keep pedestrians yielding and incidental collisions from starting a second pursuit.
  // Steering, tyre slip and body deflection are still resolved by the city solver.
  // Cross traffic waits at the stop line while the van and its pursuer
  // pass. Restore the cruising speed after this simulation step so saves
  // never freeze civilian cars. Vehicles already crossing have priority.
  const waiting = []
  for (const b of g.traffic) {
    if (b.horizontal || b.speed <= 0) continue
    const junction = g.z < -20 ? -40 : 0
    const approach = (junction - b.z) * b.dir
    if (approach < 9 || approach > 10 || Math.abs(g.x - b.x) > 26 || Math.abs(g.z - junction) > 11) continue
    waiting.push([b, b.speed])
    b.speed = 0
  }
  let msg
  try {
    msg = update(g, 0, 0, dt, true, input)
  } finally {
    for (const [b, speed] of waiting) b.speed = speed
  }
  // This van is mission traffic, outside the regular city traffic pool.
  // Let a side swipe or rear-end contact scrub forward speed.
  if (overlap(taxi(g), taxi(s.car))) {
    g.x = g.car.x = prevX
    g.z = g.car.z = prevZ
    resetMotion(g)
    g.speed = 0
    s.bump = g.time
  }
  locate(g, s)
  const delta = g.angle - s.camYaw
  s.camYaw += Math.atan2(Math.sin(delta), Math.cos(delta)) * (1 - Math.exp(-8 * dt))
  s.clock += dt
  return msg
}

// The final street is closed off for the confrontation. The player's
// stopped car, steel drums and a concrete barrier are also the
// collision shapes used for bullets. The long axis of the road is X.
export function coverLine(g) {
  return [
    { type: 'drums', x: 27, z: -44.45, w: 0.41, d: 1.19, h: 1.15 },
    { type: 'car', x: g.x, z: g.z, w: 2.22, d: 0.97, h: 1.27 },
    { type: 'block', x: 27.9, z: -35.65, w: 0.42, d: 1.13, h: 1.15 },
  ]
}
function anchor(s, i) {
  const b = s.walls[i]
  return { x: b.x + b.w + 0.56, z: b.z }
}
export function shelter(g, s) {
  s.walls = coverLine(g)
  s.slot = 1
  s.runner = { ...anchor(s, 1), stride: 0, duck: 0, aim: 0 }
  s.dash = null
  s.target = s.actors[0]
}
// First surface intersection, including vertical clearance over a low wall.
export function intercept(walls, src, end) {
  let first = 1,
    hit
  for (const b of walls) {
    let min = 0,
      max = 1
    for (const [axis, center, span] of [
      ['x', b.x, b.w],
      ['z', b.z, b.d],
      ['y', b.h / 2, b.h / 2],
    ]) {
      const delta = end[axis] - src[axis]
      const dist = center - src[axis]
      if (Math.abs(delta) < 1e-7) {
        if (Math.abs(dist) > span) {
          max = -1
          break
        }
      } else {
        const u = (dist - span) / delta,
          v = (dist + span) / delta
        min = Math.max(min, Math.min(u, v))
        max = Math.min(max, Math.max(u, v))
      }
    }
    if (min <= max && min < first) {
      first = min
      hit = {
        x: src.x + (end.x - src.x) * min,
        y: src.y + (end.y - src.y) * min,
        z: src.z + (end.z - src.z) * min,
      }
    }
  }
  return hit
}
export function dash(s, dir) {
  const next = s.slot + dir
  if (s.phase !== 'fight' || s.dash || s.reload || !s.walls?.[next]) return
  const from = { x: s.runner.x, z: s.runner.z },
    to = anchor(s, next)
  // Cross behind the parked car before moving up to either flank.
  const corner = { x: Math.max(from.x, to.x), z: from.x > to.x ? to.z : from.z }
  const len = Math.hypot(from.x - corner.x, from.z - corner.z)
  const total = len + Math.hypot(to.x - corner.x, to.z - corner.z)
  s.dash = { from, corner, to, len, total, progress: 0, next }
  s.cover = false
}
export function moveRunner(s, dt) {
  const r = s.runner
  if (!r) return
  const d = s.dash
  if (!d && s.slot === 1) {
    const side = s.walls[1].z > -40 ? -1 : 1
    r.z += (s.walls[1].z + side * (s.cover ? 0.51 : 1.47) - r.z) * (1 - Math.exp(-14 * dt))
  }
  if (d) {
    const travel = Math.min(dt * 7.4, d.total - d.progress)
    r.stride += (travel * Math.PI) / 1.79
    d.progress += travel
    const first = d.progress < d.len
    const a = first ? d.from : d.corner,
      b = first ? d.corner : d.to
    const p = first ? d.progress / d.len : (d.progress - d.len) / (d.total - d.len)
    r.x = a.x + (b.x - a.x) * p
    r.z = a.z + (b.z - a.z) * p
    r.heading = Math.atan2(b.x - a.x, b.z - a.z)
    if (d.progress >= d.total - 1e-6) {
      s.slot = d.next
      s.dash = null
      s.cover = true
    }
  }
  r.duck += ((s.cover ? 1 : 0) - r.duck) * (1 - Math.exp(-17 * dt))
}
