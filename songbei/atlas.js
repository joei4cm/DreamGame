import { noirCar } from './noir.js'
import { barriers } from './barriers.js'
import { landmarks, roadInk, yards } from './outskirts.js'
import { localized } from '../languages/display.js'
// Local street atlas. Coordinates agree with the collision grid, including the
// northern edge of the river. The plate is static; routes and all markers are live.
import { pins, buildings } from './addresses.js'
import { gates } from './living.js'
import { season, frozen } from './seasons.js'
import { daylight, business } from './clock.js'
import { active, scene, points, chasing, stopRange, range, onSite } from './police.js'
import { available, tracks, venueFor, ending, page } from './night.js'
import { witness } from './encounters.js'
import { identity } from './life.js'
import { isStore, offer } from './heist.js'

const tau = Math.PI * 2,
  gold = '#ffca60',
  mint = '#50eed2',
  paper = '#f1f2df',
  ink = '#0b1c2b'
const clamp = (x, a, b) => Math.min(b, Math.max(a, x))
const stores = buildings.filter(isStore)
const hits = []
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const clock = () => (reduce.matches ? 0 : performance.now() / 1000)
let magnification = 1,
  cx = 0,
  cz = -14,
  squelch = 0,
  pan,
  tracking = false
const touches = new Map()

function box(c, x, y, w, h, r, color, edge, width = 1) {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  paint(c, color, edge, width)
}
function circle(c, x, y, r, color, edge, width = 1) {
  c.beginPath()
  c.arc(x, y, r, 0, tau)
  paint(c, color, edge, width)
}
function paint(c, color, edge, width) {
  if (color) {
    c.fillStyle = color
    c.fill()
  }
  if (edge) {
    c.strokeStyle = edge
    c.lineWidth = width
    c.stroke()
  }
}
function line(c, x, y, u, v, color, w = 1) {
  c.beginPath()
  c.moveTo(x, y)
  c.lineTo(u, v)
  paint(c, null, color, w)
}
function text(c, s, x, y, px, color, align = 'center', weight = 600) {
  c.fillStyle = color
  c.textAlign = align
  c.textBaseline = 'middle'
  c.font = weight + ' ' + px + 'px "Noto Sans CJK SC",sans-serif'
  c.fillText(localized(s), x, y)
}
function north(c, x, y, n) {
  c.save()
  c.translate(x, y)
  c.scale(n, n)
  c.beginPath()
  c.moveTo(0, -9)
  c.lineTo(6, 7)
  c.lineTo(0, 4)
  c.lineTo(-6, 7)
  c.closePath()
  paint(c, paper, ink, 1)
  c.beginPath()
  c.moveTo(0, -8)
  c.lineTo(5, 6)
  c.lineTo(0, 3)
  c.fillStyle = '#ea6e4f'
  c.fill()
  c.restore()
}
function fit() {
  magnification = 1
  cx = 0
  cz = -14
  tracking = false
}
export function atlas() {
  const w = innerWidth,
    h = innerHeight,
    small = h < 500
  const k = Math.min((w - 22) / 385, (h - (small ? 100 : 157)) / 351) * magnification
  const sx = Math.min(((w - 24) / 408) * magnification, k * 1.12)
  const mid = h / 2 + (small ? 18 : w < 365 ? 20 : 12)
  return { X: (x) => w / 2 + (x - cx) * sx, Y: (z) => mid + (z - cz) * k, k, sx, mid }
}
function setZoom(f, x = innerWidth / 2, y = innerHeight / 2) {
  const { sx, k, mid } = atlas()
  const old = magnification
  magnification = clamp(f, 1, 7)
  if (magnification === 1) return fit()
  const a = 1 - old / magnification
  cx = clamp(cx + ((x - innerWidth / 2) * a) / sx, -208, 208)
  cz = clamp(cz + ((y - mid) * a) / k, -196, 155)
}
function gesture() {
  const [a, b] = touches.values()
  if (!a || !b) return a
  return { x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5, d: Math.hypot(a.x - b.x, a.y - b.y) }
}
export function bindAtlas(canvas, enabled, redraw) {
  canvas.addEventListener(
    'wheel',
    (e) => {
      if (!enabled()) return
      e.preventDefault()
      tracking = false
      setZoom(magnification * Math.exp(-0.0016 * e.deltaY), e.clientX, e.clientY)
      redraw()
    },
    { passive: false },
  )
  canvas.addEventListener('pointerdown', (e) => {
    if (!enabled()) return
    canvas.setPointerCapture(e.pointerId)
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY })
    pan = gesture()
    squelch = 0
  })
  canvas.addEventListener('pointermove', (e) => {
    if (!touches.has(e.pointerId) || !enabled()) return
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const to = gesture()
    if (!squelch && !to.d && Math.hypot(to.x - pan.x, to.y - pan.y) < 6) return
    if (to.d && pan.d) setZoom((magnification * to.d) / pan.d, to.x, to.y)
    const { k, sx } = atlas()
    if (magnification > 1) {
      cx = clamp(cx + (pan.x - to.x) / sx, -208, 208)
      cz = clamp(cz + (pan.y - to.y) / k, -196, 155)
    }
    tracking = false
    pan = to
    squelch = performance.now() + 500
    redraw()
  })
  canvas.addEventListener('lostpointercapture', (e) => {
    touches.delete(e.pointerId)
    pan = gesture()
    if (squelch) squelch = performance.now() + 500
  })
  window.addEventListener('resize', fit)
}

