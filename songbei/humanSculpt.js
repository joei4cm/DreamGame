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
function section(rows, power = 1, n = 20, wrinkle = 0) {
  const curve = (t) => Math.sign(t) * Math.pow(Math.abs(t), power)

  const cloth = rows.length >= 16
  const count = cloth ? rows.length * 2 - 1 : rows.length
  return rings(count, cloth ? Math.max(22, n) : n, (index, a) => {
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
    const sleeves = cloth && rows[0][0] < 0
    const bias = sleeves
      ? 0.2 + 0.8 * Math.exp(-((Math.abs(y) - 0.3) ** 2) / 0.014)
      : 0.17 + 0.83 * Math.exp(-((y - 1.09) ** 2) / 0.03)
    const bunch = cloth
      ? bias *
        (sin(y * 105 + sin(a * 3) * 2.9 + cos(a * 4 + 27 * y)) +
          sin(y * 84 + 3.6 * sin(a * 2) + cos(y * 11)) * 0.76)
      : 0
    const fold = wrinkle * (0.72 * sin(6 * a + 0.4 * j) + 0.55 * roll + bunch * (sleeves ? 1.2 : 0.88))
    const seam = sleeves ? 0.23 * Math.pow(Math.abs(sin(a)), 115) : 0
    const shade = ao * (1 + 0.05 * cos(2 * a) + fold * 2.03 + 0.14 * bunch - seam)
    return [
      0.5 * w * curve(sin(a)) * (1 + fold),
      y + 0.086 * wrinkle * roll + (cloth && !sleeves ? 0.011 * sin(3 * a + j * 0.3) : 0),
      z + 0.5 * d * curve(cos(a)) * (1 + fold),
      shade,
    ]
  })
}
// A part runs from the forehead to the crown. The locks spread away
// from it and taper to sideburns in front of the ear and a curved nape.
function hair(long, part = -0.42) {
  return rings(28, 80, (j, a) => {
    const v = j / 27,
      h = sin(a),
      f = cos(a),
      front = Math.max(0, f),
      back = Math.max(0, -f)
    const top = sin(v * Math.PI * 0.5)
    const ridge = Math.exp(-((h - part) ** 2) / 0.005) * front
    const wave = cos(36 * a + sin(7 * a) + v * 9 * (h - part))
    const tufts = sin(9 * a + v * 3) * 0.003 + wave * 0.0011
    const temple = Math.exp(-((f - 0.315) ** 2) / 0.012)
    const line =
      1.659 +
      0.047 * front -
      0.093 * back -
      0.044 * temple +
      tufts +
      0.007 * ridge +
      0.007 * h -
      (long ? 0.149 * back + 0.026 * (1 - front) : 0)
    const y = line + (1.783 - line) * top
    const radius = Math.sqrt(Math.max(0, 1 - (Math.max(0, y - 1.665) / 0.118) ** 2))
    const curl = sin(4 * a + v * 2.1)
    const volume = (1 + 0.012 * wave + 0.026 * curl + 0.055 * sin(v * Math.PI) - 0.062 * ridge) * radius
    const width = long ? 0.095 : 0.088
    const fall = long ? 0.05 * back * (1 - v) : 0
    return [
      width * h * volume - 0.012 * v,
      y + 0.011 * (curl * 0.49 - ridge) * sin(v * Math.PI),
      -0.016 + f * (f > 0 ? 0.119 : 0.117) * volume - fall,
      (0.85 + 0.14 * wave + 0.11 * curl - 0.38 * ridge) * (0.57 + 0.43 * Math.min(1, v * 9)),
    ]
  })
}

