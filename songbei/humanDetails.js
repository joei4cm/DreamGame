import { frame } from './humanPose.js'
import { scarfPoint } from './humanSculpt.js'
import { facePerformance } from './facePerformance.js'
const black = 0x1c1c20,
  leather = 0x412e28,
  gold = 0xd8ae5c
const { sin, cos, abs, min, max } = Math
// R is eyelid closure, G is articulation, B packs affect, eye direction and skin tone.
export function expressionCode(time, v, role, blink, talk, tense, acting) {
  const muscle = facePerformance(time, v || role * 13, acting, tense)
  const t = time + v * 0.29
  const speech = talk ? Math.max(0, 0.7 + 0.7 * sin(t * 3.9) + 0.45 * sin(t * 7.7)) : 0
  const jaw = acting?.jaw ?? Math.min(0.41, speech * (0.17 + 0.09 * sin(19 * t) + 0.048 * cos(27 * t)))
  const mood = tense ? 1 : (acting?.mood ?? 0)
  const gaze = tense ? 0 : (acting?.look ?? 0)
  const flags = 32 * mood + 4 * (3 + max(-3, min(3, gaze))) + ((v + role) % 4)
  const flinch = acting?.flinch || 0
  const lids =
    Math.round(31 * (acting?.still ? 0 : max(acting?.blink ?? max(blink, muscle.blink), 0.56 * flinch))) +
    32 * Math.round(7 * max(0, (acting?.brow ?? 0.43) - flinch * 0.29))
  const lips = Math.round(jaw * 100) + 64 * Math.round(3 * (acting?.round ?? 0))
  // Five more exact bits fit above the legacy 48-bit controls.
  const lips3D = Math.round(7 * (acting?.spread ?? 0)) + 8 * Math.round(3 * (acting?.protrude ?? 0))
  return lips3D * 2 ** 48 + muscle.extra * 16777216 + ((lids << 16) | (lips << 8) | flags)
}
export function portrait(
  f,
  role,
  v,
  female,
  skin,
  hat,
  time,
  talk,
  hurt,
  detail,
  hero,
  focus = false,
  acting,
  summer = false,
) {
  const hair =
    v && v % 11 === 0
      ? 0x786d61
      : female
        ? [0x2f211e, 0x432e2a, 0x221e23][v % 3]
        : [0x221d19, 0x332723, 0x241e1a, 0x342c28][(v + role) % 4]
  if (!detail) {
    f('head', 0, 0, 0, 1, 1, 1, skin)
    f('ball', 0, 1.709, -0.019, 0.197, 0.154, 0.249, hair)
    return
  }
  const since = ((time + 0.24 * v + (hero ? role * 0.51 : 0)) % (4.78 + 0.38 * (v % 6))) - 1.57
  const blink = 1 - 0.96 * Math.exp(-((since / (since < 0 ? 0.061 : 0.097)) ** 2))
  const mature = role === 1 || (v % 11 === 0 && v !== 0) || v % 7 === 4
  const width = (female ? 1.102 : role === 1 ? 1.07 : role === 2 ? 1.015 : 1.045) + (v % 4) * 0.008
  const face =
    v === 5
      ? 'visageDan'
      : female
        ? mature
          ? 'visageElder'
          : v % 2
            ? 'visageBelle'
            : 'visageF'
        : v && v % 11 === 0
          ? 'visageSilver'
          : mature
            ? 'visageMature'
            : role === 2 || v % 3 === 1
              ? 'visageLean'
              : v % 3 === 2
                ? 'visageRound'
                : 'visageM'
  const signal = expressionCode(time, v, role, 1 - blink, talk, focus || hurt, acting)
  f(face, 0, 0, 0, width, 1, 1, signal)
  // Behind the moving lip seam. Socket depth varies with the face scan.
  const aperture = ((signal >> 8) & 63) / 132
  if (aperture > 0.025) {
    const y = female && !mature ? 1.554 : 1.55
    const z = mature || v === 11 ? 0.081 : 0.085
    const parted = Math.min(1, aperture / 0.22)
    f('ball', 0, y - 0.005, z - 0.014, 0.044 * width, 0.027, 0.018, 0x290f11)
    f('incisors', 0, y + 0.003 - 0.0037 * parted, z, width, 1, 1, 0xe6d8c5)
    f('ball', 0, y - 0.004 - 0.017 * aperture, z - 0.004, 0.029 * width, 0.007, 0.009, 0x8f4b47)
  }
  const furHat = !summer && ((role === 1 && !hero) || (!female && v > 0 && v % 3 === 0))
  const driverHat = role === 2 || v === 11 || (!female && v % 4 === 1)
  const watchCap = !summer && role !== 6 && v % 3 === 2 && v !== 8 && v !== 2 && v !== 14
  const underHat = !role || furHat || driverHat || watchCap
  const style = hero
    ? ['uniformHair', 'driverHair', 'garageHair'][role]
    : v === 11
      ? 'veteranHair'
      : v === 5 && !summer
        ? 'tuckedHair'
        : underHat
          ? 'underHair'
          : female
            ? v % 2
              ? 'tiedHair'
              : 'longHair'
            : (hero && role === 1) || v % 2 === 0
              ? 'partedHair'
              : 'croppedHair'
  f(style, 0, 0, 0, width, 1, 1, hair)
  for (const s of [-1, 1]) {
    if (female) f('ball', s * 0.072 * width, 1.579, 0.008, 0.0055, 0.0075, 0.0055, gold)
    if (v === 8 || (v > 9 && v % 6 === 2)) {
      f('spectacles', s * 0.034, 1.624, 0.104, 1, 1, 1, 0x4a3424, s * 0.131)
      f('box', s * 0.071, 1.632, 0.046, 0.0022, 0.0026, 0.112, 0x493226, -s * 0.132)
      f('ball', s * 0.061, 1.632, 0.102, 0.006, 0.004, 0.004, 0x9b7554)
      if (s > 0) f('pole', 0, 1.629, 0.108, 0.0023, 0.018, 0.0023, 0x735739, 0, 1.571)
    }
  }
  if (hurt) f('round', -0.031, 1.669, 0.093, 0.058, 0.015, 0.007, 0xf5dfbf, -0.292, 0.128)
  if (!role) {
    f('crown', 0, 1.682, -0.009, 0.879, 0.81, 0.947, hat)
    f('pole', 0, 1.699, -0.004, 0.207, 0.033, 0.24, black)
    f('visor', 0, 1.688, 0.112, 1, 1, 1.13, black)
    f('ball', 0, 1.73, 0.125, 0.036, 0.037, 0.01, gold)
    f('star', 0, 1.731, 0.132, 0.025, 0.025, 0.003, 0xc01b18)
    for (const s of [-1, 1]) f('ball', s * 0.08, 1.692, 0.076, 0.013, 0.013, 0.013, gold)
  } else if (furHat) {
    const fur = role === 1 ? 0x825e42 : 0x6d6357
    f('furCap', 0, 0.181, 0, 0.874, 0.89, 0.9, hat)
    f('furTrim', 0, 1.716, 0.105, 0.188, 0.066, 0.043, fur, 0, 0, -0.12)
    for (const s of [-1, 1]) {
      f('furTrim', s * 0.091, 1.646, -0.018, 0.033, 0.15, 0.151, hat, 0, 0.095 * s, 0.134)
      f('furTrim', s * 0.093, 1.613, 0.057, 0.036, 0.107, 0.029, fur, 0, 0.051 * s, 0.134)
      f('pole', s * 0.091, 1.544, -0.048, 0.012, 0.045, 0.011, hat, 0, 0.123 * s, 0.176)
    }
  } else if (driverHat) {
    f('flatCap', 0, -0.012, 0, 0.873, 1, 0.888, hat)
    f('visor', 0, 1.685, 0.105, 0.91, 0.73, 0.9, hat)
    f('ball', 0, 1.769, -0.017, 0.019, 0.01, 0.019, hat)
    if (v === 11) {
      // Silver sideburns are part of Lu's own hair mesh.
      for (const s of [-1, 1]) f('ball', 0.087 * s, 1.696, 0.05, 0.01, 0.011, 0.011, 0xbd9258)
    }
    if (hero) {
      f('round', 0, 1.713, 0.137, 0.043, 0.025, 0.004, 0x49321d, 0, 0, 0.25)
      f('star', 0, 1.714, 0.141, 0.021, 0.021, 0.004, 0xb78c40, 0, 0, 0.25)
    }
  } else if (role === 6) {
    f('furTrim', 0, 1.557, 0.043, 0.184, 0.122, 0.185, 0x25272c)
  } else if (watchCap) {
    f('knitCap', 0, 0, 0, v === 5 ? 1.14 : 1, 1, v === 5 ? 1.09 : 1, hat)
  } else if (female && v % 2) {
    f('pole', 0, 1.689, -0.133, 0.099, 0.016, 0.095, hat, 0, 0, 1.57)
  }
}

