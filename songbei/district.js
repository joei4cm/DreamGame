import { batch, local, randomSequence } from './geometry.js'
import { bus } from './models.js'
import { pins, buildings, streetLamp, busStop } from './addresses.js'

const white = 0xf1f5ff,
  stone = 0x9e9592,
  iron = 0x242738,
  cream = 0xffdc9e,
  red = 0xae3321,
  blue = 0x24526a
const pi = Math.PI
export function district(scene, { materials, sign }) {
  const rand = randomSequence(1996),
    vents = [],
    blocks = []
  function facade(put, x, z, yaw, w, d, id, stories = 2) {
    const p = local(put, x, z, yaw)
    const box = (...args) => p('box', ...args)
    const front = (u, y, v, W, H, c) => box(u, y, v, W, H, 0.105, c)
    const board = (title, u, y, v, W, H, bg, ink) => {
      front(u, y, v, W + 0.13, H + 0.13, iron)
      sign(p, title, u, y, v + 0.057, W, H, bg, ink)
    }
    const roof = (y, W, D, offset, trim) => {
      box(0, y, offset, W, 0.317, D, trim)
      p('snowCap', 0, y + 0.197, offset, W + 0.1, 0.139, D + 0.124, white)
      for (let i = 0; i < W * 2; i++) {
        const a = rand()
        p(
          'icicle',
          rand() * (W - 0.15) - W / 2 + 0.06,
          y - 0.14,
          offset + D / 2,
          0.089,
          0.15 + 0.49 * a,
          0.087,
          0xc5e6ff,
          0,
          0,
          pi,
        )
      }
    }
    const lantern = (u, y, v) => {
      box(u, y + 0.458, v, 0.033, 0.58, 0.033, iron)
      p('ball', u, y, v, 0.758, 0.735, 0.758, 0xb70b0b)
      for (let i = 0; i < 10; i++) {
        const a = (i * pi) / 5
        p('ball', u + 0.173 * Math.sin(a), y, v + 0.173 * Math.cos(a), 0.469, 0.669, 0.469, 0xff3014)
      }
      for (const s of [-1, 1]) p('pole', u, y + 0.346 * s, v, 0.342, 0.106, 0.342, 0xffab1b)
      p('pole', u, y - 0.528, v, 0.112, 0.283, 0.112, red)
      p('halo', u, y, v + 0.421, 2.451, 2.451, 1, 0xff450e)
      p('pool', u, 0.011, v, 4, 5, 1, 0xf14a13, 0, 0, -pi / 2)
    }
    const window = (u, y, W, H, lit = rand() < 0.53, v = 0.09) => {
      front(u, y, v - 0.056, W + 0.217, H + 0.227, 0x41323a)
      p(lit ? 'warm' : 'cold', u, y, v + 0.005, W, H, 1, white)
      box(u, y - H / 2 - 0.07, v, W + 0.367, 0.123, 0.328, stone)
      box(u, y - H / 2 + 0.012, v + 0.143, W + 0.31, 0.062, 0.155, white)
      if (y > 4) {
        p('rust', u, y - H / 2 - 0.45, 0.086, W + 0.26, 0.72, 1, 0xffffff)
      }
      if (lit && y < 4) p('pool', u, 0.013, 1, W * 2.4, 6.9, 1, 0xff9a39, 0, 0, -pi / 2)
    }
    const door = (u, v = 0.026) => {
      front(u, 1.343, v, 1.761, 2.694, iron)
      for (const s of [-1, 1]) {
        front(u + s * 0.402, 1.306, v + 0.073, 0.778, 2.517, 0x77412a)
        p('warm', u + s * 0.407, 1.71, v + 0.134, 0.634, 1.466, 1, white)
        box(u + s * 0.115, 1.09, v + 0.193, 0.044, 0.415, 0.077, cream)
      }
      box(u, 0.096, v + 0.184, 2, 0.182, 0.538, stone)
      p('pool', u, 0.012, v + 1.018, 4.135, 5.801, 1, 0xf38f2d, 0, 0, -pi / 2)
    }
    const civic = id === 0 || id === 5
    const height = stories * 3.24 + 1.293
    const color =
      [
        0xcc694b, 0x993830, 0x965b46, 0x7a7e83, 0xe8cc9c, 0xd3a773, 0xd7dfc2, 0x954535, 0xa44730,
        0xc57851, 0xc39067, 0x8d5146, 0x9a8460, 0xbb6142, 0xad5142, 0xd18961, 0xcc8f53, 0x94abbd,
        0x87b6b4, 0x3e86a4, 0xe7aa76, 0x728992,
      ][id] ?? (rand() > 0.4 ? 0xb85a3c : 0xb88e73)
    p('brick', 0, height / 2, -d / 2, w, height, d, color)
    box(0, 0.379, -d / 2, w + 0.052, 0.758, d + 0.052, 0x514958)
    roof(height, w + 0.482, d + 0.487, -d / 2, civic ? cream : iron)
    if (stories > 1) box(0, 4.041, -d / 2, w + 0.171, 0.205, d + 0.167, civic ? cream : stone)
    for (const side of [-1, 1]) {
      const posters = (side === -1 && id === 0) || (side === 1 && (id === 1 || id === 7))
      const sideWall = local(p, (side * w) / 2, -d / 2, (side * pi) / 2)
      for (let j = 0; j < stories; j++) {
        if (posters && j === 0) continue
        for (let k = 1; k <= Math.floor(d / 2.35); k++) {
          const u = d * (k / (1 + Math.floor(d / 2.35)) - 0.5),
            y = j * 3.24 + 2.043
          sideWall(rand() < 0.38 ? 'warm' : 'cold', u, y, 0.04, 1.285, 1.793, 1, white)
          sideWall('box', u, y - 0.942, 0.102, 1.548, 0.151, 0.245, white)
        }
      }
      if (stories > 1 && side === 1 && id !== 7) {
        // Steel fire escape, rain downpipes and ceramic fuse boxes.
        const u = d * 0.32
        sideWall('box', u, 1.696, 0.11, 0.411, 0.598, 0.249, 0x767973)
        sideWall('box', u, 1.696, 0.24, 0.376, 0.532, 0.021, 0x4b5659)
        for (const t of [-1, 1]) sideWall('pole', u + t * 0.082, 0.741, 0.051, 0.032, 1.41, 0.032, iron)
        for (const t of [-1, 1])
          sideWall(
            'pole',
            u + 0.795 + t * 0.268,
            1.23 + height / 2,
            0.315,
            0.048,
            height - 1,
            0.048,
            iron,
          )
        for (let j = 2.55; j < height + 0.711; j += 0.473)
          sideWall('box', u + 0.795, j, 0.315, 0.588, 0.037, 0.047, iron)
        for (let j = 2.4; j < height; j += 2.848)
          for (const t of [-1, 1])
            sideWall('box', u + 0.795 + t * 0.267, j, 0.157, 0.059, 0.044, 0.304, iron)
      }
      p('pole', side * (w / 2 - 0.19), height / 2, 0.12, 0.135, height, 0.135, 0x633731)
      for (let j = 0; j < stories; j++)
        box(side * (w / 2 - 0.19), 0.991 + 3.24 * j, 0.129, 0.205, 0.072, 0.159, iron)
    }
    // Snow-loaded balconies, steam mains and rooftop TV aerials.
    if (stories > 2 && id !== 7) {
      const a = w * 0.27
      p('pole', a, height + 1.91, -3, 0.047, 3.37, 0.047, iron)
      for (let i = 0; i < 4; i++) {
        box(a, height + 3.36 - i * 0.285, -3, 1.97 - i * 0.26, 0.034, 0.044, iron, 0.46)
      }
      for (let y = 4.1; y < height - 2; y += 3.24) {
        const side = Math.round(y) % 2 === 0 ? 1 : -1
        const u = side * w * 0.259
        box(u, y, 0.57, 2.52, 0.176, 1.23, stone)
        box(u, y + 0.109, 0.639, 2.49, 0.081, 1.18, white)
        box(u, y + 0.59, 1.127, 2.397, 0.85, 0.068, id === 6 ? 0x486472 : 0x744637)
        for (let j = -4; j <= 4; j++) box(u + j * 0.271, y + 0.62, 1.176, 0.039, 0.94, 0.044, iron)
        box(u, y + 1.098, 1.144, 2.47, 0.093, 0.124, white)
        for (const side of [-1, 1]) box(u + side * 1.16, y + 0.629, 0.62, 0.073, 0.893, 0.985, iron)
        if (side === 1) box(u + 0.44, y + 0.824, 1.202, 0.582, 0.659, 0.061, 0x953626)
      }
    }
    if ([2, 8, 13, 1, 4, 14, 18, 20].includes(id)) {
      for (const s of [-1, 1]) {
        board(
          s === 1 ? '瑞 雪 兆 丰 年' : '平 安 迎 新 春',
          s * 1.166,
          1.596,
          0.214,
          0.251,
          2.081,
          '#a21e14',
          '#ffce6b',
        )
        box(s * 3.75, 1.12, 0.247, 0.098, 2.13, 0.094, iron)
      }
      if (id === 4) {
        board('值 班', -2.54, 1.87, 0.29, 1.12, 0.48, '#234062', '#fffbe7')
        for (let i = 0; i < 12; i++)
          p('glow', -3.13 + i * 0.569, 3.034, 0.46, 0.085, 0.085, 0.117, i % 2 ? 0x7cbdef : 0xffb17d)
      }
      if (id === 1) {
        for (let i = 0; i < 15; i++) p('ball', -3.2 + i * 0.457, 2.637, 1.37, 0.095, 0.112, 0.088, cream)
        for (let i = 0; i < 2; i++) {
          const u = i ? 2.48 : -2.48
          board(i ? '今日加映' : '午夜专场', u, 2.027, 0.27, 1.55, 0.481, '#542627', '#ffc679')
          board(i ? '雪夜追踪' : '北风旧事', u, 1.423, 0.27, 1.55, 0.591, '#1c3544', '#fbe6ba')
        }
      }
    }
    if (stories <= 2 && id !== 0 && id !== 5) {
      box(-w * 0.284, height + 0.72, -1.42, 1.62, 1.042, 1.392, 0x644337)
      box(-w * 0.284, height + 1.31, -1.42, 1.81, 0.217, 1.578, white)
      for (let k = 0; k < 4; k++)
        box(-w * 0.284, height + 0.591 + 0.129 * k, -0.708, 1.24, 0.049, 0.078, iron)
    }
    if (stories > 2) {
      // Brick rooftop boiler room and drain stacks.
      p('brick', -1.207, height + 1.113, -d * 0.59, 3.317, 1.906, 2.981, 0x9a523f)
      box(-1.207, height + 2.117, -d * 0.59, 3.532, 0.198, 3.259, white)
      for (let j = 0; j < 3; j++) {
        p('pole', 1.427 + j * 0.541, height + 0.828, -d * 0.692, 0.336, 1.559, 0.336, stone)
        p('pole', 1.427 + j * 0.541, height + 1.531, -d * 0.692, 0.471, 0.157, 0.471, iron)
      }
    }
    if (id === 0 || id === 1 || id === 7) {
      const wall = local(
        p,
        (id === 0 ? -1 : 1) * (w / 2 + 0.091),
        -d * 0.487,
        id === 0 ? -pi / 2 : pi / 2,
      )
      const width = id === 7 ? 11 : 6.377
      sign(
        wall,
        id === 7 ? '安 全 生 产　人 人 有 责' : id === 0 ? '欢　度　春　节' : '录　像　放　映',
        0,
        3.647,
        0,
        width,
        0.83,
        '#9a3022',
        '#ffcc88',
      )
      for (const j of [-1, 1]) {
        wall('box', j * 1.387, 1.697, 0.135, 1.27, 1.931, 0.134, iron)
        wall(j < 0 ? 'poster' : 'movie', j * 1.387, 1.697, 0.21, 1.103, 1.752, 1, white)
      }
    }
    if (id !== 7)
      for (let j = 1; j < stories; j++) {
        const n = Math.floor(w / 2.41)
        for (let k = 0; k < n; k++) {
          const u = ((k - (n - 1) / 2) * w) / n,
            y = 2.363 + j * 3.24
          window(u, y, 1.46, 1.971)
          if ((id === 11 || id === -1) && k % 3 === 0) {
            box(u, y - 0.916, 0.481, 2.058, 0.279, 1.052, stone)
            for (let l = -4; l <= 4; l++) box(u + l * 0.22, y - 0.481, 0.963, 0.043, 0.8, 0.043, iron)
            box(u, y - 0.068, 0.963, 2.09, 0.093, 0.137, white)
          }
        }
      }
    if (civic) {
      for (const s of [-1, 1]) {
        window(s * w * 0.345, 1.793, 1.695, 2.193, true)
        if (id === 5) door(s * 3.04)
        for (const t of [0.223, 0.45]) {
          const u = w * t * s
          p('pole', u, 3.811, 0.656, 0.546, 7.223, 0.546, cream)
          for (const y of [0.371, 7.35]) box(u, y, 0.656, 0.747, 0.465, 0.741, 0xdbb588)
        }
        lantern(s * (w * 0.333), 3.192, 1.13)
      }
      for (let j = 0; j < 3; j++)
        box(0, 0.081 + j * 0.147, 0.916 - j * 0.28, w - 0.199, 0.16, 2.25 - j * 0.54, 0x987b71)
      door(0, 0.234)
      roof(7.732, w + 0.428, 2.107, 0.776, cream)
      // Pediment, snowy sloping cornice, and rooftop insignia.
      for (let j = 0; j < 18; j++) box(0, 8 + j * 0.105, 0.682, w * (1 - j / 18), 0.111, 1.549, red)
      for (const s of [-1, 1]) {
        const a = Math.atan2(1.975, w / 2)
        box((s * w) / 4, 8.973, 0.713, Math.hypot(w / 2, 1.975) + 0.393, 0.245, 1.993, white, 0, -s * a)
      }
      if (id === 0) {
        p('star', 0, 8.688, 1.494, 1.26, 1.26, 0.177, 0xffcf4d)
        p('halo', 0, 8.62, 1.61, 3, 3, 1, 0xff8825)
      } else {
        box(0, 9.301, -0.62, 2.855, 4.62, 3.774, 0xb25936)
        box(0, 11.656, -0.62, 3.233, 0.239, 4.033, white)
        p('clock', 0, 10.063, 1.583, 2.571, 2.571, 1, white)
      }
      board(pins[id].sign, 0, 4.083, 1.21, Math.min(8, w - 0.202), 1.287)
      for (let i = -8; i <= 8; i++) p('glow', i * 0.421, 3.359, 1.209, 0.086, 0.089, 0.103, 0xffda7a)
    } else if (id === 7) {
      for (let j = -2; j <= 2; j++) window(j * 3.13, 6.335, 2.289, 3.179, true)
      for (const s of [-1, 1]) {
        box(s * 1.724, 2.107, 0.107, 3.415, 4.211, 0.187, blue)
        for (let j = 0; j < 6; j++) box(s * (0.333 + 0.55 * j), 2.107, 0.228, 0.074, 4.151, 0.06, iron)
        window(s * 6.15, 2.1, 2.986, 2.613, true)
      }
      board(pins[id].sign, 0, 8.834, 0.167, 9, 1.45)
      for (let j = 0; j < 4; j++) {
        const u = -6 + j * 4
        box(u, height + 0.79, -d / 2, 4.29, 0.235, d + 0.386, white, 0, 0.394)
        front(u + 0.529, height + 0.598, -0.032, 2.992, 1.124, 0x924839)
      }
    } else if (id === 9 || id === 10 || id === 12) {
      window(0, 2.094, w - 1.473, 1.71, true)
      roof(3.07, w + 0.612, 1.849, 0.513, red)
      board(pins[id].sign, 0, 3.735, 0.358, 5, 0.915, id === 10 ? '#1d6463' : '#ae241c')
      if (id === 9) {
        for (const u of [-1.706, 1.706]) {
          box(u, 1.371, 0.893, 1.387, 2.729, 1.377, red)
          p('cold', u, 1.325, 1.589, 1.14, 2.069, 1, white)
          board('电 话', u, 2.537, 1.611, 1.31, 0.374, '#fff1bb', '#b11914')
          box(u, 2.771, 0.893, 1.477, 0.11, 1.457, white)
          box(u + 0.452, 1.307, 1.66, 0.077, 0.508, 0.083, chrome)
        }
      } else {
        box(0, 0.913, 0.303, w - 0.549, 1.511, 0.697, id === 12 ? blue : 0x175e52)
        for (let k = -3; k <= 3; k++) {
          board(
            id === 10 ? ['读者', '晚报', '画刊'][Math.abs(k) % 3] : k + '路',
            k * 0.92,
            1.404,
            0.71,
            0.836,
            0.404,
            k % 2 ? '#eee1b3' : '#ccd8d3',
            k % 2 ? '#c63d29' : '#184476',
          )
          for (let j = 0; j < 4; j++)
            front(k * 0.92, 1.16 - 0.073 * j, 0.706, 0.802, 0.067, j % 2 ? 0xb1a994 : white)
        }
      }
    } else if (id === 3) {
      front(0, 1.523, 0.114, 5.442, 3.044, iron)
      for (let j = 0; j < 15; j++) box(0, 0.178 + j * 0.19, 0.231, 5.201, 0.17, 0.171, 0x58626b)
      board(pins[id].sign, 0, 3.654, 0.264, 6.736, 1.018, '#cfbc8b', '#8a190d')
      for (let j = 0; j < 4; j++) p('tyre', -2.486, 0.169 + j * 0.291, 1, 0.953, 0.287, 0.953, black)
    } else {
      door(0, 0.078)
      for (const s of [-1, 1]) window(s * w * 0.316, 1.832, w * 0.235, 1.939, id >= 0 || rand() > 0.42)
      if (id >= 0) {
        const cool = [4, 6, 11, 13, 14, 17, 18, 19, 21].includes(id)
        board(
          pins[id].sign,
          0,
          3.69,
          0.389,
          id >= 14 ? 7.4 : w - 0.62,
          1.048,
          cool ? '#135067' : '#ab2018',
          cool ? '#eeffc9' : '#ffdf7e',
        )
        if (id === 6) {
          for (let j = 0; j < 2; j++)
            p('glow', 0, height + 0.829, 0, j ? 0.52 : 1.792, j ? 1.792 : 0.52, 0.374, 0xff2825)
        }
        if ([8, 1, 2].includes(id)) {
          for (let j = 0; j < 18; j++) {
            const u = w * ((j + 0.5) / 18 - 0.5)
            box(u, 3.052, 0.657, w / 18, 0.105, 1.434, j % 2 ? red : cream, 0, 0, 0.236)
            front(u, 2.789, 1.326, w / 18, 0.235, j % 2 ? red : cream)
          }
          for (const s of [-1, 1]) lantern(s * 3.353, 2.175, 1.401)
        }
        if (id === 1 || id === 8 || id === 13) {
          const name = id === 1 ? '录像厅' : id === 8 ? '水饺' : '浴池'
          box(w / 2 - 0.477, 5.472, 1.02, 0.282, 3.94, 1.411, iron)
          for (const s of [-1, 1])
            sign(
              p,
              name,
              w / 2 - 0.477 + s * 0.149,
              5.472,
              1.02,
              1.365,
              3.85,
              '#c72a21',
              '#ffeda3',
              (s * pi) / 2,
            )
        }
      }
    }
  }
  const chrome = 0xd2dee5,
    black = 0x21202b
  function chimney(put, x, z, h) {
    const p = local(put, x, z)
    p('pole', 0, h / 2, 0, 2.156, h, 2.156, 0x803829)
    for (let i = 0; i < 3; i++) p('pole', 0, h - 1 - i * 2.292, 0, 2.195, 1.073, 2.195, 0xe8cdb0)
    for (let i = 0; i < h; i += 1.87) p('pole', 0, i, 0, 2.233, 0.113, 2.233, iron)
    p('pole', 0, h, 0, 2.314, 0.342, 2.314, iron)
    vents.push({ x, z, h })
  }
  for (const x of [-60, -20, 20, 60])
    for (const z of [-60, -20, 20, 60]) {
      const block = batch(scene, materials),
        put = block.put
      blocks.push({ x, z, block })
      put('shade', x, 0.008, z, 32, 32, 1, 0x19112e, 0, 0, -pi / 2)
      for (const b of buildings.filter((b) => b.bx === x && b.bz === z)) {
        const { id } = b
        const levels = b.big
          ? id === 7
            ? 3
            : 2
          : [1, 2, 3, 9, 10, 12].includes(id)
            ? 1
            : [0, 4, 8, 13].includes(id)
              ? 2
              : [6, 11].includes(id)
                ? 4
                : 2 + Math.floor(rand() * 4)
        const angle = b.face === 1 ? 0 : pi
        facade(put, b.x, b.z, angle, b.big ? 16 : 8.097, b.big ? 16 : 7.94, id, levels)
        if (id < 0) {
          const p = local(put, b.x, b.z, angle)
          p('box', 0, 3.414, 0.22, 4.841, 0.928, 0.29, iron)
          if (b.kind === '商店' || b.kind === '饭馆' || b.kind === '书店') {
            for (let i = 0; i < 12; i++) {
              const c = i % 2 ? 0xf3d99f : b.kind === '饭馆' ? 0xa23126 : 0x246054
              p('box', -2.75 + i * 0.5, 2.76, 0.819, 0.51, 0.127, 1.56, c, 0, 0, 0.179)
              p('box', -2.75 + i * 0.5, 2.566, 1.561, 0.51, 0.221, 0.101, c)
              p('box', -2.75 + i * 0.5, 2.859, 0.77, 0.509, 0.078, 1.49, white, 0, 0, 0.179)
            }
          }
          if (b.kind === '民居') {
            p('box', 0, 2.88, 0.6, 2.55, 0.187, 1.48, stone)
            p('box', 0, 3.002, 0.6, 2.63, 0.125, 1.51, white)
            for (const side of [-1, 1])
              p('box', side * 1.102, 2.491, 0.642, 0.081, 0.085, 1.264, iron, 0, 0, -0.61)
          }
          sign(p, b.name, 0, 3.414, 0.375, 4.721, 0.799, b.key % 2 ? '#285859' : '#893428', '#ffe6a2')
          sign(p, b.address, 1.177, 1.977, 0.11, 0.623, 0.294, '#153a64', '#fcffff')
          p('glow', 0, 2.802, 0.291, 0.648, 0.073, 0.231, 0xffdb93)
        }
        if (id === 7) {
          chimney(put, x - 6, z - 4, 23)
          chimney(put, x + 3, z - 4, 27)
        }
      }
      if (Math.abs(x) === 60 && z === -60) chimney(put, x, z, 24)
      if (x === -60 && z === -20) bus(put, sign, busStop.x, busStop.z, busStop.angle)
      furnishings(block.streetProp, x, z, rand)
      block.flush()
    }
  for (const b of buildings.filter((b) => b.id >= 14)) {
    const block = batch(scene, materials)
    blocks.push({ x: b.x, z: b.z, block })
    const yaw = b.face === 1 ? 0 : pi
    const p = local(block.put, b.x, b.z, yaw)
    p('shade', 0, 0.008, -4, 30, 18, 1, 0x211632, 0, 0, -pi / 2)
    facade(block.put, b.x, b.z, yaw, 16, 7.94, b.id, [5, 3, 1, 2, 6, 1, 1, 1][b.id - 14])
    for (const s of [-1, 1]) {
      if (b.id === 14 || b.id === 18 || b.id === 20) {
        p('ball', s * 2.35, 2.5, 0.65, 0.74, 0.78, 0.74, 0xe2210d)
        p('pole', s * 2.35, 2.58, 0.65, 0.24, 1.14, 0.24, cream)
        p('halo', s * 2.35, 2.5, 1.04, 2.2, 2.2, 1, 0xff420c)
      }
      if (b.id === 15)
        sign(p, s === 1 ? '天天向上' : '好好学习', s * 5.8, 3.68, 0.4, 3, 0.85, '#902419', '#ffdea0')
      p('pole', s * 7.3, 2.5, 1, 0.1, 5, 0.1, iron)
      p('glow', s * 7.3, 5, 1, 0.44, 0.39, 0.44, 0xffdb86)
      p('halo', s * 7.3, 5, 1, 4, 4, 1, 0xffa656)
      p('pool', s * 7.3, 0.019, 1, 7, 9, 1, 0xffbb68, 0, 0, -pi / 2)
    }
    if (b.id === 15) {
      p('pole', 0, 12, -0.7, 0.09, 5, 0.09, iron)
      p('box', 1.05, 13.72, -0.7, 2.1, 1.36, 0.1, red)
      p('star', 0.42, 13.98, -0.63, 0.46, 0.46, 0.04, cream)
      for (let k = 0; k < 4; k++)
        p(
          'star',
          0.72 + 0.12 * Math.sin((k * pi) / 3),
          14.25 - k * 0.17,
          -0.63,
          0.135,
          0.135,
          0.04,
          cream,
        )
    }
    block.flush()
  }
  return { vents, blocks }
}

