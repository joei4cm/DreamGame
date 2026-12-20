// Each scene sits on the same brass-edged plinth as the architectural pieces.
// Geometry is shared between the atlas thumbnail, card and turntable.
export const ground = {
  17: 0x7ddae9,
  20: 0x9dbd50,
  40: 0x229dbe,
  48: 0x2085b3,
  49: 0x189cbc,
  54: 0x157ca1,
  57: 0x14a9b2,
  59: 0x998162,
  69: 0x628748,
  78: 0xeeb24c,
  79: 0xb35636,
}
export const ice = [2, 7, 13, 14, 15, 16, 17, 19, 35, 43, 54, 69, 82, 83, 84]
export const coast = [
  2, 3, 7, 13, 30, 38, 40, 44, 45, 47, 48, 49, 50, 52, 53, 54, 55, 57, 58, 61, 62, 64, 65, 68, 70, 71,
  81, 82, 84,
]
export const movingSites = [17, 20, 40, 48, 49, 54, 57, 59, 78]
export function landscape(
  i,
  { faces, drum: D, beam: L, box: B, ball: S, tri: T },
  tree,
  phase = 0,
  portrait = false,
) {
  const swing = Math.sin(phase)
  // Vertices on adjacent triangles can be shared. Transform each joint only once.
  function pose(start, transform) {
    if (!phase) return
    const points = new Set()
    for (let j = start; j < faces.length; j++) for (let k = 0; k < 3; k++) points.add(faces[j][k])
    for (const v of points) transform(v)
  }
  function pivot(v, x, y, angle) {
    const dx = v[0] - x,
      dy = v[1] - y
    v[0] = x + dx * Math.cos(angle) - dy * Math.sin(angle)
    v[1] = y + dx * Math.sin(angle) + dy * Math.cos(angle)
  }
  const white = 0xfff9e4,
    dark = 0x312632,
    bark = 0x7b4224,
    sand = 0xffcd76,
    mint = 0x79e0d0
  const sides = [-1, 1]
  function peak(x, z, r, h, rock, cap = white) {
    D(rock, x, 0.13, z, r, h, 0, 7)
    D(cap, x, 0.13 + h * 0.57, z, r * 0.439, h * 0.43, 0, 7)
    for (let j = 0; j < 7; j++) {
      const pt = (k, f) => [
        x + r * f * Math.cos((k * 6.283) / 7),
        0.14 + h * (1 - f),
        z + r * f * Math.sin((k * 6.283) / 7),
      ]
      T(pt(j, 0.41), pt(j + 1, 0.41), pt(j + (j % 2), 0.52 + (j % 3) * 0.079), cap)
    }
  }
  function surf() {
    if (portrait) return
    for (let j = 0; j < 10; j++) {
      const x = ((j % 5) - 2) * 0.61,
        z = 1.97 - ((j % 5) - 2) ** 2 * 0.14 - Math.floor(j / 5) * 0.49
      D(j % 2 ? white : mint, x, 0.145, z, 0.26, 0.016, 0.22, 8, 0.28)
    }
  }
  function palm(x, z, h) {
    const tip = [x - 0.21 * h + swing * 0.064 * h, 0.18 + h, z]
    L(bark, [x, 0.15, z], tip, 0.134, 0.092)
    for (let j = 0; j < 9; j++) {
      const a = j * 2.4,
        w = 0.91 + (j % 2) * 0.18 + 0.045 * swing
      const pt = (r, y, b = 0) => [
        tip[0] + r * Math.cos(a) + b * Math.sin(a),
        tip[1] + y,
        z + r * Math.sin(a) - b * Math.cos(a),
      ]
      for (const b of [-0.225, 0.225]) {
        T(tip, pt(0.48, 0.29), pt(0.51, 0.17, b), b < 0 ? 0x488c2d : 0x86bd28)
        T(
          pt(0.48, 0.29),
          pt(0.51, 0.17, b),
          pt(w, -0.32 + swing * 0.12 + (j % 3) * 0.23),
          b < 0 ? 0x237137 : 0x58ae2b,
        )
      }
    }
    for (const d of sides) S(0xe88623, tip[0] + d * 0.127, tip[1] - 0.07, z + 0.11, 0.14)
  }
  function animal(x, z, kind) {
    const tall = kind === 'giraffe',
      horse = kind === 'horse'
    const coat = tall ? 0xffbc36 : horse ? 0xa65027 : 0xbf6e32
    const leg = tall ? 1.57 : 1.05,
      head = tall ? 3.56 : horse ? 1.97 : 2.14
    for (const side of sides)
      for (const shift of sides) {
        const px = x + side * 0.46,
          pz = z + shift * 0.16
        L(coat, [px, 0.13, pz], [px + 0.14 * shift, leg, pz], 0.073, 0.129)
        D(dark, px, 0.13, pz, 0.086, 0.145)
      }
    S(coat, x, leg, z, 0.87, 0.416, 0.348)
    if (!horse && !tall) S(coat, x - 0.02, leg + 0.258, z, 0.45, 0.46, 0.31)
    const neck = faces.length
    L(coat, [x + 0.48, leg, z], [x + 0.97, head, z], 0.277, 0.15)
    S(coat, x + 1.06, head, z, 0.342, 0.237, 0.224)
    S(sand, x + 1.3, head - 0.054, z, 0.21, 0.15, 0.174)
    for (const d of sides) {
      S(dark, x + 1.11, head + 0.05, z + d * 0.21, 0.046)
      L(coat, [x + 0.88, head + 0.1, z], [x + 0.76, head + 0.345, z + 0.17 * d], 0.093, 0.012)
      if (tall) {
        D(bark, x + 0.98, head + 0.18, z + d * 0.095, 0.038, 0.21)
        S(dark, x + 0.98, head + 0.39, z + d * 0.095, 0.053)
        for (let j = 0; j < 6; j++) {
          S(
            bark,
            x + 0.58 + j * 0.063,
            leg + 0.34 + j * 0.264,
            z + d * (0.215 - j * 0.013),
            0.092,
            0.097,
            0.055,
            7,
          )
          S(
            bark,
            x + ((j % 3) - 1) * 0.38,
            leg + 0.31 * Math.floor(j / 3) - 0.11,
            z + d * (j % 3 === 1 ? 0.32 : 0.25),
            0.134,
            0.114,
            0.064,
            7,
          )
        }
      }
    }
    if (horse) L(dark, [x + 0.26, leg + 0.1, z], [x + 0.78, head + 0.13, z], 0.14, 0.081)
    pose(neck, (v) =>
      pivot(v, x + 0.48, leg, -0.19 * swing * Math.min(1, Math.max(0, (v[1] - leg) * 1.7))),
    )
    L(
      dark,
      [x - 0.73, leg + 0.13, z],
      [x - 1.01 + 0.13 * swing, leg - 0.59, z + 0.12 + 0.34 * swing],
      0.07,
      horse ? 0.14 : 0.036,
    )
  }
  switch (i) {
    case 17: {
      peak(-0.28, -1.19, 1.39, 2.07, 0x5084a4)
      for (const d of sides) {
        tree(1.65 * d, -0.62, 2.03)
        tree(1.97 * d, 0.1, 1.16)
      }
      for (let j = 0; j < 7; j++) {
        const a = j * 0.91,
          mid = [0.86 * Math.sin(a), 0.16, 0.91 * Math.cos(a)]
        L(white, [0, 0.16, 0], mid, 0.035)
        L(white, mid, [2.36 * Math.sin(a + 0.21), 0.16, 2.36 * Math.cos(a + 0.21)], 0.023)
      }
      D(0xe6fdff, 0, 0.14, 0.77, 1.37, 0.18, 1.23, 7, 0.61)
      S(0x8e9faa, -0.12, 0.65, 0.72, 0.79, 0.37, 0.4)
      const seal = faces.length
      S(0xc1cdd0, 0.52, 0.94, 0.78, 0.445)
      for (const d of sides) {
        S(dark, 0.62 + d * 0.18, 1.04, 1.146, 0.057)
        L(0x778897, [-0.59, 0.51, 0.7], [-1.15, 0.63, 0.7 + d * 0.24], 0.156, 0.065)
      }
      S(white, 0.7, 0.88, 1.14, 0.235, 0.135, 0.126)
      S(dark, 0.73, 0.946, 1.25, 0.068)
      pose(seal, (v) =>
        v[0] < 0 ? pivot(v, -0.52, 0.51, -swing * 0.37) : pivot(v, 0.32, 0.6, swing * 0.29),
      )
      break
    }
    case 20:
      for (let j = -1; j <= 1; j++) peak(j * 1.22, -1.31, 1.01, 1.62 - j * j * 0.51, 0x628856, 0x8fbd54)
      D(white, -1.36, 0.15, -0.33, 0.7, 0.59)
      D(white, -1.36, 0.74, -0.33, 0.76, 0.38, 0.16)
      D(0xb63922, -1.36, 0.64, -0.33, 0.712, 0.075)
      B(bark, -1.36, 0.15, 0.37, 0.33, 0.44, 0.06)
      animal(0.28, 0.68, 'horse')
      break
    case 40:
      surf()
      D(mint, 0, 0.14, 0, 2.07, 0.09, 1.98, 16, 0.7)
      D(sand, 0, 0.23, 0, 1.93, 0.27, 1.57, 15, 0.67)
      palm(-0.38, -0.28, 2.65)
      palm(1.15, 0.33, 1.65)
      for (const x of [-1.1, -0.7, 0.22]) S(0x8e775d, x, 0.53, 0.51, 0.27, 0.26, 0.29, 7)
      break
    case 48:
      for (let j = 0; j < 8; j++) {
        const x = ((j % 4) - 1.5) * 0.94,
          z = j < 4 ? -0.83 : 0.68,
          h = j < 4 ? 1.2 + 0.52 * Math.sin(j) : 0.47
        S(0x466176, x, 0.21, z, 0.67, 0.39, 0.52, 7)
        const c = [0xfa5140, 0xff992c, 0xcb4b79, 0xe74230][j % 4]
        L(c, [x, 0.33, z], [x, 0.47 + h, z], 0.166, 0.08)
        for (let k = 0; k < 4; k++) {
          const a = [x, 0.41 + h * k * 0.15, z],
            b = [x + (k % 2 ? 1 : -1) * 0.31, a[1] + 0.16, z + 0.09 * k]
          L(c, a, b, 0.083)
          L(c, b, [b[0], b[1] + h * 0.39, b[2]], 0.094, 0.052)
        }
      }
      for (const [x, y, z] of [
        [-0.75, 2.6, -0.22],
        [0.76, 1.72, 0.53],
        [-0.46, 1.23, 1.41],
      ]) {
        const fish = faces.length
        S(0xff9020, x, y, z, 0.64, 0.36, 0.18)
        for (const d of sides) S(white, x + d * 0.23, y, z, 0.086, 0.351, 0.18)
        S(dark, x + 0.39, y + 0.065, z + 0.14, 0.053)
        L(0xff9020, [x - 0.48, y, z], [x - 0.88, y, z], 0.056, 0.288, 5)
        pose(fish, (v) => {
          if (v[0] < x - 0.47) v[2] += 0.41 * swing
          v[0] += 0.31 * Math.sin(phase + y)
          v[1] += 0.16 * Math.sin(phase + z)
        })
      }
      break
    case 49:
      surf()
      D(sand, 0, 0.14, -0.6, 1.99, 0.17, 1.88, 15, 0.78)
      if (!portrait) S(0xff692d, -0.83, 1.79, -1.7, 1.02, 1.02, 0.16)
      animal(0.23, -0.22, 'camel')
      B(0xa02f2c, 0.1, 1.24, -0.22, 0.79, 0.31, 0.79)
      break
    case 54: {
      surf()
      peak(-0.95, -0.62, 1.41, 2.52, 0x69cce0)
      peak(0.32, -0.93, 1.32, 3.41, 0x57acd4)
      peak(1.43, -0.14, 0.81, 1.72, 0x45bcd9)
      const flukes = faces.length
      L(0x264869, [0.16, 0.14, 1.47], [0, 1.02, 1.15], 0.393, 0.25)
      for (const d of sides) {
        L(0x243961, [0, 0.97, 1.15], [d * 0.82, 1.31, 1.24], 0.26, 0.319)
        L(0x243961, [d * 0.82, 1.31, 1.24], [d * 1.33, 1.02, 1.18], 0.32, 0.014)
        S(white, d * 1.57, 0.2, 0.77, 0.424, 0.226, 0.42, 6)
      }
      pose(flukes, (v) => {
        if (Math.abs(v[0]) < 1.45 && v[1] > 0.13) {
          pivot(v, 0, 0.14, swing * 0.17)
          v[1] = 0.14 + (v[1] - 0.14) * (0.82 + 0.18 * Math.cos(phase))
        }
      })
      break
    }
    case 57:
      surf()
      D(0x549345, 0, 0.14, -0.31, 2.21, 0.46, 1.88, 11, 0.89)
      D(0x6c4239, 0.04, 0.55, -0.6, 1.81, 2.07, 0.56, 9)
      D(0xfa4717, 0.04, 2.62, -0.6, 0.56, 0.058)
      for (let j = 0; j < 5; j++) {
        const a = j * 1.48,
          p = (f) => [
            0.04 + Math.cos(a + f * 0.08) * (0.56 + 1.26 * f),
            2.67 - 2.07 * f,
            -0.6 + Math.sin(a + f * 0.08) * (0.56 + 1.26 * f),
          ]
        L(0xfc4113, p(0), p(0.49), 0.14, 0.085)
        L(0xff7810, p(0.49), p(0.95), 0.09, 0.035)
        S(
          j % 2 ? 0xff6036 : 0xffac29,
          0.65 * Math.cos(a),
          3 + 0.29 * (j % 3) + 0.38 * Math.sin(phase + j),
          -0.6 + Math.sin(a) * 0.44,
          0.079,
        )
      }
      palm(-1.2, 0.86, 1.2)
      palm(1.61, 0.37, 1.48)
      break
    case 59:
      for (const x of [-1.9, -1.39, 1.4, 1.96]) tree(x, -1.14, Math.abs(x) > 1.6 ? 1.83 : 2.52)
      for (const [j, c] of [0xea7b1b, 0xffd86f, white, 0x5adeca, 0x1780b0].entries())
        D(c, 0, 0.14 + j * 0.074, 0.31, 2.3 - j * 0.315, 0.081, 2.21 - j * 0.315, 16, 0.78)
      for (let j = 0; j < 12; j++) {
        const a = j * 2.4,
          h = (1.76 + (j % 4) * 0.61) * (0.84 + 0.16 * Math.cos(phase))
        const drop = (t) => [Math.cos(a) * t, 0.48 + h * t * (2 - t), 0.31 + Math.sin(a) * t]
        for (let k = 0; k < 6; k++)
          L(
            j % 2 ? white : 0xb8efff,
            drop(k / 6),
            drop((k + 1) / 6),
            0.158 - k * 0.024,
            0.13 - k * 0.024,
          )
        S(white, ...drop(1.25), 0.069, 0.109, 0.069, 7)
      }
      break
    case 69:
      peak(-1.18, -0.6, 1.47, 2.56, 0x8c695e)
      peak(0.93, -0.52, 1.61, 3.03, 0x79545b)
      peak(-0.18, -0.42, 1.54, 3.96, 0x64495b)
      for (let j = -3; j <= 3; j++)
        tree(j * 0.54, 0.88 + Math.cos(j) * 0.47, 1.01 + 0.32 * Math.sin(j * 4))
      break
    case 78:
      D(bark, -1.19, 0.14, -0.63, 0.226, 1.76, 0.11)
      for (let j = -1; j <= 1; j++) {
        L(bark, [-1.19, 1.34, -0.63], [j * 0.76 - 1.19, 2.22, -0.65], 0.098)
        S(j ? 0x599128 : 0x7daa25, j * 0.76 - 1.19, 2.26 - j * j * 0.18, -0.63, 0.93, 0.413, 0.82, 7)
      }
      animal(0.31, 0.68, 'giraffe')
      break
    case 79:
      for (let j = 0; j < 6; j++) {
        const x = Math.sin(j * 1.7) * 0.26,
          z = 0.12 - j * 0.19,
          y = 0.14 + j * 0.34,
          r = 2.36 - j * 0.29
        D(0xad4a27, x, y, z, r, 0.25, r, 11, 0.78)
        D(j % 2 ? 0x7baf29 : 0xb7d643, x, y + 0.25, z, r, 0.1, r, 11, 0.78)
        D(0x6fbf95, x, y + 0.35, z, r - 0.122, 0.014, r - 0.12, 11, 0.77)
      }
      B(sand, -0.12, 2.17, -0.76, 0.75, 0.66, 0.68)
      B(0x932817, -0.12, 2.83, -0.76, 0.94, 0.51, 0.89, 0.91, 0.06)
      tree(1.52, -0.33, 2.44)
      tree(-1.83, 0.04, 1.81)
  }
}
