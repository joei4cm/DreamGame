import { blocks, gate } from './alleys.js'
// Pen lines and wash under the tabletop miniatures.
import { ink, earth, straw, lime, tile, cottage, turret, arms, tree, scale } from './painter.js'
const pi = Math.PI
const xy = ([x, y]) => [x * scale, y * scale]
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
function trace(points, loop = false) {
  const path = new Path2D()
  for (const [x, y] of points) path.lineTo(x, y)
  if (loop) path.closePath()
  return path
}
function follow(points, t, offset = 0) {
  const pos = Math.min(points.length - 1 - 0.00001, t * (points.length - 1))
  const i = Math.floor(pos),
    a = points[i],
    b = points[i + 1]
  const [x, y] = lerp(a, b, pos - i)
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0])
  return [x - Math.sin(angle) * offset, y + Math.cos(angle) * offset, angle]
}
// Edge-normal position with rounded joins. The last few pixels always
// settle on the centre axis, in either orientation.
function ribbon(k, points, width, color, variation = 0, frequencies = 3) {
  const p = trace(points)
  if (!variation) {
    k.stroke(p, color, width)
    return
  }
  const rim = []
  for (let i = 0; i <= 96; i++) {
    const t = i / 96,
      profile = Math.sin(pi * t) ** 2
    const w =
      width * 0.5 + profile * variation * (0.6 * Math.sin(2 * pi * frequencies * t) + 0.4 * (k.rand() - 0.5))
    rim.push(follow(points, t, w))
  }
  for (let i = 96; i >= 0; i--) {
    const t = i / 96
    rim.push(
      follow(
        points,
        t,
        -width * 0.5 +
          Math.sin(pi * t) ** 2 *
            variation *
            (0.65 * Math.sin(2 * pi * (frequencies + 0.5) * t) + 0.35 * (k.rand() - 0.5)),
      ),
    )
  }
  k.c.fillStyle = color
  k.c.fill(trace(rim, true))
}
function ripples(k, x, y, angle, r) {
  const { at, draw: p } = k
  at(
    x,
    y,
    r,
    () => {
      p('M-12 0Q-8-2-5 0T2 0Q5-3 10-1', null, '#e7ffffae', 2)
      p('M-8 3Q-4 5 2 3', null, '#165c8d7d', 1.4)
    },
    angle,
  )
}
function reeds(k, x, y, s) {
  const { draw: p, oval: e, rand, pick, at } = k
  at(x, y, s, () => {
    e(1, 1, 13, 4, '#203a2977')
    for (let i = 0; i < 12; i++) {
      const x = rand() * 24 - 12,
        h = rand() * 14 + 8
      p(
        'M' + x * 0.4 + ' 1q1 -8 ' + x + ' ' + -h,
        null,
        pick('#594f19', '#638328', '#263f1b', '#b2af25'),
        1.5,
      )
      if (i < 2) e(x, -h, 1.6, 4, '#823d16', ink, 0.8, x * 0.04)
    }
  })
}
function lake(k, id) {
  const { c, oval: e, at, pick, rand, grad } = k
  let bank = [],
    s = id === 'Lake' ? 1 : 0.8
  for (let i = 0; i < 96; i++) {
    const a = (2 * pi * i) / 96,
      r = s * (101 + Math.sin(a * 3) * 15 + Math.sin(a * 7) * 7 + rand() * 6)
    bank.push([r * Math.cos(a), r * Math.sin(a)])
  }
  for (const [w, color] of [
    [1.21, '#64622f85'],
    [1.151, '#586231'],
    [1.13, '#e5d274'],
    [1.05, '#745f31'],
    [1.02, '#124e62'],
    [1, grad(0, 0, 119, '#2571a9', '#338db6', '#5cbacf', '#95e2db')],
  ]) {
    at(0, 0, w, () => {
      c.fillStyle = color
      c.fill(trace(bank, true))
    })
  }
  for (let i = 0; i < 90; i++) {
    const a = rand() * 2 * pi,
      r = rand() ** 0.5 * s * 85
    ripples(k, r * Math.cos(a), r * Math.sin(a), rand() * 0.32 - 0.16, 0.3 + rand())
  }
  for (let i = 0; i < 27; i++) {
    const [x, y] = bank[Math.floor((i * 96) / 27)]
    if (Math.abs(x) < 55 && y * (id === 'Lake' ? -1 : 1) > 0) continue
    if (i % 3 === 1) reeds(k, x * 1.1, y * 1.1, 1 + rand())
    else {
      const w = rand() * 9 + 4
      e(x * 1.055, y * 1.07, w, w * 0.65, pick('#a1a486', '#969568', '#858375'), ink, 1.1)
      e(x * 1.055 - w * 0.25, y * 1.07 - w * 0.17, w * 0.5, w * 0.23, '#fff5c291')
    }
  }
}
export function river(k, pts, id) {
  const { oval: e, at, rand, pick, draw: p } = k
  const single = id === 'Spring' || id === 'Lake'
  // Paint the spring down to the middle of its open channel.
  if (single) lake(k, id)
  for (const [width, color, v] of [
    [107, '#34572340', 9],
    [96, '#475129', 6],
    [92, '#d0b75e', 6],
    [85, '#f1d78b', 4],
    [81, '#3a463b', 3],
    [77, '#296c8e', 3],
    [72, '#71c7ca', 3],
    [64, '#429bbf', 5],
    [50, '#2d7eae', 6],
    [32, '#226b9e74', 7],
  ]) {
    ribbon(k, pts, width, color, v)
  }
  if (single) {
    // Feather the stream mouth into the pool without a hard end cap.
    const [x, y] = pts.at(-1)
    e(x, y, 78, 78, k.grad(x, y, 77, '#2477a8', '#267badf7', '#328fb700'))
  }
  for (let i = 0; i < (single ? 45 : 137); i++) {
    const [x, y, a] = follow(pts, rand(), (rand() - 0.5) * 65)
    ripples(k, x, y, a + 0.12 * rand(), 0.3 + rand() * 0.87)
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < (single ? 62 : 116); i++) {
      const t = 0.03 + rand() * (single ? 0.46 : 0.94)
      const [x, y, a] = follow(pts, t, s * (38 + rand() * 12))
      if (id === 'RiverBridge' && Math.abs(y) < 45) continue
      const w = rand() * 3 + 0.4
      e(x, y, w * 1.6, w, pick('#a08947', '#e3ce84', '#83683a', '#e7e8c6'), ink, 0.5, a)
      if (i % 17 === 0) reeds(k, x, y, 0.7 + rand() * 0.6)
      if (i % 4 === 0) at(x, y, 1, () => p('M-8 0Q1-2 8 0', null, '#faf9deca', 1), a)
    }
  }
}
export function road(k, pts) {
  const { oval: e, at, rand, pick, draw: p } = k
  for (const [width, col, v] of [
    [58, '#53421f3d', 6],
    [51, '#59512884', 4],
    [44, '#564426', 2],
    [40, '#cfae70', 2],
    [34, '#fae9bd', 2],
    [24, '#fff5d9', 3],
  ])
    ribbon(k, pts, width, col, v, 5)
  for (let i = 0; i < 105; i++) {
    const t = rand(),
      s = i % 2 ? 1 : -1,
      w = rand() * 1.9 + 0.5
    const [x, y, a] = follow(pts, t, s * (i % 4 < 2 ? rand() * 17 : rand() * 6 + 17))
    e(x, y, w * 1.35, w, pick('#93643888', '#8e612469', '#fff8d8cf'), null, 0, a)
    if (i % 6 === 0) at(x, y, 1, () => p('M-9 0Q0-1 5 0', null, '#a17f4976', 1), a)
  }
}
function frontage(k, path) {
  const { draw: p, at, pick, rand, stroke } = k
  // Continuous wall and shadow. Crenels follow the arc in evenly spaced blocks.
  const pts = []
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i],
      b = path[i + 1],
      n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3)
    for (let j = 0; j < n; j++) pts.push(lerp(a, b, j / n))
  }
  pts.push(path.at(-1))
  const inset = (w) => trace(pts.map((q, i) => follow(pts, i / (pts.length - 1), w)))
  const base = trace(pts)
  stroke(base, '#48281472', 40)
  stroke(base, '#492c18', 34)
  stroke(base, '#ac6229', 30)
  stroke(inset(8), '#e8a34a', 9)
  stroke(inset(3), '#593219', 4)
  stroke(inset(-4), '#f3c76c', 12)
  stroke(inset(-10), '#fff8b1', 4)
  stroke(inset(-1), '#d39843', 2)
  for (let i = 2; i < pts.length - 2; i += 5) {
    const [x, y, a] = follow(pts, i / (pts.length - 1))
    at(
      x,
      y,
      1,
      () => {
        p('M-8 4V13L0 14M5 1V6H0', null, '#633216', 1.3)
        if (rand() < 0.22) p('M1 7V12L4 11V7Z', ink, ink, 1)
        p('M-7-16L3-16L5-11L3-6L-7-7Z', pick('#ffe39a', '#ffdf8b', '#f1c162'), ink, 1.25)
        p('M-5-14L2-14', null, lime, 1.5)
      },
      a,
    )
  }
  // Slant the towers very slightly, as in an illuminated bird's-eye drawing.
  for (const t of [0.205, 0.793]) {
    const [x, y] = follow(pts, t)
    k.stand(x, y, 0.83, () => at(0, 18, 1, () => turret(k, rand() < 0.35 ? '#495c6e' : tile)), -0.09)
  }
}
function cityPaper(k, poly) {
  const { c, rand, pick, oval: e, draw: p, at } = k
  c.save()
  c.clip(poly)
  c.fillStyle = '#e9b75f'
  c.fillRect(-256, -256, 512, 512)
  for (let i = 0; i < 120; i++) {
    const x = rand() * 512 - 256,
      y = rand() * 512 - 256,
      r = rand() * 50 + 10
    e(x, y, r, r, k.grad(x, y, r, pick('#fff2ae99', '#b86530b0', '#e49644c9'), '#d1812c00'))
  }
  for (let i = 0; i < 330; i++) {
    const x = rand() * 512 - 256,
      y = rand() * 512 - 256
    e(x, y, rand() * 6 + 2, rand() * 3 + 1, pick('#68230d3a', '#fff5b786', '#ffdf9336'))
    if (i % 3 === 1) at(x, y, 0.72, () => p('M-3 0L1-3L7-2L12 3L-1 4Z', null, '#72442666', 1))
  }
  c.restore()
}
export function town(k, towns, flat, anchor, id) {
  const { at, shade, stroke } = k
  for (const { poly, walls, f } of towns) {
    const zone = trace(poly.map(xy), true)
    cityPaper(k, zone)
    const [cx, cy] = xy(anchor(f)),
      portal = id === 'S' || id === 'T'
    blocks(k, f, zone, [cx, cy], flat, portal)
    if (flat && f.sides.length > 1) {
      const s = f.sides.length === 4 ? 1.28 : 1
      k.stand(cx, cy, s, () => {
        shade(0, 10, 77, 50)
        for (const x of [-28, 27]) at(x, 20, 0.9, () => turret(k))
        cottage(k)
        at(0, 23, 1.13, () => turret(k, '#38495b'))
      })
    }
    for (const w of walls) {
      const points = w.map(xy)
      stroke(trace(points.map(([x, y]) => [x + 4, y + 8])), '#38200e62', 45)
      if (flat) frontage(k, points)
      else {
        stroke(trace(points), '#5132139e', 37)
        stroke(trace(points), '#a76826', 30)
      }
    }
    if (flat && portal) gate(k)
    if (f.shield) {
      const dx = f.sides.length === 2 && Math.abs(f.sides[0] - f.sides[1]) === 1 ? 46 : 0
      const dy = f.sides.length === 4 ? 83 : 48
      if (flat) k.stand(cx, cy, 1, () => at(dx, dy, 1.17, () => arms(k)))
    }
  }
}
export function bridge(k) {
  const { draw: p, at, oval: e, pick } = k
  p('M-69-31H69V41H-69Z', '#32180580')
  for (let i = -5; i <= 5; i++)
    at(i * 12, 0, 1, () => {
      p('M-6-34L6-35L5 33L-5 34Z', pick('#ce8944', '#ae662f', '#e59847'))
      p('M-3-22V10M3 23V6', null, '#f6c475', 1.4)
    })
  for (const s of [-34, 34]) {
    at(0, s, 1, () => p('M-69-4H67V4H-69Z', straw))
    for (const x of [-61, 0, 61]) e(x, s, 5, 6, earth, ink)
  }
}
export function cloister(k) {
  const { shade, at, draw: p, oval: e } = k
  shade(5, 27, 135, 59)
  p('M-85 18Q-37 14-21 39L13 66L113 46L88-72L-65-55Z', '#dbbd6b', ink)
  p('M-73-51L-61 14L6 51L92 39L83-54Z', '#9c773a', ink)
  p('M-57 0V-52L44-55L82-34L79 16L-17 29Z', '#ffe19a', ink, 3)
  p('M-53-57L-8-96L48-84L77-49L-15-43Z', '#9f351e', ink)
  p('M-8-46L78-53L96-17L2-7Z', tile, ink, 3)
  p('M-54-64L-67-14L-23 18L7-12L-4-46Z', '#e9a553', ink)
  p('M-23 22L-8-20L-14-41L0-14L-2 23Z', '#93572a', ink)
  for (let j = 0; j < 4; j++)
    p('M-4 ' + (-40 + 7 * j) + 'L' + (77 + 3 * j) + ' ' + (-48 + 7 * j), null, '#ff9561', 1.7)
  for (const x of [11, 28, 48, 65])
    at(x, 9 - x * 0.1, 1, () => {
      p('M-4 0L-5-10Q-2-17 3-12L4 0Z', ink)
    })
  at(-41, 10, 1.42, () => turret(k))
  p('M-42-112V-141M-53-130H-32', null, ink, 5)
  p('M-42-112V-140M-52-130H-33', null, straw, 2)
  p('M-60 8L-58-16L-22-36L23-2L20 29L-28 42Z', '#e1ae61', ink, 2.5)
  p('M-22 42V9Q-7-10 2 9L3 35Z', '#4c3021', ink, 2)
  p('M-67-12L-22-45L27-2L19 2L-21-31L-60-5Z', tile, ink, 2.5)
  e(-19, -13, 7, 7, '#395677', ink)
  p('M-19-20V-5M-26-13H-12', null, lime, 1.6)
  for (const x of [-70, 87]) at(x, 41, 0.69, () => tree(k, 'cypress'))
}
