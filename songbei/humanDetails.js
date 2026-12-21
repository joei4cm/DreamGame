const black = 0x1c1c20,
  leather = 0x412e28,
  gold = 0xd8ae5c
const { sin, cos, abs, min, max } = Math
export function portrait(f, role, v, female, skin, hat, time, talk, hurt, detail, hero) {
  const hair = v && v % 11 === 0 ? 0x706765 : female ? 0x392424 : 0x29232a
  if (!detail) {
    f('head', 0, 0, 0, 1, 1, 1, skin)
    f('ball', 0, 1.709, -0.019, 0.197, 0.154, 0.249, hair)
    return
  }
  const blink = 1 - 0.95 * max(0, 1 - abs(((time + 0.2 * v) % 3.87) - 1.57) * 11.1)
  const gaze = 0.002 * sin(time * 0.8 + v)
  const width = (female ? 0.946 : role === 1 ? 1.069 : role === 2 ? 0.964 : 1) + (v % 4) * 0.012
  f('portrait', 0, 0, 0, width, 1, 1, skin)
  f(
    female ? 'longHair' : 'croppedHair',
    0,
    0,
    -0.001,
    width,
    role === 2 || !role ? 0.992 : 1,
    role === 2 ? 0.92 : 1,
    hair,
  )
  const opening = talk ? 0.007 + 0.005 * sin(time * 19) : 0.001
  f('ball', 0, 1.554, 0.105, 0.047, 0.003 + opening, 0.006, 0x44252a)
  f('ball', 0, 1.549 - opening * 0.5, 0.104, 0.036, 0.006, 0.007, female ? 0xae5654 : 0xb86f58)
  for (const s of [-1, 1]) {
    f('ball', s * 0.085 * width, 1.604, -0.013, 0.03, 0.059, 0.036, skin, s * 0.164, 0, -0.068)
    f('ball', s * 0.097 * width, 1.607, -0.011, 0.006, 0.031, 0.017, 0xc68163)
    if (female) f('ball', s * 0.092, 1.576, -0.009, 0.011, 0.011, 0.011, gold)
    const x = s * 0.0317 * width
    f('ball', x, 1.624, 0.0827, 0.029, 0.0098 * blink, 0.013, 0xffeee3, s * 0.289, s * 0.071)
    f('ball', x + gaze, 1.624, 0.0885, 0.0113, 0.0101 * blink, 0.005, 0x352627, s * 0.214)
    if (blink > 0.4) f('ball', x + gaze - 0.002, 1.626, 0.091, 0.0021, 0.0022, 0.002, 0xfff6d9)
    f('ball', x, 1.624 + 0.0046 * blink, 0.087, 0.031, 0.0022, 0.006, hair, s * 0.297, s * 0.082)
    f('ball', x - 0.002 * s, 1.642, 0.094, 0.036, 0.0071, 0.007, hair, s * 0.231, s * 0.147)
    f('ball', x + 0.021 * s, 1.641, 0.086, 0.019, 0.005, 0.006, hair, s * 0.534, -s * 0.24)
    if (v > 0 && v % 6 === 2) {
      f('wheel', s * 0.035, 1.624, 0.108, 0.065, 0.046, 0.044, black, s * 0.122)
      f('box', s * 0.076, 1.628, 0.049, 0.005, 0.005, 0.113, black, -s * 0.177)
      f('box', 0, 1.632, 0.112, 0.017, 0.005, 0.005, black)
    }
  }
  if (!female && (role === 1 || v % 6 === 1)) {
    for (const s of [-1, 1])
      f('ball', s * 0.014, 1.568, 0.106, 0.031, 0.011, 0.01, hair, s * 0.194, -0.217 * s)
  }
  if (hurt) f('round', -0.031, 1.669, 0.093, 0.058, 0.015, 0.007, 0xf5dfbf, -0.292, 0.128)
  if (!role) {
    f('crown', 0, 1.682, -0.009, 0.92, 0.91, 0.94, hat)
    f('pole', 0, 1.699, -0.004, 0.216, 0.039, 0.24, black)
    f('ball', 0, 1.679, 0.111, 0.191, 0.017, 0.139, black, 0, 0, 0.125)
    f('ball', 0, 1.73, 0.125, 0.047, 0.044, 0.01, gold)
    f('star', 0, 1.731, 0.132, 0.035, 0.035, 0.003, 0xc01b18)
    for (const s of [-1, 1]) f('ball', s * 0.08, 1.692, 0.076, 0.013, 0.013, 0.013, gold)
  } else if (role === 1 || (!female && v > 0 && v % 3 === 0)) {
    const fur = role === 1 ? 0x825e42 : 0x6d6357
    f('furCap', 0, 0, 0, 1, 1, 1, hat)
    f('furTrim', 0, 1.734, 0.108, 0.214, 0.095, 0.073, fur, 0, 0, -0.12)
    for (const s of [-1, 1]) {
      f('furTrim', s * 0.103, 1.645, -0.018, 0.048, 0.196, 0.177, hat, 0, 0.095 * s, 0.134)
      f('furTrim', s * 0.105, 1.613, 0.057, 0.042, 0.139, 0.032, fur, 0, 0.051 * s, 0.134)
      f('pole', s * 0.102, 1.528, -0.048, 0.012, 0.045, 0.011, hat, 0, 0.123 * s, 0.176)
    }
    if (hero)
      for (let j = 0; j < 15; j++) {
        const x = -0.091 + j * 0.013
        f(
          'ball',
          x,
          1.734 + 0.006 * sin(j * 4),
          0.139 - 1.2 * x * x,
          0.023,
          0.075 + 0.012 * sin(j * 6),
          0.018,
          j % 2 ? 0x7e5941 : 0x89644a,
          0,
          0.12 * cos(j),
        )
      }
  } else if (role === 2 || (!female && v % 4 === 1)) {
    f('flatCap', 0, 0, 0, 1, 1, 1, hat)
    f('ball', 0, 1.679, 0.116, 0.184, 0.016, 0.114, hat, 0, 0, 0.162)
    f('ball', 0, 1.781, -0.017, 0.025, 0.012, 0.022, hat)
  } else if (role === 6) {
    f('furTrim', 0, 1.557, 0.043, 0.184, 0.122, 0.185, 0x25272c)
  } else if (v % 3 === 2) {
    f('furCap', 0, 0, 0, 0.99, 1, 1, hat)
    f('furTrim', 0, 1.69, 0, 0.237, 0.074, 0.278, hat)
    f('ball', 0, 1.81, -0.024, 0.094, 0.091, 0.09, hat)
  } else if (female && v % 2) {
    f('ball', 0, 1.701, -0.131, 0.123, 0.121, 0.125, hair)
    f('ball', 0, 1.706, -0.14, 0.13, 0.031, 0.118, hat)
  }
}

