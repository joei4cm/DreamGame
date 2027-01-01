import { fitGarments } from './fitting.js'
import { chest, arm } from './bodyPanels.js'
import { calf, thigh } from './denim.js'
import { haircut } from './humanHair.js'
import { handShapes } from './hands.js'
import { tailor } from './humanFabric.js'
import { visage } from './humanSkin.js'
import * as T from 'three'

// Reusable anatomically shaped instance meshes. Sculpt dimensions are metres in
// the actor's rest pose. The vertex colour layer supplies cuff shadows, fabric
// folds, and the warmer/cooler planes of the face, underneath the street lights.
export const humanCloth = new T.MeshPhongMaterial({
  vertexColors: true,
  specular: 0x111111,
  shininess: 12,
})
const sin = Math.sin,
  cos = Math.cos
function rings(count, n, point) {
  const pos = [],
    indices = [],
    colors = []
  for (let j = 0; j < count; j++)
    for (let i = 0; i < n; i++) {
      const [x, y, z, r = 1, g = r, b = r] = point(j, (2 * Math.PI * i) / n)
      pos.push(x, y, z)
      colors.push(r, g, b)
      if (j) {
        const k = (j - 1) * n + i,
          l = (j - 1) * n + ((i + 1) % n)
        indices.push(k, l, k + n, l, l + n, k + n)
      }
    }
  const top = (count - 1) * n
  for (let i = 1; i < n - 1; i++) indices.push(0, i + 1, i, top, top + i, top + i + 1)
  const mesh = new T.BufferGeometry()
  mesh.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  mesh.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  mesh.setIndex(indices)
  mesh.computeVertexNormals()
  return mesh
}
function section(rows, power = 1, n = 20, wrinkle = 0, quilted = false) {
  const curve = (t) => Math.sign(t) * Math.pow(Math.abs(t), power)

  const cloth = rows.length >= 16
  const sleeves = cloth && rows[0][0] < 0
  // Match the section count to the joint-space scan. Thin the relief where
  // a collar, zipper or pocket has to sit flush against the coat.
  if (cloth) n = sleeves ? 24 : 48
  const count = cloth ? rows.length * 2 - 1 : rows.length
  return rings(count, cloth ? Math.max(16, n) : n, (index, a) => {
    const j = cloth ? index * 0.5 : index
    const left = rows[Math.floor(j)],
      right = rows[Math.ceil(j)]
    const mix = (i, fallback = 0) => ((left[i] ?? fallback) + (right[i] ?? fallback)) * 0.5
    const y = mix(0),
      w = mix(1),
      d = mix(2),
      z = mix(3),
      ao = mix(4, 1)

    const roll = sin(3 * a - 0.8 * j) * cos(5 * a + 0.26 * j)
    const data = sleeves ? arm : chest
    const u = Math.round((a * n) / (2 * Math.PI)) % n
    const band = Math.round((index * (data.length / (2 * n) - 1)) / (count - 1))
    const offset = (band * n + u) * 2
    const fit = !cloth ? 0 : sleeves ? 0.39 : 0.45 - 0.32 * Math.max(0, cos(a))
    const radius = cloth ? (data[offset] * fit) / 550 : 0
    const light = cloth ? data[offset + 1] / 420 : 0
    const bias = sleeves
      ? 0.2 + 0.8 * Math.exp(-((Math.abs(y) - 0.3) ** 2) / 0.014)
      : 0.17 + 0.83 * Math.exp(-((y - 1.09) ** 2) / 0.03)
    const bunch = cloth
      ? bias *
        (sin(y * 105 + sin(a * 3) * 2.9 + cos(a * 4 + 27 * y)) +
          sin(y * 84 + 3.6 * sin(a * 2) + cos(y * 11)) * 0.76)
      : 0
    const channel = quilted
      ? Math.pow(0.5 + 0.5 * cos((y - 1.19) * 72 + 0.77 * cos(2 * a) + 0.43 * sin(a * 3)), 5)
      : 0
    const fold =
      0.024 * Number(quilted) -
      0.071 * channel +
      wrinkle * (0.72 * sin(6 * a + 0.4 * j) + 0.55 * roll + bunch * (sleeves ? 1.2 : 0.88))
    const seam = sleeves ? 0.23 * Math.pow(Math.abs(sin(a)), 115) : 0
    const shade = ao * (1 + 0.05 * cos(2 * a) + fold * 2.03 + 0.14 * bunch - seam - 0.12 * channel)
    return [
      0.5 * w * curve(sin(a)) * (1 + fold + radius) * (cloth && !sleeves ? 0.943 : 1),
      y + 0.086 * wrinkle * roll + (cloth && !sleeves ? 0.003 * sin(3 * a + j * 0.3) : 0),
      z + 0.5 * d * curve(cos(a)) * (1 + fold + radius),
      shade * (1 + light + radius * 0.79),
    ]
  })
}
// Raised folded lapels, tied edges and an irregular knit tail. Each collar
// has mirrored topology rather than a negative scale so back faces stay hidden.
function lapel(side) {
  const rows = [
    [1.175, 0.014, 0.006, 0.178],
    [1.217, 0.024, 0.024, 0.178],
    [1.282, 0.052, 0.033, 0.177],
    [1.343, 0.081, 0.048, 0.155],
    [1.354, 0.09, 0.054, 0.159],
    [1.368, 0.073, 0.031, 0.15],
    [1.367, 0.096, 0.048, 0.148],
    [1.389, 0.094, 0.048, 0.143],
    [1.422, 0.096, 0.056, 0.109],
    [1.451, 0.096, 0.041, 0.061],
    [1.465, 0.097, 0.028, 0.004],
    [1.453, 0.081, 0.021, -0.048],
    [1.43, 0.069, 0.018, -0.09],
  ]
  return rings(rows.length, 28, (i, a) => {
    const [y, x, width, z] = rows[i],
      dx = sin(a) * width
    const ridge = cos(a)
    const ao = 0.75 + 0.23 * ridge + 0.08 * sin(5 * a + i * 0.22)
    return [
      side * x + dx,
      y - 0.25 * side * dx,
      z + 0.008 * ridge - dx * side * 0.285 + 0.004 * ridge * ridge,
      ao * (1 - 0.22 * Math.pow(Math.abs(sin(a)), 8)),
      7,
      Math.abs(sin(a)),
    ]
  })
}
// Draw the fringes on the same local curve as the scarf so they pivot
// with the cloth even on a sharp turn or at the apex of a running stride.
export function scarfPoint(y, a) {
  const gather = Math.exp(-((y / 0.056) ** 2))
  const x = 0.052 * (1 - 0.42 * gather) * sin(a) + 0.012 * sin(y * 19)
  const z = 0.064 * gather + 0.011 * cos(a) + 0.006 * sin(4 * a + y * 9) + 0.009 * sin(y * 24)
  const shade = 0.88 + 0.14 * sin(4 * a + y * 9) - 0.27 * gather
  return [x, y + 0.006 * sin(3 * a + y * 21), z, shade]
}
function knit() {
  return rings(36, 28, (j, a) => {
    const point = scarfPoint((j / 35 - 1) * 0.39, a)
    if (j === 3 || j === 5 || j === 6) point[3] *= 1.83
    return point
  })
}
// A tucked-in rib knit, storm flap and turned up collar. The placket follows
// the chest/waist profile so that the zipper and studs stay on the cloth.
function shirt() {
  return rings(13, 22, (j, a) => {
    const t = j / 12,
      x = 0.077 * sin(a) * (0.086 + 0.914 * sin(t * 1.65))
    const y = 1.183 + 0.238 * t
    return [
      x,
      y,
      0.154 - 0.019 * t - 0.037 * t ** 3 + 0.026 * cos(a) + 0.002 * sin(11 * a + t * 4),
      0.56 + 0.38 * cos(a) + 0.11 * sin(t * 31 + a),
    ]
  })
}
function placket(zipped) {
  const profile = [
    [0.852, 0.158],
    [0.871, 0.171],
    [0.892, 0.162],
    [0.934, 0.152],
    [0.98, 0.15],
    [1.04, 0.158],
    [1.07, 0.157],
    [1.179, 0.163],
    [1.25, 0.16],
    [1.29, 0.152],
    [1.337, 0.144],
    [1.38, 0.116],
  ]
  return rings(zipped ? profile.length : 8, 16, (j, a) => {
    const [y, z] = profile[j]
    const b = sin(a)
    const seam = Math.abs(b) > 0.85 ? 0.66 : 1
    const shade = zipped ? (Math.abs(b) < 0.22 ? 3.2 : 0.62) : seam
    return [b * (zipped ? 0.011 : 0.024), y, z + 0.014 * cos(a), shade]
  })
}
function collar() {
  return rings(16, 48, (j, a) => {
    const t = j / 15,
      k = sin(Math.PI * t)
    const r = 0.102 + 0.015 * (1 - t) + 0.01 * k
    const front = Math.max(0, cos(a))
    return [
      sin(a) * r,
      1.371 + 0.119 * t - 0.08 * front ** 7 + 0.003 * sin(a * 3),
      -0.005 + cos(a) * (r + 0.014) + 0.01 * front ** 3,
      0.68 + 0.28 * k - 0.08 * sin(4 * a),
      7,
      t,
    ]
  })
}
// Knitted yarn follows the diagonal overlap of each wrap.
function wrap() {
  // A folded tube around the throat. Close the return under the jaw so
  // the top of the collar is cloth at every view angle.
  return rings(52, 72, (j, a) => {
    const t = j / 51,
      front = Math.max(0, cos(a)),
      side = sin(a)
    const fold = cos(16 * t + 1.52 * sin(a + t * 2) + 0.51 * sin(3 * a - 3 * t))
    const top = Math.max(0, (t - 0.81) / 0.19),
      lower = Math.max(0, 1 - t * 9)
    const rim = Math.sin(Math.PI * t) ** 0.6
    const w = 0.119 - 0.028 * t + 0.009 * rim + 0.006 * fold - 0.071 * top * top - 0.025 * lower
    return [
      side * w,
      1.39 +
        0.111 * t -
        0.031 * top * top -
        0.069 * front ** 3 * (1 - 0.78 * t) +
        0.006 * sin(2 * a + t) +
        0.004 * cos(3 * a - t),
      -0.015 + cos(a) * (w + 0.012) + front ** 3 * (0.024 + 0.026 * rim - 0.026 * t) + 0.009 * sin(a * 2),
      0.74 + 0.155 * fold + 0.11 * rim + 0.09 * t - 0.74 * top - 0.27 * lower,
      1,
      t + 0.029 * sin(a * 2 + t),
    ]
  })
}
// The cross-belt follows the back and rolls over the shoulder. The width
// runs along the fitted back curve instead of a straight box across the coat.
function sling() {
  const stops = [
    [0.161, 0.964, -0.085, 0.91],
    [0.131, 0.992, -0.129, 0.65],
    [0.09, 1.052, -0.162, 0.3],
    [0.019, 1.142, -0.171, 0.06],
    [-0.046, 1.23, -0.176, -0.12],
    [-0.094, 1.294, -0.177, -0.21],
    [-0.132, 1.348, -0.16, -0.36],
    [-0.151, 1.391, -0.131, -0.42],
    [-0.156, 1.418, -0.107, -0.4],
    [-0.156, 1.437, -0.066, -0.24],
    [-0.154, 1.415, 0.01, 0],
  ]
  return rings(stops.length, 14, (i, a) => {
    const [x, y, z, bend] = stops[i]
    const dx = 0.026 * sin(a),
      dy = 0.018 * sin(a) * Math.min(1, (stops.length - i - 1) * 0.34)
    const rim = Math.abs(sin(a)) > 0.85
    return [x + dx, y + dy, z + 0.009 * cos(a) + dx * bend, rim ? 0.66 : 1.1]
  })
}

