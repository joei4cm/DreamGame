import { frame, link, armPose, footPose, joint, gestureProps } from './humanPose.js'
import { glove, portrait, winterCoat } from './humanDetails.js'
const women = new Set([2, 5, 6, 9, 10, 14, 17, 18, 20, 22, 26, 29, 30, 34])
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
  const { sin, cos, abs, max, min, PI } = Math
  const female = women.has(variant)
  const hero = variant === 0 && role < 3
  const stature = variant ? (female ? 0.916 : 0.964) + (variant % 6) * 0.013 : 1
  const girth = variant
    ? (female ? 0.855 : 0.943) + (variant % 5) * 0.033
    : role === 1
      ? 1.036
      : role === 2
        ? 0.962
        : 1
  const arms = actor?.arms,
    down = !!arms?.down
  const player = actor?.block ? getMotion(actor) : null
  const lift = player?.height || 0
  const vault = player?.vault ? { ...player.vault, lift } : null
  const roll = vault ? Math.max(0, sin(PI * vault.phase)) : 0
  const aiming = arms?.drawn && !down && !vault
  const gesture = motion?.gesture ?? (player && actor.z >= 128 ? 'skate' : '')
  const skate = gesture === 'skate'
  const walk = min(
    1,
    max(0, down ? 0 : (motion?.run ?? motion ?? 0) * (hurt ? 0.67 + 0.28 * sin(step) : 1)),
  )
  const run = down || aiming ? 0 : (player?.run ?? (actor?.arms || role === 6 ? walk : 0))
  const slide =
    player && aiming && walk
      ? Math.atan2(player.vx * cos(yaw) - player.vz * sin(yaw), player.vz * cos(yaw) + player.vx * sin(yaw))
      : 0
  const tuck = min(1, lift * 1.29) * (vault ? 0.65 : 1)
  const land = player?.landing ?? 0
  const draw = local(put, x, z, yaw)
  const p = (type, u, y, v, w, h, d, ...args) =>
    draw(
      type,
      u * girth,
      y * stature + (type === 'shade' ? 0 : lift),
      v * girth,
      w * girth,
      h * stature,
      d * girth,
      ...args,
    )
  const [base, pants, hat, scarf] = uniforms[role] || uniforms[3]
  const wind = outfit === 'wind'
  const coat = wind
    ? 0x207c7d
    : outfit === 'jacket'
      ? 0x623c2c
      : variant
        ? [
            0x394e59, 0x74313e, 0x835137, 0x4c3644, 0x35504e, 0x41596b, 0x673330, 0x304657, 0x51433b,
            0x986340, 0x75444c,
          ][variant % 11]
        : base
  const skin = [0xe6ac82, 0xe3b18e, 0xe4b28e, 0xd59b73][(variant + role) % 4]
  const stride = sin(step) * walk
  const swing = sin(step - 0.34) * walk
  const breath = 0.005 * sin(time * 2.34 + variant)
  const sway = 0.031 * sin(step - 0.2) * walk - 0.085 * roll * (vault?.side || 0)
  const bob = down
    ? -0.657
    : breath - 0.051 * walk - 0.042 * stride ** 2 + 0.051 * run - 0.166 * land - 0.072 * tuck - 0.11 * roll
  const lean = down
    ? 0.28
    : 0.023 +
      0.245 * run +
      0.092 * tuck +
      0.281 * land +
      (aiming ? 0.138 : 0) +
      roll * 0.398 +
      (hurt ? 0.092 : 0) +
      (gesture === 'read' ? 0.092 : skate ? 0.283 : gesture === 'fear' ? 0.175 : 0)
  const twist = aiming ? -0.104 : stride * (0.174 + 0.146 * run)
  const tilt = -sway * 0.54 - (vault?.side || 0) * roll * 0.821
  const torso = frame(p, [0, 0.946, 0], [sway, 0.946 + bob, 0], twist, tilt, lean)
  const pivot = torso.at(0, 1.485, 0.016)
  const nod = aiming
    ? -(arms.pitch || 0) * 0.679
    : gesture === 'read'
      ? 0.368
      : gesture === 'talk'
        ? 0.071 * sin(time * 4)
        : 0.027 * cos(time * 2 + variant)
  const glance = aiming ? 0 : 0.16 * sin(time * 1.19 + variant) * (1 - walk) + twist * 0.28
  const face = frame(p, [0, 1.485, 0.016], pivot, glance, tilt * 0.61, lean * 0.24 + nod)
  const kick = arms?.kick || 0,
    reload = sin(PI * (arms?.reload || 0))
  const weaponZ = 0.507 - 0.096 * kick - 0.21 * reload
  const weaponY = 1.38 - 0.24 * reload + 0.054 * kick
  const gunPivot = [0, 1.38, 0.2]
  const weapon = aiming ? frame(p, gunPivot, gunPivot, 0, 0, -(arms.pitch || 0)) : null
  const aim = aiming ? { at: weapon.at, y: weaponY, z: weaponZ, long: arms.long } : null
  p('shade', 0, 0.025, 0, 1.24 - 0.33 * tuck, 1.04 - 0.27 * tuck, 1, 0x0a101a, 0, 0, -PI / 2)
  for (const s of [-1, 1]) {
    const foot = footPose(s, step, walk, run, tuck, down, vault, roll, skate, slide)
    const [fx, fy, fz] = foot.heel
    const hip = [s * 0.083 + 0.46 * sway, 0.878 + bob, 0.018 * s * swing]
    const knee = joint(hip, foot.ankle, [0.12 * s - 0.69 * roll * (vault?.side || 0), 0, 1], 0.409)
    link(p, detail ? 'trouser' : 'limb', knee, foot.ankle, 0.153, 0.167, pants, 0.111)
    link(p, detail ? 'trouser' : 'limb', hip, knee, 0.177, 0.196, pants, 0.078)
    const shoe = frame(p, [0, 0, 0], foot.heel, s * (skate ? 0.241 : 0.086), 0, foot.toe)
    shoe(detail ? 'boot' : 'shoe', 0, 0, 0, 1, 1, 1, role === 1 ? 0x392821 : black)
    if (detail) {
      if (fy < 0.14 && !lift) p('shade', fx, 0.024, fz, 0.42, 0.563, 1, 0x080a0e, 0, 0, -PI / 2)
      if (skate) shoe('round', 0, 0.003, 0.061, 0.014, 0.052, 0.363, chrome)
      if (hero) {
        for (let k = 0; k < 3; k++)
          shoe(
            'round',
            0,
            0.106 + k * 0.01,
            0.139 - k * 0.021,
            0.086,
            0.009,
            0.011,
            0x564942,
            0,
            0.081 * sin(k),
          )
        shoe('round', 0, 0.043, -0.078, 0.086, 0.025, 0.013, 0x453831)
      }
    }
    const shoulder = torso.at(s * 0.216, 1.347, -0.006)
    const { wrist, elbow } = armPose(s, gesture, time, step, walk, run, tuck, down, vault, aim, shoulder)
    const thickness = wind ? 0.133 : 0.156
    const type = detail ? 'sleeve' : 'limb'
    link(p, type, shoulder, elbow, thickness + 0.024, 0.19, coat, 0.153)
    link(p, type, elbow, wrist, thickness, 0.164, coat, 0.103)
    const cuff = wrist.map((v, i) => v + 0.049 * (elbow[i] - v))
    const end = wrist.map((v, i) => v + 0.232 * (elbow[i] - v))
    if (detail) {
      link(p, 'pole', end, cuff, 0.117, 0.127, wind ? 0xefe2c8 : pants, 0.006)
      if (!role || wind) {
        const badge = shoulder.map((v, i) => v + 0.33 * (elbow[i] - v))
        p('ball', badge[0] + s * 0.078, badge[1], badge[2], 0.036, 0.101, 0.087, wind ? 0xe4feb7 : 0x28334b)
        if (!role) p('ball', badge[0] + s * 0.093, badge[1], badge[2], 0.016, 0.042, 0.046, gold)
      }
    }
    glove(
      p,
      s,
      wrist,
      elbow,
      gesture === 'wave' || gesture === 'fear',
      aiming,
      detail,
      variant ? skin : leather,
    )
  }
  winterCoat(torso, detail, role, coat, scarf, wind, arms?.vest, bag, run, tuck, step, time, variant)
  portrait(
    face,
    role,
    variant,
    female,
    skin,
    hat,
    time,
    gesture === 'talk' || gesture === 'fear',
    hurt,
    detail,
    hero,
  )
  if (gesture) gestureProps(p, gesture, time)
  if (aiming) {
    const long = arms.long
    const metal = 0x292d31,
      walnut = 0x6e3820
    const slope = kick * 0.24 - reload * 0.7
    const gun = (type, x, y, z, w, h, d, c, a = 0) => {
      const cs = Math.cos(slope),
        sn = Math.sin(slope)
      weapon(
        type,
        0.08 + x,
        weaponY + y * cs + z * sn,
        weaponZ + z * cs - y * sn,
        w,
        h,
        d,
        c,
        0,
        0,
        a - slope,
      )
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
  plate = '松 A·7093',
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
      sign(p, plate, 0, 0.412, s * 2.331, 0.465, 0.149, '#174482', '#fffff1', s > 0 ? 0 : Math.PI)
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

// Traffic and player vehicles use the same paint, registration, damage,
// steering and axle transforms. All bodies fit the same bumper envelope.
export function roadCar(
  put,
  sign,
  car,
  brake = false,
  condition = car.condition ?? 100,
  spin = 0,
  alloy = false,
  reverse = false,
  pose,
  t = 0,
) {
  const { style, x, z, angle, color, plate } = car
  if (style === 'police')
    return cruiser(put, sign, car, t, false, condition, brake, spin, alloy, reverse, pose)
  const p = chassis(put, x, z, angle, pose)
  const box = (...args) => p('box', ...args)
  const van = style === 'van'
  if (!van && style !== 'pickup') {
    const sport = style === 'coupe'
    sedan(
      put,
      sign,
      x,
      z,
      angle,
      color,
      style === 'taxi',
      brake,
      condition,
      spin,
      alloy || sport,
      reverse,
      pose,
      plate,
    )
    if (sport) {
      // Uprights, lip, flared sills and a twin-striped bonnet.
      for (const s of [-1, 1]) {
        box(0.596 * s, 1.01, -1.915, 0.052, 0.25, 0.143, black)
        box(0.885 * s, 0.321, 0, 0.092, 0.093, 2.16, color)
        box(0.102 * s, 0.911, 1.586, 0.123, 0.019, 1.057, 0x211f25, 0, 0, 0.021)
        box(0.817 * s, 1.142, -0.605, 0.049, 0.442, 0.762, black, 0, 0.23 * s)
        box(0.508 * s, 0.252, 2.158, 0.628, 0.094, 0.192, color)
      }
      p('round', 0, 1.133, -1.92, 1.832, 0.081, 0.294, black)
      p('glow', 0, 1.135, -2.063, 0.824, 0.041, 0.015, brake ? 0xff5532 : 0x952627)
    }
    if (style === 'wagon') {
      for (const s of [-1, 1]) {
        box(s * 0.58, 1.56, 0, 0.07, 0.1, 2.25, black)
        box(0, 1.61, 0.82 * s, 1.39, 0.066, 0.096, black)
        box(0, 1.89, s * 0.42, 1.11, 0.6, 0.057, 0x42272a)
      }
      p('round', 0, 1.87, 0, 1.09, 0.57, 1.36, 0x9f6238)
    }
    return
  }
  const rolling = pose ? local(put, x, z, angle) : p
  const trim = van ? 0x227980 : 0xeee0bd
  const half = van ? 1.285 : 1.48
  p('shade', 0, 0.022, 0, 3.5, 6.82, 1, 0x060719, 0, 0, -Math.PI / 2)
  p('shade', 0, 0.023, 0, 2.7, 5.35, 1, 0x050611, 0, 0, -Math.PI / 2)
  p('shell', 0, 0.065, 0, 1.012, 1, 1, color)
  if (van) {
    // Cab-over minibus, shallow hood, gutters, sliding doors, two-tone belt.
    p('round', 0, 0.952, -0.06, 1.81, 0.476, 4.198, color)
    p('round', 0, 1.493, -0.123, 1.754, 0.903, 3.999, 0x1e3348)
    p('round', 0, 1.97, -0.126, 1.805, 0.164, 4.07, color)
    box(0, 1.102, -0.049, 1.81, 0.099, 4.097, trim)
    box(0, 1.494, 1.929, 1.57, 0.72, 0.043, 0x293e53, 0, 0, -0.184)
    box(0, 1.687, 1.91, 1.558, 0.134, 0.043, 0x546c82, 0, 0, -0.184)
    box(0, 1.499, -2.127, 1.594, 0.686, 0.038, 0x263b51)
    for (const s of [-1, 1]) {
      box(s * 0.806, 1.511, 1.911, 0.097, 0.823, 0.14, color, 0, 0, -0.184)
      box(s * 0.811, 1.515, -2.078, 0.135, 0.812, 0.152, color)
      box(s * 0.367, 1.242, 2.007, 0.65, 0.023, 0.032, black, 0, 0.093)
    }
    box(0, 1.883, 1.871, 1.693, 0.054, 0.085, color)
    for (let i = 0; i < 4; i++) box(0, 2.058, -1.47 + 0.887 * i, 1.36, 0.026, 0.058, 0xa6b1ab)
    for (let i = 0; i < 5; i++) box(0, 1.26 + i * 0.091, -2.152, 1.43, 0.008, 0.014, 0x99856d)
    box(0.18, 1.367, -2.174, 0.76, 0.028, 0.021, black, 0, 0.26)
    box(0, 0.972, -2.179, 0.374, 0.062, 0.047, chrome)
  } else {
    // Single cab and an open timber bed with bundled, individually capped logs.
    p('round', 0, 1.057, 0.56, 1.769, 0.456, 1.689, color)
    p('round', 0, 1.381, 0.532, 1.674, 0.608, 1.56, 0x1e394d)
    p('round', 0, 1.719, 0.519, 1.75, 0.149, 1.674, color)
    box(0, 1.384, 1.309, 1.529, 0.591, 0.069, 0x2a4055, 0, 0, -0.291)
    box(0, 1.472, 1.297, 1.494, 0.111, 0.042, 0x546a82, 0, 0, -0.291)
    box(0, 0.951, -1.229, 1.59, 0.109, 1.812, 0x584135)
    box(0, 1.023, -2.107, 1.76, 0.311, 0.125, color)
    for (let i = 0; i < 5; i++) {
      const u = (i < 3 ? i - 1 : i - 3.5) * 0.42,
        y = i < 3 ? 1.155 : 1.426
      p(
        'pole',
        u,
        y,
        -1.184,
        0.337,
        1.549 - i * 0.021,
        0.337,
        i % 2 ? 0x6d4634 : 0x765544,
        0,
        0,
        Math.PI / 2,
      )
      p('pole', u, y, -1.972 + i * 0.0105, 0.283, 0.023, 0.283, 0xdbab6f, 0, 0, Math.PI / 2)
    }
    for (const s of [-1, 1]) {
      box(0, 1.612, -1.196 + s * 0.42, 1.01, 0.036, 0.076, 0xb59661)
      for (const end of [-1, 1])
        box(0.622 * end, 1.361, -1.196 + s * 0.42, 0.036, 0.571, 0.076, 0xb59661, 0, 0.461 * end)
      box(0.317 * s, 1.185, 1.414, 0.582, 0.028, 0.026, black, 0, -0.089)
    }
  }
  for (const s of [-1, 1]) {
    for (const end of [-1, 1])
      axle(rolling, end * half, s, 0.826, 0.344, spin, alloy, end === 1 ? pose?.steer : 0)
    if (van) {
      for (const panel of [-1.937, -0.919, 0.295, 0.921, 1.835])
        box(0.868 * s, 1.503, panel, 0.065, 0.769, panel === 0.921 ? 0.046 : 0.113, color)
      box(0.863 * s, 1.693, -0.125, 0.041, 0.112, 3.75, 0x536e82)
      box(0.91 * s, 1.108, -0.262, 0.029, 0.058, 2.838, chrome)
      box(0.918 * s, 0.885, -0.772, 0.032, 0.037, 1.721, black)
    } else {
      for (const col of [-0.204, 1.226])
        box(0.818 * s, 1.396, col, 0.093, 0.643, 0.121, color, 0, 0, col > 0 ? -0.26 : 0)
      box(0.823 * s, 1.078, -1.198, 0.147, 0.341, 1.835, color)
      for (const col of [-1.938, -1.221, -0.501]) box(0.861 * s, 1.245, col, 0.059, 0.53, 0.077, black)
      box(0.852 * s, 1.458, -1.207, 0.087, 0.061, 1.54, chrome)
    }
    box(0.91 * s, 0.796, -0.027, 0.034, 0.092, 4.222, trim)
    box(0.905 * s, 0.433, 0, 0.074, 0.087, 2.02, black)
    box(0.93 * s, 0.953, 0.49, 0.053, 0.061, 0.184, black)
    box(0.952 * s, 1.15, 1.179, 0.309, 0.064, 0.083, black)
    p('round', 1.069 * s, 1.208, 1.191, 0.171, 0.242, 0.119, black)
    box(1.069 * s, 1.208, 1.131, 0.14, 0.19, 0.016, chrome)
    box(0, 0.454, 2.245 * s, 1.786, 0.211, 0.15, black)
    box(0, 0.493, 2.319 * s, 1.745, 0.034, 0.023, chrome)
    sign(
      p,
      plate || '松 A·2068',
      0,
      0.536,
      s * 2.342,
      0.51,
      0.146,
      '#18547a',
      '#fffff3',
      s > 0 ? 0 : Math.PI,
    )
    box(0.603 * s, 0.736, 2.24, 0.504, 0.21, 0.053, black)
    if (condition >= 65 || s === 1) {
      p('glow', 0.575 * s, 0.731, 2.281, 0.35, 0.153, 0.038, 0xfff9cd)
      p('halo', 0.575 * s, 0.736, 2.296, 1.158, 1.043, 1, 0xffda9e)
      p('pool', 0.622 * s, 0.025, 4.534, 2.524, 6.351, 1, 0xffb953, 0, 0, -Math.PI / 2)
    }
    p('glow', 0.794 * s, 0.736, 2.279, 0.078, 0.154, 0.033, 0xf48021)
    p('glow', 0.677 * s, 0.729, -2.261, 0.29, 0.174, 0.035, brake ? 0xff351b : 0x9e1e1a)
    p('glow', 0.465 * s, 0.735, -2.266, 0.122, 0.106, 0.031, reverse ? 0xfffcea : 0xce681f)
    p(
      'reflection',
      0.66 * s,
      0.028,
      -3.722,
      0.935,
      2.839,
      1,
      brake ? 0xff2410 : 0x7d1914,
      0,
      0,
      -Math.PI / 2,
    )
    if (brake) p('halo', 0.685 * s, 0.736, -2.308, 1.232, 0.976, 1, 0xff2516, Math.PI)
  }
  box(0, 0.788, 2.26, 0.64, 0.252, 0.043, black)
  for (let i = 0; i < 4; i++) box(0, 0.687 + 0.067 * i, 2.287, 0.586, 0.021, 0.02, chrome)
  if (condition < 70) box(-0.407, 0.964, 1.866, 0.705, 0.127, 0.682, color, 0, 0.123, -0.145)
}