// A common north-up plate for the big map and the rotating cockpit display.
// Generate only when the season or daylight palette changes.
let plate, plateKey
function base(g) {
  const day = daylight(g) > 0.45,
    s = season(g),
    ice = frozen(g),
    key = [day, s, ice].join()
  if (key === plateKey) return plate
  plateKey = key
  const density = 5
  plate ??= document.createElement('canvas')
  plate.width = 512 * density
  plate.height = 444 * density
  const c = plate.getContext('2d')
  c.scale(density, density)
  c.translate(256, 232)
  let seed = 1583
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  const patch = ['#6c8790', '#416859', '#356650', '#866453'][s]
  const tree = ['#8ba8ab', '#638e61', '#42845f', '#bd8143'][s]
  const road = day ? '#667b88' : '#3b5367',
    pavement = day ? '#bdc3af' : '#647b85'
  const pool = c.createLinearGradient(0, -80, 0, 200)
  pool.addColorStop(0, '#1b3243')
  pool.addColorStop(0.55, '#182d3b')
  pool.addColorStop(1, '#0a1928')
  c.fillStyle = pool
  c.fillRect(-256, -232, 512, 444)
  // Cross-hatched industrial plots and wooded slopes frame the old street grid.
  for (let i = 0; i < 4600; i++) {
    const x = rand() * 505 - 252,
      z = rand() * 362 - 232
    if (Math.abs(x) < 80 && z > -80) continue
    if (z < -105 || Math.abs(x) > 181) {
      circle(c, x, z, 1 + rand() * 3, rand() < 0.5 ? '#304e54' : '#233e49')
      if (i % 5 === 0) {
        c.beginPath()
        c.moveTo(x - 1, z + 1.2)
        c.lineTo(x, z - 1.8)
        c.lineTo(x + 1, z + 1.2)
        paint(c, tree)
      }
    } else if (i % 4 === 0) box(c, x, z, 3 + rand() * 7, 3 + rand() * 6, 0.34, '#485d65', '#243445', 0.46)
  }
  for (let j = 0; j < 9; j++) {
    c.beginPath()
    for (let x = -240; x <= 240; x += 1) {
      const z = -211 + j * 4 + Math.sin(x * 0.07 + j * 0.26) * 5 + Math.cos(x * 0.03) * 9
      c.lineTo(x, z)
    }
    paint(c, null, '#7cd0ab4a', 0.35)
  }
  roadInk(c, road, '#486565', 1.8)
  for (const y of yards) {
    c.save()
    c.translate(y.x, y.z)
    c.rotate(-y.angle)
    box(c, -11, -7, 22, 14, 1.2, '#735945', '#ebc788', 0.63)
    box(c, -9, -5, 18, 4, 0.33, '#c0a673')
    c.restore()
  }
  box(c, -80, -80, 160, 208, 0, '#182a38')
  c.save()
  c.clip()
  for (const x of [-80, -40, 0, 40, 80]) box(c, x - 8.5, -80, 17, 210, 0, pavement)
  for (const z of [-80, -40, 0, 40, 80, 120]) box(c, -80, z - 8.5, 160, 17, 0, pavement)
  for (const x of [-80, -40, 0, 40, 80]) box(c, x - 7.2, -80, 14.4, 210, 0, road)
  for (const z of [-80, -40, 0, 40, 80, 120]) box(c, -80, z - 7.2, 160, 14.4, 0, road)
  for (let x = -60; x < 80; x += 40)
    for (let z = -60; z < 120; z += 40) {
      box(c, x - 12.7, z - 12.7, 25.4, 25.4, 2.1, pavement, '#e2efdf50', 0.34)
      box(c, x - 10.6, z - 10.6, 21.2, 21.2, 1.1, patch, '#10232d', 0.45)
      for (const sign of [-1, 1]) {
        c.setLineDash([1.25, 1.2])
        line(c, x - 11, z + sign * 20, x + 11, z + sign * 20, '#e8db9280', 0.33)
        line(c, x + sign * 20, z - 11, x + sign * 20, z + 11, '#e8db9280', 0.33)
        c.setLineDash([])
        for (let j = -6; j <= 6; j += 1.15) {
          line(c, x + 10 * sign, z + 20 + j, x + 12 * sign, z + 20 + j, '#ebf6f53c', 0.51)
          line(c, x + 20 + j, z + 10 * sign, x + 20 + j, z + 12 * sign, '#ebf6f53c', 0.51)
        }
        for (let j = -2; j <= 2; j++) {
          const r = 0.72 + 0.62 * rand()
          circle(c, x + 9.4 * sign, z + j * 4.3, r + 0.35, '#102736')
          circle(c, x + 9.4 * sign - 0.14, z + j * 4.3 - 0.2, r, tree)
        }
        if (!day)
          for (let j = -1; j <= 1; j += 2) {
            const u = x + j * 11,
              v = z + sign * 11
            const glow = c.createRadialGradient(u, v, 0, u, v, 4.8)
            glow.addColorStop(0, '#ffc46569')
            glow.addColorStop(1, '#ffc46500')
            circle(c, u, v, 4.8, glow)
            circle(c, u, v, 0.41, '#ffd991')
          }
      }
    }
  for (const b of barriers) {
    box(
      c,
      b.x - b.halfX,
      b.z - b.halfZ,
      b.halfX * 2,
      b.halfZ * 2,
      0.1,
      b.kind === 'wall' ? '#da8559' : '#92b5bd',
      '#291f20',
      0.12,
    )
  }
  for (const b of buildings) {
    if (b.outer) {
      if (b.gate) continue
      c.save()
      c.translate(b.bx, b.bz)
      c.rotate(-b.angle)
      box(c, -5.5, -4.5, 11, 9, 0.46, '#856755', '#181b23', 0.47)
      box(c, -5.3, -4.4, 10.6, 4, 0.31, '#b99371')
      box(c, -1.1, 3.83, 2.2, 1.13, 0.2, '#efd590')
      c.restore()
      continue
    }
    const w = b.big ? 15.6 : 7.63,
      h = b.id === 5 || b.id === 7 ? 15.6 : 7.55
    const x = b.x - w / 2,
      z = b.z - (b.face * h) / 2 - h / 2
    const tone =
      b.kind === '民居'
        ? '#77959a'
        : b.kind === '诊室'
          ? '#a96968'
          : b.kind === '车间'
            ? '#7884a2'
            : isStore(b)
              ? '#ba875d'
              : b.id >= 0
                ? '#ab9377'
                : '#64788b'
    box(c, x - 0.3, z + 0.3, w + 0.6, h + 0.55, 0.45, '#0e2131d9')
    box(c, x, z, w, h, 0.4, tone, '#d8e1d1b0', 0.22)
    box(c, x + 0.48, z + 0.48, w - 0.96, h - 0.96, 0.15, day ? '#efefee4c' : '#102a424f')
    if (b.id === 7 || b.id === 5) {
      for (let j = 0; j < 4; j++)
        box(c, x + 1 + j * 3.6, z + 1, 2.2, h - 2, 0.3, '#23374992', '#dcebd765', 0.2)
    } else {
      if (b.kind === '民居' || b.kind === '学校') {
        for (const side of [0, 1]) {
          c.beginPath()
          c.moveTo(x + 0.1, z + 0.1 + side * (h - 0.2))
          c.lineTo(x + w - 0.1, z + 0.1 + side * (h - 0.2))
          c.lineTo(x + w - 1.45, z + h * 0.5)
          c.lineTo(x + 1.45, z + h * 0.5)
          paint(c, side ? '#13243859' : '#e3e3dc45')
        }
        line(c, x + 1.4, z + h * 0.5, x + w - 1.4, z + h * 0.5, '#cedeccd8', 0.29)
      } else if (b.kind === '车间') {
        for (let i = 0; i < 4; i++) {
          line(c, x + 0.65 + i * 1.52, z + 1, x + 0.65 + i * 1.52, z + h - 1, '#bfc6d480', 0.62)
        }
      } else if (b.id === 0 || b.id === 4 || b.kind === '影厅') {
        box(c, x + 0.7, z + 0.7, w - 1.4, h - 1.4, 0.2, '#f2f2d833', '#e4d3a899', 0.27)
        for (let i = 0; i < 4; i++)
          line(c, x + 1.15 + i * 1.65, z + h - 0.6, x + 1.15 + i * 1.65, z + h + 0.85, '#d9c7a9', 0.8)
      } else if (isStore(b)) {
        for (let i = 0; i < 8; i++)
          line(
            c,
            x + 0.4 + ((w - 0.8) * i) / 7,
            b.z,
            x + 0.4 + ((w - 0.8) * i) / 7,
            b.z + 1.29 * b.face,
            i % 2 ? '#d1b594' : '#a15e46',
            w / 8,
          )
      }
      box(c, x + 0.9, z + 0.8, b.big ? 3.3 : 1.7, 1.55, 0.18, '#2c4454', '#f2eed494', 0.15)
      for (let j = 0; j < 3; j++) box(c, x + w - 1.4 - j * 1.1, z + h - 1.5, 0.65, 0.67, 0.1, '#d9dec597')
    }
  }
  c.restore()
  const water = c.createLinearGradient(0, 127, 0, 198)
  water.addColorStop(0, ice ? '#326b86' : '#0c636f')
  water.addColorStop(0.4, ice ? '#164966' : '#0e4157')
  water.addColorStop(1, '#081a2b')
  box(c, -256, 127, 512, 89, 0, water)
  for (let j = 0; j < 700; j++) {
    const x = rand() * 512 - 256,
      z = 127 + rand() * 60
    line(c, x, z, x + rand() * 5, z + 0.1, '#ceeffb33', 0.21)
    if (ice && j % 6 === 0) line(c, x, z, x + 2.1, z + 2.8, '#bcd7f52c', 0.14)
  }
  line(c, -256, 127, 256, 127, '#aecfc9', 0.55)
  if (ice) {
    c.beginPath()
    c.ellipse(-14, 140, 20, 10, 0, 0, tau)
    paint(c, '#a5d5ed1f', '#d8f6fbb0', 0.5)
  }
  for (let j = 0; j < 3; j++)
    box(c, 49 + j * 6, 127, 2.4, 6 + (j % 2) * 3, 0.25, '#bd9365', '#573f39', 0.36)
  // Rails skirt the cargo yard and cross the river on the trestle.
  c.beginPath()
  c.moveTo(208, -204)
  c.bezierCurveTo(155, -100, 218, -4, 201, 92)
  c.quadraticCurveTo(194, 165, 141, 165)
  c.lineTo(-254, 165)
  paint(c, null, '#0a1422', 4.3)
  paint(c, null, '#8395a4', 2.7)
  c.setLineDash([0.72, 0.92])
  paint(c, null, '#22374a', 2.63)
  c.setLineDash([])
  return plate
}

