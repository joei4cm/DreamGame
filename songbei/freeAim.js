import { barriers } from './barriers.js'
// Sight and bore are distinct in third person. First find the physical point
// under the reticle. Then trace a second ray from the shooter's shoulder so
// leaning the camera around a building cannot shoot through that building.
const at = (a, d, t) => ({ x: a.x + d.x * t, y: a.y + d.y * t, z: a.z + d.z * t })
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)
const delta = (a, b) => ({ x: b.x - a.x, y: b.y - a.y, z: b.z - a.z })
const unit = (v) => {
  const len = Math.hypot(v.x, v.y, v.z) || 1
  return { x: v.x / len, y: v.y / len, z: v.z / len }
}
function box(o, d, p, width, depth, low, high, angle = 0) {
  const x = o.x - p.x,
    z = o.z - p.z,
    c = Math.cos(angle),
    s = Math.sin(angle)
  let near = 0,
    far = Infinity
  function slab(pos, vel, min, max) {
    if (Math.abs(vel) < 1e-7) return pos >= min && pos <= max
    const a = (min - pos) / vel,
      b = (max - pos) / vel
    near = Math.max(near, Math.min(a, b))
    far = Math.min(far, Math.max(a, b))
    return near <= far
  }
  return slab(o.y, d.y, low, high) &&
    slab(c * x - s * z, c * d.x - s * d.z, -width, width) &&
    slab(s * x + c * z, s * d.x + c * d.z, -depth, depth)
    ? near
    : Infinity
}
function vehicleCabin(origin, d, car) {
  const van = car.style === 'van'
  return box(origin, d, car, 0.85, van ? 1.92 : 1.31, 0.91, van ? 1.99 : 1.58, car.angle)
}
function cast(g, o, d, range, walkable) {
  let t = range,
    body = null,
    kind = 'air'
  if (d.y < 0 && -o.y / d.y < t) {
    t = -o.y / d.y
    kind = 'ground'
  }
  function test(p, type, car = false) {
    if (!p || Math.abs(p.x - o.x) > t + 3 || Math.abs(p.z - o.z) > t + 3) return
    const r = car
      ? Math.min(box(o, d, p, 0.96, 2.22, 0.1, 0.91, p.angle), vehicleCabin(o, d, p))
      : Math.min(
          box(o, d, p, 0.24, 0.24, 0, 0.82),
          box(o, d, p, 0.32, 0.32, 0.82, 1.52),
          box(o, d, p, 0.205, 0.205, 1.52, 1.91),
        )
    if (r < t) {
      t = r
      body = p
      kind = type
    }
  }
  if (g.patrol) {
    for (const p of [g.patrol, ...(g.patrol.backup || [])]) {
      if (p.arrival > g.time) continue
      if (!(p.restUntil > g.time)) test(p, 'patrol', p.cruiser)
      test(p.parked, 'car', true)
    }
  }
  for (const n of g.people || []) if (!n.hidden && !(n.hurtUntil > g.minutes)) test(n, 'bystander')
  for (const c of g.traffic || []) test(c, 'car', true)
  for (const c of g.parked || []) test(c, 'car', true)
  for (const b of barriers) {
    if (Math.abs(b.x - o.x) > t + 3 || Math.abs(b.z - o.z) > t + 3) continue
    const r = box(o, d, b, b.halfX, b.halfZ, 0, b.height)
    if (r < t) {
      t = r
      body = null
      kind = 'wall'
    }
  }
  test(g.car, 'car', true)
  // Match the movement mesh in the old town and the curved outer districts.
  // Bisect the boundary so wall sparks emerge on the visible side.
  for (let i = 0; i < t; i += 0.18) {
    const cap = Math.min(i + 0.18, t)
    if (walkable(o.x + d.x * cap, o.z + d.z * cap)) continue
    let lo = i,
      hi = cap
    for (let j = 0; j < 6; j++) {
      const mid = (lo + hi) / 2
      if (walkable(o.x + d.x * mid, o.z + d.z * mid)) lo = mid
      else hi = mid
    }
    body = null
    kind = 'wall'
    t = lo
    break
  }
  return { ...at(o, d, t), kind, body, distance: t }
}

