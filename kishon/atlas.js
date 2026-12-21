import { shade } from './frontier.js'
import { flag } from './battle.js'
import { height, wet, width } from './terrain.js'
import { color } from './effects.js'
// Relief is sampled from the same terrain as the 3D field, not a generic texture.
function relief(chapter, portrait) {
  const canvas = document.createElement('canvas')
  const W = (canvas.width = portrait ? 144 : 240),
    H = (canvas.height = portrait ? 240 : 144)
  const c = canvas.getContext('2d')
  for (let j = 0; j < H; j += 2) {
    for (let i = 0; i < W; i += 2) {
      const x = portrait ? 40 - j / 3 : i / 3 - 40,
        z = portrait ? i / 3 - 24 : j / 3 - 24
      const h = height(chapter, x, z)
      const shade = height(chapter, x - 0.8, z - 0.75) - h
      const l = 24 + h * 4 - shade * 15
      c.fillStyle =
        wet(chapter, x, z) < width(chapter, 0)
          ? '#477e9a'
          : Math.round(h * 5) % 6 === 0
            ? 'hsl(34 23% ' + (l + 6) + '%)'
            : 'hsl(44 16% ' + l + '%)'
      c.fillRect(i, j, 2, 2)
    }
  }
  return canvas
}
export function atlas(canvas, focus, order) {
  let map, index
  const ctx = canvas.getContext('2d')
  canvas.oncontextmenu = (e) => e.preventDefault()
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    locate(e, e.button === 2 ? order : focus)
  }
  canvas.onpointermove = (e) => {
    if (e.buttons === 1) locate(e, focus)
  }
  function locate(e, apply) {
    if (!map) return
    const a = e.offsetX / canvas.clientWidth,
      b = e.offsetY / canvas.clientHeight
    const portrait = map.height > map.width
    apply(portrait ? 40 - b * 80 : a * 80 - 40, portrait ? a * 48 - 24 : b * 48 - 24)
  }
  const mist = document.createElement('canvas'),
    fog = mist.getContext('2d')
  return (g, ids, cx, cz, zoom, span) => {
    if (!canvas.offsetWidth) return
    const portrait = innerWidth < innerHeight
    if (!map || g.chapter !== index || map.height > map.width !== portrait) {
      map = relief((index = g.chapter), portrait)
      mist.width = canvas.width = map.width
      mist.height = canvas.height = map.height
    }
    ctx.drawImage(map, 0, 0)
    const point = ({ x, z }) => (portrait ? [72 + z * 3, 120 - x * 3] : [120 + x * 3, 72 + z * 3])
    if (g.lamps) {
      fog.clearRect(0, 0, map.width, map.height)
      shade(fog, g.lamps, point, 3, portrait, true)
      ctx.drawImage(mist, 0, 0)
    }
    for (const s of [0, 1]) {
      const [x, y] = point(flag(s))
      ctx.strokeStyle = color[s]
      ctx.lineWidth = 2
      ctx.strokeRect(x - 6, y - 6, 12, 12)
    }
    for (const zone of g.mission?.zones || []) {
      ctx.strokeStyle = color[zone.owner] || '#ffc95c'
      ctx.beginPath()
      ctx.arc(...point(zone), zone.r * 3, 0, 2 * Math.PI)
      ctx.stroke()
    }
    for (const p of g.sites) {
      if (!p.hp) continue
      const [x, y] = point(p)
      ctx.fillStyle = color[p.s] || '#f5ce7f'
      ctx.fillRect(x - 4, y - 4, 8, 8)
      ctx.fillStyle = p.kind === 'farm' ? '#ef9620' : p.kind === 'timber' ? '#32744c' : '#2d1b0d'
      ctx.fillRect(x - 2, y - 2, 4, 4)
    }
    for (const u of g.units) {
      if (!u.hp) continue
      ctx.fillStyle = color[u.s]
      ctx.strokeStyle = ids.includes(u.id) ? '#fff5dd' : '#13110d'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.arc(...point(u), 3.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
    }
    const [x, y] = point({ x: cx, z: cz }),
      h = (span / zoom) * 4.2,
      w = ((span / zoom) * 3 * innerWidth) / innerHeight
    ctx.lineWidth = 1
    ctx.strokeStyle = '#fff9'
    ctx.strokeRect(x - w, y - h, 2 * w, 2 * h)
  }
}