function route(c, g, path, t) {
  if (!path.length) return
  c.save()
  c.lineJoin = 'round'
  c.lineCap = 'round'
  c.beginPath()
  c.moveTo(g.x, g.z)
  for (const p of path) c.lineTo(p.x, p.z)
  paint(c, null, '#532b0e', 2.65)
  paint(c, null, gold, 1.7)
  c.setLineDash([0.96, 3])
  c.lineDashOffset = -7 * t
  paint(c, null, '#fffde8', 0.76)
  c.restore()
}
function traffic(c, g, unit) {
  const subject = noirCar(g)
  for (const b of [...g.traffic, ...(g.parked || []), ...(subject ? [subject] : [])]) {
    c.save()
    c.translate(b.x, b.z)
    c.rotate(-b.angle)
    box(
      c,
      -1.14,
      -2.38,
      2.28,
      4.76,
      0.51,
      b === subject ? '#f9a63b' : b.own != null ? '#61bed7' : b.stolen ? '#e2ac66' : '#d7ded8',
      ink,
      0.35,
    )
    box(c, -0.94, -1.42, 1.88, 2.82, 0.22, '#243747')
    box(c, -0.97, -0.96, 1.94, 1.72, 0.09, '#8698a2')
    for (const side of [-1, 1]) {
      line(
        c,
        0.98 * side,
        -2.2,
        0.29 * side,
        -2.2,
        b.braking ? '#ff3e20' : '#97352e',
        b.braking ? 0.65 : 0.26,
      )
      line(c, 0.98 * side, 2.15, 0.29 * side, 2.15, '#fff5b1', 0.43)
    }
    c.restore()
  }
  for (const n of g.people) {
    if (n.hidden) continue
    circle(
      c,
      n.x,
      n.z,
      Math.max(0.52, 1.8 / unit),
      n.hurtUntil > g.minutes ? '#ff8063' : '#88d1b4',
      ink,
      0.68 / unit,
    )
  }
}
function chaseUnits(g) {
  return g.patrol ? [g.patrol, ...(g.patrol.backup ?? [])].filter((p) => p.arrival <= g.time) : []
}
function pulse(c, x, y, t, color, r = 9) {
  const a = t % 1
  c.save()
  c.globalAlpha = 1 - a * 0.7
  circle(c, x, y, r * (1 + 0.75 * a), color + '22', color, 1.2)
  c.restore()
}
function siren(c, x, y, t, foot = false) {
  pulse(c, x, y, t, t % 1 < 0.5 ? '#ff6759' : '#399eff')
  box(c, x - 7, y - 5, 14, 10, 3, paper, ink, 1.5)
  box(c, x - 5, y - 3, 5, 6, 1, t % 1 < 0.5 ? '#fd3325' : '#ff9285')
  box(c, x, y - 3, 5, 6, 1, t % 1 < 0.5 ? '#76ccff' : '#136bfb')
  if (foot) line(c, x - 2, y + 6, x + 2, y + 6, paper, 2)
}
function player(c, x, y, angle, drive) {
  c.save()
  c.translate(x, y)
  c.rotate(Math.PI - angle)
  const beam = c.createRadialGradient(0, 0, 0, 0, 0, drive ? 32 : 20)
  beam.addColorStop(0, '#bdeaffc4')
  beam.addColorStop(1, '#cce6ff00')
  c.beginPath()
  c.moveTo(0, 0)
  c.arc(0, 0, 33, -2.13, -1.01)
  c.closePath()
  paint(c, beam)
  c.beginPath()
  c.moveTo(0, -11)
  c.lineTo(8, 8)
  c.lineTo(0, 5)
  c.lineTo(-8, 8)
  c.closePath()
  c.lineJoin = 'round'
  paint(c, '#ffffff', ink, 4.5)
  paint(c, drive ? '#51c0ff' : '#13bc9a', '#ffffff', 1.9)
  c.restore()
}
function spot(x, y, w, h, act) {
  hits.push({ x, y, w: w / 2, h: h / 2, act })
}
function car(c, x, y, g, t) {
  pulse(c, x, y, t, '#4abfff', 7)
  box(c, x - 7, y - 7, 14, 14, 4, '#2889d4', paper, 1)
  text(c, 'P', x, y, 11, '#fff', 'center', 800)
  spot(x, y, 18, 18, ({ navigate }) => navigate({ ...g.car, frontX: g.car.x, name: '停车处' }))
}

