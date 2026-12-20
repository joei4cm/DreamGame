// Orthographic miniature renderer shared by the atlas baker and the interactive viewer.
// Model space is right-handed, with +Y up and +Z towards the front of a facade.
export const tau = 2 * Math.PI
const { sin, cos } = Math
export function sculpt() {
  const faces = []
  const tri = (a, b, c, color) => faces.push([a, b, c, color])
  function quad(a, b, c, d, color) {
    tri(a, b, c, color)
    tri(a, c, d, color)
  }
  function tiers(color, rows) {
    for (let k = 1; k < rows.length; k++) {
      const a = rows[k - 1],
        b = rows[k]
      for (let i = 0; i < a.length; i++) {
        const j = (i + 1) % a.length
        quad(a[i], a[j], b[j], b[i], color)
      }
    }
    for (const row of [rows[0], rows.at(-1)])
      for (let j = 2; j < row.length; j++) tri(row[0], row[j - 1], row[j], color)
  }
  // Dimensions are measured from the bottom face, except ellipsoids.
  function box(c, x, y, z, w, h, d, top = w, end = d, angle = 0) {
    const ring = (w, d, y) =>
      [
        [-1, -1],
        [-1, 1],
        [1, 1],
        [1, -1],
      ].map(([i, j]) => [
        x + (i * w * cos(angle) - j * d * sin(angle)) / 2,
        y,
        z + (i * w * sin(angle) + j * d * cos(angle)) / 2,
      ])
    tiers(c, [ring(w, d, y), ring(top, end, y + h)])
  }
  function lathe(c, x, y, z, profile, n = 16, aspect = 1) {
    tiers(
      c,
      profile.map(([h, r]) =>
        Array.from({ length: n }, (_, i) => [
          x + r * cos((tau * i) / n),
          y + h,
          z + r * sin((tau * i) / n) * aspect,
        ]),
      ),
    )
  }
  function drum(c, x, y, z, r, h, rt = r, n = 16, aspect = 1) {
    lathe(
      c,
      x,
      y,
      z,
      [
        [0, r],
        [h, rt],
      ],
      n,
      aspect,
    )
  }
  function ball(c, x, y, z, w, h = w, d = w, n = 12) {
    lathe(
      c,
      x,
      y,
      z,
      Array.from({ length: 9 }, (_, i) => [-h * cos((Math.PI * i) / 8), w * sin((Math.PI * i) / 8)]),
      n,
      d / w,
    )
  }
  function beam(c, a, b, r, s = r, n = 8) {
    const sub = b.map((v, i) => v - a[i]),
      len = Math.hypot(...sub)
    if (!len) return
    const [x, y, z] = sub.map((v) => v / len),
      l = Math.hypot(x, z)
    const u = l ? [z / l, 0, -x / l] : [1, 0, 0]
    const v = [y * u[2], z * u[0] - x * u[2], -y * u[0]]
    const ring = (p, r) =>
      Array.from({ length: n }, (_, i) =>
        p.map((k, j) => k + r * (cos((tau * i) / n) * u[j] + sin((tau * i) / n) * v[j])),
      )
    tiers(c, [ring(a, r), ring(b, s)])
  }
  return { faces, box, lathe, ball, beam, drum, tri, quad }
}
function project(yaw, tilt) {
  const c = cos(yaw),
    s = sin(yaw),
    u = cos(tilt),
    v = sin(tilt)
  return ([x, y, z]) => [c * x - s * z, v * (s * x + c * z) - u * y, u * (s * x + c * z) + v * y]
}
// Depth interpolation and flat face lighting. No GPU context or external assets required.
function pass(mesh, n, project, scale, cy, colors) {
  const depth = new Float32Array(n * n).fill(-Infinity)
  const origin = n / 2
  for (const [a, b, c, ink] of mesh) {
    const p = project(a),
      q = project(b),
      r = project(c)
    const x = origin + p[0] * scale,
      y = cy + p[1] * scale,
      z = p[2] * scale
    const u = (q[0] - p[0]) * scale,
      v = (q[1] - p[1]) * scale,
      m = (q[2] - p[2]) * scale
    const f = (r[0] - p[0]) * scale,
      g = (r[1] - p[1]) * scale,
      h = (r[2] - p[2]) * scale
    const det = u * g - v * f
    if (Math.abs(det) < 0.001) continue
    const dx = (m * g - v * h) / det,
      dy = (u * h - m * f) / det
    const left = Math.max(0, Math.ceil(x + Math.min(0, u, f))),
      right = Math.min(n - 1, x + Math.max(0, u, f))
    const top = Math.max(0, Math.ceil(y + Math.min(0, v, g))),
      bottom = Math.min(n - 1, y + Math.max(0, v, g))
    const light =
      0.74 + 0.39 * Math.max(-0.32, (0.54 * dx + 0.78 * dy + 0.36) / Math.sqrt(1 + dx * dx + dy * dy))
    const red = ink >> 16,
      green = (ink >> 8) & 255,
      blue = ink & 255
    const rgb =
      (Math.min(255, Math.round(red * light * 1.04)) << 16) |
      (Math.min(255, Math.round(green * light)) << 8) |
      Math.min(255, Math.round(blue * (0.24 + 0.76 * light)))
    for (let j = top; j <= bottom; j++) {
      let k = j * n + left
      for (let i = left; i <= right; i++, k++) {
        const t = ((i - x) * g - (j - y) * f) / det
        if (t < 0 || t > 1) continue
        const b = ((j - y) * u - (i - x) * v) / det
        if (b < 0 || t + b > 1.000001) continue
        const d = z + dx * (i - x) + dy * (j - y)
        if (d > depth[k]) {
          depth[k] = d
          if (colors) colors[k] = rgb
        }
      }
    }
  }
  return depth
}
export function render(mesh, n, yaw = 0.35, tilt = 0.4, { size, center, shadows = true } = {}) {
  const view = project(yaw, tilt)
  let w = 0,
    min = Infinity,
    max = -Infinity
  for (const face of mesh)
    for (let i = 0; i < 3; i++) {
      const [x, y] = view(face[i])
      w = Math.max(w, Math.abs(x))
      min = Math.min(y, min)
      max = Math.max(y, max)
    }
  const scale = n / (size ?? Math.max(2.08 * w, (max - min) * 1.055))
  const cy = n * 0.5 - (center ?? (max + min) / 2) * scale
  const colors = new Uint32Array(n * n),
    depth = pass(mesh, n, view, scale, cy, colors)
  const rgba = new Uint8ClampedArray(n * n * 4)
  const sun = project(-0.98, 0.9)
  const light = ([x, y, z]) => sun([x, -y, z])
  const shadowScale = scale * 0.69,
    shadowY = n * 0.5 - (center ?? (max + min) / 2) * shadowScale
  const shadow = shadows ? pass(mesh, n, (p) => light(view(p)), shadowScale, shadowY) : null
  const step = Math.max(1, Math.round(n * 0.009))
  const taps = [
    -step,
    step,
    -step * n,
    step * n,
    step * (n + 1),
    -step * (n + 1),
    step * (n - 1),
    -step * (n - 1),
  ]
  for (let i = 0; i < n * n; i++) {
    if (depth[i] === -Infinity) continue
    let d = 1
    if (shadow) {
      const [x, y, z] = light([
        ((i % n) - n * 0.5) / scale,
        (Math.floor(i / n) - cy) / scale,
        depth[i] / scale,
      ])
      const q = Math.round(y * shadowScale + shadowY) * n + Math.round(x * shadowScale + n * 0.5)
      for (const j of [q, q + 1, q + n, q + n + 1]) if (shadow[j] > z * shadowScale + 1.9) d -= 0.052
      for (const j of taps) if (depth[i + j] > depth[i] + step * 1.1) d -= 0.039
    }
    rgba[i * 4] = (colors[i] >> 16) * d
    rgba[i * 4 + 1] = ((colors[i] >> 8) & 255) * d
    rgba[i * 4 + 2] = (colors[i] & 255) * (0.12 + d * 0.88)
    rgba[i * 4 + 3] = 255
  }
  return rgba
}
