import { structures, valid } from './strategy.js'
import { shade } from './frontier.js'
import { localized } from '../languages/display.js'
import { chapters } from './chapters.js'
import { flag } from './battle.js'
import { river, width, height } from './terrain.js'
export const color = ['#71e0ff', '#ff987c']
const shapes = {
  carrier:
    'M2 6H17L15 15H5L2 6M4 6L8 2H13L16 6M16 12L22 5M4 19A2 2 0 1 0 8 19A2 2 0 1 0 4 19M13 19A2 2 0 1 0 17 19A2 2 0 1 0 13 19',
  scout: 'M1 12Q12 -2 23 12Q12 26 1 12M8 12A4 4 0 1 0 16 12A4 4 0 1 0 8 12',
  stable: 'M4 19L9 14L6 12L3 13L2 10L8 4L8 1Q19 3 21 19Z M2 22H22 M8 8H9',
  storehouse: 'M2 9L12 1L22 9M4 8V22H20V8M7 22V13H17V22M7 13L17 22M7 22L17 13',
  guard: 'M12 1 21 5V11Q21 18 12 23Q3 18 3 11V5Z M12 5V18 M6 10H18',
  spear: 'M2 22 18 6 M14 6 22 2 18 10 14 6 M6 16 9 19',
  bow: 'M3 20Q-1 3 21 3L3 20 M6 6 21 21 M16 21H21V16',
  axe: 'M3 22 18 3 M10 4Q13 10 21 12L16 19Q15 13 4 10Z',
  javelin: 'M2 17 16 3 15 7 M7 22 21 8 20 12 M4 19 19 4',
  torch: 'M9 15 12 23 15 15Z M12 13Q4 12 8 4L11 7 14 1Q23 12 12 13Z',
  sling: 'M2 20 10 12Q21 18 20 4Q6 4 10 12L6 22 M13 9 15 8',
  cart: 'M4 10H16L15 4H21V9L18 8 17 16H13 M12 17A4 4 0 1 1 4 17A4 4 0 1 1 12 17 M4 17H12 M8 13V21 M4 15 2 7',
}
export const icon = (k) =>
  '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="' +
  shapes[k] +
  '"/></svg>'

