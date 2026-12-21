// Decorations are batched into the same indexed pieces as the deck or quay.
const gold = 0xffb138,
  bamboo = 0xce994e,
  ivory = 0xfff2ca,
  jade = 0x08765f,
  ink = 0x302236
const red = 0xa52533
export function lamp(b, x, y, z, size = 1) {
  b.put('ball', 0xff481c, x, y, z, 0.227 * size, 0.232 * size, 0.227 * size)
  b.rod(0xffbd3e, x, y, z, 0.235 * size, 0.099 * size, 0.235 * size)
  for (const s of [-1, 1]) b.rod(gold, x, y + s * 0.11 * size, z, 0.125 * size, 0.032 * size, 0.125 * size)
  b.rod(red, x, y - 0.172 * size, z, 0.033 * size, 0.112 * size, 0.034 * size)
}

// Setting the sail diagonally across the deck leaves the fabric in view both
// when the lane runs across a desktop and when a phone turns the hull north.
function canvasParts(b, origin, yaw) {
  const cs = Math.cos(yaw),
    sn = Math.sin(yaw)
  const at = ([x, y, z]) => [origin + cs * (x - origin), y, z - sn * (x - origin)]
  const put = (kind, c, x, y, z, w, h, d, a = 0, r = 0, t = 0) =>
    b.put(kind, c, ...at([x, y, z]), w, h, d, a + yaw, r, t)
  return {
    put,
    box: (...args) => put('block', ...args),
    yard: (c, x, y, r) => b.yard(c, at(x), at(y), r),
  }
}

export function rigging(b, style, color, pirate) {
  const { rod, box, put, yard } = b
  if (style === 'lantern') {
    // Gilded rising stem, twin deck lamps and a high stern gallery.
    for (const s of [-1, 1]) {
      yard(gold, [1.016, 0.559, 0.342 * s], [1.613, 0.861, 0.121 * s], 0.073)
      yard(red, [1.063, 0.675, 0.348 * s], [1.615, 0.928, 0.128 * s], 0.06)
      put('ball', gold, 1.58, 0.911, 0.111 * s, 0.246, 0.176, 0.128)
      put('ball', ink, 1.597, 0.933, 0.178 * s, 0.065, 0.067, 0.036)
      yard(gold, [1.521, 0.947, 0.12 * s], [1.331, 1.113, 0.12 * s], 0.045)
      lamp(b, -1.311, 0.822, 0.497 * s, 0.81)
      box(ink, -1.107, 1.042, 0.303 * s, 0.856, 0.069, 0.585, 0, 0, s * 0.212)
      for (let i = 0; i < 6; i++)
        box(gold, -1.478 + 0.148 * i, 1.084, 0.295 * s, 0.029, 0.027, 0.58, 0, 0, s * 0.213)
      yard(gold, [-1.527, 0.977, 0.562 * s], [-0.699, 0.977, 0.562 * s], 0.042)
      for (let j = -1; j <= 1; j++) lamp(b, 0.423 * j, 0.547, 0.549 * s, 0.53)
    }
    if (!pirate) {
      const { yard, box, put } = canvasParts(b, -0.82, -0.482)
      // Fan ribs taper towards the trailing edge of a red battened sail.
      yard(ink, [-0.812, 0.59, -0.25], [-0.812, 2.352, -0.693], 0.061)
      for (let j = 0; j < 9; j++) {
        const v = j / 8
        const width = 0.812 + 0.251 * Math.sin(v * 3.4)
        const y = 1.133 + 0.124 * j
        const z = -0.37 - 0.044 * j
        box(
          j === 0 || j === 8 ? gold : j % 2 ? red : 0xc8332d,
          -0.819 - width * 0.382,
          y,
          z,
          width,
          0.139,
          0.048,
          0,
          0.145,
          -0.32,
        )
        box(
          gold,
          -0.819 - width * 0.382,
          y - 0.062,
          z + 0.024,
          width + 0.055,
          0.023,
          0.039,
          0,
          0.145,
          -0.32,
        )
      }
      put('pennant', color, -0.799, 2.29, -0.68, 0.611, 0.213, 0.343)
      put('ball', gold, -1.139, 1.636, -0.482, 0.344, 0.347, 0.048, 0, 0, -0.31)
      put('ball', color, -1.139, 1.636, -0.464, 0.231, 0.234, 0.042, 0, 0, -0.31)
      b.yard(ivory, [-0.817, 2.326, -0.692], [1.189, 0.626, -0.315], 0.022)
    }
  } else if (style === 'jade') {
    // Bamboo outriggers, lashings, and striped wave-piercing floats.
    for (const s of [-1, 1]) {
      for (const k of [-1, 1]) {
        yard(bamboo, [0.697 * k, 0.517, 0.337 * s], [0.697 * k, 0.192, 0.946 * s], 0.061)
        for (let i = 0; i < 3; i++) box(jade, 0.692 * k + i * 0.043, 0.169, 0.917 * s, 0.025, 0.135, 0.159)
      }
      put('hull', jade, 0, 0.144, 0.929 * s, 2.496, 0.226, 0.172)
      put('hull', ivory, 0, 0.21, 0.929 * s, 2.54, 0.105, 0.181)
      box(bamboo, 0.027, 0.293, 0.827 * s, 1.556, 0.052, 0.052)
      for (let j = 0; j < 5; j++)
        box(color, -0.506 + 0.216 * j, 0.53, 0.562 * s, 0.156, 0.115, 0.027, 0, j % 2 ? 0.34 : -0.34)
      yard(jade, [1.078, 0.53, 0.217 * s], [1.671, 0.822, 0.063 * s], 0.072)
      put('palm', 0x18956b, 1.581, 0.766, 0.084 * s, 0.361, 0.32, 0.142, s * 0.35, 0.779)
      put('palm', 0xc3d845, 1.579, 0.771, 0.089 * s, 0.296, 0.29, 0.124, s * 0.543, 0.24)
    }
    if (!pirate) {
      const { yard, box, put } = canvasParts(b, -0.62, -0.481)
      yard(bamboo, [-0.62, 0.537, -0.249], [-0.622, 2.38, -0.69], 0.043)
      for (let i = 0; i < 10; i++) {
        const v = i / 10
        const length = 1.476 * (1 - v) + 0.064
        box(
          i % 3 === 0 ? jade : i % 3 === 1 ? ivory : i === 5 ? color : 0x72dfae,
          -0.621 + length / 2,
          1.159 + v * 1.109,
          -0.372 - 0.299 * v,
          length,
          0.129,
          0.034,
          0,
          0,
          -0.267,
        )
      }
      yard(bamboo, [-0.62, 2.282, -0.681], [0.943, 1.115, -0.352], 0.039)
      put('pennant', color, -0.619, 2.303, -0.688, 0.535, 0.171, 0.289)
    }
  }
}