export function glove(
  p,
  s,
  wrist,
  elbow,
  open,
  aiming,
  detail,
  color,
  { vault, ride, brawl, brace = 0, relax = 0, jogging = false } = {},
) {
  const [x, y, z] = wrist
  const [dx, dy, dz] = wrist.map((v, i) => v - elbow[i])
  if (!detail) {
    const k = 0.052 / max(0.001, Math.hypot(dx, dy, dz))
    p('ball', x + dx * k, y + dy * k, z + dz * k, 0.09, 0.133, 0.091, color)
    return
  }
  const name = s === 1 ? 'L' : 'R'
  const pitch = Math.atan2(-dz, -dy)
  const roll = Math.atan2(dx, Math.hypot(dy, dz))
  if (brace) {
    const turn = brace * brace * (3 - 2 * brace)
    const angle = pitch > 1.57 ? pitch - 2 * Math.PI : pitch
    p(
      (brace > 0.28 ? 'spread' : 'rest') + name,
      x,
      y,
      z,
      1,
      1,
      1,
      color,
      -s * (0.37 + 1.1 * turn),
      roll * (1 - turn) + s * 0.085 * turn,
      angle * (1 - turn) - 3.04 * turn,
    )
    return
  }
  if (vault && s === vault.side) {
    const plant = min(1, max(0, (sin(Math.PI * vault.phase) - 0.16) * 1.59))
    p(
      'spread' + name,
      x,
      y - 0.04 * plant,
      z,
      1,
      1,
      1,
      color,
      0,
      roll * (1 - plant) + s * 1.55 * plant,
      pitch + (-1.5 - pitch) * plant,
    )
    return
  }
  if (aiming) {
    // Wrist target supplied by the firearm grip is the centre of the fist.
    p(
      (s > 0 ? 'grip' : 'fist') + name,
      x + s * 0.011,
      y - 0.004,
      z - 0.078,
      1,
      1,
      1,
      color,
      0,
      s * 0.09,
      -1.56,
    )
    return
  }
  const closed = brawl || (ride && (ride.phase > 0.81 || ride.reach > 0.55))
  p(
    (closed ? 'fist' : open ? 'spread' : jogging ? 'jog' : 'rest') + name,
    x,
    y,
    z,
    1,
    1,
    1,
    color,
    closed || open ? 0 : -s * 0.37,
    roll,
    closed || open ? pitch : pitch * (1 - 0.35 * relax),
  )
}

