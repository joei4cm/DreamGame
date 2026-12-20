// A square of the Aude valley. One metre in scene space is a single carved tile.
// Geometry and the top-down map share the same roads, walls and pasture ports.
import * as T from 'three'
import {
  brush,
  scale,
  ground,
  finish,
  seed,
  sheet,
  tree,
  crops,
  ink,
  earth,
  straw,
  lime,
  cottage,
  turret,
  arms,
} from './painter.js'
import { bush } from './alleys.js'
import { bridge, cloister, road, river, town } from './etching.js'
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
      [-0.314, -0.365],
      [-0.13, -0.24],
      [0.11, -0.24],
      [0.312, -0.366],
      [0.5, -0.5],
    ].map((p) => turn(p, sides[0]))
    return { walls: [wall], poly: wall }
  }
  if (adjacent(sides)) {
    const r = sides.find((i) => sides.includes((i + 1) % 4))
    const wall = [
      [-0.5, -0.5],
      [-0.23, -0.24],
      [-0.014, -0.037],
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

// The animated water highlights and follower positions read the same
// polyline. Keep it between frames rather than sampling each river again.
const routes = new Map()
export function line(f, id, r = 0) {
  const key = id + ':' + r + ':' + f.type + f.sides.join('')
  if (routes.has(key)) return routes.get(key)
  const [a, b] = f.sides.map((side) => compass[side])
  const end = b || (id === 'RiverAbbey' && f.type === 'R' ? abbeyAt(id, r) : [0, 0])
  const bend = b && adjacent(f.sides)
  const water = f.type === 'W'
  const amount =
    id === 'RiverBridge'
      ? 0.012
      : id === 'RiverAbbey' || id === 'S' || id === 'T'
        ? 0.013
        : water
          ? 0.033
          : 0.044
  const phase = ((id.charCodeAt(id.length - 1) * 17 + ((f.sides[0] + 4 - r) % 4) * 29) % 23) * 0.32
  const path = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40,
      d = Math.min(1, t * 5, (1 - t) * 5)
    const wave =
      amount *
      d *
      d *
      (3 - 2 * d) *
      (Math.sin(t * Math.PI * 3 + phase) * 0.8 + Math.cos(t * Math.PI * 5 + phase) * 0.2)
    const [x, y] = bend ? lerp(lerp(a, [0, 0], t), lerp([0, 0], b, t), t) : lerp(a, end, t)
    const [dx, dy] = bend ? lerp([-a[0], -a[1]], b, t) : [end[0] - a[0], end[1] - a[1]]
    const q = ((id === 'RiverBridge' ? Math.cos(t * Math.PI) ** 2 : 1) * wave) / Math.hypot(dx, dy)
    return [x - q * dy, y + q * dx]
  })
  routes.set(key, path)
  return path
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
    if (id === 'S' || id === 'T') return path[10]
    if (f.sides.length === 1) return path[18]
    return path[id === 'RiverBridge' ? 9 : 20]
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
const s = scale
const pixel = ([x, y]) => [x * s, y * s]
const millSites = { V: [0.298, -0.25], E: [0.29, 0.25], River: [-0.321, -0.07] }
const farms = { U: [0.26, 0], H: [-0.31, 0], RiverCity: [-0.31, 0] }
const village = [
  [-0.078, -0.035, 0.718],
  [0.057, -0.064, 0.934],
  [0.071, 0.077, 0.827],
  [-0.085, 0.071, 0.752],
]
function createMap(id, flat = false, r = 0) {
  if (!flat && mapCache.has(id)) return mapCache.get(id)
  const { features } = shape(id)
  const code = [...id].reduce((n, c) => (Math.imul(n, 33) + c.charCodeAt(0)) | 0, 17)
  const rand = seed(code + 9091),
    tex = sheet(),
    k = brush(tex, rand),
    { c, at, oval, shade } = k
  c.translate(256, 256)
  k.stand = (x, y, s, paint, angle = 0) => at(x, y, s, paint, angle - (r * Math.PI) / 2)
  k.depth = (x, y) => turn([x, y], r)[1]
  ground(k, code)
  const cities = features.filter((f) => f.type === 'C').map((f) => ({ ...city(f.sides), f }))
  const streams = features.filter((f) => f.type === 'W').map((f) => line(f, id, 0).map(pixel))
  const roads = features.filter((f) => f.type === 'R').map((f) => line(f, id, 0).map(pixel))
  const monastery = features.some((f) => f.type === 'M') && pixel(abbeyAt(id, 0))
  const masks = []
  // Exclude castles and transport routes before sowing fields and orchards.
  const belt = (pts, width, inside = false) => {
    const path = new Path2D()
    pts.forEach(([x, y]) => path.lineTo(x, y))
    if (inside) path.closePath()
    masks.push({ path, width, inside })
  }
  for (const t of cities) belt(t.poly.map(pixel), 17, true)
  streams.forEach((pts) => belt(pts, 53))
  roads.forEach((pts) => belt(pts, 28))
  const landmarks = []
  if (monastery) landmarks.push([...monastery, id === 'RiverAbbey' ? 79 : 109])
  if (id === 'Spring' || id === 'Lake') landmarks.push([0, 0, 126])
  if (millSites[id]) landmarks.push([...pixel(millSites[id]), 67])
  if (farms[id]) landmarks.push([...pixel(farms[id]), 81])
  if (roads.length >= 3) landmarks.push([0, 0, 76])
  const space = (x, y, r) => {
    if (Math.max(Math.abs(x), Math.abs(y)) + r > 255) return false
    if (landmarks.some(([a, b, h]) => Math.hypot(x - a, y - b) < h + r)) return false
    for (const { path, width, inside } of masks) {
      c.lineWidth = (width + r) * 2
      if ((inside && c.isPointInPath(path, x + 256, y + 256)) || c.isPointInStroke(path, x + 256, y + 256))
        return false
    }
    return true
  }
  for (let j = 0, n = 0; j < 26 && n < 2; j++) {
    const x = rand() * 396 - 198,
      y = rand() * 396 - 198
    if (!space(x, y, 44)) continue
    const a = rand() * 0.98 - 0.49,
      w = rand() * 49 + 63
    at(x, y, 1, () => crops(k, w, 39 + rand() * 27, n ? true : rand() < 0.47), a)
    landmarks.push([x, y, w * 0.36])
    n++
  }
  // Tiny patches of heather, loose stone and wild poppies.
  for (let j = 0; j < 25; j++) {
    const x = rand() * 491 - 246,
      y = rand() * 486 - 244
    if (!space(x, y, 6)) continue
    const color = k.pick('#c34116', '#fff7c5', '#ffdb46', '#7772b1')
    for (let i = 0; i < 12; i++) {
      const a = x + rand() * 24 - 12,
        b = y + rand() * 15 - 8
      oval(a + 1, b + 2, 2.5, 1.8, '#496326')
      oval(a, b, 1.6, 1.4, color)
    }
  }
  // Deterministic green clusters, a few are cut out into solid trees.
  const points = [],
    groves = []
  const occupied = features.filter((f) => f.type === 'F').map((f) => pixel(anchor(id, 0, f)))
  for (let j = 0, n = 0; j < 90 && n < 5; j++) {
    const x = rand() * 458 - 229,
      y = rand() * 416 - 188
    if (!space(x, y, 23) || groves.some((z) => Math.hypot(x - z.x, y - z.y) < 88)) continue
    for (let i = 0; i < 4; i++) {
      const a = x + (i ? (rand() - 0.5) * 94 : 0),
        b = y + (i ? (rand() - 0.5) * 66 : 0)
      if (!space(a, b, 20) || groves.some((z) => Math.hypot(a - z.x, b - z.y) < 21)) continue
      const tall = i === 0 && !occupied.some(([u, v]) => Math.hypot(u - a, v - b) < 61)
      if (tall) points.push([a / s, b / s])
      groves.push({
        x: a,
        y: b,
        tall,
        size: tall ? 1.25 : 0.58 + rand() * 0.42,
        kind: k.pick('pine', 'oak', 'oak', 'cypress'),
      })
    }
    n++
  }
  groves.sort((a, b) => k.depth(a.x, a.y) - k.depth(b.x, b.y))
  for (const t of groves) {
    if (flat) k.stand(t.x, t.y, t.size, () => at(0, 15, 1, () => tree(k, t.kind)), rand() * 0.18 - 0.09)
    else if (t.tall) shade(t.x + 6, t.y + 2, 45, 24)
    else bush(k, t.x, t.y, t.size * 1.2)
  }
  streams.forEach((pts) => river(k, pts, id))
  roads.forEach((pts) => road(k, pts))
  if (id === 'RiverBridge' && flat) bridge(k)
  town(k, cities, flat, (f) => anchor(id, 0, f), id)
  if (monastery) {
    const [x, y] = monastery
    if (flat) k.stand(x, y, id === 'RiverAbbey' ? 0.74 : 1, () => cloister(k))
    else {
      shade(x, y, 121, 93)
      for (const dx of [-83, 83]) bush(k, x + dx, y + 26, 1.1)
    }
  }
  if (roads.length >= 3) {
    shade(0, 1, 78, 49)
    if (flat) {
      oval(0, 0, 40, 40, '#dcc08a', ink, 2)
      for (const [x, y, h] of village)
        k.stand(x * s, y * s, h * 1.17, () => at(0, 12, 1, () => cottage(k)), x * 2)
      oval(0, 0, 13, 8, '#98613e', ink)
      oval(0, -6, 13, 8, straw, ink)
      oval(0, -6, 7, 4, '#425443')
    }
  }
  if (flat && millSites[id])
    k.stand(...pixel(millSites[id]), 1.05, () => {
      turret(k)
      for (let j = 0; j < 4; j++)
        at(0, -36, 1, () => k.draw('M-2 0V-50L-7-55H10V-19H2V0Z', lime, ink, 1.5), (j * Math.PI) / 2 + 0.4)
      oval(0, -36, 5, 5, earth, ink)
    })
  if (flat && farms[id])
    k.stand(...pixel(farms[id]), 1, () => {
      k.draw('M-56-49L54-59M-48-59V-44M-17-61V-46M18-66V-50M45-69V-52', null, '#67421c', 5)
      for (const [x, y] of [
        [-34, -23],
        [22, 5],
        [-32, 42],
      ])
        at(x, y, 1, () => {
          shade(5, 2, 26, 8)
          k.draw('M-12 0V9M8 0V10', null, ink, 3)
          oval(0, -6, 17, 12, lime, ink, 1.5)
          oval(15, -6, 8, 6, '#523123')
        })
    })
  finish(k)
  const data = { tex, points, cities }
  if (!flat) mapCache.set(id, data)
  return data
}
const previews = new Map()
export function paint(id, r = 0) {
  const key = id + (r & 3)
  if (previews.has(key)) return previews.get(key)
  const a = sheet(320),
    c = a.getContext('2d')
  c.translate(160, 160)
  c.rotate(((r & 3) * Math.PI) / 2)
  c.imageSmoothingQuality = 'low'
  c.drawImage(createMap(id, true, r & 3).tex, -160, -160, 320, 320)
  previews.set(key, a)
  return a
}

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
let crest
function heraldry(x, y, z) {
  if (!crest) {
    const img = sheet(144),
      k = brush(img, seed(1))
    k.at(72, 72, 1.62, () => arms(k))
    const map = new T.CanvasTexture(img)
    map.colorSpace = T.SRGBColorSpace
    crest = new T.SpriteMaterial({ map, alphaTest: 0.1 })
  }
  const flag = new T.Sprite(crest)
  flag.position.set(x, y, z)
  // Screen-space offset keeps the player marker and its central support
  // unobstructed even when the physical tile is turned by a quarter turn.
  flag.center.set(-0.33, 0.52)
  flag.scale.setScalar(0.197)
  return flag
}
export function land(id, r = 0) {
  if (cache.has(id)) {
    const obj = cache.get(id).clone()
    obj.rotation.y = (-r * Math.PI) / 2
    return obj
  }
  const { points, cities, tex } = createMap(id)
  let badge
  const { add, mesh } = solid(),
    cube = (...p) => add('cube', ...p)
  cube(0x452516, 0, -0.119, 0, 0.966, 0.043, 0.966)
  cube(0x815439, 0, -0.077, 0, 0.992, 0.073, 0.992)
  cube(0xefbe71, 0, -0.043, 0, 0.996, 0.014, 0.996)
  cube(0x9b672d, 0, -0.022, 0, 0.991, 0.028, 0.991)
  cube(0xf0d693, 0, -0.007, 0, 0.995, 0.011, 0.995)
  for (const [i, [x, z]] of points.entries()) {
    const millSite = millSites[id]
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
      add('leaf', 0x3f5928, x, 0.078, z, 0.112, 0.107, 0.105)
      add('leaf', 0x6d952f, x + 0.032, 0.09, z + 0.024, 0.077, 0.087, 0.071)
      add('leaf', 0x8ea938, x - 0.032, 0.081, z + 0.03, 0.068, 0.063, 0.076)
      add('leaf', 0x57852a, x + 0.02, 0.098, z - 0.025, 0.081, 0.065, 0.079)
      add('leaf', 0xb2c746, x - 0.02, 0.111, z - 0.01, 0.086, 0.078, 0.096)
    } else {
      add('cone', 0x265427, x, h * 0.45, z, 0.11, h * 0.64, 0.11)
      add('cone', 0x40772a, x, h * 0.63, z, 0.094, h * 0.56, 0.094)
      add('cone', 0x63882b, x, h * 0.81, z, 0.071, h * 0.54, 0.071)
    }
  }
  const tower = (x, z, h, w, roof = 0x984024) => {
    add('tower', 0xe3ac54, x, h / 2, z, w, h, w)
    add('tower', 0xb6936b, x, h * 0.81, z, w * 1.09, 0.018, w * 1.09)
    add('tower', 0xfde1b9, x, h * 0.91, z, w * 1.13, h * 0.16, w * 1.13)
    for (let i = 0; i < 4; i++) {
      const [dx, dz] = turn([0, w * 0.49], i)
      cube(0x593d30, x + dx, h * 0.64, z + dz, 0.014, 0.042, 0.014)
    }
    add('tower', 0x6f553e, x, h * 0.98, z, w * 1.23, 0.016, w * 1.23)
    add('cone', roof, x, h + w * 0.45, z, w * 1.43, w * 0.96, w * 1.43)
    add('cone', roof === 0x984024 ? 0xb43924 : roof, x, h + w * 0.705, z, w * 0.88, w * 0.78, w * 0.88)
    add('tower', 0x785129, x, h * 0.08, z, w * 1.16, 0.019, w * 1.16)
    add('tower', 0x8d4a24, x, h * 0.71, z, w * 1.031, 0.009, w * 1.031)
    add('tower', 0x502819, x, h + w * 0.012, z, w * 1.45, 0.009, w * 1.45)
    add('tower', roof === 0x365777 ? 0x163459 : 0x853221, x, h + w * 0.32, z, w * 0.955, 0.008, w * 0.955)
    add('tower', 0xe4b644, x, h + w * 1.06, z, 0.011, 0.045, 0.011)
  }
  function cottage(x, z, w, h, roof, angle = 0) {
    const part = (kind, col, u, y, v, ww, hh, dd) => {
      const dx = u - x,
        dz = v - z
      add(
        kind,
        col,
        x + Math.cos(angle) * dx + Math.sin(angle) * dz,
        y,
        z + Math.cos(angle) * dz - Math.sin(angle) * dx,
        ww,
        hh,
        dd,
        angle,
      )
    }
    const cube = (...args) => part('cube', ...args)
    const dark = 0x553225
    cube(0xd5b088, x, h * 0.25, z, w * 0.95, h * 0.5, w * 0.75)
    cube(0xffdb92, x, h * 0.72, z, w, h * 0.56, w * 0.8)
    cube(dark, x, h * 0.47, z, w * 1.01, 0.01, w * 0.82)
    cube(dark, x, h, z, w * 1.08, 0.013, w * 0.89)
    // Prism roof with a sunlit ridge and chimney.
    part('gable', roof, x, h + 0.036, z, w * 1.14, 0.077, w * 0.94)
    for (const side of [-1, 1]) {
      cube(0x77251b, x, h + 0.009, z + side * w * 0.445, w * 1.14, 0.011, w * 0.055)
      cube(0xad361c, x, h + 0.038, z + side * w * 0.238, w * 1.14, 0.009, w * 0.04)
    }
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
  if (shape(id).features.filter((f) => f.type === 'R').length >= 3) {
    for (const [x, z, h] of village) cottage(x, z, 0.118 * h, 0.081 * h, x > 0 ? 0xd8441b : 0xad2c18, x * 2)
    add('tower', 0xf0c471, 0, 0.04, 0, 0.052, 0.082, 0.052)
    add('tower', 0x42322a, 0, 0.083, 0, 0.035, 0.004, 0.035)
  }
  for (const { walls, f } of cities) {
    for (const pts of walls) {
      for (let i = 1; i < pts.length; i++) {
        const [x, z] = lerp(pts[i - 1], pts[i], 0.5)
        const dx = pts[i][0] - pts[i - 1][0],
          dz = pts[i][1] - pts[i - 1][1],
          l = Math.hypot(dx, dz)
        const a = -Math.atan2(dz, dx)
        cube(0xda9f50, x, 0.051, z, l + 0.01, 0.105, 0.051, a)
        cube(0x76461f, x, 0.09, z, l + 0.01, 0.012, 0.064, a)
        cube(0x995b29, x, 0.013, z, l + 0.01, 0.025, 0.06, a)
        cube(0xfcda86, x, 0.108, z, l + 0.01, 0.019, 0.064, a)
        for (let j = 0; j < l / 0.061; j++) {
          const [u, v] = lerp(pts[i - 1], pts[i], (j * 0.061) / l)
          cube(0xf5bc65, u, 0.13, v, 0.029, 0.037, 0.049, a)
          if (j % 2) cube(0x765341, u, 0.07, v, 0.011, 0.031, 0.054, a)
        }
        if (i === 1 || i === pts.length - 2) tower(pts[i][0], pts[i][1], 0.175, 0.086)
      }
    }
    if (f.sides.length === 1) {
      for (const v of [-0.16, -0.044, 0.099, 0.193]) {
        const [x, z] = turn([v, -0.381 + v * 0.13], f.sides[0])
        cottage(
          x,
          z,
          v > 0 ? 0.082 : 0.102,
          0.093 + v * 0.153,
          v > 0 ? 0xbb3b16 : 0x9f3a21,
          -0.16 - (f.sides[0] * Math.PI) / 2,
        )
      }
    } else {
      for (const side of f.sides) {
        for (const v of [-0.181, -0.063, 0.139]) {
          const [x, z] = turn([v, -0.36 + v * 0.15], side)
          cottage(
            x,
            z,
            v > 0 ? 0.118 : 0.094,
            0.119 + v * 0.144,
            v > 0 ? 0xcd4d20 : v < -0.1 ? 0xb43a14 : 0x923218,
            (-side * Math.PI) / 2 - 0.15,
          )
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
        // A cut-out holds its shape from a bird's-eye camera too.

        badge = heraldry(x, y, z)
      }
    }
  }
  if (shape(id, 0).features.some((f) => f.type === 'M')) {
    const [x, z] = abbeyAt(id, 0)
    cottage(x, z, 0.233, 0.15, 0xb14423)
    tower(x + 0.086, z - 0.049, 0.279, 0.113, 0xc63117)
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
    for (let i = -4; i <= 4; i++) cube(0x875332, i * 0.032, 0.035 - 0.001 * i * i, 0, 0.028, 0.031, 0.134)
  // Dress larger meadows. Rotors are one small moving mesh; everything
  // else, down to the fence posts, stays in the static tile batch.
  const mill = millSites[id]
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
    for (const d of [-1, 1]) {
      cube(0x8e421d, x, 0.031, z + d * 0.112, 0.092, 0.062, 0.047)
      add('gable', 0xce3816, x, 0.084, z + d * 0.112, 0.096, 0.055, 0.053)
      cube(0x482018, x, 0.022, z + d * 0.138, 0.038, 0.045, 0.009)
      cube(0x9b3d1d, x, 0.117, z + d * 0.112, 0.1, 0.009, 0.008)
    }
    add('tower', 0xe1a95a, x - 0.088, 0.12, z - 0.039, 0.086, 0.245, 0.086)
    add('cone', 0xdb4827, x - 0.088, 0.28, z - 0.039, 0.124, 0.1, 0.124)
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
  const plane = new T.Mesh(
    new T.PlaneGeometry(0.997, 0.997),
    new T.MeshLambertMaterial({ map: canvas, emissiveMap: canvas, emissive: 0x3d4451 }),
  )
  plane.rotation.x = -Math.PI / 2
  plane.receiveShadow = true
  const relief = mesh()
  relief.castShadow = relief.receiveShadow = true
  const group = new T.Group()
  group.add(plane, relief)
  if (rotor) group.add(rotor)
  if (badge) group.add(badge)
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
