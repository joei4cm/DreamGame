import { local } from './geometry.js'
const black = 0x191a26,
  rubber = 0x151527,
  leather = 0x482e2c,
  skin = 0xffb079,
  gold = 0xffbe42,
  chrome = 0xbbc7d7
const uniforms = [
  [0x416253, 0x273947, 0x243033, 0x992e26],
  [0xad5d32, 0x483944, 0x522f27, 0xb52319],
  [0x426599, 0x2a3c5e, 0x183454, 0xe7952a],
  [0xc63c27, 0x372d43, 0xe7c096, 0xf3c472],
  [0x246367, 0x29263e, 0x6a3425, 0xcf7546],
  [0x63405c, 0x282138, 0x9b4d41, 0xdca178],
  [0x313644, 0x292132, 0x221d2d, 0x962931],
]

export function person(
  put,
  x,
  z,
  yaw,
  role,
  step,
  time,
  detail = true,
  motion = 1,
  hurt = false,
  variant = 0,
) {
  const draw = local(put, x, z, yaw)
  const height = variant ? 0.926 + (variant % 6) * 0.024 : 1
  const girth = variant ? 0.9 + (variant % 5) * 0.057 : 1
  const p = (type, u, y, v, w, h, d, ...rest) =>
    draw(type, u * girth, y * height, v * girth, w * girth, h * height, d * girth, ...rest)
  const [, pants, hat, scarf] = uniforms[role]
  const coat =
    variant && variant % 3 !== 0
      ? [0x375969, 0x8d4c2b, 0x6a3533, 0x6c6853, 0x34503d, 0x534470, 0x235f73][variant % 7]
      : uniforms[role][0]
  if (hurt) {
    motion *= 0.62 + 0.32 * Math.sin(step)
    p('box', 0, 1.56, 0.165, 0.39, 0.067, 0.102, 0xffebcf)
    p('box', 0.145, 1.57, 0.219, 0.068, 0.037, 0.008, 0xab4134)
  }
  const stride = Math.sin(step) * 0.29 * motion,
    bob = Math.abs(stride) * 0.21 + 0.011 * Math.sin(time * 3)
  const part = (type, u, y, v, w, h, d, c, a = 0, roll = 0, pitch = 0) =>
    p(type, u, y + bob, v, w, h, d, c, a, roll, pitch)
  const pad = (...args) => part(detail ? 'round' : 'box', ...args)
  const oval = (...args) => part(detail ? 'ball' : 'rock', ...args)
  p('shade', 0, 0.026, 0, 1.53, 1.12, 1, 0x120f23, 0, 0, -Math.PI / 2)
  for (const s of [-1, 1]) {
    const swing = s * stride,
      lift = Math.max(0, -s * Math.cos(step)) * 0.177 * motion
    const footZ = swing + 0.055
    p('round', s * 0.134, 0.105 + lift, footZ, 0.211, 0.194, 0.35, black)
    p('box', s * 0.134, 0.04 + lift, footZ, 0.218, 0.061, 0.353, rubber)
    const knee = 0.45 + lift * 0.58,
      kneeZ = swing * 0.55 + lift * 0.69
    // Two articulated leg sections meet at the bent knee.
    function limb(y1, v1, y2, v2, w) {
      p(
        'round',
        s * 0.134,
        (y1 + y2) / 2,
        (v1 + v2) / 2,
        w,
        Math.hypot(y2 - y1, v2 - v1) + 0.095,
        w,
        pants,
        0,
        0,
        Math.atan2(v2 - v1, y2 - y1),
      )
    }
    limb(0.15 + lift, swing, knee, kneeZ, 0.204)
    limb(knee, kneeZ, 0.87 + bob, 0, 0.236)
    pad(s * 0.333, 1.157, swing * 0.44, 0.215, 0.397, 0.282, coat, 0, s * 0.14, -swing * 1.65)
    pad(
      s * 0.367,
      0.923 + Math.abs(swing) * 0.18,
      swing + 0.061,
      0.196,
      0.32,
      0.241,
      coat,
      0,
      -s * 0.08,
      -swing * 1.7 - 0.3,
    )
    oval(
      s * 0.356,
      0.756 + Math.abs(swing) * 0.41,
      swing * 1.31 + 0.132,
      0.173,
      0.205,
      0.185,
      leather,
    )
    if (detail) {
      pad(
        s * 0.364,
        0.85 + Math.abs(swing) * 0.247,
        swing * 1.13 + 0.096,
        0.202,
        0.061,
        0.237,
        pants,
        0,
        0,
        -swing * 1.7 - 0.3,
      )
      pad(s * 0.2, 1.32, 0, 0.19, 0.033, 0.24, role === 0 ? 0x24402e : coat)
      if (!role) pad(s * 0.212, 1.344, 0, 0.11, 0.018, 0.044, gold)
    }
  }
  pad(0, 1.045, 0, 0.591, 0.645, 0.399, coat)
  pad(0, 0.889, 0, 0.6, 0.087, 0.418, role === 2 ? 0x192945 : leather)
  pad(0, 0.89, 0.219, 0.124, 0.081, 0.03, role === 0 ? gold : chrome)
  oval(0, 1.356, 0, 0.625, 0.195, 0.491, scarf)
  oval(0, 1.419, 0, 0.55, 0.151, 0.45, scarf)
  if (detail) {
    pad(0.153, 1.234, -0.219, 0.154, 0.397, 0.06, scarf, 0, 0.29)
    pad(0, 1.133, 0.194, 0.03, 0.36, 0.025, pants)
    for (const s of [-1, 1]) {
      pad(s * 0.151, 1.117, 0.208, 0.164, 0.161, 0.041, coat)
      pad(s * 0.151, 1.163, 0.236, 0.179, 0.043, 0.024, pants)
      for (let i = 0; i < 3; i++)
        oval(s * 0.051, 1.002 + i * 0.11, 0.215, 0.026, 0.026, 0.022, role === 0 ? gold : chrome)
    }
    if (role === 2) {
      pad(-0.18, 0.854, -0.248, 0.278, 0.266, 0.139, leather)
      pad(-0.176, 1.038, -0.245, 0.062, 0.303, 0.058, chrome, 0, 0.219)
      for (const s of [-1, 1])
        pad(-0.218 + 0.062 * s, 1.182, -0.245, 0.054, 0.11, 0.057, chrome, 0, 0.218 - s * 0.31)
    } else if (role === 0) {
      pad(0.234, 0.951, -0.221, 0.135, 0.287, 0.118, black)
      pad(0.258, 1.154, -0.236, 0.019, 0.18, 0.019, rubber)
      pad(0, 1.134, -0.211, 0.606, 0.084, 0.035, leather, 0, 0.58)
    }
  }
  if (role === 1) {
    pad(-0.147, 1.191, 0.215, 0.169, 0.425, 0.065, scarf, 0, -0.245)
    pad(-0.18, 1.053, 0.252, 0.163, 0.029, 0.035, 0xffbd63, 0, -0.245)
    for (const side of [-1, 1]) pad(side * 0.238, 1.568, 0.132, 0.044, 0.17, 0.084, hat)
  }
  if (role === 2) {
    for (const side of [-1, 1]) pad(side * 0.181, 1.176, 0.222, 0.061, 0.335, 0.046, pants)
    pad(0, 1.042, 0.236, 0.389, 0.252, 0.057, pants)
    pad(0.075, 1.081, 0.276, 0.031, 0.146, 0.027, chrome)
  }
  if (detail) {
    // Quilted hem, stitched side seams, jacket tabs and a separate back yoke.
    pad(0, 0.818, 0, 0.625, 0.137, 0.429, coat)
    pad(0, 1.244, -0.197, 0.529, 0.168, 0.056, coat)
    for (const s of [-1, 1]) {
      pad(s * 0.22, 0.832, 0.21, 0.154, 0.092, 0.046, coat, 0, s * 0.19)
      pad(s * 0.216, 0.853, 0.238, 0.127, 0.018, 0.012, pants, 0, s * 0.19)
      pad(s * 0.114, 1.31, 0.198, 0.192, 0.121, 0.084, pants, 0, s * 0.46)
    }
    if (role === 0) {
      pad(-0.18, 1.09, -0.237, 0.14, 0.17, 0.071, 0x26312a)
      pad(0, 1.258, -0.235, 0.195, 0.049, 0.034, 0xe1bd78)
      pad(0.161, 1.23, 0.231, 0.138, 0.062, 0.033, 0xe5d69b)
      for (const side of [-1, 1]) {
        pad(side * 0.42, 1.176, 0, 0.038, 0.137, 0.14, 0x2b3c48)
        oval(side * 0.445, 1.189, 0, 0.019, 0.074, 0.079, gold)
        pad(side * 0.224, 0.882, -0.198, 0.124, 0.13, 0.123, 0x352b2b)
      }
      pad(-0.193, 0.953, -0.26, 0.14, 0.203, 0.054, leather)
      pad(-0.194, 0.989, -0.29, 0.132, 0.021, 0.01, gold)
    } else if (variant % 3 === 1) {
      pad(0, 1.063, -0.285, 0.521, 0.499, 0.214, leather)
      pad(0, 1.225, -0.392, 0.531, 0.184, 0.049, 0x98613b)
      for (const s of [-1, 1]) pad(s * 0.144, 1.106, -0.423, 0.05, 0.18, 0.023, 0xd2b78d)
      pad(0, 1.136, 0.223, 0.611, 0.064, 0.043, leather, 0, -0.66)
    } else if (variant % 3 === 2) {
      pad(0.38, 0.6, 0.149, 0.32, 0.251, 0.215, 0xa58254)
      pad(0.38, 0.611, 0.149, 0.045, 0.257, 0.22, 0xffdfab)
      pad(0.38, 0.621, 0.149, 0.33, 0.04, 0.224, 0xffdfab)
    }
  }
  pad(0, 1.622, 0.018, 0.474, 0.471, 0.456, skin)
  oval(0, 1.668, -0.091, 0.534, 0.539, 0.398, black)
  oval(0, 1.566, 0.249, 0.086, 0.085, 0.072, 0xee8652)
  pad(0, 1.484, 0.247, 0.094, 0.018, 0.013, 0x7a3d34)
  for (const s of [-1, 1]) {
    oval(0.105 * s, 1.621, 0.246, 0.042, 0.072, 0.026, black)
    if (detail) {
      oval(0.113 * s, 1.636, 0.261, 0.014, 0.019, 0.009, 0xfff7e7)
      oval(0.226 * s, 1.56, 0.061, 0.079, 0.139, 0.098, skin)
      if (variant % 4 === 2) {
        part('wheel', s * 0.105, 1.62, 0.272, 0.147, 0.132, 0.102, 0x533c2d)
        pad(0, 1.625, 0.269, 0.07, 0.012, 0.023, black)
      }
      pad(0.105 * s, 1.686, 0.248, 0.099, 0.026, 0.019, leather, 0, 0.091 * s)
      oval(0.15 * s, 1.548, 0.242, 0.086, 0.042, 0.019, 0xf38665)
    }
    pad(s * 0.251, 1.627, -0.016, 0.094, 0.249, 0.292, hat)
  }
  oval(0, 1.817, 0, 0.646, 0.396, 0.622, hat)
  pad(0, 1.808, 0.167, 0.562, 0.193, 0.275, hat)
  if (role === 1) pad(0, 1.848, 0.304, 0.497, 0.129, 0.021, 0x8e6249)
  if (role === 0) {
    pad(0, 1.741, 0.26, 0.498, 0.047, 0.24, black)
    part('pole', 0, 1.848, 0.018, 0.639, 0.221, 0.639, 0x314c42)
    part('pole', 0, 1.772, 0.027, 0.63, 0.052, 0.63, 0x20272c)
    part('pole', 0, 1.951, 0.013, 0.668, 0.036, 0.668, 0x68816d)
    pad(0, 1.79, 0.326, 0.376, 0.021, 0.041, gold)
    oval(0, 1.851, 0.31, 0.119, 0.138, 0.032, gold)
    oval(0, 1.854, 0.323, 0.082, 0.098, 0.031, 0xdb2315)
  } else if (role === 2) pad(0, 1.775, 0.303, 0.485, 0.041, 0.225, hat)
  else if (role === 6) pad(0, 1.501, 0.215, 0.46, 0.163, 0.123, 0x342b34)
  else if (role > 2) {
    if (variant % 2) oval(0, 2.016, 0, 0.171, 0.18, 0.17, scarf)
    else pad(0, 1.852, 0.281, 0.523, 0.18, 0.092, hat)
    if (variant % 5 === 1) pad(0, 1.511, 0.253, 0.169, 0.051, 0.033, leather)
    if (detail) for (const s of [-1, 1]) pad(s * 0.262, 1.578, 0.045, 0.115, 0.175, 0.189, hat)
  }
}

