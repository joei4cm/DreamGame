// Desk-mounted equipment in the five staffed yards. The same switch that
// awards a journal stamp controls the working parts and task lamp.
const ink = 0x28323c,
  brass = 0xe4aa49,
  red = 0x9b3828,
  steel = 0x8e9897,
  jade = 0x226363,
  ivory = 0xffefb6
export function machine(p, type, on, t) {
  const block = (...args) => p('box', ...args)
  const pipe = (...args) => p('pole', ...args)
  const a = on ? t : 0
  const lit = on ? 0x88ffd4 : 0x869391
  function wheel(x, y, z, d, turn, helm) {
    p('wheel', x, y, z, d, d, d, helm ? brass : steel)
    const w = helm ? d * 1.18 : d * 0.91
    for (let i = 0; i < 4; i++) {
      const angle = (Math.PI * i) / 4 + turn
      block(x, y, z, w, 0.053, 0.08, helm ? red : ink, 0, angle)
      if (helm)
        for (const sign of [-1, 1])
          p(
            'ball',
            x + sign * w * 0.5 * Math.cos(angle),
            y + sign * w * 0.5 * Math.sin(angle),
            z,
            0.09,
            0.09,
            0.09,
            brass,
          )
    }
    pipe(x, y, z, 0.14, 0.17, 0.14, brass, 0, 0, Math.PI / 2)
  }
  if (type === '绞车') {
    block(0, 1.104, 0, 1.95, 0.19, 0.95, jade)
    for (const dir of [-1, 1]) {
      block(dir * 0.79, 1.387, 0, 0.165, 0.57, 0.75, red)
      wheel(dir * 0.42, 1.58, 0.21, 0.77, 2.6 * a, false)
      for (let j = 0; j < 5; j++)
        block(dir * 0.42, 1.57, -0.03 + j * 0.053, 0.75, 0.07, 0.031, ink, 0, 2.6 * a)
    }
    const lift = on ? 0.33 - 0.28 * Math.cos(1.9 * a) : 0
    pipe(0, 1.39 + lift * 0.5, 0.44, 0.043, 0.68 - lift, 0.043, ink)
    block(0, 1.05 + lift, 0.44, 0.21, 0.19, 0.21, brass)
  } else if (type === '调频台') {
    block(0, 1.45, -0.02, 1.75, 0.91, 0.76, jade)
    for (let i = 0; i < 2; i++) {
      block(-0.38 + i * 0.76, 1.605, 0.37, 0.63, 0.348, 0.061, ink)
      p('glow', -0.38 + i * 0.76, 1.605, 0.409, 0.55, 0.284, 0.025, on ? 0xffdd83 : steel)
      block(
        -0.38 + i * 0.76,
        1.59,
        0.437,
        0.025,
        0.251,
        0.018,
        red,
        0,
        on ? 0.76 * Math.sin(t * 7 + i) : -0.94,
      )
    }
    for (let j = -3; j <= 3; j++)
      pipe(j * 0.217, 1.221, 0.393, 0.147, 0.132, 0.147, j ? steel : red, 0, 0, Math.PI / 2)
    for (let i = 0; i < 6; i++)
      p(
        'glow',
        -0.55 + i * 0.219,
        1.936,
        0,
        0.13,
        on ? 0.18 + 0.12 * Math.sin(t * 9 + i) : 0.035,
        0.12,
        lit,
      )
  } else if (type === '台秤') {
    block(0, 1.053, 0, 1.98, 0.095, 0.86, jade)
    pipe(-0.2, 1.46, -0.22, 0.1, 0.82, 0.1, brass)
    const slope = on ? 0.26 * Math.exp(-1.32 * t) * Math.cos(t * 4) : -0.21
    block(-0.2, 1.83, -0.22, 1.49, 0.072, 0.074, brass, 0, slope)
    for (let i = -6; i <= 6; i++)
      block(-0.2 + i * 0.107, 1.83 + i * 0.107 * Math.sin(slope), -0.18, 0.024, 0.055, 0.016, ink)
    const k = on ? 0.063 + 0.29 * Math.sin(t) : 0.39
    block(-0.2 + k, 1.84 + k * Math.sin(slope), -0.19, 0.159, 0.252, 0.19, ink)
    pipe(-0.77, 1.47 - 0.55 * Math.sin(slope), -0.22, 0.037, 0.67, 0.037, brass)
    pipe(-0.77, 1.16 - 0.55 * Math.sin(slope), -0.22, 0.567, 0.071, 0.567, steel)
    for (let i = 0; i < 3; i++) pipe(0.28 + i * 0.233, 1.2, 0.17, 0.18, 0.29 - i * 0.06, 0.18, ink)
  } else if (type === '舵轮') {
    block(-0.494, 1.365, -0.05, 0.16, 0.74, 0.22, jade)
    wheel(-0.494, 1.646, 0.22, 1.066, 0.76 * Math.sin(a), true)
    const heading = on ? 0.6 + 0.15 * Math.sin(a) : 0
    block(0.539, 1.123, 0, 0.45, 0.233, 1.008, red, heading)
    block(0.539, 1.295, 0, 0.34, 0.185, 0.54, ivory, heading)
    pipe(0.539, 1.48, 0, 0.158, 0.297, 0.158, ink)
  } else if (type === '航灯') {
    for (let j = 0; j < 4; j++)
      pipe(0, 1.105 + j * 0.206, 0, 0.68 - j * 0.05, 0.21, 0.68 - j * 0.05, j % 2 ? red : ivory)
    for (const y of [1.826, 2.289]) pipe(0, y, 0, 0.71, 0.079, 0.71, ink)
    p('glow', 0, 2.063, 0, 0.465, 0.405, 0.45, on ? 0xffd25b : steel)
    if (on) {
      p('halo', 0, 2.07, 0.35, 2.91, 2.91, 1, 0xffbf37)
      const angle = t * 1.67
      for (let i = 0; i < 5; i++) {
        const u = 1 + i * 0.61
        p(
          'pool',
          u * Math.sin(angle),
          0.065,
          u * Math.cos(angle),
          1 + u * 0.34,
          1.7,
          1,
          0xffea78,
          angle,
          0,
          -Math.PI / 2,
        )
      }
    }
  }
}

