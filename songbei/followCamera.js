// Filter only the camera rig, never the steering or the world position.
// Heading wraps continuously across north. Faster responses at speed keep
// the bonnet centred even while the driver is making small corrections.
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a))
const clamp = (a, min, max) => Math.max(min, Math.min(max, a))
export function chaseYaw(yaw, g, m, step, release) {
  const speed = Math.min(1, Math.abs(g.speed || 0) / 19)
  const drift = clamp(Math.atan2(m.slip, Math.max(6, Math.abs(g.speed || 0))), -0.17, 0.17)
  const target = g.angle + Math.PI + drift * 0.34
  const delta = wrap(target - yaw)
  // Ease back in after using the orbit control. Avoid a snap at 180°.
  const factor = (1 - Math.exp(-(5.3 + speed * 2) * step)) * clamp(release * 3, 0, 1)
  return yaw + clamp(delta * factor, -3.85 * step, 3.85 * step)
}

// Ray against oriented footprints of remote workshops and the old city blocks.
export function cameraLimit(x, z, sx, cz, desired, plots) {
  const axis = (n) => Math.abs(n - Math.round(n / 40) * 40)
  const near = plots.filter((b) => Math.abs(b.bx - x) < desired + 13 && Math.abs(b.bz - z) < desired + 13)
  for (let i = 0.25; i < desired; i += 0.2) {
    const u = x + sx * i,
      v = z + cz * i
    if (Math.abs(u) <= 80 && v >= -80 && v < 120 && axis(u) > 11.28 && axis(v) > 11.28)
      return Math.max(0.1, i - 0.35)
    for (const b of near) {
      const dx = u - b.bx,
        dz = v - b.bz
      if (
        Math.abs(dx * b.cos - dz * b.sin) < (b.gate ? 10 : 5.5) &&
        Math.abs(dz * b.cos + dx * b.sin) < (b.gate ? 10.2 : 4.95)
      )
        return Math.max(0.1, i - 0.35)
    }
  }
  return desired
}
export function followRig() {
  let last = null
  return (g, t, yaw, m, portrait, zoom, plots) => {
    const velocity = Math.min(1, Math.abs(g.speed || 0) / 23)
    const snapped =
      !last ||
      g !== last.actor ||
      Math.hypot(g.x - last.x, g.z - last.z) > 9 ||
      t <= last.t ||
      t - last.t > 0.55
    const ease = (k) => (snapped ? 1 : 1 - Math.exp(-k * (t - last.t)))
    const approach = (key, v, k) => (snapped ? v : last[key] + (v - last[key]) * ease(k))
    const speed = approach('speed', velocity, 3.4)
    const swing = approach('swing', clamp(m.yawRate, -1, 1) * speed, 5)
    const vertical = approach('vertical', m.pitch, 5)
    const fov = (portrait ? 56 : 51) + speed * 6.2
    const desired = (portrait ? 10.7 : 7.8) * zoom + 0.65 * speed
    const limit = cameraLimit(g.x, g.z, Math.sin(yaw), Math.cos(yaw), desired, plots)
    // Move inward immediately at a wall, spring back slowly when clear.
    const distance = Math.min(limit, approach('distance', limit, 3.3))
    const lift = Math.max(0, desired - distance)
    const height = 3.23 * zoom + speed * 0.85 + lift * 0.73
    last = { actor: g, x: g.x, z: g.z, t, speed, swing, vertical, distance }
    return { distance, height, fov, lean: vertical, look: 1.25 + speed * 2.6, turn: swing * 0.34 }
  }
}

// A projecting shop sign used to send the camera straight above the walker.
// Slide along the facade towards the pavement while preserving the chosen side.
export function streetBoom(x, z, sx, cz, distance, plots) {
  const reach = cameraLimit(x, z, sx, cz, distance, plots)
  const lost = distance - reach
  const end = { dx: sx * reach, dz: cz * reach, lift: lost * 0.72 }
  if (lost <= 0 || Math.abs(x) > 80 || z < -80 || z >= 120) return end
  const edge = (n) => n - Math.round(n / 40) * 40
  const a = edge(x),
    b = edge(z)
  const cross = Math.abs(a) < Math.abs(b)
  const tangent = cross ? cz : sx
  const normal = cross ? a : b
  if (Math.abs(normal) > 12) return end
  if ((cross ? sx : cz) * normal < 0) {
    if (Math.abs(normal) < 11.28) return end
    // The walker can stand just underneath the awning. A ray going back
    // towards the street should not collide with it at the origin.
    return { dx: sx * distance, dz: cz * distance, lift: 0 }
  }
  const slide = clamp(Math.abs(tangent) * 3.3, 0, 1) * clamp(lost / 3, 0, 1)
  const along = tangent * distance
  const out = -Math.sign(normal) * Math.min(1.22, lost * 0.38)
  const dx = end.dx * (1 - slide) + (cross ? out : along) * slide
  const dz = end.dz * (1 - slide) + (cross ? along : out) * slide
  return { dx, dz, lift: lost * (0.72 - 0.61 * slide) }
}

// Trace the chest-height sight line through each vehicle in its own
// frame. Use the near roof edge, not the centre, to clear a passing van.
export function pedestrianLift() {
  let previous,
    time = 0,
    lift = 0
  return (g, t, dx, dz, height) => {
    let needed = 0
    function trace(b) {
      const x = g.x - b.x,
        z = g.z - b.z
      if (x * x + z * z > dx * dx + dz * dz + 8 * Math.hypot(dx, dz) + 16) return
      const c = Math.cos(b.angle ?? 0),
        s = Math.sin(b.angle ?? 0)
      let near = 0,
        far = 1
      function slab(u, d, r) {
        if (Math.abs(d) < 1e-6) return Math.abs(u) <= r
        const a = (-r - u) / d,
          b = (r - u) / d
        near = Math.max(near, Math.min(a, b))
        far = Math.min(far, Math.max(a, b))
        return near <= far
      }
      const tall = b.style === 'van' || b.style === 'pickup'
      if (!slab(x * c - z * s, dx * c - dz * s, (b.w ?? 1) + 0.18)) return
      if (!slab(x * s + z * c, dx * s + dz * c, (b.l ?? 2.3) - (tall ? 0.24 : 0.74))) return
      const roof = tall ? 2.24 : 1.63
      // Near contact: keep the horizon visible even when backed against a door.
      needed = Math.max(needed, Math.min(2.55, 1.19 + (roof - 1.19) / Math.max(0.12, near) - height))
    }
    for (const b of g.traffic ?? []) trace(b)
    for (const b of g.parked ?? []) trace(b)
    if (g.car) trace(g.car)
    const dt = t - time
    if (g !== previous || dt <= 0 || dt > 0.5) lift = needed
    else lift += (needed - lift) * (1 - Math.exp(-dt * (needed > lift ? 17 : 4)))
    time = t
    previous = g
    return lift
  }
}

// The trace already computes the required sightline slope. Move the camera
// along that line to preserve framing, instead of applying the full lift
// again to a much shorter horizontal boom. Keep some clearance at the cap.
export function clearRoof(boom, height, rise) {
  if (rise <= 0) return height
  const reach = Math.hypot(boom.dx, boom.dz)
  const y = height - 1.19
  const above = y + rise + Math.max(0, rise - 2.1) * 1.4
  const scale = Math.hypot(reach, y) / Math.hypot(reach, above)
  boom.dx *= scale
  boom.dz *= scale
  return 1.19 + above * scale
}
