import { localized } from '../languages/display.js'
import { guide } from './postcards.js'
import { names } from './landmarks.js'
import { place } from './cities.js'
import { ice, coast, movingSites } from './scenery.js'

// Fixed-size negative. The scene uses travel time, never the rules' random stream.
// Each album entry can be developed again, even if the arrival animation was skipped.
const { sin, cos, PI } = Math,
  tau = 2 * PI
const dry = [20, 21, 22, 23, 24, 25, 49, 72, 73, 74, 75, 78]
const skyline = [6, 9, 19, 21, 25, 36, 37, 38, 39, 44, 51, 56, 60, 62, 66, 80]
const evening = [3, 5, 10, 12, 15, 18, 25, 31, 37, 42, 49, 57, 58, 68, 74, 78]
const flower = [26, 28, 33, 34, 41, 42, 43, 47, 79]
const images = new Map()

// The 8 frames of each moving model occupy a 4 x 2 sheet. Measure the union
// of their silhouettes so a moving branch or horn never changes the framing.
async function load(name) {
  const pic = new Image()
  pic.src = 'stills/' + name + '.png'
  await pic.decode()
  const count = pic.width === pic.height ? 1 : 8,
    n = pic.width / (count === 1 ? 1 : 4)
  const box = document.createElement('canvas')
  box.width = box.height = 100
  const c = box.getContext('2d')
  for (let k = 0; k < count; k++)
    c.drawImage(pic, (k % 4) * n, Math.floor(k / 4) * n, n, n, 0, 0, 100, 100)
  const rgba = c.getImageData(0, 0, 100, 100).data
  let top = 100,
    bottom = 0,
    left = 100,
    right = 0
  for (let j = 0; j < 10000; j++)
    if (rgba[j * 4 + 3] > 30) {
      top = Math.min(top, Math.floor(j / 100))
      bottom = Math.max(bottom, Math.floor(j / 100) + 1)
      left = Math.min(left, j % 100)
      right = Math.max(right, (j % 100) + 1)
    }
  return { pic, n, top, bottom, left, right }
}
function sheet(name) {
  if (!images.has(name)) {
    if (images.size >= 14) images.delete(images.keys().next().value)
    images.set(
      name,
      load(name).catch((e) => {
        images.delete(name)
        throw e
      }),
    )
  }
  return images.get(name)
}
export function prepare(photo) {
  const cast = [photo.id, ...[0, 1, 2, 3, 4, 5].filter((i) => photo.guests & (1 << i))]
  return Promise.all([sheet(photo.to), ...cast.map((i) => sheet('guest' + i))])
}
function ellipse(c, x, y, w, h, color) {
  c.fillStyle = color
  c.beginPath()
  c.ellipse(x, y, w, h, 0, 0, tau)
  c.fill()
}
function polygon(c, col, ...v) {
  c.fillStyle = col
  c.beginPath()
  c.moveTo(v[0], v[1])
  for (let i = 2; i < v.length; i += 2) c.lineTo(v[i], v[i + 1])
  c.closePath()
  c.fill()
}
function gradient(c, y, height, ...colors) {
  const g = c.createLinearGradient(0, y, 0, y + height)
  colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col))
  return g
}
function wave(c, y, t, amplitude, ink, width) {
  c.beginPath()
  for (let x = -10; x < 1000; x += 8)
    c.lineTo(x, y + amplitude * (sin(x * 0.02 + t) + 0.45 * cos(x * 0.039 + t * 1.7)))
  c.strokeStyle = ink
  c.lineWidth = width
  c.stroke()
}
function model(c, m, frame, x, y, width, height) {
  const { pic, n, top, bottom, left, right } = m
  const size = 100 * Math.min(width / (right - left), height / (bottom - top))
  const dx = x - (size * (left + right)) / 200,
    dy = y - (size * bottom) / 100
  c.drawImage(pic, (frame % 4) * n, Math.floor(frame / 4) * n, n, n, dx, dy, size, size)
}
function seed(k) {
  return 0.5 + 0.5 * sin(54.273 * k + cos(k * 1.6) * 28)
}
function cloud(c, x, y, r) {
  c.save()
  c.translate(x, y)
  c.scale(r, r)
  const fill = gradient(c, -48, 58, '#fffef6ec', '#ffffec24')
  for (const [dx, dy, w, h] of [
    [-49, 0, 63, 14],
    [-19, -12, 35, 24],
    [11, -20, 39, 35],
    [49, -8, 30, 19],
    [69, 3, 47, 9],
  ])
    ellipse(c, dx, dy, w, h, fill)
  c.restore()
}
function backdrop(c, shot, t, snow, sunset, desert, sea) {
  const id = shot.to
  const polar = [14, 54, 83, 84].includes(id)
  const sky = polar
    ? ['#132b55', '#4187a2', '#f4efff']
    : sunset
      ? ['#6f7dbe', '#ff9969', '#ffe7a5']
      : snow
        ? ['#5892c6', '#a8d7f6', '#ffeddc']
        : ['#3397c5', '#86deed', '#fff4c7']
  c.fillStyle = gradient(c, 0, 367, ...sky)
  c.fillRect(0, 0, 960, 420)
  const sunX = 120 + seed(shot.round + id) * 231,
    sunY = sunset ? 174 : 112
  const glow = c.createRadialGradient(sunX, sunY, 18, sunX, sunY, 224)
  glow.addColorStop(0, '#fff4a799')
  glow.addColorStop(1, '#fff4a700')
  c.fillStyle = glow
  c.fillRect(0, 0, 640, 400)
  ellipse(c, sunX, sunY, polar ? 27 : 48, polar ? 27 : 48, '#fffbe0')
  if (polar) {
    for (let j = 0; j < 94; j++)
      ellipse(c, seed(j) * 960, seed(j + 7) * 278, 1.5, 1 + sin(t + j), '#fff')
    for (let x = 0; x < 960; x += 4) {
      const y = 114 + 57 * sin(x * 0.009 + t * 0.49) + 31 * cos(x * 0.021 + t * 0.6)
      c.fillStyle = gradient(c, y - 92, 105, '#29d3ef00', '#72ffcc7a', '#7ad9d400')
      c.fillRect(x, y - 92, 4, 105)
    }
  } else {
    for (let j = 0; j < 6; j++)
      cloud(
        c,
        ((j * 217 + t * (4 + j * 1.5) + id * 57) % 1302) - 150,
        65 + seed(j * id + 7) * 166,
        0.48 + seed(j + 3) * 0.68,
      )
    for (let j = 0; j < 5; j++) {
      const x = 44 + j * 56 + ((id * 23 + t * 32) % 1150) - 105,
        y = 154 + 28 * sin(j * 0.8 + t * 0.83)
      const f = 8 * sin(t * 5.7 + j),
        w = 9 + j
      c.beginPath()
      c.moveTo(x - w, y - f)
      c.quadraticCurveTo(x - 3, y - 3, x, y + 4)
      c.quadraticCurveTo(x + 3, y - 3, x + w, y - f)
      c.strokeStyle = '#294254bd'
      c.lineWidth = 2.5
      c.stroke()
    }
  }
  // Two staggered planes of hills and a distant roof line.
  for (let j = 0; j < 2; j++) {
    for (let x = -140; x < 1100; x += 126) {
      const h = (j ? 132 : 192) * (0.37 + seed(x + id + j) * 0.66) * (sea && !snow ? 0.47 : 1)
      const y = 384 - h
      const colors = snow
        ? ['#aac3dc', '#829bb4']
        : sunset
          ? ['#e68a62', '#956072']
          : desert
            ? ['#f1be68', '#d89244']
            : ['#7ac3b3', '#439d94']
      polygon(c, colors[j], x - 193, 380, x, y, x + 239, 388)
      polygon(c, '#413e761f', x, y, x + 239, 388, x + 32, 367, x + 41, y + 0.58 * h)
      if (snow)
        polygon(
          c,
          '#fffaf2d9',
          x - 61,
          y + h * 0.31,
          x,
          y,
          x + 75,
          y + h * 0.31,
          x + 35,
          y + h * 0.24,
          x + 19,
          y + h * 0.37,
          x - 11,
          y + h * 0.2,
        )
    }
  }
  if (!snow && !desert && !sea && !movingSites.includes(id)) {
    const city = skyline.includes(id)
    for (let j = 0; j < 44; j++) {
      const x = j * 24 - 4,
        h = 26 + seed(id + j) * (city ? 146 : 58),
        y = 377 - h
      c.fillStyle = sunset ? '#814c68' : city ? '#337595' : '#498488'
      c.fillRect(x, y, 26, h)
      if (!city) polygon(c, sunset ? '#b55238' : '#b96347', x - 3, y, x + 13, y - 16, x + 29, y)
      for (let row = 0; row < h - 12; row += 15) {
        c.fillStyle = seed(row + j) > 0.5 ? '#ffdf92aa' : '#eaf8fa59'
        c.fillRect(x + 6, y + row + 6, 4, 7)
        c.fillRect(x + 15, y + row + 6, 4, 7)
      }
    }
  }
  if (!sea && id < 82) {
    for (let j = 0; j < 24; j++) {
      const x = j * 44 - 12,
        h = 19 + seed(j + id) * 68
      const color = snow ? '#377585' : desert ? '#89642f' : '#226b5c'
      c.fillStyle = color
      c.fillRect(x, 391 - h, 6, h + 3)
      if (snow) {
        for (let k = 0; k < 3; k++)
          polygon(
            c,
            k % 2 ? '#568f99' : color,
            x,
            372 - h + k * 15,
            x + 32,
            402 - h + k * 21,
            x - 32,
            402 - h + k * 21,
          )
      } else if (!desert || j % 6 === 1)
        ellipse(c, x, 375 - h * 0.47, desert ? 53 : 29, desert ? 13 : h * 0.56, color)
    }
  }
}
function ground(c, id, t, snow, sunset, desert, sea) {
  const colors = sea
    ? sunset
      ? ['#f2b791', '#947cb4', '#144b74']
      : snow
        ? ['#c3e1ed', '#628db5', '#2d647e']
        : ['#79e2e2', '#199fbc', '#055682']
    : snow
      ? ['#fdfefe', '#c0e1ff', '#769fca']
      : desert
        ? ['#ffdf95', '#e6a740', '#9d532c']
        : sunset
          ? ['#d4b952', '#b58343', '#78482e']
          : ['#b2d768', '#74b74b', '#347647']
  c.fillStyle = gradient(c, 357, 258, ...colors)
  c.fillRect(0, 357, 960, 265)
  if (sea) {
    for (let i = 0; i < 8; i++)
      wave(c, 364 + 24 * i, t * 1.8 + i, 2 + i * 0.6, '#d6fffa6e', 1 + i * 0.65)
    for (let j = 0; j < 103; j++) {
      const x = seed(j + 5) * 960,
        y = 364 + seed(8 * j) * 223
      const w = 4 + 16 * (0.5 + 0.5 * cos(t * 3 + j * 81))
      ellipse(c, x + 11 * sin(j + t), y, w, 1.35, j % 3 ? '#ffffe8a4' : '#4ae9eeb0')
    }
    // A sailboat crossing the distant water.
    const x = ((id * 47 + t * 23) % 1170) - 90,
      y = 384 + 3 * sin(t * 3)
    polygon(c, '#6a3124', x - 43, y, x + 47, y, x + 32, y + 10, x - 25, y + 10)
    polygon(c, '#fff8df', x - 4, y - 78, x - 4, y - 5, x - 38, y - 5)
    polygon(c, '#f57040', x + 2, y - 63, x + 36, y - 6, x + 2, y - 6)
    if (![40, 48, 49, 54, 57, 58, 81].includes(id)) {
      ellipse(c, 652, 462, 306, 55, '#45635d')
      ellipse(c, 652, 451, 306, 48, snow ? '#e8f5ff' : '#f5c584')
    }
  } else {
    for (let j = 0; j < 69; j++)
      ellipse(
        c,
        960 * seed(j),
        377 + 236 * seed(8 * j),
        5 + 18 * seed(9 * j),
        1.6 + seed(j) * 2,
        '#fdf6c952',
      )
    if (!snow && !desert && !movingSites.includes(id)) {
      polygon(c, '#edc27c', 481, 366, 526, 366, 906, 612, 282, 612)
      for (let y = 401; y < 592; y += 21) c.fillRect(526 - (y - 366) * 0.77, y, (y - 366) * 2, 3)
    }
  }
  ellipse(c, 644, 466, 218, 29, '#3a373239')
  ellipse(c, 641, 464, 163, 18, '#122a3338')
}
function foreground(c, t, snow, sea, desert, flowers, id) {
  // The little traveller stands on a headland or a patch of native grass.
  ellipse(c, 151, 699, 494, 166, snow ? '#e3f5ff' : sea ? '#f7c877' : desert ? '#ffc764' : '#93bd4d')
  for (const side of [0, 1]) {
    c.save()
    c.translate(side * 960, 610)
    c.scale(side ? -1 : 1, 1)
    for (let i = 0; i < 21; i++) {
      const x = i * 14,
        y = -42 * seed(i + side + id)
      const h = 25 + (210 - x * 0.83) * seed(i + 17 + id)
      const lean = h * (0.18 + seed(i) * 0.47 + sin(t * 2 + i) * 0.045)
      const ink = snow
        ? ['#729aae', '#abced5', '#fcfffa']
        : desert
          ? ['#96582c', '#bd752d', '#f5b847']
          : ['#0e6658', '#158272', '#67aa45']
      c.beginPath()
      c.moveTo(x, 30)
      c.quadraticCurveTo(x - 39, y - h * 0.47, x + lean, y - h)
      c.quadraticCurveTo(x + 45, y - h * 0.41, x + 24, 30)
      c.fillStyle = ink[i % 3]
      c.fill()
      if (i % 4 === 1 && !snow) {
        for (let j = 0; j < 5; j++)
          ellipse(
            c,
            x + lean + 10 * cos((j * tau) / 5),
            y - h + 10 * sin((j * tau) / 5),
            8,
            8,
            flowers ? '#ff91ab' : '#fff3cd',
          )
        ellipse(c, x + lean, y - h, 6, 6, '#ffc041')
      }
    }
    c.restore()
  }
}
export const shutterTime = 1.14
export function expose(canvas, photo, assets, t = shutterTime, zoom = 1, framed = true) {
  const { to: id, round } = photo
  const c = canvas.getContext('2d')
  const snow = ice.includes(id),
    sea = coast.includes(id),
    desert = dry.includes(id)
  const sunset = evening.includes(id) || (!snow && (round + id) % 5 === 0)
  const flowers = flower.includes(id)
  const scale = canvas.width / (framed ? 1000 : 960)
  c.setTransform(scale, 0, 0, scale, 0, 0)
  if (framed) {
    c.fillStyle = '#fff9e8'
    c.fillRect(0, 0, 1000, 748)
    c.translate(20, 20)
  }
  c.save()
  c.beginPath()
  c.rect(0, 0, 960, 600)
  c.clip()
  const time = t + (photo.taken % 1537) * 0.012
  backdrop(c, photo, time, snow, sunset, desert, sea)
  ground(c, id, time, snow, sunset, desert, sea)
  c.save()
  c.translate(635, 469)
  c.scale(zoom, zoom)
  c.translate(-635, -469)
  const frame = movingSites.includes(id) ? Math.floor(time * 7) % 8 : 0
  model(c, assets[0], frame, 635, sea ? 480 : 487, 550, 438)
  c.restore()
  if (sea) {
    for (let j = 0; j < 3; j++) wave(c, 475 + j * 19, time * 2 + j, 4, '#e5ffffae', 3 + j)
  }
  if (id === 59 || id === 57) {
    for (let j = 0; j < 24; j++) {
      const y = (t + j * 0.67) % 1
      ellipse(c, 632 + sin(j) * y * 100, 244 - 155 * y, 3, 4, id === 57 ? '#ffae32' : '#f2ffff')
    }
  }
  if (assets.length > 2) foreground(c, time, snow, sea, desert, flowers, id)
  if (assets.length === 2) {
    const jump = Math.sin(Math.min(t / 0.6, 1) * PI) * 47
    ellipse(c, 267, 551, 155 - jump, 21, '#44282244')
    c.save()
    c.translate(245, 560 - jump)
    c.rotate(0.073 * sin(5 * t + id))
    c.scale(zoom ** 1.8, zoom ** 1.8)
    const pose = (Math.floor(t * 10) + 1 + 2 * ((photo.taken + id) % 4)) % 8
    model(c, assets[1], pose, 0, 0, 388, 383)
    c.restore()
  } else {
    // The landmark remains over their right shoulders. In a large group,
    // stagger two rows so that even six faces stay above the grass.
    const count = assets.length - 1,
      front = count <= 3 ? count : Math.ceil(count / 2)
    for (let i = count - 1; i >= 0; i--) {
      const back = i >= front,
        n = back ? count - front : front
      const size = count === 2 ? 277 : count === 3 ? 205 : count === 4 ? 199 : 171
      const x = (count === 2 ? 311 : 322) + ((i % front) - (n - 1) / 2) * size * 0.94
      const bounce = Math.max(0, Math.sin((t - i * 0.064) * 5)) * 26
      const y = (back ? 552 - size * 0.81 : 560) - bounce
      ellipse(c, x, y - 5, size * 0.39, 12, '#271e2538')
      c.save()
      c.translate(x, y)
      c.rotate(0.056 * sin(5 * t + i + id))
      c.scale(zoom, zoom)
      model(c, assets[i + 1], (Math.floor(t * 10) + i * 3 + photo.taken) % 8, 0, 0, size, size)
      c.restore()
    }
  }
  if (assets.length === 2) foreground(c, time, snow, sea, desert, flowers, id)
  if (snow || flowers || desert) {
    const n = snow ? 110 : flowers ? 41 : 25
    for (let j = 0; j < n; j++) {
      const speed = 32 + seed(j) * 82
      const y = ((seed(j + 4) * 660 + time * speed) % 660) - 30
      const x = ((seed(j + 9) * 1040 + time * 30 + sin(j + time * 1.3) * 48) % 1040) - 40
      const r = 1 + seed(j + 13) ** 2 * 5
      c.save()
      c.translate(x, y)
      c.rotate(t + j)
      ellipse(
        c,
        0,
        0,
        r,
        flowers ? r * 0.44 : r,
        snow ? '#ffffffcd' : flowers ? '#ffbfd5dc' : '#fff1a587',
      )
      c.restore()
    }
  }
  const vignette = c.createRadialGradient(480, 300, 285, 480, 300, 625)
  vignette.addColorStop(0, '#15224900')
  vignette.addColorStop(1, '#10254647')
  c.fillStyle = vignette
  c.fillRect(0, 0, 960, 600)
  c.restore()
  if (!framed) return
  c.textAlign = 'left'
  c.fillStyle = '#153e3c'
  c.font = 'bold 41px serif'
  c.fillText(localized(guide[id].country + ' · ' + place(id)), 18, 663, 690)
  c.fillStyle = '#746345'
  c.font = '26px sans-serif'
  c.fillText(localized(names[id]) + '   /   ' + new Date(photo.taken).toLocaleDateString(document.documentElement.lang), 18, 707, 690)
  c.save()
  c.translate(815, 674)
  c.rotate(-0.084)
  c.strokeStyle = c.fillStyle = '#b7462c'
  c.lineWidth = 3
  c.beginPath()
  c.roundRect(-117, -42, 234, 84, 9)
  c.stroke()
  c.textAlign = 'center'
  c.font = 'bold 21px Georgia'
  c.fillText('GLOBETROTTER', 0, -12)
  c.font = 'bold 32px Georgia'
  c.fillText('Nº ' + String(id).padStart(2, '0') + '  ✦  ' + String(round).padStart(2, '0'), 0, 25)
  c.restore()
}
