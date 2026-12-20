import { landscape, ground } from './scenery.js'
import { sculpt, tau } from './miniature.js'

// One named miniature for every board space, including the three polar stations.
export const names = [
  null,
  ...[
    '帕特农神庙 哈尔格林姆教堂 贝伦塔 西贝莱斯宫 埃菲尔铁塔 大本钟 奥斯陆歌剧院 勃兰登堡门 科学文化宫 罗马斗兽场 美泉宫 圣索菲亚大教堂 斯德哥尔摩市政厅 阿廖沙纪念碑 圣瓦西里大教堂 滴血教堂',
    '蓝冰与贝加尔海豹 祖国母亲在召唤 巴伊杰列克塔 土拉河谷草原 火焰塔 雷吉斯坦广场 阿扎迪塔 圆顶清真寺 哈利法塔 博达哈大佛塔 印度门 莲花寺 曼德勒皇宫 独柱寺 郑王庙 布达拉宫 大雁塔 天坛祈年殿 圣索菲亚教堂 洪崖洞 东方明珠塔 中银大厦 台北101 椰林沙洲 韩服 东京塔 雪景 滨海湾金沙 圣地亚哥堡 国家纪念碑 乌伦达努水神庙',
    '珊瑚海的鱼群 落日驼铃 悉尼歌剧院 弗林德斯街车站 天空塔 蜂巢大厦',
    '冰山与鲸尾 加拿大广场 加拿大国家电视塔 火山群岛 金门大桥 老忠实间歇泉 帝国大厦 格里菲斯天文台 自由塔 艺术宫 国会大厦 美洲大桥',
    '加拉加斯中央公园双塔 利马主教座堂 基督像 安第斯雪峰 七九大道方尖碑',
    '哈桑二世清真寺 宰图纳清真寺 红堡 吉萨金字塔群 巴马科大清真寺 非洲联盟会议中心 人民宫 金合欢与长颈鹿 高原梯田 卡尔顿中心 好望角',
    '长城站主楼 昆仑站科考舱 麦克默多站雷达罩',
  ].flatMap((s) => s.split(' ')),
]
const snow = 0xfff6dd,
  cream = 0xf2cc87,
  stone = 0xc19363,
  red = 0xcc4327,
  rust = 0x9b492b,
  navy = 0x28506c,
  teal = 0x11998c,
  glass = 0x5bbcc8,
  blue = 0x1978a3,
  gold = 0xffb62f,
  wood = 0x663d32,
  dark = 0x24374c,
  green = 0x509947
