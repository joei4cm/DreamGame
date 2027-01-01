// Attach the relief to the rest surface before skinning. UV seam duplicates
// have the same XYZ and receive identical offsets. Units of the scan are 0.1 mm.
import { nape, cotton, denim } from './fibreData.js'

function fade(x) {
  const t = Math.min(1, Math.max(0, x))
  return t * t * (3 - 2 * t)
}
function height(field, u, v) {
  const x = Math.min(30.999, Math.max(0, 32 * u - 0.5))
  const y = Math.min(30.999, Math.max(0, 32 * (1 - v) - 0.5))
  const i = Math.floor(x),
    j = Math.floor(y),
    k = i + 32 * j
  const a = x - i,
    b = y - j
  return (
    ((field[k] * (1 - a) + field[k + 1] * a) * (1 - b) + (field[k + 32] * (1 - a) + field[k + 33] * a) * b) *
    0.0001
  )
}

export function crownOffset(x, y, z) {
  if (z > -0.052 || y < 1.524 || y > 1.77) return 0
  const u = 0.5 + x * 3.47,
    v = 0.5 + (y - 1.65) * 3.06
  const w =
    fade((-z - 0.052) / 0.049) *
    fade((v - 0.18) / 0.16) *
    fade((0.845 - v) / 0.113) *
    fade((0.275 - Math.abs(u - 0.5)) / 0.084)
  return height(nape, u, v) * w
}

export function fitPanels(geometry) {
  const p = geometry.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i)
    if (z > -0.015 || y < 0.539 || y > 1.389 || Math.abs(x) > 0.2) continue
    const back = fade((-z - 0.015) / 0.076)
    const h =
      y > 0.939
        ? fade((y - 0.939) / 0.114) *
          fade((1.389 - y) / 0.097) *
          fade((0.179 - Math.abs(x)) / 0.061) *
          height(cotton, 0.5 + x * 2.14, 0.5 + (y - 1.173) * 1.96)
        : fade((y - 0.539) / 0.165) *
          fade((0.93 - y) / 0.092) *
          fade((0.2 - Math.abs(x)) / 0.041) *
          height(denim, 0.5 + x * 1.96, 0.5 + (y - 0.721) * 2.05)
    p.setZ(i, z - back * h)
  }
  return geometry
}
