import { localized } from '../languages/display.js'
import { render, sculpt, tau } from './miniature.js'
import { dye, tickets } from './cities.js'
import { active, phase } from './rules.js'

const ivory = 0xffefd1,
  gold = 0xe0a549
const enamel = [0xb8b226, 0xba619c, 0xff8b1e, 0x20cabc, 0xff3948, 0x194657]
const meshes = []
// Rounded cube: project edge samples onto a sphere around the nearest core
// corner. A raised brass ferrule surrounds the enamel on each of six faces.
export function dieMesh(result) {
  if (meshes[result]) return meshes[result]
  const { faces, quad, tri } = sculpt()
  const coords = [-1, -0.89, -0.78, 0.78, 0.89, 1]
  const normals = [
    [0, 0, 1],
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, -1],
    [-1, 0, 0],
    [0, -1, 0],
  ]
  for (const [k, n] of normals.entries()) {
    const u = normals[(k + 1) % 6],
      v = normals[(k + 2) % 6]
    const point = (x, y, z) => n.map((a, i) => a * z + u[i] * x + v[i] * y)
    const grid = coords.map((x) =>
      coords.map((y) => {
        const raw = point(x, y, 1),
          core = raw.map((a) => Math.max(-0.78, Math.min(0.78, a)))
        const d = raw.map((a, i) => a - core[i]),
          f = 0.22 / Math.hypot(...d)
        return core.map((a, i) => a + f * d[i])
      }),
    )
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 5; j++)
        quad(grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1], ivory)
    const ring = (r, z, j) => point(r * Math.cos((j * tau) / 28), r * Math.sin((j * tau) / 28), z)
    const color = (k + result) % 6
    for (let j = 0; j < 28; j++) {
      for (const [a, b, h, t, ink] of [
        [0.62, 0.584, 1.002, 1.025, 0xb58954],
        [0.584, 0.547, 1.025, 1.025, 0xffde88],
        [0.547, 0.51, 1.025, 1.004, 0x906233],
      ])
        quad(ring(a, h, j), ring(a, h, j + 1), ring(b, t, j + 1), ring(b, t, j), ink)
      tri(
        ring(0.51, 1.005, j),
        ring(0.51, 1.005, j + 1),
        point(0, 0, 1.005),
        color === 5 ? enamel[Math.floor((5 * j) / 28)] : enamel[color],
      )
    }
    if (color === 5) {
      const star = (i) =>
        point(
          ...[Math.cos((i * tau) / 10), Math.sin((i * tau) / 10)].map((n) => n * (i % 2 ? 0.17 : 0.39)),
          1.011,
        )
      for (let i = 0; i < 10; i++) tri(star(i), star(i + 1), point(0, 0, 1.011), 0xfffae0)
    }
  }
  meshes[result] = faces
  return faces
}
function surface(w, h = w) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c.getContext('2d', { willReadFrequently: true })
}
const cache = new Map()
function die(c, face, yaw, tilt, rest) {
  const key = face + ':' + Math.sign(yaw)
  if (rest && cache.has(key)) return cache.get(key)
  if (rest) c = surface(238)
  const n = c.canvas.width
  const data = render(dieMesh(face), n, yaw, tilt, { shadows: false, size: 3.45, center: 0 })
  c.putImageData(new ImageData(data, n, n), 0, 0)
  c.globalCompositeOperation = 'source-atop'
  const light = c.createLinearGradient(0, 0, n * 0.36, n)
  light.addColorStop(0, '#fffde8be')
  light.addColorStop(0.43, '#fffff405')
  light.addColorStop(0.81, '#74311a46')
  light.addColorStop(1, '#47241188')
  c.fillStyle = light
  c.fillRect(0, 0, n, n)
  c.globalCompositeOperation = 'source-over'
  if (rest) cache.set(key, c.canvas)
  return c.canvas
}
export function diceTray(values) {
  return (values.length ? values : [-1, -1])
    .map((face, i) => {
      const label = tickets[face] ?? (face === 5 ? '★' : '?')
      const key = 'tray' + face + i
      if (!cache.has(key)) {
        const picture = die(null, face < 0 ? 5 : face, i ? 0.29 : -0.29, 0.34, true)
        cache.set(key, picture.toDataURL())
      }
      return `<b class="table-die"><img src="${cache.get(key)}" alt=""><span>${label}</span></b>`
    })
    .join('')
}

