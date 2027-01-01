import { designFor, dressRoom } from './roomDesign.js'
import { attention } from './socialMotion.js'
import { shopGlass } from './shopGlass.js'
import { conditions, doorstep } from './climate.js'
import { roomFinishes } from './surfaces.js'
import { liveFixtures } from './shopRoutine.js'
import { visitor } from './visitor.js'
import { roomSpeaker, followRoom, pickMark, roomLabels, paintMarks } from './shopLens.js'
import { finishShop, furniture } from './shopfit.js'
import { daylight } from './clock.js'
import { roomPerformance } from './speech.js'
import { machine, instrumentWall } from './machinery.js'
import { layout, occupants } from './decor.js'
import { homeRoom } from './living.js'
import { identity } from './life.js'
import * as T from 'three'
import { batch } from './geometry.js'
import { buildings } from './addresses.js'
import { roomOf } from './rooms.js'
import { person, proprietor } from './models.js'

const ink = 0x25212b,
  oak = 0x813d23,
  brass = 0xe29b45,
  cream = 0xffe0a8,
  paper = 0xfff3cf,
  red = 0xac261e,
  steel = 0x87949a,
  jade = 0x20615c
const inventory = [red, brass, steel, paper, jade, 0xdb5626]
const pi = Math.PI
function furnish(put, sign, obj, b, t, on, minutes) {
  const p = furniture(put, obj)
  const block = (...args) =>
    p(args[6] === oak || args[6] === 0xb16b39 || args[6] === 0xb47642 ? 'ashwood' : 'box', ...args)
  const round = (...args) => p('round', ...args)
  const pipe = (...args) => p('pole', ...args)
  const label = (s, x, y, z, w, h, bg = '#88301c') => sign(p, s, x, y, z, w, h, bg, '#fff4bc')
  const watch = designFor(b).family === '表行'
  const type = watch
    ? ({ 油桶: '修表台', 轮胎: '表柜', 工具墙: '钟墙', 机床: '座钟' }[obj.kind] ?? obj.kind)
    : obj.kind
  p('shade', 0, 0.028, 0, obj.w * 3.07, obj.l * 3.16, 1, 0x281626, 0, 0, -pi / 2)
  function desk(w = 2.21, d = 1.13) {
    for (const s of [-1, 1])
      for (const u of [-1, 1]) block((w / 2 - 0.14) * s, 0.468, (d / 2 - 0.125) * u, 0.116, 0.94, 0.116, oak)
    block(0, 0.936, 0, w, 0.128, d, 0xb16b39)
    block(0, 0.838, 0, w - 0.061, 0.09, d - 0.067, oak)
  }
  function steam(x, y, z, scale = 1) {
    for (let i = 0; i < 4; i++) {
      const f = (t * 0.61 + i * 0.25) % 1
      p(
        'mist',
        x + 0.119 * Math.sin(t + f * 4),
        y + 0.938 * f * scale,
        z,
        (0.47 + f * 0.45) * scale,
        0.62 * scale,
        1,
        paper,
      )
    }
  }
  function bottle(x, y, z, c) {
    pipe(x, y + 0.212, z, 0.156, 0.414, 0.156, c)
    pipe(x, y + 0.458, z, 0.078, 0.144, 0.078, c)
    pipe(x, y + 0.265, z, 0.161, 0.138, 0.161, cream)
    pipe(x, y + 0.541, z, 0.086, 0.035, 0.086, red)
  }
  if (b.gate && obj.w > 2) return instrumentWall(p, b.stamp, on, t)
  switch (type) {
    case '君子兰':
      pipe(0, 0.32, 0, 0.68, 0.64, 0.68, 0xb44b28)
      pipe(0, 0.6, 0, 0.79, 0.13, 0.79, 0xe48545)
      for (let i = 0; i < 10; i++) {
        const a = (2 * pi * i) / 10
        p(
          'ball',
          0.3 * Math.cos(a),
          0.94,
          0.25 * Math.sin(a),
          0.18,
          0.98,
          0.17,
          i % 2 ? 0x428349 : 0x296043,
          -a,
          -0.77,
        )
        p('ball', 0.19 * Math.cos(a), 1.42, 0.19 * Math.sin(a), 0.23, 0.25, 0.22, i % 2 ? 0xffaa23 : 0xf04b24)
      }
      break
    case '落地灯':
      pipe(0, 0.08, 0, 0.8, 0.12, 0.8, ink)
      pipe(0, 0.9, 0, 0.067, 1.66, 0.067, brass)
      p('glow', 0, 1.8, 0, 0.83, 0.68, 0.83, 0xffc959)
      p('halo', 0, 1.73, 0.18, 3.4, 3.4, 1, 0xff9f18)
      p('pool', 0, 0.05, 0, 3.8, 3.8, 1, 0xf7ac35, 0, 0, -pi / 2)
      break
    case '金鱼缸':
      block(0, 0.45, 0, 1.24, 0.9, 0.78, oak)
      block(0, 1.25, -0.15, 1.23, 0.79, 0.53, 0x388891)
      for (const y of [0.87, 1.65]) block(0, y, 0, 1.32, 0.085, 0.86, brass)
      for (let i = 0; i < 2; i++) {
        const a = t * 1.4 + pi * i,
          x = 0.34 * Math.sin(a),
          y = 1.08 + i * 0.28 + 0.053 * Math.sin(3 * t)
        p('ball', x, y, 0.23, 0.31, 0.17, 0.15, i ? 0xff7729 : 0xffb81c)
        p('tip', x - 0.16 * Math.cos(a), y, 0.23, 0.19, 0.22, 0.12, red, 0, pi / 2)
        for (let j = 0; j < 4; j++)
          p('ball', i ? 0.45 : -0.45, 1 + ((t * 0.36 + j / 4) % 1) * 0.55, 0.18, 0.04, 0.04, 0.04, paper)
      }
      break
    case '小电视':
      block(0, 0.36, 0, 1.29, 0.72, 0.74, oak)
      round(0, 1.2, 0, 1.32, 0.98, 0.83, ink)
      round(-0.11, 1.2, 0.42, 0.92, 0.73, 0.08, 0x518492)
      for (let i = 0; i < 3; i++)
        p('glow', -0.11, 1.16 + 0.21 * Math.sin(t * 2 + i), 0.468, 0.85, 0.039, 0.02, 0x9af2df)
      for (const s of [-1, 1]) pipe(s * 0.18, 1.9, 0, 0.024, 0.64, 0.024, steel, 0, -s * 0.6)
      break
    case '积木箱':
      block(0, 0.21, -0.12, 1.27, 0.42, 0.6, brass)
      for (let i = 0; i < 8; i++)
        block(
          (i % 4) * 0.29 - 0.43,
          0.55 + (i > 3 ? 0.23 : 0),
          -0.13,
          0.26,
          0.26,
          0.26,
          inventory[i % 6],
          i * 0.17,
        )
      for (let i = -1; i <= 1; i++) round(i * 0.34, 0.14, 0.36, 0.31, 0.22, 0.2, inventory[1 + i])
      break
    case '幕布':
      block(0, 1.997, 0, 5.28, 2.775, 0.248, ink)
      p('glow', 0, 2, 0.137, 4.494, 2.404, 0.025, on ? 0xffe5a3 : 0x758ba1)
      if (on) {
        // Passing night train on the screen, a separate layer behind the travelling curtains.
        p('glow', 1.21, 2.521, 0.171, 0.5, 0.5, 0.047, 0xff7838, 0, pi / 4)
        for (let i = -7; i <= 7; i++) {
          const h = 0.25 + 0.224 * (1 + Math.cos(i * 3))
          block(i * 0.287, 1.392 + h * 0.5, 0.171, 0.288, h, 0.038, 0x536279)
          if (i % 3 === 0) block(i * 0.287, 1.82, 0.176, 0.105, 0.97, 0.034, 0x536279)
        }
        block(0, 1.003, 0.182, 4.407, 0.22, 0.032, 0x584136)
        for (let i = 0; i < 7; i++) {
          const x = ((t * 0.759 + i * 0.612) % 4.284) - 2.142
          block(x, 1.278, 0.213, 0.576, 0.357, 0.041, ink)
          for (let k = -1; k <= 1; k++) p('glow', x + k * 0.168, 1.317, 0.24, 0.098, 0.088, 0.015, 0xffcf79)
          for (const s of [-1, 1]) block(x + s * 0.167, 1.088, 0.231, 0.119, 0.121, 0.039, ink, 0, t * 2.842)
        }
        label('松 北 记 忆', -0.34, 2.631, 0.225, 2.075, 0.542, '#292939')
      } else {
        label('今 晚 放 映', 0, 2.006, 0.204, 1.844, 0.413, '#332a30')
      }
      for (const s of [-1, 1])
        for (let i = 0; i < (on ? 2 : 5); i++)
          pipe(s * (2.76 - i * 0.263), 1.87, 0.272, 0.341, 3.521, 0.346, i % 2 ? red : 0x841918)
      block(0, 0.226, 0.134, 5.635, 0.452, 0.62, oak)
      break
    case '沙发': {
      if (designFor(b).family === '宿舍') {
        // Two-seat wooden bench with an enamel basin, towel and a thermos.
        for (let i = 0; i < 5; i++) block(0, 0.573, i * 0.166 - 0.35, 2.48, 0.074, 0.15, 0xad673a)
        for (const x of [-0.98, 0.98])
          for (const z of [-0.32, 0.32]) block(x, 0.293, z, 0.112, 0.582, 0.106, oak)
        for (const x of [-1.12, 1.12]) block(x, 0.786, -0.4, 0.074, 0.921, 0.073, oak)
        for (let j = 0; j < 3; j++) block(0, 0.826 + j * 0.153, -0.4, 2.434, 0.122, 0.067, 0xb47044)
        pipe(-0.61, 0.726, 0.027, 0.653, 0.216, 0.653, paper)
        pipe(-0.61, 0.838, 0.027, 0.697, 0.033, 0.697, 0x284577)
        pipe(-0.61, 0.859, 0.027, 0.631, 0.015, 0.631, 0x99c7bd)
        for (let i = -2; i <= 2; i++)
          block(0.1 + i * 0.102, 0.433, 0.409, 0.094, 0.56, 0.035, i % 2 ? 0x547a75 : paper)
        pipe(0.82, 0.943, 0, 0.327, 0.678, 0.327, red)
        for (const y of [0.637, 1.231]) pipe(0.82, y, 0, 0.345, 0.061, 0.345, steel)
        pipe(0.82, 1.3, 0, 0.186, 0.086, 0.186, cream)
      } else {
        const hue = [jade, 0x7f372c, 0x33516c, 0x655237][b.key % 4]
        for (const x of [-1.1, 1.1])
          for (const z of [-0.534, 0.534]) block(x, 0.128, z, 0.152, 0.256, 0.151, oak)
        round(0, 0.347, 0, 2.57, 0.364, 1.325, hue)
        for (const dir of [-1, 1]) {
          round(dir * 0.548, 0.61, 0, 1.084, 0.239, 1.226, hue)
          round(dir * 0.548, 1.01, -0.491, 1.089, 0.917, 0.301, hue)
          for (const dx of [-0.23, 0.23])
            pipe(dir * 0.548 + dx, 1.075, -0.343, 0.057, 0.038, 0.057, brass, 0, 0, pi / 2)
          round(dir * 1.196, 0.724, 0, 0.297, 0.536, 1.291, hue)
          round(dir * 1.197, 1.003, 0, 0.289, 0.083, 0.619, cream)
          round(dir * 0.752, 0.967, -0.122, 0.522, 0.521, 0.223, dir > 0 ? brass : 0x9d4031, 0, dir * 0.227)
        }
      }
      break
    }
    case '长椅':
    case '座椅':
      for (let j = 0; j < (type === '座椅' ? 2 : 1); j++) {
        const z = j * 1.06 - 0.478,
          c = type === '长椅' ? 0xb66a32 : red
        for (let i = -1; i <= 1; i++) {
          block(i * 0.871, 0.258, z, 0.625, 0.488, 0.579, ink)
          round(i * 0.871, 0.539, z, 0.836, 0.243, 0.812, c)
          round(i * 0.871, 0.931, z + (type === '座椅' ? 0.322 : -0.322), 0.856, 0.848, 0.213, c)
          block(i * 0.871 + 0.407, 0.673, z, 0.076, 0.177, 0.722, oak)
        }
      }
      break
    case '窗户':
    case '黑板':
    case '菜牌':
    case '时刻表':
      if (type === '窗户') {
        for (const x of [-1.166, 1.166]) p('paneWeather', x, 2, 0.067, 2.316, 2.36, 1, 0xffffff)
        for (const x of [-2.389, 2.389])
          for (let i = 0; i < 3; i++) pipe(x + i * 0.224, 1.889, 0.19, 0.306, 3.2, 0.275, red)
      } else {
        const cafe = type === '菜牌'
        const width = cafe ? 3.92 : 5.22,
          gap = cafe ? 0.475 : 0.745,
          top = cafe ? 2.77 : 2.736
        block(0, top - gap, 0, width, gap * 3 + 0.25, 0.22, oak)
        if (cafe) {
          p(b.key === 39 ? 'slate' : 'noodle', 0, top - gap, 0.116, width - 0.17, 1.486, 1, paper)
          for (const x of [-1.745, 1.745]) {
            pipe(x, 3.12, -0.016, 0.018, 0.35, 0.018, ink)
            for (const y of [1.585, 3.007]) p('ball', x, y, 0.134, 0.039, 0.039, 0.02, brass)
          }
          block(0, 1.49, 0.154, width, 0.079, 0.16, oak)
          block(-0.99, 1.564, 0.171, 0.226, 0.075, 0.086, ink)
          block(-0.693, 1.542, 0.193, 0.123, 0.024, 0.025, paper, 0.23)
          break
        }
        const lines =
          type === '黑板'
            ? ['一 九 九 六　冬', '好好学习　天天向上', '值日生　小林　小燕']
            : ['松 北　发 车 表', '北岗  20:10　工农  20:40', '南站  21:20　末班  22:00']
        lines.forEach((s, j) => label(s, 0, top - gap * j, 0.149, width - 0.25, gap - 0.053, '#173d36'))
      }
      break
    case '病床':
    case '床铺': {
      const bunk = designFor(b).family === '宿舍',
        hospital = type === '病床'
      const frame = bunk ? 0x304439 : hospital ? steel : oak
      const height = bunk ? 2.45 : hospital ? 1.24 : 1.16
      for (const x of [-1.25, 1.25])
        for (const z of [-0.744, 0.744]) {
          pipe(x, height * 0.5, z, 0.082, height, 0.082, frame)
          round(x, height, z, 0.118, 0.11, 0.118, frame)
        }
      for (const y of bunk ? [0.47, 1.798] : [0.632]) {
        block(0, y, 0, 2.628, 0.156, 1.563, frame)
        round(0, y + 0.173, 0, 2.548, 0.209, 1.524, paper)
        round(-0.906, y + 0.342, 0, 0.558, 0.191, 1.124, cream)
        const hue = hospital
          ? 0x7cb8ba
          : bunk
            ? y > 1
              ? 0x456251
              : 0x416187
            : [0x913849, 0x276485, 0x466358][b.key % 3]
        round(0.391, y + 0.326, 0, 1.711, 0.182, 1.592, hue)
        round(-0.376, y + 0.399, 0, 0.223, 0.117, 1.533, paper)
        for (let i = 0; i < 7; i++) {
          const x = -0.149 + i * 0.21
          block(x, y + 0.418, 0, 0.023, 0.009, 1.453, cream)
          block(x, y + 0.305, 0.797, 0.023, 0.107, 0.01, cream)
        }
        for (let k = -2; k <= 2; k++)
          block(0.48, y + 0.422, 0.265 * k, 1.369, 0.008, 0.028, hospital ? paper : brass)
        for (const s of [-1, 1]) {
          block(s * 1.25, y + 0.521, 0, 0.078, 0.083, 1.542, frame)
          for (let k = -3; k <= 3; k++) pipe(s * 1.25, y + 0.272, k * 0.201, 0.038, 0.489, 0.038, frame)
        }
      }
      if (bunk) {
        for (const x of [0.617, 1.077]) pipe(x, 1.02, 0.854, 0.053, 2.04, 0.053, frame)
        for (let k = 1; k < 7; k++) block(0.852, k * 0.29, 0.854, 0.47, 0.052, 0.069, frame)
        block(-0.425, 2.326, 0.745, 1.622, 0.079, 0.07, frame)
      }
      break
    }
    case '书架':
    case '药柜':
    case '货架':
    case '档案柜':
    case '工具墙': {
      const w = obj.w * 1.92,
        h = obj.w > 2 ? 3.12 : 1.944,
        n = Math.floor(w / 0.331),
        levels = h > 2 ? 4 : 2
      block(0, h / 2, -0.23, w, h, 0.291, 0x583021)
      for (const s of [-1, 1]) block((w / 2) * s, h / 2, 0, 0.083, h, 0.811, oak)
      for (let j = 0; j <= levels; j++) {
        const y = 0.242 + (j * (h - 0.23)) / levels
        block(0, y, 0, w, 0.085, 0.826, 0xb47642)
        if (j === levels) break
        for (let i = 0; i < n; i++) {
          const x = w * ((i + 0.5) / n - 0.5),
            c = inventory[(i * 5 + j + b.key) % 6]
          if (type === '药柜' || type === '档案柜') {
            block(x, y + 0.349, 0, 0.31, 0.579, 0.547, type === '药柜' ? 0x996340 : jade)
            block(x, y + 0.361, 0.299, 0.176, 0.085, 0.06, paper)
          } else if (type === '货架') {
            if ((i >> 2) % 3 === j % 3 || (obj.w < 2 && j === 0)) bottle(x, y + 0.043, 0.173, c)
            else if (((i >> 2) + j) % 2) {
              for (let a = 0; a < 2; a++) {
                const cy = y + 0.166 + a * 0.241
                pipe(x, cy, 0.168, 0.244, 0.237, 0.244, i % 2 ? red : jade)
                pipe(x, cy + 0.112, 0.168, 0.248, 0.019, 0.248, brass)
                pipe(x, cy, 0.168, 0.247, 0.077, 0.247, paper)
              }
            } else {
              const tall = 0.31 + (i % 3) * 0.067
              block(x, y + 0.043 + tall / 2, 0.128, 0.276, tall, 0.401, c)
              block(x, y + 0.15, 0.331, 0.249, 0.065, 0.012, cream)
              block(x, y + 0.23, 0.337, 0.068, 0.068, 0.012, brass, 0, pi / 4)
            }
          } else if (type === '工具墙') {
            const size = (i % 4) * 0.046
            if (j === 0 || i > 11) {
              const h = 0.39 + size
              block(x, y + 0.044 + h / 2, 0.092, 0.292, h, 0.416, i % 2 ? 0x405653 : 0x57473a)
              block(x, y + 0.242, 0.304, 0.105, 0.043, 0.046, brass)
              block(x, y + 0.323, 0.302, 0.174, 0.081, 0.026, cream)
            } else if (j === 1) {
              p('wheel', x, y + 0.538, 0.067, 0.116 + size, 0.116 + size, 0.092, steel)
              block(x, y + 0.313, 0.067, 0.049, 0.392, 0.043, steel)
              block(x, y + 0.162, 0.067, 0.078, 0.184, 0.078, red)
            } else if (j === 2) {
              block(x, y + 0.371, 0.123, 0.061, 0.343 + size, 0.046, oak)
              block(x, y + 0.533 + size * 0.5, 0.121, 0.219, 0.091, 0.097, steel)
            } else if (i % 2 === 0) {
              p('wheel', x + 0.139, y + 0.365, 0.112, 0.514, 0.514, 0.32, ink)
              p('wheel', x + 0.139, y + 0.365, 0.172, 0.422, 0.421, 0.283, oak)
            }
          } else {
            block(x, y + 0.295, 0.097, 0.296, 0.48 + (i % 3) * 0.081, 0.519, c)
            block(x, y + 0.184, 0.362, 0.209, 0.055, 0.026, cream)
          }
        }
      }
      break
    }
    case '柜台':
    case '课桌':
    case '餐桌':
      desk(2.467, 1.407)
      if (type === '课桌') {
        for (const side of [-1, 1]) {
          block(0.59 * side, 1.028, 0.13, 0.66, 0.058, 0.71, paper)
          block(0.59 * side, 1.086, 0.16, 0.54, 0.043, 0.047, red, 0.23)
          block(0.59 * side, 0.43, 0.89, 0.71, 0.86, 0.32, oak)
        }
      } else if (type === '柜台') {
        block(0, 0.476, 0, 2.26, 0.846, 1.266, jade)
      } else {
        for (const s of [-1, 1]) {
          p('dish', s * 0.607, 1.002, 0, 1, 1, 1, paper)
          pipe(0.607 * s, 1.038, 0, 0.286, 0.006, 0.286, 0x964326)
          for (let i = 0; i < 2; i++) block(0.321 * s + 0.029 * i, 1.013, 0, 0.015, 0.025, 0.43, oak)
          for (const v of [-1, 1]) {
            const x = s * 0.737,
              z = v * 0.919
            pipe(x, 0.579, z, 0.443, 0.111, 0.443, 0x812921)
            pipe(x, 0.635, z, 0.408, 0.02, 0.408, 0xbf5032)
            for (const u of [-1, 1]) {
              for (const a of [-1, 1]) block(x + u * 0.133, 0.261, z + a * 0.133, 0.055, 0.518, 0.055, oak)
              block(x + u * 0.133, 0.211, z, 0.032, 0.055, 0.29, oak)
              block(x, 0.173, z + u * 0.133, 0.29, 0.055, 0.032, oak)
            }
            p('shade', x, 0.034, z, 0.82, 0.89, 1, 0x301f1f, 0, 0, -pi / 2)
          }
        }
        steam(-Math.sign(obj.x) * 0.57, 1.139, 0, 0.48)
      }
      break
    case '暖炉':
      pipe(0, 1.85, -0.289, 0.194, 3.67, 0.194, ink)
      pipe(0, 0.583, 0, 0.784, 1.166, 0.784, ink)
      for (const y of [0.097, 1.182]) pipe(0, y, 0, 0.941, 0.114, 0.941, steel)
      p('glow', 0, 0.496, 0.38, 0.415, 0.337, 0.045, 0xff6b19)
      p('halo', 0, 0.476, 0.443, 1.834, 1.437, 1, 0xff771d)
      pipe(0.059, 1.403, 0, 0.468, 0.329, 0.468, cream)
      steam(0.059, 1.559, 0.07)
      break
    case '浴池':
      block(0, 0.361, 0, 2.65, 0.722, 1.965, cream)
      block(0, 0.748, 0, 2.393, 0.059, 1.721, 0x4db6c2)
      for (const x of [-0.675, 0.621]) steam(x, 0.756, 0)
      break
    case '钟墙':
    case '座钟':
    case '表柜': {
      const large = type === '钟墙'
      const single = type === '座钟'
      const w = large ? 4.74 : single ? 1.71 : 2.33
      desk(w, large ? 0.71 : 1.08)
      if (!single) {
        block(0, 1.01, 0, w - 0.08, 0.05, large ? 0.66 : 1.02, jade)
        block(0, 0.49, 0, w - 0.18, 0.91, 0.61, oak)
        for (let j = 0; j < 3; j++) {
          block((j - 1) * w * 0.303, 0.54, 0.314, w * 0.277, 0.61, 0.052, 0xad6435)
          round((j - 1) * w * 0.303, 0.54, 0.36, 0.074, 0.072, 0.067, brass)
        }
      }
      if (large) {
        block(0, 2.046, -0.21, w, 2.24, 0.15, 0x432319)
        for (const y of [2.02, 3.15]) block(0, y, 0, w + 0.12, 0.075, 0.68, oak)
      }
      const cols = single ? 1 : large ? 4 : 3
      for (let j = 0; j < cols * (large ? 2 : 1); j++) {
        const x = (((j % cols) - (cols - 1) / 2) * w) / cols
        const y = 1.05 + Math.floor(j / cols) * 1.055
        const size = (single ? 0.8 : large ? 0.715 : 0.46) * (1 - 0.136 * ((j + b.key) % 3))
        const hue = [0xab4434, 0x95723a, 0x364746, 0x803b2a][(j + b.key) % 4]
        round(x, y + size * 0.61, 0.05, size * 1.27, size * 1.23, 0.337, hue)
        block(x, y + 0.04, 0.05, size * 1.35, 0.085, 0.362, brass)
        const cy = y + size * 0.63
        p('dial', x, cy, 0.225, size, size, 1, paper)
        for (const hour of [true, false]) {
          const a = (minutes * pi) / (hour ? 360 : 30)
          const span = size * (hour ? 0.241 : 0.36)
          block(
            x + (Math.sin(a) * span) / 2,
            cy + (Math.cos(a) * span) / 2,
            hour ? 0.252 : 0.271,
            hour ? 0.029 : 0.019,
            span,
            0.012,
            hour ? ink : red,
            0,
            -a,
          )
        }
        for (const dir of [-1, 1])
          round(x + dir * size * 0.41, y + size * 1.24, 0.034, size * 0.32, 0.112, 0.208, brass)
      }
      break
    }
    case '修表台': {
      desk(2.52, 1.56)
      block(0, 1.02, 0, 2.34, 0.03, 1.36, jade)
      for (let i = 0; i < 5; i++) {
        const x = i * 0.382 - 0.7
        block(x, 1.05, 0.19, 0.127, 0.028, 0.774, i % 2 ? ink : oak)
        pipe(x, 1.078, 0.19, 0.247, 0.042, 0.247, brass)
        pipe(x, 1.104, 0.19, 0.197, 0.017, 0.197, paper)
        block(x, 1.118, 0.195, 0.02, 0.012, 0.14, ink, 1.14 * i)
      }
      pipe(-0.93, 1.463, -0.47, 0.041, 0.86, 0.041, brass)
      block(-0.702, 1.89, -0.47, 0.49, 0.045, 0.04, brass)
      p('tip', -0.46, 1.823, -0.47, 0.51, 0.31, 0.51, ink)
      p('glow', -0.46, 1.68, -0.47, 0.39, 0.037, 0.39, cream)
      p('pool', -0.46, 1.046, -0.26, 1.91, 1.95, 1, 0xffca6a, 0, 0, -pi / 2)
      break
    }
    case '轮胎':
    case '油桶':
      for (const s of [-1, 1]) {
        const x = 0.673 * s
        if (type === '轮胎') {
          for (let j = 0; j < (s === 1 ? 4 : 2); j++)
            p('rubberRing', x, 0.156 + 0.278 * j, -0.182, 0.443, 0.443, 0.443, 0xffffff, 0, pi / 2)
          if (s === 1) p('rubberRing', x, 0.415, 0.413, 0.396, 0.396, 0.396, 0xffffff, -pi / 2, 0.18)
          else {
            for (let j = 0; j < 2; j++) {
              block(x, 0.654 + j * 0.16, -0.152, 0.594, 0.158, 0.492, j === 0 ? oak : brass)
              block(x, 0.657 + j * 0.16, 0.101, 0.327, 0.078, 0.016, cream)
            }
            p('wheel', x, 0.952, -0.077, 0.19, 0.19, 0.19, steel)
            p('wheel', x + 0.162, 0.96, -0.115, 0.112, 0.112, 0.112, steel)
          }
        } else {
          const color = s === 1 ? 0x296761 : 0x95352a
          p('tyre', x, 0.484, 0, 0.638, 0.941, 0.638, color)
          for (const y of [0.038, 0.274, 0.727, 0.946]) p('tyre', x, y, 0, 0.668, 0.031, 0.668, 0x454440)
          pipe(x + 0.181, 0.977, 0.026, 0.103, 0.038, 0.103, steel)
          block(x, 0.512, 0.316, 0.244, 0.213, 0.014, cream)
          for (let i = -1; i <= 1; i++) block(x, 0.515 + i * 0.041, 0.33, 0.17, 0.019, 0.012, red)
          if (s === 1) {
            round(x, 1.083, 0.037, 0.532, 0.218, 0.327, red)
            block(x, 1.108, 0.057, 0.539, 0.038, 0.348, ink)
            for (const a of [-1, 1]) block(x + a * 0.16, 1.116, 0.237, 0.062, 0.083, 0.023, brass)
            block(x, 1.212, 0.037, 0.211, 0.054, 0.045, ink)
          }
        }
      }
      break
    default:
      desk()
      if (b.gate && type === b.stamp) machine(p, type, on, t)
      else if (type === '机床') {
        // Belt-driven lathe with a chuck, tailstock, tool post and handwheel.
        block(0, 1.12, 0, 2, 0.24, 0.76, jade)
        block(-0.66, 1.5, 0, 0.628, 0.612, 0.734, 0x346e68)
        block(0.71, 1.44, 0, 0.407, 0.429, 0.594, jade)
        p('pole', -0.261, 1.53, 0, 0.382, 0.219, 0.382, steel, 0, pi / 2)
        p('pole', 0.188, 1.53, 0, 0.105, 0.83, 0.105, brass, 0, pi / 2)
        block(0.133, 1.415, 0.26, 0.334, 0.378, 0.236, steel)
        p('wheel', 0.133, 1.323, 0.405, 0.382, 0.382, 0.382, ink)
        for (let j = 0; j < 3; j++) p('box', 0.133, 1.323, 0.41, 0.364, 0.022, 0.028, steel, 0, (j * pi) / 3)
        for (const s of [-1, 1])
          p('pole', -0.68 + s * 0.14, 1.467, 0.393, 0.12, 0.113, 0.12, s === 1 ? red : ink, 0, 0, pi / 2)
      } else if (type === '放映机') {
        block(0, 1.346, 0, 1.342, 0.705, 0.684, ink)
        for (const x of [-0.427, 0.427]) {
          p('wheel', x, 1.884, 0.068, 0.776, 0.776, 0.751, brass)
          for (let i = 0; i < 3; i++)
            p('box', x, 1.884, 0.071, 0.691, 0.054, 0.09, brass, 0, (i * pi) / 3 + (on ? t * 3 : 0))
        }
        p('glow', 0, 1.331, 0.365, 0.264, 0.202, 0.05, on ? 0xfff494 : 0x4e5349)
        if (on) p('halo', 0, 1.34, 0.493, 2, 2, 1, cream)
      } else if (type === '灶台' || type === '水管') {
        pipe(0, 1.199, 0, 0.901, 0.423, 0.901, ink)
        pipe(0, 1.41, 0, 0.826, 0.067, 0.826, steel)
        if (on) steam(0, 1.421, 0)
      } else if (type === '汽水' || type === '书堆') {
        for (let i = 0; i < 6; i++)
          if (type === '汽水') bottle(-0.831 + i * 0.298, 1, 0, inventory[i])
          else block(0, 1.071 + i * 0.133, 0, 0.832, 0.123, 0.671, inventory[i], i * 0.114)
      } else if (type === '台灯') {
        pipe(0, 1.372, 0, 0.067, 0.821, 0.067, brass)
        p('tip', 0, 1.854, 0, 0.859, 0.64, 0.824, jade)
        if (on) p('halo', 0, 1.552, 0.241, 2.39, 2.39, 1, cream)
      } else {
        round(0, 1.397, 0, 1.32, 0.804, 0.651, type === '药箱' ? paper : oak)
        if (type === '时钟') {
          p('clock', 0, 1.421, 0.346, 0.745, 0.745, 1, paper)
          if (on) {
            const u = 0.56 * Math.sin(5 * t)
            block(0, 1.246, 0.381, 0.031, 0.52, 0.031, brass, 0, u)
            pipe(
              0.23 * Math.sin(u),
              1.246 - 0.23 * Math.cos(u),
              0.395,
              0.131,
              0.035,
              0.131,
              brass,
              0,
              0,
              Math.PI / 2,
            )
          }
        }
        if (type === '电话') round(0, 1.854, 0, 1.412, 0.263, 0.498, ink)
        if (type === '药箱') for (const w of [0.172, 0.54]) block(0, 1.382, 0.343, w, 0.712 - w, 0.072, red)
        if (['电话', '收音机'].includes(type)) {
          for (let j = 0; j < 7; j++) block(-0.485 + j * 0.087, 1.401, 0.334, 0.048, 0.512, 0.066, ink)
          p('glow', 0.313, 1.441, 0.334, 0.314, 0.172, 0.087, on ? 0xffd347 : 0x574334)
        }
      }
      if (b.outer)
        p(
          'glow',
          0,
          2.558 + Math.sin(t * 2) * 0.094,
          0,
          0.224,
          0.224,
          0.224,
          on ? 0x6dfacc : 0xffd361,
          0,
          pi / 4,
        )
  }
}

