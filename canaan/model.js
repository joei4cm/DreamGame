import * as T from 'three'
import { tiles, nodes, ports, edges } from './board.js'
export const colors = ['#ed5440', '#188ee5', '#983cbe', '#24ac75']
export const soils = [0x75a243, 0xadd552, 0xebb343, 0xd87642, 0x959695, 0xf59832]
let seed = 4524
export function rand() {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
const tau = Math.PI * 2
const box = new T.BoxGeometry(),
  ball = new T.IcosahedronGeometry(1, 0),
  round = new T.DodecahedronGeometry(1, 0)
const cylinder = (n, r = 1) => new T.CylinderGeometry(r, 1, 1, n)
const post = cylinder(8),
  disk = cylinder(16),
  cone = cylinder(7, 0),
  peak = cylinder(6, 0.17),
  hex = cylinder(6),
  bank = cylinder(6, 0.94)
const matrix = new T.Matrix4(),
  rot = new T.Euler(),
  col = new T.Color(),
  v = new T.Vector3()
const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.84, side: T.DoubleSide })
let positions = [],
  colorsArray = []
// Bake all static parts into one vertex-coloured mesh per animated group.
function shape(geo, c, x, y, z, w, h, d, ry = 0, rz = 0, rx = 0) {
  matrix
    .makeRotationFromEuler(rot.set(rx, ry, rz, 'YXZ'))
    .scale(v.set(w, h, d))
    .setPosition(x, y, z)
  col.set(c)
  const a = geo.attributes.position,
    idx = geo.index
  for (let i = 0; i < (idx ? idx.count : a.count); i++) {
    v.fromBufferAttribute(a, idx ? idx.getX(i) : i).applyMatrix4(matrix)
    positions.push(v.x, v.y, v.z)
    colorsArray.push(col.r, col.g, col.b)
  }
}
function bake() {
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colorsArray, 3))
  g.computeVertexNormals()
  positions = []
  colorsArray = []
  const m = new T.Mesh(g, mat)
  m.castShadow = m.receiveShadow = true
  return m
}
const B = (...a) => shape(box, ...a),
  R = (...a) => shape(ball, ...a),
  P = (...a) => shape(post, ...a)
const ivory = 0xffedc3,
  gold = 0xf6ad31,
  dark = 0x583621,
  stone = 0xe5b47b
