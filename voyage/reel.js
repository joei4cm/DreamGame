import { localized } from '../languages/display.js'
import { cities, place } from './cities.js'
import { transport, vehicles } from './transport.js'
import { guide } from './postcards.js'
import { prepare, expose, shutterTime } from './viewfinder.js'
import { soundtrack } from './music.js'

export const fps = 20
const width = 2040,
  height = 1260
const cream = '#fff2cd',
  golden = '#ffca71',
  red = '#ce442c',
  ink = '#0d3738'
const wrap = (x) => x - width * Math.round(x / width)
const clamp = (x) => Math.min(1, Math.max(0, x))
const ease = (x) => 1 - (1 - clamp(x)) ** 3

export function timeline(movie) {
  const scenes = [{ kind: 'opening', city: movie.start, duration: 3 }]
  let legs = 0
  for (const p of movie.shots) {
    if (p.id === movie.seat) legs++
    scenes.push({ kind: 'visit', city: p.to, p, legs, duration: p.guests ? 3.6 : 2.8 })
  }
  scenes.push({ kind: 'closing', city: movie.end, duration: 4 })
  let frames = 0
  for (const s of scenes) {
    s.start = frames / fps
    s.frames = Math.round(s.duration * fps)
    frames += s.frames
  }
  return { scenes, frames, duration: frames / fps }
}

function canvas(w, h) {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  return el
}
async function image(path) {
  const img = new Image()
  img.src = path
  await img.decode()
  return img
}
function label(c, text, x, y, size, color = cream, max = 1200, serif = false) {
  c.fillStyle = color
  c.font = 'bold ' + size + 'px ' + (serif ? 'Georgia,serif' : 'system-ui,sans-serif')
  c.fillText(localized(text), x, y, max)
}
function box(c, x, y, w, h, r, color) {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  if (color) {
    c.fillStyle = color
    c.fill()
  }
}
function line(c, ax, ay, bx, by, color, w) {
  c.strokeStyle = color
  c.lineWidth = w
  c.lineCap = 'round'
  c.beginPath()
  c.moveTo(ax, ay)
  c.lineTo(bx, by)
  c.stroke()
}
function pin(c, x, y, color) {
  c.fillStyle = color
  c.beginPath()
  c.arc(x, y, 10, 0, Math.PI * 2)
  c.fill()
  c.strokeStyle = cream
  c.lineWidth = 4
  c.stroke()
}