export function interior(art, photograph) {
  const scene = new T.Scene(),
    top = new T.OrthographicCamera(),
    follow = new T.PerspectiveCamera(56, 1, 0.05, 38),
    visit = visitor(scene),
    { put, flush } = batch(scene, art.materials, true)
  scene.background = new T.Color('#152433')
  const lamp = new T.DirectionalLight('#ffe3b3', 2.37)
  lamp.position.set(-3, 8, 5)
  const fire = new T.PointLight(0xffac45, 11, 7)
  const updateGlass = shopGlass(art),
    notice = attention(),
    soles = doorstep()
  const skyFill = new T.DirectionalLight(0xb2d4ff)
  skyFill.position.set(7, 3, -2)
  const pendants = [new T.PointLight(0xffcc8a, 7, 5.8, 1.65), new T.PointLight(0xffcc8a, 7, 5.8, 1.65)]
  const bounce = new T.PointLight(0xffe6ce, 0, 4.3, 1.45)
  scene.add(bounce, lamp, new T.HemisphereLight(0xffe4d1, 0x917986, 1.09), fire, skyFill, ...pendants)
  let pins = []
  function render(renderer, g, t, simple) {
    roomFinishes(art.materials)
    const a = innerWidth / innerHeight
    const h = Math.max(innerHeight < 490 ? 13.1 : 11.95, 11.84 / a)
    const sun = daylight(g)
    scene.background.setHex(0x121823)
    const air = conditions(g, t ? g.time + t : 0)
    const attire = { summer: air.summer, wet: 0, snow: 0, wind: 0, breeze: 0 }
    const staff = { ...attire, summer: true }
    updateGlass(t, air, sun)
    art.materials.terrazzo[1].userData.window.set((g.minutes % 1440) / 1440, sun, 1 - air.cloud, air.flash)
    skyFill.intensity = 0.39 + sun * (1.57 - air.cloud * 0.68) + air.flash * 1.39
    const camera = g.inside.overhead ? top : follow
    let focal = 0,
      rear = true,
      hide = false
    if (camera === top) {
      camera.position.set(2.49, 11.6, 17)
      camera.lookAt(0, 1.24, 0)
      Object.assign(camera, { left: (-h * a) / 2, right: (h * a) / 2, top: h / 2, bottom: -h / 2 })
      camera.updateProjectionMatrix()
      camera.updateMatrixWorld()
    } else ({ rear, hide, focus: focal } = followRoom(camera, g.inside, roomOf[g.inside.key], a))
    bounce.position.copy(camera.position)
    bounce.position.y += 0.32
    bounce.intensity = camera === follow ? (g.inside.framing || 0) * 2.4 : 0
    const room = g.inside,
      b = buildings[room.key],
      { host, objects } = layout(g, roomOf[b.key])
    const targets = liveFixtures(b, roomOf[b.key], room)
    const shop = !!targets.driver
    const home = homeRoom(g),
      style = home ? g.block.decor[b.id] || 0 : 0
    const design = designFor(b)
    const wall = b.gate
      ? { 绞车: 0x789593, 调频台: 0xb88761, 台秤: 0x9e7248, 舵轮: 0x66818e, 航灯: 0x609690 }[b.stamp]
      : home
        ? [0xe1b17a, 0x809e8c, 0x98abcc][style]
        : design.wall
    const box = (...args) => put(args[6] === wall ? 'plaster' : args[6] === oak ? 'ashwood' : 'box', ...args)
    const sign = (...args) => art.sign(put, ...args)
    box(0, -0.264, 0, 10.4, 0.483, 8.371, 0x3f2525)
    for (let i = 0; i < 24; i++)
      box(0, -0.052, -4 + (i + 0.5) / 3, 10, 0.102, 0.327, [0xb37b51, 0xa9704a, 0xb87c4f][(i + b.key) % 3])
    box(0, 1.991, -4.058, 10.34, 4, 0.223, wall)
    box(0, 4.009, -4.057, 10.564, 0.178, 0.344, oak)
    box(0, 1.112, -3.89, 10, 0.091, 0.156, oak)
    if (b.outer && !design.industrial) {
      for (let n = -5; n <= 5; n++) {
        const x = n * 0.873
        box(
          x,
          0.007,
          0,
          0.853,
          0.014,
          7.985,
          b.gate ? (n % 2 ? 0x536264 : 0x626866) : n % 2 ? 0x956441 : 0xa07658,
        )
        for (const k of [-1, 1]) box(x, 0.017, k * 2.38, 0.83, 0.018, 0.046, b.gate ? brass : oak)
      }
    }
    const carpet = b.gate
      ? { 绞车: 0x555a54, 调频台: 0x80392a, 台秤: 0xb67b26, 舵轮: 0x27517a, 航灯: 0x276354 }[b.stamp]
      : home
        ? [0x9d3422, 0x185858, 0x224979][style]
        : b.key % 2
          ? 0x8a251b
          : 0x20524e
    if (shop) {
      const side = Math.sign(host.x)
      // A low service hatch behind the proprietor keeps the centre aisle open.
      if (b.kind === '饭馆') {
        const x = 2.43 * side
        box(x, 0.481, -3.45, 2.46, 0.94, 0.793, 0x76412e)
        box(x, 0.982, -3.45, 2.53, 0.095, 0.824, oak)
        for (let j = -1; j <= 1; j++) {
          const u = x + j * 0.781
          box(u, 0.47, -3.041, 0.74, 0.812, 0.054, oak)
          box(u, 0.47, -3.013, 0.628, 0.68, 0.023, 0x9b5732)
          box(u, 0.724, -2.979, 0.178, 0.054, 0.068, brass)
          for (let k = 0; k < 4 + j; k++) {
            put('pole', u, 1.064 + 0.057 * k, -3.397, 0.339, 0.065, 0.339, cream)
            put('pole', u, 1.095 + 0.057 * k, -3.397, 0.344, 0.014, 0.344, j > 0 ? jade : red)
          }
        }
      }
    }
    if (camera === follow) {
      const depth = rear ? 12 : 8.3,
        mid = rear ? 1.96 : 0
      box(0, 4.119, mid, 10.3, 0.24, depth, 0xe4ce9f)
      for (const s of [-1, 1]) {
        box(s * 5.013, 3.13, mid, 0.18, 1.812, depth, wall)
        if (rear) box(s * 5.013, 1.117, 6, 0.18, 2.235, 4, wall)
        box(0, 3.883, s * 2, 10.12, 0.231, 0.192, oak)
        box(s * 2, 3.948, 0, 0.175, 0.153, 8, oak)
      }
      if (rear) box(0, -0.065, 6, 10, 0.112, 4, 0x725237)
      else {
        box(0, 2, 4.106, 10, 4, 0.18, wall)
        box(0, 1.39, 3.989, 2.59, 2.78, 0.094, oak)
        for (const s of [-1, 1]) {
          box(s * 0.609, 1.42, 3.919, 1.14, 2.53, 0.063, 0xa76b43)
          put('paneWeather', s * 0.609, 1.83, 3.854, 0.98, 1.34, 1, 0xffffff, pi)
          box(s * 0.609, 1.88, 3.841, 1.012, 0.05, 0.054, oak)
          box(s * 0.098, 1.06, 3.747, 0.052, 0.383, 0.073, brass)
          box(s * 0.609, 0.56, 3.873, 0.959, 0.85, 0.059, oak)
          box(s * 3.1, 0.58, 3.956, 3.56, 1.16, 0.103, 0x714734)
        }
      }
    }
    const threshold = home || ['家属楼', '宿舍', '水饺', '阅读', '面馆'].includes(design.family)
    const runner = !shop && !design.industrial && !['诊室', '澡堂'].includes(design.family)
    if (shop && !design.vintage) {
      box(0, 0.024, 3.46, 2.29, 0.027, 0.97, 0x58332d)
      for (let k = -8; k <= 8; k++) box(k * 0.124, 0.04, 3.46, 0.066, 0.012, 0.791, 0x996c42)
    } else if (runner)
      box(0, 0.012, threshold ? -0.496 : 0.24, 2.413, 0.021, threshold ? 5.268 : 6.74, carpet)
    for (const s of [-1, 1]) {
      box(s * 5.013, 1.117, 0, 0.18, 2.235, 8.15, wall)
      box(s * 5.013, 2.273, 0, 0.241, 0.132, 8.22, oak)
      if (camera === top) box(s * 5.013, 3, -3.025, 0.18, 1.899, 2.018, wall)
      if (runner)
        box(s * 1.096, 0.027, threshold ? -0.496 : 0.24, 0.038, 0.013, threshold ? 5.209 : 6.65, brass)
      put('pole', 3.047 * s, 3.398, -3.468, 0.627, 0.355, 0.627, brass)
      put('glow', 3.047 * s, 3.182, -3.468, 0.361, 0.171, 0.361, 0xffeda8)
      put('halo', 3.047 * s, 3.021, -3.281, 3.55, 3.55, 1, 0xffaf46)
      put('pool', s * 2.941, 0.029, -2.234, 5.028, 5.055, 1, 0xe78735, 0, 0, -pi / 2)
    }
    if (b.gate || design.industrial) {
      for (let k = -4; k <= 4; k++)
        for (const dir of [-1, 1]) box(dir * 1.365, 0.027, k * 0.692, 0.399, 0.019, 0.121, brass, -dir * 0.63)
    } else if (runner)
      for (let i = threshold ? 2 : 0; i < 9; i++)
        box(0, 0.028, 3.331 - i * 0.717, 0.397, 0.011, 0.397, brass, pi / 4)
    if (home) {
      const newlywed = g.block.family?.married != null
      sign(newlywed ? '囍' : g.block.owned.includes(b.id) ? '福' : '春', 0, 2.15, -3.29, 1.04, 1.04)
      box(0, 0.946, -3.063, 3.1, 0.128, 0.6, oak)
      for (let i = 0; i < 4; i++) {
        const u = -0.73 + i * 0.48
        put('pole', u, 1.18, -3.03, 0.32, 0.31, 0.32, 0xa23f28)
        put('ball', u, 1.45, -3.03, 0.4, 0.37, 0.39, 0x467437)
      }
      if (room.guest != null) sign(identity({ id: room.guest }) + ' 来串门', host.x, 2.34, host.z, 1.9, 0.418)
    }
    const bg = '#' + design.trim.toString(16).padStart(6, '0')
    sign(home ? '我的家 · ' + b.name : b.name, 0, 3.652, -3.459, 4.463, 0.746, bg)
    dressRoom(put, b, t, g.minutes, camera === top, home)
    lamp.color.setHex(design.light)
    lamp.intensity = (design.industrial ? 0.86 : 1.12) + sun * 0.32 + air.flash * 0.67
    skyFill.position.x = 7 * Math.sin((((g.minutes % 1440) - 720) * Math.PI) / 720)
    skyFill.intensity *= 0.83 + 0.37 * sun

    if (!shop)
      for (const side of [-1, 1]) {
        for (let j = 0; j < 4; j++) {
          const x = side * (1.44 + j * 0.921)
          box(x, 0.033, 3.55, 0.735, 0.04, 0.683, oak)
          box(x, 0.067, 3.55, 0.533, 0.032, 0.485, brass)
          box(x, 0.089, 3.55, 0.461, 0.022, 0.41, oak)
        }
      }
    const voice = roomPerformance()
    const driverVoice = voice?.id.startsWith('driver') ? voice : null
    const guestVoice =
      targets.patron &&
      (voice?.id.startsWith(targets.patron.request) ||
        voice?.id === 'still' ||
        voice?.id.startsWith('shared'))
        ? voice
        : null
    if (!home)
      finishShop(put, art, b, objects, t, room.active, guestVoice, staff, g.inside, roomSpeaker(g.inside))
    for (const [i, bulb] of pendants.entries()) {
      const side = i ? 1 : -1
      const table = objects.find((o) => o.kind === '餐桌' && Math.sign(o.x) === side)
      const x = table?.x ?? side * 2.25,
        z = table?.z ?? -0.24
      bulb.position.set(x, 2.69, z)
      bulb.color.setHex(design.light)
      bulb.intensity =
        ((table ? 7 : 4.3) - 1.5 * sun) * (design.industrial ? 0.94 + 0.042 * Math.sin(t * 18) : 1)
      if (!design.vintage && !home) continue
      put('pole', x, 3.52, z, 0.018, 0.9, 0.018, 0x362728)
      put('pole', x, 3.13, z, 0.093, 0.16, 0.093, 0xb6864a)
      put('shadeLamp', x, 2.86, z, 1, 1, 1, home ? 0xb38043 : design.trim)
      put('glow', x, 2.858, z, 0.542, 0.019, 0.542, 0xffedab)
      put('glow', x, 2.804, z, 0.133, 0.14, 0.133, 0xfff4c7)
      put('halo', x, 2.779, z, 1.03, 1.03, 1, 0xffb952)
    }
    for (const obj of objects)
      furnish(
        put,
        art.sign,
        obj,
        b,
        b.gate && t ? Math.max(0, t - (room.started ?? 0)) : t,
        room.active,
        g.minutes,
      )
    if (b.outer) {
      sign(b.host, host.x, 2.38, host.z, 2.15, 0.431)
      const focus = roomOf[b.key].focus
      fire.position.set(focus.x, 1.96, focus.z)
      fire.color.set(room.active ? 0x9aeac3 : 0xffbf56)
      fire.intensity = room.active ? 5.7 + Math.sin(t * 5) * 0.7 : 2.65
    } else {
      fire.color.set(0xffac45)
      fire.intensity = 6.4
      fire.position.set(host.x > 0 ? 3.624 : -3.624, 1.35, -2.24)
    }
    const [localFace, coat] = proprietor(b)
    const speaking = driverVoice || guestVoice ? null : voice
    const scanned = visit(targets.driver, t, room, driverVoice, air.summer)
    if (shop) {
      const { driver, patron } = targets
      const guest = (o, face, id) =>
        person(
          put,
          o.x,
          o.z,
          o.angle,
          coat === 3 ? 5 : 3,
          (o.walk * Math.PI) / 0.94,
          t,
          true,
          {
            air: attire,
            run: o.pace,
            stride: o.pace,
            gesture: face ? '' : o.work,
            acting: face ?? { turn: 0.09 * Math.sin(t * 0.741), look: 0.5 },
          },
          false,
          id,
        )
      if (!scanned) guest(driver, driverVoice, 7)
      else put('shade', driver.x, 0.036, driver.z, 1.07, 0.76, 1, 0x21151c, 0, 0, -pi / 2)
      if (b.kind !== '饭馆')
        guest(
          patron,
          guestVoice,
          patron.request === 'fitter' ? (localFace === 11 ? 8 : 11) : [6, 14].includes(localFace) ? 17 : 14,
        )
    }
    const clerk = targets.host
    if (!home || room.guest != null)
      put('shade', clerk.x, 0.035, clerk.z, 1.3, 0.83, 1, 0x301c1f, 0, 0, -pi / 2)
    if (!hide) put('shade', room.x, 0.046, room.z, 1.32, 0.87, 1, 0x301c1f, 0, 0, -pi / 2)
    if (!home || room.guest != null)
      person(
        put,
        clerk.x,
        clerk.z,
        clerk.angle ?? Math.atan2(room.x - clerk.x, room.z - clerk.z),
        home ? 3 + (room.guest % 3) : coat,
        ((clerk.walk || 0) * Math.PI) / 0.94,
        t,
        true,
        {
          air: home ? attire : staff,
          apron: !home && b.kind === '饭馆',
          run: clerk.pace || 0,
          stride: clerk.pace,
          gesture: speaking
            ? shop
              ? ''
              : 'talk'
            : b.outer
              ? room.active
                ? 'wave'
                : b.gesture
              : clerk.work || '',
          acting: speaking ?? {
            turn:
              Math.sin(Math.atan2(room.x - clerk.x, room.z - clerk.z) - (clerk.angle || 0)) * 0.49 +
              0.052 * Math.sin(t * 0.82),
            nod: 0.041 * Math.sin(t * 2.3),
            look: 1,
          },
        },
        false,
        home ? room.guest + 1 : localFace,
      )
    const kin = occupants(g)

    for (const k of kin) {
      const size = k.child ? 0.66 : 1
      const draw = (type, x, y, z, w, h, d, ...args) =>
        put(type, k.x + x * size, y * size, k.z + z * size, w * size, h * size, d * size, ...args)
      person(
        draw,
        0,
        0,
        Math.atan2(room.x - k.x, room.z - k.z),
        k.child ? 3 : 3 + (k.id % 3),
        0,
        t,
        true,
        0,
        false,
        k.child ? 0 : k.id + 1,
      )
      sign(k.name, k.x, 2.38 * size, k.z, 1.48 * size, 0.44 * size)
    }
    if (!hide)
      person(
        put,
        room.x,
        room.z,
        room.angle,
        g.role,
        (room.walk * Math.PI) / 0.94,
        t,
        true,
        {
          run: room.pace ?? (room.moving ? 1 : 0),
          air: attire,
          acting: notice(t, room.x, room.z, room.angle, room.pace || 0, [
            home ? null : clerk,
            targets.driver,
            targets.patron,
            ...kin,
          ]),
        },
        g.hp < 70,
        0,
        g.gear?.wear?.coat,
        g.patrol?.loot > 0,
      )
    for (const m of soles(room, air, t)) {
      const k = Math.sqrt(m.scale)
      for (const [offset, width] of [
        [0.051, 0.24],
        [-0.086, 0.169],
      ]) {
        put(
          'shade',
          m.x + offset * Math.sin(m.angle),
          0.022,
          m.z + offset * Math.cos(m.angle),
          width * k,
          0.29 * k,
          1,
          0x332027,
          m.angle,
          0,
          -pi / 2,
        )
      }
    }
    pins = home ? [] : roomLabels(camera, b, roomOf[b.key], room)
    flush(camera)
    photograph(scene, camera, focal, true, simple, air, t)
  }
  render.pick = (g, x, y) => pickMark(pins, x, y)
  render.marks = (ctx) => paintMarks(ctx, pins)
  return render
}