// Draw our own legend glyphs. The same pictograms are used for the points on
// the city sheet and the smaller navigation keys.
const glyphs = {
  shop: 'M-6 -2L-4 -6H4L6 -2Z M-5 -2V5H5V-2 M-2 5V1H1V5 M-2 -6L-3 -2M2 -6L3 -2',
  house: 'M-6 0L0 -5L6 0M-4 -1V5H4V-1M-1 5V1H1V5',
  hospital: 'M-2 -6H2V-2H6V2H2V6H-2V2H-6V-2H-2Z',
  repair: 'M1 -5L-2 -2L-1 1L-6 5L-4 6L1 2C6 3 6 0 6 -3L3 -1L1 -3L3 -6Z',
  culture: 'M-6 -3L0 -6L6 -3Z M-4 -1V4 M0 -1V4 M4 -1V4 M-6 5H6',
  station: 'M-5 -4Q-5 -6 -3 -6H3Q5 -6 5 -4V3H-5Z M-3 3L-5 6M3 3L5 6M-5 -1H5 M-3 1H-2 M2 1H3',
  film: 'M-6 -4H6V4H-6Z M-3 -4V4M3 -4V4M-6 -1H-3M3 -1H6M-6 1H-3M3 1H6',
  police: 'M0 -6L5 -4V0Q5 3 0 6Q-5 3 -5 0V-4Z M-2 -1L0 1L3 -2',
  water: 'M0 -6V6 M-2 -4H2 M-6 1Q-5 5 0 5Q5 5 6 1M-6 1L-3 2M6 1L3 2',
  food: 'M-6 0H6Q5 5 0 5Q-5 5 -6 0 M-3 -2L-2 -5M0 -2L1 -5M3 -2L4 -5',
  factory: 'M-6 5V-1L-2 -4V-1L2 -4V-1H3V-6H5V5Z M-3 2H-2 M0 2H1',
  car: 'M-5 4H5V-1L3 -5H-3L-5 -1Z M-5 -1H5 M-4 1H-2 M4 1H2 M-4 4V6 M4 4V6',
  night: 'M-5 -4Q0 -6 5 -4V2Q0 4 -5 2Z M0 3V6 M-3 -6H3 M-2 -4V2M2 -4V2',
  locate: 'M-6 0A6 6 0 0 1 6 0A6 6 0 0 1 -6 0 M-8 0H-4M8 0H4M0 -8V-4M0 8V4',
}
for (const k in glyphs) glyphs[k] = new Path2D(glyphs[k])
const icons = [
  'culture',
  'film',
  'shop',
  'repair',
  'police',
  'station',
  'hospital',
  'factory',
  'food',
  'culture',
  'shop',
  'house',
  'station',
  'water',
  'house',
  'culture',
  'shop',
  'car',
  'house',
  'water',
  'shop',
  'water',
]
const short = [
  '文化宫',
  '录像厅',
  '小卖部',
  '修车铺',
  '派出所',
  '车站',
  '医院',
  '铸造厂',
  '饺子馆',
  '电话亭',
  '报亭',
  '家属院',
  '公交站',
  '澡堂',
  '松林',
  '小学',
  '早市',
  '车行',
  '江景',
  '冰场',
  '小铺',
  '码头',
]
const tint = {
  hospital: '#fa9089',
  police: '#85bdff',
  water: '#5bcaef',
  house: '#a4e5bd',
  shop: mint,
  repair: '#f4a476',
  food: '#e8af75',
}
function glyph(c, key, x, y, color, size = 1) {
  c.save()
  c.translate(x, y)
  c.scale(size, size)
  c.lineWidth = 1.52
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = color
  c.stroke(glyphs[key])
  c.restore()
}