export function aimPath(g, ray, walkable, range, height = 0) {
  const shoulder = { x: g.x, y: 1.38 + height, z: g.z }
  let focus
  if (ray?.origin && ray.direction) {
    const d = unit(ray.direction),
      v = delta(ray.origin, shoulder)
    const behind = Math.max(0, d.x * v.x + d.y * v.y + d.z * v.z - 0.48)
    // For a steep overhead view the ground is in front of the camera but
    // nearer than the projected shoulder depth along an oblique ray.
    const start = Math.min(behind, d.y < 0 ? Math.max(0, -ray.origin.y / d.y - 0.1) : Infinity)
    focus = cast(g, at(ray.origin, d, start), d, range + 4, walkable)
  } else if (ray?.point) {
    focus = { x: ray.point.x, y: ray.point.y ?? shoulder.y, z: ray.point.z }
  } else {
    focus = { x: g.x + Math.sin(g.angle), y: shoulder.y, z: g.z + Math.cos(g.angle) }
  }
  const dir = unit(delta(shoulder, focus))
  if (distance(shoulder, focus) < 0.01)
    return { ...shoulder, kind: 'ground', distance: 0, angle: g.angle, pitch: 0 }
  const result = cast(g, shoulder, dir, range, walkable)
  result.angle = Math.atan2(dir.x, dir.z)
  result.pitch = Math.max(-1.1, Math.min(1.1, Math.asin(dir.y)))
  return result
}

// Cover must also work in the other direction. A pursuing officer's warning
// circle is behind this car, so the round stops before it reaches the player.
export function vehicleCover(g, p, aim) {
  const origin = { x: p.x, y: 1.38, z: p.z }
  const low = p !== g && !g.drive ? g.arms?.duck || 0 : 0
  const end = { x: aim.x, y: g.drive ? 1.21 : 1.09 - 0.47 * low, z: aim.z }
  const d = unit(delta(origin, end))
  let t = distance(origin, end),
    body = null
  for (const car of [
    g.drive ? null : g.car,
    ...(g.traffic || []),
    ...(g.parked || []),
    g.patrol?.parked,
    ...(g.patrol?.backup || []).map((q) => q.parked),
  ]) {
    if (!car) continue
    const r = Math.min(vehicleCabin(origin, d, car), box(origin, d, car, 0.96, 2.22, 0.1, 0.91, car.angle))
    if (r > 0.01 && r < t) {
      t = r
      body = car
    }
  }
  if (low)
    for (const b of barriers) {
      if (b.kind === 'rail') continue
      const r = box(origin, d, b, b.halfX, b.halfZ, 0, b.height)
      if (r > 0.01 && r < t) {
        t = r
        body = b
      }
    }
  return body ? { ...at(origin, d, t), body, wall: barriers.includes(body) } : null
}

// Measure in the parked car's local frame so an angled bonnet can be used
// as cover without granting protection on the wrong side of the car.
export function streetShelter(g) {
  if (g.drive || g.inside || !g.arms?.drawn) return false
  for (const b of barriers)
    if (b.kind !== 'rail' && Math.abs(g.x - b.x) < b.halfX + 1.24 && Math.abs(g.z - b.z) < b.halfZ + 1.24)
      return true
  for (const b of [
    g.car,
    ...(g.parked || []),
    g.patrol?.parked,
    ...(g.patrol?.backup || []).map((p) => p.parked),
  ]) {
    if (!b) continue
    const x = g.x - b.x,
      z = g.z - b.z
    if (x * x + z * z > 17) continue
    const c = Math.cos(b.angle || 0),
      s = Math.sin(b.angle || 0)
    if (Math.abs(c * x - s * z) < 2.16 && Math.abs(s * x + c * z) < 3.42) return true
  }
  return false
}
