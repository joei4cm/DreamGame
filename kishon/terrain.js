import grids from './relief.json' with { type: 'json' }
export const clamp = (x, l, r) => Math.max(l, Math.min(x, r))
// Normalise only the playable rectangle. The surrounding scenery may lie much higher.
export const mapScales = grids.map((g) => g.scale)
const profiles = grids.map(({ rows }, i) => {
  if (i < 3) return null
  const values = rows
    .slice(25, 48)
    .flatMap((r) => r.slice(29, 68))
    .sort((a, b) => a - b)
  return { floor: values[20], span: Math.max(42, values.at(-21) - values[20]) }
})
export function metres(i, x, z) {
  const { rows } = grids[i]
  const k = i < 3 ? 1 : 2
  const a = clamp(x + 96, 0, 191.999) / k,
    b = clamp(z + 72, 0, 143.999) / k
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
    : i === 8
      ? 5 + 0.25 * z + 2 * Math.cos(0.22 * z)
      : i === 9
        ? 0.6 + 2.5 * Math.sin(z * 0.29)
        : i === 11
          ? -10 + 0.17 * z + 1.65 * Math.cos(0.43 * z)
          : i === 12
            ? 1.8 + 0.21 * z + 0.84 * Math.cos(0.6 * z)
            : -5.1 + 1.6 * Math.sin(z * 0.29) + 0.55 * Math.cos(z * 0.74)
const channels = { 2: 0.58, 8: 1.15, 9: 1.7, 11: 0.77, 12: 0.42 }
export const wet = (i, x, z) => (width(i) ? Math.abs(x - river(i, z)) : Infinity)
export const width = (i, f = 0) => (i === 0 ? 1.52 + 2.15 * f : channels[i] || 0)
export function height(i, x, z) {
  const e = metres(i, x, z)
  if (i === 26) {
    const shore = clamp((Math.abs(x + 20) - 6) / 8, 0, 1)
    return (
      shore * clamp(((e - profiles[i].floor) * 4) / profiles[i].span, 0, 7) +
      0.13 * Math.cos(z * 1.9 + x * 0.43)
    )
  }
  if (i >= 3) {
    const { floor, span } = profiles[i]
    const y = clamp(((e - floor) * 5) / span, -2, 13)
    if (!channels[i]) return y
    const d = wet(i, x, z) / channels[i]
    return y - 0.55 * Math.exp(-d * d * 0.7)
  }
  const base = i === 0 ? (e - 54) / 39 : i === 1 ? (e - 38) / 42 : (e - 254) / 16
  const w = wet(i, x, z)
  return base - (i === 0 ? 0.52 : 0.29) * Math.exp((-w * w) / (i === 0 ? 4 : 1))
}
export function mobility(i, x, z, dx, dz, kind, flood) {
  const slope = height(i, x + dx, z + dz) - height(i, x, z)
  const mud = wet(i, x, z) < width(i, flood) + 1.4
  const factor = mud ? (kind === 'cart' ? 0.88 - 0.79 * flood : 0.91 - 0.24 * flood) : 1
  // The two Jordan crossings are markedly faster than deep water.
  if (i === 9 && mud && Math.abs(Math.abs(z) - 11) > 3.6) return kind === 'cart' ? 0.12 : 0.34
  return factor * clamp(1 - slope * (kind === 'cart' ? 0.92 : 0.5), 0.45, 1.14)
}
