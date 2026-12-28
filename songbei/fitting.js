// Coordinates are joint-local, in metres, with +Z forward. Channel 0 is
// the measured deviation from the fitting ellipse, 1 is local albedo.
import packed from './castBodies.js'
import { portraits } from './cast.js'
const surfaces = packed.map((parts) => parts.map((part) => atob(part)))
const widths = [28, 28, 48, 24, 40]
function panel(actor, part, t, radians, channel = 0) {
  const data = surfaces[actor][part],
    w = widths[part]
  const x = (radians / (2 * Math.PI) + 1) * w,
    y = Math.max(0, Math.min(1, t)) * (data.length / (2 * w) - 1)
  const i = Math.floor(x),
    j = Math.floor(y)
  const line = (row) => {
    const index = (a) => data.charCodeAt(2 * (row * w + (a % w)) + channel)
    return index(i) + (x - i) * (index(i + 1) - index(i))
  }
  return (line(j) + (y - j) * (line(Math.ceil(y)) - line(j)) - 128) / (channel ? 195 : 240)
}
const patterns = portraits.map((_, id) =>
  Object.fromEntries(
    ['denimCalf', 'denimThigh', 'parka', 'overcoat', 'sleeve', 'upperArm'].map((k) => [k, k + '_' + id]),
  ),
)
export function costume(v, role) {
  const id = v ? portraits.findIndex(([n]) => n === v) : role
  return v || role < 3 ? patterns[id] : undefined
}
// Keep lip, eyeball and lid vertices on their anatomical expression rig.
export function contour(id, p, k) {
  const x = p[k],
    y = p[k + 1],
    z = p[k + 2]
  if (y < 1.512 || y > 1.728) return
  const actor = [0, 3, 1, 2, 5, 6, 4, 7][id]
  const edge = Math.min(1, (y - 1.512) * 26, (1.728 - y) * 25)
  const a = Math.atan2(x, z)
  const side = Math.min(1, Math.abs(x) * 16)
  const shape = panel(actor, 4, (y - 1.51) / 0.24, a) * edge
  const jaw = Math.min(1, Math.max(0, (1.596 - y) * 20))
  p[k] += x * shape * (0.18 * side ** 3 + 0.14 * jaw)
  p[k + 2] += 0.011 * shape * (0.7 * side ** 3 + 0.3 * jaw)
}
export function fitGarments(shapes, rings) {
  for (const [id, names] of patterns.entries()) {
    shapes[names.denimCalf] = rings(49, 28, (j, a) => {
      const y = j / 24 - 1,
        part = Number(y > 0),
        t = part ? y : 1 + y
      const r = panel(id, part, t, a),
        tone = panel(id, part, t, a, 1)
      // One continuous trouser leg. Keep fabric around the kneecap, gather
      // it just above the boot and carry the inseam all the way to the hip.
      const cut = part
        ? 1 + 0.32 * Math.sin(t * 1.88)
        : 1 - 0.102 * Math.sin(2 * Math.PI * t) + 0.042 * Math.sin(Math.PI * t)
      const fade = Math.min(1, Math.abs(y) * 5)
      const gather =
        0.051 * Math.sin(39 * y + 1.8 * Math.cos(a) + Math.sin(2 * a)) * Math.exp(-(((y + 0.81) / 0.16) ** 2))
      const fold =
        0.042 * Math.sin(37 * y + 2 * Math.sin(a) + 1.5 * Math.cos(2 * a)) * Math.exp(-16 * y * y) + gather
      const tuck = part ? Math.min(1, Math.max(0, (y - 0.65) * 3.3)) : 0
      const radius = 0.5 * (cut + 0.36 * r * fade + fold) * (j === 0 ? 0.84 : 1) * (1 - 0.37 * tuck * tuck)
      const shade = 0.91 + (0.22 * r + 0.33 * tone) * fade - 0.13 * Math.abs(Math.sin(a)) ** 80 + 1.8 * fold
      const back = -0.089 * Math.exp(-(((y + 0.4) / 0.24) ** 2))
      return [Math.sin(a) * radius, y, Math.cos(a) * radius + back, shade, 5, shade]
    })
    // The cuff, gathered elbow and padded sleeve head share a continuous
    // surface. Sample the scan once over the full arm, wrist to shoulder.
    shapes[names.sleeve] = rings(61, 32, (j, a) => {
      const t = j / 60,
        y = t * 2 - 1,
        x = Math.sin(a),
        z = Math.cos(a)
      const pattern = (panel(id, 3, t - 0.05, a) + 2 * panel(id, 3, t, a) + panel(id, 3, t + 0.05, a)) * 0.25
      const pigment = panel(id, 3, t, a, 1)
      const cap = Math.max(0, (y - 0.76) / 0.24)
      const seam = Math.abs(x) ** 80
      const pinch = Math.exp(-((y + 0.04 + 0.07 * x) ** 2) / 0.065)
      const wrist = Math.exp(-((y + 0.68 + 0.04 * z) ** 2) / 0.031)
      const fold =
        0.026 * Math.sin(44 * y + 3 * z + 1.31 * Math.sin(3 * a)) * pinch +
        0.021 * Math.sin(52 * y - 2 * x + z) * wrist +
        0.007 * Math.sin(17 * y + 5 * a)
      const cuff = t < 0.084
      const radius =
        (cuff ? 0.384 : 0.47 + 0.103 * t + fold + 0.103 * pattern - 0.016 * seam) *
        Math.sqrt(1 - 0.99 * cap * cap)
      const shade = cuff
        ? 0.6 + 0.15 * Math.cos(32 * a)
        : 0.95 + 0.32 * pigment + 1.91 * fold - 0.147 * seam - 0.13 * pinch
      return [radius * x, y, radius * z, shade, 5, t]
    })
    for (const key of ['parka', 'overcoat']) {
      const g = (shapes[names[key]] = shapes[key].clone())
      const { position: p, color: c } = g.attributes
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          z = p.getZ(i),
          y = p.getY(i)
        const t = (y - 0.85) / 0.57
        const a = Math.atan2(x, z)
        // Keep sewn pockets, collar and belt in registration.
        const fit = 0.22 - 0.19 * Math.max(0, Math.cos(a))
        const scale = 1 + fit * panel(id, 2, t, a) * Math.min(1, Math.max(0, Math.min(t, 1 - t) * 8))
        p.setXYZ(i, x * scale, y, z * scale)
        c.setX(i, c.getX(i) * (0.99 + 0.38 * panel(id, 2, t, a, 1)))
      }
      g.computeVertexNormals()
    }
  }
}
