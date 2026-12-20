import { localized } from '../languages/display.js'
import { valid } from './terrain.js'
export const clamp = (n, a, b) => Math.min(b, Math.max(a, n))
export const ease = (t) => t * t * (3 - 2 * t)

export function marker(c, x, y, w, h, color, selected, hover, pulse) {
  c.save()
  c.translate(x, y)
  c.scale(1, h / w)
  c.beginPath()
  c.roundRect(-w * 0.48, -w * 0.48, w * 0.96, w * 0.96, 0.068 * w)
  c.strokeStyle = '#462d18'
  c.lineWidth = Math.max(3, w * 0.06)
  if (selected || hover) {
    c.shadowColor = color
    c.shadowBlur = 15
    c.fillStyle = '#fff4bf23'
    c.fill()
  }
  c.stroke()
  c.shadowBlur = 0
  c.lineWidth = Math.max(1.8, w * (selected ? 0.05 : 0.033))
  c.strokeStyle = color
  c.stroke()
  if (selected || !hover) {
    c.translate(0.361 * w, -0.255 * w)
    const d = Math.max(5, w * 0.1) * (1 + 0.06 * pulse)
    c.beginPath()
    c.arc(0, 0, d, 0, Math.PI * 2)
    c.fillStyle = '#342315'
    c.fill()
    c.lineWidth = Math.max(1, w * 0.017)
    c.stroke()
    c.beginPath()
    c.lineCap = 'round'
    if (selected) {
      c.moveTo(-d * 0.45, 0)
      c.lineTo(0, d * 0.35)
      c.lineTo(d * 0.5, -d * 0.43)
    } else {
      c.moveTo(-d * 0.22, d * 0.38)
      c.lineTo(d * 0.21, -d * 0.1)
      c.lineTo(-d * 0.22, -d * 0.49)
    }
    c.stroke()
  }
  c.restore()
}
export function route(c, s, t, scale, pulse) {
  if (!s || !t) return
  c.save()
  const endX = t.x - s.x,
    endY = t.y - s.y,
    len = Math.hypot(endX, endY)
  if (len > 0.65 * scale) {
    c.translate(s.x, s.y)
    c.rotate(Math.atan2(endY, endX))
    c.lineCap = 'round'
    c.setLineDash([0.05 * scale, 0.07 * scale])
    c.lineDashOffset = -pulse * 0.12 * scale
    c.beginPath()
    c.moveTo(0.345 * scale, 0)
    c.quadraticCurveTo(len * 0.5, -0.24 * scale, len - 0.32 * scale, 0)
    c.strokeStyle = '#2e1a0ddd'
    c.lineWidth = 0.065 * scale
    c.stroke()
    c.strokeStyle = '#ffffc2'
    c.lineWidth = 0.03 * scale
    c.stroke()
  }
  c.restore()
}
export function stars(c, x, y, w, h, t) {
  c.save()
  c.translate(x, y - h * 0.24)
  for (let i = 0; i < 17; i++) {
    const a = i * 2.4,
      l = (i % 5) * 0.11 + 0.42
    c.save()
    c.translate(w * l * Math.cos(a) * t, h * (l * Math.sin(a) * t - 0.4 * t + 0.34 * t * t))
    c.rotate(a + t * 3)
    const d = Math.max(3, w * 0.065) * (1 - t * t)
    c.scale(d, d)
    c.fillStyle = i % 3 ? '#ffdf73' : '#fffad8'
    c.shadowColor = '#953b06'
    c.shadowBlur = 2
    c.fill(new Path2D('M-1 0Q0 0 0 -1Q0 0 1 0Q0 0 0 1Q0 0 -1 0'))
    c.restore()
  }
  c.restore()
}
export function gestures(canvas, { pick, pan, scale, hover, at, canDrag, canDrop }) {
  const points = new Map()
  let moved = false,
    drag = false,
    dist = 0,
    x0 = 0,
    y0 = 0
  const mouse = (e) => {
    const r = canvas.getBoundingClientRect()
    return [e.clientX - r.left, e.clientY - r.top]
  }
  const distance = () => {
    const [a, b] = [...points.values()]
    return Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1]))
  }
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      scale(Math.exp(-clamp(e.deltaY, -160, 160) * 0.0025), ...mouse(e))
    },
    { passive: false },
  )
  // Tile selection opens a modal on pointerup. Cancel the browser's
  // subsequent emulated click so it cannot reach a freshly exposed
  // action or close the newly opened backdrop.
  canvas.addEventListener(
    'touchstart',
    (e) => {
      if (e.cancelable) e.preventDefault()
    },
    { passive: false },
  )
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return
    const xy = mouse(e)
    points.set(e.pointerId, xy)
    canvas.setPointerCapture(e.pointerId)
    if (points.size === 1) {
      ;[x0, y0] = xy
      drag = canDrag(at(...xy))
      moved = false
    } else {
      drag = false
      moved = true
      dist = distance()
    }
  }
  canvas.onpointermove = (e) => {
    const [x, y] = mouse(e),
      before = points.get(e.pointerId)
    if (!before) return hover(at(x, y))
    points.set(e.pointerId, [x, y])
    if (points.size === 2) {
      const d = distance()
      const [a, b] = points.values()
      scale(d / dist, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
      dist = d
    } else if (points.size === 1) {
      moved ||= Math.hypot(x - x0, y - y0) > 7
      if (drag) hover(at(x, y))
      else if (moved) pan(x - before[0], y - before[1])
    }
  }
  canvas.onpointerup = (e) => {
    if (!points.has(e.pointerId)) return
    points.delete(e.pointerId)
    const n = at(...mouse(e))
    hover(null)
    if (!points.size && valid(n) && (!moved || (drag && canDrop(n)))) pick(n)
  }
  canvas.onpointerleave = () => hover(null)
  canvas.onpointercancel = canvas.onlostpointercapture = (e) => {
    if (points.delete(e.pointerId)) {
      moved = true
      drag = false
      hover(null)
    }
  }
}

