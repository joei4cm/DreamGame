import { dyes } from './world.js'
import { performanceFor } from './performance.js'
import { expressionKeys, express, skin } from './visage.js'
let individual = 0
import { insignia, mantle } from './regalia.js'
import { phrase, expression } from './speech.js'
import * as T from 'three'
import data from './head.bin'
import handBytes from './hand.bin'
import { group, cloth, mesh, line, ball, box, bake } from './forms.js'
import { texture, finish, gust, temper } from './materials.js'

const sets = {
  hero: [1, 0x6e2422, 0x39261e],
  friend: [3, 0x294e64, 0x171014],
  sage: [0, 0x343f58, 0x978678],
  keeper: [5, 0x945132, 0x572e20],
  angel: [2, 0xede3c8, 0x613f23],
  rich: [4, 0x5a1731, 0x2d1c16],
  hope: [2, 0x315f54, 0x251b18],
  giant: [5, 0x352521, 0x221b17],
}
const gold = 0xc3914c,
  leather = 0x4f2c20,
  steel = 0x556471
const headData = new Int16Array(data.slice().buffer)
// A tailored hood. Each row describes a contour from the opening around
// the back of the head. The last contours close over the brow.
function cowl(p, dye, sage) {
  const rows = [
    [-0.278, 0.233, 0.182, -0.157, 0.045],
    [-0.234, 0.206, 0.196, -0.149, 0.12],
    [-0.19, 0.166, 0.141, -0.157, 0.28],
    [-0.143, 0.141, 0.118, -0.162, 0.51],
    [-0.1, 0.122, 0.129, -0.153, 0.67],
    [-0.046, 0.117, 0.12, -0.16, 0.747],
    [0.018, 0.114, 0.116, -0.15, 0.782],
    [0.061, 0.109, 0.125, -0.14, 0.663],
    [0.087, 0.103, 0.128, -0.129, 0.491],
    [0.098, 0.101, 0.134, -0.119, 0.32],
    [0.109, 0.095, 0.138, -0.11, 0.14],
    [0.112, 0.086, 0.142, -0.103, 0.001],
    [0.133, 0.083, 0.119, -0.096, 0],
    [0.149, 0.069, 0.098, -0.083, 0],
    [0.161, 0.052, 0.065, -0.061, 0],
    [0.169, 0.031, 0.033, -0.041, 0],
    [0.172, 0, -0.01, -0.01, 0],
  ]
  const width = 64,
    g = new T.PlaneGeometry(1, 1, width, rows.length - 1)
  g.userData.wrap = true
  const selvage = [[], []]
  for (const [i, [y, r, front, back, open]] of rows.entries()) {
    for (let j = 0; j <= width; j++) {
      const t = j / width,
        a = open + t * 2 * (Math.PI - open),
        k = Math.sin(a)
      const roll =
        Math.cos(10 * a + y * 9) * 0.004 +
        Math.cos(a * 6 - y * 20) * 0.005 +
        Math.cos(17 * a + y * 7) * 0.0017
      const fold = roll * Math.min(1, 20 * r) * (1 + Math.max(0, -y * 3))
      const x = (r + fold) * k
      const z = back + ((front - back) * (Math.cos(a) + 1)) / (1 + Math.cos(open)) + fold * 0.78
      const h =
        y +
        0.011 * Math.sin(a * 3 + y * 18) * Math.min(1, r * 9) ** 2 -
        Math.max(0, -y - 0.148) * Math.cos(a) * 0.43
      g.attributes.position.setXYZ(i * (width + 1) + j, x, h, z)
      if (!j || j === width) selvage[j ? 1 : 0].push(new T.Vector3(x, h, z))
    }
  }
  g.computeVertexNormals()
  finish(mesh(p, g, dye, 0, 0, 0), 9, 0.58, 1.32)
  for (const path of selvage) {
    path.splice(12)
    const curve = new T.CatmullRomCurve3(path)
    mesh(p, new T.TubeGeometry(curve, 54, 0.006, 8, false), sage ? 0x443330 : 0x382016, 0, 0, 0)
    mesh(p, new T.TubeGeometry(curve, 54, 0.002, 6, false), sage ? 0xceaa64 : 0x9a6343, 0, 0, 0.0058)
  }
}
function shawl(p, dye, sage) {
  const width = 88,
    steps = 30
  const g = new T.PlaneGeometry(1, 1, width, steps)
  g.userData.wrap = true
  const border = []
  for (let i = 0; i <= steps; i++)
    for (let j = 0; j <= width; j++) {
      const t = i / steps,
        a = (j * Math.PI * 2) / width
      const front = Math.cos(a),
        side = Math.sin(a)
      const f = Math.sin(t * 21 + side * 3 + front * 1.28) + 0.42 * Math.cos(36 * t + side * 7)
      const r = 0.103 + 0.239 * Math.pow(1 - t, 0.62) + 0.013 * f + 0.006 * Math.sin(13 * a + t * 5)
      const x = side * r
      const y =
        1.265 +
        0.317 * t -
        0.083 * t * Math.max(0, front) +
        (0.056 * side - 0.085 * front * front) * (1 - t) +
        0.014 * f
      const z = front * r * (0.71 + 0.43 * t) + 0.018
      g.attributes.position.setXYZ(i * (width + 1) + j, x, y, z)
      if (i === 0 || i === 2) (border[i] ??= []).push(new T.Vector3(x, y, z))
    }
  g.computeVertexNormals()
  finish(mesh(p, g, dye, 0, 0, 0), 9, 0.62, 1.58)
  border.forEach((points, i) =>
    mesh(
      p,
      new T.TubeGeometry(new T.CatmullRomCurve3(points), 110, i ? 0.0018 : 0.004, 6),
      sage ? gold : 0xb5804a,
      0,
      0,
      0,
    ),
  )
  // Pin and a double chain with small individual links
  for (let i = 0; i <= 32; i++) {
    const t = i / 32,
      x = 0.216 * (t - 0.5),
      y = 1.369 + 0.044 * (t - 0.5) - 0.099 * Math.sin(t * Math.PI)
    const o = mesh(p, 'ring', gold, x, y, 0.282 - 0.09 * (t - 0.5) ** 2, 0.006, 0.004, 0.02)
    o.rotation.set(i % 2 ? 0.87 : 0, 0, -Math.atan(1.45 * Math.cos(t * Math.PI)))
  }
  for (const sign of [-1, 1]) {
    const x = 0.108 * sign,
      y = 1.369 + sign * 0.022
    ball(p, gold, x, y, 0.253, 0.027, 0.027, 0.012)
    ball(p, 0x21333b, x, y, 0.264, 0.019, 0.019, 0.009)
    for (let j = 0; j < 8; j++)
      ball(p, 0xffdd95, x + 0.022 * Math.cos(j * 0.785), y + 0.022 * Math.sin(j * 0.785), 0.263, 0.0034)
  }
}
function portrait(parent, face, kind, hair, color) {
  const count = headData[0],
    xyz = [],
    uv = [],
    jaw = [],
    round = [],
    wide = [],
    tone = []
  const geo = new T.BufferGeometry()
  const clamp = (x) => Math.max(6, Math.min(505, x))
  for (let i = 0; i < count; i++) {
    const x = headData[3 * i + 1] / 1000,
      y = headData[3 * i + 2] / 1000,
      z = headData[3 * i + 3] / 1000
    const u = [264, 262, 273, 265, 266, 274][face] + x * 249,
      v = [198, 196, 199, 195, 181, 185][face] + (8.22 - y) * 240
    uv.push(((face % 3) + clamp(u) / 512) / 3, 1 - (Math.floor(face / 3) + clamp(v) / 512) / 2)
    const spread = [1.06, 1, 0.96, 1.01, 1.1, 1.06][face]
    xyz.push(x * 0.117 * spread, (y - 8.22) * 0.114, (z - 0.52) * 0.114)
    // Lip seam of the head mesh, in model coordinates. Taper the jaw
    // displacement at the corners and shade the inside of the mouth.
    const front = Math.max(0, Math.min(1, (z - 1.23) * 6))
    const mid = 7.509 + 0.012 * Math.sin(Math.min(1, Math.abs(x) * 5) * Math.PI)
    const falloff = front * Math.exp(-((x / 0.199) ** 2))
    const lip = falloff * Math.exp(-(((y - mid) / 0.107) ** 2))
    const lower = 0.5 + 0.5 * Math.tanh((mid - y) * 225)
    jaw.push(
      0,
      0.0011 * lip * (1 - lower) - (0.0039 * lip + 0.0021 * falloff) * lower,
      -0.0013 * falloff * lower,
    )
    round.push(-0.036 * x * lip, 0.0004 * lip, 0.0025 * lip)
    wide.push(0.031 * x * lip, 0.0011 * lip * Math.abs(x) * 6, -0.0007 * lip)
    const recess = lip * Math.max(0, Math.min(0.78, (1.572 - z - x * x * 2.2) * 20))
    const occlusion = 0.56 + 0.44 * Math.min(1, Math.max(0, z - 0.1))
    const shade = occlusion * (1 - recess)
    tone.push(shade, shade, shade)
  }
  geo.setIndex(new T.BufferAttribute(new Uint16Array(headData.buffer, 2 * (1 + count * 3)), 1))
  for (const [k, a] of Object.entries({ position: xyz, uv, color: tone }))
    geo.setAttribute(k, new T.Float32BufferAttribute(a, k === 'uv' ? 2 : 3))
  geo.computeVertexNormals()
  geo.morphTargetsRelative = true
  geo.morphAttributes.position = [jaw, round, wide]
    .map((a) => new T.Float32BufferAttribute(a, 3))
    .concat(expressionKeys(count))
  const faceMesh = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ map: texture('faces.webp'), vertexColors: true, roughness: 0.74 }),
  )
  skin(faceMesh, face)
  faceMesh.castShadow = true
  parent.add(faceMesh)
  const hat = group(parent)
  // layered locks follow the skull, leaving the forehead and ears exposed
  const long = kind === 'sage' || kind === 'hero' || kind === 'angel'
  const hooded = kind === 'sage' || kind === 'hero'
  if (hooded) {
    for (const dir of [-1, 1])
      for (let j = 0; j < 26; j++) {
        const lock = new T.CatmullRomCurve3([
          new T.Vector3(0.051 * dir, 0.09, 0.042),
          new T.Vector3(dir * (0.071 + j * 0.00086), 0.055, 0.063 - j * 0.0016),
          new T.Vector3(dir * (0.076 + j * 0.00052), -0.025, 0.054 - j * 0.0014),
          new T.Vector3(
            dir * (0.079 + 0.006 * Math.cos(j * 3)),
            -0.093 - 0.034 * Math.cos(j * 8),
            0.045 - j * 0.0014,
          ),
        ])
        mesh(
          hat,
          new T.TubeGeometry(lock, 13, 0.0031, 4),
          new T.Color(hair).multiplyScalar(0.22 + 0.046 * (j % 10)).getHex(),
          0,
          0,
          0,
        )
      }
    // Shadow the temples under the lip of the hood.
    for (let i = 0; i < count; i++) {
      const shade =
        1 -
        0.71 * Math.min(1, Math.max(0, (Math.abs(xyz[i * 3]) - 0.054) * 38)) -
        0.18 * Math.min(1, Math.max(0, (xyz[i * 3 + 1] - 0.042) * 28))
      for (let j = 0; j < 3; j++) geo.attributes.color.array[i * 3 + j] *= shade
    }
  }
  for (let i = hooded ? 5 : 0; i < (hooded ? 32 : 37); i++) {
    const a = 1.07 + i * 0.114,
      dx = Math.sin(a),
      dz = Math.cos(a)
    const length = (long ? 0.152 : 0.138) + 0.016 * Math.sin(i * 4.1)
    const lock = ball(
      hat,
      i % 4 ? hair : new T.Color(hair).multiplyScalar(1.35).getHex(),
      0.077 * dx,
      0.088 - length * 0.5,
      0.101 * dz + 0.002,
      0.016,
      length * 0.69,
      0.025,
    )
    lock.rotation.set(-dz * 0.12, a, -0.14 + dx * 0.12)
  }
  if (kind !== 'hero' && kind !== 'sage') ball(hat, hair, 0, 0.077, -0.009, 0.088, 0.063, 0.119)
  if (kind === 'sage' || kind === 'hero') cowl(hat, color, kind === 'sage')
  if (kind === 'keeper' || kind === 'rich') {
    const tint = kind === 'keeper' ? steel : color
    cloth(
      hat,
      tint,
      [
        [0.067, 0.099, 1.28],
        [0.09, 0.109, 1.24],
        [0.141, 0.09, 1.24],
        [0.169, 0.035, 1.34, -0.02],
        [0.171, 0.001, 1, -0.02],
      ],
      0.047,
    )
    cloth(
      hat,
      kind === 'hero' ? leather : gold,
      [
        [0.069, 0.104, 1.27],
        [0.08, 0.11, 1.26],
      ],
      0.03,
    )
    if (kind === 'rich') ball(hat, color, 0.025, 0.14, -0.01, 0.149, 0.056, 0.158)
  }
  bake(hat)
  return faceMesh
}
function band(p, color, y, w, r, h = 0.009) {
  cloth(
    p,
    color,
    [
      [y, r, w],
      [y + h, r, w],
    ],
    0.016,
  )
}
// Share the wrist mesh across characters. Weapons require a curled grip.
function relaxedHand() {
  const raw = new Int16Array(handBytes.buffer, handBytes.byteOffset, handBytes.byteLength / 2)
  const end = 1 + 3 * raw[0]
  const geo = new T.BufferGeometry()
  geo.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      Float32Array.from(raw.subarray(1, end), (v) => v * 0.0001),
      3,
    ),
  )
  geo.setIndex(
    new T.BufferAttribute(new Uint16Array(raw.buffer, raw.byteOffset + end * 2, raw.length - end), 1),
  )
  geo.computeVertexNormals()
  geo.userData.keep = true
  return geo
}
const handGeometry = relaxedHand()
function sleeve(a, f, c, metal, sign, clutch) {
  const trim = metal ? steel : leather
  cloth(
    a,
    c,
    [
      [-0.336, 0.062, 1],
      [-0.306, 0.074, 1],
      [-0.29, 0.065, 1],
      [-0.268, 0.078, 1],
      [-0.21, 0.082, 1],
      [-0.16, 0.089, 1],
      [-0.085, 0.076, 1],
      [0.028, 0.081, 1],
      [0.064, 0.044, 1],
      [0.067, 0.001],
    ],
    0.066,
  )
  if (metal)
    for (let j = 0; j < 3; j++)
      cloth(
        a,
        steel,
        [
          [0.012 - j * 0.05, 0.108, 1],
          [0.097 - j * 0.05, 0.046, 1],
        ],
        0.009,
      )
  band(a, gold, metal ? -0.09 : -0.163, 1, 0.096, 0.008)
  finish(a.children[0], 9, 0.51, 1.62)
  bake(a, metal ? 0.54 : 0.04)
  cloth(
    f,
    c,
    [
      [-0.25, 0.045, 1],
      [-0.195, 0.061, 1],
      [-0.085, 0.067, 1],
      [-0.064, 0.073, 1],
      [-0.036, 0.061, 1],
      [0.009, 0.066, 1],
      [0.04, 0.045, 1],
      [0.049, 0],
    ],
    0.049,
  )
  cloth(
    f,
    trim,
    [
      [-0.25, 0.048, 1],
      [-0.075, 0.072, 1],
    ],
    0.015,
  )
  for (const y of [-0.244, -0.211, -0.089]) band(f, gold, y, 1, 0.041 - y * -0.03 + (0.26 + y) * 0.18)
  if (clutch) {
    ball(f, leather, 0, -0.293, 0, 0.036, 0.072, 0.046)
    for (let j = 0; j < 4; j++) {
      const z = 0.028 - j * 0.019
      line(f, leather, [0, -0.32, z], [sign * 0.013, -0.36, z + 0.003], 0.012, 0.01)
      line(f, leather, [sign * 0.013, -0.36, z + 0.003], [-sign * 0.051, -0.351, z], 0.011, 0.009)
    }
    line(f, leather, [-sign * 0.012, -0.27, 0.035], [-sign * 0.051, -0.318, 0.031], 0.018, 0.011)
  } else {
    const hand = mesh(f, handGeometry, leather, 0, -0.24, 0, sign, 1, 1)
    finish(hand, 8, 0.24, 1.8)
  }
  finish(f.children[0], 9, 0.51, 1.62)
  if (!metal) finish(f.children[1], 8, 0.38, 2.8)
  bake(f, metal ? 0.31 : 0.04)
}
export function pilgrim(role, armor, burden, weapon, tools, state) {
  const root = group(),
    body = group(root),
    coat = group(body),
    head = group(body, 0, 1.674, 0.018)
  const [id, base, hair] = sets[role],
    hero = role === 'hero',
    sage = role === 'sage',
    giant = role === 'giant'
  const c = hero
    ? (dyes[state?.pack?.dye]?.[1] ?? (burden ? 0x74332a : armor ? 0x1c4262 : 0xede2c2))
    : (state?.portrait?.dye ?? base)
  let look = hero ? state?.look : state?.portrait?.look
  const face = portrait(head, look?.[0] ?? id, role, state?.portrait?.hair ?? hair, c)
  const acting = performanceFor(role, hero ? 0 : individual++)
  root.userData.head = head
  root.userData.features = face
  face.material.roughness = 0.62
  root.userData.customize = (value) => {
    look = value
    const tone = (value?.[5] ?? 0) * 0.004
    face.material.color.setRGB(1 - tone * 0.81, 1 - tone, 1 - tone * 1.12)
  }
  root.userData.customize(look)
  const hem = hero ? 0.677 : sage || role === 'angel' ? 0.27 : 0.544
  finish(
    cloth(
      coat,
      hero ? 0x96755b : sage ? 0x907356 : role === 'angel' ? 0xf2dfc4 : 0x987555,
      [
        [hem, 0.294],
        [hem + 0.051, 0.29],
        [0.807, 0.212],
        [0.92, 0.186],
        [1.027, 0.171],
        [1.08, 0.181],
        [1.1, 0.176],
        [1.25, 0.212],
        [1.31, 0.201],
        [1.415, 0.19],
        [1.484, 0.125],
        [1.535, 0.074],
      ],
      0.061,
      50,
    ),
    6,
    0.62,
    1.72,
  )
  band(coat, c, hem + 0.013, 0.77, 0.301, 0.042)
  band(coat, gold, hem + 0.056, 0.77, 0.3)
  if (armor)
    for (let j = 0; j < 5; j++) {
      const r = 0.205 + 0.012 * j
      cloth(
        coat,
        steel,
        [
          [1.017 + 0.078 * j, r],
          [1.123 + 0.078 * j, r - 0.008],
        ],
        0.011,
      )
      band(coat, gold, 1.017 + 0.078 * j, 0.76, r + 0.003)
    }
  for (const sign of [-1, 1]) {
    line(coat, leather, [sign * 0.175, 1.332, 0.082], [sign * 0.102, 1.022, 0.146], 0.023)
    for (let k = 0; k < 5; k++)
      ball(coat, gold, sign * (0.11 + 0.014 * k), 1.05 + 0.079 * k, 0.149 - 0.009 * k, 0.008)
  }
  band(coat, leather, 1.009, 0.827, 0.205, 0.081)
  for (const x of [-0.043, 0.043]) box(coat, gold, x, 1.049, 0.174, 0.011, 0.065, 0.009)
  for (const y of [1.018, 1.081]) box(coat, gold, 0, y, 0.174, 0.095, 0.01, 0.01)
  ball(coat, leather, -0.184, 0.95, 0.093, 0.082, 0.102, 0.053)
  ball(coat, gold, -0.184, 0.966, 0.146, 0.012)
  // Bound linen, embossed shoulder scallops and a rolled leather welt.
  for (let i = 0; i < 3; i++) {
    const r = 0.107 + i * 0.008
    finish(
      cloth(
        coat,
        i === 1 ? 0x896747 : 0xc4ad8b,
        [
          [1.56 - i * 0.018, r],
          [1.581 - i * 0.018, r - 0.005],
        ],
        0.041,
      ),
      9,
      0.41,
      1.21,
    )
  }
  // Wool mantle and neck folds
  shawl(coat, c, sage)
  finish(
    cloth(coat, 0x25212b, [
      [1.41, 0.129, 1],
      [1.534, 0.116, 1],
      [1.59, 0.1, 1],
    ]),
    9,
    0.6,
    1.5,
  )
  if (hero || sage) {
    // Overlapping linen folds under the jaw, recessed inside the hood.
    for (let j = 0; j < 3; j++) {
      const fold = finish(
        cloth(coat, j === 1 ? 0x483637 : 0x30262a, [
          [1.454 + j * 0.033, 0.126 - j * 0.007, 1],
          [1.471 + j * 0.033, 0.131 - j * 0.007, 1],
          [1.484 + j * 0.033, 0.135 - j * 0.007, 1],
          [1.495 + j * 0.033, 0.13 - j * 0.007, 1],
          [1.507 + j * 0.033, 0.116 - j * 0.007, 1],
        ]),
        9,
        0.46,
        1.2,
      )
      const seam = fold.geometry.attributes.position
      for (let k = 0; k < seam.count; k++) {
        const x = seam.getX(k),
          z = seam.getZ(k)
        seam.setY(k, seam.getY(k) + Math.sin(x * 38 + j) * 0.005 - Math.max(z, 0) * 0.14)
      }
      fold.geometry.computeVertexNormals()
      fold.rotation.z = j % 2 ? 0.14 : -0.13
      fold.position.x = 1.49 * fold.rotation.z
    }
  }
  if (burden) {
    const bag = group(coat, 0, 1.15, -0.326)
    finish(
      cloth(
        bag,
        0xd6ab80,
        [
          [-0.367, 0.07],
          [-0.304, 0.246],
          [-0.17, 0.314],
          [0.072, 0.326],
          [0.248, 0.278],
          [0.313, 0.188],
          [0.34, 0.129],
          [0.396, 0.176],
          [0.429, 0.06],
        ],
        0.088,
        48,
      ),
      6,
      0.61,
      2,
    )
    for (const sign of [-1, 1]) {
      const x = sign * 0.131
      for (const [y, z] of [
        [0.109, -0.244],
        [-0.131, -0.238],
      ]) {
        for (const dy of [-0.03, 0.03]) box(bag, gold, x, y + dy, z - 0.023, 0.079, 0.008, 0.014)
        for (const dx of [-0.036, 0.036]) box(bag, gold, x + dx, y, z - 0.023, 0.009, 0.067, 0.014)
        box(bag, gold, x, y, z - 0.032, 0.007, 0.061, 0.006)
      }
      for (let j = 0; j < 14; j++) {
        const y = -0.294 + j * 0.042,
          z = -0.249 + 0.91 * Math.pow(y - 0.004, 2)
        finish(box(bag, 0xad7850, x, y, z, 0.057, 0.056, 0.027), 8, 0.14, 2.76)
        ball(bag, 0xd19850, x, y, z - 0.014, 0.004)
      }
      for (let j = 0; j < 3; j++) {
        const y = 0.044 * j - 0.044
        line(bag, leather, [sign * 0.129, y, -0.24], [-sign * 0.129, y + 0.052, -0.24], 0.009)
      }
      line(bag, leather, [sign * 0.196, 0.27, -0.169], [sign * 0.166, 0.296, 0.419], 0.024)
    }
    for (let i = 0; i < 3; i++) band(bag, 0x9b744c, 0.322 + i * 0.014, 0.84, 0.152, 0.014)
  }
  insignia(coat, role, armor, burden)
  bake(coat, armor ? 0.25 : 0)
  const limbs = []
  for (const sign of [-1, 1]) {
    const arm = group(body, sign * 0.232, 1.401, 0),
      elbow = group(arm, 0, -0.307, 0)
    const upper = group(arm),
      lower = group(elbow)
    const grip = sign === -1 && hero
    sleeve(upper, lower, c, armor, sign, grip || (hero && armor))
    if (armor) {
      const pauldron = group(arm)
      for (let i = 0; i < 3; i++) {
        const y = -0.124 + i * 0.063,
          r = 0.111 + 0.009 * i
        cloth(
          pauldron,
          steel,
          [
            [y, r],
            [y + 0.052, r - 0.004],
            [y + 0.078, r - 0.026],
          ],
          0.001,
        )
        band(pauldron, gold, y + 0.006, 1, r + 0.003, 0.009)
        for (let j = -2; j <= 2; j++)
          ball(pauldron, gold, sign * r * Math.cos(j * 0.58), y + 0.026, r * Math.sin(j * 0.58), 0.006)
      }
      temper(bake(pauldron, 0.57).material, true)
    }
    if (hero && state?.kit.armor) {
      const cuff = group(elbow)
      for (let i = 0; i < 4; i++) {
        const y = -0.225 + i * 0.038
        mesh(cuff, new T.CylinderGeometry(0.062 + i * 0.004, 0.058 + i * 0.004, 0.044, 24), steel, 0, y, 0)
        band(cuff, gold, y - 0.021, 1, 0.061 + 0.004 * i, 0.008)
      }
      if (state.kit.socket === 2 && grip) {
        ball(cuff, gold, 0.071 * sign, -0.165, 0, 0.015, 0.049, 0.031)
        mesh(cuff, 'gem', 0x22f4d6, 0.08 * sign, -0.165, 0, 0.019, 0.04, 0.024)
      }
      temper(bake(cuff, 0.45).material, true)
    }
    const leg = group(root, sign * 0.102, 0.881, 0),
      shin = group(leg, 0, -0.415, 0.02),
      thigh = group(leg)
    cloth(
      thigh,
      0x473a35,
      [
        [-0.452, 0.057, 1],
        [-0.39, 0.078, 1],
        [-0.348, 0.081, 1],
        [-0.29, 0.077, 1],
        [-0.18, 0.098, 1],
        [0.075, 0.109, 1],
      ],
      0.05,
    )
    bake(thigh)
    cloth(
      shin,
      leather,
      [
        [-0.401, 0.063, 1],
        [-0.33, 0.059, 1],
        [-0.31, 0.072, 1],
        [-0.28, 0.061, 1],
        [-0.14, 0.081, 1],
        [-0.062, 0.079, 1],
        [-0.053, 0.088, 1],
        [0.028, 0.082, 1],
      ],
      0.034,
    )
    for (let i = 0; i < 3; i++) band(shin, 0x261710, -0.061 - 0.031 * i, 1, 0.085, 0.022)
    ball(shin, leather, 0, -0.393, 0.049, 0.071, 0.064, 0.138)
    ball(shin, 0x231915, 0, -0.441, 0.05, 0.074, 0.019, 0.144)
    bake(shin)
    let tool
    if (grip) {
      tool = tools.equip(elbow, weapon, state?.kit)
      tool.position.set(0.037, -0.332, 0.012)
      if (!hero || !weapon) tool.position.y = -0.392
    }
    const buckler = armor && sign === 1 ? tools.shield(elbow) : null
    if (buckler) {
      buckler.position.set(0.069, -0.262, 0.11)
      root.userData.shield = buckler
    }
    if (tool) root.userData.weapon = tool
    limbs.push({ arm, elbow, leg, shin, sign, tool, buckler })
  }
  const cape = group(body, 0, 1.442, -0.097)
  mantle(cape, c, armor, burden)
  const pivot = new T.Quaternion(),
    target = new T.Euler()
  const contact = new T.Mesh(
    new T.PlaneGeometry(1.52, 1.28),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 st;void main(){gl_FragColor=vec4(.018,.008,.002,.82*exp(-dot(st,st)*20.));}',
    }),
  )
  contact.rotation.x = -Math.PI / 2
  contact.position.y = 0.026
  root.add(contact)
  const wings = role === 'angel' ? [-1, 1].map((i) => tools.wing(body, i, false)) : []
  root.scale.setScalar(giant ? 2.74 : sage ? 0.979 : 1)
  let listen = 0,
    spoken = false,
    start = 0,
    keys,
    nod = 0,
    prev = 0
  root.userData.pose = (t, walk = 0, attack = 0, guard = 0, hurt = 0, talk = false, motion = {}) => {
    if (spoken !== talk) {
      spoken = talk
      keys = typeof spoken === 'string' ? phrase(spoken) : null
      start = t
    }
    listen = motion.listening ? listen + Math.min(0.1, Math.max(0, t - prev)) : 0
    const reaction = motion.partner
      ? motion.partner.reaction || 0
      : listen
        ? Math.exp(-(((listen - 5.43) / 0.265) ** 2))
        : 0
    const voice = motion.voice
    const pose = voice ? voice.pose : keys ? expression(keys, t - start) : null
    const ease = 1 - Math.exp(-Math.max(0, t - prev) * 8)
    prev = t
    nod += ((pose?.[3] ?? 0) - nod) * ease

    const {
      swing = 0,
      wind = 0,
      follow = 0,
      reach = 0,
      power = 0,
      heavy = false,
      dodge = 0,
      sideStep = 0,
      run = 0,
      ready = 0,
    } = motion
    const lift = voice?.raise || 0,
      turn = voice?.turn || 0,
      breath = voice?.pause || 0,
      emphasisPose = voice?.gesture || 0
    const active = voice
      ? voice.time > 0 && voice.time < voice.duration
      : !!talk && (!keys || t - start < keys.at(-1).at + 0.16)
    const performance = acting(t, ease, walk, run, motion, active || !!motion.activity, hurt)
    const { gait, attack: cut, speaking, emphasis } = performance
    const sword = hero && weapon === 1 && cut
    const blend = sword ? power * 0.62 : 0
    express(face, look, performance, pose, role, ready, power, t, voice, motion.partner, ease)
    if (reaction) {
      face.morphTargetInfluences[9] += 0.32 * reaction
      face.morphTargetInfluences[12] += 0.27 * reaction
    }
    const cycle = motion.phase ?? t * 8.87,
      step = Math.sin(cycle) * walk
    const book = hero && weapon === 2
    const slam = hero && weapon === 0 && motion.skill
    const brace = hero && weapon === 1 && motion.skill ? reach : 0
    const gesture = hero ? 0 : Math.sin(attack * Math.PI)
    const accent = voice ? voice.accent : active ? (1 + Math.sin((t - start) * 2.1)) * 0.5 : 0
    const crouch = (slam ? 0.196 * reach : 0) + 0.099 * dodge + 0.047 * guard + 0.044 * wind + 0.038 * ready
    const twist =
      gait[2] * walk * 0.74 +
      (cut ? cut[2] * blend : 0) +
      (speaking ? speaking[2] * emphasis * 0.42 : 0) +
      0.018 * Math.sin(t) +
      turn * 0.082 +
      0.15 * ready -
      swing * (book ? 0.19 : 0.72) +
      guard * 0.21
    const lean =
      (slam ? 0.21 * reach : 0) +
      0.09 * gesture +
      0.023 * emphasisPose -
      0.021 * breath +
      (burden ? 0.128 : 0.009) +
      walk * (0.056 + 0.14 * run) +
      0.36 * dodge +
      0.128 * follow -
      0.08 * wind -
      0.156 * hurt
    body.rotation.set(
      lean + gait[1] * walk * 0.24,
      twist,
      gait[3] * walk * 0.82 - sideStep * (0.1 + 0.23 * dodge),
    )
    // Rotate about the waist rather than orbiting the character's feet.
    body.position.set(
      sideStep * 0.078,
      0.006 * Math.sin(2.4 * t) + breath * 0.009 + walk * (gait[0] + 0.022) - crouch,
      -Math.sin(lean) * 0.92 + reach * 0.126,
    )
    head.rotation.set(
      -lean * 0.65 +
        0.016 * Math.sin(t * 2) +
        nod * 0.072 +
        0.116 * reaction -
        lift * 0.111 +
        breath * 0.047,
      -twist * 0.84 + turn * 0.097 + (motion.glance || 0) + (talk ? 0.024 : 0.062) * Math.sin(t * 1.25),
      sideStep * 0.09 -
        0.049 * turn +
        0.064 * lift +
        Math.sin(t * 1.6 + performance.phase) * 0.045 * emphasis,
    )
    for (const { arm, elbow, leg, shin, sign, tool, buckler } of limbs) {
      const wave = step * sign
      const j = sign < 0 ? 4 : 10
      const bend = (0.15 * ready + 0.25 * guard + 0.32 * wind + 0.51 * dodge) * (1 - 0.72 * walk)
      leg.position.y = 0.881 - crouch * 0.58 + (gait[0] + 0.018) * walk
      leg.rotation.x = gait[j] * walk - bend * 0.54 + sign * (0.18 * ready + 0.23 * follow) * (1 - walk)
      leg.rotation.z =
        sign * (0.04 + 0.098 * ready + dodge * 0.18) + sideStep * wave * 0.47 + gait[j + 1] * walk * 0.64
      shin.rotation.x = gait[j + 2] * walk + 0.046 + bend
      arm.rotation.z = sign * (0.126 + 0.025 * Math.sin(t * 1.4) + 0.12 * ready) + gait[j + 4] * walk * 0.66
      arm.rotation.x = gait[j + 3] * walk
      elbow.rotation.x = -0.237 * (1 - walk) + gait[j + 5] * walk - (sign > 0 ? nod * 0.92 : 0)
      if (speaking) {
        arm.rotation.x += speaking[j + 3] * emphasis * 0.73
        arm.rotation.z += speaking[j + 4] * emphasis * 0.66
        elbow.rotation.x += speaking[j + 5] * emphasis * 0.69
      }
      if (!hero) {
        // The keeper reaches for the gate. The guide points ahead and Hope offers a hand.
        const present = sign > 0 ? guard || accent * (sage ? 0.47 : role === 'hope' ? 0.55 : 0.22) : gesture
        arm.rotation.x -= present * 1.08 + (sign < 0 ? 0.49 * emphasisPose : 0)
        arm.rotation.z += sign * (0.28 * present + (role === 'angel' ? 0.42 : 0))
        elbow.rotation.x -= 0.42 * present + (sign < 0 ? 0.67 * emphasisPose : 0)
        if (giant) arm.rotation.z += sign * 0.2
      }
      if (tool) {
        arm.rotation.x =
          -0.21 +
          0.37 * gait[j + 3] * walk -
          0.18 * ready -
          0.94 * power -
          (heavy ? 0.98 : 0) * wind -
          0.24 * reach
        arm.rotation.z = -0.2 - 0.16 * ready - 0.53 * swing + 0.23 * guard
        elbow.rotation.x = -0.67 - 0.14 * wave - 0.49 * wind + 0.54 * reach - 0.21 * ready
        if (sword) {
          arm.rotation.x += (cut[7] - arm.rotation.x) * blend
          arm.rotation.z += (cut[8] - 0.16 - arm.rotation.z) * blend * 0.66
          elbow.rotation.x += (cut[9] - elbow.rotation.x) * blend
        }
        if (slam) {
          arm.rotation.x += 1.38 * reach - 0.89 * wind
          arm.rotation.z += 0.53 * swing
          elbow.rotation.x += 0.19 * reach
        }
        if (book) arm.rotation.x -= 0.35 * power
        pivot.copy(arm.quaternion).multiply(elbow.quaternion).invert()
        if (motion.listening && !weapon) target.set(0.018, -0.11, -0.12, 'YXZ')
        else
          target.set(
            book
              ? -0.46 - power * 0.37
              : 0.28 +
                  0.046 * wave +
                  0.22 * run +
                  0.59 * reach +
                  1.01 * follow -
                  (heavy ? 1.04 : 0.61) * wind,
            book ? -0.29 : -0.35 - 0.23 * reach,
            book ? 0.12 : 0.33 + 0.12 * ready + (heavy ? 0.27 : 1.36) * swing + 0.47 * dodge,
            'YXZ',
          )
        if (slam) target.set(0.26 + 0.05 * wind, -0.35, 0.33 + 0.12 * ready - 0.37 * reach)
        tool.quaternion.setFromEuler(target).premultiply(pivot)
        tool.position.y = book ? -0.294 : -0.333
      } else if (buckler) {
        guard = Math.max(guard, brace)
        arm.rotation.x = -0.21 - 0.66 * guard + 0.18 * power - 0.28 * ready
        arm.rotation.z = 0.31 - 0.38 * guard + 0.24 * power
        elbow.rotation.x = -0.88 - 0.45 * guard
        pivot.copy(arm.quaternion).multiply(elbow.quaternion).invert()
        buckler.quaternion
          .setFromEuler(target.set(0.17 - 0.18 * guard, 1.14 * (1 - guard) - 0.22 * ready, 0.09 * wave))
          .premultiply(pivot)
      }
    }
    cape.rotation.x =
      0.113 +
      walk * (0.19 + 0.2 * run) +
      0.26 * dodge +
      0.044 * Math.cos(3 * t) +
      gust.value * 0.097 * Math.sin(5 * t)
    cape.rotation.y = -twist * 0.61 + 0.072 * step
    cape.rotation.z = 0.036 * Math.cos(t * 2.9) + 0.07 * (step + sideStep)
    wings.forEach((w, i) => (w.rotation.y = (i ? 1 : -1) * (0.46 + 0.18 * Math.sin(t * 2))))
  }
  return root
}
