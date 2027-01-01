import { paintFace, principals } from '../portraitUV.js'
import { sculpts, speechShape } from '../sculptData.js'
import { expression, worry, smile, purse } from '../actingMesh.js'
import * as T from 'three'
import scanData from '../skinScan.js'
import packed from '../humanMesh.js'

// This cage is only for transferring expression weights during the offline bake.
const view = new DataView(Uint8Array.from(atob(packed), (s) => s.charCodeAt(0)).buffer)
const count = view.getUint16(0, true),
  eyeStart = view.getUint16(2, true)
const offsets = 4 + count * 6,
  indexStart = offsets + count * 15
const read = (i, j) => view.getInt8(offsets + j * count * 3 + i) / 350
const unit = [0.106, 0.105, 0.105]
const pivot = [0, 1.624, 0.069]
const indices = Array.from({ length: (view.byteLength - indexStart) / 2 }, (_, i) =>
  view.getUint16(indexStart + 2 * i, true),
)
const topology = new T.Uint16BufferAttribute(indices, 1)
// The source bust is cut on an irregular line. Extend its open edge
// into the jacket so a head turn cannot reveal the underside of the mesh.
function neckEdge() {
  const boundary = new Set()
  for (let i = 0; i < indices.length; i++) {
    const a = indices[i],
      b = indices[i + (i % 3 === 2 ? -2 : 1)]
    if (!boundary.delete(b * count + a)) boundary.add(a * count + b)
  }
  return Array.from(boundary, (k) => Math.floor(k / count))
}
const base = new Set(neckEdge())

