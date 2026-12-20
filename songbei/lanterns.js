import { local } from './geometry.js'
import { pins } from './addresses.js'
import { done, ending, tracks, venueFor } from './night.js'
import { person } from './models.js'

const gold = 0xffc35b,
  red = 0xa52e1e,
  iron = 0x262436
const palette = [0xffb54b, 0x65f5da, 0xff5142, 0xffe5ac]
function strand(p, x, h, z, length, t, coloured) {
  const count = Math.ceil(length / 0.47)
  for (let i = 0; i < count; i++) {
    const v = (i + 0.5) / count,
      s = (v - 0.5) * length
    const y = h - 2.6 * v * (1 - v)
    const color = coloured ? palette[(i + Math.floor(t * 2)) % 4] : gold
    p(
      'box',
      x + s,
      y,
      z,
      length / count + 0.02,
      0.023,
      0.027,
      iron,
      0,
      Math.atan((2.6 * (2 * v - 1)) / length),
    )
    p('glow', x + s, y - 0.062, z, 0.087, 0.114, 0.09, color)
    if (i % 2 === 0) p('halo', x + s, y - 0.073, z, 0.66, 0.66, 1, color)
  }
}
function lantern(p, x, y, z, t) {
  const tilt = 0.1 * Math.sin(t * 1.8 + x)
  p('pole', x, y + 0.55, z, 0.029, 0.62, 0.029, iron)
  p('pole', x, y + 0.27, z, 0.29, 0.1, 0.29, gold)
  p('ball', x, y, z, 0.51, 0.55, 0.51, 0xfb3825, 0, tilt)
  for (let i = -1; i <= 1; i++) p('wheel', x, y, z, 0.53, 0.546, 0.25, 0xff8625, i * 1.1, tilt)
  p('pole', x, y - 0.266, z, 0.27, 0.09, 0.27, gold)
  p('pole', x + 0.16 * tilt, y - 0.462, z, 0.076, 0.33, 0.077, 0xe44520, 0, tilt)
  p('halo', x, y, z + 0.26, 1.43, 1.43, 1, 0xfc4211)
}
function band(p, i, t) {
  const wood = 0x96391e
  // Bellows, keys, microphone stands and drumsticks move with the beat.
  if (i === 0 || i === 5) {
    const w = 0.45 + 0.1 * Math.sin(4.62 * t)
    p('box', 0, 1.107, 0.35, w, 0.396, 0.29, iron)
    for (let k = -4; k <= 4; k++) p('box', k * w * 0.109, 1.107, 0.36, 0.018, 0.37, 0.301, 0xffae6a)
    for (const s of [-1, 1])
      p('round', s * (w * 0.5 + 0.078), 1.107, 0.35, 0.167, 0.47, 0.331, wood)
    for (let k = 0; k < 8; k++)
      p('box', w * 0.5 + 0.072, 0.939 + k * 0.047, 0.522, 0.13, 0.04, 0.024, 0xfffbe8)
  } else if (i === 2) {
    p('pole', 0, 0.799, 0.55, 0.618, 0.435, 0.618, wood)
    for (const y of [0.597, 1.008]) p('pole', 0, y, 0.55, 0.63, 0.046, 0.63, 0xe9d0a4)
    for (const s of [-1, 1])
      p(
        'pole',
        s * 0.19,
        1.19,
        0.44,
        0.029,
        0.518,
        0.029,
        gold,
        0,
        s * 0.44,
        1.34 + s * 0.49 * Math.cos(t * 7),
      )
  } else {
    p('pole', 0, 0.789, 0.415, 0.042, 1.58, 0.042, iron)
    p('pole', 0, 0.08, 0.415, 0.408, 0.044, 0.408, iron)
    p('pole', 0, 1.491, 0.415, 0.098, 0.31, 0.098, iron, 0, 0, 1.22)
    p('ball', 0, 1.54, 0.293, 0.152, 0.152, 0.164, 0xced7dd)
  }
}
function shop(p, sign, title, id, t) {
  const c = id === 'table' ? red : id === 'print' ? 0x455954 : 0x204873
  p('box', 0, 1.55, 0, 2.18, 1.21, 0.1, iron)
  for (let i = -1; i <= 1; i++) {
    p('box', i * 0.64, 1.56, 0.072, 0.58, 0.94, 0.044, 0xffebb9, 0, i * 0.07)
    for (let j = 0; j < 4; j++) p('box', i * 0.64, 1.53 - j * 0.1, 0.116, 0.41, 0.029, 0.035, iron)
    p('box', i * 0.64, 1.863, 0.103, 0.39, 0.17, 0.031, jacket(i))
  }
  function jacket(i) {
    return [0x9b4528, 0x2d5861, 0x624858][i + 1]
  }
  for (const s of [-1, 1]) p('pole', s * 1.13, 1.24, 0, 0.07, 2.48, 0.07, iron)
  p('box', 0, 2.49, 0.04, 2.53, 0.124, 0.8, c)
  p('box', 0, 2.57, 0.062, 2.56, 0.069, 0.792, 0xcad8e6)
  sign(p, title, 0, 2.242, 0.144, 2.17, 0.474, id === 'table' ? '#a92d1d' : '#173552', '#ffdd92')
  p('pool', 0, 0.05, 0.48, 4, 2.4, 1, 0xff833e, 0, 0, -Math.PI / 2)
  if (id === 'lamp') {
    p('star', 0, 1.54, 0.18, 1.07, 1.07, 0.08, gold)
    p('halo', 0, 1.55, 0.21, 2.45, 2.45, 1, gold)
  } else if (id === 'table') {
    p('box', 0, 0.534, 0.12, 2.3, 0.85, 0.688, c)
    p('box', 0, 0.989, 0.099, 2.424, 0.09, 0.85, 0xc47f3f)
    for (const side of [-1, 1]) {
      p('wheel', side * 0.745, 0.295, 0.5, 0.572, 0.572, 0.66, iron)
      p('pole', side * 0.48, 1.169, 0.19, 0.71, 0.289, 0.71, 0xd59e59)
      p('pole', side * 0.48, 1.312, 0.19, 0.65, 0.017, 0.65, 0xe3c795)
      for (let j = 0; j < 5; j++) {
        const a = j * 1.257,
          k = (t * 0.56 + j * 0.2) % 1
        p(
          'ball',
          side * 0.48 + 0.2 * Math.sin(a),
          1.34,
          0.19 + 0.17 * Math.cos(a),
          0.199,
          0.127,
          0.156,
          0xffecc4,
          a,
        )
        p(
          'mist',
          side * 0.48 + Math.sin(t + a) * 0.14,
          1.372 + k,
          0.3,
          0.12 + 0.37 * k,
          0.22 + 0.46 * k,
          1,
          0xb3ccdb,
        )
      }
    }
  } else if (id === 'song') {
    p('round', 0, 1.42, 0.16, 1.92, 0.79, 0.27, iron)
    for (const side of [-1, 1]) {
      p('wheel', side * 0.584, 1.45, 0.31, 0.517, 0.517, 0.398, 0xb2c4cb)
      p('pole', side * 0.584, 1.45, 0.31, 0.33, 0.075, 0.33, 0x454553, 0, 0, 1.57)
    }
    for (let i = -3; i <= 3; i++)
      p('glow', 0.077 * i, 1.454, 0.322, 0.051, 0.218 + 0.172 * Math.sin(t * 6 + i), 0.03, gold)
  }
}
export function lanterns(g, put, sign, t, menu, day) {
  const near = (pin) => Math.hypot(pin.x - g.x, pin.z - g.z) < 39
  if (!menu) {
    for (const track of tracks) {
      const pin = pins[venueFor(g, track.id)],
        e = ending(g, track.id)
      if (!near(pin)) continue
      const angle = pin.z === 9 || pin.z === -31 ? Math.PI : 0
      const p = local(put, pin.frontX, pin.z, angle)
      if (e == null) {
        if (g.duty?.phase !== 'chase') {
          lantern(p, 2.38, 2.32, -1.46, t)
          p('box', 2.38, 3.136, -2.14, 0.075, 0.09, 1.47, iron)
          sign(p, '夜 话', 2.38, 1.56, -1.45, 0.86, 0.339, '#80251f', '#ffdf8b')
        }
      } else {
        const booth = local(p, -2.66, -2.2)
        shop(booth, sign, track.ends[e][6], track.id, t)
        strand(p, 0, 3.73, -0.76, 7.81, t, false)
      }
    }
  }
  const count = menu ? 0 : done(g).length
  if (!menu && !near(pins[0])) return
  const p = local(put, 16, -9)
  const live = !menu && g.night?.show != null
  if (!menu && count === 0) return
  strand(p, 0, 5.1, 0.43, 16, t, live)
  for (const side of [-1, 1]) {
    p('pole', side * 8, 2.65, 0.43, 0.078, 5.3, 0.078, iron)
    for (let i = 0; i < 3; i++) lantern(p, side * (7.94 - i * 1.16), 4.11 - i * 0.166, 0.43, t)
  }
  if (count >= 3) {
    sign(
      p,
      live ? (g.night.show ? '街 坊 合 影' : '夜 班 返 场') : '等 你 返 场',
      0,
      3.12,
      0.47,
      3.33,
      0.55,
      '#8c2625',
      '#ffefa3',
    )
    for (let i = 0; i < count; i++)
      p('star', (i - (count - 1) * 0.5) * 0.491, 2.612, 0.46, 0.31, 0.31, 0.049, gold)
  }
  if (!live) return
  for (let i = 0; i < count + (count === 5 ? 1 : 0); i++) {
    const x = (i % 2 === 0 ? -1 : 1) * (2.36 + Math.floor(i / 2) * 1.23)
    const heading = g.night.show ? 0 : -Math.sign(x) * 0.37
    person(
      p,
      x,
      -0.62,
      heading,
      3 + (i % 3),
      t * 5 + i,
      t,
      true,
      g.night.show ? 0 : 0.18,
      false,
      i + 3,
    )
    if (!g.night.show) band(local(p, x, -0.62, heading), i, t)
    p('pool', x, 0.063, -0.62, 2, 2.4, 1, palette[i % 4], 0, 0, -Math.PI / 2)
  }
  if (day > 0.7) return
  for (let i = 0; i < 3; i++) {
    const a = (t * 0.46 + i * 0.33) % 1
    const color = palette[(i + Math.floor(t * 0.46)) % 4]
    for (let j = 0; j < 26; j++) {
      const angle = j * 2.4,
        r = (1.2 + (j % 3) * 0.5) * Math.sqrt(a),
        sz = 0.098 * (1 - a)
      p(
        'glow',
        (i - 1) * 4.1 + Math.cos(angle) * r,
        6.34 + Math.sin(angle) * r - 1.6 * a * a,
        0.77,
        sz,
        sz * 1.6,
        sz,
        color,
        0,
        angle,
      )
    }
  }
}