// Draw the gold stamps in screen space. Their letters stay upright when
// the player switches to the steeper view or pinches in on the map.
export function gridLabels(c, project, size, depth) {
  const px = clamp(size * 0.112, 9, 18)
  c.save()
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = 'bold ' + px + 'px Georgia, serif'
  c.lineWidth = Math.max(2, px * 0.18)
  c.lineJoin = 'round'
  c.fillStyle = '#f7dda3'
  c.strokeStyle = '#361f12'
  function stamp(p, label) {
    const x = Math.round(p.x),
      y = Math.round(p.y) + px * 0.07
    c.strokeText(localized(label), x, y)
    c.fillText(localized(label), x, y)
  }
  // The brass dividers echo the crossed leaves of the item backs.
  if (size >= 58) {
    c.save()
    c.lineJoin = 'round'
    c.strokeStyle = '#bc8642'
    c.fillStyle = '#efc879'
    c.lineWidth = clamp(size * 0.008, 0.65, 1.2)
    for (const sign of [-1, 1]) {
      for (let step = -1.5; step <= 1.5; step++)
        for (const vertical of [false, true]) {
          const p = vertical
            ? project(sign * 2.573, step * depth)
            : project(step, sign * (depth * 2.5 + 0.093) - 0.015)
          c.save()
          c.translate(p.x, p.y)
          if (vertical) c.rotate(Math.PI / 2)
          c.scale(size / 100, size / 100)
          c.beginPath()
          c.moveTo(-31, 0)
          c.lineTo(-6, 0)
          c.lineTo(0, -2.7)
          c.lineTo(6, 0)
          c.lineTo(31, 0)
          c.moveTo(-6, 0)
          c.lineTo(0, 2.7)
          c.lineTo(6, 0)
          c.stroke()
          c.fill(new Path2D('M-2 0L0 -1.8L2 0L0 1.8Z'))
          c.restore()
        }
    }
    c.restore()
  }
  for (let i = 0; i < 5; i++)
    for (const sign of [-1, 1]) {
      stamp(project(i - 2, sign * (depth * 2.5 + 0.093) - 0.015), 'ABCDE'[i])
      stamp(project(sign * 2.573, (i - 2) * depth), String(i + 1))
    }
  c.restore()
}
export function flag(c, p, width, height) {
  c.save()
  const s = clamp(width * 0.011, 0.61, 1.94)
  c.translate(p.x + 0.309 * width, p.y + 0.242 * height)
  c.scale(s, s)
  c.lineWidth = 2.4
  c.lineJoin = 'round'
  c.lineCap = 'round'
  c.strokeStyle = '#482017'
  c.fillStyle = '#fbe9ac'
  c.beginPath()
  c.ellipse(0, 0, 5, 2.5, 0, 0, Math.PI * 2)
  c.fill()
  c.stroke()
  c.stroke(new Path2D('M0 0L0 -23'))
  const cloth = new Path2D('M0 -22Q6 -24 16 -21L11 -16L16 -12Q7 -14 0 -11Z')
  c.fillStyle = '#b33525'
  c.fill(cloth)
  c.stroke()
  c.fillStyle = '#fff1ae'
  c.fill(new Path2D('M5 -20L8 -17L5 -14L2 -17Z'))
  c.restore()
}