// Raised folded lapels, tied edges and an irregular knit tail. Each collar
// has mirrored topology rather than a negative scale so back faces stay hidden.
function lapel(side) {
  const rows = [
    [1.19, 0.013, 0.003, 0.173],
    [1.217, 0.027, 0.014, 0.177],
    [1.282, 0.063, 0.036, 0.17],
    [1.345, 0.09, 0.042, 0.156],
    [1.354, 0.097, 0.042, 0.159],
    [1.362, 0.082, 0.032, 0.161],
    [1.362, 0.098, 0.057, 0.166],
    [1.389, 0.094, 0.048, 0.148],
    [1.422, 0.095, 0.063, 0.104],
    [1.451, 0.096, 0.048, 0.057],
    [1.472, 0.097, 0.034, 0.004],
    [1.485, 0.094, 0.023, -0.056],
    [1.477, 0.073, 0.019, -0.092],
  ]
  return rings(rows.length, 24, (i, a) => {
    const [y, x, width, z] = rows[i],
      dx = sin(a) * width
    const ridge = cos(a)
    const ao = 0.75 + 0.23 * ridge + 0.08 * sin(5 * a + i * 0.22)
    return [
      side * x + dx,
      y - 0.25 * side * dx,
      z + 0.009 * ridge - dx * side * 0.57 + 0.004 * ridge * ridge,
      ao,
    ]
  })
}
function knit() {
  return rings(24, 32, (j, a) => {
    const y = (j / 23 - 1) * 0.39
    const x = 0.052 * sin(a) + 0.014 * sin(y * 19)
    const z =
      0.073 * Math.max(0, 1 + y * 9) ** 2 + 0.015 * cos(a) + 0.004 * sin(4 * a + y * 9) + 0.018 * sin(y * 16)
    const tint = j === 2 || j === 4 || j === 5 ? 1.91 : 0.97 + 0.17 * sin(4 * a + y * 9)
    return [x, y + 0.01 * sin(3 * a + y * 21), z, tint]
  })
}
// A swept part and tapered locks follow the temples down to the scarf.
// Strands use the same view-filtered fibre shader as the main hair mass.
function sweep(side) {
  return rings(30, 20, (j, a) => {
    const t = j / 29
    const tip = 0.07 + 0.93 * Math.pow(sin(t * Math.PI), 0.72)
    const flow = 1 + 0.053 * cos(a * 8 + t * 4)
    const x = side * (0.082 - 0.023 * (1 - t) ** 3 + 0.009 * sin(4 * t))
    const z = 0.065 - 0.034 * t - 0.062 * t * t
    const light = 0.93 + 0.26 * sin(8 * a + t * 3) + 0.16 * cos(3 * a - t * 7)
    return [x + 0.012 * tip * flow * sin(a), 1.732 - 0.174 * t, z + 0.026 * tip * flow * cos(a), light]
  })
}
function fringe() {
  return rings(34, 22, (j, a) => {
    const t = j / 33
    const thick = Math.pow(Math.sin(Math.PI * t) + 0.001, 0.6)
    const x = 0.081 - 0.123 * t
    const wave = 0.86 + 0.26 * sin(a * 6 - t * 2)
    return [
      x,
      1.673 + 0.067 * t + 0.012 * thick * sin(a),
      0.112 - 0.064 * (x / 0.083) ** 2 + 0.014 * thick * cos(a),
      wave,
    ]
  })
}
// Broad combed waves, a few loose strands breaking the hairline.
function forelock(k) {
  return rings(30, 12, (j, a) => {
    const v = j / 29
    const x = 0.085 - 0.139 * v + 0.005 * k
    const r = Math.pow(Math.max(0.0001, sin(v * Math.PI)), 0.72)
    const ridge = 0.003 + 0.00044 * k
    const y = 1.668 + 0.056 * v + 0.018 * sin(v * Math.PI) + 0.0042 * k + 0.004 * sin(5 * v + k * 0.67)
    const z = 0.105 - 0.06 * (x / 0.083) ** 2 - 0.0027 * k
    return [x, y + 0.006 * r * sin(a), z + ridge * r * cos(a), 0.84 + 0.23 * cos(4 * a - 5 * v)]
  })
}
export const humanShapes = {
  ...Object.fromEntries(Array.from({ length: 6 }, (_, k) => ['comb' + k + 'Hair', forelock(k)])),
  leftHair: sweep(-1),
  rightHair: sweep(1),
  fringeHair: fringe(),
  ...handShapes,
  visageM: visage(false, 0),
  visageF: visage(true, 0),
  visageMature: visage(false, 0.61, 0.33),
  visageLean: visage(false, 0.23, -0.64),
  visageRound: visage(false, 0.16, 0.8),
  visageSilver: visage(false, 0.98, -0.78),
  visageBelle: visage(true, 0.17, -0.82),
  visageElder: visage(true, 0.78, 0.65),
  lapelL: lapel(-1),
  lapelR: lapel(1),
  scarfTail: knit(),
  croppedHair: hair(false),
  longHair: hair(true),
  partedHair: hair(false, 0.51),
  overcoat: section(
    [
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
      [1.405, 0.431, 0.264, -0.011, 1],
      [1.429, 0.338, 0.236, -0.016, 0.94],
      [1.456, 0.232, 0.22, -0.023, 0.65],
      [1.48, 0.16, 0.17, -0.022, 0.42],
    ],
    0.88,
    32,
    0.043,
  ),
  sleeve: section(
    [
      [-0.5, 0.51, 0.54, 0, 0.39],
      [-0.45, 0.77, 0.76, 0, 0.68],
      [-0.39, 0.8, 0.8],
      [-0.361, 0.77, 0.8, 0.019, 0.73],
      [-0.31, 0.95, 0.96, 0.019],
      [-0.26, 0.92, 0.95, 0.012, 0.9],
      [-0.19, 0.86, 0.9, 0, 0.66],
      [-0.146, 0.91, 0.947],
      [-0.079, 0.95, 0.94],
      [0.013, 0.917, 0.92, 0, 0.82],
      [0.12, 0.981, 0.96],
      [0.2, 1, 1],
      [0.32, 0.952, 0.956],
      [0.39, 0.84, 0.83],
      [0.459, 0.6, 0.59],
      [0.496, 0.16, 0.17],
    ],
    0.98,
    16,
    0.037,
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
  muffler: rings(20, 44, (i, a) => {
    const v = i / 19,
      twist = a + v * 0.24
    const fold = cos(v * 15 + 0.8 * sin(2 * a) + 0.5 * cos(a))
    const w = 0.113 + 0.025 * sin(Math.PI * v) + 0.007 * fold - 0.022 * v
    return [
      sin(twist) * w,
      1.382 + v * 0.12 + 0.014 * sin(a * 2 + v) + 0.008 * sin(a),
      0.005 + cos(twist) * (w + 0.004),
      0.86 + 0.13 * fold - 0.22 * (1 - v),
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
    0.92,
    28,
    0.023,
  ),
}

tailor(humanCloth, humanShapes)