// The bank can run out and colours may repeat. Only show confirmed changes
// in the previous actor's hand, never a turn-to-turn difference between players.
export function tableChange(before, after) {
  const p = active(before),
    q = after.players[p.id],
    rolling = phase(before) === 'roll' && after.dice.length === 2
  const gains = [],
    spent = []
  q.hand.forEach((count, color) => {
    const delta = count - p.hand[color]
    for (let j = 0; j < Math.abs(delta); j++) (delta > 0 ? gains : spent).push(color)
  })
  if (rolling) gains.sort((a, b) => after.dice.indexOf(a) - after.dice.indexOf(b))
  return { dice: rolling ? after.dice : [], gains, spent }
}
function stock(color) {
  const key = 'stock' + color
  if (cache.has(key)) return cache.get(key)
  const c = surface(480, 216)
  const cut = new Path2D(
    'M20 0H460Q460 20 480 20V90Q444 108 480 126V196Q460 196 460 216H20Q20 196 0 196V126Q36 108 0 90V20Q20 20 20 0',
  )
  c.clip(cut)
  c.fillStyle = dye[color]
  c.fillRect(0, 0, 480, 216)
  c.strokeStyle = '#fff4bf1c'
  c.lineWidth = 5
  for (let x = -220; x < 480; x += 16) {
    c.beginPath()
    c.moveTo(x, 216)
    c.lineTo(x + 216, 0)
    c.stroke()
  }
  c.strokeStyle = c.fillStyle = '#fff0c8'
  c.lineWidth = 3
  c.beginPath()
  c.roundRect(16, 15, 448, 186, 17)
  c.stroke()
  c.fillRect(369, 0, 111, 216)
  c.setLineDash([6, 8])
  c.strokeStyle = '#5b2d2288'
  c.beginPath()
  c.moveTo(370, 0)
  c.lineTo(370, 216)
  c.stroke()
  c.setLineDash([])
  c.textAlign = 'center'
  c.font = 'bold 20px Georgia'
  c.fillText('G L O B E T R O T T E R', 192, 54)
  c.font = 'bold 63px Georgia'
  c.fillText('TICKET', 193, 132)
  c.font = 'bold 19px Georgia'
  c.fillText('✦   ONE   PASSAGE   ✦', 191, 175)
  c.fillStyle = dye[color]
  c.font = '900 45px sans-serif'
  c.fillText(localized(tickets[color]), 416, 85)
  c.font = 'bold 22px Georgia'
  c.fillText('Nº 0' + (color + 1), 416, 126)
  for (let x = 388; x < 445; x += 6) c.fillRect(x, 149, (x % 7) + 1, 30)
  cache.set(key, c.canvas)
  return c.canvas
}
const clamp = (x) => Math.max(0, Math.min(1, x))
const ease = (x) => x * x * (3 - 2 * x)
const arc = (x) => 4 * x * (1 - x)
function shade(c, x, y, w, h, alpha) {
  c.save()
  c.translate(x, y)
  c.scale(w, h)
  const gradient = c.createRadialGradient(0, 0, 0, 0, 0, 1)
  gradient.addColorStop(0, 'rgba(15,21,22,' + alpha + ')')
  gradient.addColorStop(1, 'rgba(15,21,22,0)')
  c.fillStyle = gradient
  c.fillRect(-1, -1, 2, 2)
  c.restore()
}
// Project a deforming sheet of paper as ruled strips. The stub detaches
// along its perforation when the conductor punches the ticket.
function paper(c, color, width, bend, tear) {
  const image = stock(color)
  c.save()
  c.scale(width / 480, width / 480)
  for (let i = 0; i < 48; i++) {
    const u = i / 48,
      z = bend * Math.sin(Math.PI * u),
      stub = i >= 37
    const scale = 1 + z * 0.15
    const y = -108 * scale - 54 * z + (stub ? tear * 77 : 0)
    const x = (i - 24) * 10 + (stub ? tear * 95 : 0)
    c.drawImage(image, i * 10, 0, 10, 216, x, y, 10.7, 216 * scale)
    const shine = Math.cos(u * Math.PI) * bend
    c.fillStyle =
      shine < 0 ? 'rgba(53,14,6,' + -0.37 * shine + ')' : 'rgba(255,255,224,' + 0.52 * shine + ')'
    c.fillRect(x, y + 10, 10, 216 * scale - 20)
  }
  if (tear > 0) {
    c.fillStyle = '#361c16'
    c.strokeStyle = '#efcf94'
    c.lineWidth = 5
    c.beginPath()
    c.arc(172 + tear * 95, -5 + tear * 77, 21, 0, tau)
    c.fill()
    c.stroke()
  }
  c.restore()
}

