// Each address gets a permanent set. No decoration is rolled on entry.
// Wall colour, trim, metal or wood, light and the two back-wall bays.
const sets = {
  家属楼: [0xe5c79a, 0x644139, 0xb07848, 0xffd39b, 'portrait', 'radio'],
  宿舍: [0xb6c4b6, 0x3d5d59, 0x854d34, 0xffe4ac, 'bunks', 'wash'],
  校舍: [0xe7d6a9, 0x236559, 0x94542e, 0xfff4d6, 'abacus', 'honours'],
  阅读: [0xd8bc87, 0x24483b, 0x612f22, 0xffca76, 'library', 'prints'],
  报刊: [0xf3d191, 0x2c534b, 0x974329, 0xffdfad, 'prints', 'mail'],
  面馆: [0xedba78, 0x7b3121, 0x8d5227, 0xffb86f, 'noodles', 'bowls'],
  水饺: [0xf1c682, 0x85261c, 0x6d361f, 0xffc573, 'garlic', 'bowls'],
  派出所: [0xc1c9b5, 0x284a50, 0x634732, 0xbcedff, 'case', 'keys'],
  居委会: [0xe4c595, 0x345356, 0x985236, 0xffe3af, 'honours', 'case'],
  供销社: [0xd7cb97, 0x295862, 0xb64c30, 0xffeec2, 'cloth', 'bottles'],
  副食: [0xf0ce88, 0x924725, 0x5b422a, 0xffd5a3, 'bottles', 'garlic'],
  站台: [0xb6c9bd, 0x234459, 0x6d5140, 0xffe9b6, 'depart', 'bags'],
  江岸: [0xabc1c1, 0x36576b, 0x995938, 0xbddeff, 'buoy', 'oars'],
  诊室: [0xd6e1d8, 0x528078, 0xf3eee1, 0xdbfaff, 'cross', 'chart'],
  影院: [0x632834, 0x331a29, 0xad6d32, 0xfca771, 'film', 'poster'],
  剧场: [0x8f3032, 0x501428, 0xc99342, 0xffc073, 'drape', 'drape'],
  澡堂: [0xd2e1d7, 0x478e91, 0x734330, 0xe4ffff, 'wash', 'keys'],
  邮电: [0xc7c8a7, 0x1e5744, 0xb58143, 0xffe4ba, 'mail', 'switch'],
  表行: [0xcaa86f, 0x4b2d24, 0xa3733e, 0xffc177, 'pendulum', 'clocks'],
  机修: [0x8c9b96, 0x343f49, 0xa44623, 0xc6e6ff, 'wheels', 'oil'],
  锅炉: [0x897769, 0x3a504e, 0x93372a, 0xff9d59, 'gauges', 'pipes'],
  煤场: [0x7a7065, 0x373d3e, 0xd09429, 0xffc37b, 'pulley', 'oil'],
  电台: [0x938776, 0x36595a, 0x743728, 0xefcb89, 'meters', 'switch'],
  货站: [0xaca088, 0x4a4832, 0x8b532a, 0xf6d598, 'bags', 'crates'],
  船台: [0xb9cbcb, 0x314c53, 0x8e4e2e, 0xe0effa, 'buoy', 'pulley'],
  灯塔: [0xe1d4ba, 0x243c50, 0xa33022, 0xffce80, 'oars', 'signal'],
}
const rooms = {
  民居: '家属楼',
  职工宿舍: '宿舍',
  书店: '阅读',
  阅览室: '阅读',
  饭馆: '面馆',
  车间: '表行',
  钟表修理: '表行',
  商店: '供销社',
  候车室: '站台',
  诊室: '诊室',
  卫生所: '诊室',
  值班室: '居委会',
  电话局: '邮电',
  邮电所: '邮电',
  剧场: '剧场',
  影厅: '影院',
  学校: '校舍',
  浴池: '澡堂',
  绞车房: '煤场',
  发射台: '电台',
  理货所: '货站',
  船台: '船台',
  灯塔: '灯塔',
  供热站: '锅炉',
}
const choices = {
  16: '锅炉',
  23: '副食',
  34: '派出所',
  37: '机修',
  39: '水饺',
  40: '报刊',
  60: '副食',
  61: '机修',
  63: '江岸',
  65: '江岸',
}
const variations = ['wall', 'trim', 'wood', 'light', 'left', 'right']
export function roomDesign(b) {
  const family =
    choices[b.key] ?? (b.name.includes('宿舍') ? '宿舍' : b.name.includes('副食') ? '副食' : rooms[b.kind])
  const result = Object.fromEntries(variations.map((name, i) => [name, sets[family][i]]))
  const industrial = ['锅炉', '煤场', '船台', '电台', '机修', '货站'].includes(family)
  const vintage = ['家属楼', '宿舍', '表行', '阅读', '水饺', '面馆', '剧场', '影院'].includes(family)
  const striped = family === '供销社' || family === '副食'
  const seed = (b.key * 47 + 13) % 127
  // The district's wood stain and plaster age stay fixed across visits.
  const mixTone = (c, target, mix) =>
    [16, 8, 0].reduce(
      (r, k) => r + (Math.round(((c >> k) & 255) * (1 - mix) + ((target >> k) & 255) * mix) << k),
      0,
    )
  const finish = [0x803234, 0x224045, 0x244a62, 0x70462a, 0x3b593b, 0x61364b][seed % 6]
  result.trim = mixTone(result.trim, finish, 0.14 + 0.057 * (seed % 7))
  result.wall = mixTone(result.wall, finish, 0.023 * ((seed * 5) % 8))
  result.wood = mixTone(result.wood, finish, 0.033 * ((seed * 3) % 11))
  const swap = seed % 2 && !['水饺', '面馆', '剧场'].includes(family)
  if (swap) [result.left, result.right] = [result.right, result.left]
  return { ...result, family, industrial, vintage, striped, seed }
}

