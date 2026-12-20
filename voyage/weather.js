import { cities } from './cities.js'
import { persistent } from './incidents.js'

// Render only visible sites in screen space. The layer follows the same wrapped map copy as each marker.
export function weather(win) {
  const canvas = document.createElement('canvas')
  canvas.className = 'atmosphere'
  canvas.setAttribute('aria-hidden', 'true')
  win.append(canvas)
  const ctx = canvas.getContext('2d')
  let active = [],
    visible = [],
    frame,
    last = 0
  function scene(g) {
    active = win.closest('.quiet') ? [] : persistent.flatMap((kind) => g[kind].map((i) => ({ kind, i })))
  }
  function position(x, y, z, copies, width, height, period) {
    visible = []
    if (z >= 0.32)
      for (const site of active) {
        const { i } = site
        const px = x + (cities[i].x + copies[i] * period) * z,
          py = y + cities[i].y * z
        if (px >= -65 && px <= width + 65 && py >= 0 && py <= height + 105)
          visible.push({ ...site, x: px, y: py, size: Math.min(1, Math.max(0.46, z * 0.51)) })
      }
    canvas.hidden = !visible.length
    cancelAnimationFrame(frame)
    if (!visible.length) return
    const d = Math.min(devicePixelRatio, 1.5)
    if (canvas.width !== Math.round(width * d) || canvas.height !== Math.round(height * d)) {
      canvas.width = Math.round(width * d)
      canvas.height = Math.round(height * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
    }
    last = 0
    draw(performance.now())
  }
  function dot(x, y, r, color) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  function draw(now) {
    frame = requestAnimationFrame(draw)
    if (now - last < 45 && last) return
    last = now
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (const { kind, i, x, y, size } of visible) {
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(size, size)
      const t = now * 0.001 + i
      if (kind === 'fire') {
        for (let j = 0; j < 14; j++) {
          const f = (t * 0.82 + j * 0.29) % 1
          const px = Math.sin(j * 89) * 26 + Math.sin(f * 7 + j) * 5 + 12 * f
          const py = -6 - f * 75
          ctx.globalAlpha = 1 - f
          dot(px, py, f * 8 + 2, f > 0.56 ? '#624639aa' : '#ff842c')
          dot(px, py, 1.6, '#ffe079')
        }
        ctx.globalAlpha = 1
        for (const side of [-1, 1]) {
          ctx.save()
          ctx.translate(23 * side, -1)
          ctx.scale(side, 1 + 0.16 * Math.sin(t * 10 + side))
          ctx.fillStyle = '#ee541dd9'
          ctx.beginPath()
          ctx.moveTo(-9, 0)
          ctx.quadraticCurveTo(-14, -9, 0, -31)
          ctx.bezierCurveTo(-1, -21, 16, -14, 9, -4)
          ctx.quadraticCurveTo(0, 4, -9, 0)
          ctx.fill()
          dot(1, -6, 6, '#ffce54')
          ctx.restore()
        }
      } else if (kind === 'storm') {
        ctx.lineWidth = 2
        ctx.strokeStyle = '#99eaff'
        ctx.beginPath()
        for (let j = 0; j < 21; j++) {
          const f = (t * 1.75 + j * 0.67) % 1
          const px = Math.sin(j * 85) * 34 - 12 * f + 8
          ctx.moveTo(px, -58 + f * 50)
          ctx.lineTo(px - 3, -50 + f * 50)
        }
        ctx.stroke()
        const u = 4 * Math.sin(t * 2)
        for (let j = -2; j <= 2; j++) {
          const r = 14 - 3 * Math.abs(j)
          dot(j * 12 + u, -54 - r, r, '#354360')
          dot(j * 12 + u, -57 - r, r - 2, '#68799c')
        }
        if (t % 3 < 0.43) {
          ctx.strokeStyle = '#ffe279'
          ctx.lineWidth = 3
          ctx.beginPath()
          ctx.moveTo(u + 14, -58)
          ctx.lineTo(u + 4, -42)
          ctx.lineTo(u + 15, -45)
          ctx.lineTo(u, -24)
          ctx.stroke()
        }
      } else {
        const plague = kind === 'plague'
        const f = (t * 0.63) % 1
        ctx.globalAlpha = 1 - f
        ctx.beginPath()
        ctx.ellipse(0, -3, 30 + 21 * f, 11 + 9 * f, 0, 0, Math.PI * 2)
        ctx.lineWidth = 3
        ctx.strokeStyle = plague ? '#a24dc9' : '#df9900'
        ctx.stroke()
        for (let j = 0; j < 7; j++) {
          const v = (f + j * 0.33) % 1
          const px = Math.cos(j * 42 + v * 3) * 32
          ctx.globalAlpha = Math.sin(v * Math.PI) * 0.9
          dot(px, -7 - v * 45, plague ? 4 : 2, plague ? '#9c52c0' : '#ffcf39')
          dot(px + 1, -8 - v * 45, 1, 'white')
        }
      }
      ctx.restore()
    }
  }
  return { position, scene }
}