export function winterCoat(
  torso,
  detail,
  role,
  coat,
  scarf,
  wind,
  vest,
  bag,
  run,
  tuck,
  step,
  time,
  v,
  air,
  dressed,
  walk = 0,
  brace = 0,
  land = 0,
) {
  const summer = air?.summer
  const padded = !summer && !wind && role > 2 && (v % 4 === 3 || v % 5 === 1)
  if (!dressed) torso(detail ? (padded ? 'parka' : 'overcoat') : 'coat', 0, 0, 0, 1, 1, 1, coat)
  if (!detail) {
    torso('pole', 0, 1.475, -0.01, 0.114, 0.081, 0.124, 0xc78162)
    if (!summer) torso('ball', 0, 1.457, 0.017, 0.311, 0.143, 0.29, scarf)
    return
  }
  const police = role === 0
  const taxi = role === 1
  const repair = role === 2
  const fieldJacket = !police && (repair || wind || padded)
  const wrap = !summer && !fieldJacket && !police && (v % 4 !== 0 || taxi)

  const collar = police ? 0x2e4038 : taxi ? 0x916a4e : repair ? 0x293c58 : coat
  const brass = police ? 0xd3ae67 : taxi ? 0x9f7b54 : 0x818587
  if (summer) {
    torso('innerShirt', 0, 0, 0, 1, 1, 1, police ? 0xb5c6a4 : 0xd8d0b6)
    torso('collar', 0, -0.009, 0, 0.951, 0.999, 1.07, coat)
  } else if (fieldJacket) {
    torso('collar', 0, 0, 0, 1.09, 1, 1.17, collar)
    torso('muffler', 0, 0.017, 0, 0.77, 1, 0.756, scarf)
  } else {
    const knit = police ? 0xc7bd9e : taxi ? 0x462526 : v % 2 ? 0x4c3331 : 0x2f3841
    if (!dressed) torso('innerShirt', 0, 0, 0, 1, 1, 1, knit)
    if (wrap) torso('shawl', 0, dressed && taxi ? 0.027 : 0.013, 0, 1, 1, 1, v === 2 ? 0x9e3930 : scarf)
    else torso('muffler', 0, 0.012, 0, 0.824, 1, 0.945, knit)
  }
  if (!summer && taxi && !v && !fieldJacket)
    torso(dressed ? 'shearlingScan' : 'shearling', 0, 0, 0, 1, 1, 1, 0xcaa478)
  if (dressed && taxi && !v) torso('driverRib', 0, 0, 0, 1, 1, 1, 0x3a261e)
  const pad = (...args) => torso('round', ...args)
  const stud = (x, y, z, w, c) => torso('ball', x, y, z, w, w, 0.008, c)
  if (!dressed) {
    if (fieldJacket) {
      for (const s of [-1, 1]) {
        pad(s * 0.065, 1.394, 0.145, 0.036, 0.031, 0.007, collar, 0.34 * s, -0.23 * s)
        stud(s * 0.065, 1.394, 0.152, 0.013, 0x8e846e)
      }
      torso('zipper', 0, 0, 0, 1, 1, padded ? 1.036 : 1, leather)
      pad(0, 1.311, 0.178, 0.012, 0.036, 0.006, brass, 0, 0.18, 0.27)
    } else {
      torso('placket', 0.003, 0, 0, 1, 1, 1.02, coat)
      for (const [y, z] of [
        [1.0, 0.174],
        [1.083, 0.176],
        [1.165, 0.18],
      ]) {
        if (v === 2) {
          for (const s of [-1, 1]) {
            stud(s * 0.065, y, z - 0.013, 0.026, leather)
            stud(s * 0.065, y, z - 0.009, 0.019, 0xb08a58)
          }
          continue
        }
        stud(0, y, z, 0.023, leather)
        stud(0, y, z + 0.003, 0.016, police ? gold : wrap ? 0x2c2322 : brass)
      }
    }
    for (const s of [-1, 1]) {
      if (!fieldJacket) torso(s === 1 ? 'lapelR' : 'lapelL', 0, 0, -0.002, 1, 1, 1, collar)
      if (police || repair || wind) {
        const flap = wind ? 0xebe5d2 : police ? 0x3b4d43 : 0x354968
        pad(s * 0.111, 1.181, 0.143, 0.099, 0.101, 0.019, coat, s * 0.41)
        pad(s * 0.111, 1.189, 0.152, 0.015, 0.089, 0.012, flap, s * 0.41)
        pad(s * 0.111, 1.22, 0.161, 0.107, 0.028, 0.011, flap, s * 0.41)
        stud(s * 0.111, 1.212, 0.169, 0.013, brass)
        if (repair && s < 0) pad(s * 0.113, 1.255, 0.158, 0.019, 0.051, 0.015, 0xc5582f)
      } else {
        pad(s * 0.131, 1.1, 0.134, 0.138, 0.019, 0.015, leather, 0.443 * s, 0.889 * s)
        pad(s * 0.13, 1.088, 0.137, 0.14, 0.008, 0.017, coat, 0.443 * s, 0.889 * s)
        stud(s * 0.174, 1.15, 0.111, 0.013, brass)
        if (fieldJacket && s < 0) {
          pad(s * 0.112, 1.265, 0.149, 0.093, 0.021, 0.011, leather, -0.385, 0.123)
          stud(s * 0.142, 1.262, 0.145, 0.011, brass)
        }
      }
      if (police || repair) {
        pad(s * 0.163, 1.424, -0.013, 0.121, 0.018, 0.056, police ? 0x203329 : coat, 0, -s * 0.323)
        torso('ball', s * 0.125, 1.442, -0.017, 0.017, 0.009, 0.017, brass)
        if (police) {
          for (const pos of [0.16, 0.181])
            pad(s * pos, 1.483 - pos * 0.32, -0.013, 0.01, 0.009, 0.058, gold, 0, -s * 0.323)
          stud(s * 0.098, 1.383, 0.184, 0.015, gold)
        }
      }
    }
    if (police || repair) {
      torso('beltBand', 0, 0, 0, 1, 1, 1, police ? leather : 0x2e2724)
      pad(0, 0.965, 0.166, 0.078, 0.048, 0.016, brass)
      pad(0, 0.965, 0.175, 0.061, 0.032, 0.009, police ? 0xb28949 : 0x251d19)
      if (police) torso('star', 0, 0.965, 0.183, 0.029, 0.029, 0.003, 0xe9c46c)
      for (const s of [-1, 1]) pad(s * 0.125, 0.969, 0.134, 0.032, 0.079, 0.025, leather, s * 0.53)
    } else {
      torso('beltBand', 0, -0.09, 0, 1.004, 1, 1.049, coat)
    }
    if (!role) {
      pad(0.179, 0.948, -0.111, 0.117, 0.189, 0.103, black)
      pad(0.183, 0.996, -0.137, 0.107, 0.056, 0.041, leather)
      pad(0.124, 1.26, 0.163, 0.065, 0.023, 0.006, 0x152027, 0.451)
      for (let i = 0; i < 6; i++)
        pad(0.106 + 0.007 * i, 1.26, 0.177 - 0.0034 * i, 0.0037, i % 2 ? 0.01 : 0.013, 0.004, 0xa9aeab, 0.451)
      torso('sling', 0, 0, 0, 1, 1, 1, leather)
      pad(0.174, 1.16, -0.141, 0.013, 0.191, 0.018, black)
    }
  } else if (police) {
    torso('sling', 0, 0, 0, 0.927, 1, 0.72, leather)
    pad(0.16, 0.95, -0.085, 0.1, 0.184, 0.097, black)
    // The brass number plate and shoulder tabs sit on the smaller fitted tunic.
    pad(0.089, 1.296, 0.121, 0.065, 0.021, 0.007, 0x182329, 0.31)
    pad(0.089, 1.296, 0.125, 0.046, 0.006, 0.003, 0xc7b682, 0.31)
    for (const side of [-1, 1]) {
      pad(0.151 * side, 1.437, -0.015, 0.105, 0.016, 0.064, 0x22372e, 0, -side * 0.3)
      stud(0.111 * side, 1.456, -0.014, 0.013, brass)
    }
  }
  if (!police && wrap && !bag && !vest && v % 5 !== 1) {
    const breeze = walk * (0.29 + 0.71 * run) + 0.33 * tuck + 0.27 * (air?.wind || 0)
    const angle =
      0.045 +
      breeze * (0.55 + 0.154 * sin(step * 1.67)) +
      0.024 * sin(time * 2.8) +
      0.21 * land +
      0.11 * brace
    const flick =
      0.088 + 0.27 * (air?.wind || 0) * sin(time * 1.77) + 0.167 * sin(step - 0.5) * breeze - 0.32 * brace
    const tailColor = v === 2 ? 0x9e3930 : scarf
    const tail = frame(torso, [0, 0, 0.064], [-0.03, 1.468, -0.119], 0, flick, angle)
    tail('scarfTail', 0, 0, 0, 1, 1, 1, tailColor)
    for (let i = -4; i <= 4; i++) {
      const [x, y, z] = scarfPoint(-0.39, Math.PI - Math.asin(0.22 * i))
      tail('round', x, y - 0.013, z, 0.004, 0.032, 0.004, tailColor, 0, 0.03 * i)
    }
  }
  if (v === 11) {
    // Red enamel railway pin and two worn strap adjusters.
    pad(0.107, 1.32, 0.168, 0.058, 0.023, 0.007, 0xb98e51, 0.29, -0.1)
    pad(0.108, 1.32, 0.172, 0.05, 0.016, 0.005, 0xa92b20, 0.29, -0.1)
    stud(0.098, 1.32, 0.179, 0.009, 0xf8da91)
    for (const side of [-1, 1]) {
      pad(0.131 * side, 1.321, 0.154, 0.049, 0.034, 0.009, 0x9f7950, 0, 0.103 * side)
      pad(0.131 * side, 1.321, 0.16, 0.036, 0.022, 0.005, leather, 0, 0.103 * side)
    }
  }
  if (bag || v % 5 === 1) {
    pad(0, 1.141, -0.215, 0.348, 0.399, 0.192, bag ? 0x623c28 : 0x454540)
    pad(0, 1.257, -0.31, 0.336, 0.126, 0.028, bag ? 0x916749 : 0x51594b)
    for (const s of [-1, 1]) {
      pad(s * 0.096, 1.148, -0.326, 0.037, 0.205, 0.023, 0x362619)
      pad(s * 0.096, 1.112, -0.338, 0.045, 0.036, 0.018, gold)
      torso(s === 1 ? 'webbingR' : 'webbingL', 0, 0, 0, 1, 1, 1, leather)
    }
  }
  if (vest) {
    torso('strapL', 0, 0, 0, 1, 1, 1, 0x343c30)
    torso('strapR', 0, 0, 0, 1, 1, 1, 0x343c30)
    for (const s of [-1, 1]) {
      const panel = frame(torso, [0, 0, 0], [0, 0, 0], s > 0 ? 0 : Math.PI, 0, 0)
      panel('armor', 0, 0, 0, 1, 1, 1, 0x465146)
      for (const j of [-1, 1]) {
        const flap = frame(panel, [0, 0, 0], [j * 0.087, 1.158, 0.201], j * 0.209, 0, 0)
        flap('round', 0, 0, 0, 0.15, 0.132, 0.019, 0x374136)
        flap('round', 0, 0.048, 0.013, 0.153, 0.047, 0.012, 0x495544)
        flap('ball', 0, 0.038, 0.019, 0.014, 0.014, 0.005, 0x222421)
      }
      panel('round', 0, 1.29, 0.212, 0.153, 0.065, 0.008, 0x162126)
      panel('star', 0, 1.29, 0.219, 0.044, 0.044, 0.003, gold)
      for (const j of [-1, 1]) {
        panel('round', j * 0.047, 1.29, 0.217, 0.035, 0.006, 0.003, 0xc9c8ac)
        panel('round', j * 0.043, 1.28, 0.217, 0.026, 0.004, 0.003, 0xc9c8ac)
      }
    }
  }
}