function axle(p, z, s, x, r) {
  for (const [offset, size, width, c] of [
    [0, 1, 0.22, rubber],
    [0.11, 0.66, 0.052, chrome],
    [0.14, 0.51, 0.024, 0x383548],
    [0.16, 0.32, 0.029, chrome],
  ]) {
    p('tyre', s * (x + offset), r, z, r * 2 * size, width, r * 2 * size, c, 0, Math.PI / 2)
  }
}

export function sedan(put, sign, x, z, yaw, color, taxi = false, braking = false, condition = 100) {
  const p = local(put, x, z, yaw)
  const box = (...args) => p('box', ...args)
  p('shade', 0, 0.022, 0, 3.65, 7, 1, 0x080719, 0, 0, -Math.PI / 2)
  p('shade', 0, 0.023, 0, 2.75, 5.44, 1, 0x07051a, 0, 0, -Math.PI / 2)
  p('round', 0, 0.584, 0, 1.806, 0.583, 4.48, color)
  box(0, 0.466, 0, 1.8, 0.296, 4.29, color)
  box(0, 0.855, -0.019, 1.791, 0.101, 4.124, color)
  p('glass', 0, 1.172, -0.219, 1.72, 0.562, 2.722, 0xffffff)
  p('round', 0, 1.46, -0.324, 1.48, 0.105, 1.756, color)
  p('round', 0, 1.507, -0.341, 1.39, 0.034, 1.58, 0xc7d6ed)
  for (const s of [-1, 1]) {
    for (const u of [-1, 1]) {
      axle(p, 1.425 * u, s, 0.846, 0.344)
      // A and C pillars lean along the rake of the windshield.
      p(
        'box',
        s * 0.791,
        1.17,
        -0.246 + u * 1.104,
        u > 0 ? 0.076 : 0.149,
        0.753,
        u > 0 ? 0.091 : 0.22,
        color,
        0,
        s * 0.236,
        u > 0 ? -0.796 : 0.696,
      )
      box(s * 0.904, 0.667, u * 0.046, 0.013, 0.384, 0.021, leather)
      box(s * 0.914, 0.766, u * 0.59 - 0.47, 0.029, 0.046, 0.158, black)
    }
    box(s * 0.799, 1.16, -0.127, 0.068, 0.55, 0.113, black, 0, s * 0.24)
    box(s * 0.751, 1.368, -0.31, 0.031, 0.038, 1.72, 0x526481)
    box(s * 0.909, 0.521, 0, 0.028, 0.089, 2.193, black)
    box(s * 0.91, 0.875, -0.104, 0.03, 0.044, 2.855, chrome)
    box(s * 0.93, 0.946, 0.781, 0.264, 0.055, 0.076, black)
    p('round', s * 1.03, 0.993, 0.786, 0.224, 0.154, 0.117, black)
    box(s * 1.03, 0.994, 0.725, 0.181, 0.106, 0.024, chrome)
    box(0, 0.391, s * 2.199, 1.851, 0.169, 0.189, black)
    box(0, 0.43, s * 2.285, 1.802, 0.029, 0.019, chrome)
    box(s * 0.583, 0.68, 2.229, 0.533, 0.243, 0.038, black)
    if (condition >= 70 || s === 1) p('glow', s * 0.557, 0.68, 2.258, 0.39, 0.163, 0.027, 0xfffac3)
    p('glow', s * 0.794, 0.68, 2.253, 0.079, 0.162, 0.028, 0xff851c)
    p('glow', s * 0.599, 0.678, -2.237, 0.456, 0.185, 0.041, braking ? 0xff4233 : 0xc91916)
    if (braking) {
      p('halo', s * 0.599, 0.676, -2.309, 1.335, 1.087, 1, 0xff2516, Math.PI)
      p('pool', s * 0.573, 0.036, -2.461, 1.84, 2.594, 1, 0xf6260e, 0, 0, -Math.PI / 2)
    }
    p('glow', s * 0.41, 0.68, -2.26, 0.078, 0.137, 0.023, 0xffb253)
    if (condition >= 70 || s === 1) p('halo', s * 0.57, 0.67, 2.303, 1.36, 1.16, 1, 0xffaf45)
    p('pool', s * 0.68, 0.018, 4.43, 2.459, 6.62, 1, 0xffae48, -s * 0.065, 0, -Math.PI / 2)
    p('pool', s * 0.66, 0.017, -2.65, 1.4, 2.7, 1, 0xbd2221, 0, 0, -Math.PI / 2)
    if (taxi) {
      box(s * 0.917, 0.628, -0.1, 0.018, 0.107, 2.135, black)
      for (let i = 0; i < 16; i++)
        box(
          s * 0.929,
          0.628 + ((i % 2) - 0.5) * 0.055,
          i * 0.133 - 1.101,
          0.012,
          0.052,
          0.11,
          0xffffff,
        ) // checker trim
      sign(
        p,
        '出租',
        s * 0.926,
        0.756,
        0.359,
        0.432,
        0.169,
        '#186052',
        '#fff3be',
        (s * Math.PI) / 2,
      )
      sign(
        p,
        'TAXI',
        0,
        1.666,
        -0.264 + s * 0.143,
        0.578,
        0.219,
        '#ffdf5b',
        '#251c18',
        s === 1 ? 0 : Math.PI,
      )
      sign(
        p,
        '松 A·1966',
        0,
        0.487,
        s * 2.301,
        0.492,
        0.156,
        '#19457c',
        '#fcf9df',
        s === 1 ? 0 : Math.PI,
      )
    }
  }
  box(0, 0.68, 2.245, 0.647, 0.218, 0.031, black)
  for (let i = 0; i < 3; i++) box(0, 0.609 + 0.07 * i, 2.265, 0.574, 0.016, 0.017, chrome)
  for (const s of [-1, 1]) {
    box(s * 0.341, 0.925, 1.146, 0.547, 0.027, 0.042, black, -0.157)
    box(s * 0.472, 0.916, 1.575, 0.026, 0.019, 0.163, black)
  }
  if (condition < 100) {
    for (let i = 0; i < 5; i++)
      box(-0.6 + i * 0.055, 0.912, 1.8, 0.025, 0.012, 0.38 - i * 0.047, 0x4e4143, 0.7)
    for (const s of [-1, 1])
      for (let i = 0; i < 3; i++)
        box(s * 0.93, 0.76 + i * 0.031, -1.51, 0.021, 0.022, 0.49 - i * 0.103, 0x574438, 0, 0, 0.14)
    if (condition < 70) box(-0.45, 0.974, 1.676, 0.85, 0.094, 1.12, color, 0.04, 0.092, -0.15)
    if (condition < 40) box(-0.18, 0.28, 2.36, 1.89, 0.15, 0.13, black, 0.18, 0.13)
  }
  if (taxi) box(0, 1.639, -0.264, 0.59, 0.249, 0.266, 0xffb818)
}