const brown = 0x412a23,
  black = 0x21282a,
  brass = 0xe5ad52,
  paper = 0xffe3ad,
  red = 0xbb3827
const inks = [0x224855, 0x75302a, 0xab742f, 0x526644, 0xd9bc7f, 0x603f31]
const pi = Math.PI
// A shallow recessed cabinet, independent of the walking and action volumes.
// All dimensions are in metres, relative to the centre of the wall bay.
function bay(put, d, x, type, t, minutes) {
  const { wood, trim, seed } = d
  const shape = (k, u, y, z, w, h, l, c, roll = 0, tilt = 0) =>
    put(k, x + u, y, -3.89 + z, w, h, l, c, 0, roll, tilt)
  const box = (...a) => shape('box', ...a)
  const beam = (...a) => shape('ashwood', ...a)
  const circle = (u, y, z, w, c) => shape('pole', u, y, z, w, 0.032, w, c, 0, pi / 2)
  const ring = (u, y, z, w, c) => shape('wheel', u, y, z, w, w, w, c)
  const ink = (i) => inks[(seed + Math.abs(i)) % inks.length]
  const line = (a, b, c, e, z, width, color) => {
    const len = Math.hypot(c - a, e - b)
    box((a + c) * 0.5, (b + e) * 0.5, z, len, width, 0.027, color, Math.atan2(e - b, c - a))
  }
  const face = (u, y, r, angle, clock = true) => {
    circle(u, y, 0.18, 2 * r, black)
    circle(u, y, 0.211, r * 1.86, paper)
    ring(u, y, 0.23, 2 * r, brass)
    for (let j = 0; j < 12; j++) {
      const a = (j * pi) / 6
      line(
        u + Math.sin(a) * r * 0.68,
        y + Math.cos(a) * r * 0.68,
        u + Math.sin(a) * r * 0.82,
        y + Math.cos(a) * r * 0.82,
        0.26,
        0.017,
        brown,
      )
    }
    line(
      u,
      y,
      u + Math.sin(angle) * r * 0.66,
      y + Math.cos(angle) * r * 0.66,
      0.28,
      0.027,
      clock ? black : red,
    )
    if (clock)
      line(
        u,
        y,
        u + Math.sin((minutes * pi) / 360) * r * 0.44,
        y + Math.cos((minutes * pi) / 360) * r * 0.44,
        0.285,
        0.043,
        brown,
      )
    circle(u, y, 0.31, 0.056, brass)
  }
  const shelf = (y) => beam(0, y, 0.16, 1.51, 0.057, 0.29, wood)
  if (type === 'drape') {
    for (let j = -5; j <= 5; j++)
      shape('pole', j * 0.143, 1.91, 0.2, 0.194, 3.62, 0.25, j % 2 ? 0x821821 : 0xb32729)
    for (let j = -5; j <= 5; j++) circle(j * 0.136, 3.17 + 0.012 * j * j, 0.38, 0.238, brass)
    return
  }
  beam(0, 2.03, 0.031, 1.59, 2.05, 0.088, wood)
  box(0, 2.03, 0.088, 1.46, 1.92, 0.033, trim)
  for (const sign of [-1, 1]) beam(sign * 0.756, 2.03, 0.125, 0.064, 2.03, 0.119, brown)
  shelf(1.06)
  shelf(3.01)
  switch (type) {
    case 'pendulum': {
      const u = 0.23 * Math.sin(3.41 * t)
      line(0, 2.08, u, 1.39, 0.2, 0.038, brass)
      circle(u, 1.39, 0.23, 0.275, brass)
      face(0, 2.41, 0.536, (minutes * pi) / 30)
      break
    }
    case 'depart':
    case 'clocks':
      face(0, 2.45, 0.49, (minutes * pi) / 30)
      for (const i of [-1, 1])
        if (type === 'clocks') face(0.35 * i, 1.54, 0.301, (minutes * pi) / 30)
        else {
          circle(i * 0.33, 1.47, 0.19, 0.48, paper)
          line(i * 0.51, 1.47, i * 0.15, 1.47, 0.23, 0.05, black)
          line(i * 0.15, 1.47, i * 0.28, 1.61, 0.23, 0.05, black)
        }
      break
    case 'bunks':
    case 'library':
    case 'prints':
    case 'cloth':
    case 'bags':
    case 'crates':
    case 'bowls':
    case 'oil':
    case 'bottles':
      for (let r = 0; r < 3; r++) {
        const y = 1.12 + r * 0.609
        shelf(y)
        if (type === 'library' || type === 'prints') {
          for (let i = 0; i < 11; i++) {
            const h = 0.32 + ((i * 13 + r * 4 + seed) % 9) * 0.026
            const u = (i - 5) * 0.124
            box(u, y + h / 2, 0.194, 0.108, h, 0.209, ink(i + r))
            box(u, y + h * 0.78, 0.303, 0.084, 0.029, 0.015, paper)
          }
          if (type === 'prints')
            shape(r % 2 ? 'poster' : 'movie', 0.2, y + 0.268, 0.34, 0.385, 0.52, 1, paper)
        } else if (type === 'oil' || type === 'bottles') {
          for (let i = -3; i <= 3; i++) {
            const u = 0.196 * i,
              c = type === 'oil' ? ink(i + r) : i % 2 ? 0x556530 : 0x793d1e
            shape('pole', u, y + 0.182, 0.19, 0.137, 0.317, 0.14, c)
            shape('pole', u, y + 0.372, 0.19, 0.061, 0.144, 0.061, c)
            shape('pole', u, y + 0.449, 0.19, 0.074, 0.034, 0.074, brass)
            shape('pole', u, y + 0.185, 0.19, 0.14, 0.121, 0.143, ink(i + 2 * r))
          }
        } else if (type === 'bowls') {
          for (let i = -1; i <= 1; i++)
            for (let k = 0; k < 3 + ((r + i + seed) % 3); k++) {
              shape('dish', i * 0.45, y + 0.061 + k * 0.077, 0.173, 1, 1, 1, paper)
              shape('pole', i * 0.45, y + 0.12 + k * 0.077, 0.173, 0.323, 0.018, 0.323, ink(r))
            }
        } else if (type === 'cloth' || type === 'bunks') {
          for (let i = 0; i < 4; i++) {
            shape('round', 0, y + 0.1 + i * 0.119, 0.19, 1.19, 0.117, 0.24, ink(i + r))
            box(-0.36, y + 0.1 + i * 0.119, 0.309, 0.066, 0.11, 0.016, paper)
          }
        } else {
          shape('round', 0, y + 0.27, 0.195, 1.21, 0.44, 0.21, type === 'crates' ? 0xaf743e : ink(r))
          for (const s of [-1, 1]) box(0.38 * s, y + 0.27, 0.31, 0.08, 0.43, 0.03, brown)
          box(0, y + 0.27, 0.31, 0.23, 0.11, 0.02, brass)
          if (type === 'bags') ring(0, y + 0.481, 0.2, 0.196, brown)
        }
      }
      break
    case 'wheels':
    case 'film':
    case 'buoy':
    case 'pulley':
      for (const i of type === 'buoy' ? [0] : [-1, 1]) {
        const u = i * 0.22,
          y = 2.02 + 0.45 * i,
          w = i ? 0.856 : 1.22
        if (type === 'wheels' || type === 'film') circle(u, y, 0.167, w, type === 'film' ? 0xc4be99 : black)
        for (const r of [0.56, 0.7, 0.83, 0.94])
          ring(u, y, 0.223, w * r, type === 'buoy' ? 0xdd4b26 : type === 'wheels' ? black : brass)
        for (let j = 0; j < 6; j++) {
          const a = (pi * j) / 3 + (type === 'film' ? t * 0.82 : 0)
          if (type === 'film')
            circle(u + Math.cos(a) * w * 0.291, y + Math.sin(a) * w * 0.291, 0.285, 0.149, black)
          else
            box(
              u + Math.cos(a) * w * 0.332,
              y + Math.sin(a) * w * 0.332,
              0.273,
              w * 0.219,
              0.088,
              0.033,
              type === 'buoy' ? paper : brass,
              a,
            )
        }
        if (type === 'pulley') beam(u + 0.32, y - 0.358, 0.15, 0.047, 1.02, 0.07, paper)
      }
      break
    case 'gauges':
    case 'pipes':
    case 'meters':
    case 'signal':
      for (let j = -2; j <= 2; j++) {
        shape('pole', j * 0.267, 1.952, 0.162, 0.113, 1.707, 0.11, j % 2 ? 0x9e4128 : 0x99a396)
        for (const y of [1.4, 2.41]) shape('pole', j * 0.267, y, 0.161, 0.15, 0.092, 0.15, brass)
      }
      for (const s of [-1, 1]) {
        if (type === 'pipes') ring(0.28 * s, 2.1 + s * 0.36, 0.26, 0.43, red)
        else if (type === 'signal')
          shape('glow', 0, 2 + s * 0.44, 0.238, 0.408, 0.398, 0.109, s > 0 ? 0xe9321c : 0x92e88b)
        else face(0.29 * s, 2.1 + s * 0.364, 0.361, s + 0.31 * Math.sin(t * 1.4 + s), false)
      }
      break
    case 'abacus':
    case 'switch':
    case 'mail':
    case 'keys':
      for (let i = 0; i < 6; i++) {
        const y = 1.265 + i * 0.282
        beam(0, y, 0.164, 1.36, 0.044, 0.13, wood)
        for (let j = -2; j <= 2; j++) {
          const u = 0.25 * j
          if (type === 'abacus') circle(u + (j >= 1 ? 0.108 : 0), y, 0.24, 0.17, j === 0 ? red : brass)
          if (type === 'switch')
            shape(
              (i + j + seed) % 7 === 0 ? 'glow' : 'ball',
              u,
              y + 0.114,
              0.21,
              0.075,
              0.075,
              0.09,
              i % 2 ? 0xd68725 : 0x83dc85,
            )
          if (type === 'keys') {
            ring(u, y + 0.117, 0.227, 0.083, brass)
            box(u, y + 0.043, 0.238, 0.029, 0.122, 0.019, paper)
          }
          if (type === 'mail') {
            box(u, y + 0.105, 0.195, 0.228, 0.169, 0.105, ink(i + j))
            box(u, y + 0.116, 0.254, 0.102, 0.04, 0.015, paper)
          }
        }
      }
      break
    case 'oars':
      for (const s of [-1, 1]) {
        line(-s * 0.49, 1.19, s * 0.49, 2.83, 0.185, 0.061, brass)
        shape('round', s * 0.357, 2.61, 0.23, 0.212, 0.638, 0.101, paper, -s * 0.54)
      }
      break
    case 'noodles':
    case 'garlic':
    case 'wash':
      for (let k = -2; k <= 2; k++) {
        const u = k * 0.267
        if (type === 'wash') {
          box(u, 2.17, 0.164, 0.232, 1.3 + 0.11 * Math.sin(k + seed), 0.1, k % 2 ? paper : ink(k))
          for (let i = 0; i < 2; i++) box(u, 1.7 + i * 0.09, 0.22, 0.23, 0.032, 0.017, trim)
        } else
          for (let n = 0; n < 7; n++) {
            if (type === 'garlic')
              shape(
                'ball',
                u + 0.044 * Math.cos(n * 3),
                2.79 - 0.183 * n + 0.057 * Math.sin(k),
                0.19,
                0.134,
                0.182,
                0.116,
                k % 2 ? 0xcf3620 : paper,
              )
            else
              shape(
                'pole',
                u + (n - 3) * 0.026,
                2.09,
                0.18,
                0.024,
                1.48 + 0.17 * Math.sin(k + n),
                0.028,
                paper,
              )
          }
        box(u, 2.889, 0.176, 0.162, 0.13, 0.09, red)
      }
      break
    case 'cross':
      circle(0, 2.13, 0.166, 1.25, paper)
      box(0, 2.13, 0.22, 0.249, 0.879, 0.032, red)
      box(0, 2.13, 0.224, 0.876, 0.25, 0.034, red)
      break
    case 'chart':
      box(0, 2, 0.138, 1.34, 1.77, 0.042, paper)
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 3; j++) {
          const unit = 0.061 - 0.0061 * i,
            u = (j - 1) * 0.373,
            y = 2.66 - 0.246 * i,
            sg = (j + i) % 2 ? 1 : -1
          for (let k = -1; k <= 1; k++)
            box(u, y + k * unit * 1.28, 0.175, unit * 2.46, unit * 0.57, 0.017, black)
          box(u + sg * unit, y, 0.175, unit * 0.55, unit * 3, 0.018, black)
        }
      break
    case 'radio':
      for (let i = 0; i < 9; i++) box(-0.57 + i * 0.09, 2, 0.2, 0.047, 0.798, 0.14, wood)
      for (const s of [-1, 1]) circle(0.432, 2 + 0.2 * s, 0.24, 0.227, brass)
      break
    case 'case':
    case 'honours':
      box(0, 2, 0.123, 1.4, 1.77, 0.068, 0x98673d)
      for (let i = 0; i < 6; i++) {
        const u = ((i % 3) - 1) * 0.421,
          y = 1.62 + 0.765 * Math.floor(i / 3),
          a = type === 'case' ? 0.13 * Math.sin(i + seed) : 0
        box(u, y, 0.18, 0.38, 0.554, 0.028, paper, a)
        for (let j = 0; j < 4; j++)
          box(u, y + 0.109 - j * 0.074, 0.21, 0.249, 0.024, 0.012, j === 0 ? red : trim)
        circle(u + 0.089, y - 0.163, 0.218, 0.078, red)
        if (type === 'case' && i > 0) line(u, y, -u, 4 - y, 0.24 + 0.005 * i, 0.022, red)
      }
      break
    default:
      shape(type === 'portrait' ? 'poster' : 'movie', 0, 2.025, 0.172, 1.25, 1.82, 1, paper)
  }
}
const designs = new Map()
export function designFor(b) {
  if (!designs.has(b)) designs.set(b, roomDesign(b))
  return designs.get(b)
}