// A crossing at the board seam must leave the map on one edge and enter
// at the opposite edge. Draw adjacent copies around the selected meridian.
function chart(atlas, movie, scene) {
  const visit = scene.kind === 'visit'
  const w = visit ? 464 : 770,
    h = visit ? 348 : 476
  const map = canvas(w, h)
  const c = map.getContext('2d')
  const a = cities[scene.p?.from ?? movie.start],
    b = cities[scene.city]
  const dx = wrap(b.x - a.x),
    dy = b.y - a.y
  const z = visit ? Math.min(0.99, 333 / (Math.abs(dx) || 1), 211 / (Math.abs(dy) || 1)) : w / width
  const mx = visit ? a.x + dx / 2 : width / 2
  const my = visit ? Math.max(h / 2 / z, Math.min(height - h / 2 / z, a.y + dy / 2)) : height / 2
  const x = (u) => w / 2 + (u - mx) * z,
    y = (v) => h / 2 + (v - my) * z
  c.fillStyle = '#b5e3ec'
  c.fillRect(0, 0, w, h)
  for (const delta of [-width, 0, width]) c.drawImage(atlas, x(delta), y(0), width * z, height * z)
  const legs = visit ? scene.legs - Number(scene.p.id === movie.seat) : movie.route.length
  for (const p of movie.route.slice(0, legs)) {
    const u = cities[p.from],
      v = cities[p.to]
    for (const delta of [-width, 0, width]) {
      const sx = x(u.x + delta),
        ex = sx + wrap(v.x - u.x) * z
      line(c, sx, y(u.y), ex, y(v.y), '#fff9e1c2', 7)
      line(c, sx, y(u.y), ex, y(v.y), '#b23b32', 3.5)
      box(c, sx - 4, y(u.y) - 4, 8, 8, 4, ink)
    }
  }
  return { map, ax: x(a.x), ay: y(a.y), bx: x(visit ? a.x + dx : b.x), by: y(b.y) }
}
function background() {
  const base = canvas(1280, 720)
  const c = base.getContext('2d')
  const g = c.createLinearGradient(0, 0, 1270, 720)
  g.addColorStop(0, '#1b5651')
  g.addColorStop(0.58, '#0e383c')
  g.addColorStop(1, '#09232c')
  c.fillStyle = g
  c.fillRect(0, 0, 1280, 720)
  for (let i = -720; i < 1280; i += 8) line(c, i, 0, i + 720, 720, '#ffe1ca08', 1)
  for (let r = 70; r < 650; r += 37) {
    c.beginPath()
    c.arc(1104, 100, r, 0, Math.PI * 2)
    c.strokeStyle = '#ffdc9521'
    c.stroke()
  }
  c.strokeStyle = '#edc68388'
  c.lineWidth = 2
  box(c, 17, 17, 1246, 686, 23)
  c.stroke()
  line(c, 48, 615, 1232, 615, '#ffda9055', 2)
  return base
}
function compose(c, resources, movie, s, t) {
  const { map, ax, ay, bx, by } = resources.chart
  const visit = s.kind === 'visit'
  const opening = s.kind === 'opening'
  const progress = clamp(t / s.duration)
  const x = visit ? 50 : 459,
    y = visit ? 165 : 91
  const p = s.p
  const rider = p?.id ?? movie.seat
  const ride = visit ? transport(p.from, p.to) : 0
  const u = visit ? ease(t / 1.45) : 0
  const vx = ax + (bx - ax) * u,
    vy = ay + (by - ay) * u
  box(c, x - 5, y - 5, map.width + 10, map.height + 10, 16, cream)
  c.save()
  box(c, x, y, map.width, map.height, 12)
  c.clip()
  c.translate(x, y)
  c.drawImage(map, 0, 0)
  if (visit) {
    line(c, ax, ay, vx, vy, cream, 10)
    line(c, ax, ay, vx, vy, red, 6)
  }
  pin(c, ax, ay, ink)
  pin(c, bx, by, red)
  if (visit) {
    c.setLineDash([5, 10])
    line(c, ax, ay, vx, vy, cream, 2)
    c.setLineDash([])
    const py = vy > 91 ? vy - 76 : vy + 6
    c.drawImage(
      resources.riders,
      ride * 160,
      rider * 160,
      160,
      160,
      vx - 39,
      py - 6 * Math.sin(t * 8),
      78,
      78,
    )
  }
  c.restore()
  if (!visit) {
    label(c, 'G L O B E T R O T T E R', 54, 89, 23, golden, 363)
    label(c, opening ? '旅行回忆' : '沿途有你', 50, 182, 70, cream, 380, true)
    label(c, place(movie.start) + '  →  ' + place(movie.end), 54, 249, 33, golden, 369)
    c.drawImage(resources.riders, 0, movie.seat * 160, 160, 160, 78, 254 + 8 * Math.sin(t * 3), 259, 259)
    label(
      c,
      movie.route.length + ' 段路  ·  ' + movie.places + ' 地  ·  ' + movie.shots.length + ' 张留影',
      54,
      557,
      27,
      cream,
      370,
    )
    if (opening) {
      label(
        c,
        '起点   /   ' + guide[movie.start].country + ' · ' + place(movie.start),
        53,
        670,
        31,
        cream,
        570,
      )
      label(c, '♫  ' + guide[s.city].track, 708, 670, 27, golden, 510)
    } else {
      label(
        c,
        '采样改编  ·  N. Brosowsky  CC BY 3.0   /   Frank Wen  CC BY 3.0 US',
        50,
        652,
        23,
        cream,
        1160,
      )
      label(c, '配乐署名与许可   joei4cm.github.io/DreamGame/voyage/MUSIC.md', 50, 684, 22, golden, 1160)
    }
    return
  }
  label(
    c,
    'VOYAGE   /   ' + String(s.index).padStart(2, '0') + '   ·   第 ' + p.round + ' 轮',
    50,
    76,
    24,
    golden,
    445,
  )
  label(
    c,
    p.id === movie.seat ? place(p.from) + '  →  ' + place(p.to) : place(p.to) + '  ·  朋友来了',
    48,
    137,
    45,
    cream,
    460,
    true,
  )
  label(
    c,
    (p.guests ? '同城合影    ·    ' : '') + vehicles[ride] + '   /   ' + guide[p.to].country,
    51,
    575,
    29,
    cream,
    470,
  )
  label(c, '♫   ' + guide[p.to].track, 51, 669, 28, golden, 769)
  label(c, String(s.index) + '  /  ' + movie.shots.length + '     环球旅行家', 913, 669, 26, cream, 302)
  // The final pose uses the exact same shutter time as the album print.
  const author = {
    4: 'Stewart Holmes',
    9: 'Renato Biolcati Rinaldi',
    11: 'Peter Simons',
    13: 'Erik Sjölund',
    62: 'Louie van Bommel',
  }[p.to]
  if (author)
    label(
      c,
      '改编自 Mutopia · ' + author + ' · CC ' + (p.to === 13 ? 'BY' : 'BY-SA') + ' 4.0',
      51,
      602,
      17,
      cream,
      466,
    )
  const slide = ease(t / 0.48)
  const age = clamp((t - 0.18) / 1.42)
  if (!resources.frozen || age < 1) {
    expose(resources.print, p, resources.assets, age * shutterTime, 0.87 + 0.13 * ease(age))
    resources.frozen = age === 1
  }
  if (age < 1) resources.frozen = false
  c.save()
  c.translate(896 + (1 - slide) * 300, 327 + (1 - slide) * 50)
  c.rotate((s.index % 2 ? 1 : -1) * (0.025 + 0.09 * (1 - slide)))
  const size = 660 + 22 * progress
  c.shadowColor = '#001e24a3'
  c.shadowBlur = 18
  c.shadowOffsetY = 11
  c.drawImage(resources.print, -size / 2, -size * 0.374, size, size * 0.748)
  c.restore()
  if (t > 1.6 && t < 1.85) {
    c.fillStyle = 'rgba(255,248,222,' + 0.43 * (1 - (t - 1.6) / 0.25) + ')'
    c.fillRect(0, 0, 1280, 720)
  }
}