// Sparse expression units use the same vertex order as the neutral head.
function unpack(source) {
  const result = new Float32Array(count * 3)
  const stream = new DataView(Uint8Array.from(atob(source), (s) => s.charCodeAt(0)).buffer)
  for (let i = 0; i < stream.byteLength; i += 8) {
    const vertex = stream.getUint16(i, true)
    for (let j = 0; j < 3; j++)
      result[vertex * 3 + j] = (unit[j] * stream.getInt16(i + 2 + 2 * j, true)) / 10000
  }
  return new T.BufferAttribute(result, 3)
}
// Reuse the otherwise white vertex colour for UV and blend weight. WebGL 2 may only have 16 vertex attributes.
const surface = new T.BufferAttribute(
  Float32Array.from(
    new Int16Array(Uint8Array.from(atob(scanData), (c) => c.charCodeAt(0)).buffer),
    (v) => v / 16000,
  ),
  4,
)
const muscles = {
  tension: unpack(expression),
  alarmed: unpack(worry),
  relief: unpack(smile),
  rounded: unpack(purse),
}
// Mobile WebGL 2 guarantees 16 attributes. Store the three components
// of articulation in spare W lanes, including on instanced skinned heads.
const speech = unpack(speechShape)
for (const [axis, key] of ['tension', 'alarmed', 'relief'].entries()) {
  const v = muscles[key]
  const packed = new T.BufferAttribute(new Float32Array(count * 4), 4)
  for (let i = 0; i < count; i++)
    packed.setXYZW(i, v.getX(i), v.getY(i), v.getZ(i), speech.array[3 * i + axis])
  muscles[key] = packed
}
export function visage(female, age, build = 0, dan = false) {
  const id = female
    ? age > 0.6
      ? 7
      : age > 0
        ? 6
        : 1
    : age > 0.9
      ? 5
      : age > 0.5
        ? 2
        : build > 0
          ? 4
          : build < 0
            ? 3
            : 0
  const [left, right, eyeY, , noseY, , lipY, , chinY] = principals[id]
  const spacing = 0.062 / (right - left)
  const n = spacing * (noseY - eyeY),
    l = spacing * (lipY - eyeY),
    c = spacing * (chinY - eyeY)
  const fade = (a, b, x) => T.MathUtils.smoothstep(x, a, b)
  const broad = [0.036, 0.076, 0.035, 0.007, 0.055, -0.028, 0.046, 0.058][id]
  const sculpt = unpack(sculpts[dan ? 1 : id]).array
  const accent = new Float32Array(count * 2)
  const g = new T.BufferGeometry(),
    positions = [],
    colors = [],
    rest = [],
    delta = [],
    cells = []
  for (let i = 0; i < count; i++) {
    for (let axis = 0; axis < 3; axis++) {
      const j = 3 * i + axis
      const male = view.getInt16(4 + 2 * j, true) / 2000
      const youth = female ? read(j, 1) : 0
      const shape = male + youth + (read(j, female ? 2 : 0) - youth) * age
      positions.push(pivot[axis] + unit[axis] * shape + sculpt[j])
      rest.push(male)
      delta.push(unit[axis] * (read(j, 3) + read(j, 4)))
      colors.push(surface.array[4 * i + axis])
    }
    // Cheek, chin, nose and lower jaw change independently of the eyeball.
    if (i < eyeStart) {
      // Reproject measured relief per identity while preserving eyelids and the lip seam.
      positions[3 * i + 2] += surface.array[4 * i + 3] * (female ? 0.123 : 0.148 + age * 0.015)
      const k = i * 3,
        x = rest[k],
        y = rest[k + 1],
        z = rest[k + 2]
      const pad = (cx, cy, w, h) =>
        Math.exp(-(((Math.abs(x) - cx) / w) ** 2 + ((y - cy) / h) ** 2)) * Math.min(1, Math.max(0, z + 1))
      const jaw = pad(0.45, -0.84, 0.31, 0.33),
        cheek = pad(0.47, -0.31, 0.24, 0.18)
      // Age also changes the silhouette. Keep the canthi and lip seam registered.
      if (age > 0.8 && !female) {
        const temple = pad(0.646, 0.038, 0.137, 0.29)
        positions[k] -= 0.007 * x * temple
        positions[k + 1] -= 0.004 * pad(0.44, -0.52, 0.24, 0.16)
        positions[k + 2] += 0.0031 * pad(0.077, -0.415, 0.082, 0.098) + 0.0019 * pad(0.58, -0.75, 0.16, 0.21)
      }
      // Keep the eye rims on the scan. Shape the arch, malar plane, philtrum,
      // chin and mandibular angle separately, including a slight natural asymmetry.
      const bridge = pad(0.013, -0.16, 0.098, 0.286)
      const ridge = pad(0.277, 0.158, 0.24, 0.092)
      const chin = pad(0.09, -1.008, 0.27, 0.156)
      const angle = pad(0.491, -0.706, 0.23, 0.209)
      const socket = pad(0.31, -0.133, 0.202, 0.063)
      const mid = pad(0.264, -0.48, 0.185, 0.266)
      const side = Math.sign(x)
      positions[k] +=
        side *
        ((female ? 0.0024 : 0.0033) * cheek +
          (female ? -0.0019 : -0.002 + build * 0.003) * angle -
          (0.002 + age * 0.001) * pad(0.54, 0.162, 0.177, 0.24) -
          (female ? 0.0032 : 0.001) * chin)
      positions[k + 1] +=
        (0.0026 - 0.0018 * age) * cheek + 0.0023 * chin + x * 0.002 * ridge - age * 0.0028 * mid
      positions[k + 2] +=
        (0.0034 - age * 0.0009) * ridge +
        0.0022 * chin +
        (0.003 - build * 0.002) * mid -
        (0.0022 + 0.002 * age) * socket -
        (female ? 0.0042 : 0.0026) * bridge -
        0.0018 * pad(0, -0.562, 0.042, 0.094) +
        0.0012 * side * pad(0.14, -0.462, 0.192, 0.19)
      // Add volume to the mandibular angle without scaling the eyes or sockets.
      positions[k] *=
        1 - 0.034 * Math.min(1, Math.max(0, (-y - 0.92) * 2.83)) * Math.min(1, Math.max(0, (0.1 - z) * 4))
      positions[k] += x * (female ? 0.008 : 0.012) * pad(0.49, -0.64, 0.2, 0.43)
      positions[k + 1] += (female ? 0.008 : 0.004) * pad(0.05, -1.095, 0.55, 0.395)
      positions[k + 2] += 0.005 * pad(0, -1.027, 0.328, 0.2)
      positions[k] += build * x * (0.0112 * jaw + 0.0032 * cheek)
      positions[k + 1] -= build * 0.009 * pad(0, -1, 0.4, 0.27)
      positions[k + 2] +=
        build * (0.011 * pad(0.06, -0.32, 0.14, 0.22) - 0.004 * pad(0, -1, 0.39, 0.24)) + 0.0016 * cheek
    }
    if (i < eyeStart) {
      const k = 3 * i,
        x = rest[k],
        y = rest[k + 1]
      const mask = (u, v, w, h) =>
        Math.exp(-(((Math.abs(x) - u) / w) ** 2 + ((y - v) / h) ** 2)) * surface.getZ(i)
      positions[k + 2] +=
        (0.0028 - 0.0004 * id) * mask(0.34, -0.32, 0.23, 0.17) +
        0.0028 * mask(0.08, -0.37, 0.105, 0.13) -
        0.0021 * mask(0.35, -0.085, 0.139, 0.052) -
        0.0018 * mask(0.267 + 0.19 * (-0.46 - y), -0.586, 0.047, 0.18) * (0.4 + age)
      positions[k] += (female ? 0.0004 : 0.0018) * Math.sign(x) * mask(0.48, -0.72, 0.21, 0.29)
    }
    const k = 3 * i
    if (i < eyeStart) {
      const x = rest[k],
        y = rest[k + 1],
        z = rest[k + 2]
      const muzzle =
        Math.exp(-((x / 0.34) ** 2 + ((y + 0.7) / 0.24) ** 2)) * Math.max(0, Math.min(1, (z + 0.05) * 5))
      positions[k + 2] -= (female ? 0.004 : 0.0026) * muzzle
      positions[k + 1] -= 0.0017 * muzzle * (y > -0.721 ? 1 : 0) * Math.min(1, Math.abs(y + 0.721) * 15)
    }
    if (i < eyeStart) {
      contour(dan ? 7 : id, positions, k)
      // Separate the masseter from the neck. The base mesh extends the
      // jaw width straight down into the collar, hiding the mandibular edge.
      const height = positions[k + 1] - 1.624,
        depth = positions[k + 2]
      const under = fade(0.061, 0.111, -height) * (1 - fade(0.008, 0.062, depth))
      const blend = fade(0.114, 0.158, -height)
      const cheek =
        fade(0.023, 0.067, -height) * (1 - fade(0.079, 0.114, -height)) * fade(-0.01, 0.052, depth)
      const arch = fade(0.021, 0.075, Math.abs(positions[k]))
      positions[k] *= (1 + arch * cheek * broad) * (1 - (female ? 0.19 : 0.13) * under) * (1 - 0.076 * blend)
      // Limit unilateral bulges from a tilted scan, fill the young mechanic's
      // hollow masseter and soften the plane below the cheekbone.
      const lateral = fade(0.021, 0.055, Math.abs(positions[k]))
      const jawBand = Math.exp(-(((height + 0.078) / 0.033) ** 2)) * lateral
      if (id === 2) positions[k] += (0.0028 - 0.001 * Math.sign(positions[k])) * jawBand
      if (id === 0) positions[k] += 0.0017 * cheek * lateral
      if (id === 3) {
        positions[k] += Math.sign(positions[k]) * 0.0049 * jawBand
        positions[k + 1] += 0.0038 * fade(0.08, 0.121, -height) * fade(0.014, 0.053, depth)
      }
      const tendon = Math.exp(-(((Math.abs(positions[k]) - 0.018 - 0.41 * (height + 0.151)) / 0.011) ** 2))
      positions[k + 2] +=
        cheek * 0.0021 + (0.004 * tendon + 0.006 * blend - 0.006) * under * fade(-0.036, 0.029, depth)
      positions[k + 1] -= 0.017 * blend
      // Register nose, lips and chin to the portrait in eye-distance units.
      // Only move skin on the front of the skull. Leave both eye rims fixed.
      const h = -rest[k + 1],
        front = fade(0.013, 0.081, depth)
      const target =
        h < 0.461
          ? (n * h) / 0.461
          : h < 0.721
            ? n + ((l - n) * (h - 0.461)) / 0.26
            : l + ((c - l) * (h - 0.721)) / 0.451
      const weight = front * fade(0.18, 0.42, h) * (1 - fade(1.11, 1.38, h))
      positions[k + 1] -= T.MathUtils.clamp(target + height, -0.009, 0.009) * weight * 0.84
      const central = Math.exp(-((rest[k] / 0.19) ** 2))
      positions[k + 2] +=
        front *
        central *
        (0.0012 * Math.exp(-(((h - 0.36) / 0.13) ** 2)) - 0.0023 * Math.exp(-(((h - 0.81) / 0.25) ** 2)))
    }
    if (i >= eyeStart) {
      cells.push(1, (rest[k] < 0 ? left : right) / 1536, 1 - eyeY / 1024)
      continue
    }
    if (dan) accent.set(paintFace(1, rest[k], rest[k + 1]), 2 * i)
    const [u, v] = paintFace(id, rest[k], rest[k + 1])
    cells.push(0, u, v)
  }
  for (const i of base) {
    const k = i * 3
    const theta = Math.atan2(positions[k], positions[k + 2] + 0.034)
    positions[k] = (female ? 0.059 : 0.065) * Math.sin(theta)
    positions[k + 1] = 1.424
    positions[k + 2] = -0.018 + 0.052 * Math.cos(theta)
  }
  for (const [id, a] of Object.entries({ position: positions, color: colors, rest, delta, cells }))
    g.setAttribute(id, new T.Float32BufferAttribute(a, 3))
  for (const [key, attr] of Object.entries(muscles)) g.setAttribute(key, attr)
  g.setAttribute('uv', new T.BufferAttribute(accent, 2))
  g.setIndex(topology)
  // Smooth only jaw and cheek facets. Preserve lip contours, nostrils and eyelids.
  const sums = new Float32Array(count * 3),
    degree = new Uint16Array(count)
  const pos = g.attributes.position.array
  for (let pass = 0; pass < 5; pass++) {
    sums.fill(0)
    degree.fill(0)
    for (let i = 0; i < indices.length; i++) {
      const v = indices[i],
        n = indices[i % 3 === 2 ? i - 2 : i + 1]
      degree[v]++
      for (let j = 0; j < 3; j++) sums[3 * v + j] += pos[3 * n + j]
    }
    for (let i = 0; i < eyeStart; i++) {
      const [x, y, z] = [Math.abs(rest[3 * i]), rest[3 * i + 1], rest[3 * i + 2]]
      if (!degree[i] || base.has(i) || z < -0.54 || y > -0.09) continue
      const amount = Math.min(1, Math.max(0, (x - 0.18) * 7, (-y - 0.825) * 10)) * 0.5
      for (let j = 0; j < 3; j++) pos[3 * i + j] += amount * (sums[3 * i + j] / degree[i] - pos[3 * i + j])
    }
  }
  g.computeVertexNormals()
  return g
}

