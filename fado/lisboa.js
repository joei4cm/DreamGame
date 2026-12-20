import * as T from 'three'
import { box, oval, bar, ivory, wood, brass, black, pi } from './models.js'
export function tile(w = 29, h = 13) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const c = canvas.getContext('2d')
  c.fillStyle = '#ede4cf'
  c.fillRect(0, 0, 256, 256)
  c.save()
  c.strokeStyle = '#144075'
  c.lineWidth = 5
  c.strokeRect(4, 4, 248, 248)
  c.translate(128, 128)
  function petal(y, w, h, color) {
    c.fillStyle = color
    c.beginPath()
    c.ellipse(0, y, w, h, 0, 0, pi * 2)
    c.fill()
  }
  for (let i = 0; i < 8; i++) {
    c.rotate(pi / 4)
    petal(-59, 17, 46, '#184582')
    petal(-54, 7, 25, '#b5d6df')
    if (i % 2 === 0) {
      petal(-162, 38, 42, '#164580')
      petal(-151, 19, 27, '#6096b9')
    }
  }
  petal(0, 23, 23, '#ce8933')
  petal(0, 14, 14, '#0b3879')
  c.restore()
  const map = new T.CanvasTexture(canvas)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.set(w, h)
  map.colorSpace = T.SRGBColorSpace
  return new T.MeshStandardMaterial({ map })
}
let mosaic, rua
export function wavePaving() {
  if (rua) return rua
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 640
  const ink = c.getContext('2d')
  ink.fillStyle = '#806e5d'
  ink.fillRect(0, 0, 1024, 640)
  // Calçada portuguesa, pale limestone with dark undulating courses.
  for (let row = -5; row < 60; row++)
    for (let col = -2; col < 104; col++) {
      const x = col * 10 + (row % 2) * 4,
        offset = (x) => 32 * Math.sin((x * pi) / 134)
      const y = row * 12,
        flaw = Math.sin(row * 67 + col * 7) * 1.43
      ink.beginPath()
      ink.moveTo(x, y + offset(x))
      ink.lineTo(x + 9, y + offset(x + 9) + flaw)
      ink.lineTo(x + 9, y + 11 + offset(x + 9))
      ink.lineTo(x, y + 11 + offset(x) + flaw)
      ink.closePath()
      ink.fillStyle =
        (row + 15) % 10 < 3 ? (flaw > 0 ? '#232236' : '#353444') : flaw > 0 ? '#f4e1b7' : '#dfcba8'
      ink.fill()
    }
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  rua = new T.MeshStandardMaterial({ map, roughness: 0.85 })
  return rua
}
export function balcony(p, x, y, z, w, flowers = false) {
  box(p, ivory, x, y, z, w, 0.054, 0.29)
  for (const off of [0.07, 0.314]) box(p, black, x, y + off, z + 0.13, w, 0.033, 0.028)
  const n = Math.floor(w / 0.13)
  for (let j = 0; j <= n; j++)
    box(p, black, x - w / 2 + (j * w) / n, y + 0.19, z + 0.13, 0.021, 0.27, 0.026)
  if (flowers)
    for (const d of [-1, 1]) {
      const u = x + d * w * 0.32
      box(p, 0xa34429, u, y + 0.094, z + 0.15, 0.232, 0.105, 0.131)
      oval(p, 0x1e5131, u, y + 0.186, z + 0.156, 0.163, 0.088, 0.094)
      for (let j = -1; j <= 1; j++)
        oval(p, j ? 0xcc1939 : 0xffb454, u + j * 0.069, y + 0.242, z + 0.223, 0.044, 0.048, 0.036)
    }
}
export function telhado(p, width, height, depth, index) {
  const clay = [0xbb502c, 0xd06642, 0xa63e24, 0xc45828][index % 4]
  for (const side of [-1, 1]) {
    const pitch = 0.404
    const roof = box(p, clay, 0, height + 0.18, depth * side * 0.488, width, 0.11, depth * 1.12)
    roof.rotation.x = side * pitch
    for (let j = 0; j < width / 0.15; j++) {
      const rib = box(
        p,
        j % 3 ? 0xe37e4e : 0xc5633a,
        -width / 2 + 0.054 + j * 0.15,
        height + 0.249,
        depth * side * 0.488,
        0.058,
        0.052,
        depth * 1.13,
      )
      rib.rotation.x = side * pitch
    }
    for (let j = 1; j < 5; j++) {
      const edge = box(
        p,
        0x98432c,
        0,
        height + 0.246 - j * depth * 0.083,
        side * depth * j * 0.194,
        width,
        0.018,
        0.022,
      )
      edge.rotation.x = side * pitch
    }
  }
  box(p, 0xe07846, 0, height + 0.25 + depth * 0.21, 0, width + 0.04, 0.098, 0.108)
}
export function loja(p, i, glow) {
  mosaic ??= tile(11, 10)
  const h = [2.03, 1.94, 2.155, 2.04, 2.16, 1.955, 2.16, 1.99][i]
  const wall = [0xe0a948, 0xf0c787, 0xb77557, 0x81ad99, 0xf9e1bf, 0x8babb9, 0xe4b19b, 0xf4d075][i]
  const trim = [0x075449, 0x7f2630, 0x215049, 0x113e55][i % 4]
  box(p, [1, 3, 7].includes(i) ? mosaic : wall, 0, h / 2, 0, 2.52, h, 1.68)
  box(p, ivory, 0, h - 0.055, 0.876, 2.58, 0.12, 0.157)
  box(p, ivory, 0, 0.081, 0.899, 2.51, 0.16, 0.139)
  for (const s of [-1, 1]) {
    const x = s * 0.781
    box(p, ivory, s * 1.195, h / 2, 0.859, 0.11, h, 0.082)
    box(p, ivory, x, 0.62, 0.859, 0.591, 0.905, 0.143)
    box(p, trim, x, 0.627, 0.941, 0.465, 0.812, 0.046)
    box(p, glow, x, 0.637, 0.965, 0.384, 0.733, 0.038)
    box(p, wood, x, 0.639, 0.999, 0.03, 0.769, 0.029)
    box(p, wood, x, 0.774, 0.999, 0.393, 0.041, 0.029)
    for (const side of [-1, 1]) box(p, trim, x + 0.29 * side, 0.664, 0.997, 0.112, 0.791, 0.047)
    if (i % 2 === 0) balcony(p, x, 0.207, 1.055, 0.665, true)
  }
  box(p, ivory, 0, 0.54, 0.881, 0.72, 1.09, 0.098)
  oval(p, ivory, 0, 1.071, 0.881, 0.358, 0.307, 0.05)
  oval(p, glow, 0, 1.023, 0.93, 0.284, 0.25, 0.042)
  box(p, trim, 0, 0.492, 0.951, 0.574, 0.993, 0.053)
  for (let j = -1; j <= 1; j++) box(p, glow, j * 0.145, 0.737, 0.981, 0.109, 0.36, 0.037)
  for (const side of [-1, 1]) box(p, wood, side * 0.121, 0.311, 0.986, 0.185, 0.334, 0.026)
  oval(p, brass, 0.203, 0.495, 1.016, 0.036, 0.041, 0.034)
  if (i % 2 === 1 || i === 4) {
    for (let j = -5; j <= 5; j++) {
      const awning = box(p, j % 2 === 0 ? ivory : trim, j * 0.213, 1.155, 1.037, 0.215, 0.065, 0.48)
      awning.rotation.x = 0.29
      oval(p, j % 2 === 0 ? ivory : trim, j * 0.213, 1.066, 1.26, 0.105, 0.085, 0.046)
    }
  }
  telhado(p, 2.64, h + 0.013, 0.937, i)
  box(p, ivory, i % 3 ? 0.78 : -0.82, h + 0.39, -0.353, 0.204, 0.764, 0.256)
  box(p, chimneyCap(i), i % 3 ? 0.78 : -0.82, h + 0.792, -0.353, 0.29, 0.084, 0.313)
}
function chimneyCap(i) {
  return i % 2 ? 0xc06348 : 0xb74e31
}
export function setting(p, x, y, z, i) {
  // A glazed plate, grilled sardine, lemon, cutlery and a small stemmed glass.
  bar(p, ivory, x, y, z, 0.193, 0.045)
  bar(p, 0x2d518d, x, y + 0.028, z, 0.168, 0.016)
  bar(p, ivory, x, y + 0.04, z, 0.144, 0.011)
  oval(p, 0xaf8055, x, y + 0.065, z, 0.127, 0.029, 0.047)
  oval(p, 0xfac84b, x + 0.05, y + 0.069, z + 0.071, 0.045, 0.015, 0.036)
  box(p, 0xb9c9cf, x - 0.21, y + 0.012, z, 0.023, 0.02, 0.295)
  const u = x + (i % 2 ? 0.23 : -0.12)
  bar(p, ivory, u, y + 0.097, z - 0.197, 0.018, 0.146)
  oval(p, 0x8d1730, u, y + 0.205, z - 0.197, 0.072, 0.08, 0.072)
  bar(p, brass, u, y + 0.25, z - 0.197, 0.073, 0.015)
}