// A full-width installation behind the clerk echoes the tabletop controls.
export function instrumentWall(p, type, on, t) {
  const a = on ? t : 0
  const block = (...args) => p('box', ...args)
  const emit = (...args) => p('glow', ...args)
  const stroke = (x, y, u, v, h, c, z = 0.11) => {
    block((x + u) / 2, (y + v) / 2, z, Math.hypot(x - u, y - v), h, 0.046, c, 0, Math.atan2(v - y, u - x))
  }
  const frame = type === '调频台' ? 0x4f3028 : type === '台秤' ? 0x80543d : ink
  block(0, 1.701, -0.19, 5.54, 3.077, 0.318, frame)
  for (const k of [-1, 1]) {
    block(k * 2.62, 1.704, 0.036, 0.082, 3.018, 0.13, brass)
    block(0, 1.702 + k * 1.398, 0.036, 5.17, 0.077, 0.087, brass)
  }
  if (type === '绞车') {
    for (let j = 0; j < 3; j++) {
      const x = (j - 1) * 1.68
      p('pole', x, 2.17, 0.052, 1.22, 0.175, 1.22, steel, 0, 0, Math.PI / 2)
      p('pole', x, 2.17, 0.152, 1.1, 0.082, 1.1, ivory, 0, 0, Math.PI / 2)
      for (let k = 0; k < 9; k++) {
        const q = (Math.PI * k) / 8
        stroke(
          x + 0.397 * Math.cos(q),
          2.17 + 0.397 * Math.sin(q),
          x + 0.51 * Math.cos(q),
          2.17 + 0.51 * Math.sin(q),
          0.039,
          ink,
          0.219,
        )
      }
      const q = on ? 1.37 + 0.49 * Math.sin(a * 2.7 + j) : 2.9
      stroke(x, 2.17, x + 0.47 * Math.cos(q), 2.17 + 0.47 * Math.sin(q), 0.047, red, 0.233)
      for (let k = -1; k <= 1; k++)
        emit(x + k * 0.384, 1.079, 0.094, 0.217, 0.214, 0.133, on && k === 0 ? 0x89ee9f : 0xde611f)
    }
  } else if (type === '调频台') {
    block(0, 1.937, 0.037, 4.763, 1.7, 0.111, 0x153d3d)
    for (let k = -7; k <= 7; k++) {
      block(k * 0.299, 1.937, 0.126, 0.016, 1.68, 0.015, 0x5b9982)
      const wave = Math.sin(k * 0.62 + 4 * a) * Math.cos(k * 0.26 - a)
      emit(k * 0.299, 1.937 + (on ? 0.673 * wave : 0), 0.173, 0.225, 0.097, 0.082, 0xa1fc8d)
    }
    for (let i = 0; i < 8; i++)
      block(-2.08 + i * 0.58, 0.698, 0.073, 0.292, 0.279, 0.157, i % 2 ? red : brass)
  } else if (type === '台秤') {
    for (let j = 0; j < 3; j++) {
      const x = (j - 1) * 1.664
      block(x, 1.682, 0.038, 1.45, 2.385, 0.184, j % 2 ? steel : 0xcbbf9a)
      for (let i = 0; i < 5; i++) {
        block(x, 2.493 - i * 0.409, 0.151, 1.317, 0.346, 0.102, (i + j) % 2 ? 0x352727 : ink)
        emit(x - 0.503, 2.49 - i * 0.409, 0.229, 0.169, 0.182, 0.041, i === 1 && on ? 0x79f8af : 0xef9c43)
        for (let n = 0; n < 3; n++)
          block(x - 0.222 + n * 0.312, 2.482 - i * 0.409, 0.231, 0.168, 0.105, 0.04, ivory)
      }
    }
  } else if (type === '舵轮') {
    block(0, 1.781, 0.042, 5.084, 2.33, 0.141, 0x285466)
    for (let i = -2; i <= 2; i++) block(0, 1.712 + i * 0.415, 0.142, 5.054, 0.021, 0.032, 0x5a8f9e)
    const outline = [
      [-2.32, 1.77],
      [-1.92, 1.13],
      [1.36, 1.13],
      [2.37, 1.94],
      [0.53, 1.94],
      [0.53, 2.43],
      [-0.48, 2.43],
      [-0.48, 1.77],
      [-2.32, 1.77],
    ]
    for (let i = 1; i < outline.length; i++) stroke(...outline[i - 1], ...outline[i], 0.047, ivory, 0.183)
    for (let i = -3; i <= 3; i++) p('wheel', i * 0.46, 1.494, 0.218, 0.175, 0.175, 0.17, ivory)
    stroke(-1.42, 1.75, -1.42, 2.65, 0.068, brass, 0.188)
    block(-1.19, 2.551, 0.241, 0.397, 0.256, 0.101, red)
  } else {
    block(0, 1.721, 0.042, 5.052, 2.645, 0.098, 0x145365)
    for (let j = 0; j < 13; j++) {
      const x = j * 0.368 - 2.207
      const s = Math.sin(x * 1.313) * 0.44
      const h = 0.393 + s * 0.44
      block(x, 2.877 - h * 0.5, 0.134, 0.369, h, 0.103, 0x568973)
      block(x, 0.584 + h * 0.5, 0.134, 0.369, h, 0.104, 0x7a955d)
      emit(x, 1.738 + s, 0.204, 0.096, 0.096, 0.057, j === Math.floor((a * 3) % 13) ? 0xff6814 : 0xffda76)
    }
    if (on) emit(1.75 * Math.sin(a), 1.8, 0.261, 0.126, 2.23, 0.081, 0xffd875)
  }
}