function streets(c, selected) {
  const { X, Y, k, sx } = atlas(),
    w = innerWidth,
    h = innerHeight
  const tiny = k < 1.9 || sx < 2.5,
    full = sx > 3.6
  const px = tiny ? 10 : full ? 13 : 11,
    margin = tiny ? 4 : 7
  const rows = new Map()
  c.font = '600 ' + px + 'px "Noto Sans CJK SC",sans-serif'
  for (const [i, p] of pins.entries()) {
    const chosen = p === selected || buildings[selected?.key]?.id === i
    if (k < 1.45 && !chosen && ![0, 4, 7, 14, 16, 21].includes(i)) continue
    const name = full ? p.name : short[i]
    const row = Math.round(p.z / 10)
    const x = X(p.x),
      y = Y(p.z)
    if (x < -16 || x > w + 16 || y < 25 || y > h + 5) continue
    if (!rows.has(row)) rows.set(row, [])
    const on = p === selected || buildings[selected?.key]?.id === i
    const a = x,
      b = y + (p.z === 89 || p.z < 0 ? -1 : 1) * Math.min(21, Math.max(9, k * 5.5))
    rows.get(row).push({
      i,
      x,
      y,
      a,
      b,
      name,
      on,
      w: c.measureText(localized(name)).width + margin * 2 + (tiny ? 0 : 16),
    })
  }
  const labels = []
  for (const row of rows.values()) {
    row.sort((a, b) => a.x - b.x)
    // Work outwards from the midpoint to keep the cross-street clear.
    let left = w / 2 - 2,
      right = w / 2 + 2
    for (const m of [...row].sort((a, b) => Math.abs(a.x - w / 2) - Math.abs(b.x - w / 2))) {
      if (m.x < w / 2) {
        m.a = Math.min(m.x, left - m.w / 2)
        left = m.a - m.w / 2 - 2
      } else {
        m.a = Math.max(m.x, right + m.w / 2)
        right = m.a + m.w / 2 + 2
      }
    }
    right = w - 3
    for (const m of [...row].reverse()) {
      m.a = Math.min(m.a, right - m.w / 2)
      right = m.a - m.w / 2 - 2
    }
    left = 3
    for (const m of row) {
      m.a = Math.max(m.a, left + m.w / 2)
      left = m.a + m.w / 2 + 2
    }
    labels.push(...row)
  }
  for (const m of labels) {
    line(c, m.x, m.y, m.a, m.b, m.on ? gold : '#b0d8edba', 1.4)
    circle(c, m.x, m.y, m.on ? 4 : 2.8, m.on ? gold : paper, ink, 1)
    spot(m.x, m.y, 13, 13, ({ guide }) => guide(m.i))
  }
  for (const { a, b, i, name, w, on } of labels) {
    const t = icons[i],
      h = px + 8
    box(c, a - w / 2, b - h / 2, w, h, 4, on ? gold : '#0d1c2bf1', on ? '#ffefbd' : '#a9c1c65e', 1)
    if (!tiny) glyph(c, t, a - w / 2 + margin + 5, b, on ? ink : (tint[t] ?? '#dfca9f'), 0.9)
    text(c, name, a + (tiny ? 0 : 8), b, px, on ? ink : paper)
    spot(a, b, w, h + 3, ({ guide }) => guide(i))
  }
}
function landmark(g, { goal, destination }) {
  return g.block.race
    ? gates[g.block.race.next]
    : chasing(g)
      ? g.duty.fugitive
      : g.heat
        ? null
        : goal?.dispatch || goal?.field || (!goal && onSite(g))
          ? scene(g)
          : goal?.life != null
            ? pins[goal.life]
            : (goal ?? destination)
}
function doors(c, g, selected, parcel) {
  const { X, Y, k, sx } = atlas()
  for (const b of buildings) {
    if (b.gate) continue
    const p = b.approach,
      x = X(p.x),
      y = Y(p.z),
      isOpen = business(g, b).open
    const on = selected?.key === b.key || b === parcel
    const shop = isStore(b) && offer(g, b).available
    if (b.id < 0) {
      const size = on ? 6 : shop ? clamp(k * 1.7, 3, 6) : 2.3
      circle(
        c,
        x,
        y,
        size,
        on ? gold : shop ? mint : !isOpen ? '#746d6e' : g.visited.includes(b.key) ? '#b4dec2' : '#d6c7a6',
        ink,
        0.96,
      )
      if (shop && size > 4) glyph(c, 'shop', x, y, ink, 0.56)
      const u = X(b.outer ? b.bx : b.x),
        v = Y(b.outer ? b.bz : b.z - b.face * 4)
      spot(u, v, sx * 8, k * 7, ({ navigate }) => navigate(p))
      spot(x, y, 14, 14, ({ navigate }) => navigate(p))
      if (k > 5) {
        const name = b.outer ? b.name : b.name.slice(2)
        box(c, u - 6 * name.length - 3, v - 8, name.length * 12 + 6, 16, 2, '#061726cc')
        text(c, name, u, v, 11, shop ? mint : paper)
      }
    }
  }
}
function storyLights(c, g, focus) {
  const { X, Y } = atlas()
  if (!available(g)) return
  for (const t of tracks) {
    const p = pins[venueFor(g, t.id)]
    if (!p || (ending(g, t.id) != null && t.id !== focus)) continue
    const x = X(p.x) - 8,
      y = Y(p.z) + (p.z > 0 ? -2 : 2)
    circle(c, x, y, 7, page(g, t.id) ? '#b04711' : '#a52925', '#fec97d')
    glyph(c, 'night', x, y, '#ffe59c', 0.84)
    spot(x, y, 15, 15, ({ visit }) => visit(t.id))
  }
}