import panels from '../castBodies.js'

const surfaces = panels.map((parts) => parts.map((part) => atob(part)))
const widths = [28, 28, 48, 24, 40]
function panel(actor, part, t, radians, channel = 0) {
  const data = surfaces[actor][part],
    w = widths[part]
  const x = (radians / (2 * Math.PI) + 1) * w,
    y = Math.max(0, Math.min(1, t)) * (data.length / (2 * w) - 1)
  const i = Math.floor(x),
    j = Math.floor(y)
  const line = (row) => {
    const index = (a) => data.charCodeAt(2 * (row * w + (a % w)) + channel)
    return index(i) + (x - i) * (index(i + 1) - index(i))
  }
  return (line(j) + (y - j) * (line(Math.ceil(y)) - line(j)) - 128) / (channel ? 195 : 240)
}
// Keep lip, eyeball and lid vertices on their anatomical expression rig.
export function contour(id, p, k) {
  const x = p[k],
    y = p[k + 1],
    z = p[k + 2]
  if (y < 1.512 || y > 1.728) return
  const actor = [0, 3, 2, 1, 5, 6, 4, 7][id]
  const edge = Math.min(1, (y - 1.512) * 26, (1.728 - y) * 25)
  const a = Math.atan2(x, z)
  const side = Math.min(1, Math.abs(x) * 16)
  const shape = panel(actor, 4, (y - 1.51) / 0.24, a) * edge
  const jaw = Math.min(1, Math.max(0, (1.596 - y) * 20))
  p[k] += x * shape * (0.18 * side ** 3 + 0.14 * jaw)
  p[k + 2] += 0.011 * shape * (0.7 * side ** 3 + 0.3 * jaw)
}
const references = {
  visageM: [false, 0],
  visageF: [true, 0],
  visageMature: [false, 0.61, 0.33],
  visageLean: [false, 0.23, -0.64],
  visageRound: [false, 0.16, 0.8],
  visageSilver: [false, 0.98, -0.78],
  visageBelle: [true, 0.17, -0.82],
  visageDan: [true, 0.21, 0.36, true],
  visageElder: [true, 0.78, 0.65],
}

