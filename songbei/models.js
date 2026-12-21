import { getMotion } from './motion.js'
import { local } from './geometry.js'
const black = 0x18191d,
  rubber = 0x131318,
  leather = 0x412e28,
  gold = 0xd8ae5c,
  chrome = 0xb1b6b7
const uniforms = [
  [0x455a4a, 0x303f43, 0x2e3935, 0x6e2c29],
  [0x9c6036, 0x3b3434, 0x593c27, 0xa33724],
  [0x405875, 0x313b54, 0x22304a, 0xb77826],
  [0x943c31, 0x372d37, 0x774b3d, 0xcf9c4d],
  [0x2a5858, 0x292633, 0x473425, 0xab6845],
  [0x5e4250, 0x282132, 0x764534, 0xdbad72],
  [0x343642, 0x26212b, 0x221d2d, 0x792c29],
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
  outfit,
  bag = false,
  actor = null,
) {
  const draw = local(put, x, z, yaw)
  const height = variant ? 0.93 + (variant % 6) * 0.023 : 1
  const girth = variant ? 0.92 + (variant % 5) * 0.042 : 1
  const arms = actor?.arms,
    down = !!arms?.down,
    aiming = arms?.drawn && !down
  const player = actor && actor.block ? getMotion(actor) : null
  const elevation = player?.height ?? 0
  const tucked = Math.min(1, elevation * 1.28)
  const land = player?.landing ?? 0
  const run = down || aiming ? 0 : (player?.run ?? (actor?.arms ? motion : 0))
  const p = (type, u, y, v, w, h, d, ...rest) =>
    draw(
      type,
      u * girth,
      y * height + (type === 'shade' ? 0 : elevation),
      v * girth,
      w * girth,
      h * height,
      d * girth,
      ...rest,
    )
  const [base, pants, hat, scarf] = uniforms[role]
  const wind = outfit === 'wind'
  const coat = wind
    ? 0x207c7d
    : outfit === 'jacket'
      ? 0x623c2c
      : variant && variant % 3 !== 0
        ? [0x394e59, 0x835137, 0x623431, 0x6a6553, 0x3b5140, 0x453d57, 0x2f5260][variant % 7]
        : base
  const skin = [0xe1aa82, 0xe3b18e, 0xce976f, 0xd69b7a][variant % 4]
  if (down) motion = 0
  if (hurt) motion *= 0.62 + 0.32 * Math.sin(step)
  const stride = Math.sin(step) * (0.303 + 0.135 * run) * motion + 0.055 * (1 - motion),
    bob = down
      ? -0.61
      : -Math.abs(stride) * 0.186 + 0.006 * Math.sin(time * 2.7) - land * 0.17 - 0.066 * tucked,
    sway = Math.sin(step) * 0.023 * motion,
    lean = down ? 0.24 : 0.137 * run + 0.074 * tucked + 0.24 * land + (aiming ? 0.095 : 0)
  const torso = (type, u, y, v, w, h, d, c, a = 0, r = 0, pitch = 0) =>
    p(type, u + sway, y + bob - lean * v, v + (y - 0.95) * lean, w, h, d, c, a, r, pitch + lean)
  const pad = (...args) => torso('box', ...args)
  const oval = (...args) => torso(detail ? 'ball' : 'rock', ...args)
  const limb = (side, y1, z1, y2, z2, w, d, c, lean = 0) => {
    p(
      'limb',
      side,
      (y1 + y2) * 0.5,
      (z1 + z2) * 0.5,
      w,
      Math.hypot(y2 - y1, z2 - z1) + 0.064,
      d,
      c,
      0,
      lean,
      Math.atan2(z2 - z1, y2 - y1),
    )
  }
  p('shade', 0, 0.025, 0, 1.27 - 0.34 * tucked, 1.04 - 0.27 * tucked, 1, 0x0a101a, 0, 0, -Math.PI / 2)
  const reload = Math.sin(Math.PI * (arms?.reload || 0))
  const kick = arms?.kick || 0
  const weaponZ = 0.507 - 0.096 * kick - 0.21 * reload
  const weaponY = 1.38 - 0.24 * reload + 0.054 * kick
  for (const s of [-1, 1]) {
    // Feet trace opposite arcs. The knees are solved from ankle and hip
    // positions, so a bent landing never drives either shoe into the pavement.
    const swing = s * stride
    const flight = Math.max(0, s * Math.cos(step)) * motion
    const lift = down
      ? 0
      : flight * (0.153 + run * (0.223 - swing * 0.26)) * (1 - tucked) + tucked * (s > 0 ? 0.28 : 0.142)
    const footZ = down ? 0.59 + s * 0.085 : swing * (1 - tucked) + tucked * s * 0.232 + 0.015
    const hip = 0.893 + bob,
      drop = hip - lift - 0.107,
      span = Math.hypot(drop, footZ)
    const bend = Math.sqrt(Math.max(0.001, 0.398 ** 2 - (span * 0.5) ** 2)) / span
    const knee = hip - drop * 0.5 + footZ * bend
    const kneeZ = footZ * 0.5 + drop * bend
    const toe = lift * (0.6 + 0.51 * run)
    p('shoe', s * 0.111, lift, footZ, 1, 1, 1, black, s * 0.098, 0, toe)
    if (detail) {
      p(
        'round',
        s * 0.105,
        0.028 + lift - toe * 0.053,
        footZ + 0.053,
        0.138,
        0.052,
        0.318,
        rubber,
        s * 0.098,
        0,
        toe,
      )
      if (!elevation)
        p('shade', s * 0.104, 0.024, footZ, 0.52 - lift, 0.61 - lift, 1, 0x080a0e, 0, 0, -Math.PI / 2)
    }
    limb(s * 0.104, 0.111 + lift, footZ, knee, kneeZ, 0.169, 0.18, pants)
    limb(s * 0.103 + sway * 0.41, knee, kneeZ, hip, 0, 0.202, 0.23, pants, -sway * 1.7)
    const pump = swing * (1 - tucked) + tucked * s * 0.25
    const elbow = 1.123 + bob + Math.abs(pump) * 0.169 + run * 0.04,
      ez = -pump * 0.59 - 0.038 + 0.018 * Math.sin(time * 2 + s) + lean * 0.45,
      wrist = down ? 0.53 : 0.868 + bob + Math.abs(pump) * 0.43 + run * 0.214 + tucked * 0.19,
      wz = down ? 0.31 : -pump * 0.94 + 0.129 + 0.017 * Math.cos(time * 1.7 + s) + run * 0.075 + lean * 0.49
    oval(s * 0.219, 1.356, -0.017, 0.17, 0.169, 0.203, coat)
    if (aiming) {
      const left = s < 0
      const wx = left ? 0.033 : 0.102
      const wy = weaponY - (left ? 0.103 : 0.086)
      const reach = weaponZ + (left ? (arms.long ? 0.202 : 0.049) : 0)
      const ex = s * (left ? 0.179 : 0.255)
      const ey = 1.126 + bob - 0.055 * reload,
        ez = 0.234 - 0.086 * reload + 0.053 * (left ? 1 : 0)
      // Rotate a segment between arbitrary 3D points in the YXZ instance basis.
      const arm = (x, y, z, x1, y1, z1, w, d) => {
        const dx = x1 - x,
          dy = y1 - y,
          dz = z1 - z
        p(
          'limb',
          (x + x1) / 2,
          (y + y1) / 2,
          (z + z1) / 2,
          w,
          Math.hypot(dx, dy, dz) + 0.067,
          d,
          coat,
          Math.atan2(dx, dz),
          0,
          Math.atan2(Math.hypot(dx, dz), dy),
        )
      }
      arm(ex, ey, ez, s * 0.222 + sway, 1.36 + bob, 0.034, 0.167, 0.172)
      arm(ex, ey, ez, wx, wy, reach, 0.139, 0.153)
      p('ball', wx, wy, reach, 0.105, 0.152, 0.13, leather)
      p('ball', wx - s * 0.025, wy + 0.033, reach + 0.022, 0.094, 0.039, 0.095, leather)
      continue
    }
    limb(s * 0.244 + sway, elbow, ez, 1.383 + bob, -0.012 + 0.43 * lean, 0.166, 0.207, coat, s * 0.17)
    limb(s * 0.264 + sway, wrist, wz, elbow, ez, 0.148, 0.173, coat, -s * 0.02)
    p('ball', s * 0.262 + sway, wrist - 0.071, wz + 0.017, 0.102, 0.174, 0.114, leather)
    if (detail) {
      p(
        'pole',
        s * 0.265 + sway,
        wrist,
        wz,
        0.148,
        0.071,
        0.156,
        pants,
        0,
        0,
        Math.atan2(ez - wz, elbow - wrist),
      )
      p('ball', s * 0.233 + sway, wrist - 0.051, wz + 0.073, 0.042, 0.092, 0.037, leather)
      if (wind)
        limb(
          s * 0.326 + sway,
          elbow,
          ez,
          1.365 + bob,
          -0.012 + 0.43 * lean,
          0.015,
          0.043,
          0xe5dcca,
          s * 0.17,
        )
      if (!role) {
        pad(s * 0.174, 1.436, -0.022, 0.129, 0.018, 0.077, 0x223528, 0, -0.2 * s)
        pad(s * 0.17, 1.445, -0.022, 0.057, 0.014, 0.056, gold, 0, -0.2 * s)
        oval(s * 0.32, 1.296, ez * 0.27, 0.032, 0.115, 0.105, 0x233040)
        oval(s * 0.336, 1.303, ez * 0.27, 0.012, 0.049, 0.046, gold)
      }
      if (s === 1 && variant % 3 === 2) {
        p('box', 0.268 + sway, wrist - 0.251, wz, 0.229, 0.208, 0.251, 0x96774f)
        p('box', 0.268 + sway, wrist - 0.249, wz, 0.026, 0.214, 0.258, 0xebd3a5)
      }
    }
  }
  torso('coat', 0, 0, 0, 1, 1, 1, coat)
  torso('pole', 0, 1.478, 0.01, 0.139, 0.16, 0.142, skin)
  oval(0, 1.461, 0, 0.327, 0.139, 0.312, scarf)
  oval(0, 1.508, 0, 0.307, 0.102, 0.302, role === 0 ? coat : scarf)
  if (detail) {
    for (const s of [-1, 1]) {
      pad(0.092 * s, 1.378, 0.147, 0.102, 0.207, 0.054, role === 1 ? leather : pants, 0, -s * 0.51)
      pad(0.125 * s, 1.189, 0.148, 0.132, 0.136, 0.035, coat)
      pad(0.125 * s, 1.235, 0.17, 0.139, 0.041, 0.022, wind ? 0xeae2d4 : coat)
      if (role === 0) oval(0.125 * s, 1.23, 0.183, 0.017, 0.016, 0.009, gold)
      pad(0.117 * s, 0.868, 0.156, 0.123, 0.02, 0.02, pants, 0, s * 0.479)
    }
    pad(0, 1.122, 0.167, 0.013, 0.491, 0.014, pants)
    pad(0, 0.947, 0, 0.415, 0.067, 0.327, role === 0 ? leather : pants)
    pad(0, 0.95, 0.175, 0.068, 0.055, 0.011, role === 0 ? gold : chrome)
    pad(0, 1.296, -0.174, 0.358, 0.071, 0.021, wind ? 0xeee2cb : coat)
    if (player && role && !bag && !arms?.vest) {
      // A wool scarf follows the shoulders with a travelling fold as the runner picks up speed.
      let y = 1.46,
        z = -0.132,
        x = -0.101
      const breeze = run * motion + 0.32 * tucked
      for (let i = 0; i < 5; i++) {
        const pitch =
          (i === 0 ? 0.89 : 0.068) +
          breeze * (0.69 + 0.39 * Math.sin(step * 1.67 - i * 0.77)) +
          0.057 * Math.sin(time * 3 - i)
        const rise = 0.079 * Math.cos(pitch),
          drag = 0.079 * Math.sin(pitch)
        const swing = 0.013 * breeze * Math.cos(step - i * 0.62)
        pad(
          x + swing * 0.5,
          y - rise * 0.5,
          z - drag * 0.5,
          0.105,
          0.091,
          0.028,
          scarf,
          0,
          swing * 10,
          pitch,
        )
        if (i > 2)
          pad(
            x + swing * 0.5,
            y - rise * 0.5,
            z - drag * 0.5 - 0.006,
            0.106,
            0.012,
            0.032,
            0xd7aa69,
            0,
            swing * 10,
            pitch,
          )
        y -= rise
        z -= drag
        x += swing
      }
      for (let i = -2; i <= 2; i++)
        pad(x + 0.022 * i, y - 0.022, z, 0.012, 0.057, 0.011, scarf, 0, 0.071 * i)
      for (const side of [-1, 1]) {
        pad(0.142 * side, 0.946, -0.168, 0.035, 0.097, 0.021, leather)
        pad(0.142 * side, 0.978, -0.18, 0.015, 0.015, 0.009, gold)
        oval(0.237 * side, 1.36, -0.067, 0.118, 0.071, 0.151, wind ? 0xf8e6c0 : leather)
      }
    }
    if (!role) {
      pad(-0.043, 1.19, -0.177, 0.042, 0.625, 0.019, leather, 0, 0.639)
      pad(0.172, 0.965, -0.14, 0.122, 0.237, 0.083, black)
      pad(0.197, 1.158, -0.142, 0.011, 0.19, 0.015, black)
      pad(0.119, 1.314, 0.16, 0.103, 0.032, 0.013, 0xb0b2ad)
      for (let i = 0; i < 4; i++) oval(0.016, 1.028 + i * 0.081, 0.172, 0.017, 0.018, 0.012, gold)
    } else if (role === 1 && !wind) {
      pad(-0.084, 1.309, 0.18, 0.108, 0.352, 0.046, scarf, 0, -0.239)
      pad(-0.114, 1.176, 0.206, 0.106, 0.013, 0.01, 0xbf9151, 0, -0.239)
    } else if (role === 2) {
      pad(-0.139, 0.901, -0.18, 0.176, 0.194, 0.094, leather)
      pad(-0.132, 1.032, -0.207, 0.03, 0.203, 0.033, chrome, 0, -0.2)
      for (const s of [-1, 1])
        pad(-0.107 + s * 0.026, 1.15, -0.207, 0.021, 0.069, 0.041, chrome, 0, -0.2 - s * 0.437)
    }
    if (variant % 3 === 1 || bag) {
      torso('round', 0, 1.117, -0.219, 0.38, 0.396, 0.216, bag ? 0x633f27 : 0x464132)
      pad(0, 1.234, -0.323, 0.363, 0.129, 0.033, bag ? 0x8a5d3a : 0x5b5742)
      for (const s of [-1, 1]) {
        pad(s * 0.112, 1.124, -0.345, 0.037, 0.194, 0.018, 0x37251b)
        pad(s * 0.112, 1.102, -0.357, 0.044, 0.041, 0.011, gold)
        pad(s * 0.155, 1.274, 0.169, 0.047, 0.328, 0.025, leather, 0, s * 0.095)
      }
    }
  }
  if (arms?.vest) {
    for (const side of [-1, 1]) {
      torso('round', 0, 1.201, side * 0.173, 0.457, 0.396, 0.099, 0x26312b)
      for (const x of [-0.139, 0.139])
        pad(x, 1.375, side * 0.136, 0.081, 0.189, 0.071, 0x37423c, 0, 0, -side * 0.31)
      for (let j = 0; j < 3; j++) pad(0, 1.112 + j * 0.059, side * 0.224, 0.39, 0.027, 0.018, 0x47514a)
      pad(0, 1.323, side * 0.223, 0.231, 0.058, 0.011, 0x19221e)
      for (const x of [-0.096, 0.096]) pad(x, 1.323, side * 0.231, 0.016, 0.046, 0.008, 0x938976)
    }
  }
  if (aiming) {
    const long = arms.long
    const metal = 0x292d31,
      walnut = 0x6e3820
    const slope = kick * 0.24 - reload * 0.7
    const gun = (type, x, y, z, w, h, d, c, a = 0) => {
      const cs = Math.cos(slope),
        sn = Math.sin(slope)
      p(type, 0.08 + x, weaponY + y * cs + z * sn, weaponZ + z * cs - y * sn, w, h, d, c, 0, 0, a - slope)
    }
    if (long) {
      gun('round', 0, -0.055, -0.234, 0.08, 0.113, 0.389, walnut, -0.12)
      gun('box', 0, -0.078, -0.423, 0.087, 0.134, 0.022, rubber)
      gun('round', 0, -0.024, 0.03, 0.079, 0.089, 0.208, metal)
      gun('round', 0, -0.039, 0.224, 0.082, 0.072, 0.244, walnut)
      for (let j = 0; j < 7; j++) gun('box', 0, -0.058, 0.149 + 0.024 * j, 0.08, 0.026, 0.006, leather)
      for (const x of [-0.018, 0.018]) {
        gun('pole', x, 0, 0.34, 0.035, 0.515, 0.035, metal, Math.PI / 2)
        gun('pole', x, 0, 0.601, 0.027, 0.012, 0.027, black, Math.PI / 2)
      }
      gun('box', 0, 0.021, 0.572, 0.014, 0.016, 0.009, chrome)
    } else {
      gun('round', 0, -0.097, -0.006, 0.052, 0.174, 0.068, black, -0.18)
      gun('round', 0, 0, 0.103, 0.058, 0.068, 0.314, metal)
      gun('pole', 0, -0.002, 0.261, 0.035, 0.028, 0.035, black, Math.PI / 2)
      gun('box', 0, 0.042, 0.224, 0.012, 0.017, 0.009, chrome)
      for (let j = 0; j < 5; j++) gun('box', 0, 0.008, -0.03 + 0.009 * j, 0.06, 0.036, 0.003, black)
    }
  }
  const face = local(torso, 0, 0.022, aiming ? 0 : 0.083 * Math.sin(time * 1.08 + variant) * (1 - motion))
  face('head', 0, 0, 0, 1, 1, 1, skin)
  face('ball', 0, 1.665, -0.048, 0.193, 0.236, 0.175, black)
  face('ball', 0, 1.738, -0.011, 0.192, 0.112, 0.223, black)
  if (hurt) face('box', 0, 1.676, 0.101, 0.118, 0.023, 0.006, 0xffebcf)
  if (detail) {
    face('ball', 0, 1.606, 0.1, 0.029, 0.059, 0.039, 0xc98c6d, 0, 0, -0.25)
    face('ball', 0, 1.561, 0.103, 0.058, 0.009, 0.009, 0x874840)
    for (const s of [-1, 1]) {
      face('ball', s * 0.087, 1.598, -0.017, 0.032, 0.073, 0.045, skin)
      face('ball', s * 0.034, 1.624, 0.096, 0.027, 0.01, 0.008, black, s * 0.18)
      face('box', s * 0.034, 1.641, 0.096, 0.041, 0.009, 0.012, black, s * 0.157, s * 0.121)
      if (variant % 4 === 2) {
        face('wheel', s * 0.037, 1.623, 0.105, 0.066, 0.046, 0.047, black)
        face('box', 0, 1.627, 0.104, 0.013, 0.005, 0.007, black)
      }
    }
    if (variant % 5 === 1) face('ball', 0, 1.575, 0.104, 0.071, 0.017, 0.013, leather)
  }
  if (!role) {
    face('crown', 0, 1.689, -0.009, 1, 1, 1, hat)
    face('pole', 0, 1.705, -0.004, 0.212, 0.041, 0.238, black)
    face('ball', 0, 1.684, 0.102, 0.204, 0.021, 0.149, black, 0, 0, 0.148)
    face('ball', 0, 1.743, 0.127, 0.046, 0.048, 0.013, gold)
    face('star', 0, 1.744, 0.134, 0.031, 0.031, 0.004, 0xb62019)
  } else if (role === 1 || (variant > 0 && variant % 3 === 0)) {
    face('round', 0, 1.741, -0.007, 0.235, 0.146, 0.257, hat)
    face('round', 0, 1.746, 0.102, 0.224, 0.102, 0.069, 0x83634b)
    for (const s of [-1, 1]) face('round', s * 0.096, 1.659, -0.026, 0.061, 0.178, 0.168, hat)
  } else if (role === 2) {
    face('ball', 0, 1.738, -0.013, 0.221, 0.144, 0.245, hat)
    face('ball', 0, 1.69, 0.117, 0.19, 0.017, 0.14, hat, 0, 0, 0.082)
  } else if (role === 6) face('round', 0, 1.545, 0.092, 0.155, 0.093, 0.078, 0x302f35)
  else if (variant % 2) {
    face('ball', 0, 1.735, -0.007, 0.22, 0.197, 0.252, hat)
    face('pole', 0, 1.695, -0.004, 0.226, 0.053, 0.255, hat)
  } else face('ball', 0, 1.61, -0.097, 0.209, 0.32, 0.121, black)
}
// Pitch and roll around a point between the axles. Wheels and contact shadows
// remain on the road. Use the same transform for the police light bar and rack.
export function chassis(put, x, z, yaw, pose) {
  const draw = local(put, x, z, yaw)
  if (!pose) return draw
  const { roll, pitch, impact } = pose
  const bump = 0.042 * impact * Math.sin(impact * 11.4)
  return (type, u, y, v, w, h, d, c, a = 0, r = 0, b = 0) => {
    if (['shade', 'pool', 'reflection'].includes(type)) return draw(type, u, y, v, w, h, d, c, a, r, b)
    const dx = y - 0.39
    return draw(
      type,
      u - dx * roll,
      y + roll * u - pitch * v + bump,
      v + pitch * dx,
      w,
      h,
      d,
      c,
      a,
      r + roll * Math.cos(a) + pitch * Math.sin(a),
      b + pitch * Math.cos(a) - roll * Math.sin(a),
    )
  }
}
function axle(base, z, s, x, r, spin = 0, alloy = false, steer = 0) {
  const p = steer
    ? (type, u, y, v, w, h, d, c, a = 0, roll = 0, pitch = 0) => {
        const dx = u - s * x,
          dz = v - z,
          cs = Math.cos(steer),
          sn = Math.sin(steer)
        base(type, s * x + cs * dx + sn * dz, y, z + cs * dz - sn * dx, w, h, d, c, a + steer, roll, pitch)
      }
    : base
  const axis = Math.PI / 2,
    disc = (dx, scale, thickness, color) =>
      p('tyre', s * (x + dx), r, z, r * 2 * scale, thickness, r * 2 * scale, color, 0, axis)
  disc(0.031, 1.13, 0.118, 0x0c1013)
  disc(0.023, 1, 0.19, rubber)
  disc(0.113, 0.704, 0.016, 0x393d41)
  disc(0.124, 0.634, 0.018, chrome)
  disc(0.131, 0.536, 0.02, 0x25282b)
  disc(0.147, 0.216, 0.034, alloy ? 0xcabc91 : chrome)
  for (let k = 0; k < 5; k++) {
    const a = spin + k * Math.PI * 0.4
    p(
      'box',
      s * (x + 0.145),
      r * (1 + 0.374 * Math.cos(a)),
      z + 0.374 * r * Math.sin(a),
      0.016,
      0.411 * r,
      r * (alloy ? 0.14 : 0.26),
      alloy ? 0xe0dbcc : chrome,
      0,
      0,
      a,
    )
  }
}

