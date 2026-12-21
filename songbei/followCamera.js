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
