// Landscape painting primitives. Design coordinates run from -256 to +256.
// The same ink, grain and scenery are used by the minimap and the relief.
export const scale = 512
const tau = Math.PI * 2
export const ink = '#392917'
export const straw = '#ffdc85'
export const lime = '#fff3bc'
export const earth = '#995128'
export const tile = '#c7411c'
export const meadow = '#82a438'
export function seed(value) {
  let n = value
  return () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296
}
export function sheet(width = scale) {
  const out = document.createElement('canvas')
  out.width = out.height = width
  return out
}
export function brush(canvas, rand) {
  const c = canvas.getContext('2d')
  c.lineJoin = c.lineCap = 'round'
  function stroke(path, color, width) {
    c.strokeStyle = color
    c.lineWidth = width
    c.stroke(path)
  }
  function mark(shape, color, pen, width) {
    if (color) {
      c.fillStyle = color
      c.fill(shape)
    }
    if (pen && width) stroke(shape, pen, width)
  }
  function draw(path, color, pen = ink, width = 1.8) {
    mark(new Path2D(path), color, pen, width)
  }
  function oval(x, y, rx, ry, color, pen, width = 1.8, angle = 0) {
    const p = new Path2D()
    p.ellipse(x, y, rx, ry, angle, 0, tau)
    mark(p, color, pen, width)
  }
  function at(x, y, s, paint, angle = 0, sy = s) {
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    c.scale(s, sy)
    paint()
    c.restore()
  }
  function grad(x, y, r, ...tones) {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    tones.forEach((tone, i) => g.addColorStop(i / (tones.length - 1), tone))
    return g
  }
  function shade(x, y, w, h, opacity = 0.65) {
    c.save()
    c.globalAlpha *= opacity
    at(x, y, w, () => oval(0, 0, 1, 1, grad(0, 0, 1, '#311b0beb', '#281a0999', '#33211300')), 0, h)
    c.restore()
  }
  function pick(...colors) {
    return colors[Math.floor(rand() * colors.length)]
  }
  return { c, at, grad, shade, oval, draw, rand, pick, stroke }
}
// Continuous multiscale values sampled from coarse grids. Once per session.
let surfaces
function makePaper() {
  const rand = seed(129871)
  const n = 128,
    source = sheet(n),
    ctx = source.getContext('2d')
  const meadow = ctx.createImageData(n, n),
    fibre = ctx.createImageData(n, n)
  const map = new Float32Array(n * n)
  for (const [step, power] of [
    [32, 0.72],
    [16, 0.57],
    [8, 0.36],
    [4, 0.23],
    [2, 0.22],
    [1, 0.17],
  ]) {
    const w = n / step + 1,
      grid = Array.from({ length: w * w }, () => rand() - 0.5)
    for (let y = 0; y < n; y++) {
      const row = ((y / step) | 0) * w,
        v = (y % step) / step,
        t = v * v * (3 - 2 * v)
      for (let x = 0; x < n; x++) {
        const i = row + ((x / step) | 0),
          u = (x % step) / step,
          s = u * u * (3 - 2 * u)
        map[y * n + x] +=
          power *
          ((grid[i] * (1 - s) + grid[i + 1] * s) * (1 - t) +
            (grid[i + w] * (1 - s) + grid[i + w + 1] * s) * t)
      }
    }
  }
  for (let i = 0; i < n * n; i++) {
    const j = i * 4,
      f = map[i],
      light = rand() + rand() - 1
    const p = meadow.data
    p[j] = 148 + f * 73 + light * 13
    p[j + 1] = 188 + f * 41 + light * 9
    p[j + 2] = 89 + f * 31 + light * 18
    p[j + 3] = 255
    const grain = f * 0.3 + light,
      q = fibre.data
    q[j] = grain < 0 ? 55 : 255
    q[j + 1] = grain < 0 ? 34 : 239
    q[j + 2] = grain < 0 ? 23 : 183
    q[j + 3] = Math.abs(grain) * 61
  }
  ctx.putImageData(meadow, 0, 0)
  const texture = sheet(),
    tc = texture.getContext('2d')
  for (let x = 0; x < 512; x += n) for (let y = 0; y < 512; y += n) tc.putImageData(fibre, x, y)
  return { source, texture }
}
export function ground(k, id) {
  if (!surfaces) surfaces = makePaper()
  const { c, oval, grad, rand, pick, at } = k
  at(
    0,
    0,
    1,
    () => c.drawImage(surfaces.source, -256, -256, 512, 512),
    ((id % 4) * Math.PI) / 2,
    id % 3 ? -1 : 1,
  )
  for (let i = 0; i < 82; i++) {
    const x = rand() * 520 - 260,
      y = rand() * 520 - 260,
      r = 26 + rand() * 95
    oval(
      x,
      y,
      r,
      r,
      grad(x, y, r, pick('#f3eb664f', '#67973b73', '#f1dc475e', '#3c754244', '#dddb8888'), '#96b23400'),
    )
  }
  for (let i = 0; i < 750; i++) {
    const x = rand() * 512 - 256,
      y = rand() * 512 - 256,
      r = rand() * 9 + 0.3
    oval(
      x,
      y,
      r,
      r * (0.17 + rand() * 0.4),
      pick('#fff8b026', '#79902632', '#45482616', '#64784116'),
      null,
      0,
      rand() * 2,
    )
  }
  for (let i = 0; i < 235; i++) {
    const x = rand() * 512 - 256,
      y = rand() * 512 - 256
    const count = 2 + Math.floor(rand() * 6),
      color = pick('#50632893', '#78802a99', '#2d51227e', '#7e953688')
    c.beginPath()
    for (let j = 0; j < count; j++) {
      const u = x + rand() * 23,
        v = y + rand() * 11
      c.moveTo(u, v)
      c.lineTo(u + (rand() - 0.5) * 7, v - 1 - rand() * 3.6)
      if (j === 1) oval(u + 2, v, 2 + rand() * 3, 1, '#ffed9185')
    }
    c.strokeStyle = color
    c.lineWidth = 0.7 + rand() * 0.9
    c.stroke()
  }
}
export function finish(k) {
  const { c } = k
  c.drawImage(surfaces.texture, -256, -256)
  c.fillStyle = k.grad(0, 0, 369, '#ffffcd00', '#fffd9300', '#371d0e23')
  c.fillRect(-256, -256, 512, 512)
  c.strokeStyle = '#3d2b1a92'
  c.lineWidth = 2
  c.strokeRect(-256, -256, 512, 512)
  c.strokeStyle = '#ffffd886'
  c.lineWidth = 1.1
  c.strokeRect(-254, -254, 508, 508)
}