export function glove(p, s, wrist, elbow, open, aiming, detail, color) {
  const [x, y, z] = wrist
  const dx = x - elbow[0],
    dy = y - elbow[1],
    dz = z - elbow[2]
  const d = 0.048 / max(0.001, Math.hypot(dx, dy, dz))
  const palm = [x + dx * d, y + dy * d, z + dz * d]
  if (aiming) palm.splice(0, 3, x, y, z)
  const pitch = aiming ? 0 : Math.atan2(-dz, -dy)
  p('ball', ...palm, 0.085, 0.118, 0.087, color, 0, 0, pitch)
  if (!detail) return
  for (let i = 0; i < 4; i++) {
    const k = i - 1.5
    const len = open ? 0.065 - 0.012 * abs(k) : 0.043 - 0.004 * abs(k)
    const offset = k * 0.017
    const reach = -0.036 - len * 0.35
    p(
      'ball',
      palm[0] + k * 0.014,
      palm[1] + reach * cos(pitch) - offset * sin(pitch),
      palm[2] + reach * sin(pitch) + offset * cos(pitch),
      0.024,
      len,
      0.026,
      color,
      0,
      open ? k * 0.089 : 0,
      pitch + 0.194,
    )
  }
  p(
    'ball',
    palm[0] - s * 0.036,
    palm[1] - 0.017 * sin(pitch),
    palm[2] + 0.017 * cos(pitch),
    0.036,
    0.063,
    0.041,
    color,
    0,
    s * 0.43,
    pitch + 0.32,
  )
}

