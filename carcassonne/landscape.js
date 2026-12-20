// A square of the Aude valley. One metre in scene space is a single carved tile.
// Geometry and the top-down map share the same roads, walls and pasture ports.
import * as T from 'three'
import { shape } from './rules.js'
export const colors = ['#ce4333', '#277ac2', '#168865', '#ebae27', '#64459c']
const compass = [
  [0, -0.5],
  [0.5, 0],
  [0, 0.5],
  [-0.5, 0],
]
export const turn = ([x, z], r) =>
  [
    [x, z],
    [-z, x],
    [-x, -z],
    [z, -x],
  ][r % 4]
const lerp = ([x, z], [a, b], t) => [x + (a - x) * t, z + (b - z) * t]
const pick = (arr, r) => arr[Math.floor(r() * arr.length)]
const curve = (a, b, k) =>
  Array.from({ length: 15 }, (_, i) => lerp(lerp(a, k, i / 14), lerp(k, b, i / 14), i / 14))
const adjacent = (s) => s.length === 2 && Math.abs(s[0] - s[1]) !== 2
function city(sides) {
  if (sides.length === 4)
    return {
      walls: [],
      poly: [
        [-0.5, -0.5],
        [0.5, -0.5],
        [0.5, 0.5],
        [-0.5, 0.5],
      ],
    }
  if (sides.length === 1) {
    const wall = [
      [-0.5, -0.5],
      [-0.32, -0.33],
      [-0.13, -0.24],
      [0.11, -0.24],
      [0.32, -0.33],
      [0.5, -0.5],
    ].map((p) => turn(p, sides[0]))
    return { walls: [wall], poly: wall }
  }
  if (adjacent(sides)) {
    const r = sides.find((i) => sides.includes((i + 1) % 4))
    const wall = [
      [-0.5, -0.5],
      [-0.23, -0.24],
      [-0.03, -0.035],
      [0.22, 0.22],
      [0.5, 0.5],
    ].map((p) => turn(p, r))
    return { walls: [wall], poly: wall.concat([turn([0.5, -0.5], r)]) }
  }
  const walls = compass.flatMap((_, i) =>
    sides.includes(i)
      ? []
      : [
          [
            [-0.5, -0.5],
            [-0.31, -0.29],
            [0, -0.22],
            [0.31, -0.29],
            [0.5, -0.5],
          ].map((p) => turn(p, i)),
        ],
  )
  if (walls.length === 2) return { walls, poly: walls.flat() }
  const r = compass.findIndex((_, i) => !sides.includes(i))
  return {
    walls,
    poly: walls[0].concat(
      [
        [0.5, 0.5],
        [-0.5, 0.5],
      ].map((p) => turn(p, r)),
    ),
  }
}
const abbeyAt = (id, r) => (id === 'RiverAbbey' ? turn([0.25, 0], r) : [0, 0])
export function line(f, id, r) {
  const [a, b] = f.sides.map((s) => compass[s])
  const end = id === 'RiverAbbey' && f.type === 'R' ? abbeyAt(id, r) : [0, 0]
  return b ? curve(a, b, [0, 0]) : [a, end]
}
export function anchor(id, r, f) {
  if (f.type === 'M') return abbeyAt(id, r)
  if (f.type === 'F') {
    // Use the inner crescent rather than the wall for narrow pastures.
    if (id === 'D' || id === 'L')
      return turn(
        f.sides.length === 2 && f.sides[0] === (r * 2 + 2) % 8
          ? [0, -0.127]
          : id === 'D'
            ? [0.08, 0.26]
            : f.sides[0] === (r * 2 + 3) % 8
              ? [0.24, 0.24]
              : [-0.24, 0.24],
        r,
      )
    if (id === 'S' || id === 'T') return turn([-0.387, f.sides[0] === (6 + 2 * r) % 8 ? 0.11 : -0.11], r)
    if (id === 'RiverTowns' || id === 'RiverCity')
      return turn([f.sides[0] === (1 + 2 * r) % 8 ? 0.17 : -0.17, -0.03], r)
    if (id === 'RiverWall' || id === 'RiverKeep')
      return turn(f.sides[0] === (1 + 2 * r) % 8 ? [0.28, -0.28] : [-0.12, -0.12], r)
    const p = f.sides.map((n) => turn([n % 2 ? 0.28 : -0.28, -0.39], Math.floor(n / 2)))
    const middle = p.reduce((a, b) => [a[0] + b[0] / p.length, a[1] + b[1] / p.length], [0, 0])
    return Math.hypot(...middle) < 0.15 ? p[0] : lerp(middle, p[0], 0.18)
  }
  if (f.type === 'R') {
    const path = line(f, id, r)
    if (path.length === 2) return lerp(...path, id === 'S' || id === 'T' ? 0.255 : 0.48)
    return path[id === 'RiverBridge' ? 3 : 7]
  }
  if (f.sides.length === 1) return turn([0, -0.36], f.sides[0])
  if (adjacent(f.sides)) return lerp(...f.sides.map((v) => compass[v]), 0.5)
  return [0, 0]
}
export function seatHeight(id, f) {
  if (f.type === 'C') return f.sides.length === 1 ? 0.19 : f.sides.length === 4 ? 0.686 : 0.463
  if (f.type === 'M') return 0.259
  if (f.type === 'F') return 0.087
  return id === 'RiverBridge' ? 0.058 : 0.008
}
const mapCache = new Map()
function createMap(id, r, detail = true) {
  const key = id + ':' + r + detail
  if (mapCache.has(key)) return mapCache.get(key)
  const { features } = shape(id, r)
  let n = 3817 + id.charCodeAt(id.length - 1) * 11
  const rand = () => (n = (Math.imul(1664525, n) + 1013904223) >>> 0) / 4294967296
  const tex = document.createElement('canvas')
  tex.width = tex.height = 320
  const c = tex.getContext('2d')
  c.scale(320, 320)
  c.translate(0.5, 0.5)
  const wash = c.createLinearGradient(-0.4, -0.5, 0.48, 0.4)
  wash.addColorStop(0, '#a5c362')
  wash.addColorStop(0.55, '#b7c963')
  wash.addColorStop(1, '#789b49')
  c.fillStyle = wash
  c.fillRect(-0.5, -0.5, 1, 1)
  for (let i = 0; i < 440; i++) {
    c.fillStyle = pick(['#38622c12', '#fff49723', '#d9d97c27'], rand)
    c.beginPath()
    c.arc(rand() - 0.5, rand() - 0.5, 0.008 + rand() * 0.076, 0, 7)
    c.fill()
  }
  const path = (p) => {
    c.beginPath()
    for (const [x, z] of p) c.lineTo(x, z)
  }
  c.lineJoin = c.lineCap = 'round'
  function stroke(pts, width, color) {
    path(pts)
    c.lineWidth = width
    c.strokeStyle = color
    c.stroke()
  }
  // Rows of lavender and vines appear behind roads and town paving.
  for (let i = 0; i < (detail ? 4 : 1); i++) {
    c.save()
    c.translate(rand() * 0.88 - 0.44, rand() * 0.88 - 0.44)
    c.rotate(rand() * 1.4 - 0.7)
    const length = 0.11 + rand() * 0.2
    c.fillStyle = i % 2 ? '#d1a44062' : '#456c2c2e'
    c.fillRect(-0.01, -0.01, length + 0.02, 0.143)
    for (let row = 0; row < 7; row++) {
      const y = row * 0.02
      stroke(
        [
          [0, y],
          [length, y],
        ],
        0.009,
        i % 2 ? '#ffde718a' : '#304b3450',
      )
      c.setLineDash([0.009, 0.006])
      stroke(
        [
          [0, y - 0.004],
          [length, y - 0.004],
        ],
        0.006,
        i % 2 ? '#fff7bdcc' : '#c1bbd5bc',
      )
      c.setLineDash([])
    }
    c.restore()
  }
  const cities = features.filter((f) => f.type === 'C').map((f) => ({ ...city(f.sides), f }))
  const roads = features
    .filter((f) => f.type === 'R' || f.type === 'W')
    .sort((a, b) => b.type.localeCompare(a.type))
  for (const f of roads) {
    const water = f.type === 'W',
      p = line(f, id, r)
    const stack = water
      ? [
          [0.185, '#5c8d5d'],
          [0.153, '#f3db98'],
          [0.134, '#2d808d'],
          [0.102, '#52c4c6'],
        ]
      : [
          [0.117, '#865f2b73'],
          [0.097, '#f8e2ad'],
          [0.078, '#ae8454'],
          [0.065, '#d6a867'],
          [0.035, '#f3cd85'],
        ]
    for (const [w, col] of stack) stroke(p, w, col)
    // Short broken glints on water, scattered cobbles along the wagon ruts.
    const n = water ? 31 : 65
    for (let i = 0; i < n; i++) {
      const q = rand() * (p.length - 1),
        j = Math.floor(q)
      const [x, z] = lerp(p[j], p[j + 1], q - j)
      const sx = x + (rand() - 0.5) * (water ? 0.084 : 0.068),
        sz = z + (rand() - 0.5) * (water ? 0.084 : 0.068)
      c.fillStyle = water ? '#ddffffab' : i % 2 ? '#fff3be96' : '#6b472f57'
      c.fillRect(sx, sz, water ? 0.022 : 0.008, 0.005)
    }
    if (water && p.length === 2) {
      for (const [rad, col] of [
        [0.23, '#f3db98'],
        [0.2, '#3695ac'],
        [0.15, '#4abac0'],
      ]) {
        c.beginPath()
        c.arc(0, 0, rad, 0, 7)
        c.fillStyle = col
        c.fill()
      }
    }
  }
  const inside = ([x, z], poly) => {
    path(poly)
    return c.isPointInPath((x + 0.5) * 320, (z + 0.5) * 320)
  }
  for (const { poly, walls, f } of cities) {
    path(poly)
    c.fillStyle = '#ba8a60'
    c.fill()
    c.save()
    c.clip()
    for (let i = 0; i < 26; i++)
      for (let j = 0; j < 17; j++) {
        c.fillStyle = pick(['#daac7c', '#d7a16f', '#e7ba8c', '#c89868'], rand)
        c.fillRect(j * 0.063 - 0.533 + (i % 2) * 0.031, i * 0.039 - 0.5, 0.061, 0.037)
      }
    c.restore()
    for (const w of walls) {
      stroke(w, 0.064, '#694739')
      stroke(w, 0.039, '#fff0c2')
    }
    if (f.shield && !detail) {
      const [x, z] = anchor(id, r, f)
      c.fillStyle = '#164474'
      c.beginPath()
      c.arc(x, z, 0.083, 0, 7)
      c.fill()
      c.fillStyle = 'white'
      c.fillRect(x - 0.05, z - 0.012, 0.1, 0.024)
      c.fillRect(x - 0.012, z - 0.05, 0.024, 0.1)
    }
  }
  if (!detail && features.some((f) => f.type === 'M')) {
    const [x, z] = abbeyAt(id, r)
    c.fillStyle = '#964229'
    c.fillRect(x - 0.14, z - 0.09, 0.28, 0.18)
    c.fillStyle = '#fff2bf'
    c.fillRect(x - 0.1, z - 0.015, 0.2, 0.03)
    c.fillRect(x - 0.015, z - 0.08, 0.03, 0.16)
  }
  if (detail) {
    for (let i = 0; i < 750; i++) {
      c.fillStyle = pick(['#fffbb880', '#2761323d', '#f9f0b655'], rand)
      c.fillRect(rand() - 0.5, rand() - 0.5, 0.005, 0.007)
    }
    for (const { f } of cities)
      for (const side of f.sides) {
        const [x, z] = turn([0, -0.36], side)
        c.beginPath()
        c.ellipse(x + 0.027, z + 0.02, 0.224, 0.133, (side * Math.PI) / 2, 0, 7)
        c.fillStyle = '#64351f46'
        c.fill()
      }
  }
  // Bake a contact wash at the wall base for devices without shadow maps.
  if (detail)
    for (const { walls } of cities)
      for (const w of walls) {
        stroke(
          w.map(([x, y]) => [x + 0.014, y + 0.007]),
          0.119,
          '#4625102b',
        )
        stroke(w, 0.069, '#25180f66')
      }
  let points = []
  for (let i = 0; i < 95; i++) {
    const p = [rand() * 0.88 - 0.44, rand() * 0.88 - 0.44]
    if (
      cities.some((o) => inside(p, o.poly)) ||
      points.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.074)
    )
      continue
    if (
      roads.some((f) => {
        path(line(f, id, r))
        c.lineWidth = f.type === 'W' ? 0.27 : 0.196
        return c.isPointInStroke((p[0] + 0.5) * 320, (p[1] + 0.5) * 320)
      })
    )
      continue
    const [x, z] = abbeyAt(id, r)
    if (Math.hypot(p[0] - x, p[1] - z) < 0.228 || Math.hypot(...p) < 0.25) continue
    if (
      cities.some((o) =>
        o.walls.some((w) => {
          path(w)
          c.lineWidth = 0.175
          return c.isPointInStroke((p[0] + 0.5) * 320, (p[1] + 0.5) * 320)
        }),
      )
    )
      continue
    if (
      features.some(
        (f) =>
          f.type === 'F' && Math.hypot(anchor(id, r, f)[0] - p[0], anchor(id, r, f)[1] - p[1]) < 0.135,
      )
    )
      continue
    if (rand() > 0.42 && points.length > 3) continue
    points.push(p)
    if (points.length === 12) break
  }
  for (const [x, z] of points) {
    c.beginPath()
    c.ellipse(x + 0.019, z + 0.013, 0.056, 0.042, 0.54, 0, 7)
    c.fillStyle = detail ? '#32532964' : '#467c37'
    c.fill()
  }
  c.strokeStyle = '#fff8c978'
  c.lineWidth = 0.007
  c.strokeRect(-0.493, -0.493, 0.986, 0.986)
  c.strokeStyle = '#52391b88'
  c.lineWidth = 0.009
  c.strokeRect(-0.499, -0.499, 0.998, 0.998)
  const data = { tex, points, cities }
  mapCache.set(key, data)
  return data
}
export const paint = (id, r) => createMap(id, r, false).tex

