import * as T from 'three'
import data from './head.bin'
import { group, cloth, mesh, line, ball, box, bake } from './forms.js'
import { texture, finish, gust } from './materials.js'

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
function portrait(parent, face, kind, hair, color) {
  const count = headData[0],
    xyz = [],
    uv = [],
    jaw = [],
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
    const lower = Math.max(0, Math.min(1, (7.58 - y) * 13)) * Math.max(0, z - 0.5)
    jaw.push(0, -0.012 * lower, -0.004 * lower)
    const occlusion = 0.56 + 0.44 * Math.min(1, Math.max(0, z - 0.1))
    tone.push(occlusion, occlusion, occlusion)
  }
  geo.setIndex(new T.BufferAttribute(new Uint16Array(headData.buffer, 2 * (1 + count * 3)), 1))
  for (const [k, a] of Object.entries({ position: xyz, uv, color: tone }))
    geo.setAttribute(k, new T.Float32BufferAttribute(a, k === 'uv' ? 2 : 3))
  geo.computeVertexNormals()
  geo.morphTargetsRelative = true
  geo.morphAttributes.position = [new T.Float32BufferAttribute(jaw, 3)]
  const faceMesh = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ map: texture('faces.webp'), vertexColors: true, roughness: 0.74 }),
  )
  faceMesh.castShadow = true
  parent.add(faceMesh)
  const hat = group(parent)
  // layered locks follow the skull, leaving the forehead and ears exposed
  const long = kind === 'sage' || kind === 'hero' || kind === 'angel'
  for (let i = 0; i < 37; i++) {
    const a = 1.07 + i * 0.114,
      dx = Math.sin(a),
      dz = Math.cos(a)
    const length = (long ? 0.205 : 0.138) + 0.016 * Math.sin(i * 4.1)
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
  ball(hat, hair, 0, 0.077, -0.009, 0.088, 0.063, 0.119)
  if (kind === 'keeper' || kind === 'rich' || kind === 'hero' || kind === 'sage') {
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
  ball(f, leather, 0, -0.293, 0, 0.036, 0.072, 0.046)
  for (let j = 0; j < 4; j++) {
    const z = 0.028 - j * 0.019
    line(f, leather, [0, -0.32, z], [sign * 0.013, -0.36, z + 0.003], 0.012, 0.01)
    line(
      f,
      leather,
      [sign * 0.013, -0.36, z + 0.003],
      [-sign * (clutch ? 0.051 : 0.006), clutch ? -0.351 : -0.388, z],
      0.011,
      0.009,
    )
  }
  line(f, leather, [-sign * 0.012, -0.27, 0.035], [-sign * 0.051, -0.318, 0.031], 0.018, 0.011)
  bake(f, metal ? 0.31 : 0.04)
}
export function pilgrim(role, armor, burden, weapon, tools) {
  const root = group(),
    body = group(root),
    coat = group(body),
    head = group(body, 0, 1.674, 0.018)
  const [id, c, hair] = sets[role],
    hero = role === 'hero',
    sage = role === 'sage',
    giant = role === 'giant'
  const face = portrait(head, id, role, hair, c)
  const hem = hero ? 0.677 : sage || role === 'angel' ? 0.27 : 0.544
  finish(
    cloth(
      coat,
      0xf2daca,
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
    8,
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
  // Wool mantle and neck folds
  for (let i = 0; i < 5; i++) {
    const r = 0.305 - 0.035 * i
    finish(
      cloth(
        coat,
        c,
        [
          [1.302 + i * 0.032, r, 0.674 + i * 0.08],
          [1.372 + i * 0.032, r - 0.034, 0.674 + i * 0.08],
          [1.414 + i * 0.025, r - 0.092, 0.71 + i * 0.08],
        ],
        0.059,
        48,
      ),
      6,
      1.21,
      2.23,
    )
  }
  ball(coat, gold, 0.11, 1.362, 0.185, 0.032, 0.032, 0.015)
  ball(coat, 0x204456, 0.11, 1.362, 0.199, 0.019, 0.019, 0.007)
  if (burden) {
    const bag = group(coat, 0, 1.15, -0.326)
    finish(
      cloth(
        bag,
        0xe7c799,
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
      8,
      0.61,
      2,
    )
    for (const sign of [-1, 1]) {
      line(bag, leather, [sign * 0.2, 0.27, -0.169], [sign * 0.148, -0.29, -0.169], 0.031)
      line(bag, leather, [sign * 0.196, 0.27, -0.169], [sign * 0.166, 0.296, 0.419], 0.024)
    }
    for (let i = 0; i < 3; i++) band(bag, 0x9b744c, 0.322 + i * 0.014, 0.84, 0.152, 0.014)
  }
  bake(coat, armor ? 0.25 : 0)
  const limbs = []
  for (const sign of [-1, 1]) {
    const arm = group(body, sign * 0.232, 1.401, 0),
      elbow = group(arm, 0, -0.307, 0)
    const upper = group(arm),
      lower = group(elbow)
    const grip = sign === -1 && hero
    sleeve(upper, lower, c, armor, sign, grip)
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
      tool = tools.equip(elbow, hero ? weapon : 0)
      tool.position.set(0.037, -0.332, 0.012)
      if (!hero || !weapon) tool.position.y = -0.392
    }
    if (armor && sign === 1) tools.shield(elbow).position.set(-0.03, -0.26, 0.128)
    limbs.push({ arm, elbow, leg, shin, sign, tool })
  }
  const cape = group(body, 0, 1.442, -0.097)
  cloth(
    cape,
    c,
    [
      [-1.127, 0.362, 0.19, -0.185],
      [-0.989, 0.36, 0.23, -0.182],
      [-0.76, 0.31, 0.26, -0.166],
      [-0.53, 0.249, 0.31, -0.097],
      [-0.122, 0.235, 0.32, -0.056],
      [0.023, 0.16, 0.3, -0.011],
    ],
    0.126,
    48,
  )
  bake(cape)
  const wings = role === 'angel' ? [-1, 1].map((i) => tools.wing(body, i, false)) : []
  root.scale.setScalar(giant ? 2.74 : sage ? 0.979 : 1)
  root.userData.pose = (t, walk = 0, attack = 0, guard = 0, hurt = 0, talk = false) => {
    const cycle = t * 8.87,
      step = Math.sin(cycle) * walk,
      strike = Math.sin(attack * Math.PI)
    body.rotation.set(
      (burden ? 0.12 : 0.008) + walk * 0.045 + strike * 0.087 - hurt * 0.17,
      step * 0.092 + strike * 0.51 + 0.026 * Math.sin(t),
      0.019 * Math.cos(cycle) * walk,
    )
    body.position.set(0, 0.006 * Math.sin(2.4 * t) + Math.abs(step) * 0.027, -body.rotation.x * 0.91)
    head.rotation.set(
      (burden ? -0.079 : 0) + 0.025 * Math.sin(t * 2) + (talk ? 0.072 * Math.sin(t * 4) : 0),
      0.082 * Math.sin(t * 1.25) - step * 0.08,
      0,
    )
    face.morphTargetInfluences[0] = talk ? 0.46 + 0.36 * Math.sin(17 * t) + 0.17 * Math.cos(27 * t) : 0
    for (const { arm, elbow, leg, shin, sign, tool } of limbs) {
      const wave = step * sign,
        lift = Math.max(0, -Math.cos(cycle) * sign) * walk
      leg.rotation.x = 0.452 * wave - 0.241 * lift
      shin.rotation.x = 0.78 * lift + 0.053
      arm.rotation.z = sign * (0.122 + 0.032 * Math.sin(t * 1.4) + strike * 0.22)
      arm.rotation.x = 0.302 * wave - (sign < 0 ? strike * 1.3 : guard * 0.94)
      elbow.rotation.x =
        -0.26 -
        lift * 0.24 -
        (sign > 0 ? (talk ? 0.61 + 0.46 * Math.sin(t * 3) : guard * 0.39) : tool ? 0.77 : 0)
      if (tool) tool.rotation.x = 0.25 - arm.rotation.x - elbow.rotation.x + strike * 1.21
    }
    cape.rotation.x = 0.103 + walk * 0.21 + 0.054 * Math.cos(3 * t) + gust.value * 0.097 * Math.sin(5 * t)
    wings.forEach((w, i) => (w.rotation.y = (i ? 1 : -1) * (0.46 + 0.18 * Math.sin(t * 2))))
  }
  return root
}
