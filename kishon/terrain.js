import grids from './relief.json' with { type: 'json' }
export const clamp = (x, l, r) => Math.max(l, Math.min(x, r))
export function metres(i, x, z) {
  const { rows } = grids[i]
  const a = clamp(x + 96, 0, 191.999),
    b = clamp(z + 72, 0, 143.999)
  const ix = Math.floor(a),
    iz = Math.floor(b),
    u = a - ix,
    v = b - iz
  const p = rows[iz],
    q = rows[iz + 1]
  return (p[ix] * (1 - u) + p[ix + 1] * u) * (1 - v) + (q[ix] * (1 - u) + q[ix + 1] * u) * v
}
// River traces are interpretations of the low ground, not surveyed ancient watercourses.
export const river = (i, z) =>
  i === 0
    ? 3.5 + 0.33 * z + 1.85 * Math.sin(z * 0.23) + 0.64 * Math.sin(z * 0.58)
    : -5.1 + 1.6 * Math.sin(z * 0.29) + 0.55 * Math.cos(z * 0.74)
export const wet = (i, x, z) => (i === 1 ? Infinity : Math.abs(x - river(i, z)))
export const width = (i, f = 0) => (i === 0 ? 1.52 + 2.15 * f : i === 2 ? 0.58 : 0)
export function height(i, x, z) {
  const e = metres(i, x, z)
  const base = i === 0 ? (e - 54) / 39 : i === 1 ? (e - 38) / 42 : (e - 254) / 16
  const w = wet(i, x, z)
  return base - (i === 0 ? 0.52 : 0.29) * Math.exp((-w * w) / (i === 0 ? 4 : 1))
}
export function mobility(i, x, z, dx, dz, kind, flood) {
  const slope = height(i, x + dx, z + dz) - height(i, x, z)
  const mud = wet(i, x, z) < width(i, flood) + 1.4
  const factor = mud ? (kind === 'cart' ? 0.88 - 0.79 * flood : 0.91 - 0.24 * flood) : 1
  return factor * clamp(1 - slope * (kind === 'cart' ? 0.92 : 0.5), 0.45, 1.14)
}
