// Shared hardpoints in metres on the local (+Z forward) body.
export function doorLimits(id) {
  return id === 'van'
    ? [0.37, 1.674]
    : id === 'pickup'
      ? [-0.224, 0.96]
      : id === 'coupe'
        ? [-0.482, 0.807]
        : [-0.098, 0.885]
}
// The nickel insert and the hand IK share the same unrotated hardpoint.
export function doorHandle(style, base, inner = false) {
  const [back, front] = doorLimits(style)
  return inner ? [0.716, base - 0.124, front - 0.412] : [0.922, base - 0.112, back + 0.182]
}
// The front edge stays fixed. Everything else, down to the exterior handle,
// rotates around the same vertical pin.
export function hinged(door, u, z) {
  const x = u - door.side * 0.883,
    d = z - door.hinge,
    c = Math.cos(door.yaw),
    s = Math.sin(door.yaw)
  return [door.side * 0.883 + c * x + s * d, door.hinge + c * d - s * x]
}
export function swingPanel(draw, door) {
  return (type, x, y, z, w, h, d, c, a = 0, r = 0, b = 0) => {
    const [u, v] = hinged(door, x, z)
    draw(type, u, y, v, w, h, d, c, a + door.yaw, r, b)
  }
}
// Split belt mouldings, taxi checkerboard and police livery at the door
// seam. The sill strip remains attached to the rocker panel.
export function doorTrim(p, door, side, id) {
  if (!door || door.side !== side || door.open <= 0.0001) return p
  const [back, front] = doorLimits(id)
  const rotate = swingPanel(p, door)
  return (type, x, y, z, w, h, d, c, a = 0, r = 0, b = 0) => {
    if (y < 0.317 || y > 1.44 || x * side < 0.77) return p(type, x, y, z, w, h, d, c, a, r, b)
    if (!a && d > 0.026 && ['box', 'nickel'].includes(type)) {
      const start = z - d / 2,
        end = z + d / 2
      const segment = (emit, lo, hi) => {
        if (hi - lo > 0.00001) emit(type, x, y, (lo + hi) / 2, w, h, hi - lo, c, a, r, b)
      }
      segment(p, start, Math.min(end, back))
      segment(rotate, Math.max(start, back), Math.min(end, front))
      segment(p, Math.max(start, front), end)
    } else if (z >= back - 0.005 && z <= front + 0.158) rotate(type, x, y, z, w, h, d, c, a, r, b)
    else p(type, x, y, z, w, h, d, c, a, r, b)
  }
}
