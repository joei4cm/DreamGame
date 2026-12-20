import { localized } from '../languages/display.js'
import { colors, anchor, seatHeight, line } from './landscape.js'
import { shape } from './rules.js'
const ink = '#152b32',
  gold = '#ffdc83'
const glyph = { C: '城', M: '院', R: '路', F: '田' }
const cap = (x, a, b) => Math.min(Math.max(x, a), b)
const tau = Math.PI * 2

function circle(c, x, y, r, fill, stroke, width = 1) {
  c.beginPath()
  c.arc(x, y, r, 0, tau)
  if (fill) {
    c.fillStyle = fill
    c.fill()
  }
  if (stroke) {
    c.lineWidth = width
    c.strokeStyle = stroke
    c.stroke()
  }
}
function label(c, text, x, y, size, color) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = 'bold ' + size + 'px sans-serif'
  c.fillStyle = color
  c.fillText(localized(text), x, y + 0.6)
}
function stroke(c, path, color, width) {
  c.beginPath()
  for (const [x, y] of path) c.lineTo(x, y)
  c.lineWidth = width
  c.strokeStyle = color
  c.stroke()
}

export function border(c, project, m, color, fill, dash = false, h = 0) {
  const d = 0.482
  const pts = [
    [-d, -d],
    [-d, d],
    [d, d],
    [d, -d],
  ].map(([x, z]) => project(m.x + x, m.z + z, h))
  if (dash) c.setLineDash([5, 5])
  c.beginPath()
  for (const xy of pts) c.lineTo(...xy)
  c.closePath()
  c.lineWidth = dash ? 1.3 : 2.8
  c.fillStyle = fill
  c.fill()
  c.strokeStyle = color
  c.stroke()
  if (dash) c.setLineDash([])
  for (let i = 0; i < 4; i++) {
    const [x, y] = pts[i]
    const end = (offset) => pts[(i + offset) % 4].map((v, j) => [x, y][j] + (v - [x, y][j]) * 0.137)
    stroke(c, [end(1), [x, y], end(3)], dash ? '#f6d793bf' : '#fff9cd', dash ? 1.7 : 3.5)
  }
}
export function spaces(c, project, scale, moves, hover, ghost) {
  for (const m of moves) {
    if (ghost && m.x === ghost.x && m.z === ghost.z) continue
    const [x, y] = project(m.x, m.z)
    if (x < -scale || x > innerWidth + scale || y < -scale || y > innerHeight + scale) continue
    const over = m === hover
    border(c, project, m, over ? '#fff8ad' : '#ffdc8e99', over ? '#f9dc9448' : '#f9dc9417', !over)
    const radius = cap(scale * 0.12, 5, 16)
    if (scale > 48)
      circle(c, x, y, radius, over ? '#ffdb79' : '#0d2d3094', over ? '#fff5c4' : '#ffe2a780')
    const d = radius * 0.55,
      color = over ? ink : gold
    stroke(
      c,
      [
        [x - d, y],
        [x + d, y],
      ],
      color,
      1.8,
    )
    stroke(
      c,
      [
        [x, y - d],
        [x, y + d],
      ],
      color,
      1.8,
    )
  }
}

// Keep tap targets separated, even on an eight-way crossroads. A short
// leader ends at the exact underlying feature, not at a neighbouring tile.
export function followers(c, project, scale, tile, index, choices, hover, bounds, lift) {
  const fs = shape(tile.id, tile.r).features
  const [mx, my] = project(tile.x, tile.z, lift)
  const radius = cap(scale * 0.091, 11, 16.5)
  const tokens = choices.map((i) => {
    const f = fs[i]
    const [a, b] = anchor(tile.id, tile.r, f)
    const [u, v] = project(tile.x + a, tile.z + b, lift)
    const [x, y] = project(tile.x + a, tile.z + b, lift + Math.min(0.22, seatHeight(tile.id, f)))
    return {
      u,
      v,
      i,
      f,
      x: x + (x - mx) * 0.19,
      y: i === index ? v + radius * 1.72 : y + (y - my) * 0.12,
    }
  })
  for (let pass = 0; pass < 7; pass++) {
    for (let i = 0; i < tokens.length; i++) {
      const a = tokens[i]
      for (const b of tokens.slice(i + 1)) {
        const dx = b.x - a.x || 0.1,
          dy = b.y - a.y || 0.1
        const d = Math.hypot(dx, dy)
        const k = Math.max(0, (radius * 2.33 - d) / (2 * d))
        a.x -= dx * k
        a.y -= dy * k
        b.x += dx * k
        b.y += dy * k
      }
      // Do not pin labels from a deliberately panned-offscreen tile to the HUD.
      const inView = mx >= bounds.left && mx <= bounds.right && my >= bounds.top && my <= bounds.bottom
      if (inView) {
        a.x = cap(a.x, bounds.left + radius, bounds.right - radius)
        a.y = cap(a.y, bounds.top + radius, bounds.bottom - radius)
      }
    }
  }
  for (const a of tokens) {
    stroke(
      c,
      [
        [a.x, a.y],
        [a.u, a.v],
      ],
      ink,
      3.7,
    )
    stroke(
      c,
      [
        [a.x, a.y],
        [a.u, a.v],
      ],
      gold,
      1.8,
    )
    circle(c, a.u, a.v, 2.5, gold, ink)
  }
  for (const { x, y, i, f } of tokens) {
    const active = i === index
    const r = radius + (hover?.i === i ? 1.5 : 0)
    circle(c, x, y + 2, r + 2, '#101d2280')
    circle(
      c,
      x,
      y,
      r,
      active ? colors[tile.player] : ink,
      active ? '#fff8c0' : hover?.i === i ? gold : '#ffefca',
      2,
    )
    if (active) circle(c, x, y, r + 3, null, gold, 1.5)
    label(c, glyph[f.type], x, y, Math.floor(radius * 0.97), active && tile.player === 3 ? ink : '#fff')
  }
  return tokens
}