export function winterCoat(torso, detail, role, coat, scarf, wind, vest, bag, run, tuck, step, time, v) {
  torso(detail ? 'overcoat' : 'coat', 0, 0, 0, 1, 1, 1, coat)
  torso('pole', 0, 1.475, -0.01, 0.139, 0.16, 0.142, 0xc78162)
  if (!detail) {
    torso('ball', 0, 1.457, 0.017, 0.311, 0.143, 0.29, scarf)
    return
  }
  torso('muffler', 0, 0, 0, 1, 1, 1, role === 0 ? coat : scarf)
  const pad = (...args) => torso('round', ...args)
  pad(0, 1.169, 0.167, 0.017, 0.462, 0.014, role === 0 ? leather : 0x342c29)
  for (const s of [-1, 1]) {
    // Lapels, storm flaps, stitched shoulder seams, cuffs and pockets.
    pad(s * 0.091, 1.326, 0.146, 0.076, 0.226, 0.047, role === 1 ? 0x805239 : coat, s * 0.225, -s * 0.399)
    pad(s * 0.092, 1.197, 0.149, 0.108, 0.108, 0.031, coat, s * 0.26)
    pad(s * 0.096, 1.236, 0.163, 0.118, 0.034, 0.022, wind ? 0xeee6d3 : coat, s * 0.26)
    pad(s * 0.156, 1.368, -0.104, 0.202, 0.086, 0.044, wind ? 0xe5e0d5 : coat, -s * 0.51, -s * 0.28)
    pad(s * 0.122, 0.897, 0.144, 0.114, 0.019, 0.022, leather, s * 0.39, s * 0.44)
    pad(s * 0.138, 0.969, -0.112, 0.036, 0.084, 0.024, leather, -s * 0.45)
    pad(s * 0.174, 1.422, -0.018, 0.124, 0.022, 0.081, !role ? 0x273429 : leather, 0, -s * 0.263)
    torso('ball', s * 0.14, 1.439, -0.014, 0.022, 0.012, 0.021, gold)
    if (!role) {
      torso('ball', s * 0.103, 1.234, 0.178, 0.016, 0.016, 0.016, gold)
      pad(s * 0.176, 1.44, -0.017, 0.04, 0.013, 0.071, gold, 0, -s * 0.26)
    }
  }
  for (let i = 0; i < 5; i++)
    torso('ball', 0.019, 1.028 + i * 0.079, 0.172, 0.016, 0.016, 0.009, !role ? gold : 0x635044)
  if (!wind) {
    torso('beltBand', 0, 0, 0, 1, 1, 1, role === 0 ? leather : 0x2e2724)
    pad(0, 0.968, 0.166, 0.085, 0.061, 0.028, role === 0 ? gold : 0xb1a58c)
  }
  if (!role) {
    pad(0.179, 0.948, -0.111, 0.117, 0.189, 0.103, black)
    pad(0.183, 0.996, -0.137, 0.107, 0.056, 0.041, leather)
    pad(0.112, 1.305, 0.157, 0.095, 0.03, 0.014, 0xb1b8bd, 0, 0.044)
    pad(-0.041, 1.196, -0.166, 0.052, 0.566, 0.021, leather, 0, 0.652)
    pad(0.174, 1.16, -0.141, 0.013, 0.191, 0.018, black)
  } else if (!bag && !vest) {
    let y = 1.47,
      z = -0.125,
      x = -0.094
    const breeze = run + 0.33 * tuck
    for (let i = 0; i < 6; i++) {
      const angle =
        (i === 0 ? 0.93 : 0.112) +
        breeze * (0.62 + 0.38 * sin(step * 1.67 - i * 0.7)) +
        0.052 * sin(time * 2.8 - i)
      const rise = 0.074 * cos(angle),
        drag = 0.074 * sin(angle),
        swing = 0.017 * breeze * cos(step - i * 0.62)
      pad(x + swing * 0.5, y - rise * 0.5, z - drag * 0.5, 0.093, 0.088, 0.027, scarf, 0, swing * 10, angle)
      if (i > 3)
        pad(
          x + swing * 0.5,
          y - rise * 0.5,
          z - drag * 0.5 - 0.006,
          0.094,
          0.012,
          0.034,
          0xe2b86e,
          0,
          swing * 10,
          angle,
        )
      y -= rise
      z -= drag
      x += swing
    }
    for (let i = -2; i <= 2; i++) pad(x + 0.021 * i, y - 0.022, z, 0.012, 0.053, 0.011, scarf, 0, i * 0.073)
  }
  if (bag || v % 5 === 1) {
    pad(0, 1.141, -0.215, 0.348, 0.399, 0.192, bag ? 0x623c28 : 0x454540)
    pad(0, 1.257, -0.31, 0.336, 0.126, 0.028, bag ? 0x916749 : 0x51594b)
    for (const s of [-1, 1]) {
      pad(s * 0.096, 1.148, -0.326, 0.037, 0.205, 0.023, 0x362619)
      pad(s * 0.096, 1.112, -0.338, 0.045, 0.036, 0.018, gold)
      pad(s * 0.142, 1.291, 0.129, 0.046, 0.325, 0.038, leather, 0, s * 0.104)
    }
  }
  if (vest)
    for (const s of [-1, 1]) {
      pad(0, 1.205, s * 0.164, 0.431, 0.399, 0.097, 0x26312b)
      for (const x of [-0.139, 0.139])
        pad(x, 1.372, s * 0.139, 0.082, 0.188, 0.072, 0x37423c, 0, 0, -s * 0.31)
      for (let j = 0; j < 3; j++) pad(0, 1.115 + j * 0.058, s * 0.218, 0.379, 0.028, 0.022, 0x47514a)
      pad(0, 1.323, s * 0.219, 0.23, 0.057, 0.011, 0x19221e)
      for (const x of [-0.096, 0.096]) pad(x, 1.323, s * 0.224, 0.016, 0.039, 0.01, 0x938976)
    }
}