export function playTable(change, sound, done, fare = false) {
  const { dice, gains, spent } = change
  const roll = dice.length > 0
  const layer = document.createElement('div')
  layer.className = 'table-show' + (roll ? ' throwing' : '')
  layer.setAttribute('aria-hidden', 'true')
  const surfaceBox = document.querySelector('#window').getBoundingClientRect()
  const x = surfaceBox.left + surfaceBox.width / 2,
    y = fare
      ? surfaceBox.bottom - Math.min(68, surfaceBox.height * 0.25)
      : surfaceBox.top + surfaceBox.height * 0.47
  const w = Math.min(surfaceBox.width, 640),
    h = Math.min(surfaceBox.height, 560)
  const size = Math.min(100, w * 0.215, h * 0.23)
  const sheets = [...spent, ...gains].map((color, i) => {
    const tile = document.querySelector('#ticket .stub[data-color="' + color + '"]')
    const rect = tile.getBoundingClientRect()
    return {
      color,
      tx: rect.left + rect.width / 2,
      ty: rect.top + rect.height / 2,
      out: i < spent.length,
      tile,
    }
  })
  const ticketWidth = Math.min(fare ? 146 : 192, w * 0.41, h * 0.58)
  const duration = roll ? (gains.length ? 1510 : 1110) : 680 + Math.min(sheets.length, 6) * 38
  const dpr = Math.min(1.7, devicePixelRatio)
  const c = surface(Math.round(innerWidth * dpr), Math.round(innerHeight * dpr))
  c.scale(dpr, dpr)
  layer.append(c.canvas)
  document.body.append(layer)
  const buffer = surface(125)
  const cues = roll
    ? [
        [200, 'knock'],
        [329, 'knock'],
        [455, 'knock'],
        [602, 'knock'],
      ]
    : []
  if (sheets.length)
    cues.push([roll ? 790 : 15, 'paper'], [roll ? 1290 : 410, spent.length ? 'clip' : 'chord'])
  let frame,
    last = -50,
    ms = 0
  function finish() {
    if (!layer.isConnected) return
    cancelAnimationFrame(frame)
    layer.remove()
    done()
  }
  let stamp = performance.now()
  function animate(now) {
    ms += Math.max(0, Math.min(75, now - stamp))
    stamp = now
    if (ms >= duration) return finish()
    frame = requestAnimationFrame(animate)
    if (ms - last < 22) return
    last = ms
    while (cues.length && cues[0][0] <= ms) sound(cues.shift()[1])
    c.clearRect(0, 0, c.canvas.width, c.canvas.height)
    const fade = clamp(ms / 110) * clamp((duration - ms) / 155)
    c.globalAlpha = fade
    const shadeFill = c.createRadialGradient(x, y, 0, x, y, fare ? 174 : Math.max(w, h) * 0.88)
    shadeFill.addColorStop(0, '#123934ec')
    shadeFill.addColorStop(0.53, '#12393484')
    shadeFill.addColorStop(1, '#0e292d00')
    c.fillStyle = shadeFill
    c.fillRect(0, 0, c.canvas.width, c.canvas.height)
    dice.forEach((face, i) => {
      const time = Math.max(0, ms - i * 54)
      const t = clamp(time / 752),
        s = 1 - (1 - t) ** 2
      const side = i ? 1 : -1
      const lift =
        time < 300
          ? arc(time / 300)
          : time < 510
            ? 0.39 * arc((time - 300) / 210)
            : time < 650
              ? 0.135 * arc((time - 510) / 140)
              : time < 750
                ? 0.037 * arc((time - 650) / 100)
                : 0
      const dx = x + side * size * (0.93 + 0.91 * (1 - s))
      const ground = y + size * (1.2 - 1.53 * s)
      const dy = ground - size * lift
      const yaw = side * (0.29 + tau * (s - 1)),
        tilt = 0.34 + tau * (s - 1) * 1.5
      const r = size * (1 + 0.15 * lift) * 1.725
      const model = die(buffer, face, yaw, tilt, t === 1)
      c.save()
      c.globalAlpha *= clamp(time / 110) * clamp((1150 - ms) / 180)
      shade(
        c,
        dx + 4,
        ground + size * 0.57,
        size * (1.09 + 0.25 * lift),
        size * 0.34,
        0.76 - lift * 0.47,
      )
      c.translate(dx, dy)
      c.rotate(side * (0.092 + (1 - s) * 1.6))
      c.drawImage(model, -r / 2, -r / 2, r, r)
      c.restore()
    })
    const count = sheets.length
    sheets.forEach(({ color, tx, ty, out }, i) => {
      const offset = i - (count - 1) / 2
      const t = clamp((ms - (roll ? 735 : 0) - Math.min(i, 6) * 38) / 650)
      if (!t || t === 1) return
      const f = out ? ease(clamp(t / 0.51)) : 1 - ease(clamp((t - 0.48) / 0.52))
      const loss = out ? ease(clamp((t - 0.57) / 0.43)) : 0
      const center =
        x + offset * Math.min(ticketWidth * 1.08, (w - ticketWidth) / Math.max(1, count - 1))
      const px = tx + (center - tx) * f
      const py = ty + ((roll ? y + size * 0.93 : y) - ty) * f - loss * 40
      const width = ticketWidth * (0.2 + 0.8 * f) * (out ? 1 : 0.65 + 0.35 * ease(clamp(t / 0.3)))
      const bend = 0.08 + Math.sin(t * Math.PI * 2.5) * 0.46
      c.save()
      c.globalAlpha = clamp(t / 0.14) * clamp((1 - t) / 0.2)
      shade(c, px, py + width * 0.21, width * 0.6, width * 0.18, 0.7)
      c.translate(px, py)
      c.rotate(offset * 0.13 + (1 - f) * 1.45 + loss * 0.54)
      c.scale(1, 1 - 0.5 * Math.abs(bend))
      paper(c, color, width, bend, loss)
      c.restore()
    })
  }
  animate(stamp)
  return finish
}