// Bake coloured meshes into one solid per design. No scene node per roof or crenellation.
const templates = new Map()
function solid() {
  const xyz = [],
    rgb = []
  const add = (kind, col, x, y, z, w, h, d, a = 0) => {
    if (!templates.has(kind)) {
      const src =
        kind === 'cube' || kind === 'gable'
          ? new T.BoxGeometry()
          : kind === 'leaf'
            ? new T.IcosahedronGeometry(0.56)
            : new T.CylinderGeometry(kind === 'cone' ? 0 : 0.5, 0.5, 1, 8)
      if (kind === 'gable') {
        const a = src.attributes.position
        for (let i = 0; i < a.count; i++) if (a.getY(i) > 0.1) a.setZ(i, 0)
      }
      templates.set(kind, (src.index ? src.toNonIndexed() : src).attributes.position.array)
    }
    const pos = templates.get(kind),
      c = new T.Color(col),
      ca = Math.cos(a),
      sa = Math.sin(a)
    for (let i = 0; i < pos.length; i += 3) {
      xyz.push(
        x + w * pos[i] * ca + d * pos[i + 2] * sa,
        y + h * pos[i + 1],
        z + d * pos[i + 2] * ca - w * pos[i] * sa,
      )
      rgb.push(c.r, c.g, c.b)
    }
  }
  function mesh() {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(rgb, 3))
    geo.computeVertexNormals()
    return new T.Mesh(geo, stone)
  }
  return { add, mesh }
}
const stone = new T.MeshLambertMaterial({ vertexColors: true })
const cache = new Map()
export function land(id, r) {
  if (cache.has(id)) {
    const obj = cache.get(id).clone()
    obj.rotation.y = (-r * Math.PI) / 2
    return obj
  }
  const { points, cities, tex } = createMap(id, 0)
  const { add, mesh } = solid(),
    cube = (...p) => add('cube', ...p)
  cube(0x452516, 0, -0.119, 0, 0.966, 0.043, 0.966)
  cube(0x815439, 0, -0.077, 0, 0.992, 0.073, 0.992)
  cube(0xefbe71, 0, -0.043, 0, 0.996, 0.014, 0.996)
  cube(0x9b672d, 0, -0.022, 0, 0.991, 0.028, 0.991)
  cube(0xf0d693, 0, -0.007, 0, 0.995, 0.011, 0.995)
  for (const [i, [x, z]] of points.entries()) {
    const millSite = { V: [0.298, -0.25], E: [0.29, 0.25], River: [-0.321, -0.07] }[id]
    if (millSite && Math.hypot(x - millSite[0], z - millSite[1]) < 0.178) continue
    if (
      (id === 'U' || id === 'H' || id === 'RiverCity') &&
      Math.abs(z) < 0.212 &&
      Math.abs(x - (id === 'U' ? 0.26 : -0.31)) < 0.166
    )
      continue
    const h = 0.09 + 0.052 * (i % 3)
    cube(0x795532, x, 0.035, z, 0.02, 0.07, 0.02)
    if (i % 3 === 0) {
      add('leaf', 0x79963a, x, 0.085, z, 0.122, 0.126, 0.122)
      add('leaf', 0xb2c746, x - 0.02, 0.111, z - 0.01, 0.086, 0.078, 0.096)
    } else {
      add('cone', 0x2f683e, x, h * 0.47, z, 0.113, h * 0.82, 0.113)
      add('cone', 0x62974b, x, h * 0.76, z, 0.085, h * 0.64, 0.085)
    }
  }
  const tower = (x, z, h, w, roof = 0x355269) => {
    add('tower', 0xe8c497, x, h / 2, z, w, h, w)
    add('tower', 0xb6936b, x, h * 0.81, z, w * 1.09, 0.018, w * 1.09)
    add('tower', 0xfde1b9, x, h * 0.91, z, w * 1.13, h * 0.16, w * 1.13)
    for (let i = 0; i < 4; i++) {
      const [dx, dz] = turn([0, w * 0.49], i)
      cube(0x593d30, x + dx, h * 0.64, z + dz, 0.014, 0.042, 0.014)
    }
    add('tower', 0x6f553e, x, h * 0.98, z, w * 1.23, 0.016, w * 1.23)
    add('cone', roof, x, h + w * 0.45, z, w * 1.43, w * 0.96, w * 1.43)
    add('cone', roof === 0x355269 ? 0x24425a : roof, x, h + w * 0.705, z, w * 0.88, w * 0.78, w * 0.88)
    add('tower', 0xb9965a, x, h * 0.12, z, w * 1.08, 0.021, w * 1.08)
    add('tower', 0xe4b644, x, h + w * 1.06, z, 0.011, 0.045, 0.011)
  }
  function cottage(x, z, w, h, roof) {
    const dark = 0x553225
    cube(0xd5b088, x, h * 0.25, z, w * 0.95, h * 0.5, w * 0.75)
    cube(0xffe6b0, x, h * 0.72, z, w, h * 0.56, w * 0.8)
    cube(dark, x, h * 0.47, z, w * 1.01, 0.01, w * 0.82)
    cube(dark, x, h, z, w * 1.08, 0.013, w * 0.89)
    // Prism roof with a sunlit ridge and chimney.
    add('gable', roof, x, h + 0.036, z, w * 1.14, 0.077, w * 0.94)
    cube(0xd58151, x, h + 0.075, z, w * 1.14, 0.011, 0.014)
    for (const side of [-1, 1]) {
      cube(dark, x - w * 0.24, h * 0.245, z + side * w * 0.388, w * 0.19, h * 0.46, 0.005)
      for (const dx of [-0.26, 0.21]) {
        cube(dark, x + dx * w, h * 0.736, z + side * w * 0.405, w * 0.186, h * 0.284, 0.005)
        cube(0xf8bb52, x + dx * w, h * 0.736, z + side * w * 0.42, w * 0.105, h * 0.175, 0.004)
      }
      cube(0x825237, x + side * w * 0.47, h * 0.72, z, 0.009, h * 0.52, w * 0.81)
    }
    cube(0xd7ad7c, x - w * 0.3, h + 0.073, z, 0.022, 0.051, 0.02)
    cube(0x67392a, x - w * 0.3, h + 0.098, z, 0.026, 0.009, 0.024)
  }
  for (const { walls, f } of cities) {
    for (const pts of walls) {
      for (let i = 1; i < pts.length; i++) {
        const [x, z] = lerp(pts[i - 1], pts[i], 0.5)
        const dx = pts[i][0] - pts[i - 1][0],
          dz = pts[i][1] - pts[i - 1][1],
          l = Math.hypot(dx, dz)
        const a = -Math.atan2(dz, dx)
        cube(0xdcb889, x, 0.051, z, l + 0.01, 0.105, 0.051, a)
        cube(0xf6dab0, x, 0.108, z, l + 0.01, 0.019, 0.064, a)
        for (let j = 0; j < l / 0.061; j++) {
          const [u, v] = lerp(pts[i - 1], pts[i], (j * 0.061) / l)
          cube(0xeac898, u, 0.13, v, 0.029, 0.037, 0.049, a)
          if (j % 2) cube(0x765341, u, 0.07, v, 0.011, 0.031, 0.054, a)
        }
        if (i === 1 || i === pts.length - 2) tower(pts[i][0], pts[i][1], 0.184, 0.092)
      }
    }
    if (f.sides.length === 1) {
      for (const v of [-0.16, 0.015, 0.17]) {
        const [x, z] = turn([v, -0.398], f.sides[0])
        cottage(x, z, 0.127, 0.103, 0xa03c21)
      }
    } else {
      for (const side of f.sides) {
        for (const v of [-0.107, 0.079]) {
          const [x, z] = turn([v, -0.36], side)
          cottage(x, z, 0.156, 0.12, v < 0 ? 0xa34321 : 0xcd5c2d)
        }
      }
      const [x, z] = anchor(id, 0, f)
      tower(x, z, 0.275, 0.165, 0x365777)
      if (f.sides.length >= 3) {
        cube(0xdfc69a, 0.035, 0.106, 0.01, 0.26, 0.215, 0.28)
        for (const u of [-0.1, 0.17]) for (const v of [-0.13, 0.13]) tower(u, v, 0.28, 0.103)
      }
      if (f.sides.length === 4) {
        tower(0.02, -0.04, 0.507, 0.18, 0x1b4156)
        tower(-0.136, 0.05, 0.377, 0.121, 0x285278)
        tower(0.148, 0.068, 0.391, 0.106, 0x275670)
      }
      if (f.shield) {
        const y = f.sides.length === 4 ? 0.717 : 0.49
        cube(0x70401b, x, y - 0.056, z, 0.011, 0.223, 0.011)
        add('leaf', 0xffdf8e, x, y + 0.064, z, 0.028, 0.028, 0.028)
        for (let i = 0; i < 6; i++) {
          const dx = 0.016 + i * 0.022,
            dz = 0.016 * Math.sin(i * 1.28)
          cube(0x1d517e, x + dx, y, z + dz, 0.024, 0.102 - i * 0.004, 0.019)
          cube(0xffd76f, x + dx, y, z + dz, 0.024, 0.012, 0.021)
          if (i === 1) cube(0xffd76f, x + dx, y, z + dz, 0.012, 0.08, 0.022)
        }
      }
    }
  }
  if (shape(id, 0).features.some((f) => f.type === 'M')) {
    const [x, z] = abbeyAt(id, 0)
    cottage(x, z, 0.233, 0.15, 0xb14423)
    tower(x + 0.086, z - 0.049, 0.279, 0.113, 0x964125)
    cube(0x8a5929, x + 0.086, 0.433, z - 0.049, 0.011, 0.082, 0.011)
    cube(0x8a5929, x + 0.086, 0.448, z - 0.049, 0.05, 0.012, 0.012)
  }
  if (id === 'S' || id === 'T') {
    // A dark portal between the double towers where the road ends.
    for (const z of [-0.084, 0.084]) tower(-0.247, z, 0.167, 0.075)
    cube(0x553024, -0.258, 0.042, 0, 0.029, 0.084, 0.082)
    cube(0x432820, -0.268, 0.086, 0, 0.023, 0.028, 0.056)
    cube(0xffd087, -0.262, 0.114, 0, 0.027, 0.022, 0.148)
  }
  if (id === 'Spring' || id === 'Lake')
    for (let i = 0; i < 10; i++) {
      const a = (i - 4.5) * 0.515 + (id === 'Lake' ? Math.PI : 0)
      add(
        'leaf',
        i % 2 ? 0x748879 : 0x96a19b,
        0.213 * Math.sin(a),
        0.014,
        -0.213 * Math.cos(a),
        0.041 + i * 0.004,
        0.042,
        0.065,
      )
    }
  if (id === 'RiverBridge')
    for (const d of [-0.069, 0.069]) {
      for (const x of [-0.115, 0, 0.115]) cube(0x683c24, x, 0.055, d, 0.017, 0.078, 0.017)
      cube(0xd59e5f, 0, 0.092, d, 0.257, 0.012, 0.011)
    }
  if (id === 'RiverBridge')
    for (let i = -4; i <= 4; i++)
      cube(0x875332, i * 0.032, 0.035 - 0.001 * i * i, 0, 0.028, 0.031, 0.134)
  // Dress larger meadows. Rotors are one small moving mesh; everything
  // else, down to the fence posts, stays in the static tile batch.
  const mill = { V: [0.298, -0.25], E: [0.29, 0.25], River: [-0.321, -0.07] }[id]
  let rotor
  if (mill) {
    const [x, z] = mill
    add('tower', 0xffe6b6, x, 0.086, z, 0.125, 0.172, 0.125)
    add('tower', 0x995331, x, 0.163, z, 0.145, 0.017, 0.145)
    add('cone', 0xb14c35, x, 0.214, z, 0.161, 0.094, 0.161)
    cube(0x6e3d2d, x, 0.029, z + 0.062, 0.034, 0.056, 0.012)
    const blades = solid()
    for (const d of [-1, 1]) {
      blades.add('cube', 0x785034, d * 0.069, 0, 0, 0.149, 0.011, 0.011)
      blades.add('cube', 0x785034, 0, d * 0.069, 0, 0.011, 0.149, 0.011)
      blades.add('cube', 0xffeca9, d * 0.096, d * 0.019, 0, 0.081, 0.025, 0.007)
      blades.add('cube', 0xffeca9, -d * 0.019, d * 0.096, 0, 0.025, 0.081, 0.007)
    }
    blades.add('leaf', 0xc79d39, 0, 0, 0.012, 0.038, 0.038, 0.025)
    rotor = blades.mesh()
    rotor.name = 'sails'
    rotor.position.set(x, 0.161, z + 0.098)
  }
  if (id === 'A' || id === 'B' || id === 'RiverAbbey') {
    const [x, z] = abbeyAt(id, 0)
    cube(0x654238, x, 0.034, z + 0.095, 0.057, 0.068, 0.009)
    add('tower', 0x8f542b, x - 0.088, 0.12, z - 0.039, 0.086, 0.245, 0.086)
    add('cone', 0x8e472a, x - 0.088, 0.28, z - 0.039, 0.124, 0.1, 0.124)
    for (const d of [-1, 1]) {
      cube(0xe6c29d, x + d * 0.128, 0.071, z, 0.042, 0.142, 0.135)
      cube(0x9a3823, x + d * 0.134, 0.143, z, 0.062, 0.027, 0.16)
    }
  }
  if (id === 'U' || id === 'H' || id === 'RiverCity') {
    const x = id === 'U' ? 0.26 : -0.31
    for (let i = 0; i < 4; i++) cube(0x805231, x - 0.108 + i * 0.072, 0.041, -0.13, 0.012, 0.082, 0.013)
    for (let i = 0; i < 2; i++) cube(0xd3a156, x, 0.029 + i * 0.031, -0.13, 0.225, 0.011, 0.014)
    for (const [dx, dz] of [
      [-0.065, -0.044],
      [0.05, 0.018],
      [-0.048, 0.114],
    ]) {
      add('leaf', 0xf2ebc8, x + dx, 0.046, dz, 0.086, 0.057, 0.055)
      add('leaf', 0x523c38, x + dx + 0.037, 0.056, dz, 0.039, 0.04, 0.043)
      for (const side of [-1, 1]) cube(0x58443c, x + dx + side * 0.024, 0.019, dz, 0.009, 0.038, 0.026)
    }
  }
  const canvas = new T.CanvasTexture(tex)
  canvas.colorSpace = T.SRGBColorSpace
  canvas.anisotropy = 4
  const plane = new T.Mesh(new T.PlaneGeometry(0.997, 0.997), new T.MeshLambertMaterial({ map: canvas }))
  plane.rotation.x = -Math.PI / 2
  plane.receiveShadow = true
  const relief = mesh()
  relief.castShadow = relief.receiveShadow = true
  const group = new T.Group()
  group.add(plane, relief)
  if (rotor) group.add(rotor)
  cache.set(id, group)
  return land(id, r)
}
const pieces = new Map()
// Distinct silhouettes for a knight, a monk, a highwayman and a farmer.
// Keep the heraldic colour on the cloak, base and plume even at map scale.
export function figure(player, kind = 'C') {
  const key = player + kind
  if (pieces.has(key)) return pieces.get(key).clone()
  const { add, mesh } = solid()
  const dye = colors[player],
    dark = new T.Color(dye).multiplyScalar(0.58)
  const hide = 0x57352b,
    brass = 0xffcd67,
    linen = 0xffe8b2,
    steel = 0x9faab4
  const cube = (...a) => add('cube', ...a)
  const ring = (col, y, w, h) => add('tower', col, 0, y, 0, w, h, w)
  if (kind !== 'F') {
    ring(hide, 0.009, 0.186, 0.018)
    ring(brass, 0.021, 0.191, 0.013)
    ring(dye, 0.037, 0.174, 0.02)
  }
  for (const d of [-1, 1]) {
    cube(hide, d * 0.031, 0.069, 0.014, 0.043, 0.044, 0.073)
    add('leaf', dark, d * 0.029, 0.097, 0, 0.058, 0.094, 0.058)
    add('leaf', dye, d * 0.062, 0.158, 0, 0.064, 0.094, 0.071)
    add('leaf', linen, d * 0.063, 0.134, 0.034, 0.041, 0.039, 0.039)
  }
  ring(dark, 0.122, 0.121, 0.047)
  ring(dye, 0.166, 0.112, 0.078)
  ring(hide, 0.136, 0.124, 0.019)
  cube(brass, 0, 0.136, 0.063, 0.024, 0.014, 0.008)
  add('leaf', 0xf6bb83, 0, 0.233, 0, 0.115, 0.113, 0.116)
  for (const d of [-1, 1]) cube(0x342b2b, d * 0.02, 0.234, 0.049, 0.008, 0.009, 0.008)
  if (kind === 'C') {
    ring(steel, 0.26, 0.125, 0.06)
    ring(brass, 0.244, 0.13, 0.013)
    cube(0x383438, 0, 0.245, 0.063, 0.078, 0.016, 0.014)
    cube(steel, 0, 0.226, 0.068, 0.011, 0.044, 0.014)
    add('cone', steel, 0, 0.302, 0, 0.127, 0.033, 0.127)
    add('leaf', dye, 0, 0.333, -0.015, 0.028, 0.057, 0.077)
    cube(brass, -0.054, 0.149, 0.066, 0.078, 0.084, 0.02)
    cube(dye, -0.054, 0.149, 0.069, 0.065, 0.071, 0.017)
    cube(linen, -0.054, 0.149, 0.079, 0.01, 0.055, 0.006)
    cube(linen, -0.054, 0.158, 0.079, 0.049, 0.009, 0.006)
    cube(steel, 0.077, 0.2, 0.042, 0.012, 0.12, 0.015)
    cube(brass, 0.077, 0.155, 0.042, 0.057, 0.009, 0.012)
  } else if (kind === 'M') {
    ring(dark, 0.099, 0.136, 0.09)
    ring(linen, 0.191, 0.117, 0.025)
    ring(hide, 0.264, 0.11, 0.024)
    add('leaf', 0xffdaac, 0, 0.273, 0, 0.091, 0.047, 0.083)
    cube(hide, 0, 0.148, 0.056, 0.093, 0.076, 0.027)
    cube(linen, 0, 0.148, 0.072, 0.008, 0.055, 0.006)
    cube(linen, 0, 0.157, 0.072, 0.033, 0.009, 0.006)
  } else if (kind === 'F') {
    ring(0xd6a443, 0.267, 0.183, 0.021)
    ring(brass, 0.291, 0.107, 0.044)
    ring(dye, 0.283, 0.113, 0.013)
    cube(hide, 0.071, 0.152, 0.043, 0.012, 0.221, 0.011)
    for (const d of [-1, 0, 1]) cube(steel, 0.071 + d * 0.016, 0.278, 0.043, 0.008, 0.044, 0.009)
  } else {
    ring(dye, 0.26, 0.119, 0.048)
    add('cone', dark, 0, 0.31, 0, 0.128, 0.064, 0.128)
    ring(0x43352d, 0.217, 0.121, 0.022)
    cube(hide, 0.076, 0.166, 0.046, 0.012, 0.205, 0.011)
    add('leaf', brass, 0.076, 0.27, 0.046, 0.032, 0.034, 0.032)
  }
  const m = mesh()
  m.castShadow = true
  pieces.set(key, m)
  return m.clone()
}
