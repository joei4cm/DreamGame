import { localized } from '../../languages/display.js'
// Paper, walnut ink and translucent colour washes shared by the small prints.
export const ink = '#352422',
  sepia = '#88412b',
  paper = '#fff2d2',
  gold = '#ffca44'
export const colors = ['#eeb338', '#639557', '#c75041', '#3596ae', '#85629e']
export const dyes = { red: '#d84f50', blue: '#4faec7', green: '#71ad49', gold: '#e5b132' }
export function random(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
}
export function canvas(w, h = w) {
  const a = document.createElement('canvas')
  a.width = w
  a.height = h
  return a
}
export function pen(a) {
  const c = a.getContext('2d')
  c.lineJoin = c.lineCap = 'round'
  const mark = (shape, fill, stroke, width) => {
    if (fill) {
      c.fillStyle = fill
      c.fill(shape)
    }
    if (stroke && width) {
      c.strokeStyle = stroke
      c.lineWidth = width
      c.stroke(shape)
    }
  }
  function line(path, fill, stroke = ink, width = 3) {
    mark(new Path2D(path), fill, stroke, width)
  }
  function oval(x, y, rx, ry, fill, stroke = ink, width = 3, angle = 0) {
    const shape = new Path2D()
    shape.ellipse(x, y, rx, ry, angle, 0, 2 * Math.PI)
    mark(shape, fill, stroke, width)
  }
  function box(x, y, w, h, r, fill, stroke = ink, width = 3) {
    const shape = new Path2D()
    shape.roundRect(x, y, w, h, r)
    mark(shape, fill, stroke, width)
  }
  function at(x, y, s, paint, angle = 0, sy = s) {
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    c.scale(s, sy)
    paint()
    c.restore()
  }
  function text(s, x, y, size, color = ink, max = 320) {
    if (!s) return
    c.textBaseline = 'middle'
    c.textAlign = 'center'
    c.font = 'bold ' + size + 'px Georgia,"Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif'
    c.fillStyle = color
    c.fillText(localized(s), x, y, max)
  }
  function wash(x, y, r, ...tones) {
    const grad = c.createRadialGradient(x, y, 0, x, y, r)
    tones.forEach((tone, i) => grad.addColorStop(i / (tones.length - 1), tone))
    return grad
  }
  function star(x, y, n, r, inner, fill, stroke = ink, width = 3, start = -Math.PI / 2) {
    let d = ''
    for (let i = 0; i < 2 * n; i++) {
      const a = start + (i * Math.PI) / n,
        b = i % 2 ? inner : r
      d += (i ? 'L' : 'M') + (x + Math.cos(a) * b) + ' ' + (y + Math.sin(a) * b)
    }
    line(d + 'Z', fill, stroke, width)
  }
  return { c, line, oval, box, at, text, wash, star }
}
let fibre
export function age(c) {
  if (!fibre) {
    fibre = canvas(360, 500)
    const b = fibre.getContext('2d'),
      rnd = random(732),
      src = canvas(360, 500),
      d = src.getContext('2d')
    for (const [r, power] of [
      [1, 0.75],
      [3, 0.41],
      [12, 0.31],
      [37, 0.32],
    ]) {
      const w = Math.ceil(360 / r),
        h = Math.ceil(500 / r),
        img = d.createImageData(w, h)
      for (let i = 0; i < img.data.length; i += 4) {
        const f = rnd() + rnd() + rnd() - 1.5
        img.data[i] = f < 0 ? 72 : 255
        img.data[i + 1] = f < 0 ? 39 : 252
        img.data[i + 2] = f < 0 ? 13 : 233
        img.data[i + 3] = Math.abs(f) * power * 49
      }
      d.putImageData(img, 0, 0)
      b.drawImage(src, 0, 0, w, h, 0, 0, 360, 500)
    }
    for (let i = 0; i < 3100; i++) {
      const x = rnd() * 360,
        y = rnd() * 500
      b.strokeStyle = rnd() < 0.4 ? '#1910111c' : '#fff6d932'
      b.lineWidth = rnd() * 0.9
      b.beginPath()
      b.moveTo(x, y)
      b.lineTo(x + 2 + rnd() * 9, y - 4 + rnd() * 7)
      b.stroke()
    }
  }
  c.save()
  c.globalCompositeOperation = 'source-atop'
  c.drawImage(fibre, 0, 0, c.canvas.width, c.canvas.height)
  c.restore()
}