function underlay(c, g, t) {
  const { X, Y, sx, k } = atlas()
  const w = innerWidth,
    h = innerHeight
  c.fillStyle = '#102030'
  c.fillRect(0, 0, w, h)
  c.drawImage(base(g), X(-256), Y(-232), 512 * sx, 444 * k)
  // Fade the plate into a survey grid outside the playable edges.
  for (const side of [-1, 1]) {
    const fade = c.createLinearGradient(X(204 * side), 0, X(254 * side), 0)
    fade.addColorStop(0, '#10203000')
    fade.addColorStop(1, '#102030')
    c.fillStyle = fade
    c.fillRect(X(204 * side), 0, w * side, h)
  }
  for (const z of [-1, 1]) {
    const y = Y(z < 0 ? -192 : 170)
    const fade = c.createLinearGradient(0, y, 0, y + z * k * 40)
    fade.addColorStop(0, '#10203000')
    fade.addColorStop(1, '#102030')
    c.fillStyle = fade
    c.fillRect(0, y, w, h * z)
  }
  for (let x = X(0) % 48; x < w; x += 48) line(c, x, 0, x, h, '#bce6ef0a')
  for (let y = Y(0) % 48; y < h; y += 48) line(c, 0, y, w, y, '#bce6ef0a')
  // A crossing train and the seasonal rink echo the 3D waterfront.
  const a = ((t * 7 + 232) % 545) - 224
  for (let i = 0; i < 5; i++) {
    const x = X(a - i * 9)
    box(c, x, Y(165) - 1.25 * k, 8 * sx, k * 2.5, 1, '#345e58', ink)
    line(c, x + 1, Y(165), x + 7 * sx, Y(165), '#ead39c')
  }
  if (frozen(g)) {
    for (const [i, p] of gates.entries()) {
      const next = g.block.race?.next === i
      if (!next && i === 6) continue
      circle(c, X(p.x), Y(p.z), next ? 6 : 2.6, next ? gold : '#e3715a', ink)
    }
  }
  text(c, '松   花   江', X(40), Y(147), clamp(5 * k, 11, 22), '#cef3ffd0')
  if (k > 2.2) text(c, 'S O N G H U A', X(40), Y(147) + clamp(4 * k, 12, 21), 10, '#88b8d3')
  if (k > 3.6) {
    for (const [x, z, name] of [
      [-20, 40, '建 设 街'],
      [20, 80, '红 旗 街'],
      [-59, -40, '工 农 街'],
      [59, 120, '滨 江 路'],
    ]) {
      text(c, name, X(x), Y(z), 11, '#d9f3ff9f', 'center', 400)
    }
  }
}
function controls(c, g, { role, goal }) {
  if (role < 0) return
  const w = innerWidth,
    h = innerHeight,
    d = atlas().X(-203),
    roomy = d > 227 && h > 554 && magnification === 1,
    small = h < 500
  const drawButton = (x, y, w, h, action) => {
    box(c, x - w / 2, y - h / 2, w, h, 6, '#0b1b2df5', '#82b2bc8a')
    spot(x, y, w, h, action)
  }
  const near = stores
    .filter((b) => offer(g, b).available)
    .sort((a, b) => range(g, a.approach) - range(g, b.approach))
  if (roomy) {
    const x = Math.min(d - 219, Math.max(32, d * 0.44 - 80))
    const y = Math.max(200, h * 0.46 - 95)
    text(c, '松 北 市', x, y, 26, paper, 'left', 800)
    text(c, 'S O N G B E I    /    1 9 9 6', x + 1, y + 28, 11, '#aac3cb', 'left')
    line(c, x, y + 48, x + 178, y + 48, '#70849a')
    if (!g.heat && !chasing(g)) {
      text(c, '附近商铺', x, y + 72, 14, mint, 'left')
      if (!near.length) text(c, '暂无营业商铺', x, y + 110, 13, paper, 'left')
      for (const [i, b] of near.slice(0, h < 720 ? 2 : 4).entries()) {
        const cy = y + 107 + i * 39
        drawButton(x + 92, cy, 184, 33, ({ navigate }) => navigate(b.approach))
        glyph(c, 'shop', x + 17, cy, mint)
        text(c, b.name, x + 34, cy, 13, goal?.key === b.key ? gold : paper, 'left')
        text(c, Math.round(range(b.approach, g)) + ' 米', x + 173, cy, 12, '#b2c8d5', 'right')
      }
    } else {
      text(c, g.heat ? '警力追捕中' : '追缉嫌疑车辆', x, y + 72, 15, '#ff8672', 'left')
      if (g.heat) text(c, '警力到场  ' + chaseUnits(g).length + '  组', x, y + 102, 13, paper, 'left')
    }
  }
  if (d > 165 && h > 600 && magnification === 1) {
    const x = w - d / 2 - 32,
      y = h * 0.5 - 8
    north(c, x, y - 45, 1.48)
    text(c, 'N', x, y - 72, 12, paper)
    for (const [i, [name, color]] of [
      ['目的地', gold],
      ['商铺', mint],
      ['夜话', '#e66546'],
      ['停车处', '#54c2ff'],
      ['街坊', '#91d5af'],
    ].entries()) {
      circle(c, x, y + i * 30, 4.1, color)
      text(c, name, x + 19, y + i * 30, 13, paper, 'left', 500)
    }
    if (h > 760) text(c, '滚轮缩放  ·  拖动地图', x + 30, y + 165, 12, '#a4c0cb')
  }
  // Keep touch shortcuts in a single free strip between menu and joystick.
  const bx = roomy ? w - d / 2 : w - 24,
    by = roomy ? h - 169 : small ? h * 0.53 : h * 0.6
  if (!small || d > 90) {
    drawButton(bx, by, 34, 34, () => {
      if (magnification > 1) fit()
      else {
        magnification = 3.3
        tracking = true
      }
    })
    glyph(c, 'locate', bx, by, magnification > 1 ? gold : paper, 1.15)
  }
}
let lastActor,
  inStandoff = false,
  autoZoom = false