// Shoulder straps travel up the chest, roll across the shoulder and seat
// into the top edge of the bag. The same pattern is mirrored on both sides.
function webbing(side, armor = false) {
  const rows = [
    [0.155, 1.095, 0.103, 0.62],
    [0.146, 1.14, 0.135, 0.55],
    [0.14, 1.202, 0.147, 0.48],
    [0.135, 1.255, 0.15, 0.47],
    [0.13, 1.302, 0.143, 0.46],
    [0.129, 1.337, 0.137, 0.47],
    [0.127, 1.37, 0.126, 0.44],
    [0.126, 1.404, 0.108, 0.34],
    [0.125, 1.432, 0.065, 0.28],
    [0.124, 1.447, 0.015, 0.19],
    [0.123, 1.449, -0.035, 0.1],
    [0.122, 1.436, -0.088, 0.08],
    [0.121, 1.389, -0.137, 0.16],
    [0.12, 1.345, -0.173, 0.31],
    [0.12, 1.301, -0.2, 0.35],
  ]
  return rings(rows.length, 14, (i, a) => {
    const [x, y, z, bend] = rows[i],
      dx = (armor ? 0.036 : 0.022) * sin(a)
    const lo = rows[Math.max(0, i - 1)],
      hi = rows[Math.min(rows.length - 1, i + 1)]
    const dy = hi[1] - lo[1],
      dz = hi[2] - lo[2],
      r = (0.009 * cos(a) - side * bend * dx) / Math.hypot(dy, dz)
    return [
      side * x + dx,
      y - r * dz + (armor ? 0.008 : 0),
      z + r * dy + (armor ? 0.042 * Math.sin(z * 10) : 0),
      Math.abs(sin(a)) > 0.93 ? 0.62 : 1,
    ]
  })
}
const tailoring = [
  [0.831, 0.37, 0.264, 0, 0.52],
  [0.842, 0.442, 0.334, 0, 0.82],
  [0.869, 0.449, 0.339, 0.002, 0.97],
  [0.892, 0.439, 0.326, 0, 1],
  [0.922, 0.427, 0.316, -0.002, 0.86],
  [0.949, 0.397, 0.303, -0.003, 0.72],
  [0.967, 0.386, 0.287, -0.003, 0.46],
  [0.985, 0.389, 0.298, -0.002, 0.8],
  [1.021, 0.414, 0.313, 0, 1],
  [1.044, 0.422, 0.323, 0, 0.9],
  [1.063, 0.405, 0.311, 0.001, 0.66],
  [1.09, 0.416, 0.322, 0.002, 0.93],
  [1.132, 0.429, 0.327, 0, 0.95],
  [1.18, 0.451, 0.332, 0, 1],
  [1.256, 0.475, 0.333, -0.003, 1],
  [1.295, 0.483, 0.32, -0.007, 0.92],
  [1.33, 0.479, 0.31, -0.009, 0.8],
  [1.374, 0.471, 0.282, -0.01, 0.94],
  [1.405, 0.397, 0.264, -0.011, 1],
  [1.429, 0.338, 0.236, -0.016, 0.94],
  [1.45, 0.221, 0.205, -0.023, 0.65],
  [1.462, 0.142, 0.144, -0.022, 0.42],
]
function frames() {
  const g = new T.TorusGeometry(1, 0.049, 6, 40)
  const p = g.attributes.position
  const colors = []
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i)
    p.setXYZ(i, x * 0.026, y * 0.017 * (1 + 0.23 * x * x) + 0.002 * x * x, p.getZ(i) * 0.022)
    const light = 0.78 + 0.25 * y
    colors.push(light, light, light)
  }
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.computeVertexNormals()
  return g
}
// Doubled fisherman's rib with a rolled edge and a soft six-panel crown.
function watchCap() {
  return rings(27, 72, (i, a) => {
    const band = i < 7,
      t = Math.max(0, (i - 7) / 19),
      top = t * Math.PI * 0.492
    const roll = band ? Math.sin((i * Math.PI) / 6) : 0
    const seam = Math.pow(0.5 + 0.5 * cos(a * 6), 18)
    const r =
      (1 + 0.054 * roll - 0.039 * seam * t + 0.015 * sin(4 * a + t * 12) + 0.016 * sin(7 * a - t * 11)) *
      cos(top)
    return [
      0.096 * r * sin(a) - 0.016 * t,
      0.0 +
        1.67 +
        (band ? i * 0.006 : 0.029 + 0.086 * sin(top)) +
        0.009 * sin(a - 0.8) * r -
        0.006 * seam * t,
      -0.015 + 0.116 * r * cos(a),
      0.79 + 0.17 * roll + 0.18 * sin(top) - 0.27 * seam * t,
      1,
      a * 70,
    ]
  })
}
function denim(profile) {
  return rings(profile.length, 20, (i, a) => {
    const end = Math.min(i, profile.length - 1 - i)
    const k = Math.round((a * 10) / Math.PI) % 20
    const radius = profile[i][k] * 0.00483 * (end === 0 ? 0.62 : end === 1 ? 0.91 : 1)
    const shade = 0.91 + 0.008 * (profile[i][k] - 100) - 0.09 * (k === 5 || k === 15) - 0.11 * (end === 0)
    return [radius * Math.sin(a), i / (profile.length - 1) - 0.5, radius * Math.cos(a), shade]
  })
}
// One arched row with a shallow groove between incisors. In metres,
// the centre line is the closed lip seam, +Z is towards the lips.
function incisors() {
  return rings(13, 80, (i, a) => {
    const t = i / 12,
      x = sin(a),
      end = Math.abs(x)
    const groove = Math.pow(Math.abs(cos(2 * Math.PI * x)), 17)
    const edge = 1 - 0.13 * Math.pow(Math.abs(2 * t - 1), 6)
    return [
      0.0165 * x * edge,
      0.009 * (t - 0.5) + 0.0016 * end + 0.0006 * groove,
      0.0029 * cos(a) * edge - 0.005 * x * x - 0.00025 * groove,
      (0.41 + 0.35 * cos(a)) * (1 - 0.31 * groove) * (1 - 0.56 * end * end),
    ]
  })
}
// A turned sheepskin edge. Keep the roll continuous around the back
// and taper both ends into the lapels by the scarf knot.
function fleece(fitted = false) {
  // The scanned driver's coat is cut considerably flatter in front than
  // the padded emergency mesh. Trace its own lapel, shoulder and nape.
  const left = fitted
    ? [
        [-0.061, 1.294, 0.125],
        [-0.103, 1.339, 0.095],
        [-0.125, 1.394, 0.043],
        [-0.121, 1.422, -0.043],
        [-0.069, 1.441, -0.092],
      ]
    : [
        [-0.065, 1.307, 0.178],
        [-0.116, 1.37, 0.145],
        [-0.145, 1.422, 0.06],
        [-0.13, 1.44, -0.051],
        [-0.074, 1.445, -0.111],
      ]
  const line = new T.CatmullRomCurve3(
    [...left, [0, 1.447, fitted ? -0.099 : -0.125], ...left.reverse().map(([x, y, z]) => [-x, y, z])].map(
      (v) => new T.Vector3(...v),
    ),
  )
  return rings(73, 32, (j, a) => {
    const t = j / 72,
      point = line.getPoint(t),
      tangent = line.getTangent(t)
    const up = new T.Vector3(0, 1, 0).addScaledVector(tangent, -tangent.y).normalize()
    const side = tangent.clone().cross(up)
    const fluff = sin(j * 2.71 + cos(9 * a)) * cos(11 * a + j * 0.5) + sin(j * 0.67 + 5 * a) * 0.57
    const r = (1 + 0.063 * fluff) * Math.min(1, 0.24 + Math.min(j, 72 - j) * 0.26)
    point.addScaledVector(up, 0.031 * cos(a) * r).addScaledVector(side, 0.041 * sin(a) * r)
    return [point.x, point.y, point.z, 0.79 + 0.18 * cos(a) + fluff * 0.1, 2, 8]
  })
}
export const humanShapes = {
  incisors: incisors(),
  knitCuff: rings(9, 32, (i, a) => {
    const t = i / 8,
      rib = cos(a * 16)
    const radius = 0.398 + 0.071 * t + 0.023 * sin(Math.PI * t) + 0.006 * rib
    return [radius * sin(a), t - 0.5, radius * cos(a), 0.67 + 0.12 * rib + 0.1 * sin(Math.PI * t)]
  }),
  // A single gusset joins the articulated trouser legs under the coat hem.
  denimSeat: rings(15, 40, (i, a) => {
    const t = i / 14,
      x = sin(a),
      z = cos(a),
      r = Math.sqrt(1 - (1 - t) ** 5)
    const seam = Math.exp(-160 * x * x)
    return [
      0.155 * x * r,
      0.763 + 0.163 * t + 0.045 * x * x * (1 - t),
      -0.01 + (0.104 - 0.006 * seam) * z * r,
      0.41 + 0.45 * t - 0.09 * seam,
    ]
  }),
  denimThigh: denim(thigh),
  denimCalf: denim(calf),
  spectacles: frames(),
  knitCap: watchCap(),
  sling: sling(),
  // Pressed cotton carrier with rounded corners. Wrap both panels round the
  // rib cage and cut the armholes inwards to clear the swinging sleeves.
  armor: rings(37, 64, (i, a) => {
    const t = i / 36
    const width = 0.198 - 0.057 * T.MathUtils.smoothstep(t, 0.56, 0.97)
    const x = width * Math.sign(sin(a)) * Math.pow(Math.abs(sin(a)), 0.73)
    const trim = (1 - Math.min(1, i / 2, (36 - i) / 2)) * 0.008
    const depth = 0.177 + 0.02 * sin(t * 2.23) - 1.23 * x * x
    const seam = Math.pow(0.5 + 0.5 * cos(t * 9 * Math.PI), 8)
    return [
      x,
      1.048 + 0.307 * t + 0.022 * t * t * (x / width) ** 2,
      depth + (0.017 - trim - 0.003 * seam) * cos(a),
      0.82 + 0.16 * cos(a) - 0.14 * seam,
      4,
      0,
    ]
  }),
  strapL: webbing(-1, true),
  strapR: webbing(1, true),
  webbingL: webbing(-1),
  webbingR: webbing(1),
  croppedHair: haircut('short'),
  partedHair: haircut('part'),
  longHair: haircut('bob'),
  tuckedHair: haircut('bob', true),
  tiedHair: haircut('bun'),
  underHair: haircut('cap'),
  driverHair: haircut('part', false, 'driver'),
  uniformHair: haircut('cap', false, 'uniform'),
  garageHair: haircut('cap', false, 'garage'),
  veteranHair: haircut('cap', false, 'silver'),
  ...handShapes,
  visageM: visage('visageM'),
  visageF: visage('visageF'),
  visageMature: visage('visageMature'),
  visageLean: visage('visageLean'),
  visageRound: visage('visageRound'),
  visageSilver: visage('visageSilver'),
  visageBelle: visage('visageBelle'),
  visageDan: visage('visageDan'),
  visageElder: visage('visageElder'),
  lapelL: lapel(-1),
  lapelR: lapel(1),
  scarfTail: knit(),
  collar: collar(),
  shearling: fleece(),
  shearlingScan: fleece(true),
  innerShirt: shirt(),
  placket: placket(false),
  zipper: placket(true),
  shawl: wrap(),
  overcoat: section(tailoring, 0.88, 32, 0.026),
  parka: section(tailoring, 0.93, 28, 0.018, true),
  sleeve: section(
    [
      [-0.473, 0.48, 0.49, 0, 0.39],
      [-0.439, 0.657, 0.67, 0, 0.68],
      [-0.384, 0.705, 0.697],
      [-0.366, 0.872, 0.882, 0, 0.81],
      [-0.31, 0.95, 0.96, 0.019],
      [-0.26, 0.92, 0.95, 0.012, 0.9],
      [-0.19, 0.86, 0.9, 0, 0.66],
      [-0.146, 0.91, 0.947],
      [-0.079, 0.95, 0.94],
      [0.013, 0.917, 0.92, 0, 0.82],
      [0.12, 0.981, 0.96],
      [0.2, 1, 1],
      [0.32, 1.01, 1.04],
      [0.39, 0.92, 0.89],
      [0.459, 0.662, 0.62],
      [0.496, 0.16, 0.17],
    ],
    0.98,
    16,
    0.028,
  ),
  trouser: section(
    [
      [-0.5, 0.66, 0.67, 0, 0.44],
      [-0.463, 0.827, 0.847, 0, 0.87],
      [-0.42, 0.937, 0.95, 0.011, 0.96],
      [-0.401, 0.914, 0.909, -0.01, 0.7],
      [-0.36, 0.931, 0.936, 0.017],
      [-0.297, 0.89, 0.906, 0, 0.85],
      [-0.228, 0.879, 0.896],
      [0, 0.931, 0.932, -0.022],
      [0.12, 0.98, 0.99, -0.014, 0.84],
      [0.18, 0.932, 0.96],
      [0.213, 0.964, 0.97, 0.025],
      [0.286, 1, 1, 0.035, 0.78],
      [0.31, 0.972, 0.96, 0.046, 0.56],
      [0.359, 0.985, 0.98, 0.05],
      [0.42, 0.899, 0.91],
      [0.476, 0.671, 0.64, 0, 0.72],
      [0.499, 0.4, 0.4],
    ],
    0.89,
    16,
    0.043,
  ),
  boot: section(
    [
      [0.012, 0.119, 0.269, 0.052, 0.26],
      [0.023, 0.129, 0.29, 0.058, 0.44],
      [0.038, 0.13, 0.29, 0.058, 0.56],
      [0.045, 0.129, 0.292, 0.058, 0.82],
      [0.053, 0.122, 0.281, 0.054, 0.58],
      [0.074, 0.125, 0.279, 0.056],
      [0.095, 0.119, 0.26, 0.049],
      [0.105, 0.117, 0.219, 0.028, 0.79],
      [0.13, 0.117, 0.178, 0.007],
      [0.155, 0.111, 0.15, -0.013, 0.8],
      [0.177, 0.119, 0.145, -0.012],
    ],
    0.76,
  ),
  // Elasticated lower binding covers the junction between the separate
  // hide and trouser scans while the pelvis and chest turn independently.
  driverRib: section(
    [
      [0.877, 0.348, 0.275, 0.002, 0.36],
      [0.882, 0.38, 0.31, 0.004, 0.5],
      [0.886, 0.39, 0.316, 0.005, 1],
      [0.89, 0.389, 0.316, 0.005, 0.57],
      [0.917, 0.402, 0.332, 0.009, 0.81],
      [0.931, 0.404, 0.336, 0.009, 0.59],
      [0.936, 0.387, 0.32, 0.009, 0.45],
    ],
    0.86,
    32,
  ),
  shoeGuard: section(
    [
      [0.006, 0.107, 0.119, -0.031, 0.27],
      [0.017, 0.118, 0.124, -0.031, 0.47],
      [0.032, 0.119, 0.126, -0.03, 0.52],
      [0.036, 0.122, 0.125, -0.03, 0.89],
      [0.042, 0.114, 0.122, -0.029, 0.72],
      [0.082, 0.11, 0.117, -0.026, 0.93],
      [0.097, 0.098, 0.107, -0.023, 0.68],
    ],
    0.77,
    16,
  ),
  beltBand: section(
    [
      [0.934, 0.403, 0.31],
      [0.939, 0.426, 0.321],
      [0.96, 0.427, 0.324],
      [0.988, 0.424, 0.322],
      [0.993, 0.412, 0.312],
    ],
    0.86,
    28,
  ),
  muffler: rings(34, 48, (i, a) => {
    const v = i / 33,
      twist = a + v * 0.24
    const fold = cos(v * 15 + 0.8 * sin(2 * a) + 0.5 * cos(a))
    const rim = Math.max(0, (v - 0.856) / 0.144) ** 2
    const front = Math.max(0, cos(twist))
    const w = 0.114 + 0.012 * sin(Math.PI * v) + 0.004 * fold - 0.016 * v - 0.046 * rim
    return [
      sin(twist) * w,
      1.342 + v * 0.159 + 0.006 * sin(a * 2 + v) + 0.004 * sin(a) - 0.022 * front ** 3 - 0.033 * rim,
      -0.001 + cos(twist) * (w + 0.011) + front ** 3 * 0.08 * (1 - v) ** 1.24,
      0.79 + 0.14 * fold - 0.19 * (1 - v) - 0.57 * rim,
    ]
  }),
  furCap: section(
    [
      [1.657, 0.203, 0.235, -0.012, 0.62],
      [1.67, 0.225, 0.259, -0.012],
      [1.694, 0.23, 0.268, -0.012, 0.81],
      [1.716, 0.229, 0.263, -0.01, 0.67],
      [1.75, 0.219, 0.258, -0.009],
      [1.774, 0.209, 0.246, -0.012],
      [1.797, 0.164, 0.195, -0.013, 0.94],
      [1.81, 0.095, 0.157, -0.011],
    ],
    0.82,
    32,
    0.038,
  ),
  furTrim: section(
    [
      [-0.49, 0.79, 0.58, 0, 0.68],
      [-0.4, 0.89, 0.88],
      [-0.17, 0.97, 0.97],
      [0.03, 1, 1],
      [0.28, 0.94, 0.91],
      [0.44, 0.88, 0.78],
      [0.5, 0.67, 0.47],
    ],
    0.69,
    32,
    0.071,
  ),
  // Rolled edge and curved peak. The underlip sits just above the brow.
  visor: rings(17, 64, (j, a) => {
    const t = j / 16,
      u = sin(a),
      v = cos(a),
      lip = Math.sin(Math.PI * t) ** 0.32
    const scale = 0.927 + 0.073 * lip
    return [
      0.093 * u * scale,
      0.006 * t - 0.017 * u * u - 0.012 * v,
      0.059 * v * scale - 0.018 * u * u,
      0.54 + 0.53 * t - 0.14 * lip,
      7,
      0.5 + 0.5 * lip,
    ]
  }),
  flatCap: section(
    [
      [1.667, 0.194, 0.258, -0.018, 0.54],
      [1.68, 0.203, 0.265, -0.017, 0.62],
      [1.689, 0.21, 0.274, -0.011],
      [1.697, 0.226, 0.283, -0.002],
      [1.709, 0.224, 0.281, 0.016],
      [1.731, 0.217, 0.26, 0.019],
      [1.752, 0.18, 0.211, 0.011],
      [1.77, 0.12, 0.156, 0.001],
      [1.781, 0.047, 0.063, -0.009],
    ],
    0.95,
    80,
    0.006,
  ),
}

