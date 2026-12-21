import * as T from 'three'
import { batch, local, randomSequence } from './geometry.js'
import { roads, yards, landmarks, entrances, roadDistance, roadInk } from './outskirts.js'
import { buildings } from './addresses.js'
const iron = 0x253245,
  orange = 0xda6725,
  cream = 0xf0d4a1,
  amber = 0xffca69,
  red = 0x9f3428,
  leaf = 0x255044,
  gray = 0x979294
const pi = Math.PI
function ground(scene, scale) {
  const canvas = document.createElement('canvas')
  canvas.width = 512 * scale
  canvas.height = 384 * scale
  const c = canvas.getContext('2d')
  const rand = randomSequence(97)
  c.scale(scale, scale)
  c.translate(256, 256)
  c.fillStyle = '#839082'
  c.fillRect(-256, -256, 512, 384)
  for (let i = 0; i < 2900; i++) {
    c.fillStyle = rand() < 0.44 ? '#584b3534' : '#bdb68840'
    c.beginPath()
    c.ellipse(rand() * 512 - 256, rand() * 384 - 256, rand() * 11 + 2, rand() * 6 + 2, rand(), 0, 2 * pi)
    c.fill()
  }
  for (const { x, z, angle } of yards) {
    c.save()
    c.translate(x, z)
    c.rotate(-angle)
    c.fillStyle = '#797574'
    c.fillRect(-14, -13, 28, 34)
    for (let i = -10; i < 11; i += 3) {
      c.fillStyle = '#c7ae73'
      c.fillRect(i, 8, 0.13, 5)
    }
    c.restore()
  }
  roadInk(c, '#474e55', '#92948d')
  for (const line of roads) {
    for (let i = 1; i < line.length; i++) {
      const [x, z] = line[i - 1],
        [u, v] = line[i]
      const length = Math.hypot(u - x, v - z)
      c.save()
      c.translate(x, z)
      c.rotate(Math.atan2(v - z, u - x))
      for (const d of [2.23, 4.09, -2.23, -4.09]) {
        c.fillStyle = '#1c1e2323'
        c.fillRect(-0.35, d - 0.22, length + 0.7, 0.44)
        for (let j = 0; j < 20; j++) {
          c.fillStyle = rand() < 0.5 ? '#888a9228' : '#0b131834'
          c.fillRect(rand() * length, d + 0.52 * rand() - 0.26, 0.19 + rand() * 0.42, 0.132)
        }
      }
      c.restore()
    }
  }
  const pixels = c.getImageData(0, 0, canvas.width, canvas.height)
  for (let i = 0; i < pixels.data.length; i += 4) {
    const f = (rand() - 0.5) * 25
    for (let j = i; j < i + 3; j++) pixels.data[j] += f
  }
  c.putImageData(pixels, 0, 0)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const material = new T.MeshPhongMaterial({ map, shininess: 13 })
  const mesh = new T.Mesh(new T.PlaneGeometry(512, 384), material)
  mesh.rotation.x = -pi / 2
  mesh.position.set(0, -0.012, -64)
  mesh.receiveShadow = true
  scene.add(mesh)
  return material
}
function landmark(p, id, sign) {
  const beam = (x, y, z, w, h, d, a = 0, color = iron) => p('box', x, y, z, w, h, d, color, 0, a)
  const light = (x, y, z) => {
    p('glow', x, y, z, 0.43, 0.21, 0.33, amber)
    p('halo', x, y, z + 0.15, 2.88, 2.88, 1, amber)
    p('pool', x, 0.015, z + 1, 8, 10, 1, amber, 0, 0, -pi / 2)
  }
  const window = (x, y, z, w, h) => {
    beam(x, y, z, w + 0.21, h + 0.23, 0.17)
    p('warm', x, y, z + 0.13, w, h, 1, cream)
    for (let j = -1; j <= 1; j++) beam(x + j * w * 0.26, y, z + 0.17, 0.041, h, 0.08)
    beam(x, y + 0.25, z + 0.17, w, 0.046, 0.065)
  }
  const shed = (x, z, w, d, h, c) => {
    p('brick', x, h / 2, z, w, h, d, c)
    for (const k of [-1, 1]) {
      beam(x + k * w * 0.25, h + 0.855, z, w * 0.548, 0.31, d + 1, -k * 0.19, iron)
      p('snowCap', x + k * w * 0.25, h + 1.064, z, w * 0.548, 0.156, d + 1, 0xffffff, 0, -k * 0.19)
    }
    beam(x, h - 0.17, z + d / 2, w + 0.52, 0.36, 0.36, 0, iron)
    for (const k of [-1, 1]) {
      window(x + k * w * 0.325, h * 0.58, z + d / 2, 2.1, h * 0.38)
      light(x + k * w * 0.26, h - 0.44, z + d / 2 + 0.37)
    }
    beam(x, h * 0.33, z + d / 2, 3.66, h * 0.66, 0.24, 0, 0x505766)
    for (let i = 1; i < h * 2; i++) beam(x, i * 0.32, z + d / 2 + 0.14, 3.57, 0.051, 0.036)
  }
  if (id === 0) {
    // Headframe, braces, haulage sheaves and coal bunkers.
    for (const dir of [-1, 1]) {
      beam(4 * dir, 9, -1, 0.77, 19.12, 1, dir * 0.19)
      beam(4 * dir, 9, 2, 0.77, 19.12, 1, dir * 0.19)
      beam(0, 10, 2, 13, 0.31, 0.48, dir * 1.05)
      p('wheel', dir * 1.86, 21, 1.3, 4.18, 4.18, 4.18, red)
      for (let i = 0; i < 5; i++) beam(dir * 1.86, 21, 1.3, 3.77, 0.08, 0.11, (i * pi) / 5)
      for (let i = 0; i < 14; i++)
        p('rock', dir * (7.5 + Math.cos(i) * 2), 0.72, i * 0.58 - 3, 3, 2 + Math.sin(i) * 1.52, 3, 0x2b2c34)
      light(dir * 3, 17, 2.66)
    }
    for (let y = 1; y < 20; y += 3) beam(0, y, 2, 12 - y * 0.36, 0.28, 0.33)
    beam(0, 19, 0, 9, 1, 5)
    beam(0, 23, 0, 9, 0.42, 4)
    beam(0, 8, 0, 21, 0.77, 2.3, 0.58, red)
  } else if (id === 1) {
    shed(0, 1, 14, 8, 5.8, 0xac654a)
    // Ridge broadcast tower and feed horns.
    for (let i = 0; i < 15; i++) {
      p('pole', -6.8, 1.25 + i * 2.45, -4, 1.6 - i * 0.09, 2.5, 1.6 - i * 0.09, i % 2 ? cream : red)
      if (i % 3 === 1) p('pole', -6.8, 1.3 + i * 2.45, -4, 3.4, 0.3, 3.4, iron)
    }
    for (let i = 0; i < 3; i++) {
      p('ball', -5.94 - i * 0.17, 15 + 6 * i, -3.3, 3.2, 3.2, 0.92, cream)
      p('pole', -5.94 - i * 0.17, 15 + 6 * i, -2.4, 0.19, 2.11, 0.19, iron, 0, 0, pi / 2)
    }
  } else if (id === 2) {
    shed(0, -3, 22, 13, 9, 0xaf8367)
    for (const dir of [-1, 1])
      for (let j = 0; j < 3; j++) {
        const x = dir * (8.3 + (j % 2) * 3.1),
          h = j === 2 ? 4.65 : 1.55
        beam(x, h, 6, 3, 3, 6.1, 0, dir < 0 ? 0x20565b : red)
        for (let i = -2; i <= 2; i++) beam(x + i * 0.51, h, 9.09, 0.06, 3, 0.06)
        beam(x, h + 1.54, 6, 3.04, 0.12, 6.15, 0, gray)
      }
  } else if (id === 3) {
    shed(0, -5, 15, 9, 5.2, 0x7c4e36)
    for (const dir of [-1, 1]) {
      beam(dir * 6, 8, 3, 1, 16.8, 1, dir * 0.12, orange)
      beam(0, 10, 3, 16, 0.4, 0.34, dir * 0.93, orange)
      light(dir * 6, 17, 4)
    }
    beam(0, 16.5, 3, 32, 0.6, 1.72, 0, orange)
    beam(0, 18.7, 3, 32, 0.33, 1.24, 0, orange)
    for (let i = -8; i < 8; i++) beam(1 + 2 * i, 17.55, 3, 3, 0.16, 0.19, i % 2 ? 0.82 : -0.82, orange)
    beam(-5, 15, 4, 2.9, 2.8, 2.4)
    window(-5, 15, 5.24, 2.36, 1.87)
    for (let i = 0; i < 4; i++) p('pole', -4, 1.13 + i * 1.43, 6, 1.42, 9, 1.42, gray, 0, pi / 2)
  } else {
    shed(0, 0, 13, 9, 6.4, 0x6f7f6c)
    for (let j = 0; j < 7; j++) {
      p('pole', 8, 1.13 + j * 2.17, -1, 3.35 - j * 0.22, 2.18, 3.35 - j * 0.22, j % 2 ? cream : red)
    }
    p('pole', 8, 15.4, -1, 3.46, 0.43, 3.46, iron)
    p('pole', 8, 16.65, -1, 2.13, 2.19, 2.13, amber)
    p('tip', 8, 18.43, -1, 3.5, 2.25, 3.5, red)
    light(8, 16.76, 0.23)
  }
  const h = 5.28
  for (const dir of [-1, 1]) {
    beam(dir * 4.57, h / 2, 9.85, 0.22, h, 0.22)
    light(dir * 3, h + 1.15, 10.5)
  }
  beam(0, h, 9.85, 10.92, 2.15, 0.33)
  sign(p, landmarks[id].name, 0, h, 10.07, 10.68, 1.95, id % 2 ? '#1b5263' : '#83201a', '#ffe9a8')
}