function furnishings(put, x, z, rand) {
  for (let i = 0; i < 4; i++) {
    const a = (i * pi) / 2,
      s = Math.sin(a),
      c = Math.cos(a)
    const p = local(put, x + s * 12, z + c * 12, a)
    for (let j = -5; j <= 5; j++) {
      p('box', j * 2.1, 0.046, 0.408, 2.073, 0.109, 0.268, stone)
      if (j % 3 === 0) p('frost', j * 2.1, 0.083, 0.18, 1.6 + rand(), 0.49, 0.775, white)
    }
    const u = streetLamp(x, z, i)
    p('pole', u, 3.156, 0, 0.159, 6.375, 0.159, iron)
    p('pole', u, 0.558, 0, 0.281, 1.21, 0.281, iron)
    if (i % 2 === 1) {
      // Enamel utility pole numbers with taped paper notices.
      p('box', u, 1.68, 0.093, 0.206, 0.242, 0.013, 0xd5c4a4)
      p('box', u, 1.719, 0.105, 0.174, 0.037, 0.011, 0x8d3328)
      p('box', u, 1.648, 0.104, 0.156, 0.014, 0.012, 0x3a3330)
      p('box', u, 1.609, 0.104, 0.144, 0.016, 0.012, 0x3a3330)
    }
    p('pole', u, 6.203, 0.863, 0.101, 2.044, 0.101, iron, 0, 0, 1.295)
    p('box', u, 6.421, 1.932, 0.489, 0.214, 0.946, iron)
    p('glow', u, 6.302, 1.932, 0.437, 0.112, 0.857, 0xffecab)
    for (const r of [0, pi / 2, pi, pi * 1.5]) p('halo', u, 6.225, 1.932, 4.28, 4.28, 1, 0xffa745, r)
    p('pool', u, 0.009, 1.4, 10.3, 12.1, 1, 0xf79330, 0, 0, -pi / 2)
    p('reflection', u, 0.026, 3.544, 1.355, 8.6, 1, 0xffb868, 0, 0, -pi / 2)
    // Sagging utility wires.
    if (i % 2 === 0) {
      p('pole', 0, 4.105, 0, 0.227, 8.309, 0.227, 0x61463b)
      p('box', 0, 7.45, 0, 0.153, 0.162, 2.705, iron)
      for (const side of [-1, 1]) {
        p('pole', 0, 7.629, side, 0.128, 0.334, 0.128, cream)
        for (let j = 0; j < 12; j++) {
          const h = (n) => 7.74 - 0.039 * n * (12 - n)
          const dy = h(j + 1) - h(j)
          p(
            'pole',
            ((j + 0.5) * 40) / 12,
            (h(j) + h(j + 1)) / 2,
            side,
            0.037,
            Math.hypot(40 / 12, dy) + 0.034,
            0.037,
            iron,
            0,
            -Math.atan2(40 / 12, dy),
          )
        }
      }
    }
    // Snow caught on the forks of a bare poplar.
    p('shade', 7, 0.016, -0.48, 3.61, 2.629, 1, 0x171937, 0, 0, -pi / 2)
    p('pole', 7, 1.831, -0.48, 0.236, 3.681, 0.236, 0x35272d)
    for (let k = 0; k < 7; k++) {
      const angle = k * 2.4
      const branch = local(p, 7, -0.48, angle)
      const y = 2.548 + k * 0.34
      branch('pole', 0.571, y, 0, 0.108, 2.298, 0.108, 0x483039, 0, -0.536)
      branch('pole', 1.518, y + 0.943, 0, 0.059, 1.662, 0.059, 0x483039, 0, -0.983)
      branch('pole', 1.237, y + 1.539, 0, 0.069, 1.547, 0.069, 0x483039, 0, -0.196)
      for (const tip of [-1, 1]) {
        branch(
          'pole',
          1.969 + tip * 0.153,
          y + 1.735,
          tip * 0.168,
          0.031,
          1.287,
          0.031,
          0x3e3331,
          0,
          -0.37 * tip,
          0.29 * tip,
        )
        branch(
          'pole',
          1.417 + tip * 0.124,
          y + 2.467,
          tip * 0.121,
          0.027,
          0.769,
          0.027,
          0x382b29,
          0,
          -0.406 * tip,
          0.25 * tip,
        )
      }
      branch('leaf', 1.33, y + 1.28, 0, 2.82, 2.87, 2.62, k % 2 ? 0xffffff : 0xddd9c6)
      branch('frost', 1.533, y + 1.068, 0, 0.88, 0.143, 0.196, white, 0, 0.562)
    }
    if (i !== 0 || (x === 60 && z === -20)) continue
    // Roadster bicycle with a rear rack.
    const bike = local(p, 1.129, -2.966, -0.213)
    for (const b of [-1, 1]) {
      bike('wheel', b * 0.581, 0.352, 0, 0.704, 0.704, 0.683, iron)
      bike('wheel', b * 0.581, 0.352, 0, 0.641, 0.641, 0.272, stone)
      for (let j = 0; j < 6; j++)
        bike('box', b * 0.581, 0.352, 0, 0.61, 0.012, 0.012, stone, 0, (j * pi) / 6)
      bike('pole', b * 0.332, 0.583, 0, 0.053, 0.663, 0.055, iron, 0, b * 0.791)
      bike('pole', b * 0.154, 0.543, 0, 0.048, 0.59, 0.048, blue, 0, -b * 0.598)
    }
    bike('box', -0.069, 0.803, 0, 0.914, 0.048, 0.043, blue)
    bike('box', 0.518, 0.698, 0, 0.056, 0.808, 0.051, iron, 0, 0.201)
    bike('box', 0.428, 1.077, 0, 0.081, 0.043, 0.53, iron)
    bike('round', -0.268, 0.921, 0, 0.291, 0.124, 0.214, 0x552d1e)
    bike('box', -0.613, 0.756, 0, 0.468, 0.041, 0.216, stone)
    bike('shade', 0, 0.018, 0, 2.794, 0.664, 1, 0x160e22, 0, 0, -pi / 2)
  }
}
