import * as T from 'three'
import { barriers } from './barriers.js'
import { batch, local, randomSequence } from './geometry.js'

// Hand-painted adverts with sun-bleached pigments and missing paint. Leave
// actual holes in the stencil so the street's projected masonry shows through.
function handbill(key) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 160
  const c = canvas.getContext('2d')
  const rand = randomSequence(731)
  const [title, tint, slogan] = {
    movie: ['松北露天电影', '#a43226', '周 六 晚 七 点'],
    factory: ['一厂青年突击队', '#1d5967', '劳动最光荣'],
    sports: ['松花江冰上运动会', '#224980', '友谊第一'],
  }[key]
  c.fillStyle = '#f7db9e'
  c.fillRect(0, 0, 1024, 160)
  c.fillStyle = tint
  c.fillRect(6, 6, 1012, 148)
  c.fillStyle = '#f8e3ba'
  c.fillRect(11, 11, 1002, 138)
  c.fillStyle = tint
  c.translate(78, 80)
  if (key === 'movie') {
    c.beginPath()
    c.arc(0, 0, 55, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = '#f8e3ba'
    for (let i = 0; i < 5; i++) {
      c.rotate(Math.PI * 0.4)
      c.beginPath()
      c.arc(0, -31, 14, 0, Math.PI * 2)
      c.fill()
    }
    c.fillRect(-4, -4, 8, 8)
  } else if (key === 'factory') {
    for (let j = 0; j < 3; j++) {
      c.fillRect(-45 + j * 33, -56 + j * 12, 17, 84 - j * 12)
      c.beginPath()
      c.moveTo(-52 + j * 33, 24)
      c.lineTo(-19 + j * 33, 1)
      c.lineTo(-19 + j * 33, 25)
      c.fill()
    }
    c.fillRect(-52, 24, 99, 29)
  } else {
    for (let j = 0; j < 6; j++) {
      c.rotate(Math.PI / 3)
      c.fillRect(-4, 0, 8, 57)
      for (const dir of [-1, 1]) {
        c.save()
        c.translate(0, 29)
        c.rotate((dir * Math.PI) / 4)
        c.fillRect(-4, 0, 8, 25)
        c.restore()
      }
    }
  }
  c.resetTransform()
  c.fillStyle = tint
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = '900 105px "Noto Serif CJK SC", serif'
  c.fillText(title, 459, 88, 590)
  c.fillRect(793, 24, 6, 112)
  c.fillRect(810, 24, 191, 112)
  c.fillStyle = '#f7d995'
  c.font = '900 48px serif'
  c.fillText(slogan, 906, 85, 168)
  for (let i = 0; i < 5800; i++) {
    c.fillStyle = rand() > 0.5 ? '#3721152b' : '#fff8d332'
    c.fillRect(rand() * 1024, rand() * 160, rand() * 4, rand() * 3)
  }
  c.globalCompositeOperation = 'destination-out'
  for (let i = 0; i < 1650; i++) {
    const x = rand() * 1024,
      y = rand() * 160
    const r = Math.min(x, 1024 - x, y, 160 - y) < 12 ? 8 : 2.2
    c.fillStyle = 'rgba(0,0,0,' + rand() + ')'
    c.fillRect(x, y, r * rand() * 2, r * rand())
  }
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return ['pane', new T.MeshLambertMaterial({ map, transparent: true, opacity: 0.9, depthWrite: false })]
}
function masonry(p, b) {
  const h = b.height
  p('brick', 0, h * 0.48, 0, 5.68, h * 0.94, 0.296, 0xbb7454)
  p('box', 0, 0.09, 0, 5.76, 0.18, 0.34, 0x61636a)
  for (const side of [-1, 1]) {
    p('brick', side * 2.69, h * 0.5, 0, 0.37, h, 0.405, 0xa2604a)
    p('box', side * 2.69, h - 0.022, 0, 0.42, 0.116, 0.45, 0xdabba1)
    p('snowCap', side * 2.69, h + 0.065, 0, 0.42, 0.064, 0.47, 0xfffef6)
    p('paint-' + b.poster, 0, h * 0.55, side * 0.15, 4.67, 0.682, 1, 0xffffff, side > 0 ? 0 : Math.PI)
  }
  for (let i = -2; i <= 2; i++) {
    p('box', 0.99 * i, h - 0.065, 0, 0.978, 0.13, 0.376, 0xe4c29d)
    p('snowCap', 0.99 * i, h + 0.021, 0, 0.979, 0.048, 0.359, 0xf9feff)
  }
}
function rail(p, b) {
  const blue = b.id % 3 ? 0x17506c : 0x145454,
    h = b.height
  for (let i = -2; i <= 2; i++) {
    const x = i * 1.405
    p('pole', x, h / 2, 0, 0.092, h, 0.092, blue)
    p('pole', x, 0.065, 0, 0.177, 0.131, 0.177, 0x59545b)
    p('pole', x, h - 0.18, 0, 0.095, 0.085, 0.095, 0xf9de97)
    p('ball', x, h, 0, 0.136, 0.132, 0.136, 0xb24726)
    if (i === 2) continue
    for (let j = 1; j <= 5; j++) {
      p('pole', x + j * 0.234, h / 2, 0, 0.031, h - 0.29, 0.031, blue)
    }
    p('wheel', x + 0.702, h / 2, 0, 0.411, 0.411, 0.071, 0xf6d087)
    p('star', x + 0.702, h / 2, -0.054, 0.265, 0.265, 0.108, 0xcb482e)
  }
  for (const y of [0.154, h - 0.05]) p('pole', 0, y, 0, 0.098, 5.652, 0.098, blue, 0, Math.PI / 2)
  p('snowCap', 0, h + 0.016, 0, 5.55, 0.035, 0.087, 0xfafcff)
}
function wharf(p, b) {
  const h = b.height
  for (const x of [-2.78, 0, 2.78]) {
    p('box', x, h / 2, 0, 0.178, h, 0.16, 0x634635)
    p('box', x, h - 0.032, 0, 0.216, 0.072, 0.209, 0x3d413f)
  }
  for (const dir of [-1, 1]) {
    for (const y of [0.29, h - 0.128]) {
      p('box', 0, y, 0.106 * dir, 5.78, 0.177, 0.053, 0xb17945)
      for (const x of [-2.78, 0, 2.78]) {
        p('box', x, y, 0.134 * dir, 0.187, 0.127, 0.021, 0x413431)
        p('pole', x, y, 0.155 * dir, 0.052, 0.031, 0.052, 0xbeb4a7, 0, 0, Math.PI / 2)
      }
    }
    for (let i = -1; i <= 1; i++) {
      p('box', 1.367 * dir + i * 0.171, h - 0.131, 0.138 * dir, 0.11, 0.153, 0.014, 0xf9d66e, 0, 0.42)
    }
  }
  for (const x of [-1.36, 1.36]) p('snowCap', x, h - 0.024, 0, 2.52, 0.061, 0.27, 0xfffdf8)
}
export function buildBarriers(scene, { materials }) {
  const layer = batch(scene, materials)
  for (const b of barriers) {
    const p = local(layer.put, b.x, b.z, b.across ? 0 : Math.PI / 2)
    if (b.poster) materials['paint-' + b.poster] ??= handbill(b.poster)
    p('shade', 0, 0.026, 0, 7.47, 1.58, 1, 0x2d1a2b, 0, 0, -Math.PI / 2)
    if (b.kind === 'wall') masonry(p, b)
    else if (b.kind === 'rail') rail(p, b)
    else wharf(p, b)
  }
  layer.flush()
}