// Hand-coloured print: a second broken contour, curved burin strokes and
// short crosscuts on the unlit edge. Transparent areas stay transparent.
export function woodcut(a, seed) {
  const c = a.getContext('2d', { willReadFrequently: true })
  const { width: w, height: h } = a
  const img = c.getImageData(0, 0, w, h)
  const src = img.data.slice(),
    dst = img.data
  const rand = random(21873 + seed * 981)
  const L = new Uint8Array(w * h)
  for (let i = 0, j = 0; i < L.length; i++, j += 4)
    L[i] = src[j + 3] < 96 ? 245 : (src[j] * 3 + src[j + 1] * 4 + src[j + 2]) >> 3
  const xf = Float32Array.from({ length: w }, (_, x) => Math.sin(x * 0.125) + Math.sin(x * 0.25) * 0.3)
  const yf = Float32Array.from({ length: h }, (_, y) => Math.sin(y * 0.159) + Math.sin(y * 0.439) * 0.5)
  const offset = seed % 18
  for (let y = 5; y < h - 5; y++) {
    for (let x = 5; x < w - 5; x++) {
      const i = y * w + x,
        j = i * 4
      if (!src[j + 3] && !src[j + 7] && !src[j - 1]) continue
      const jitter = rand() - 0.5
      const s = i + Math.round(0.68 * yf[y] + jitter * 0.6) + w * Math.round(0.59 * xf[x] + jitter)
      const luminance = L[s]
      const rim = Math.min(L[s - 2 * w], L[s + 2], L[s + 2 * w], L[s - 2])
      const shade = Math.min(L[s + 4 * w], L[s + 3 * w + 3], L[s + 3])
      const arc = xf[x] * 0.57 + yf[y] * 0.53 + jitter * 0.62
      const hatch = (y + x * 0.64 + arc + offset) % 4.7 < 1
      const cross = (x - y * 0.63 - arc + 400) % 5.6 < 1
      const edge = luminance - rim > 59
      const depth = luminance - shade > 49
      const alpha = src[s * 4 + 3]
      let v = 1 + jitter * 0.16
      if (hatch && (depth || luminance < 184)) v *= depth ? 0.47 : 0.74
      if (cross && (depth || luminance < 105)) v *= 0.68
      if (depth) v *= 0.91
      if (edge && jitter < 0.3) v *= 0.68
      if ((x + y + offset) % 6 === 0 && luminance < 70 && jitter < -0.05) v *= 1.9
      dst[j] = src[s * 4] * v
      dst[j + 1] = src[s * 4 + 1] * v
      dst[j + 2] = src[s * 4 + 2] * v
      dst[j + 3] = alpha
    }
  }
  c.putImageData(img, 0, 0)
}

// Shallow stains interrupt the straight rule at the edge of a folio.
export function vellum(k, n) {
  const { c, line, oval, wash, at } = k,
    rand = random(937 + n * 349)
  c.save()
  c.beginPath()
  c.roundRect(12, 12, 336, 476, 13)
  c.clip()
  for (let i = 0; i < 23; i++) {
    const x = rand() * 360,
      y = rand() * 500,
      r = rand() * 91 + 19
    oval(x, y, r, r, wash(x, y, r, rand() > 0.5 ? '#a35c181c' : '#efdfc027', '#ab793300'), null)
  }
  for (const side of [-1, 1]) {
    at(
      side < 0 ? 29 : 331,
      5,
      side < 0 ? 1 : -1,
      () => {
        for (let j = 0; j < 21; j++) {
          const y = rand() * 485
          line('M-26 ' + y + 'q12 -15 ' + (25 + rand() * 28) + ' -17', null, '#77452325', 0.7 + rand() * 1.5)
          oval(rand() * 53 - 20, y, rand() * 2 + 0.5, rand() * 1.8 + 0.6, '#75432161', null)
        }
      },
      0,
      1,
    )
  }
  c.restore()
}