export function dressRoom(put, b, t, minutes, top, home) {
  const d = designFor(b)
  const { seed, wood, trim, vintage, industrial, striped, family } = d
  const box = (...a) => put('box', ...a)
  const beam = (...a) => put('ashwood', ...a)
  const textile = ['家属楼', '宿舍', '水饺', '阅读', '面馆'].includes(family)
  const clinic = family === '诊室' || family === '澡堂'
  const dark = family === '剧场' || family === '影院'
  for (const side of [-1, 1]) {
    const x = side * 3.45
    bay(put, d, x, side < 0 ? d.left : d.right, t, minutes)
    // Wall finishes, including a continuous dado behind the furniture.
    box(2.5 * side, 0.534, -3.91, 4.99, 1.044, 0.07, trim)
    beam(2.5 * side, 1.07, -3.835, 4.99, 0.087, 0.097, wood)
    if (clinic) {
      for (let i = 0; i < 12; i++)
        for (let j = 0; j < 3; j++)
          put(
            'terrazzo',
            side * (i + 0.5) * 0.409,
            0.18 + j * 0.339,
            -3.86,
            0.4,
            0.33,
            0.032,
            (i + j) % 2 ? 0x9ccac4 : 0x8dbab3,
          )
    } else for (let i = 0; i < 13; i++) beam(side * (0.14 + i * 0.382), 0.512, -3.84, 0.03, 1, 0.039, wood)
    // Side walls have different window treatments and opening proportions.
    const extra = ['宿舍', '家属楼', '江岸', '澡堂', '船台', '灯塔', '电台', '货站', '煤场'].includes(family)
    if (extra)
      for (const z of [-1.96, 1.845]) {
        box(side * 4.83, 2.1, z, 0.16, 1.82, 2.94, trim)
        put('paneWeather', side * 4.73, 2.12, z, 2.7, 1.57, 1, 0xffffff, (-side * pi) / 2)
        for (let j = -1; j <= 1; j++) beam(side * 4.7, 2.1, z + 0.685 * j, 0.077, 1.67, 0.054, wood)
        beam(side * 4.685, 2.35, z, 0.077, 0.083, 2.83, wood)
        beam(side * 4.68, 1.284, z, 0.308, 0.094, 2.97, wood)
      }
    if (clinic || industrial)
      for (const z of [-2.1, 1.7]) {
        const count = 2 + (seed % 6)
        for (let i = 0; i < count; i++)
          box(side * 4.62, 2.91 - i * 0.098, z, 0.127, 0.07, 2.79, clinic ? 0xe5e2bf : 0x536268)
      }
    if (textile) {
      for (const z of [-3.25, 2.87]) {
        for (let j = 0; j < 6; j++) {
          const u = j * 0.073
          put(
            'pole',
            side * (4.567 + 0.071 * Math.cos(j * 2.82)),
            2.233,
            z + u,
            0.138,
            1.9 + 0.024 * Math.sin(j),
            0.128,
            j % 2 ? trim : wood,
          )
          put('pole', side * (4.567 + 0.071 * Math.cos(j * 2.82)), 1.91, z + u, 0.145, 0.063, 0.136, brass)
        }
      }
    }
    if (top) continue
    if (industrial) {
      for (let i = 0; i < 3; i++) {
        const u = side * (2.85 + i * 0.38)
        put('pole', u, 3.724, 0, 0.21, 7.8, 0.21, i === 1 ? wood : trim, 0, 0, pi / 2)
        for (let k = -3; k <= 3; k += 2) put('pole', u, 3.724, k, 0.26, 0.119, 0.26, brass, 0, 0, pi / 2)
      }
      for (let k = 0; k < 5; k++)
        box(side * (0.427 + 0.88 * k), 3.51, -1.97, 1.09, 0.071, 0.093, trim, (k % 2 ? 1 : -1) * 0.52)
    } else if (vintage) {
      for (let i = 1; i < 5; i++) beam(side * i * 1.08, 3.96, 0, 0.135, 0.117, 7.97, wood)
      for (let i = -3; i <= 3; i++) beam(side * 2.48, 3.921, i * 1.18, 4.95, 0.122, 0.124, wood)
    }
    if (striped || family === '面馆' || family === '水饺') {
      // Short scalloped cloth awning; leave the main sign and doors clear.
      for (let j = 0; j < 10; j++) {
        const u = side * (1.87 + 0.304 * j),
          color = j % 2 ? paper : trim
        box(u, 3.371, -3.379, 0.305, 0.065, 1.11, color, 0, 0, 0.261)
        shapeValance(put, u, color)
      }
    }
    if (dark) {
      for (let j = 0; j < 4; j++)
        put('pole', side * (4.26 + 0.117 * j), 2, -3.41, 0.238, 3.8, 0.306, j % 2 ? trim : 0x952635)
      for (let j = -3; j <= 3; j++) put('glow', side * 1.183, 0.071, j * 0.833, 0.106, 0.035, 0.049, 0xffba5b)
    }
    if (!vintage && !striped && !dark) {
      const u = side * (1.57 + 0.145 * (seed % 5))
      for (let k = 0; k < 2; k++) {
        box(u, 3.76, k * 3 - 1.6, 1.7, 0.11, 0.35, trim)
        for (let s of [-1, 1]) put('glow', u, 3.685, k * 3 - 1.6 + s * 0.106, 1.5, 0.041, 0.049, d.light)
      }
    }
    // The upper edge of each shop carries the same wood or enamel as its fixtures.
    beam(side * 3.64, 3.64, -3.71, 2.59, 0.25, 0.22, wood)
    if (family === '面馆' || family === '水饺' || family === '副食') {
      for (let i = 0; i < 6; i++) {
        const u = side * (1.93 + i * 0.342)
        put('pole', u, 2.961, -2.938, 0.016, 0.41, 0.016, brown)
        for (let k = 0; k < 4; k++)
          put(
            'ball',
            u + 0.046 * Math.sin(4 * k + t + i),
            2.882 - k * 0.078,
            -2.946,
            0.074,
            0.13,
            0.077,
            (seed + i) % 3 ? red : paper,
          )
      }
    }
  }
  if (industrial || family === '澡堂') {
    const colors = industrial ? [0x454849, 0x555658, 0x494c4c] : [0x89b3ad, 0x719690, 0xb2cdc5]
    for (let i = 0; i < 10; i++)
      for (let j = 0; j < 8; j++)
        put('terrazzo', i - 4.5, 0.009, j - 3.5, 0.988, 0.012, 0.987, colors[(seed + i * 3 + j + i * j) % 3])
    if (industrial)
      for (const side of [-1, 1]) {
        box(1.087 * side, 0.019, 0, 0.055, 0.005, 7.86, brass)
        for (let j = -3; j <= 3; j++) box(1.66 * side, 0.019, j, 0.039, 0.005, 0.61, paper)
      }
  }
  if (!top && industrial) {
    const phase = t * 1.8
    put('pole', 0, 3.743, 0.431, 0.036, 0.46, 0.036, black)
    for (let j = 0; j < 3; j++) {
      const a = phase + (2 * pi * j) / 3
      box(Math.cos(a) * 0.649, 3.543, 0.431 - Math.sin(a) * 0.649, 1.22, 0.051, 0.206, trim, a)
    }
    put('pole', 0, 3.544, 0.431, 0.32, 0.18, 0.32, brass)
  }
  // A woven threshold, clear of the centre aisle. The accent line count
  // and inlay spacing are tied to the address, including outer districts.
  if (textile || home) {
    const n = 6 + (seed % 7)
    box(0, 0.046, 2.83, 2.32, 0.018, 1.32, trim)
    for (const s of [-1, 1]) {
      box(s * 1.06, 0.058, 2.83, 0.027, 0.008, 1.17, brass)
      box(0, 0.058, 2.83 + s * 0.57, 2.145, 0.008, 0.027, brass)
    }
    for (let j = 0; j < n; j++) {
      const u = ((j + 0.5) / n - 0.5) * 1.92
      for (const s of [-1, 1]) box(u, 0.063, 2.83 + s * 0.349, 0.081, 0.01, 0.081, paper, pi / 4)
      box(u, 0.063, 2.83, 0.159, 0.008, 0.159, wood, pi / 4)
    }
  }
}
function shapeValance(put, u, color) {
  put('box', u, 3.131, -2.836, 0.304, 0.218, 0.046, color)
  put('pole', u, 3.024, -2.835, 0.3, 0.047, 0.3, color, 0, 0, Math.PI / 2)
}