export function bus(put, sign, x, z, yaw) {
  const p = local(put, x, z, yaw)
  p('shade', 0, 0.019, 0, 4.8, 12, 1, 0x0c0c26, 0, 0, -Math.PI / 2)
  p('round', 0, 1.66, 0, 2.53, 2.692, 9.45, 0xffedbd)
  p('box', 0, 0.914, 0, 2.558, 1.091, 9.286, 0x178f86)
  p('box', 0, 1.27, 0, 2.57, 0.089, 9.295, 0xd99c48)
  p('round', 0, 2.974, 0, 2.399, 0.144, 8.971, 0xe5efff)
  p('box', 0, 0.462, 4.673, 2.431, 0.189, 0.192, black)
  for (const s of [-1, 1]) {
    for (const u of [-1, 1]) {
      p('box', s * 0.57, 2.007, u * 4.697, 1.074, 0.975, 0.066, 0x22354d)
      axle(p, u * 2.99, s, 1.216, 0.491)
    }
    for (let i = 0; i < 7; i++) {
      p('box', 1.272 * s, 2.054, -3.7 + i * 1.225, 0.034, 0.964, 1.102, 0x233757)
      p('box', 1.291 * s, 2.319, -3.7 + i * 1.225, 0.028, 0.23, 1.066, 0x536889)
    }
    p('glow', s * 0.912, 0.911, 4.68, 0.281, 0.232, 0.103, 0xfffca5)
    p('pool', s * 0.984, 0.025, 6.1, 3, 6, 1, 0xffb55c, 0, 0, -Math.PI / 2)
    sign(
      p,
      '松 北 公 交',
      s * 1.297,
      0.929,
      0,
      2.37,
      0.466,
      '#146761',
      '#fff8cb',
      (s * Math.PI) / 2,
    )
  }
  sign(p, '1 路　火车站', 0, 2.728, 4.709, 1.703, 0.346, '#ffefbe', '#9d2819')
}