const sides = [-1, 1]
export function landmark(i, { portrait = false, phase = 0 } = {}) {
  const mesh = sculpt()
  const { faces, tri, box: B, drum: D, beam: L, ball: S, lathe: R, quad: Q } = mesh
  const polar = i > 81
  const ocean = [3, 7, 30, 40, 47, 49, 50, 55, 58, 65, 81].includes(i)
  const sand = [21, 23, 24, 25, 71, 72, 73, 74, 75].includes(i)
  const grass = polar || i === 43 ? 0xe3f4ff : ocean ? 0x47bfcb : sand ? 0xeeb964 : 0x84bc50
  R(
    0x956244,
    0,
    0,
    0,
    [
      [-0.36, 2.26],
      [-0.24, 2.55],
      [-0.06, 2.64],
    ],
    16,
  )
  D(0xffdb90, 0, -0.12, 0, 2.68, 0.14, 2.68)
  D(ground[i] ?? grass, 0, 0, 0, 2.67, 0.14, 2.58)
  if (portrait) faces.length = 0 // The landscape continues beyond the edge of the board piece.
  const tree = (x, z, h, c = green) => {
    D(wood, x, 0.13, z, 0.08, h * 0.5)
    D(c, x, 0.24 + h * 0.18, z, h * 0.31, h * 0.82, 0, 7)
    D(0x7fc043, x, 0.24 + h * 0.55, z, h * 0.205, h * 0.54, 0, 7)
  }
  if (ground[i]) {
    landscape(i, mesh, tree, phase, portrait)
    return faces
  }
  if (!ocean && !sand && !polar && ![18, 41, 43].includes(i)) {
    tree(1.84, -1.05, 1.34)
    tree(2.08, -0.38, 0.84)
    tree(-1.87, 0.85, 0.89)
    tree(-1.69, 1.38, 0.58)
  }
  function facade(x, y, z, w, h, d, c, rows = 2, cols = 5, trim = snow) {
    B(c, x, y, z, w, h, d)
    B(trim, x, y + h - 0.12, z, w + 0.1, 0.14, d + 0.1)
    for (let j = 0; j < rows; j++) {
      const bottom = y + ((j + 0.24) * h) / rows,
        ht = (h / rows) * 0.48
      for (let k = 0; k < cols; k++)
        B(navy, x + w * ((k + 0.5) / cols - 0.5), bottom, z, (w / cols) * 0.44, ht, d + 0.035)
      for (let k = 0; k < Math.ceil(d); k++)
        B(
          navy,
          x,
          bottom,
          z + d * ((k + 0.5) / Math.ceil(d) - 0.5),
          w + 0.031,
          ht,
          (d / Math.ceil(d)) * 0.48,
        )
    }
  }
  function roof(x, y, z, w, d, h, c = red) {
    B(c, x, y, z, w + 0.24, h, d + 0.24, w * 0.57, 0.05)
  }
  function spire(x, y, z, h, c = gold) {
    D(c, x, y, z, h * 0.112, h, 0.012, 10)
    S(c, x, y + h, z, 0.09)
  }
  function dome(x, y, z, r, c = gold, bulb = false) {
    D(snow, x, y, z, r * 0.85, r * 0.42)
    D(gold, x, y + r * 0.32, z, r, 0.13)
    R(
      c,
      x,
      y + r * 0.4,
      z,
      bulb
        ? [
            [0, r * 0.83],
            [r * 0.65, r * 1.12],
            [r * 1.1, r * 0.79],
            [r * 1.69, 0],
          ]
        : [
            [0, r],
            [r * 0.49, r * 0.9],
            [r * 0.81, r * 0.62],
            [r, 0],
          ],
    )
    spire(x, y + r * (bulb ? 2 : 1.35), z, r * 0.74)
  }
  function clock(x, y, z, r) {
    L(wood, [x, y, z], [x, y, z + 0.1], r)
    L(snow, [x, y, z + 0.1], [x, y, z + 0.12], r * 0.83)
    for (const [a, b] of [
      [0.5, 0.3],
      [-0.35, 0.56],
    ])
      L(dark, [x, y, z + 0.15], [x + r * a, y + r * b, z + 0.15], 0.037)
  }
  function tower(x, z, w, h, c = cream, cap = teal) {
    facade(x, 0.13, z, w, h, w, c, Math.ceil(h * 0.88), w > 0.9 ? 2 : 1)
    B(cream, x, h, z, w + 0.22, 0.28, w + 0.22)
    B(cap, x, h + 0.28, z, w + 0.18, w * 0.96, w + 0.18, 0.05, 0.05)
    spire(x, h + 0.28 + w * 0.94, z, 0.53)
  }
  function hall(w, h, c = cream, cap = red) {
    facade(0, 0.14, 0, w, h, 1.53, c, 2, 7)
    roof(0, h + 0.14, 0, w, 1.55, 0.66, cap)
    B(wood, 0, 0.14, 0.81, 0.49, 0.75, 0.17)
  }
  function palace(c, cap, h = 1.55) {
    hall(3.7, h, c, cap)
    for (const a of sides) tower(a * 1.54, 0.49, 0.8, h + 0.36, c, cap)
    facade(0, 0.14, 0.38, 1.48, h + 0.68, 1.46, c, 2, 3)
    roof(0, h + 0.82, 0.38, 1.55, 1.6, 0.54, cap)
  }
  function temple(x, y, z, r, floors, body, cap, round = false) {
    let h = y
    for (let j = 0; j < floors; j++) {
      const size = r * (1 - (0.55 * j) / floors)
      if (round) {
        D(body, x, h, z, size * 0.62, 0.65)
        for (let k = 0; k < 12; k++)
          D(
            gold,
            x + size * 0.62 * Math.cos((k * tau) / 12),
            h,
            z + size * 0.62 * Math.sin((k * tau) / 12),
            0.045,
            0.65,
            0.045,
            5,
          )
        D(gold, x, h + 0.62, z, size, 0.1)
        D(cap, x, h + 0.72, z, size, 0.49, size * (j === floors - 1 ? 0.05 : 0.47))
      } else {
        B(body, x, h, z, size * 1.25, 0.62, size * 1.25)
        for (let k = -1; k <= 1; k++) B(gold, x + k * size * 0.45, h, z + size * 0.63, 0.08, 0.62, 0.07)
        B(gold, x, h + 0.54, z, size * 2, 0.1, size * 2)
        B(cap, x, h + 0.64, z, size * 2, 0.42, size * 2, size * 0.93, size * 0.93)
      }
      h += round ? 1.15 : 0.96
    }
    spire(x, h, z, 0.48)
  }
  function skyscraper(x, z, w, h, c, bands, shrink = 1) {
    B(c, x, 0.13, z, w, h, w, w * shrink, w * shrink)
    for (let j = 1; j <= bands; j++) {
      const s = w * (1 + ((shrink - 1) * j) / bands) + 0.036
      B(j === bands ? snow : navy, x, (h * j) / bands, z, s, 0.11, s)
    }
  }
  function mast(h, c, r = 0.95) {
    D(snow, 0, 0.12, 0, 0.45, h, 0.19)
    R(c, 0, h, 0, [
      [0, r * 0.58],
      [0.25, r],
      [0.62, r],
      [0.74, r * 0.62],
    ])
    D(dark, 0, h + 0.27, 0, r + 0.01, 0.2)
    D(snow, 0, h + 0.7, 0, 0.22, 1.45, 0.045)
    D(red, 0, h + 1.52, 0, 0.09, 0.31)
  }
  function lattice(c, striped) {
    const levels = [
      [0.12, 1.24],
      [1.78, 0.71],
      [3.11, 0.39],
      [5.75, 0.08],
    ]
    for (const a of sides)
      for (const b of sides) {
        for (let j = 1; j < levels.length; j++) {
          const [y, r] = levels[j - 1],
            [t, s] = levels[j]
          L(c, [a * r, y, b * r], [a * s, t, b * s], 0.16, 0.1)
          if (j > 1) L(c, [-a * r, y, b * r], [a * s, t, b * s], 0.074)
          L(c, [a * r, y, b * r], [a * s, t + 0.01, b * s], 0.12)
        }
      }
    for (const [y, r] of levels.slice(1))
      B(striped ? snow : wood, 0, y, 0, r * 2 + 0.58, 0.23, r * 2 + 0.58)
    if (striped) {
      B(red, 0, 1.85, 0, 1.9, 0.32, 1.9)
      D(snow, 0, 4.45, 0, 0.32, 0.47, 0.22)
    }
    spire(0, 5.88, 0, 0.97, c)
  }
  function arch(x, y, z, w, h, d, c) {
    const r = w * 0.32
    for (const a of sides) B(c, x + a * w * 0.407, y, z, w * 0.21, h - r, d)
    for (let k = 0; k < 10; k++) {
      const point = (t, high, front) => [
        x + r * Math.cos((t * Math.PI) / 10),
        y + h + (high ? 0 : -r + r * 0.88 * Math.sin((t * Math.PI) / 10)),
        z + d * front * 0.5,
      ]
      for (const a of sides) Q(point(k, 0, a), point(k, 1, a), point(k + 1, 1, a), point(k + 1, 0, a), c)
      Q(point(k, 0, 1), point(k, 0, -1), point(k + 1, 0, -1), point(k + 1, 0, 1), c)
    }
    B(c, x, y + h - 0.16, z, w, 0.32, d)
  }
  function bridge(c, suspension = true) {
    B(dark, 0, 0.63, 0, 5, 0.22, 0.71)
    for (const s of sides) {
      if (suspension) {
        for (const a of sides) {
          B(c, 1.43 * s, 0.1, 0.4 * a, 0.25, 2.83, 0.2)
          for (const h of [1.38, 2.1, 2.64]) B(c, 1.43 * s, h, 0, 0.21, 0.19, 0.88)
          L(c, [1.43 * s, 2.71, 0.4 * a], [2.52 * s, 0.78, 0.4 * a], 0.066)
        }
      }
      for (let j = -8; j < 8; j++) {
        const pt = (k) => [
          k * 0.18,
          suspension ? 1.12 + 1.57 * (k / 8) ** 2 : 0.5 + 1.56 * (1 - (k / 8) ** 2),
          s * 0.37,
        ]
        L(c, pt(j), pt(j + 1), 0.066)
        L(c, pt(j), [j * 0.18, 0.79, s * 0.37], 0.026)
      }
    }
  }
  switch (i) {
    case 1:
      B(cream, 0, 0.12, 0, 3.9, 0.28, 2.33)
      for (let j = -3; j <= 3; j++)
        for (const a of sides) {
          D(snow, j * 0.5, 0.4, a * 0.86, 0.165, 1.65, 0.13)
          B(stone, j * 0.5, 1.94, a * 0.86, 0.39, 0.2, 0.39)
        }
      B(cream, 0, 2.1, 0, 3.8, 0.27, 2.38)
      B(stone, 0, 2.35, 0, 3.85, 0.75, 2.34, 0, 2.34)
      break
    case 2:
      for (let k = -7; k <= 7; k++)
        B(snow, k * 0.24, 0.12, 0, 0.215, 3.73 - 0.93 * Math.sqrt(Math.abs(k)), 1)
      tower(0, 0, 0.91, 3.81, snow, navy)
      clock(0, 3.3, 0.49, 0.32)
      break
    case 3:
      D(stone, 0, 0.13, 0, 1.81, 0.83)
      facade(0, 0.9, 0, 1.9, 2.39, 1.83, cream, 3, 3)
      for (const a of sides)
        for (const b of sides) {
          D(snow, a * 0.92, 2.4, b * 0.86, 0.26, 1.06)
          D(rust, a * 0.92, 3.46, b * 0.86, 0.31, 0.43, 0)
        }
      break
    case 4:
      palace(snow, navy)
      tower(0, 0.38, 0.95, 3.03, snow, navy)
      clock(0, 2.67, 0.89, 0.28)
      break
    case 5:
      B(cream, 0, 0.14, 0, 3.16, 0.08, 3.16)
      for (const x of sides)
        for (const z of sides) {
          D(navy, x * 1.47, 0.18, z * 1.47, 0.06, 0.72, 0.039)
          S(gold, x * 1.47, 0.93, z * 1.47, 0.129)
        }
      lattice(0x985034, false)
      break
    case 6:
      facade(0, 0.1, 0, 1.37, 3.3, 1.37, cream, 4, 3)
      B(gold, 0, 3.4, 0, 1.62, 1.57, 1.62)
      clock(0, 4.16, 0.81, 0.65)
      B(navy, 0, 4.97, 0, 1.83, 1.44, 1.83, 0.42, 0.42)
      spire(0, 6.39, 0, 0.88)
      break
    case 7:
      B(glass, 0, 0.12, 0, 3.3, 1.42, 1.66)
      for (let k = 0; k < 4; k++)
        B(snow, 0.32 * k - 0.9, 0.15, 1.43 - k * 0.7, 2.41, 0.35 + k * 0.48, 0.85, 1.03, 0.8)
      break
    case 8:
      B(stone, 0, 0.13, 0, 4.56, 0.14, 1.69)
      for (let j = 0; j < 6; j++)
        for (const z of sides) {
          const x = 0.7 * (j - 2.5)
          D(cream, x, 0.23, z * 0.38, 0.197, 1.83, 0.16)
          for (const y of [0.24, 1.86]) B(snow, x, y, z * 0.38, 0.48, 0.18, 0.48)
        }
      for (let j = -9; j <= 9; j++) B(cream, j * 0.221, 2.2, 0, 0.128, 0.22, 1.16)
      B(stone, 0, 2.49, 0, 4.46, 0.11, 1.24)
      D(teal, 0, 2.91, -0.3, 0.178, 0.95, 0.105)
      S(teal, 0, 3.95, -0.3, 0.145)
      D(gold, 0.29, 2.91, -0.23, 0.031, 1.39)
      S(gold, 0.29, 4.23, -0.23, 0.167, 0.124, 0.061)
      B(snow, 0, 2.04, 0, 4.37, 0.59, 1.11)
      B(stone, 0, 2.6, 0, 2.23, 0.33, 1.08)
      for (const x of [-0.62, -0.21, 0.21, 0.62]) {
        S(teal, x, 3.19, 0, 0.16, 0.35, 0.31)
        S(teal, x, 3.45, 0.19, 0.13, 0.18, 0.21)
      }
      break
    case 9:
      hall(3.78, 1.21, snow, teal)
      for (let k = 0; k < 3; k++)
        facade(0, 0.14 + k * 1.4, 0, 2.31 - k * 0.54, 1.66, 2.14 - k * 0.48, cream, 3, 4 - k)
      tower(0, 0, 0.86, 4.96, snow, teal)
      break
    case 10:
      for (let k = 0; k < 22; k++) {
        const t = (tau * k) / 22,
          x = 1.8 * Math.sin(t),
          z = 1.32 * Math.cos(t),
          h = Math.cos(t) > 0.26 ? 1.35 : 2.55
        D(cream, x, 0.12, z, 0.15, h)
        for (let y = 0.64; y < h + 0.16; y += 0.6)
          B(stone, x, y, z, 0.67, 0.22, 0.35, undefined, undefined, -t)
      }
      D(stone, 0, 0.12, 0, 2.04, 0.25, 2.04, 24, 0.75)
      break
    case 11:
      palace(cream, navy)
      clock(0, 2.05, 1.14, 0.24)
      break
    case 12:
      hall(3.31, 1.37, snow, green)
      for (const a of sides) dome(a * 1.23, 1.64, 0.53, 0.47, teal, true)
      dome(0, 2.04, 0, 0.82, gold, true)
      break
    case 13:
      hall(3.44, 1.62, rust, teal)
      tower(-1.29, 0.21, 1, 3.59, rust, teal)
      break
    case 18: {
      const bronze = 0x997468
      B(wood, 0, 0.14, 0, 3, 0.16, 1.83)
      B(0x675158, 0, 0.3, 0, 2.58, 0.38, 1.6, 2.41, 1.44)
      D(bronze, 0, 0.68, 0, 0.73, 1.95, 0.38, 11, 0.84)
      for (let k = 0; k < 8; k++) {
        const t = (k * tau) / 8
        L(
          k % 2 === 0 ? 0x856459 : bronze,
          [0.32 * Math.cos(t), 2.62, 0.25 * Math.sin(t)],
          [0.77 * Math.cos(t), 0.7, 0.6 * Math.sin(t)],
          0.064,
          0.132,
        )
      }
      D(bronze, 0, 2.55, 0, 0.34, 0.91, 0.53)
      S(bronze, 0, 3.88, 0, 0.34, 0.43, 0.36)
      S(0x765248, 0.06, 4.04, -0.09, 0.39, 0.34, 0.32)
      L(bronze, [-0.28, 3.26, 0], [-0.91, 4.29, 0.16], 0.21, 0.11)
      L(bronze, [0.32, 3.26, 0], [1.92, 3.85, 0.13], 0.19, 0.095)
      for (const [x, y] of [
        [-0.91, 4.29],
        [1.92, 3.85],
      ])
        S(bronze, x, y, 0.15, 0.16, 0.16, 0.12)
      L(0x534442, [-1.04, 3.86, 0.17], [-0.85, 4.56, 0.17], 0.068)
      L(wood, [-1.19, 4.63, 0.17], [-0.53, 4.45, 0.17], 0.057)
      L(0xb3b0a7, [-0.85, 4.56, 0.17], [-0.25, 6.78, 0.17], 0.116, 0.02)
      for (let k = 0; k < 4; k++) {
        L(
          k % 2 === 0 ? 0x856459 : bronze,
          [0.25, 3.13 - k * 0.13, -0.2],
          [1.45 + k * 0.07, 2.64 - k * 0.23, -0.65],
          0.32,
          0.07,
        )
      }
      break
    }
    case 14:
    case 68: {
      const c = i === 68 ? snow : 0x99a8a4
      D(stone, 0, 0.12, 0, 1.39, 0.88, 0.84, 9)
      D(c, 0, 1, 0, 0.72, 2.25, 0.37)
      S(c, 0, 3.61, 0, 0.36, 0.48, 0.38)
      for (const a of sides)
        L(c, [a * 0.29, 3, 0], [a * (i === 14 ? 0.55 : 2.06), i === 14 ? 1.6 : 3.02, 0], 0.28, 0.11)
      break
    }
    case 15:
    case 16:
    case 35: {
      const c = i === 16 ? snow : rust
      hall(3.36, 1.25, c, teal)
      for (let j = 0; j < 5; j++) {
        const t = (tau * j) / 5,
          x = 1.29 * Math.sin(t),
          z = 1.11 * Math.cos(t)
        D(c, x, 0.2, z, 0.45, 1.97, 0.45, 8)
        dome(
          x,
          2.17,
          z,
          0.46,
          i === 15 ? [teal, red, gold, green, blue][j] : i === 16 ? gold : teal,
          true,
        )
      }
      D(c, 0, 1.24, 0, 0.73, 2.11, 0.58, 8)
      dome(0, 3.35, 0, 0.77, i === 35 ? teal : gold, true)
      break
    }
    case 19:
      for (let j = 0; j < 12; j++) {
        const t = (tau * j) / 12
        L(
          snow,
          [0.59 * Math.cos(t), 0.12, 0.59 * Math.sin(t)],
          [1.22 * Math.cos(t + 1), 3.45, 1.22 * Math.sin(t + 1)],
          0.082,
        )
      }
      S(gold, 0, 3.85, 0, 1.13)
      break
    case 21:
      for (let k = -1; k <= 1; k++)
        for (let j = 0; j < 9; j++) {
          const s = 1 - j / 10
          B(
            j % 2 ? glass : blue,
            k * 1.23 + 0.51 * (1 - s) ** 2,
            0.12 + j * 0.43,
            -k * k * 0.72,
            1.14 * Math.sqrt(s),
            0.49,
            1.1,
            s,
            1,
          )
        }
      break
    case 22:
      hall(3.6, 1.39, cream, blue)
      arch(0, 0.16, 1.01, 1.61, 2.56, 0.52, teal)
      dome(0, 2, -0.16, 0.94, glass)
      for (const a of sides) spire(a * 1.68, 1.6, 0.34, 1.54)
      break
    case 23:
      arch(0, 0.12, 0, 2.86, 2.83, 1.31, snow)
      for (const a of sides) L(snow, [a * 1.91, 0.16, 0], [a * 0.78, 2.95, 0], 0.47, 0.32)
      B(teal, 0, 2.63, 0.69, 1.59, 0.13, 0.07)
      break
    case 24:
      D(blue, 0, 0.16, 0, 1.86, 1.4, 1.86, 8)
      D(snow, 0, 1.55, 0, 1.9, 0.25, 1.93, 8)
      dome(0, 1.8, 0, 1.28)
      break
    case 25:
      for (let j = 0; j < 9; j++) {
        const t = j * 2.42
        D(
          j % 2 ? glass : blue,
          0.73 * Math.cos(t),
          0.1,
          0.73 * Math.sin(t),
          0.7,
          1.24 + j * 0.59,
          0.33,
          9,
        )
      }
      D(snow, 0, 0.12, 0, 0.75, 6.83, 0.1)
      spire(0, 6.7, 0, 1.58)
      break
    case 26:
      D(snow, 0, 0.14, 0, 2, 0.35)
      S(snow, 0, 0.5, 0, 1.55, 1.43, 1.55)
      B(gold, 0, 1.71, 0, 1.02, 0.88, 1.02)
      for (const a of sides) S(navy, a * 0.22, 2.1, 0.52, 0.12, 0.058, 0.03)
      for (let j = 0; j < 7; j++) D(gold, 0, 2.57 + j * 0.19, 0, 0.71 - j * 0.084, 0.17)
      spire(0, 3.88, 0, 0.54)
      break
    case 27:
      arch(0, 0.12, 0, 2.93, 2.32, 1.34, stone)
      dome(0, 2.31, 0, 0.8, cream)
      for (const a of sides) tower(a * 1.53, 0, 0.58, 2.75, stone, red)
      break
    case 50:
      B(stone, 0, 0.14, 0, 4.5, 0.51, 2.64)
      for (const a of sides)
        for (let j = 0; j < 3; j++) {
          const x = -1.9 + 1.34 * j,
            h = 3.22 - j * 0.58
          const rib = (t, z) => [
            x + 0.05 + 1.65 * Math.sin(t * 1.31),
            0.65 + (h - 0.65) * Math.cos(t * 1.57),
            a * z,
          ]
          const low = [x + 0.43, 0.66, a * 1.04]
          for (let k = 0; k < 9; k++) {
            const t = k / 9,
              u = (k + 1) / 9
            Q(rib(t, 0), rib(t, t), rib(u, u), rib(u, 0), snow)
            tri(rib(t, t), low, rib(u, u), k % 2 ? 0xffe6ac : snow)
          }
          tri(rib(0, 0), low, [x + 0.35, 0.66, 0], navy)
          Q(rib(1, 1), low, [x + 0.4, 0.66, 0], rib(1, 0), wood)
        }
      break
    case 28:
      for (let k = 0; k < 9; k++) {
        const t = (tau * k) / 9,
          x = Math.cos(t),
          z = Math.sin(t),
          h = 2.5
        L(snow, [x * 0.68, 0.23, z * 0.68], [1.82 * x, h, 1.81 * z], 0.88, 0.04, 9)
      }
      S(cream, 0, 1, 0, 1, 1.74, 1)
      break
    case 29:
      temple(0, 0.14, 0, 1.44, 4, red, gold)
      break
    case 30:
      D(stone, 0, 0.12, 0, 0.42, 1.58)
      temple(0, 1.61, 0, 1.42, 1, wood, rust)
      B(wood, 0, 1.53, 0, 2.35, 0.19, 2.35)
      for (let j = 0; j < 9; j++)
        B(stone, 0, 0.13 + j * 0.16, 2.36 - j * 0.19, 0.79, 0.17 + j * 0.16, 0.21)
      for (const side of sides) {
        L(red, [0, 1.65, 0.79], [side * 0.79, 0.31, 2.15], 0.066)
        for (let j = 0; j < 3; j++) {
          D(green, side * (1.2 + 0.33 * j), 0.14, 1.32 - 0.69 * j, 0.41, 0.07, 0.41, 8)
          S(0xff8caa, side * (1.2 + 0.33 * j), 0.26, 1.32 - 0.69 * j, 0.16, 0.12, 0.16)
        }
      }
      break
    case 31:
      for (let j = 0; j < 9; j++)
        D(j % 2 ? cream : snow, 0, 0.14 + j * 0.45, 0, 1.42 - j * 0.14, 0.46, 1.18 - j * 0.13, 8)
      for (const a of sides) spire(1.67 * a, 0.13, 0, 2.13)
      spire(0, 4.1, 0, 0.71)
      break
    case 32:
      for (let j = -2; j <= 2; j++) {
        const h = 2.26 - Math.abs(j) * 0.59
        facade(j * 0.83, 0.14, 0, 0.8, h, 1.91, snow, 3, 2)
        facade(j * 0.83, h + 0.14, 0, 0.82, 1.11, 1.64, rust, 2, 2, gold)
      }
      break
    case 33:
      for (let k = 0; k < 7; k++) {
        const w = 2.43 - 0.22 * k
        B(cream, 0, 0.14 + k * 0.7, 0, w, 0.7, w)
        B(wood, 0, 0.27 + k * 0.7, w / 2, 0.26, 0.42, 0.06)
        B(stone, 0, 0.73 + k * 0.7, 0, w + 0.29, 0.15, w + 0.29)
      }
      spire(0, 5.15, 0, 0.62)
      break
    case 34:
      D(snow, 0, 0.15, 0, 2.04, 0.35)
      temple(0, 0.5, 0, 1.77, 3, red, blue, true)
      break
    case 36:
      for (let k = 0; k < 5; k++) {
        facade(0, 0.14 + k * 0.73, -k * 0.24 + 0.55, 3.53, 0.61, 1.61, wood, 1, 7, gold)
        roof(0, 0.75 + k * 0.73, -k * 0.24 + 0.55, 3.72, 1.76, 0.32, navy)
      }
      break
    case 37:
      for (const d of sides) {
        facade(d * 1.06, 0.14, -1.33, 0.68, 2.87 + d * 0.94, 0.72, glass, 6, 2)
        B(navy, d * 1.06, 3.01 + d * 0.94, -1.33, 0.73, 0.67, 0.76, 0.32, 0.35)
        D(snow, d * 0.25, 0.19, 0, 0.081, 4.18)
        for (const h of [1.53, 2.28, 4.17, 4.62]) D(snow, 0, h, 0, h > 3 ? 0.78 : 0.99, 0.055)
      }
      for (const a of sides) L(cream, [a * 1.56, 0.14, 0], [0, 2, 0], 0.21)
      D(snow, 0, 0.13, 0, 0.31, 5.17)
      for (const [h, r] of [
        [1.96, 1.05],
        [4.43, 0.76],
        [5.57, 0.31],
      ]) {
        S(0xe34169, 0, h, 0, r)
        D(navy, 0, h - 0.1, 0, r + 0.02, 0.19)
      }
      spire(0, 5.7, 0, 1.23, red)
      break
    case 38:
      for (const a of sides) {
        const h = 4.6 + a * 0.84
        skyscraper(0.63 * a, 0, 1.23, h, blue, 1)
        for (const r of sides)
          L(snow, [0.63 * a + r * 0.61, 0.14, 0.65], [0.63 * a - r * 0.61, h, 0.65], 0.062)
        spire(0.64 * a, h, 0, 0.89, snow)
      }
      break
    case 39:
      B(teal, 0, 0.14, 0, 1.68, 1.22, 1.68, 1.12, 1.12)
      for (let j = 0; j < 8; j++) {
        B(teal, 0, 1.36 + j * 0.58, 0, 1.29, 0.55, 1.29, 1.76, 1.76)
        B(glass, 0, 1.89 + j * 0.58, 0, 1.75, 0.08, 1.75)
      }
      spire(0, 6, 0, 1.25)
      break
    case 41:
      for (const a of sides) {
        const x = a * 0.93,
          c = a === 1 ? 0x624b9b : 0xab284b,
          jacket = a === 1 ? 0xc7b3ea : 0xf29590
        for (const k of sides) {
          S(wood, x + k * 0.21, 0.27, 0.12, 0.2, 0.16, 0.38)
          D(navy, x + k * 0.21, 0.33, 0, 0.16, 1.44, 0.3)
          L(jacket, [x + k * 0.31, 2.26, 0], [x + k * 0.65, 1.51, 0.06], 0.28, 0.23)
          S(0xffc19d, x + k * 0.65, 1.42, 0.06, 0.16)
        }
        if (a === 1) D(c, x, 0.3, 0, 0.87, 1.57, 0.4, 18, 0.8)
        D(jacket, x, 1.69, 0, 0.53, 0.72, 0.41)
        S(0xffc19d, x, 2.9, 0, 0.6, 0.68, 0.58)
        S(dark, x, 3.24, -0.11, 0.64, 0.48, 0.6)
        S(dark, x + 0.24, 3.13, -0.38, 0.43, 0.45, 0.35)
        for (const k of sides) {
          S(wood, x + k * 0.24, 2.86, 0.54, 0.053, 0.084, 0.038)
          L(snow, [x + k * 0.25, 2.4, 0.35], [x - k * 0.06, 2, 0.52], 0.065)
        }
        D(c, x, 1.79, 0, 0.53, 0.14)
        L(c, [x, 1.97, 0.51], [x + 0.21, 1.38, 0.66], 0.072)
        if (a === -1) {
          D(dark, x, 3.53, 0, 0.91, 0.065)
          D(dark, x, 3.58, 0, 0.45, 0.45, 0.39)
        }
      }
      break
    case 42:
      lattice(red, true)
      break
    case 43:
      for (const [x, z, k] of [
        [-1.55, -0.64, 0.61],
        [1.49, -0.78, 0.69],
        [0, 0.82, 1],
      ]) {
        L(wood, [x, 0.08, z], [x, 2.38 * k, z], 0.18 * k, 0.07 * k)
        for (let j = 0; j < 7; j++) {
          const u = x + Math.cos(j * 2.4) * k,
            v = z + Math.sin(j * 2.4) * k,
            h = (2.55 + (j % 3) * 0.45) * k
          L(wood, [x, 1.3 * k, z], [u, h, v], 0.11 * k, 0.05 * k)
          S(0xe7becc, u, h, v, k * 0.75, k * 0.43, k * 0.66)
          S(0xfff7f5, u, h + 0.16 * k, v, k * 0.79, k * 0.46, k * 0.67)
        }
        S(0xfff8ef, x, 3.65 * k, z, k * 0.83, k * 0.54, k * 0.86)
        S(0xfff8ef, x, 0.2, z, k * 1.45, 0.22, k * 0.81)
      }
      for (let j = 0; j < 17; j++)
        S(0xffffff, 2 * Math.cos(j * 2), 1 + (j % 6) * 0.57, 1.8 * Math.sin(j * 2), 0.055)
      break
    case 44:
      for (const a of [-1, 0, 1]) skyscraper(a * 1.44, 0, 0.93, 2.86, glass, 6)
      B(snow, 0, 2.97, 0, 4.61, 0.41, 1.39, 5.2, 1.7)
      B(green, 0, 3.35, 0, 5.08, 0.1, 1.61)
      break
    case 45:
      hall(3.52, 1.59, stone, red)
      arch(0, 0.14, 1, 1.54, 1.92, 0.36, cream)
      B(wood, 0, 0.14, 0.87, 1, 1.55, 0.27)
      break
    case 46:
      B(snow, 0, 0.12, 0, 2.62, 0.75, 2.62, 1.24, 1.24)
      B(snow, 0, 0.87, 0, 0.85, 3.73, 0.85, 0.55, 0.55)
      B(stone, 0, 4.57, 0, 1.03, 0.39, 1.03, 1.26, 1.26)
      S(gold, 0, 5.18, 0, 0.35, 0.53, 0.35)
      break
    case 47:
      D(green, 0, 0.14, 0, 1.76, 0.33)
      temple(0, 0.47, 0, 1.43, 5, wood, navy)
      break
    case 51:
      hall(3.98, 1.48, cream, teal)
      dome(-0.95, 1.73, 0, 0.88, teal)
      tower(1.41, 0.29, 0.81, 2.54, cream, teal)
      clock(1.41, 2.21, 0.8, 0.29)
      break
    case 52:
      mast(3.56, glass)
      D(blue, 0, 4.79, 0, 0.42, 0.18)
      break
    case 53:
      for (let k = 0; k < 8; k++) {
        const r = 1.69 - 0.115 * k
        D(k % 2 ? teal : navy, 0, 0.14 + k * 0.42, 0, r, 0.42)
        D(cream, 0, 0.46 + k * 0.42, 0, r + 0.08, 0.12)
      }
      D(teal, 0, 3.45, 0, 1, 0.52, 0.34)
      break
    case 55:
      facade(0, 0.12, 0, 3.79, 0.85, 2.01, blue, 1, 9)
      for (let j = -2; j <= 2; j++) B(snow, j * 0.79, 1, 0, 0.88, 1.78, 2.25, 0.04, 0.12)
      break
    case 56:
      mast(4.46, red, 1.1)
      D(red, 0, 3.83, 0, 0.69, 0.28)
      break
    case 58:
      bridge(red)
      break
    case 60:
      for (let k = 0; k < 4; k++) skyscraper(0, 0, 2.59 - k * 0.53, 1.65 + k * 1.43, cream, 4 + k * 4)
      D(stone, 0, 5.94, 0, 0.46, 0.69, 0.28)
      spire(0, 6.63, 0, 1, snow)
      break
    case 61:
      hall(3.25, 1.25, snow, teal)
      dome(0, 1.61, 0, 1.15, navy)
      for (const a of sides) dome(1.69 * a, 1.19, 0.34, 0.51, teal)
      break
    case 62:
      facade(0, 0.12, 0, 2.86, 1.38, 1.83, cream)
      tower(0, 0, 1.26, 3.77, cream, rust)
      clock(0, 3.13, 0.7, 0.39)
      break
    case 63:
    case 64:
      hall(3.82, 1.49, snow, navy)
      for (let j = -2; j <= 2; j++) D(cream, j * 0.41, 0.18, 1.08, 0.125, 1.55)
      B(snow, 0, 1.71, 1, 2.44, 0.51, 0.92, 0.09, 0.92)
      dome(0, 2.05, 0, 1.1, i === 63 ? gold : teal)
      break
    case 65:
      bridge(navy, false)
      break
    case 66:
      for (const a of sides) skyscraper(a * 0.98, 0, 1.32, 4.04, blue, 12)
      break
    case 67:
      palace(cream, rust, 1.94)
      for (const a of sides) dome(a * 1.54, 2.52, 0.49, 0.52, stone)
      break
    case 70:
      B(snow, 0, 0.1, 0, 1.23, 4.7, 1.23, 0.77, 0.77)
      B(cream, 0, 4.8, 0, 0.77, 0.86, 0.77, 0.01, 0.01)
      break
    case 71:
    case 72:
      hall(3.41, 1.41, snow, teal)
      tower(-1.02, 0.29, 0.89, i === 71 ? 3.76 : 2.83, cream, teal)
      dome(0.82, 1.71, 0, 0.89, i === 71 ? teal : snow)
      break
    case 73:
      hall(3.6, 1.66, rust, stone)
      for (const a of sides) {
        D(stone, a * 1.49, 0.16, 0.7, 0.66, 2.11)
        for (let j = 0; j < 8; j++)
          B(
            cream,
            a * 1.49 + 0.56 * Math.cos((j * tau) / 8),
            2.25,
            0.7 + 0.56 * Math.sin((j * tau) / 8),
            0.23,
            0.29,
            0.22,
          )
      }
      break
    case 74:
      for (const [x, z, w] of [
        [0.6, -0.66, 3.24],
        [-1.02, 0.21, 2.41],
        [0.64, 1.29, 1.62],
      ]) {
        for (let j = 0; j < 12; j++) {
          const a = w * (1 - j / 12),
            b = a - w * 0.069
          B(j % 2 ? 0xe8a358 : cream, x, 0.13 + (w * 0.83 * j) / 12, z, a, (w * 0.83) / 12, a, b, b)
        }
        B(snow, x, 0.13 + w * 0.68, z, w * 0.18, w * 0.15, w * 0.18, 0, 0)
      }
      break
    case 75:
      hall(3.47, 1.27, cream, green)
      for (const a of sides) {
        D(cream, a * 1.46, 0.14, 0, 0.29, 3.11)
        dome(a * 1.46, 3.25, 0, 0.34, green)
      }
      dome(0, 1.68, 0, 0.91, green)
      break
    case 76:
      skyscraper(-0.74, -0.29, 1.61, 3.6, glass, 8)
      D(cream, 0.65, 0.12, 0.5, 1.32, 0.91)
      S(snow, 0.65, 1.06, 0.5, 1.39, 0.44, 1.37)
      break
    case 77:
      hall(4.03, 1.36, stone, red)
      for (let j = -3; j <= 3; j++) D(cream, 0.51 * j, 0.14, 1.06, 0.13, 1.61)
      B(snow, 0, 1.75, 1, 4, 0.24, 0.55)
      break
    case 80:
      skyscraper(0, 0, 2.28, 4.22, navy, 13)
      for (let j = -2; j <= 2; j++) B(stone, j * 0.47, 0.16, 0, 0.16, 4.07, 2.39)
      break
    case 81:
      for (let j = 0; j < 10; j++) {
        const x = Math.cos(j * 0.38) * 0.89,
          z = j * 0.425 - 1.9,
          k = 1 - j * 0.079
        S(0xc2faff, x, 0.14, z, k * 1.67, 0.066, k * 0.72)
        B(0x8e6048, x, 0.17, z, 2.39 * k, 1.19 * k, 0.75, 1.43 * k, 0.48, j * 0.26)
        B(0x747345, x, 0.15 + 1.18 * k, z, 1.48 * k, 0.14, 0.49, 1.24 * k, 0.43, j * 0.26)
        S(0x584845, x + k, 0.23, z + 0.14, k * 0.49, k * 0.74, k * 0.51)
        for (const a of sides) S(0xfff8df, x + a * 1.47 * k, 0.18, z + 0.16, 0.2, 0.05, 0.08)
      }
      break
    case 82:
      hall(3.48, 1.35, red, snow)
      spire(1.44, 1.54, 0, 1.72, navy)
      B(red, 1.79, 2.62, 0, 0.82, 0.46, 0.08)
      break
    case 83:
      for (const a of sides) {
        facade(a * 0.97, 0.38, 0, 1.78, 1.34, 2, red, 2, 3)
        B(blue, a * 0.97, 0.12, 0, 1.5, 0.26, 1.71)
      }
      D(cream, 0, 1.62, 0, 0.74, 0.15)
      S(snow, 0, 1.88, 0, 0.52)
      break
    case 84:
      D(rust, 0, 0.12, 0, 1, 1.18)
      S(snow, 0, 2.3, 0, 1.44)
      facade(-1.18, 0.15, 1, 1.65, 0.87, 0.8, red, 1, 3)
      break
    default:
      throw Error('Unknown landmark ' + i)
  }
  if (ground[i]) {
    landscape(i, mesh, tree, phase, portrait)
    return faces
  }
  if (!ocean && !polar && !sand && i !== 43) {
    B(0xf9df9b, 0, 0.142, 1.98, 0.66, 0.02, 1.13, 0.93, 1.13)
    for (const a of sides)
      for (let j = 0; j < 3; j++) {
        const x = a * (0.65 + 0.32 * j),
          z = 2.02 - 0.17 * j
        S(j === 1 ? 0x409450 : 0x86be38, x, 0.32, z, 0.26, 0.21, 0.23, 7)
        S(j === 1 ? 0xff8453 : 0xffdd4e, x, 0.53, z, 0.083, 0.069, 0.078, 6)
      }
  }
  return faces
}