export function projector(movie) {
  const plan = timeline(movie),
    base = background()
  const tools = Promise.all([image('atlas.svg'), image('travellers.png')])
  const samples = new Map(),
    cache = new Map()
  async function load(i) {
    const s = plan.scenes[i]
    const [atlas, riders] = await tools
    const assets = s.p ? await prepare(s.p) : null
    const chartLayer = chart(atlas, movie, s)
    return { s: { ...s, index: i }, riders, assets, chart: chartLayer, print: canvas(1000, 748) }
  }
  function scene(i) {
    if (!cache.has(i)) {
      if (cache.size >= 3) cache.delete(cache.keys().next().value)
      cache.set(
        i,
        load(i).catch((e) => {
          cache.delete(i)
          throw e
        }),
      )
    }
    return cache.get(i)
  }
  async function music(layer) {
    const s = layer.s
    if (!layer.audio) {
      const ctx = new OfflineAudioContext(1, Math.round(s.duration * 48000), 48000)
      layer.audio = soundtrack(ctx, samples).excerpt(s.city)
      layer.audio.catch(() => {
        layer.audio = null
      })
    }
    return layer.audio
  }
  function draw(target, layer, t) {
    const c = target.getContext('2d')
    c.drawImage(base, 0, 0)
    compose(c, layer, movie, layer.s, t)
    const fade = clamp(1 - Math.min(t, layer.s.duration - t) / 0.16)
    if (fade) {
      c.fillStyle = 'rgba(7,31,36,' + fade * 0.85 + ')'
      c.fillRect(0, 0, 1280, 720)
    }
  }
  return { ...plan, scene, draw, music }
}