export function sedan(
  put,
  sign,
  x,
  z,
  yaw,
  color,
  taxi = false,
  braking = false,
  condition = 100,
  spin = 0,
  alloy = false,
  reverse = false,
  pose,
) {
  const p = chassis(put, x, z, yaw, pose)
  const wheels = pose ? local(put, x, z, yaw) : p
  const box = (...args) => p('box', ...args)
  p('shade', 0, 0.022, 0, 3.65, 7, 1, 0x080719, 0, 0, -Math.PI / 2)
  p('shade', 0, 0.023, 0, 2.75, 5.44, 1, 0x07051a, 0, 0, -Math.PI / 2)
  p('shade', 0, 0.024, 0, 2.55, 5.18, 1, 0x060813, 0, 0, -Math.PI / 2)
  p('shell', 0, 0, 0, 1, 1, 1, color)
  p('glass', 0, 1.154, -0.219, 1.72, 0.581, 2.814, 0xffffff)
  p('roof', 0, 0, 0, 1, 1, 1, color)
  box(0, 0.789, -2.201, 1.556, 0.039, 0.05, black)
  box(0, 0.612, -2.223, 1.635, 0.214, 0.053, black)
  box(0, 0.583, -2.255, 0.715, 0.032, 0.017, chrome)
  box(0, 0.703, -2.254, 0.136, 0.07, 0.02, chrome)
  box(0, 0.701, -2.267, 0.096, 0.042, 0.016, black)
  box(0, 0.915, -1.635, 0.425, 0.055, 0.07, black)
  p('glow', 0, 0.92, -1.675, 0.329, 0.033, 0.021, braking ? 0xff4927 : 0x761817)

  p('pole', 0.514, 0.236, -2.137, 0.089, 0.346, 0.089, 0x8b8582, 0, 0, Math.PI / 2)
  p('pole', 0.514, 0.236, -2.313, 0.069, 0.018, 0.069, black, 0, 0, Math.PI / 2)
  box(0, 0.401, -2.302, 0.558, 0.177, 0.044, black)
  for (const s of [-1, 1]) {
    for (const u of [-1, 1]) {
      axle(wheels, 1.401 * u, s, 0.82, 0.332, spin, alloy, u > 0 ? pose?.steer : 0)
      // A and C pillars lean along the rake of the windshield.
      p(
        'box',
        s * 0.791,
        1.17,
        -0.246 + u * 1.104,
        u > 0 ? 0.066 : 0.116,
        0.753,
        u > 0 ? 0.069 : 0.145,
        color,
        0,
        s * 0.236,
        u > 0 ? -0.796 : 0.696,
      )
      box(s * 0.898, 0.646, u * 0.479 - 0.539, 0.01, 0.372, 0.012, black)
      box(s * 0.899, 0.774, u * 0.486 - 0.393, 0.023, 0.046, 0.158, black)
    }
    box(s * 0.885, 0.389, 0, 0.036, 0.063, 2.09, black)
    box(s * 0.891, 0.368, 0, 0.041, 0.023, 2.087, chrome)
    box(s * 0.864, 0.881, -0.198, 0.041, 0.035, 2.779, black)
    p('shade', s * 0.741, 0.033, 1.405, 0.872, 1.337, 1, 0x070a13, 0, 0, -Math.PI / 2)
    p('shade', s * 0.741, 0.033, -1.405, 0.872, 1.337, 1, 0x070a13, 0, 0, -Math.PI / 2)
    box(s * 0.799, 1.16, -0.127, 0.068, 0.55, 0.113, black, 0, s * 0.24)
    box(s * 0.751, 1.368, -0.31, 0.031, 0.038, 1.72, 0x526481)
    box(s * 0.901, 0.521, 0, 0.022, 0.052, 2.091, black)
    box(s * 0.866, 0.876, -0.104, 0.026, 0.018, 2.769, chrome)
    box(s * 0.93, 0.946, 0.781, 0.264, 0.055, 0.076, black)
    p('round', s * 1.03, 0.993, 0.786, 0.224, 0.154, 0.117, black)
    box(s * 1.03, 0.994, 0.725, 0.181, 0.106, 0.024, chrome)
    box(0, 0.392, s * 2.199, 1.797, 0.184, 0.192, black)
    box(0, 0.43, s * 2.298, 1.797, 0.029, 0.019, chrome)
    box(s * 0.583, 0.68, 2.229, 0.533, 0.243, 0.038, black)
    if (condition >= 70 || s === 1) p('glow', s * 0.557, 0.68, 2.258, 0.39, 0.163, 0.027, 0xfffac3)
    p('glow', s * 0.794, 0.68, 2.253, 0.079, 0.162, 0.028, 0xff851c)
    p('glow', s * 0.644, 0.614, -2.258, 0.33, 0.153, 0.028, braking ? 0xff2e1d : 0xb91d17)
    p('glow', s * 0.42, 0.651, -2.259, 0.113, 0.076, 0.028, reverse ? 0xfff5d1 : 0xb19a81)
    p('glow', s * 0.42, 0.567, -2.259, 0.113, 0.06, 0.028, 0xd64113)
    for (let i = 0; i < 3; i++) box(s * 0.655, 0.575 + i * 0.044, -2.274, 0.317, 0.008, 0.007, 0x8b2323)
    p('halo', s * 0.611, 0.618, -2.288, 0.979, 0.829, 1, 0xdc2519, Math.PI)
    p(
      'reflection',
      s * 0.645,
      0.037,
      -3.884,
      0.71,
      3.214,
      1,
      braking ? 0xff2916 : 0x9e180e,
      0,
      0,
      -Math.PI / 2,
    )
    if (condition >= 70 || s === 1)
      p('reflection', s * 0.66, 0.038, 4.615, 1.12, 5.073, 1, 0xffd68f, 0, 0, -Math.PI / 2)
    box(s * 0.738, 0.436, -2.298, 0.235, 0.037, 0.016, 0x8e251b)
    if (!taxi && color !== 0xf2f3f4)
      sign(p, '松 A·7093', 0, 0.412, s * 2.331, 0.465, 0.149, '#174482', '#fffff1', s > 0 ? 0 : Math.PI)
    if (braking) {
      p('halo', s * 0.599, 0.676, -2.309, 1.335, 1.087, 1, 0xff2516, Math.PI)
      p('pool', s * 0.573, 0.036, -2.461, 1.84, 2.594, 1, 0xf6260e, 0, 0, -Math.PI / 2)
    }

    if (condition >= 70 || s === 1) p('halo', s * 0.57, 0.67, 2.303, 1.36, 1.16, 1, 0xffaf45)
    p('pool', s * 0.68, 0.018, 4.43, 2.459, 6.62, 1, 0xffae48, -s * 0.065, 0, -Math.PI / 2)
    p('pool', s * 0.66, 0.017, -2.65, 1.4, 2.7, 1, 0xbd2221, 0, 0, -Math.PI / 2)
    if (taxi) {
      box(s * 0.917, 0.628, -0.1, 0.018, 0.107, 2.135, black)
      for (let i = 0; i < 16; i++)
        box(s * 0.929, 0.628 + ((i % 2) - 0.5) * 0.055, i * 0.133 - 1.101, 0.012, 0.052, 0.11, 0xffffff) // checker trim
      sign(p, '出租', s * 0.926, 0.756, 0.359, 0.432, 0.169, '#186052', '#fff3be', (s * Math.PI) / 2)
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
      sign(p, '松 A·1966', 0, 0.414, s * 2.331, 0.492, 0.156, '#19457c', '#fcf9df', s === 1 ? 0 : Math.PI)
    }
  }
  box(0, 0.68, 2.245, 0.647, 0.218, 0.031, black)
  for (let i = 0; i < 3; i++) box(0, 0.609 + 0.07 * i, 2.265, 0.574, 0.016, 0.017, chrome)
  for (const s of [-1, 1]) {
    box(s * 0.341, 0.895, 1.146, 0.547, 0.027, 0.042, black, -0.157)
    box(s * 0.472, 0.868, 1.575, 0.026, 0.019, 0.163, black)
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
    sign(p, '松 北 公 交', s * 1.297, 0.929, 0, 2.37, 0.466, '#146761', '#fff8cb', (s * Math.PI) / 2)
  }
  sign(p, '1 路　火车站', 0, 2.728, 4.709, 1.703, 0.346, '#ffefbe', '#9d2819')
}