function pine(x, y, z, s) {
  P(dark, x, y + s * 0.24, z, s * 0.067, s * 0.48, s * 0.067)
  for (let j = 0; j < 3; j++)
    shape(
      cone,
      [0x145543, 0x217454, 0x3d935b][j],
      x,
      y + (0.42 + j * 0.22) * s,
      z,
      s * (0.32 - 0.05 * j),
      s * 0.62,
      s * (0.32 - 0.05 * j),
      j,
    )
}
function palm(x, y, z, s) {
  P(0x966135, x, y + 0.38 * s, z, s * 0.045, s * 0.76, s * 0.045, 0, 0.1)
  for (let i = 0; i < 8; i++) {
    const a = (i * tau) / 8
    R(
      i % 2 ? 0x438138 : 0x88ae31,
      x + Math.cos(a) * s * 0.17,
      y + s * (0.75 + 0.05 * (i % 2)),
      z - Math.sin(a) * s * 0.17,
      0.26 * s,
      0.045 * s,
      0.098 * s,
      a,
      i % 2 ? 0.38 : -0.35,
    )
  }
}
function person(x, y, z, s, c) {
  for (const sign of [-1, 1]) {
    B(dark, x + sign * s * 0.09, y + 0.12 * s, z, s * 0.1, s * 0.24, s * 0.12)
    P(0xaf6439, x + sign * s * 0.21, y + 0.5 * s, z, s * 0.055, s * 0.32, s * 0.055, 0, sign * 0.22)
  }
  shape(cylinderBody, c, x, y + s * 0.42, z, 0.22 * s, 0.54 * s, 0.18 * s)
  P(0xbd723e, x, y + s * 0.78, z, s * 0.148, s * 0.27, s * 0.148)
  R(ivory, x, y + s * 0.94, z, s * 0.22, s * 0.14, s * 0.2)
  B(ivory, x, y + s * 0.77, z - s * 0.135, s * 0.32, s * 0.35, s * 0.1)
  B(dark, x, y + s * 0.715, z + s * 0.137, s * 0.205, s * 0.12, s * 0.045)
}
const cylinderBody = cylinder(7, 0.7)
function house(x, z, s, c, tower = false) {
  const h = s * (tower ? 1.4 : 0.77)
  B(ivory, x, h / 2, z, s, h, s * 0.85)
  B(stone, x, 0.05 * s, z, s * 1.03, s * 0.1, s * 0.88)
  B(c, x, h, z, s * 1.08, 0.12 * s, s * 0.93)
  if (tower) {
    for (let i = -1; i <= 1; i++)
      for (const sign of [-1, 1])
        B(ivory, x + s * i * 0.39, h + s * 0.11, z + sign * 0.34 * s, 0.21 * s, 0.18 * s, 0.16 * s)
  } else shape(peak, c, x, h + 0.17 * s, z, s * 0.63, 0.34 * s, s * 0.57)
  B(dark, x, s * 0.22, z + s * 0.433, s * 0.21, s * 0.43, s * 0.02)
  for (let i of [-1, 1]) {
    B(0x6d4d39, x + i * s * 0.309, h * 0.68, z + s * 0.432, s * 0.12, s * 0.21, s * 0.02)
    B(dark, x + i * s * 0.503, h * 0.64, z, 0.025 * s, 0.23 * s, 0.21 * s)
  }
}
export function building(id, level) {
  const c = colors[id]
  P(0x533824, 0, 0.02, 0, 0.37, 0.05, 0.37)
  P(c, 0, 0.061, 0, 0.36, 0.04, 0.36)
  house(-0.065, 0, 0.32, c, level === 2)
  house(0.13, 0.1, 0.205, c)
  if (level === 2) {
    house(0.18, -0.13, 0.23, c, true)
    shape(round, gold, -0.065, 0.48, 0, 0.128, 0.115, 0.128)
  }
  P(dark, -0.21, 0.4, -0.09, 0.014, 0.76, 0.014)
  B(c, -0.066, 0.724, -0.09, 0.29, 0.145, 0.018)
  B(ivory, -0.15, 0.724, -0.077, 0.027, 0.105, 0.009)
  person(0.04, 0.07, 0.25, 0.21, c)
  return bake()
}
export function road(e, id) {
  const a = nodes[e.a],
    b = nodes[e.b],
    angle = Math.atan2(a.z - b.z, b.x - a.x)
  B(0x683a22, 0, 0.035, 0, 1, 0.067, 0.17, angle)
  B(colors[id], 0, 0.08, 0, 0.985, 0.068, 0.136, angle)
  for (let i = -2; i <= 2; i++)
    B(
      i === 0 ? ivory : colors[id],
      i * 0.18 * Math.cos(angle),
      0.12,
      -i * 0.18 * Math.sin(angle),
      0.11,
      0.015,
      0.085,
      angle,
    )
  return bake()
}
function sheep(x, z, s) {
  R(0xfffcea, x, 0.1 * s, z, 0.14 * s, 0.105 * s, 0.09 * s)
  R(0x533c2a, x + 0.12 * s, 0.11 * s, z, 0.065 * s, 0.07 * s, 0.065 * s)
  for (const d of [-1, 1]) B(dark, x + d * 0.065 * s, 0.036 * s, z, 0.033 * s, 0.073 * s, 0.07 * s)
}
function mountain(x, z, s, c) {
  shape(peak, c, x, s * 0.49, z, s * 0.53, s, s * 0.45, x, 0.11)
  shape(peak, 0xe4dacc, x - 0.042 * s, s * 0.875, z, s * 0.201, s * 0.25, s * 0.186, x, 0.11)
}
function tile(t) {
  const { x, z, type: k } = t,
    ang = Math.PI / 6
  shape(bank, 0xac6a40, x, -0.21, z, 1.033, 0.38, 1.033, ang)
  shape(hex, 0xe8b579, x, -0.07, z, 0.997, 0.06, 0.997, ang)
  shape(bank, soils[k], x, -0.033, z, 0.988, 0.085, 0.988, ang)
  for (let i = 0; i < 46; i++) {
    let a = rand() * tau,
      r = 0.78 * Math.sqrt(rand()),
      s = 0.015 + rand() * 0.052
    R(
      i % 3 ? soils[k] : [0xa1c445, 0xe4ea7d, 0xffdf67, 0xffb45c, 0xcfc7a5, 0xffcc6b][k],
      x + r * Math.cos(a),
      0.014,
      z + r * Math.sin(a),
      s,
      0.019,
      s * 0.68,
      a,
    )
  }
  if (k === 2) {
    for (let i = -5; i <= 5; i++)
      for (let j = -6; j <= 6; j++) {
        if (i * i + j * j * 0.62 > 31) continue
        const h = 0.042 + rand() * 0.094
        B(
          [0xffdf6c, 0xe89518, 0xffc334, 0xfbc538][(i + 6) % 4],
          x + 0.124 * i,
          h / 2,
          z + 0.095 * j,
          0.092,
          h,
          0.088,
        )
      }
    for (let i = 0; i < 3; i++) P(0xfad66a, x + 0.28 + i * 0.1, 0.093, z + 0.43, 0.09, 0.17, 0.09)
    person(x - 0.45, 0.015, z + 0.22, 0.31, 0xbc5527)
  } else if (k === 0) {
    for (let i = 0; i < 17; i++) {
      const a = i * 2.4,
        r = 0.32 + rand() * 0.42
      pine(x + r * Math.cos(a), 0.01, z + r * Math.sin(a), 0.29 + rand() * 0.47)
    }
  } else if (k === 1) {
    for (let i = 0; i < 6; i++)
      sheep(x + Math.cos(i + 0.2) * 0.54, z + Math.sin(i + 0.2) * 0.5, 0.62 + rand() * 0.36)
    pine(x - 0.55, 0, z - 0.3, 0.46)
    person(x + 0.35, 0.02, z - 0.46, 0.34, 0xb25533)
  } else if (k === 4) {
    mountain(x - 0.21, z - 0.27, 0.88, 0x676879)
    mountain(x + 0.25, z - 0.14, 0.71, 0x82899b)
    mountain(x - 0.45, z + 0.18, 0.435, 0x7c7774)
    for (let i = 0; i < 6; i++)
      pine(x + rand() * 0.8 - 0.4, 0, z + 0.35 + rand() * 0.21, 0.21 + rand() * 0.18)
  } else {
    for (let i = 0; i < 16; i++) {
      const a = i * 2.4,
        s = 0.1 + rand() * 0.18,
        r = 0.36 + rand() * 0.27
      shape(
        round,
        k === 5 ? [0xf19522, 0xf2b457, 0x2f9986][i % 3] : [0xaf4328, 0xd9572c, 0xef9251][i % 3],
        x + r * Math.cos(a),
        0.04,
        z + r * Math.sin(a),
        s,
        0.16 + rand() * 0.33,
        s * 0.88,
        i,
      )
    }
    B(dark, x, 0.145, z - 0.34, 0.39, 0.31, 0.18)
    for (let j = -1; j <= 1; j += 2) B(0xc48948, x + 0.159 * j, 0.145, z - 0.23, 0.061, 0.32, 0.07)
    B(stone, x, 0.318, z - 0.23, 0.446, 0.06, 0.08)
  }
}
function temple() {
  for (let j = 0; j < 4; j++)
    B(j % 2 ? stone : ivory, 0, -0.095 + 0.091 * j, 2.69, 3.82 - 0.23 * j, 0.128, 1.77 - 0.15 * j)
  for (let j = 0; j < 7; j++) B(ivory, 0, 0.194 - 0.056 * j, 3.29 + j * 0.106, 1.08, 0.08, 0.15)
  B(ivory, 0, 0.69, 2.51, 1.68, 1.01, 0.81)
  B(0xbe6925, 0, 0.68, 2.932, 0.67, 1.02, 0.052)
  B(gold, 0, 0.625, 2.963, 0.54, 0.84, 0.018)
  B(dark, 0, 0.63, 2.98, 0.022, 0.85, 0.013)
  for (let i of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      let x = i * (0.51 + 0.346 * j)
      B(stone, x, 0.625, 3, 0.215, 0.92, 0.225)
      for (let k of [0.28, 1.01]) B(gold, x, k, 3, 0.278, 0.105, 0.28)
    }
    B(0xb43622, i * 0.72, 0.793, 2.94, 0.18, 0.63, 0.021)
    B(ivory, i * 1.18, 0.59, 2.41, 0.656, 0.85, 1)
    palm(i * 1.63, 0, 3.1, 1.04)
    palm(i * 1.92, 0, 3.32, 0.66)
    person(i * 0.4, 0.08, 3.64, 0.44, i < 0 ? 0x187b96 : 0xaf2814)
  }
  for (let j = 0; j < 3; j++)
    B(j === 1 ? ivory : gold, 0, 1.095 + j * 0.091, 2.615, 2.91 - 0.1 * j, 0.095, 1.25 - 0.06 * j)
  B(ivory, 0, 1.468, 2.5, 1.22, 0.326, 0.76)
  for (let j = -4; j <= 4; j++) B(gold, j * 0.142, 1.46, 2.9, 0.045, 0.354, 0.046)
  B(gold, 0, 1.656, 2.5, 1.34, 0.113, 0.86)
  for (let i of [-1, 1]) for (let j of [-1, 1]) P(gold, i * 0.61, 1.76, 2.5 + j * 0.33, 0.043, 0.2, 0.043)
}
export function land() {
  seed = 334
  for (const t of tiles) tile(t)
  for (const { a, b, x, z } of ports) {
    const theta = Math.atan2(nodes[b].x - nodes[a].x, nodes[b].z - nodes[a].z)
    for (let i = -4; i <= 4; i++)
      B(
        i % 2 ? 0xb27744 : 0xe7ab69,
        x + Math.cos(theta) * 0.104 * i,
        0.015,
        z - Math.sin(theta) * 0.104 * i,
        0.092,
        0.072,
        0.33,
        theta,
      )
    for (const i of [-1, 1])
      P(dark, x + Math.cos(theta) * 0.38 * i, 0.045, z - Math.sin(theta) * 0.38 * i, 0.042, 0.21, 0.042)
  }
  for (let i = 0; i < 110; i++) {
    const a = i * 2.399,
      d = 8.6 + rand() * 6,
      s = rand() ** 3 * 0.79 + 0.068,
      x = d * Math.cos(a),
      z = d * Math.sin(a)
    shape(round, 0xc9a47b, x, -0.32, z, s, s * 0.7, s * 0.86)
    if (s > 0.6) {
      shape(round, 0x81a44b, x, -0.2, z, s * 0.8, s * 0.42, s * 0.77)
      palm(x, 0.025, z, s * 1.38)
    }
  }
  shape(disk, 0xf5cc88, 0, -0.301, 2.83, 3.75, 0.35, 1.72)
  shape(disk, 0x94a444, 0, -0.189, 2.82, 3.6, 0.175, 1.59)
  const start = positions.length
  temple()
  for (let i = start; i < positions.length; i += 3) {
    positions[i] *= 0.87
    positions[i + 1] *= 0.9
    positions[i + 2] = (positions[i + 2] - 2.6) * 0.78 + 2.88
  }
  return bake()
}
export function brick(i, id) {
  B(id < 0 ? 0x342940 : colors[id], 0, 0, 0, 0.302, 0.156, 0.264)
  B(id < 0 ? 0x776478 : gold, 0, 0.085, 0, 0.264, 0.023, 0.23)
  const m = bake(),
    j = i % 14
  m.position.set(
    (j < 7 ? -1 : 1) * (0.765 + Math.floor(j % 7) * 0.316),
    0.027 + Math.floor(i / 14) * 0.175,
    3.69,
  )
  return m
}
export function ship(color) {
  shape(cylinderBody, 0x63351d, 0, -0.174, 0, 0.254, 0.231, 0.67)
  B(0xb07134, 0, -0.081, 0, 0.37, 0.046, 0.94)
  P(dark, 0, 0.426, 0, 0.034, 1.17, 0.034)
  for (const y of [0.213, 0.892]) B(dark, 0, y, 0, 0.873, 0.039, 0.05)
  for (let i = 0; i < 12; i++) {
    const a = i / 11
    B(
      i % 4 === 2 ? color : ivory,
      0,
      0.231 + a * 0.643,
      0.135 * Math.sin(a * Math.PI),
      0.75 - 0.078 * a,
      0.078,
      0.045,
      0,
      0,
      0.61 * Math.cos(a * Math.PI),
    )
  }
  B(color, 0.138, 0.996, 0, 0.32, 0.127, 0.025)
  person(0.1, -0.06, 0.316, 0.28, color)
  return bake()
}
export function birds() {
  for (let i of [-1, 1]) R(ivory, i * 0.114, 0, 0, 0.177, 0.018, 0.06, 0, i * 0.37)
  return bake()
}
export function pest() {
  for (let i = 0; i < 14; i++)
    R(i % 2 ? 0x5f4467 : 0x372c40, rand() - 0.5, 0.38 + rand() * 0.31, rand() - 0.5, 0.31, 0.23, 0.27)
  return bake()
}
export function trader(id) {
  person(0, 0, 0, 0.265, colors[id])
  B(0xeac075, 0, 0.106, -0.046, 0.087, 0.093, 0.067)
  return bake()
}