export function overlay(canvas, view) {
  const c = canvas.getContext('2d'),
    project = view.screen
  const circle = (x, y, r) => {
    c.beginPath()
    c.arc(x, y, r, 0, 2 * Math.PI)
  }
  function glow(x, y, r, col) {
    if (x < -r || x > innerWidth + r || y < -r || y > innerHeight + r) return
    const gradient = c.createRadialGradient(x, y, 0, x, y, r)
    gradient.addColorStop(0, col)
    gradient.addColorStop(1, col.slice(0, 7) + '00')
    c.fillStyle = gradient
    circle(x, y, r)
    c.fill()
  }
  function line(x, y, u, v, col, l = 1) {
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(u, v)
    c.strokeStyle = col
    c.lineWidth = l
    c.stroke()
  }
  const pins = [],
    sitePins = []
  const mist = document.createElement('canvas')
  const fog = mist.getContext('2d')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  function draw(g, t, selected, tactical, zoom, bounds, preview) {
    const W = innerWidth,
      H = innerHeight,
      compact = W < 650 || H < 470,
      k = tactical ? (H * zoom) / (2 * view.span()) : H / 24
    c.clearRect(0, 0, W, H)
    pins.length = sitePins.length = 0
    if (tactical && g.lamps) {
      fog.clearRect(0, 0, W, H)
      shade(fog, g.lamps, (l) => project(l.x, l.z, 0.6), k)
      c.drawImage(mist, 0, 0)
    }
    c.globalCompositeOperation = 'lighter'
    const fire = (x, z, h, r) => {
      const [a, b] = project(x, z, h)
      if (a === -999) return
      if (!tactical) {
        r = Math.min(46, view.visibleScale(x, z, h) * 1.6)
        if (!r) return
      }
      glow(a, b, r * (1 + 0.11 * Math.sin(15 * t + z)), '#ff63178a')
      glow(a, b, r * 0.3, '#ffd05fdd')
      for (let j = 0; j < 7; j++) {
        const q = (j * 0.37 + t * 0.76) % 1
        const u = a + Math.sin(j * 16 + t * 4) * r * 0.23 + q * r * 0.24,
          v = b - q * r * 0.91
        line(u, v, u + 1, v - 2, '#ffb338ae', 1.5)
      }
    }
    // Anchor objectives to the sampled relief. Screen ellipses would cut across steep ridges.
    for (const zone of g.mission?.zones ?? []) {
      const { x, z, r } = zone,
        accent = color[zone.owner] ?? '#ffdb73'
      const [a, b] = project(x, z, 0.18),
        [u, v] = project(x, z, 5)
      if (!tactical || a === -999 || u === -999) continue
      c.beginPath()
      for (let i = 0; i <= 56; i++) {
        const angle = (i * Math.PI) / 28
        const point = project(x + Math.cos(angle) * r, z + Math.sin(angle) * r, 0.2)
        if (i) c.lineTo(...point)
        else c.moveTo(...point)
      }
      c.fillStyle = accent + '13'
      c.fill()
      c.strokeStyle = accent + 'aa'
      c.lineWidth = 1.6
      c.stroke()
      c.setLineDash([8, 16])
      c.lineDashOffset = reduced.matches ? 0 : -t * 12
      c.strokeStyle = accent
      c.stroke()
      c.setLineDash([])
      c.lineDashOffset = 0
      const fade = c.createLinearGradient(a, b, u, v)
      fade.addColorStop(0, accent + '77')
      fade.addColorStop(1, accent + '00')
      c.fillStyle = fade
      c.fillRect(a - k * 0.81, v, k * 1.62, b - v)
      glow(a, b, k * 1.9, accent + 'a2')
      line(a, b, u, v, accent + '9a', 1.6)
      c.save()
      c.translate(u, v + (reduced.matches ? 0 : Math.sin(t * 2) * 2))
      c.rotate(0.785)
      c.strokeStyle = accent
      c.strokeRect(-4, -4, 8, 8)
      c.restore()
    }
    const night = g.chapter === 1 || chapters[g.chapter]?.biome === 'night'
    if (night) {
      for (const [x, z] of view.fires) fire(x, z, 0.8, k * 2.8)
      if (g.signal)
        for (const u of g.units)
          if (u.kind === 'torch' && u.hp)
            for (let a = -1; a <= 1; a++) fire(u.x + a * 1.2, u.z + Math.sin(a * 7), 2.4, 1.85 * k)
    }
    for (const u of g.units)
      if (u.hp && u.moving && !u.hero && !g.flood) {
        for (let j = 0; j < 6; j++) {
          const p = (t * 1.3 + j * 0.371) % 1,
            m = Math.sin(j * 12 + u.id) * 2.16,
            d = -p * (u.kind === 'cart' ? 6 : 3)
          const [x, y] = project(
            u.x + d * Math.cos(u.angle) + m * Math.sin(u.angle),
            u.z - d * Math.sin(u.angle) + m * Math.cos(u.angle),
            0.39 + p,
          )
          glow(x, y, k * (1.8 + p), night ? '#b9aed718' : '#e4b58333')
        }
      }
    for (const e of g.effects) {
      const p = (g.time - e.time) / (e.kind === 'hit' ? 0.58 : 1.32)
      if (p < 0 || p >= 1) continue
      const [x, y] = project(e.x, e.z, 1.6)
      if (e.kind === 'drop') {
        c.save()
        c.globalCompositeOperation = 'source-over'
        c.font = 'bold 17px system-ui'
        c.fillStyle = e.cargo === 'food' ? '#ffeb82' : '#bbffab'
        c.shadowColor = 'black'
        c.shadowBlur = 4
        c.fillText('+' + e.n, x + 12, y - 60 - p * 35)
        c.restore()
        continue
      }
      const wet = e.kind === 'splash' || e.kind === 'hail',
        horn = e.kind === 'rally',
        big = e.kind === 'fall' || e.kind === 'fire'
      const r = k * (big ? 5 : horn ? 4 : 2.3),
        col = wet ? '#bcefff' : horn ? '#ffcc57' : '#ff963b'
      c.globalAlpha = 1 - p
      glow(x, y, r, col + 'b5')
      if (e.kind === 'fire') {
        for (let j = 0; j < 4; j++)
          fire(e.x + Math.sin(j * 4.7) * 1.43, e.z + Math.cos(j * 4.7) * 1.43, 1 + p, r * 0.68)
      }
      if (e.kind === 'hit' && !reduced.matches) {
        // An incandescent edge marks the instant two formations meet.
        c.save()
        c.translate(x, y)
        c.rotate(e.time * 31)
        c.beginPath()
        c.arc(0, 0, k * (0.94 + p), p * Math.PI, p * Math.PI + 1.63)
        c.strokeStyle = '#fff0b2'
        c.lineWidth = 1 + 3 * (1 - p)
        c.stroke()
        c.restore()
      }
      if (horn || big) {
        circle(x, y, r * p)
        c.strokeStyle = col
        c.lineWidth = 2
        c.stroke()
      }
      for (let j = 0; j < 14; j++) {
        const a = j * 2.4 + e.time,
          d = p * (0.6 + 0.39 * Math.sin(j * 3)) * r * 1.84
        const u = x + Math.cos(a) * d,
          v = y + Math.sin(a) * d * 0.6 - p * (1 - p) * r * 2
        line(u, v, u - Math.cos(a) * 0.27 * k, v - Math.sin(a) * 0.29 * k, col, 2)
      }
      c.globalAlpha = 1
    }
    if (g.flood > 0) {
      c.globalAlpha = g.flood
      for (let i = 0; i < 135; i++) {
        const z = ((t * 6 + i * 1.13) % 50) - 25,
          x = river(g.chapter, z) + width(g.chapter, g.flood) * Math.sin(i * 19)
        const [a, b] = project(x, z, 0.27)
        line(a, b, a + 3, b + 4, '#b1f4ffaa', 1.4)
      }
      for (let i = 0; i < W * 0.46; i++) {
        const x = (i * 37.22 + W * 15 - ((t * 140) % W)) % W,
          y = (i * 35.3 + t * 720) % H
        line(x, y, x - 4, y + 18, '#c3deff65')
      }
      if (!reduced.matches && t % 5.8 < 0.15) {
        c.fillStyle = '#d8e8ff5c'
        c.fillRect(0, 0, W, H)
      }
      c.globalAlpha = 1
    }
    for (const a of g.arrows) {
      const p = (g.time - a.time) / a.duration,
        v = a.aim || a.v
      if (!v) continue
      let prev
      for (let n = 0; n <= 6; n++) {
        const q = Math.max(0, p - n * 0.023),
          x = a.x + (v.x - a.x) * q,
          z = a.z + (v.z - a.z) * q
        const h =
          1.42 +
          (a.hero ? 1.68 * q + 7 * (1 - q) * q : 16 * (1 - q) * q) +
          (1 - q) * height(g.chapter, a.x, a.z) +
          q * height(g.chapter, v.x, v.z) -
          height(g.chapter, x, z)
        const pos = project(x, z, h)
        if (!n) glow(...pos, k * (a.hero ? 0.65 : 0.38), '#ffe298db')
        if (prev && prev[0] !== -999 && pos[0] !== -999)
          line(...prev, ...pos, '#fff0be90', (7 - n) * (a.hero ? 0.56 : 0.28))
        prev = pos
      }
    }
    c.globalCompositeOperation = 'source-over'
    if (!tactical) return
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = 'bold ' + (compact ? 11 : 12) + 'px system-ui'
    function tag(x, y, label, col, active, hp) {
      const w = c.measureText(localized(label)).width + 12
      c.fillStyle = '#07121ede'
      c.fillRect(x - w / 2, y - 10, w, 20)
      if (active) {
        c.strokeStyle = '#ffe694'
        c.lineWidth = 1.7
        c.strokeRect(x - w / 2, y - 10, w, 20)
      }
      c.fillStyle = col
      c.fillText(localized(label), x, y - 1)
      c.fillRect(x - w / 2, y + 8, w * hp, 2.5)
      return w
    }
    const obstacles = []
    // Terrain-hugging construction footprint, readiness tint and firing radius.
    const ring = (p, r, col, fill = false) => {
      c.beginPath()
      for (let i = 0; i <= 48; i++) {
        const a = (i * Math.PI) / 24,
          xy = project(p.x + r * Math.cos(a), p.z + r * Math.sin(a), 0.19)
        if (!i) c.moveTo(...xy)
        else c.lineTo(...xy)
      }
      c.strokeStyle = col
      c.lineWidth = 1.8
      c.stroke()
      if (fill) {
        c.fillStyle = col + '30'
        c.fill()
      }
    }
    if (preview?.p) {
      const { p, kind } = preview
      const col = kind === 'point' || !valid(g, g.side, kind, p) ? '#75ffd2' : '#ff7669'
      if (kind === 'tower') ring(p, 13, col)
      ring(p, 2.53, col, true)
      const [a, b] = project(p.x, p.z, 2)
      tag(a, b - 10, kind === 'point' ? '集结点' : structures[kind], col, true, 1)
    }
    const rally = g.stores?.[g.side].point
    if (rally) {
      const [x, y] = project(rally.x, rally.z, 0)
      line(x, y, x, y - 32, '#ffcf69', 2)
      tag(x, y - 38, '集结点', '#ffdc84', false, 1)
    }
    for (const site of g.sites ?? []) {
      if (site.hp <= 0) continue
      const { x, z, kind, s, progress, hp, max, captor } = site
      const tower = kind === 'tower',
        built = site.structure
      const [a, b] = project(x, z, 0.8)
      const dy = b + 1.86 * k + 10
      if (a < -18 || a > W + 18 || dy < (bounds?.top ?? 0) + 7 || dy > (bounds?.bottom ?? H) - 7) continue
      const label = structures[kind] + (built && progress < 1 ? ' ' + Math.floor(progress * 100) + '%' : '')
      const hue = color[s] ?? '#ffe695'
      const width = Math.max(compact ? 32 : 40, c.measureText(localized(label)).width + 9)
      sitePins.push({ id: site.id, a, b: dy, w: width })
      const bar = built ? (progress < 1 ? progress : hp / max) : color[captor] ? progress : 0
      c.fillStyle = '#19140de6'
      c.fillRect(a - width / 2, dy - 8, width, 17)
      c.fillStyle = hue
      c.fillText(localized(label), a, dy)
      if (bar) {
        c.fillStyle = color[captor] ?? hue
        c.fillRect(a - width / 2, dy + 8, width * bar, 2.4)
      }
      obstacles.push({ a, b: dy, w: width })
    }
    for (const s of [0, 1]) {
      const p = flag(s),
        [x, y] = project(p.x, p.z, 5)
      const q = g.capture[1 - s]
      if (!g.frontier && (q || !compact))
        tag(
          x,
          y - 15,
          q ? '夺旗 ' + Math.ceil(q) + ' / 8' : s === g.side ? '我营' : '敌营',
          color[q ? 1 - s : s],
          false,
          q ? q / 8 : 1,
        )
    }
    for (const u of g.units) {
      if (!u.hp) continue
      const active = selected.includes(u.id),
        [x, y] = project(u.x, u.z, 1)
      if (active) {
        c.beginPath()
        c.ellipse(x, y + k * 0.63, k * 3, k * 2.45, 0, 0, Math.PI * 2)
        c.strokeStyle = '#ffe998df'
        c.lineWidth = 1.6
        c.stroke()
        const o = u.order,
          v =
            o?.type === 'attack'
              ? g.units[o.id]
              : o?.type === 'siege'
                ? g.sites[o.id]
                : u.resource != null
                  ? g.sites[u.resource]
                  : o?.type === 'move'
                    ? o
                    : null
        if (v && v.hp !== 0) {
          const [dx, dy] = project(v.x, v.z, 0.38)
          c.lineDashOffset = reduced.matches ? 0 : -t * 24
          c.setLineDash([6, 4])
          line(x, y, dx, dy, '#fff8bacc', 1.6)
          let prev = [dx, dy]
          for (const point of u.route || []) {
            const next = project(point.x, point.z, 0.38)
            line(...prev, ...next, '#ffa653', 1.6)
            prev = next
          }
          c.setLineDash([])
          c.lineDashOffset = 0
          const attack = o.type === 'attack' || o.type === 'siege'
          c.strokeStyle = attack ? '#ff8867' : '#ffdf85'
          c.lineWidth = 2
          circle(dx, dy, reduced.matches ? 8 : 8 + 2 * Math.sin(6 * t))
          c.stroke()
        }
      }
      let [a, b] = project(u.x, u.z, 4.5)
      b -= 5
      const label =
        (u.stun > 0 ? '眩' : u.retreat > 0 ? '退' : u.order?.type === 'hold' ? '守' : '') +
        (u.kind === 'carrier'
          ? u.cargo
            ? '返营'
            : u.resource == null
              ? '待命'
              : g.sites[u.resource].kind === 'farm'
                ? '运粮'
                : '伐木'
          : u.name) +
        (u.bonus > 1 ? '↑' : '')
      // Keep touch targets out of the command bar and the chapter banner.
      if (x < -12 || y < -12 || x > W + 12 || y > H + 12) continue
      const half = (c.measureText(localized(label)).width + 12) / 2
      const low = (bounds?.top ?? 0) + 12,
        high = Math.max(low, (bounds?.bottom ?? H) - 12)
      const clampX = (n) => Math.max(half + 3, Math.min(W - half - 3, n))
      const clampY = (n) => Math.max(low, Math.min(high, n))
      const ox = a,
        oy = b
      let best = Infinity
      for (const dy of [0, -23, 23, -46, 46, -69, 69]) {
        for (const dx of [0, -1, 1, -2, 2]) {
          const px = clampX(ox + dx * (half * 2 + 5)),
            py = clampY(oy + dy)
          const conflicts = obstacles.some(
            (p) => Math.abs(px - p.a) < half + p.w / 2 + 3 && Math.abs(py - p.b) < 22,
          )
          const cost = (conflicts ? 1000 : 0) + Math.hypot(px - ox, py - oy) + (py > y - 8 ? 12 : 0)
          if (cost < best) {
            best = cost
            a = px
            b = py
          }
        }
      }
      if (Math.hypot(a - x, b - y) > 29) line(a, b, x, y, '#fff1bb99', 1)
      const w = tag(a, b, label, color[u.s], active, u.hp / u.max)
      pins.push({ x, y, a, b, w, id: u.id })
      obstacles.push({ a, b, w })
    }
  }
  return {
    draw,
    pins,
    sitePins,
    resize() {
      const d = Math.min(2, devicePixelRatio)
      mist.width = innerWidth
      mist.height = innerHeight
      canvas.width = innerWidth * d
      canvas.height = innerHeight * d
      c.setTransform(d, 0, 0, d, 0, 0)
    },
  }
}
