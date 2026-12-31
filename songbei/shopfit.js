// Shop joinery is placed outside the centre aisle. Stock and patrons live
// inside the same furniture footprints as the collision and plan view.
import { supper } from './socialMotion.js'
export function furniture(put, o) {
  const k = o.kind === '餐桌' ? 0.76 : o.kind === '柜台' ? 0.91 : 1
  return local(
    k === 1 ? put : (type, x, y, z, w, h, d, ...args) => put(type, x, y * k, z, w, h * k, d, ...args),
    o.x,
    o.z,
  )
}
import { local } from './geometry.js'
import { person } from './models.js'
const dark = 0x432824,
  wood = 0x84432b,
  honey = 0xc47e43,
  cream = 0xf7ddb1,
  gold = 0xe2a54f,
  red = 0xbb3120,
  blue = 0x315f66
const goods = [red, 0x364d66, 0x628452, cream, 0xd57423, 0x633a2c]
export function finishShop(put, art, b, objects, t, active, guest, staff, player, subject) {
  const food = b.kind === '饭馆',
    retail = ['商店', '书店', '诊室', '电话局', '阅览室', '邮电所', '卫生所'].includes(b.kind)
  const works = ['车间', '钟表修理', '供热站'].includes(b.kind)
  const publicHall = ['剧场', '影厅', '学校', '候车室', '值班室'].includes(b.kind)
  if (!(food || retail || works || publicHall)) return
  const box = (...v) => put(v[6] === wood ? 'ashwood' : 'box', ...v)
  const theme = food ? 0x913328 : works ? 0x3d5451 : retail ? 0x215356 : 0x5a3131
  // Stained wainscot, recessed glazing with individual lights beyond.
  for (const s of [-1, 1]) {
    if (food || retail) windowLife(put, s, food)
    const x = s * 4.85
    box(x, 0.62, 0, 0.15, 1.23, 7.99, theme)
    for (let i = 0; i < 14; i++) box(x - s * 0.085, 0.62, i * 0.564 - 3.69, 0.04, 1.19, 0.038, dark)
    for (const y of [0.093, 1.23]) box(x, y, 0, 0.22, 0.097, 8, honey)
    for (const z of [-2.1, 1.7]) {
      box(x, 2.12, z, 0.17, 1.78, 2.84, dark)
      put('paneWeather', x - s * 0.139, 2.12, z, 2.65, 1.59, 1, 0xffffff, (-s * Math.PI) / 2)
      for (let j = -2; j <= 2; j++) box(x - s * 0.16, 2.12, z + j * 0.656, 0.075, 1.72, 0.054, wood)
      box(x - s * 0.19, 2.38, z, 0.07, 0.058, 2.75, wood)
      box(x - s * 0.13, 1.29, z, 0.43, 0.085, 2.99, wood)
    }
    const u = 1.53 * s
    box(u, 1.65, -3.59, 0.159, 3.32, 0.254, dark)
    for (const y of [0.18, 2.98, 3.2]) box(u, y, -3.56, 0.25, 0.091, 0.34, gold)
    box(s * 3.19, 3.19, -3.62, 3.21, 0.19, 0.26, wood)
    for (let j = 0; j < 5; j++) box(s * (1.85 + j * 0.65), 3.04, -3.6, 0.17, 0.17, 0.29, honey)
  }
  box(0, 3.63, -3.58, 4.82, 0.865, 0.18, dark)
  box(0, 3.63, -3.49, 4.59, 0.798, 0.034, gold)
  // Scuffed tile joints with alternating coloured inlays.
  if (food || retail) {
    for (let i = 0; i < 12; i++)
      for (let k = 0; k < 10; k++) {
        const x = (i - 5.5) * 0.8,
          z = (k - 4.5) * 0.795
        put('terrazzo', x, 0.004, z, 0.787, 0.009, 0.78, (i + k) % 2 ? 0xac916e : 0xc2ad89)
        if (i === 0 || i === 11 || k === 0 || k === 9) {
          box(x, 0.011, z, 0.327, 0.004, 0.327, theme, Math.PI / 4)
          box(x, 0.014, z, 0.179, 0.004, 0.179, 0xdac69d, Math.PI / 4)
        }
      }
  }
  // Twin suspended lanterns or enamel shades with brass fittings.
  for (const s of [-1, 1]) {
    const x = s * 3.78 + 0.036 * Math.sin(t * 1.2 + s),
      z = -0.32
    put('pole', x, 3.52, z, 0.022, 0.84, 0.022, dark)
    if (food) {
      put('silk', x, 2.958, z, 0.612, 0.677, 0.612, 0xffffff)
      for (const y of [2.664, 3.246]) put('pole', x, y, z, 0.353, 0.082, 0.353, gold)
      for (let i = -2; i <= 2; i++) put('pole', x + i * 0.021, 2.5, z, 0.018, 0.286, 0.019, red)
    } else put('tip', x, 3.095, z, 0.692, 0.38, 0.692, works ? blue : theme)
    put('halo', x, 2.883, z + 0.2, 1.82, 1.82, 1, food ? 0xff6b20 : 0xffca6a)
    put('pool', x, 0.033, z, 4.01, 4.01, 1, 0xf9bb73, 0, 0, -Math.PI / 2)
  }
  for (const o of objects) {
    const p = furniture(put, o),
      block = (...a) => p('box', ...a),
      disk = (...a) => p('pole', ...a)
    if (o.kind === '餐桌') {
      // Cup, vinegar, enamel chopstick jar, sliced garlic and dumplings.
      for (const s of [-1, 1]) {
        disk(0.78 * s, 1.095, 0.452, 0.14, 0.18, 0.14, cream)
        disk(0.78 * s, 1.184, 0.452, 0.116, 0.009, 0.116, 0x854435)
        for (let i = -2; i <= 2; i++)
          p(
            'jiaozi',
            s * 0.61 + 0.12 * Math.sin(i * 1.25),
            1.098,
            0.12 * Math.cos(i * 1.25),
            0.115,
            0.099,
            0.099,
            cream,
            i,
          )
      }
      // Leave clear sight lines across the plate from both aisle seats.
      const side = Math.sign(o.x)
      const jar = -side * 0.79
      disk(jar, 1.14, -0.4, 0.21, 0.29, 0.21, red)
      for (let k = -3; k <= 3; k++)
        block(jar + k * 0.027, 1.379, -0.4 + 0.017 * (k % 2), 0.015, 0.427, 0.015, wood, 0, -k * 0.047)
      disk(jar + side * 0.22, 1.128, -0.387, 0.119, 0.25, 0.119, dark)
      disk(jar + side * 0.22, 1.297, -0.387, 0.066, 0.115, 0.066, gold)
      if (o.x > 0) {
        p('flask', -0.44, 1.002, 0.37, 1, 1, 1, 0xb84515)
        disk(-0.44, 1.16, 0.37, 0.112, 0.09, 0.112, cream)
        disk(-0.44, 1.382, 0.37, 0.051, 0.018, 0.051, gold)
      }
      const talking = guest && guest.id.startsWith('shared') === (side < 0) ? guest : null
      const facing = subject?.request === (side < 0 ? 'shared' : 'skater') ? player?.framing || 0 : 0
      const acting = supper(t, side, talking || (facing > 0.04 ? { jaw: 0 } : null))
      const x = o.x + side * 0.737,
        z = o.z - 0.874
      let heading = -side * 0.135
      if (facing > 0.001) {
        const angle = Math.atan2(player.x - x, player.z - z) - heading
        const turn = Math.max(-1.59, Math.min(1.59, Math.atan2(Math.sin(angle), Math.cos(angle)))) * facing
        heading += turn * 0.35
        acting.turn = acting.turn * (1 - 0.84 * facing) + turn * 0.5
        acting.look = Math.round(turn * 1.79)
        acting.nod -= 0.16 * facing
      }
      person(
        put,
        x,
        z,
        heading,
        3,
        0,
        t,
        true,
        {
          run: 0,
          air: staff,
          gesture: 'dine',
          acting,
        },
        false,
        side > 0 ? 14 : 13,
        null,
        false,
        { dining: acting.sip },
      )
    }
    if (o.kind === '柜台') {
      block(0.51, 1.16, 0.187, 0.71, 0.323, 0.438, 0x333936)
      block(0.51, 1.342, 0.111, 0.63, 0.164, 0.24, 0x585e50)
      block(0.51, 1.364, 0.254, 0.47, 0.095, 0.025, 0x161517)
      for (let j = 0; j < 6; j++)
        block(0.289 + j * 0.09, 1.348, 0.333, 0.06, 0.044, 0.06, j === 5 ? red : cream)
      for (let j = 0; j < 3; j++) block(0.51, 1.334, 0.27, 0.021, 0.046, 0.013, gold, 0, j)
      for (let k = 0; k < 3; k++) {
        const x = -0.235 + k * 0.098
        if (b.kind === '书店') {
          disk(x, 1.135, 0.28, 0.081, 0.268, 0.081, 0xb44b11)
          disk(x, 1.311, 0.28, 0.041, 0.104, 0.041, 0xb44b11)
          disk(x, 1.135, 0.28, 0.083, 0.109, 0.083, cream)
        } else {
          disk(x, 1.083, 0.28, 0.066, 0.161, 0.066, dark)
          disk(x, 1.136, 0.28, 0.068, 0.052, 0.068, gold)
          disk(x, 1.174, 0.28, 0.041, 0.023, 0.041, cream)
        }
      }
      block(-0.72, 1.04, 0.191, 0.65, 0.067, 0.397, cream, -0.073)
      for (let k = -2; k <= 2; k++) block(-0.72, 1.078, 0.19 + k * 0.055, 0.49, 0.01, 0.008, blue, -0.073)
      block(-0.63, 1.102, 0.179, 0.025, 0.026, 0.38, red, 0.51)
    }
    if (o.kind === '灶台') {
      block(0, 0.49, 0, 2.15, 0.93, 1.05, 0x496258)
      for (const s of [-1, 1]) {
        block(s * 0.525, 0.487, 0.54, 1.013, 0.78, 0.054, 0x58756a)
        block(s * 0.145, 0.67, 0.573, 0.165, 0.04, 0.052, gold)
        block(s * 0.468, 1.322, 0, 0.164, 0.065, 0.127, dark)
      }
      disk(0, 1.471, 0, 0.109, 0.063, 0.109, dark)
      disk(0, 1.505, 0, 0.163, 0.026, 0.163, dark)
      // Seasoning shelf, tins and a row of blue-rimmed rice bowls.
      for (const y of [1.73, 2.23]) {
        block(0, y, -0.64, 1.84, 0.047, 0.29, wood)
        for (const s of [-1, 1]) block(0.759 * s, y - 0.151, -0.7, 0.046, 0.281, 0.063, dark)
        for (let k = 0; k < 6; k++) {
          const x = (k - 2.5) * 0.271
          if (k < 3) {
            disk(x, y + 0.161, -0.62, 0.173, 0.28, 0.173, goods[(k + (y > 2 ? 3 : 0)) % 6])
            disk(x, y + 0.31, -0.62, 0.18, 0.031, 0.18, dark)
            disk(x, y + 0.141, -0.62, 0.179, 0.113, 0.179, cream)
          } else
            for (let j = 0; j < k - 1; j++) {
              disk(x, y + 0.062 + j * 0.063, -0.599, 0.224, 0.082, 0.224, cream)
              disk(x, y + 0.099 + j * 0.063, -0.599, 0.226, 0.013, 0.226, blue)
            }
        }
      }
      for (const s of [-1, 1]) block(0.895 * s, 1.632, -0.667, 0.061, 1.311, 0.072, dark)

      for (const s of [-1, 1]) {
        for (let i = 0; i < 4; i++)
          disk(0.729 * s, 1.052 + i * 0.082, 0.085, 0.432, 0.114, 0.432, i % 2 ? cream : 0xf2d5a1)
        disk(0.729 * s, 1.377, 0.085, 0.458, 0.079, 0.458, wood)
      }
      const c = active ? 0.19 : 0.058
      for (let i = 0; i < 5; i++) {
        const f = (i * 0.2 + t * 0.38) % 1
        p('mist', 0.22 * Math.sin(5 * f + t), 1.51 + f * 1.229, 0, c + f * 0.66, c + f * 0.78, 1, cream)
      }
    }
    if (o.kind === '货架' || o.kind === '书架') {
      const w = o.w * 1.92
      for (let i = 0; i < 6; i++) {
        const x = ((i - 2.5) * w) / 6
        block(x, 0.231, 0.426, 0.246, 0.122, 0.024, cream)
        block(x, 0.237, 0.443, 0.153, 0.027, 0.016, red)
        if (i % 2) block(x, 0.11, 0, w / 6, 0.22, 0.692, wood)
      }
    }
  }
}

