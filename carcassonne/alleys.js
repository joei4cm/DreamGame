// The plots of a walled town radiate from a small market square. Ochre
// cart tracks stay on the inside of the wall; unlike public roads, they
// do not create extra connection points on the green part of a tile.
import { cottage, ink, straw, lime, earth, tile } from './painter.js'
const centres = [
  [0, -256],
  [256, 0],
  [0, 256],
  [-256, 0],
]
function plot(k, x, y, w, h, hue) {
  const { at, draw: p, shade, rand } = k
  at(
    x,
    y,
    w / 40,
    () => {
      shade(3, 6, 31, 21)
      p('M-20-12L19-13L21 14L-18 15Z', hue, ink, 2.3)
      p('M-19-12L-12 1L14 0L19-12Z', '#ef9048', null)
      p('M-19-12L-12 1L-18 13ZM19-12L14 0L20 14Z', '#7a311d', null)
      p('M-12 0L14-1M-14 5L15 4M-17 10L18 9', null, '#6c2f1da8', 1.4)
      p('M-11-1L13-2', null, '#ffc373', 1.5)
      if (rand() < 0.6) p('M-10-10L-5-11L-5-5H-10Z', straw, ink, 1)
    },
    0,
    h / 30,
  )
}
export function bush(k, x, y, size) {
  const { at, oval: e, rand, pick, shade } = k
  at(x, y, size, () => {
    shade(4, 8, 24, 15)
    e(0, 0, 14, 13, '#274825', ink, 1.2)
    for (let i = 0; i < 13; i++) {
      const a = i * 2.4,
        t = Math.sqrt(i) * 3.6
      const x = t * Math.cos(a),
        y = t * Math.sin(a)
      e(
        x,
        y,
        5 + rand() * 2,
        4 + rand() * 2,
        y + x * 0.32 < 0 ? pick('#86ad33', '#b2bf46', '#729e30') : pick('#2b5c27', '#57772b', '#416a28'),
        '#254821a3',
        1,
      )
    }
    for (let i = 0; i < 13; i++) e(rand() * 22 - 13, rand() * 15 - 11, rand() * 2 + 1, 1.3, '#e1da53ac')
  })
}
export function blocks(k, f, zone, hub, flat, portal) {
  const { c, draw: p, rand, at, shade, pick, oval: e } = k
  const [cx, cy] = hub,
    small = f.sides.length === 1
  const lots = [],
    lanes = []
  const plaza = small ? 24 : f.sides.length === 2 ? 45 : 70
  c.save()
  c.clip(zone)
  const ports = f.sides.map((i) => centres[i])
  if (portal) ports.push([-112, 0])
  for (const [x, y] of ports) {
    const lane = new Path2D()
    const u = (cx + x) * 0.5,
      v = (cy + y) * 0.5
    lane.moveTo(x, y)
    lane.bezierCurveTo((x + u) / 2, (y + v) / 2, u + 19 * Math.sin(x + cy), v + 13 * Math.cos(y + cx), cx, cy)
    lanes.push(lane)
    k.stroke(lane, '#8f50247d', 24)
    k.stroke(lane, '#d79347', 21)
    k.stroke(lane, '#f4c46b', 16)
    c.setLineDash([4, 5])
    k.stroke(lane, '#fff0acb5', 10)
    c.setLineDash([])
  }
  e(cx, cy, plaza * 1.4, plaza * 1.21, '#c68d44', '#87452395', 3)
  e(cx, cy, plaza * 1.22, plaza * 1.04, '#e7b868', lime, 2)
  if (!small)
    for (let i = 0; i < 56; i++) {
      const angle = (i * Math.PI) / 28
      e(
        cx + Math.cos(angle) * plaza * 1.28,
        cy + Math.sin(angle) * plaza * 1.12,
        3,
        2.3,
        rand() > 0.3 ? '#8e592d' : '#e7c080',
      )
    }
  const space = (x, y, size) => {
    const border = size * 18
    if (Math.max(Math.abs(x), Math.abs(y)) + border > 246) return false
    if (Math.hypot(x - cx, y - cy) < plaza * 1.32 + border * 0.86) return false
    if (!c.isPointInPath(zone, x + 256, y + 256)) return false
    c.lineWidth = border * 2 + 30
    if (c.isPointInStroke(zone, x + 256, y + 256)) return false
    c.lineWidth = border * 2 + 16
    if (lanes.some((l) => c.isPointInStroke(l, x + 256, y + 256))) return false
    return lots.every((q) => Math.hypot(x - q.x, y - q.y) > 16 * (q.size + size))
  }
  const district = pick(-0.16, 0.21, 0.32, -0.34)
  for (let j = 0; j < 168; j++) {
    const x = rand() * 480 - 240,
      y = rand() * 480 - 240
    if (!space(x, y, 0.98)) continue
    const a = district + 0.19 * rand() + (rand() > 0.5 ? 0.5 * Math.PI : 0)
    const cos = Math.cos(a),
      sin = Math.sin(a)
    const width = small ? 0.87 : 1
    const rows = rand() < 0.5 ? 2 : 1,
      count = small ? 3 : 4
    let row = 0
    for (let gy = 0; gy < rows; gy++) {
      for (let gx = 0; gx < count; gx++) {
        const u = x + ((gx - 1) * 36 * cos - gy * 29 * sin) * width,
          v = y + (gy * 29 * cos + (gx - 1) * 36 * sin) * width
        const size = width * (0.85 + rand() * 0.22)
        if (!space(u, v, size)) continue
        lots.push({ x: u, y: v, a, size, park: row > 0 && rand() < 0.14 })
        row++
      }
    }
    if (lots.length > 11 * f.sides.length + 6) break
  }
  // No rooftops on the cross-tile road. Their darker pavement blends
  // together only within an individual block.
  for (const { x, y, a } of lots)
    at(
      x,
      y,
      1,
      () => {
        e(0, 0, 35, 26, k.grad(0, 0, 34, '#713515b0', '#b46b397f', '#974d2100'))
      },
      a,
    )
  if (small) {
    if (flat) bush(k, cx - 12, cy - 8, 0.82)
    else e(cx, cy, 14, 14, '#b18a4a', ink, 1)
  }
  lots.sort((a, b) => k.depth(a.x, a.y) - k.depth(b.x, b.y))
  for (const { x, y, a, size, park } of lots) {
    if (park) {
      bush(k, x, y, size * 0.79)
      bush(k, x + 8, y + 9, size * 0.67)
      continue
    }
    const roof = pick(tile, '#a63013', '#ac4e29', '#d36220', '#de5a21', '#b13422')
    if (!flat) {
      at(x, y, size, () => plot(k, 0, 0, 39, 30, roof), a)
    } else {
      const angle = a > 1 ? a - Math.PI / 2 : a
      k.stand(
        x,
        y,
        size,
        () => {
          at(0, 14, 0.78, () => cottage(k, roof))
        },
        angle * 0.69,
      )
    }
  }
  c.restore()
}
export function gate(k) {
  const { at, draw: p, oval: e, shade } = k
  shade(-125, 0, 42, 77)
  p('M-153-41H-94V41H-153Z', '#db9a49', ink, 2.1)
  p('M-153-27H-107V27H-153Q-133 0-153-27Z', '#45221a')
  p('M-145-28H-120V28H-145Q-130 0-145-28Z', ink)
  for (let y = -20; y <= 20; y += 8) p('M-127 ' + y + 'h17', null, '#945728', 2)
  p('M-107-38H-93V38H-107Z', straw)
  for (const s of [-1, 1]) {
    at(-136, s * 37, 1, () => {
      e(0, 0, 22, 21, straw, ink, 2)
      e(0, 0, 18, 17, tile, ink, 2)
      p('M-16 1L0-8L16 1L0 16Z', '#93331b', null)
      p('M-15-5L0-8L-6-15Z', '#ffd478', null)
      e(-3, -4, 4, 4, lime, ink)
    })
  }
}
