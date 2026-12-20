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
const turn = ([x, z], r) =>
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
function line(f, id, r) {
  const [a, b] = f.sides.map((s) => compass[s])
  const end = id === 'RiverAbbey' && f.type === 'R' ? abbeyAt(id, r) : [0, 0]
  return b ? curve(a, b, [0, 0]) : [a, end]
}
export function anchor(id, r, f) {
  if (f.type === 'M') return abbeyAt(id, r)
  if (f.type === 'F') {
    const p = f.sides.map((n) => turn([n % 2 ? 0.28 : -0.28, -0.39], Math.floor(n / 2)))
    const middle = p.reduce((a, b) => [a[0] + b[0] / p.length, a[1] + b[1] / p.length], [0, 0])
    return Math.hypot(...middle) < 0.15 ? p[0] : lerp(middle, p[0], 0.18)
  }
  if (f.type === 'R') {
    const path = line(f, id, r)
    if (path.length === 2) return lerp(...path, 0.48)
    return path[id === 'RiverBridge' ? 3 : 7]
  }
  if (f.sides.length === 1) return turn([0, -0.36], f.sides[0])
  if (adjacent(f.sides)) return lerp(...f.sides.map((v) => compass[v]), 0.5)
  return [0, 0]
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
          [0.105, '#81703988'],
          [0.083, '#fff2b9'],
          [0.061, '#dbaa67'],
        ]
    for (const [w, col] of stack) stroke(p, w, col)
    c.setLineDash([0.033, 0.028])
    stroke(p, 0.009, '#fff6ce99')
    c.setLineDash([])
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
        kind === 'cube'
          ? new T.BoxGeometry()
          : kind === 'leaf'
            ? new T.IcosahedronGeometry(0.56)
            : new T.CylinderGeometry(kind === 'cone' ? 0 : 0.5, 0.5, 1, kind === 'roof' ? 4 : 8)
      if (kind === 'roof') {
        const a = src.attributes.position
        for (let i = 0; i < a.count; i++)
          if (a.getY(i) > 0.1) a.setXYZ(i, a.getX(i) * 0.69, a.getY(i), a.getZ(i) * 0.02)
        src.rotateY(Math.PI / 4)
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
const stone = new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.92 })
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
  cube(0x64442b, 0, -0.083, 0, 0.992, 0.11, 0.992)
  cube(0xd3a562, 0, -0.029, 0, 0.996, 0.049, 0.996)
  for (const [i, [x, z]] of points.entries()) {
    const h = 0.09 + 0.059 * (i % 3)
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
    add('cone', roof, x, h + w * 0.48, z, w * 1.38, w * 1.07, w * 1.38)
    add('tower', 0xe4b644, x, h + w * 1.06, z, 0.011, 0.045, 0.011)
  }
  function cottage(x, z, w, h, roof) {
    cube(0xffdfaa, x, h / 2, z, w, h, w * 0.8)
    add('roof', roof, x, h + 0.034, z, w * 1.68, 0.078, w * 1.4)
    for (const s of [-1, 1])
      cube(0x654134, x + 0.014, h * 0.49, z + s * w * 0.403, w * 0.18, h * 0.48, 0.004)
    cube(0xd7ad7c, x - w * 0.3, h + 0.073, z, 0.022, 0.051, 0.02)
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
        cube(0x7c5426, x, 0.423, z, 0.012, 0.27, 0.012)
        cube(0x1d5a9a, x + 0.064, 0.518, z, 0.135, 0.086, 0.012)
        cube(0xffda66, x + 0.044, 0.518, z, 0.017, 0.086, 0.015)
        cube(0xffda66, x + 0.064, 0.52, z, 0.135, 0.017, 0.015)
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
  if (id === 'RiverBridge')
    for (let i = -4; i <= 4; i++)
      cube(0x875332, i * 0.032, 0.035 - 0.001 * i * i, 0, 0.028, 0.031, 0.134)
  const canvas = new T.CanvasTexture(tex)
  canvas.colorSpace = T.SRGBColorSpace
  canvas.anisotropy = 4
  const plane = new T.Mesh(
    new T.PlaneGeometry(0.997, 0.997),
    new T.MeshStandardMaterial({ map: canvas }),
  )
  plane.rotation.x = -Math.PI / 2
  plane.receiveShadow = true
  const relief = mesh()
  relief.castShadow = relief.receiveShadow = true
  const group = new T.Group()
  group.add(plane, relief)
  cache.set(id, group)
  return land(id, r)
}
const pieces = new Map()
export function figure(player) {
  if (pieces.has(player)) return pieces.get(player).clone()
  const { add, mesh } = solid(),
    c = colors[player]
  add('tower', 0xffdda1, 0, 0.02, 0, 0.2, 0.04, 0.2)
  add('tower', c, 0, 0.058, 0, 0.177, 0.048, 0.177)
  add('tower', c, 0, 0.136, 0, 0.124, 0.147, 0.115)
  add('leaf', 0xffc38c, 0, 0.23, 0, 0.112, 0.113, 0.112)
  add('tower', c, 0, 0.274, 0, 0.139, 0.043, 0.139)
  add('cone', c, 0, 0.315, 0, 0.131, 0.07, 0.131)
  for (const s of [-1, 1]) add('leaf', c, s * 0.067, 0.156, 0, 0.069, 0.092, 0.072)
  const m = mesh()
  m.castShadow = true
  pieces.set(player, m)
  return m.clone()
}