export function marker(c, project, scale, tile, pawn, world, dy = 0, menu = false) {
  const f = shape(tile.id, tile.r).features[pawn.index]
  const [dx, dz] = anchor(tile.id, tile.r, f)
  const [x, y] = project(
    tile.x + dx,
    tile.z + dz,
    world ? seatHeight(tile.id, f) + (f.type === 'F' ? 0.107 : 0.347) + dy : 0,
  )
  const r = world ? cap(scale * 0.045, 4.2, 7.2) : cap(scale * 0.099, 5, 15)
  if (menu) return
  circle(c, x, y, r + 1.5, ink)
  circle(c, x, y, r, colors[pawn.player], '#fff9de', 1.45)
  if (!world && r >= 10) label(c, glyph[f.type], x, y, 12, '#fff')
}

export function landing(c, project, scale, tile, phase, color) {
  if (phase < 0 || phase >= 1) return
  const [x, y] = project(tile.x, tile.z)
  c.save()
  c.globalAlpha = 1 - phase
  for (let i = 0; i < 24; i++) {
    const a = i * 2.4
    const dist = scale * (0.38 + phase * (0.31 + 0.16 * Math.cos(i * 4.1)))
    const u = x + Math.cos(a) * dist,
      v = y + Math.sin(a) * dist * 0.76 - phase * (1 - phase) * scale * 0.44
    circle(c, u, v, 1 + 1.8 * (1 - phase), i % 4 ? gold : color)
  }
  c.restore()
}

export function awards(c, project, scale, events, phase) {
  if (phase < 0 || phase >= 1) return
  c.save()
  c.globalAlpha = Math.min(1, phase * 7, (1 - phase) * 4)
  let shift = 0
  for (const evt of events.slice(0, 6)) {
    if (!evt.tiles?.length) continue
    let mx = 0,
      my = 0
    for (const t of evt.tiles) {
      border(c, project, t, '#ffc641', '#ffd95234')
      const [x, y] = project(t.x, t.z, 0.12)
      mx += x
      my += y
      for (let i = 0; i < 10; i++) {
        const r = scale * (phase * 0.76 + 0.05)
        c.fillStyle = i % 2 ? '#ffe178' : '#fffccc'
        c.fillRect(
          x + r * Math.cos(i * 2.4),
          y + r * Math.sin(i * 2.4) - phase * (1 - phase) * 144,
          3,
          5,
        )
      }
    }
    const x = mx / evt.tiles.length,
      y = my / evt.tiles.length - 28 - 50 * phase + shift
    const w = 62 + (evt.players?.length || 0) * 10
    c.beginPath()
    c.roundRect(x - w / 2, y - 14, w, 28, 13)
    c.fillStyle = '#112125ef'
    c.fill()
    c.strokeStyle = gold
    c.lineWidth = 1.4
    c.stroke()
    for (const [j, p] of (evt.players || []).entries())
      circle(c, x - w / 2 + 11 + j * 10, y, 4.3, colors[p], '#fff8dc')
    label(c, glyph[evt.type] + ' +' + evt.points, x + w / 2 - 28, y, 13, gold)
    shift += 30
  }
  c.restore()
}

// Shimmer belongs to the river, not the desktop. Project water particles
// onto the same quadratic reaches as the miniature bridges.
export function riverLights(c, project, scale, data, time) {
  if (scale < 58) return
  c.save()
  c.lineCap = 'round'
  for (const t of data) {
    if (t.id.length === 1) continue
    const f = shape(t.id, t.r).features[0]
    if (f.type !== 'W') continue
    const path = line(f, t.id, t.r)
    for (let j = 0; j < 6; j++) {
      const p = (j / 6 + ((time * 0.00011) % 1)) % 1
      const k = p * (path.length - 1),
        i = Math.floor(k)
      const [u, v] = path[i],
        [x, z] = path[i + 1]
      const dx = x - u,
        dz = z - v,
        l = Math.hypot(dx, dz)
      const wave = 0.03 * Math.cos(j * 3.2 + t.z)
      const a = u + dx * (k - i) + (dz / l) * wave,
        b = v + dz * (k - i) - (dx / l) * wave
      if (t.id === 'RiverBridge' && Math.abs(b) + Math.abs(a) < 0.125) continue
      c.globalAlpha = 0.75 * Math.sin(p * Math.PI)
      stroke(
        c,
        [project(t.x + a, t.z + b, 0.01), project(t.x + a + 0.041, t.z + b, 0.01)],
        '#ccffff',
        cap(scale * 0.009, 1, 2.5),
      )
    }
  }
  c.restore()
}