export function cruiser(
  put,
  sign,
  patrol,
  t,
  lights = true,
  condition = 100,
  brake = false,
  spin = 0,
  alloy = false,
  reverse = false,
  pose,
) {
  const { x, z, angle } = patrol
  sedan(
    put,
    sign,
    x,
    z,
    angle,
    0xf2f3f4,
    false,
    brake || patrol.path?.length === 0,
    condition,
    spin,
    alloy,
    reverse,
    pose,
  )
  const p = chassis(put, x, z, angle, pose)
  p('pole', -0.58, 1.46, -1.742, 0.023, 1.091, 0.023, black, 0, 0, -0.23)
  p('box', 0, 0.932, 1.695, 0.77, 0.044, 0.723, 0x224888)
  p('star', 0, 0.961, 1.725, 0.336, 0.336, 0.032, gold, 0, 0, -Math.PI / 2)
  p('box', 0, 0.879, -1.965, 0.824, 0.053, 0.311, 0x154678)
  p('box', 0, 1.59, -0.24, 1.34, 0.12, 0.32, black)
  for (const s of [-1, 1]) {
    p('box', s * 0.915, 0.57, 0, 0.022, 0.25, 2.02, 0x185392)
    sign(p, '公 安', s * 0.94, 0.661, 0.23, 0.72, 0.32, '#eff2f3', '#15437a', (s * Math.PI) / 2)
    sign(p, '松 A·0196', 0, 0.414, 2.331 * s, 0.56, 0.168, '#eeeeea', '#262439', s > 0 ? 0 : Math.PI)
    p('box', s * 0.919, 0.457, 0, 0.021, 0.039, 2.16, 0xeec853)

    const pulse = lights && Math.sin(t * 7) * s > 0,
      c = s > 0 ? 0xff2820 : 0x2977ff
    p('glow', s * 0.37, 1.73, -0.24, 0.61, 0.18, 0.29, pulse ? c : s > 0 ? 0x8c232b : 0x254d8d)
    if (pulse) {
      for (const yaw of [0, Math.PI]) p('halo', s * 0.37, 1.78, -0.24, 3.5, 3.5, 1, c, yaw)
      p('pool', s * 1.7, 0.047, 0, 5, 7, 1, c, 0, 0, -Math.PI / 2)
    }
  }
}