export function cruiser(put, sign, patrol, t, lights = true, condition = 100, brake = false) {
  const { x, z, angle } = patrol
  sedan(put, sign, x, z, angle, 0xf2f3f4, false, brake || patrol.path?.length === 0, condition)
  const p = local(put, x, z, angle)
  p('pole', -0.58, 1.46, -1.742, 0.023, 1.091, 0.023, black, 0, 0, -0.23)
  p('box', 0, 0.932, 1.695, 0.77, 0.044, 0.723, 0x224888)
  p('star', 0, 0.961, 1.725, 0.336, 0.336, 0.032, gold, 0, 0, -Math.PI / 2)
  sign(p, '松 北 公 安', 0, 0.971, -1.915, 0.864, 0.243, '#154678', '#ffffff', Math.PI)
  p('box', 0, 1.59, -0.24, 1.34, 0.12, 0.32, black)
  for (const s of [-1, 1]) {
    p('box', s * 0.915, 0.57, 0, 0.022, 0.25, 2.02, 0x185392)
    sign(p, '公 安', s * 0.94, 0.661, 0.23, 0.72, 0.32, '#eff2f3', '#15437a', (s * Math.PI) / 2)
    sign(
      p,
      '松 A·0196',
      0,
      0.479,
      2.312 * s,
      0.56,
      0.168,
      '#eeeeea',
      '#262439',
      s > 0 ? 0 : Math.PI,
    )
    p('box', s * 0.919, 0.457, 0, 0.021, 0.039, 2.16, 0xeec853)
    p('box', s * 0.55, 0.73, -2.284, 0.47, 0.092, 0.036, 0xd42627)
    const pulse = lights && Math.sin(t * 7) * s > 0,
      c = s > 0 ? 0xff2820 : 0x2977ff
    p('glow', s * 0.37, 1.73, -0.24, 0.61, 0.18, 0.29, pulse ? c : s > 0 ? 0x8c232b : 0x254d8d)
    if (pulse) {
      for (const yaw of [0, Math.PI]) p('halo', s * 0.37, 1.78, -0.24, 3.5, 3.5, 1, c, yaw)
      p('pool', s * 1.7, 0.047, 0, 5, 7, 1, c, 0, 0, -Math.PI / 2)
    }
  }
}