export function headwear(b, style, c) {
  const { put, rod, box, yard } = b
  if (style === 'lantern') {
    put('ball', ink, 0, 0.609, -0.02, 0.244, 0.144, 0.226)
    rod(c, 0, 0.598, -0.009, 0.247, 0.037, 0.246)
    rod(gold, 0, 0.674, -0.028, 0.046, 0.052, 0.046)
    put('ball', red, 0, 0.712, -0.029, 0.066, 0.066, 0.066)
    yard(bamboo, [0.129, 0.261, 0.091], [0.236, 0.455, 0.147], 0.023)
    lamp(b, 0.224, 0.358, 0.145, 0.58)
    box(gold, 0, 0.356, 0.098, 0.029, 0.155, 0.012)
  } else {
    put('cap', 0xf3cc78, 0, 0.652, -0.007, 0.439, 0.183, 0.439)
    rod(c, 0, 0.576, -0.008, 0.449, 0.027, 0.442)
    put('cap', c, 0, 0.706, -0.007, 0.229, 0.087, 0.228)
    put('palm', jade, 0.116, 0.611, 0.107, 0.15, 0.081, 0.074, 0.26, 1.016)
    put('ball', 0xf05953, 0.116, 0.607, 0.117, 0.076, 0.074, 0.069)
    yard(bamboo, [0.129, 0.261, 0.091], [0.273, 0.559, 0.12], 0.021)
    put('pennant', c, 0.267, 0.51, 0.12, 0.189, 0.099, 0.117)
  }
}

export function festival(b, style, x, i) {
  const { put, box, rod, yard } = b
  if (style === 'lantern') {
    rod(ink, x - 0.68, 0.973, 1.241, 0.052, 1.326, 0.052)
    for (const s of [-1, 1]) {
      yard(gold, [x, 0.491 + 1, 1.241], [x + 0.683 * s, 1.601, 1.241], 0.019)
      lamp(b, x + 0.321 * s, 1.412, 1.241, 0.843)
      box(red, x + 0.183 * s, 0.999, 0.997, 0.42, 0.062, 0.57, 0, -0.263 * s)
    }
    box(gold, x, 1.044, 0.986, 0.06, 0.083, 0.622)
    box(ink, x, 0.698, 0.979, 0.697, 0.088, 0.57)
    for (let j = 0; j < 3; j++)
      put('rock', j === 1 ? 0xffcf49 : 0xff481c, x + (j - 1) * 0.189, 0.786, 1.162, 0.161, 0.153, 0.155)
  } else if (style === 'jade') {
    for (let j = 0; j < 7; j++) {
      put(
        'palm',
        [0x154833, 0x318146, 0x74ab37][j % 3],
        x - 0.34,
        0.369,
        1.279,
        0.594,
        0.31,
        0.214,
        j * 2.16,
        0.452 + (j % 2) * 0.55,
      )
      if (j % 2)
        put(
          'rock',
          i % 2 ? 0xe1465f : 0xffae51,
          x - 0.37 + 0.151 * Math.cos(j * 2.3),
          0.615,
          1.34 + 0.161 * Math.sin(j * 2.3),
          0.122,
          0.149,
          0.127,
        )
    }
    if (i % 3 === 0) {
      yard(bamboo, [x + 0.291, 0.366, 1.19], [x + 0.291, 1.384, 1.19], 0.042)
      put('cap', 0xf8e299, x + 0.291, 1.402, 1.19, 0.797, 0.309, 0.797)
      put('cap', jade, x + 0.291, 1.455, 1.19, 0.582, 0.229, 0.582)
    }
  }
}