function canopy({ draw: p, oval: e, rand, pick }, x, y, r, shade) {
  e(x + 2, y + r * 0.25, r, r * 0.76, shade, '#25350feb', 1.2)
  for (let i = 0; i < 13; i++) {
    const a = rand() * tau,
      t = rand() * r * 0.76
    const u = x + Math.cos(a) * t,
      v = y + Math.sin(a) * t * 0.68
    const color =
      v < y
        ? pick('#c4d94e', '#88ad34', '#ccda5e', '#b8cf3c', '#81ae29')
        : pick('#45752a', '#6c942f', '#365f27', '#4c8329')
    e(u, v, r * (0.2 + rand() * 0.33), r * 0.28, color, i % 3 === 0 ? '#263e21c2' : null, 0.8, rand() * 2)
  }
  p('M' + (x - r * 0.8) + ' ' + (y + r * 0.17) + 'q2 -3 4 -2m2 1q-1 -4 3 -5', null, '#24401d', 1.2)
}
export function tree(k, kind) {
  const { draw: p, oval: e, shade, rand, pick } = k
  const dark = '#2c381c'
  shade(14, 4, 32, 10, 0.75)
  p('M-9 3L-4-2L-2-25L-17-37L0-29L8-39L4-22L4-4L11 2Z', '#845430', ink, 1.5)
  p('M-3 0L0-26', null, '#e2bb6a', 1.4)
  if (kind === 'pine') {
    p(
      'M-1-74Q6-65 7-52L12-44L9-45Q15-38 15-28L24-16L16-18L21-12L3-15L0-12L-7-15L-20-13L-15-19L-21-18Q-8-31-12-34L-16-33L-9-46L-13-45Z',
      '#2e5026',
      dark,
      1.6,
    )
    p('M-1-68L0-56L-5-42L2-46L-4-30L4-33L-2-15L-8-17L-16-16L-11-24L-6-30L-12-34L-6-47Z', '#739437', null)
    for (let j = 0; j < 16; j++) {
      const t = rand(),
        x = (rand() - 0.5) * (12 + 19 * t)
      p(
        'M' + x + ' ' + (-55 + 39 * t) + 'l' + (x < 0 ? -4 : 4) + ' 5',
        null,
        x < 0 ? '#c4c54dc4' : '#183519',
        1.1,
      )
    }
  } else if (kind === 'cypress') {
    p('M-1-83Q10-61 8-39Q16-10 0-9Q-19-17-1-83Z', '#385327', dark, 1.5)
    p('M-2-72Q-9-11-3-20L1-35L0-24L3-38L2-57Z', '#769635', null)
    p('M-3-62L-6-40M-3-42L-5-29', null, '#bbbd47', 1.2)
  } else {
    const green = pick('#447c2b', '#395521', '#354623', '#6f7623')
    canopy(k, -10, -28, 14, green)
    canopy(k, 10, -31, 15, green)
    canopy(k, -2, -44, 16, green)
  }
  for (let i = 0; i < 4; i++) e(rand() * 22 - 12, rand() * 4, 1.5, 1, '#5d6a20')
}
export function crops(k, w, h, vines) {
  const { c, oval: e, draw: p, rand, pick } = k
  c.save()
  const edge = new Path2D()
  edge.moveTo(-w * 0.43, -h * 0.53)
  edge.quadraticCurveTo(-w * 0.15, -h * 0.43, w * 0.44, -h * 0.56)
  edge.lineTo(w * 0.51, h * 0.4)
  edge.quadraticCurveTo(w * 0.24, h * 0.58, -w * 0.51, h * 0.42)
  edge.closePath()
  c.clip(edge)
  c.fillStyle = vines ? '#6d8e37' : '#dcb148'
  c.fillRect(-w, -h, 2 * w, 2 * h)
  for (let j = -h * 0.52; j < h * 0.56; j += vines ? 10 : 6) {
    p(
      'M' + -w * 0.5 + ' ' + j + 'q' + w * 0.45 + ' 6 ' + w + ' -2',
      null,
      vines ? '#495328' : '#b5782b',
      vines ? 5 : 2,
    )
    for (let i = -w * 0.49; i < w * 0.52; i += 3 + rand() * 4) {
      const z = j + 2 - 12 * (i / w) ** 2
      if (vines) {
        e(i, z - 2, 5, 4, pick('#5f772c', '#485926', '#597c23'))
        e(i - 2, z - 4, 3, 1.8, pick('#90af39', '#c3cb4f', '#8aa730'))
        if (rand() < 0.18) e(i, z, 2, 2, '#5c3157')
      } else {
        p('M' + i + ' ' + z + 'l-2 -6', null, pick('#fde785', '#f6d058', '#a9772a'), 1.6)
        e(i - 1, z - 4, 2, 1, '#fdf0b1ae')
      }
    }
  }
  c.restore()
}
export function cottage(k, roof = tile) {
  const { draw: p, oval: e, shade, rand, pick } = k
  shade(9, 1, 37, 11, 0.82)
  p('M-23-21L-8-39L24-28L22-2L-9 2L-23-4Z', '#f6c983', ink, 2)
  p('M-8-23L24-28L22-2L-8 2Z', '#c88a4c', ink, 1.4)
  p('M-8-24L23-29L23-19L-8-15Z', '#7f4225', null)
  p('M-25-19L-14-42L18-45L30-25L-5-20L-15-37L-23-17Z', roof, ink, 2)
  p('M-13-41L16-44L20-38L-9-34Z', '#f19039', null)
  p('M-12-40L17-44', null, '#ffd681', 1.4)
  p('M-9-32L21-36M-8-29L22-33M-6-25L25-30', null, '#7c321e', 1)
  p('M-18-2L-18-11Q-15-16-12-12L-12 0M-3-14L-3-8H0V-14ZM12-16V-10H15V-16Z', '#3e291b', ink, 1)
  p('M-6-18L-6-2M21-20L20-5M-5-4L21-7', null, ink, 1.4)
  e(-16, -21, 2, 3, ink)
  if (rand() < 0.5) p('M4-37L4-50L11-51L11-39Z', pick('#fff1b9', '#e4a65d'), ink, 1.5)
}
export function turret(k, roof = tile) {
  const { draw: p, oval: e, shade } = k
  shade(10, 1, 32, 10)
  p('M-16-3L-16-40L16-40L16-3Q2 5-16-3Z', straw, ink, 2)
  p('M0-39L16-37V-2L2 0Z', '#bd7532', null)
  p('M-16-8L15-8M-12-15L-4-14L-3-20M8-23L16-22M4-29V-17M10-15V-8', null, '#8e502b', 1)
  p('M-16-35Q-1-28 16-34L15-29Q2-23-16-29Z', earth, ink, 1)
  p('M-20-36V-53H20V-36Q0-30-20-36Z', '#f5c36e')
  p('M-5-51H20V-37L-3-34Z', '#c58a45', null)
  for (const x of [-13, -2, 11]) p('M' + x + ' -38v-7q3 -5 5 0v7Z', ink, null)
  p('M-23-49Q-8-64 0-87Q7-67 23-49Q6-44-23-49Z', roof, ink, 2)
  p('M-18-51L-1-79L-6-50Z', roof === tile ? '#f28c3b' : '#9da095', null)
  p('M0-83Q8-61 20-50L9-49Z', '#481c239f', null)
  p('M-2-69L8-69M-14-59L14-59M-18-54L19-54', null, '#5f221888', 1.2)
  e(0, -86, 3, 3, straw, ink, 1.4)
  p('M-8-18V-26M9-16V-22', null, ink, 3)
}
export function arms({ draw: p, oval: e, shade }) {
  shade(5, 4, 49, 34)
  p('M-34-39Q-2-33 34-39L32-5Q31 26 0 39Q-34 26-34-6Z', '#ffe288', ink, 3.5)
  p('M-28-33Q0-27 28-33L26 0Q24 22 0 32Q-28 20-28-2Z', '#134892', ink, 1.8)
  p('M-26-30L0-28V29Q-26 13-26-5Z', '#3679cd', null)
  p('M-6-29H6V-12H26L25-1H6V28L0 31L-6 28V-1H-26V-12H-6Z', '#fff9d2', '#092952', 1)
  e(0, -6, 3, 3, straw)
}