export function drawMap(c, g, state) {
  hits.length = 0
  if (lastActor !== g) {
    fit()
    lastActor = g
    inStandoff = autoZoom = false
  }
  // The all-city view compresses a street to a few pixels. Move in once,
  // then let a pinch, drag or locate tap override the combat camera.
  const aiming = !!(g.heat && g.arms?.drawn && !g.drive)
  if (aiming && !inStandoff && magnification === 1) {
    magnification = clamp(5 / atlas().k, 1.4, 5.6)
    tracking = autoZoom = true
  }
  if (autoZoom && !tracking) autoZoom = false
  if (!aiming && autoZoom) {
    fit()
    autoZoom = false
  }
  inStandoff = aiming
  if (tracking) {
    cx = g.x
    cz = g.z
  }
  const t = clock(),
    { X, Y, sx, k } = atlas(),
    selected = landmark(g, state),
    running = chasing(g)
  c.save()
  c.textBaseline = 'middle'
  underlay(c, g, t)
  c.save()
  c.translate(X(0), Y(0))
  c.scale(sx, k)
  traffic(c, g, k)
  route(c, g, state.path, t)
  c.restore()
  if (k > 1.28) doors(c, g, selected, state.parcel)
  streets(c, selected)
  if (state.role >= 0) {
    if (selected) pulse(c, X(selected.x), Y(selected.z), t, gold)
    if (!running && k > 1.28) storyLights(c, g, state.focus)
    const w = innerWidth,
      h = innerHeight
    for (const point of landmarks) {
      const x = X(point.x),
        y = Y(point.z)
      const on = selected?.name === point.name
      const size = k < 1.3 ? 11 : 13
      c.font = '600 ' + size + 'px sans-serif'
      const width = Math.min(Math.max(65, c.measureText(localized(point.name)).width + 22), w * 0.31)
      const u = clamp(x, width / 2 + 3, w - width / 2 - 3)
      if (x < 0 || x > w || y < 0 || y > h) continue
      circle(c, x, y, 5, on ? gold : '#fa9468', ink, 1.6)
      const v = y + (point.id === 1 ? 19 : -19)
      box(c, u - width / 2, v - 11, width, 22, 5, on ? gold : '#1a292ff4', on ? '#efe7af' : '#bf8566', 1)
      c.save()
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillStyle = on ? ink : '#ffe3c5'
      c.fillText(localized(point.name), u, v, width - 8)
      c.restore()
      spot(u, (y + v) / 2, width, 38, ({ navigate }) => navigate(point))
    }
    if (!g.drive) car(c, X(g.car.x), Y(g.car.z), g, t)
    if (active(g)) {
      const p = scene(g)
      if (!running) {
        circle(c, X(p.x), Y(p.z), 8, null, '#b6e5ff', 1.36)
        if (g.duty.phase !== 'call') {
          for (const pt of points(g)) {
            circle(c, X(pt.x), Y(pt.z), 3, g.duty.seen.includes(pt.slot) ? mint : gold, ink)
          }
        }
      }
      if (running && g.drive) {
        c.save()
        c.beginPath()
        c.ellipse(X(g.x), Y(g.z), sx * stopRange, k * stopRange, 0, 0, tau)
        c.setLineDash([4, 3])
        paint(c, '#66bafc2d', range(g, g.duty.fugitive) <= stopRange ? mint : '#d4ebfb', 1.4)
        c.restore()
      }
      const f = g.duty.fugitive
      if (f) {
        pulse(c, X(f.x), Y(f.z), t, '#fe624e')
        glyph(c, 'car', X(f.x), Y(f.z), '#ff6946', 1.4)
      }
    }
    for (const r of g.traces ?? []) {
      const age = g.time - r.time
      if (age < 0 || age > 0.3) continue
      c.save()
      c.globalAlpha = 1 - age / 0.3
      line(c, X(r.src.x), Y(r.src.z), X(r.x), Y(r.z), r.enemy ? '#ff704f' : '#ffdf81', 2)
      c.restore()
    }
    for (const p of chaseUnits(g)) {
      siren(c, X(p.x), Y(p.z), t, !p.cruiser)
      if (p.aim) {
        line(c, X(p.x), Y(p.z), X(p.aim.x), Y(p.aim.z), '#ff715983', 1)
        circle(c, X(p.aim.x), Y(p.aim.z), Math.max(6, k * 1.4), '#ff492326', '#ff6f65', 1.5)
      }
    }
    player(c, X(g.x), Y(g.z), Math.atan2(Math.sin(g.angle) * sx, Math.cos(g.angle) * k), g.drive)
    if (g.block.boat) glyph(c, 'water', X(g.x), Y(g.z) - 17, paper)
    if (g.meeting && !g.heat) {
      const n = witness(g)
      if (n)
        spot(X(n.x), Y(n.z), 22, 22, ({ navigate }) =>
          navigate({ ...n, name: identity(n), frontX: n.x, person: true }),
        )
    }
    controls(c, g, state)
  }
  c.restore()
}
export function mapTap(e, g, ops) {
  if (performance.now() < squelch) return
  for (let i = hits.length - 1; i >= 0; i--) {
    const { x, y, w, h, act } = hits[i]
    if (Math.abs(x - e.clientX) <= w && Math.abs(y - e.clientY) <= h) return act(ops)
  }
  const { X, Y } = atlas()
  const nearest = pins
    .map((p, i) => ({ i, d: Math.hypot(X(p.x) - e.clientX, Y(p.z) - e.clientY) }))
    .sort((a, b) => a.d - b.d)[0]
  if (nearest.d < 18) ops.guide(nearest.i)
}