// A boot has a broad ball and a narrower heel. Keep the stitched welt
// below the upper and soften the toe box above the last.
const boots = humanShapes.boot.attributes.position
for (let i = 0; i < boots.count; i++) {
  const z = boots.getZ(i),
    y = boots.getY(i)
  const heel = 1 - T.MathUtils.smoothstep(z, -0.066, 0.109)
  const toe = T.MathUtils.smoothstep(z, 0.122, 0.199)
  boots.setXYZ(
    i,
    boots.getX(i) * (1 - 0.153 * heel - 0.09 * toe),
    y - 0.016 * toe * T.MathUtils.smoothstep(y, 0.053, 0.1),
    z,
  )
}
humanShapes.boot.computeVertexNormals()
// Eight wool gores join at the button of the flat cap.
const cap = humanShapes.flatCap
for (let i = 0; i < cap.attributes.position.count; i++) {
  const a = (2 * Math.PI * (i % 80)) / 80
  const seam = Math.abs(cos(4 * a)) ** 26
  const pos = cap.attributes.position
  const r = 1 - 0.018 * seam
  const rise = 0.021 * Math.max(0, 1 - Math.floor(i / 80) / 3) * Math.max(0, cos(a)) ** 2
  pos.setXYZ(i, pos.getX(i) * r, pos.getY(i) + rise - 0.0011 * seam, pos.getZ(i) * r)
  cap.attributes.color.setX(i, cap.attributes.color.getX(i) * (1 - 0.34 * seam))
}
cap.computeVertexNormals()
tailor(humanCloth, humanShapes)
fitGarments(humanShapes)