// Sill, radiator and harvest braids all stay inside the wall margin.
function windowLife(put, side, food) {
  const p = local(put, side * 4.66, side > 0 ? 1.72 : -2.1, (-side * Math.PI) / 2)
  for (const y of [0.31, 0.91]) p('pole', 0, y, 0, 0.057, 2.75, 0.057, 0x9a8873, 0, Math.PI / 2)
  for (let i = -8; i <= 8; i++) {
    p('round', i * 0.137, 0.608, 0.035, 0.118, 0.762, 0.163, i % 2 ? 0xd5c8ae : 0xe6d8bf)
    p('round', i * 0.137, 0.608, 0.115, 0.034, 0.651, 0.027, 0xb39f84)
  }
  p('pole', 1.29, 0.99, 0.019, 0.064, 0.199, 0.064, 0xb3864c)
  p('pole', 1.29, 1.09, 0.019, 0.134, 0.052, 0.134, 0x8b281b)
  const x = side * 0.732
  p('pole', x, 1.44, 0.032, 0.281, 0.222, 0.281, 0x993b24)
  p('pole', x, 1.54, 0.032, 0.326, 0.056, 0.326, 0xd57b40)
  p('pole', x, 1.577, 0.032, 0.27, 0.024, 0.27, 0x432317)
  for (let j = -5; j <= 5; j++) {
    const angle = j * 0.221
    p(
      'ball',
      x + 0.168 * Math.sin(angle),
      1.563 + 0.17 * Math.cos(angle),
      0.039 - 0.081 * Math.sin(j * 3.51),
      0.069,
      0.417 + 0.068 * Math.cos(j * 4),
      0.037,
      j % 2 ? 0x3e752e : 0x608238,
      0.34,
      -angle,
      0.13,
    )
  }
  if (!food) return
  p('pole', -1.16, 2.626, 0.1, 0.015, 0.826, 0.015, 0xb68845)
  for (let j = 0; j < 17; j++) {
    const a = j * 2.38
    const x = -1.16 + 0.071 * Math.cos(a),
      y = 2.89 - j * 0.04,
      z = 0.1 + 0.067 * Math.sin(a)
    if (side > 0) {
      p('ball', x, y, z, 0.087, 0.105, 0.09, j % 2 ? 0xe8c793 : 0xffdeb6)
      p('pole', x, y - 0.056, z, 0.032, 0.035, 0.032, 0xb68c56)
    } else {
      p(
        'tip',
        x,
        y,
        z,
        0.064,
        0.205,
        0.064,
        j % 3 ? 0xb3210f : 0xeb4c0e,
        0,
        Math.PI + 0.41 * Math.cos(a),
        0.31 * Math.sin(a),
      )
      p('pole', x, y + 0.101, z, 0.014, 0.045, 0.014, 0x747641)
    }
  }
}