function gauge() {
  const tiny = innerHeight < 490,
    small = innerWidth <= 620 || tiny
  const r = tiny ? 38 : small ? 49 : Math.min(90, Math.max(58, innerHeight * 0.091))
  return {
    x: r + (small ? 12 : 24),
    y:
      innerHeight -
      r -
      (innerWidth > 900 &&
      innerHeight > 500 &&
      typeof matchMedia !== 'undefined' &&
      matchMedia('(pointer:fine)').matches
        ? 24
        : small
          ? 120
          : 155),
    r,
  }
}
export function hitRadar(x, y) {
  const d = gauge()
  return Math.hypot(x - d.x, y - d.y) <= d.r
}
export function radar(c, g, state) {
  const { x, y, r } = gauge(),
    { yaw, path } = state
  const scale = r / (g.drive ? 38 : 26)
  const t = clock(),
    selected = landmark(g, state)
  const cos = Math.cos(yaw),
    sin = Math.sin(yaw)
  const local = (p, edge = 0) => {
    const u = scale * (cos * (p.x - g.x) - sin * (p.z - g.z))
    const v = scale * (sin * (p.x - g.x) + cos * (p.z - g.z))
    const f = edge ? Math.max(1, Math.hypot(u, v) / (r - edge)) : 1
    return [u / f, v / f]
  }
  c.save()
  c.translate(x, y)
  circle(c, 0, 0, r + 3, '#0b1725', '#a1bac7a6', 1)
  c.save()
  c.beginPath()
  c.arc(0, 0, r, 0, tau)
  c.clip()
  c.save()
  c.rotate(yaw)
  c.scale(scale, scale)
  c.translate(-g.x, -g.z)
  c.drawImage(base(g), -256, -232, 512, 444)
  route(c, g, path, t)
  c.restore()
  for (const point of landmarks) {
    const [u, v] = local(point)
    if (Math.hypot(u, v) < r - 4) circle(c, u, v, 3.5, '#ff9963', ink, 1)
  }
  for (const b of stores) {
    const [u, v] = local(b.approach)
    if (Math.hypot(u, v) < r - 5 && offer(g, b).available) circle(c, u, v, 2.6, mint, ink, 0.9)
  }
  if (!g.drive) {
    const [u, v] = local(g.car, 6)
    if (Math.hypot(u, v) > 7) glyph(c, 'car', u, v, '#66caff', 0.84)
  }
  if (selected) {
    const [u, v] = local(selected, 6)
    const goal = chasing(g) ? '#fa6951' : gold
    pulse(c, u, v, t, goal, 5)
    circle(c, u, v, 4, goal, ink, 1.5)
  }
  for (const p of chaseUnits(g)) {
    const [u, v] = local(p, 8)
    siren(c, u, v, t, !p.cruiser)
  }
  player(c, 0, 0, g.angle - yaw, g.drive)
  c.restore()
  const edge = g.heat ? (t % 1 < 0.5 ? '#ff635b' : '#4ca2ff') : '#bdd4da'
  circle(c, 0, 0, r, null, edge, g.heat ? 2.5 : 1.35)
  circle(c, sin * r, -cos * r, 8, ink, '#9bbbc5')
  text(c, 'N', sin * r, -cos * r, 10, paper)
  c.restore()
}
