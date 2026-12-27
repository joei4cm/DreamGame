import { finishShop } from './shopfit.js'
import { daylight } from './clock.js'
import { roomPerformance } from './speech.js'
import { machine, instrumentWall } from './machinery.js'
import { layout, occupants } from './decor.js'
import { homeRoom } from './living.js'
import { identity } from './life.js'
import * as T from 'three'
import { batch, local } from './geometry.js'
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
function furnish(put, sign, obj, b, t, on) {
  const p = local(put, obj.x, obj.z)
  const block = (...args) => p('box', ...args)
  const round = (...args) => p('round', ...args)
  const pipe = (...args) => p('pole', ...args)
  const label = (s, x, y, z, w, h, bg = '#88301c') => sign(p, s, x, y, z, w, h, bg, '#fff4bc')
  const type = obj.kind
  p('shade', 0, 0.028, 0, obj.w * 3.07, obj.l * 3.16, 1, 0x281626, 0, 0, -pi / 2)
  function desk(w = 2.21, d = 1.13) {
    for (const s of [-1, 1])
      for (const u of [-1, 1]) block((w / 2 - 0.14) * s, 0.468, (d / 2 - 0.125) * u, 0.116, 0.94, 0.116, oak)
    block(0, 0.936, 0, w, 0.128, d, 0xb16b39)
    block(0, 0.838, 0, w - 0.061, 0.09, d - 0.067, oak)
  }
  function steam(x, y, z) {
    for (let i = 0; i < 4; i++) {
      const f = (t * 0.61 + i * 0.25) % 1
      p('mist', x + 0.119 * Math.sin(t + f * 4), y + 0.938 * f, z, 0.47 + f * 0.45, 0.62, 1, paper)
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
    case '长椅':
    case '沙发':
    case '座椅':
      for (let j = 0; j < (type === '座椅' ? 2 : 1); j++) {
        const z = j * 1.06 - 0.478,
          c = type === '长椅' ? 0xb66a32 : type === '沙发' ? jade : red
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
        for (const x of [-1.166, 1.166]) p('cold', x, 2, 0.067, 2.316, 2.36, 1, paper)
        for (const x of [-2.389, 2.389])
          for (let i = 0; i < 3; i++) pipe(x + i * 0.224, 1.889, 0.19, 0.306, 3.2, 0.275, red)
      } else {
        const cafe = type === '菜牌'
        const width = cafe ? 3.92 : 5.22,
          gap = cafe ? 0.475 : 0.745,
          top = cafe ? 2.77 : 2.736
        block(0, top - gap, 0, width, gap * 3 + 0.25, 0.22, oak)
        const lines =
          type === '黑板'
            ? ['一 九 九 六　冬', '好好学习　天天向上', '值日生　小林　小燕']
            : type === '菜牌'
              ? ['今 日 供 应', '酸菜馅饺子　 3 元', '手擀面　　　2 元']
              : ['松 北　发 车 表', '北岗  20:10　工农  20:40', '南站  21:20　末班  22:00']
        lines.forEach((s, j) => label(s, 0, top - gap * j, 0.149, width - 0.25, gap - 0.053, '#173d36'))
      }
      break
    case '病床':
    case '床铺':
      block(0, 0.398, 0, 2.625, 0.733, 1.609, type === '病床' ? steel : oak)
      round(0, 0.817, 0, 2.592, 0.267, 1.602, paper)
      round(0.44, 1.003, 0, 1.69, 0.243, 1.622, type === '病床' ? 0x75c9ce : 0x416187)
      round(-0.883, 0.987, 0, 0.625, 0.278, 1.31, cream)
      for (const s of [-1, 1]) block(1.29 * s, 0.699, 0, 0.091, 1.274, 1.69, steel)
      break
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
          } else if (type === '货架') bottle(x, y + 0.043, 0.173, c)
          else if (type === '工具墙') {
            block(x, y + 0.371, 0.133, 0.085, 0.519, 0.114, steel)
            block(x, y + 0.556, 0.133, 0.25, 0.091, 0.142, ink)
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
        for (let j = 0; j < 6; j++) bottle(-0.879 + 0.304 * j, 1, 0, inventory[j])
      } else {
        for (const s of [-1, 1]) {
          pipe(0.607 * s, 1.095, 0, 0.527, 0.197, 0.527, paper)
          pipe(0.607 * s, 1.185, 0, 0.462, 0.041, 0.462, 0x964326)
          for (let i = 0; i < 2; i++) block(0.607 * s + 0.083 * i, 1.23, 0, 0.034, 0.034, 0.697, oak, 0.491)
          for (const v of [-1, 1]) pipe(s * 0.737, 0.312, v * 0.872, 0.507, 0.623, 0.507, red)
        }
        steam(0.57, 1.194, 0)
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
    case '轮胎':
    case '油桶':
      for (const x of [-0.65, 0.51])
        for (let i = 0; i < 4; i++)
          pipe(x, 0.172 + i * 0.341, 0, 1.067, 0.31, 1.067, type === '轮胎' ? ink : jade)
      break
    default:
      desk()
      if (b.gate && type === b.stamp) machine(p, type, on, t)
      else if (type === '机床' || type === '放映机') {
        block(0, 1.346, 0, 1.342, 0.705, 0.684, type === '机床' ? jade : ink)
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

export function interior(art) {
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(),
    { put, flush } = batch(scene, art.materials, true)
  scene.background = new T.Color('#152433')
  const lamp = new T.DirectionalLight('#ffe3b3', 2.37)
  lamp.position.set(-3, 8, 5)
  const fire = new T.PointLight(0xffac45, 11, 7)
  scene.add(lamp, new T.HemisphereLight(0xffe4c9, 0xb78a9d, 1.683), fire)
  camera.position.set(0, 12, 14)
  camera.lookAt(0, 1.392, 0)
  function render(renderer, g, t) {
    const a = innerWidth / innerHeight
    const h = Math.max(innerHeight < 490 ? 13.1 : 11.95, 11.84 / a)
    const sun = daylight(g)
    scene.background.setHex(0x121823)
    lamp.intensity = 1.83 + 0.81 * sun
    camera.position.set(2.49, 11.6, 17)
    camera.lookAt(0, 1.24, 0)
    Object.assign(camera, { left: (-h * a) / 2, right: (h * a) / 2, top: h / 2, bottom: -h / 2 })
    camera.updateProjectionMatrix()
    const room = g.inside,
      b = buildings[room.key],
      { host, objects } = layout(g, roomOf[b.key])
    const home = homeRoom(g),
      style = home ? g.block.decor[b.id] || 0 : 0
    const wall = b.gate
      ? { 绞车: 0x789593, 调频台: 0xb88761, 台秤: 0x9e7248, 舵轮: 0x66818e, 航灯: 0x609690 }[b.stamp]
      : home
        ? [0xe1b17a, 0x809e8c, 0x98abcc][style]
        : [0xc9995e, 0xb1b594, 0xdea779, 0xd6ba83][b.key % 4]
    const box = (...args) => put('box', ...args)
    const sign = (s, x, y, z, w, h) => art.sign(put, s, x, y, z, w, h)
    box(0, -0.264, 0, 10.4, 0.483, 8.371, 0x3f2525)
    for (let i = 0; i < 24; i++)
      box(0, -0.052, -4 + (i + 0.5) / 3, 10, 0.102, 0.327, [0xb37b51, 0xa9704a, 0xb87c4f][(i + b.key) % 3])
    box(0, 1.991, -4.058, 10.34, 4, 0.223, wall)
    box(0, 4.009, -4.057, 10.564, 0.178, 0.344, oak)
    box(0, 1.112, -3.89, 10, 0.091, 0.156, oak)
    if (b.outer) {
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
    box(0, 0.012, 0.24, 2.413, 0.021, 6.74, carpet)
    for (const s of [-1, 1]) {
      box(s * 5.013, 1.117, 0, 0.18, 2.235, 8.15, wall)
      box(s * 5.013, 2.273, 0, 0.241, 0.132, 8.22, oak)
      box(s * 5.013, 3, -3.025, 0.18, 1.899, 2.018, wall)
      box(s * 1.096, 0.027, 0.24, 0.038, 0.013, 6.65, brass)
      put(
        s === 1 ? 'movie' : 'poster',
        (s === Math.sign(host.x) ? 3.58 : 4.015) * s,
        2.573,
        -3.914,
        1.02,
        1.559,
        1,
        paper,
      )
      put('pole', 3.047 * s, 3.398, -3.468, 0.627, 0.355, 0.627, brass)
      put('glow', 3.047 * s, 3.182, -3.468, 0.361, 0.171, 0.361, 0xffeda8)
      put('halo', 3.047 * s, 3.021, -3.281, 3.55, 3.55, 1, 0xffaf46)
      put('pool', s * 2.941, 0.029, -2.234, 5.028, 5.055, 1, 0xe78735, 0, 0, -pi / 2)
    }
    if (b.gate) {
      for (let k = -4; k <= 4; k++)
        for (const dir of [-1, 1]) box(dir * 1.365, 0.027, k * 0.692, 0.399, 0.019, 0.121, brass, -dir * 0.63)
    } else for (let i = 0; i < 9; i++) box(0, 0.028, 3.331 - i * 0.717, 0.397, 0.011, 0.397, brass, pi / 4)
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
    sign(home ? '我的家 · ' + b.name : b.name, 0, 3.652, -3.459, 4.463, 0.746)
    for (const side of [-1, 1]) {
      for (let j = 0; j < 4; j++) {
        const x = side * (1.44 + j * 0.921)
        box(x, 0.033, 3.55, 0.735, 0.04, 0.683, oak)
        box(x, 0.067, 3.55, 0.533, 0.032, 0.485, brass)
        box(x, 0.089, 3.55, 0.461, 0.022, 0.41, oak)
      }
    }
    if (!home) finishShop(put, art, b, objects, t, room.active)
    for (const obj of objects)
      furnish(put, art.sign, obj, b, b.gate && t ? Math.max(0, t - (room.started ?? 0)) : t, room.active)
    if (!home && !b.outer) {
      // Wayfinding tokens float over the 3D targets, not the camera.
      sign('…', host.x, 2.07 + Math.sin(t * 2) * 0.038, host.z, 0.53, 0.335)
      const focus = roomOf[b.key].focus
      if (!g.memories.includes(b.key)) {
        const y = 1.87 + 0.08 * Math.sin(t * 2)
        put('box', focus.x, y, focus.z + 0.23, 0.24, 0.24, 0.065, 0xffd169, 0, 0, 0.785)
        put('box', focus.x, y, focus.z + 0.29, 0.103, 0.103, 0.068, 0xb15124, 0, 0, 0.785)
      }
    }
    if (b.outer) {
      sign(b.host, host.x, 2.38, host.z, 2.15, 0.431)
      const focus = roomOf[b.key].focus
      fire.position.set(focus.x, 1.96, focus.z)
      fire.color.set(room.active ? 0x9aeac3 : 0xffbf56)
      fire.intensity = room.active ? 5.7 + Math.sin(t * 5) * 0.7 : 2.65
    } else {
      fire.color.set(0xffac45)
      fire.intensity = 11
      fire.position.set(host.x > 0 ? 3.624 : -3.624, 1.35, -2.24)
    }
    const [localFace, coat] = proprietor(b)
    const speaking = roomPerformance()
    if (!home || room.guest != null)
      person(
        put,
        host.x,
        host.z,
        Math.atan2(room.x - host.x, room.z - host.z),
        home ? 3 + (room.guest % 3) : coat,
        0,
        t,
        true,
        {
          run: 0,
          gesture: speaking ? 'talk' : b.outer ? (room.active ? 'wave' : b.gesture) : '',
          acting: speaking ?? { turn: 0.064 * Math.sin(t * 0.82), look: 1 },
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
    person(
      put,
      room.x,
      room.z,
      room.angle,
      g.role,
      (room.walk * Math.PI) / 0.94,
      t,
      true,
      room.pace ?? (room.moving ? 1 : 0),
      g.hp < 70,
      0,
      g.gear?.wear?.coat,
      g.patrol?.loot > 0,
    )
    flush()
    renderer.render(scene, camera)
  }
  render.pick = (g, x, y) => {
    const room = roomOf[g.inside.key]
    for (const key of ['host', 'focus']) {
      const pos = room[key]
      const v = new T.Vector3(pos.x, 1.01, pos.z).project(camera)
      const pixels = innerHeight / (camera.top - camera.bottom)
      if (
        Math.abs(x - (innerWidth * (1 + v.x)) / 2) < Math.max(25, pixels * (key === 'host' ? 0.61 : 1.18)) &&
        Math.abs(y - (innerHeight * (1 - v.y)) / 2) < Math.max(28, pixels * 1.19)
      )
        return key
    }
  }
  return render
}