import { refine } from '../surface.js'
import { createRequire } from 'node:module'
import { deflateSync } from 'node:zlib'
import { readFileSync, writeFileSync } from 'node:fs'
const S = createRequire(import.meta.url)('meshoptimizer').MeshoptSimplifier
await S.ready
// Retopologize each registered facial scan over the muscle cage. Keep
// separate eyeballs, mobile lid margins, inner lips and scalp attachment.
function register(key, g) {
  if (key === 'visageElder') return
  const raw = readFileSync(process.argv[2] + '/' + key + '.f32')
  const grid = new Float32Array(raw.buffer, raw.byteOffset, 211 * 169)
  const { position: p, rest: r, cells } = g.attributes
  const fade = (a, b, x) => T.MathUtils.smoothstep(x, a, b)
  for (let i = 0; i < p.count; i++) {
    if (cells.getX(i)) continue
    const x = r.getX(i),
      y = r.getY(i),
      z = r.getZ(i),
      u = Math.abs(x)
    if (u >= 0.655 || y >= 0.67 || y <= -1.1 || z < -0.21) continue
    const a = x * 100 + 84,
      b = 85 - y * 100,
      j = Math.floor(a),
      k = Math.floor(b)
    const row = (n) => T.MathUtils.lerp(grid[n * 169 + j], grid[n * 169 + j + 1], a - j)
    const depth = T.MathUtils.lerp(row(k), row(k + 1), b - k)
    const eye = Math.hypot((u - 0.294) / 0.163, y / 0.081)
    const seal = Math.hypot(u / 0.236, (y + 0.725) / 0.086)
    const guard = fade(0.99, 1.69, eye) * fade(1, 1.91, seal)
    const cover =
      fade(-0.21, 0.086, z) * (1 - fade(0.425, 0.655, u)) * (1 - fade(0.4, 0.67, y)) * fade(-1.1, -0.94, y)
    const confidence = key === 'visageM' ? 1 - 0.82 * fade(0.46, 0.65, -y) : 1
    const h = guard * cover * confidence
    const target = 0.091 + depth
    const d = target - p.getZ(i)
    // Continuous limit at open scans (ear edge, hair, lower jaw).
    p.setZ(i, p.getZ(i) + h * 0.014 * Math.tanh(d / 0.014))
  }
  g.computeVertexNormals()
}
const heads = {}
for (const [key, params] of Object.entries(references)) {
  // Fit the individual sculpt before remeshing. Preserve the animated
  // creases at the lips, eye rims and the open boundary under the collar.
  const dense = refine(visage(...params))
  register(key, dense)
  const { position, rest, cells, normal } = dense.attributes
  const lock = new Uint8Array(position.count)
  for (let i = 0; i < position.count; i++) {
    const x = Math.abs(rest.getX(i)),
      y = rest.getY(i),
      z = rest.getZ(i)
    if (
      !cells.getX(i) &&
      z > -0.08 &&
      ((Math.abs(y) < 0.052 && Math.abs(x - 0.294) < 0.169) || (Math.abs(y + 0.727) < 0.033 && x < 0.24))
    )
      lock[i] = 1
  }
  const [faces] = S.simplifyWithAttributes(
    Uint32Array.from(dense.index.array),
    position.array,
    3,
    normal.array,
    3,
    [0.008, 0.008, 0.008],
    lock,
    3 * (key === 'visageElder' ? 13200 : 18900),
    0.006,
    ['LockBorder', 'RegularizeLight'],
  )
  const [mapping, vertices] = S.compactMesh(faces)
  const channels = [],
    parts = [Buffer.from(Uint16Array.from(faces).buffer)]
  for (const [name, attr] of Object.entries(dense.attributes)) {
    if (name === 'normal') continue
    const scale =
      name === 'position' || name === 'rest'
        ? 16000
        : ['uv', 'color', 'cells'].includes(name)
          ? 30720
          : 800000
    channels.push([name, attr.itemSize, scale])
    for (let j = 0; j < attr.itemSize; j++) {
      const arr = new Int16Array(vertices)
      for (let i = 0; i < mapping.length; i++) {
        if (mapping[i] >= vertices) continue
        const v = Math.round(attr.array[i * attr.itemSize + j] * scale)
        if (Math.abs(v) > 32767) throw Error(name + ' ' + v)
        arr[mapping[i]] = v
      }
      for (let i = vertices - 1; i > 0; i--) arr[i] -= arr[i - 1]
      parts.push(Buffer.from(arr.buffer))
    }
  }
  console.log(key, vertices, faces.length / 3)
  heads[key] = [
    vertices,
    faces.length,
    channels,
    deflateSync(Buffer.concat(parts), { level: 9 }).toString('base64'),
  ]
}
writeFileSync(
  new URL('../faceStreams.js', import.meta.url),
  '// Generated by tools/scanFaces.mjs. See HUMANS.md\nexport default ' + JSON.stringify(heads) + '\n',
)