// All non-road props are set back beyond the shoulder. Tile batches let the fog
// cull the opposite half of the valley without building new meshes while driving.
export function industrial(scene, art, asphalt, compact) {
  const terrain = ground(scene, compact ? 4 : 6)
  const tiles = new Map(),
    rand = randomSequence(1969)
  function at(x, z, a = 0) {
    const i = Math.round(x / 65),
      j = Math.round(z / 65),
      key = i * 100 + j
    if (!tiles.has(key)) tiles.set(key, { x: i * 65, z: j * 65, block: batch(scene, art.materials) })
    return local(tiles.get(key).block.put, x, z, a)
  }
  for (const [id, y] of yards.entries()) landmark(at(y.x, y.z, y.angle), id, art.sign)
  const reserved = (x, z, r) =>
    (Math.abs(x) < 80 + r && z > -80 - r) ||
    z > 128 - r ||
    yards.some((p) => Math.hypot(x - p.x, z - p.z) < r + 15) ||
    roadDistance(x, z) < 10.9 + r ||
    entrances.some((e) => Math.hypot(e.x - x, e.z - z) < 6.2 + r)
  const plots = buildings.filter((b) => b.outer && !b.gate)
  for (const { bx: x, bz: z, angle, key: i, name, kind } of plots) {
    const p = at(x, z, angle)
    const storeys = kind === '职工宿舍' ? 4 : kind === '供热站' ? 2 : 1 + Math.floor(rand() * 3),
      h = storeys * 3.13
    p('brick', 0, h / 2, 0, 11, h, 9, [0xa08767, 0xa25d3e, 0x9d9a93, 0x675d5c][i % 4])
    p('box', 0, h, 0, 11.54, 0.35, 9.54, iron)
    p('snowCap', 0, h + 0.2, 0, 11.6, 0.17, 9.61, 0xf1f8ff)
    for (const k of [-1, 1])
      for (let n = 0; n < storeys; n++)
        for (let j = -2; j <= 2; j++) {
          if (k === 1 && !n && j === 0) continue
          p(
            rand() < 0.51 ? 'warm' : 'cold',
            j * 1.99,
            1.64 + n * 3.13,
            4.56 * k,
            1.18,
            1.48,
            1,
            cream,
            k === 1 ? 0 : pi,
          )
          p('box', j * 1.99, 0.85 + n * 3.13, 4.56 * k, 1.42, 0.1, 0.26, gray)
        }
    p('pole', 3, h + 0.62, 1, 0.64, 2.27, 0.64, red)
    p('box', 0, 1.14, 4.58, 1.65, 2.3, 0.18, iron)
    for (const dir of [-1, 1]) {
      p('box', dir * 0.382, 1.105, 4.68, 0.723, 2.19, 0.086, i % 2 ? 0x41695a : 0x783c32)
      p('warm', dir * 0.382, 1.59, 4.729, 0.55, 0.91, 1, cream)
      p('box', dir * 0.105, 1.02, 4.775, 0.047, 0.29, 0.052, amber)
    }
    p('box', 0, 2.33, 5.07, 3.1, 0.112, 1.3, iron)
    p('snowCap', 0, 2.413, 5.07, 3.12, 0.06, 1.31, 0xfffafa)
    p('box', 0, 2.75, 4.61, 4.31, 0.73, 0.19, iron)
    art.sign(p, name, 0, 2.75, 4.72, 4.18, 0.69, i % 2 ? '#295255' : '#762e27', '#f7edac')
    p('glow', 0, 2.24, 5.33, 0.9, 0.08, 0.11, amber)
    p('pool', 0, 0.013, 6.12, 4.8, 5, 1, amber, 0, 0, -pi / 2)
    if (kind === '供热站') {
      for (let j = 0; j < 7; j++)
        p(
          'pole',
          3.88,
          1.15 + j * 2.27,
          -2.07,
          1.12 - j * 0.061,
          2.29,
          1.12 - j * 0.061,
          j % 2 ? red : cream,
        )
    } else if (kind === '卫生所') {
      for (const edge of [0.26, 1.22]) p('box', 4.34, 2.44, 4.77, edge, 1.48 - edge, 0.15, red)
    } else if (kind === '职工宿舍') {
      for (let n = 1; n < storeys; n++) {
        p('box', 0, n * 3.13 + 0.1, 5.02, 3.9, 0.18, 1.08, gray)
        p('box', 0, n * 3.13 + 0.97, 5.49, 3.9, 0.049, 0.064, iron)
        for (let j = -7; j <= 7; j++) p('box', j * 0.268, n * 3.13 + 0.57, 5.49, 0.029, 0.8, 0.032, iron)
      }
    }
  }
  for (let i = 0; i < 1700; i++) {
    const x = rand() * 462 - 231,
      z = rand() * 334 - 207
    if (reserved(x, z, 0.1) || plots.some((p) => Math.hypot(x - p.bx, z - p.bz) < 7.8)) continue
    const p = at(x, z),
      h = 3.56 + rand() * 9
    if (z < -122 && i % 2) {
      p('pole', 0, h * 0.37, 0, 0.27, h * 0.77, 0.27, 0xd4d0bf)
      for (let n = 0; n < 7; n++) p('pole', 0, h * 0.082 * n, 0, 0.28, 0.148, 0.28, iron)
      for (const d of [-1, 1]) {
        p('pole', d * 0.57, h * 0.65, 0, 0.115, h * 0.48, 0.115, gray, 0, -d * 0.41)
        p('leaf', d * 0.85, h * 0.81, 0, h * 0.28, h * 0.47, h * 0.32, 0xf3f3aa)
      }
    } else {
      p('pole', 0, h * 0.26, 0, 0.42, h * 0.53, 0.42, 0x453735)
      for (let j = 0; j < 3; j++) {
        const w = h * (0.56 - 0.11 * j)
        p('tip', 0, h * (0.4 + j * 0.19), 0, w, h * 0.61, w, leaf)
        p('treeTop', 0, h * (0.48 + j * 0.19), 0, w * 0.89, h * 0.55, w * 0.89, 0xe1effa)
      }
    }
  }
  for (let i = 0; i < 62; i++) {
    const a = (pi * i) / 61,
      x = 261 * Math.cos(a),
      z = 65 - 309 * Math.sin(a)
    const p = at(x, z)
    const h = 31 + rand() * 73
    p('rock', 0, -7, 0, 81, h, 73, 0x485058)
    p('bankRock', 0, h * 0.22, 0, 43, h * 0.48, 42, 0xabbed2)
  }
  for (const [idx, path] of roads.entries()) {
    for (let j = 2; j < path.length; j += idx ? 6 : 4) {
      const [x, z] = path[j],
        [a, b] = path[j - 1],
        yaw = Math.atan2(x - a, z - b)
      const d = j % 4 === 0 ? 11.7 : -11.7
      const u = x + d * Math.cos(yaw),
        v = z - d * Math.sin(yaw)
      if (reserved(u, v, 0)) continue
      const p = at(u, v, yaw)
      p('pole', 0, 3.65, 0, 0.14, 7.3, 0.14, iron)
      p('box', -d * 0.1, 7.3, 0, 2.55, 0.14, 0.18, gray)
      p('glow', -d * 0.2, 7.23, 0, 0.6, 0.18, 0.44, amber)
      for (const dir of [0, pi]) p('halo', -d * 0.2, 7.22, 0, 3.7, 3.7, 1, amber, dir)
      p('pool', -d * 0.43, 0.005, 0, 14, 14, 1, amber, 0, 0, -pi / 2)
    }
  }
  for (const t of tiles.values()) t.block.flush()
  return (put, x, z, t, yaw) => {
    terrain.color.copy(asphalt.color)
    terrain.specular.copy(asphalt.specular)
    for (const b of tiles.values())
      b.block.show((x - b.x) ** 2 + (z - b.z) ** 2 < (compact ? 107 : 141) ** 2)
    for (const e of entrances) {
      if (Math.hypot(x - e.x, z - e.z) > 26) continue
      const p = local(put, e.x, e.z, e.angle)
      const u = 0.918 + 0.11 * Math.sin(t * 3)
      p('pool', 0, 0.036, e.gate ? 2.2 : 4.42, 3.96 * u, 4 * u, 1, 0x71eff3, 0, 0, -pi / 2)
      for (const dir of [-1, 1])
        p(
          'glow',
          dir * 0.24,
          0.045,
          (e.gate ? 2.2 : 4.42) + 0.13 * Math.sin(t * 3),
          0.64,
          0.036,
          0.097,
          0x87e8ee,
          -dir * 0.63,
        )
    }
    // Operational headframe, beacon and suspended hook use the same local axes
    // as the static yards. Avoid sending distant moving parts to the renderer.
    for (const [i, s] of yards.entries()) {
      if (Math.hypot(s.x - x, s.z - z) > 91) continue
      const p = local(put, s.x, s.z, s.angle)
      if (i === 0) {
        const h = 10 + Math.sin(t * 0.42) * 7
        p('box', 0, h, 4, 3.44, 2.25, 2.8, 0x743e26)
        for (const k of [-1, 1]) p('pole', k * 1.3, 10 + h / 2, 4, 0.079, 20 - h, 0.079, iron)
      }
      if (i === 1 || i === 4) {
        const px = i === 1 ? -6.8 : 8,
          y = i === 1 ? 36.9 : 16.84
        const glow = 0.5 + 0.5 * Math.sin(t * 3)
        p('glow', px, y, -2, 0.44, 0.38, 0.44, red)
        p('halo', px, y, -2, 5 * glow, 5 * glow, 1, i === 1 ? 0xfa3526 : amber, yaw - s.angle)
      }
      if (i === 3) {
        const k = Math.sin(t * 0.26) * 8,
          h = 10 + 3 * Math.cos(t * 0.53)
        p('box', k, 16, 4.64, 2, 1, 1.1, iron)
        for (const d of [-1, 1]) p('pole', k + 0.61 * d, 8 + h / 2, 4.64, 0.069, 16 - h, 0.069, iron)
        p('box', k, h, 4.64, 1.84, 0.84, 0.86, orange)
        p('wheel', k, h - 0.65, 4.64, 0.98, 0.98, 0.98, iron)
      }
    }
  }
}
