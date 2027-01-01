import { doorHandle, doorLimits, doorTrim, swingPanel } from './boardingHinge.js'
import { shells } from './coachwork.js'
const black = 0x12161c
const rubber = 0x24252a
const chrome = 0xb7bdbe
const half = Math.PI * 0.5
const sides = [-1, 1]

// The wheel centre, wheel arch lip and steering pivot share a datum. Pitch and
// roll move the sprung body only; rotating spokes pivot with the hub carrier.
export function axle(p, z, side, x, r, spin = 0, alloy = false, steer = 0) {
  const yaw = steer + (side < 0 ? Math.PI : 0)
  const cx = side * x,
    c = Math.cos(yaw),
    s = Math.sin(yaw)
  p('rubberRing', cx, r, z, r, r, r, 0xffffff, yaw)
  function disk(depth, radius, thickness, color) {
    const offset = r * depth
    p(
      'nickelCap',
      cx + offset * c,
      r,
      z - offset * s,
      r * 2 * radius,
      r * thickness,
      r * 2 * radius,
      color,
      yaw,
      half,
    )
  }
  disk(0.251, 0.43, 0.024, 0x57595b)
  disk(0.327, 0.209, 0.071, alloy ? 0xc6a984 : 0xb4b5b6)
  disk(0.369, 0.15, 0.01, 0x3a3d41)
  disk(0.38, 0.094, 0.015, chrome)
  const count = alloy ? 5 : 9
  for (let j = 0; j < count; j++) {
    const a = spin * side + (j * 2 * Math.PI) / count,
      dx = r * 0.295,
      dz = r * 0.352 * Math.sin(a)
    p(
      'nickel',
      cx + c * dx + s * dz,
      r * (1 + 0.352 * Math.cos(a)),
      z + c * dz - s * dx,
      0.063 * r,
      0.434 * r,
      r * (alloy ? 0.192 : 0.136),
      alloy ? 0xe5dfcf : chrome,
      yaw,
      0,
      a,
    )
    if (alloy) {
      const axle = r * 0.347,
        offset = 0.168 * r * Math.sin(a)
      p(
        'tyre',
        cx + c * axle + s * offset,
        r * (1 + 0.168 * Math.cos(a)),
        z + c * offset - s * axle,
        0.056 * r,
        0.064 * r,
        0.056 * r,
        0x2a2c36,
        yaw,
        half,
      )
    }
  }
}

// Wood veneer, pull, pressed seam, window crank, inner latch, sill and seal.
// The cut panels retain their original exterior colour and chrome.
function doorCard(draw, door, id, body, color) {
  const [back, front] = doorLimits(id)
  const s = door.side,
    p = swingPanel(draw, door),
    z = (front + back) / 2,
    span = front - back
  const { base, roof } = body
  const lower = id === 'van' ? 0.607 : 0.312
  const leather = id === 'wagon' ? 0x573731 : 0x292a2f
  p('round', s * 0.835, (base + lower) / 2, z, 0.116, base - lower + 0.011, span, color)
  p('round', s * 0.767, (base + lower) / 2, z, 0.061, base - lower - 0.034, span - 0.041, leather)
  for (const dz of [-1, 1])
    p(
      'box',
      s * 0.812,
      (base + lower) / 2,
      z + dz * (span - 0.015) * 0.5,
      0.139,
      base - lower - 0.012,
      0.018,
      black,
    )
  p('box', s * 0.725, base - 0.178, z, 0.055, 0.049, span - 0.075, 0x382e2b)
  const [x, y, grip] = doorHandle(id, base, true)
  p('nickel', s * x, y, grip, 0.023, 0.023, 0.143, chrome)
  p('round', s * 0.699, base - 0.259, z, 0.128, 0.059, 0.39, black)
  p('pole', s * 0.665, base - 0.223, z, 0.038, 0.221, 0.038, 0x292929, 0, 0, half)
  p('nickelCap', s * 0.703, base - 0.283, z + 0.259, 0.053, 0.041, 0.047, chrome, 0, half)
  p('box', s * 0.724, base - 0.239, z + 0.289, 0.025, 0.101, 0.019, black, 0, 0, 0.606)
  p('round', s * 0.694, base - 0.202, z + 0.313, 0.043, 0.041, 0.041, black)
  p('glow', s * 0.803, lower + 0.076, back - 0.007, 0.071, 0.057, 0.008, 0xd22013)
  p('box', s * 0.839, base + 0.03, z, 0.067, 0.04, span, black)
  const dh = roof - base - 0.075
  const inset = body.taper * 0.52
  p(
    'box',
    s * (0.865 - inset),
    base + dh / 2,
    back + 0.01,
    0.051,
    Math.hypot(dh, inset * 2),
    0.039,
    black,
    0,
    s * Math.atan2(inset * 2, dh),
  )
  draw('round', s * 0.779, lower - 0.026, z, 0.189, 0.105, span + 0.067, black)
  draw('nickel', s * 0.761, lower + 0.036, z, 0.096, 0.018, span - 0.055, chrome)
  draw('box', s * 0.752, base * 0.65, back - 0.025, 0.13, base - 0.302, 0.066, black)
}

function interior(p, body, style, occupied, steer, door) {
  const { base, roof, top, front, rear, back } = body
  const van = style === 'van'
  const pickup = style === 'pickup'
  const cushion = van ? 0x675248 : style === 'wagon' ? 0x703c2f : 0x342f33
  // The instrument binnacle, dash and rear parcel shelf occlude the floor.
  p('round', 0, base + 0.046, front - 0.134, 1.606, 0.109, 0.45, 0x29272a)
  p('round', 0.388, base + 0.092, front - 0.268, 0.49, 0.157, 0.266, 0x1a181a)
  p('wheel', 0.38, base + 0.121, front - 0.474, 0.364, 0.364, 0.465, black, 0, 0, 0.578)
  p('pole', 0.38, base + 0.072, front - 0.328, 0.08, 0.307, 0.08, black, 0, 0, -1.17)
  p('box', 0.38, base + 0.11, front - 0.478, 0.31, 0.044, 0.056, black, 0, -steer * 0.51)
  p('box', 0, base + 0.048, rear + 0.14, 1.612, 0.072, 0.431, 0x242229)
  const frontSeat = van ? 0.907 : pickup ? 0.283 : 0.093
  if (door) {
    p('box', 0, 0.29, 0, 1.557, 0.082, 3.689, black)
    for (const side of sides)
      p('round', side * 0.397, roof - 0.99, frontSeat + 0.264, 0.578, 0.138, 0.566, cushion)
  } else p('box', 0, base + 0.057, (front + rear) / 2, 1.683, 0.044, front - rear - 0.114, 0x18191d)
  if (occupied) {
    // LHD, with the vehicle facing +Z. Move the forearms with the steering wheel.
    const skin = 0xb38066,
      coat = style === 'wagon' ? 0x733d2a : 0x22222c
    const chin = base + (style === 'coupe' ? 0.221 : 0.305)
    const z = frontSeat + 0.22
    p('round', 0.393, chin - 0.222, z, 0.401, 0.319, 0.225, coat)
    p('pole', 0.395, chin - 0.095, z, 0.117, 0.138, 0.113, skin)
    p('ball', 0.398, chin + 0.026, z, 0.184, 0.238, 0.209, skin)
    p('ball', 0.398, chin + 0.087, z - 0.024, 0.207, 0.183, 0.215, black)
    p('ball', 0.398, chin + 0.061, z - 0.059, 0.207, 0.196, 0.146, black)
    p('ball', 0.398, chin + 0.005, z + 0.1, 0.034, 0.065, 0.045, skin)
    for (const s of sides) {
      p('ball', 0.395 + s * 0.045, chin + 0.019, z + 0.095, 0.034, 0.013, 0.011, black)
      p('ball', 0.395 + s * 0.087, chin + 0.016, z, 0.035, 0.062, 0.052, skin)
      const wrist = front - 0.47
      p(
        'round',
        0.385 + s * 0.152,
        base + 0.117,
        (z + wrist) / 2,
        0.117,
        0.101,
        wrist - z,
        coat,
        0,
        0,
        -0.092,
      )
      p('ball', 0.385 + s * 0.153, base + 0.13 - s * 0.081 * steer, wrist, 0.067, 0.068, 0.093, skin)
    }
  }
  for (const s of sides) {
    for (const seat of pickup
      ? [frontSeat]
      : van
        ? [frontSeat, 0.01, -1.04]
        : [frontSeat, frontSeat - 0.879]) {
      p('round', s * 0.404, base + 0.092, seat, 0.524, 0.477, 0.175, cushion, 0, 0, -0.163)
      p('round', s * 0.404, base + 0.092, seat - 0.054, 0.453, 0.379, 0.135, 0x372f2e, 0, 0, -0.163)
      p('round', s * 0.404, base + 0.36, seat - 0.052, 0.264, 0.173, 0.125, cushion, 0, 0, -0.177)
    }
    if (s !== door?.side) p('box', s * 0.781, base, (front + rear) * 0.5, 0.144, 0.102, front - rear, rubber)
  }
  p('round', 0, roof - 0.096, (top + back) / 2, 1.43, 0.048, top - back, black)
  p('box', 0, roof - 0.058, top - 0.055, 0.033, 0.128, 0.027, black)
  p('round', 0, roof - 0.123, top - 0.049, 0.288, 0.081, 0.051, black)
  p('nickel', 0, roof - 0.122, top - 0.075, 0.265, 0.069, 0.008, chrome)
}

function doors(p, s, body, style, color) {
  const { base, front, rear } = body
  const sport = style === 'coupe'
  const pickup = style === 'pickup'
  const van = style === 'van'
  const limits = pickup
    ? [rear + 0.103, 0.96]
    : sport
      ? [-0.68, 0.807]
      : van
        ? [-0.954, 0.337, 1.671]
        : [-1.051, -0.154, 0.885]
  for (const [j, z] of limits.entries()) {
    const low = van && j === 2 ? 0.739 : 0.319
    p('box', s * 0.904, (low + base) / 2, z, 0.014, base - low, 0.012, 0x1f1919)
    if (j === limits.length - 1) continue
    const [x, y, pos] = j === limits.length - 2 ? doorHandle(style, base) : [0.922, base - 0.112, z + 0.192]
    p('round', s * 0.908, base - 0.122, pos, 0.019, 0.083, 0.213, 0x2e2423)
    p('nickel', s * x, y, pos, 0.018, 0.031, 0.179, sport ? chrome : 0x635b52)
  }
  const trim = van ? 0x247577 : pickup ? 0xbcad83 : 0x202125
  p('box', s * 0.904, 0.527, 0, 0.031, 0.052, 1.842, trim)
  p('nickel', s * 0.919, 0.548, 0, 0.012, 0.011, 1.84, chrome)
  p('mirror', s * 0.883, 0.274, 0, 0.088, 0.094, 1.824, sport ? color : rubber)
  p('nickel', s * 0.924, 0.276, 0, 0.012, 0.014, 1.797, chrome)
  const z = front - (van ? 0.284 : 0.271)
  p('round', s * 0.913, base + 0.062, z, 0.224, 0.065, 0.091, black)
  p('mirror', s * 1.013, base + 0.117, z, 0.207, van ? 0.172 : 0.126, 0.148, van ? rubber : color)
  p('round', s * 1.014, base + 0.117, z - 0.061, 0.191, van ? 0.166 : 0.114, 0.064, black)
  p('nickel', s * 1.014, base + 0.117, z - 0.096, 0.151, van ? 0.133 : 0.085, 0.011, 0x8198a7)
  p('round', s * 0.929, base - 0.116, 1.817, 0.014, 0.034, 0.086, 0xed7f28)
  if (van) {
    p('box', s * 0.914, 0.932, -0.022, 0.02, 0.136, 4.13, 0x286868)
    p('box', s * 0.917, 1.018, -0.022, 0.02, 0.024, 4.13, 0xe8be68)
    p('nickel', s * 0.925, 0.86, -0.812, 0.027, 0.038, 1.842, chrome)
  }
  if (pickup) {
    p('box', s * 0.915, 0.906, -0.009, 0.019, 0.051, 4.125, trim)
    p('box', s * 0.916, 0.852, -0.009, 0.026, 0.017, 4.125, trim)
  }
}

function lamps(p, s, body, style, brake, reverse, condition) {
  const sport = style === 'coupe',
    van = style === 'van',
    pickup = style === 'pickup'
  const high = pickup || van
  const y = high ? 0.73 : sport ? 0.534 : 0.62
  const tail = high ? 0.71 : sport ? 0.642 : 0.676
  const head = condition >= 70 || s === 1
  const rearOn = brake ? 0xff2c15 : 0xa5100b
  const edge = van || pickup
  const lens = edge ? 0.744 : 0.594
  const width = edge ? 0.192 : 0.469
  const height = edge ? 0.324 : sport ? 0.148 : 0.183
  p('round', s * lens, tail, -2.211, width + 0.068, height + 0.046, 0.088, black)
  if (sport) {
    for (const lamp of [0.459, 0.703]) {
      p('tyre', s * lamp, tail, -2.248, 0.215, 0.039, 0.215, 0x1e171d, 0, 0, half)
      p('tyre', s * lamp, tail, -2.269, 0.172, 0.013, 0.172, 0x95140d, 0, 0, half)
      p('tyre', s * lamp, tail, -2.279, 0.119, 0.006, 0.119, brake ? 0xff2516 : 0x5f1617, 0, 0, half)
      p('wheel', s * lamp, tail, -2.286, 0.156, 0.156, 0.1, rearOn)
    }
    p('glow', s * 0.476, tail - 0.149, -2.248, 0.193, 0.053, 0.018, reverse ? 0xfff5da : 0x83665c)
  } else {
    p('glow', s * lens, tail, -2.258, width, height, 0.014, rearOn)
    const lampY = tail + height * 0.28
    p('glow', s * (edge ? lens : 0.709), lampY, -2.267, edge ? width : 0.236, height * 0.356, 0.01, 0xeb7119)
    p(
      'glow',
      s * (edge ? lens : 0.478),
      edge ? tail - height * 0.305 : lampY,
      -2.267,
      edge ? width : 0.206,
      height * 0.356,
      0.01,
      reverse ? 0xfffde2 : 0xad8d7b,
    )
    for (const k of [-1, 0, 1]) {
      p('box', s * lens, tail + k * height * 0.201, -2.274, width, 0.006, 0.004, 0x84251f)
    }
    p('nickel', s * lens, tail - height * 0.537, -2.26, width, 0.009, 0.012, chrome)
  }
  p(
    'halo',
    s * lens,
    tail,
    -2.298,
    brake ? 1.57 : 0.812,
    brake ? 1.298 : 0.63,
    1,
    brake ? 0xff2417 : 0xda3612,
    Math.PI,
  )
  p('reflection', s * lens, 0.035, -3.748, 0.712, 3.12, 1, brake ? 0xff2916 : 0x9e180e, 0, 0, -half)
  p('pool', s * lens, 0.018, -2.491, brake ? 2.03 : 1.41, 2.82, 1, brake ? 0xff2516 : 0x8a2316, 0, 0, -half)
  p('round', s * 0.594, y, 2.211, 0.517, 0.206, 0.096, black)
  p('nickel', s * 0.594, y, 2.26, 0.485, 0.184, 0.014, chrome)
  p(head ? 'glow' : 'box', s * 0.542, y, 2.27, 0.36, 0.139, 0.013, head ? 0xfffaca : rubber)
  p('glow', s * 0.778, y, 2.263, 0.092, 0.148, 0.018, 0xff911e)
  p('glow', s * 0.844, y, 2.15, 0.031, 0.113, 0.192, 0xd26b0f)
  for (let j = 0; j < 6; j++) p('box', s * (0.397 + j * 0.059), y, 2.278, 0.005, 0.136, 0.004, 0xb4ab8f)
  if (head) {
    p('pool', s * 0.64, 0.021, 4.43, 2.47, 6.62, 1, 0xffae48, -s * 0.066, 0, -half)
    p('halo', s * 0.565, y, 2.3, 1.23, 0.94, 1, 0xffca77)
    p('reflection', s * 0.66, 0.036, 4.617, 1.11, 5.07, 1, 0xffd68f, 0, 0, -half)
  }
}

function fascia(p, body, style, color, brake) {
  const sport = style === 'coupe',
    pickup = style === 'pickup',
    van = style === 'van'
  const high = pickup || van
  const front = high ? 0.73 : sport ? 0.534 : 0.62
  for (const s of sides) {
    // Wrap bumper ends around the fenders. The bright bead follows the return.
    p('mirror', 0, 0.371, 2.178 * s, 1.792, sport ? 0.246 : 0.207, 0.259, sport ? color : rubber)
    p('nickel', 0, 0.403, 2.309 * s, 1.664, 0.017, 0.017, sport ? black : chrome)
    p('round', 0, 0.335, 2.305 * s, 0.538, 0.166, 0.046, black)
    for (const j of sides) p('nickel', j * 0.245, 0.344, 2.332 * s, 0.014, 0.064, 0.012, chrome)
    p('round', 0, 0.226, 2.174 * s, 1.648, 0.112, 0.194, black)
    for (const end of sides) {
      p('nickel', end * 0.881, 0.403, 2.112 * s, 0.014, 0.017, 0.229, chrome)
      p('box', end * 0.638, 0.247, 2.26 * s, 0.23, 0.053, 0.043, s < 0 ? 0xa6261c : 0xbab49d)
    }
  }
  p('pole', 0.511, 0.194, -2.137, 0.084, 0.377, 0.084, 0x8b8582, 0, 0, half)
  p('pole', 0.511, 0.194, -2.331, 0.069, 0.019, 0.069, black, 0, 0, half)
  p('round', 0, front, 2.231, 0.707, 0.201, 0.072, black)
  for (let i = 0; i < 4; i++) p('nickel', 0, front - 0.075 + i * 0.05, 2.272, 0.629, 0.009, 0.008, chrome)
  p('tyre', 0, front, 2.279, 0.117, 0.033, 0.117, 0x22242d, 0, 0, half)
  p('nickelCap', 0, front, 2.299, 0.083, 0.013, 0.083, chrome, 0, 0, half)
  p('box', 0, 0.635, -2.23, 0.687, 0.162, 0.044, sport ? black : 0x302e32)
  p('nickel', 0, 0.682, -2.257, 0.611, 0.013, 0.009, chrome)
  p('nickel', 0, 0.645, -2.26, 0.119, 0.057, 0.019, chrome)
  p('box', 0, 0.644, -2.273, 0.093, 0.037, 0.011, black)
  for (const s of sides) {
    p('nickel', s * 0.327, 0.64, -2.255, 0.015, 0.123, 0.009, 0x796c5e)
    p('box', s * 0.68, 0.436, -2.29, 0.189, 0.023, 0.031, 0x9b261e)
  }
  if (high) {
    p('nickel', 0, 0.994, -2.216, 0.32, 0.042, 0.04, chrome)
    p('box', 0, 0.967, -2.233, 0.24, 0.034, 0.018, black)
  }
  const rake = (body.front - body.top) / (body.roof - body.base)
  for (const s of sides) {
    p(
      'box',
      s * 0.354,
      body.base + 0.106,
      body.front + 0.074 - 0.067 * rake,
      0.557,
      0.015,
      0.016,
      black,
      0.069 * s,
      0.027,
    )
    p(
      'box',
      s * 0.29,
      body.base + 0.074,
      body.front + 0.062 - 0.039 * rake,
      0.335,
      0.014,
      0.02,
      rubber,
      -0.114,
      0.094,
    )
  }
  if (!pickup) {
    const h = body.roof - 0.079
    const z = body.back + (body.rear - body.back) * 0.14 - 0.047
    p('round', 0, h, z + 0.034, 0.366, 0.073, 0.078, black)
    p('glow', 0, h, z - 0.012, 0.29, 0.026, 0.013, brake ? 0xff371d : 0x7d171a)
  }
}

export function auto(
  p,
  rolling,
  sign,
  style,
  color,
  plate,
  brake,
  condition,
  spin,
  alloy,
  reverse,
  pose,
  far = false,
  occupied = pose?.occupied,
) {
  const id = Object.hasOwn(shells, style) ? style : 'sedan'
  const body = shells[id]
  const { r, track, base } = body
  const sport = id === 'coupe'
  const police = style === 'police',
    taxi = style === 'taxi'
  for (const [j, w] of [3.61, 2.725, 2.553].entries())
    p('shade', 0, 0.022 + 0.001 * j, 0, w, w * 1.932, 1, 0x080719, 0, 0, -half)
  p('box', 0, 0.295, 0, 1.233, 0.197, 4.352, 0x19191b)
  const door = pose?.door?.open > 0.0001 ? pose.door : null
  const suffix = door?.side === 1 ? 'L' : 'R'
  const open = door ? 'open' + suffix : ''
  const paint = (emit, suffix) => {
    emit('press_' + id + suffix, 0, 0, 0, 1, 1, 1, color)
    emit('seal_' + id + suffix, 0, 0, 0, 1, 1, 1, 0xffffff)
    emit('tint_' + id + suffix, 0, 0, 0, 1, 1, 1, 0x142536)
  }
  paint(p, open)
  if (door) {
    paint(swingPanel(p, door), 'leaf' + suffix)
    doorCard(p, door, id, body, color)
  }
  if (far) {
    // Carry the illuminated grille and bumper into the traffic LOD.
    p('box', 0, 0.594, 2.235, 0.744, 0.207, 0.05, black)
    for (const y of [0.533, 0.59, 0.647]) p('box', 0, y, 2.265, 0.697, 0.012, 0.012, chrome)
    p('box', 0, 0.39, 2.301, 1.68, 0.023, 0.015, chrome)
    p('box', 0, 0.34, 2.306, 0.451, 0.109, 0.016, 0x989ca8)
    for (const s of sides) {
      p('box', s * 1.001, 1.012, 0.643, 0.15, 0.114, 0.202, black)
      p('box', s * 0.814, 0.597, 2.22, 0.073, 0.156, 0.053, 0xda8533)
    }
    // The camera can no longer resolve cabin hardware and individual spokes.
    p('box', 0, base + 0.039, (body.front + body.rear) * 0.5, 1.65, 0.054, body.front - body.rear, black)
    for (const s of sides) {
      p('box', 0, 0.37, s * 2.186, 1.762, 0.203, 0.215, rubber)
      for (const end of sides) {
        rolling('tyre', s * 0.809, r, track * end, r * 2, 0.221, r * 2, rubber, 0, half)
        rolling('pole', s * 0.921, r, track * end, r * 1.21, 0.017, r * 1.21, chrome, 0, half)
      }
      p('glow', s * 0.597, 0.641, -2.223, 0.39, 0.177, 0.041, brake ? 0xff290d : 0xb42c1b)
      p('glow', s * 0.576, 0.592, 2.219, 0.39, 0.166, 0.043, 0xffeabc)
      p('halo', s * 0.572, 0.589, 2.267, 1.07, 0.94, 1, 0xffbd74)
      p('pool', s * 0.64, 0.021, 4.43, 2.47, 6.62, 1, 0xffae48, -s * 0.066, 0, -half)
    }
    if (id === 'pickup') p('box', 0, 1.167, -1.206, 1.411, 0.355, 1.531, 0x5e4437)
    if (sport) wing(p, color)
    if (id === 'wagon') rack(p, body)
    if (taxi) p('box', 0, 1.612, -0.264, 0.568, 0.171, 0.225, 0xffc916)
    return
  }
  interior(p, body, id, occupied, pose?.steer || 0, door)
  fascia(p, body, id, color, brake)
  for (const s of sides) {
    for (const end of sides) {
      axle(rolling, track * end, s, 0.812, r, spin, alloy || sport, end === 1 ? pose?.steer : 0)
      p('shade', s * 0.761, 0.033, track * end, 0.844, 1.284, 1, 0x060917, 0, 0, -half)
    }
    const sideTrim = doorTrim(p, door, s, id)
    doors(sideTrim, s, body, id, color)
    lamps(p, s, body, id, brake, reverse, condition)
    sign(
      p,
      police ? '松 A·0196' : taxi ? '松 A·1966' : plate || '松 A·7093',
      0,
      0.335,
      s * 2.332,
      0.46,
      0.138,
      police ? '#e6e7e4' : '#15478b',
      police ? '#17262c' : '#fffefa',
      s === 1 ? 0 : Math.PI,
    )
    if (taxi) {
      sideTrim('box', s * 0.921, 0.592, -0.046, 0.014, 0.087, 1.929, black)
      for (let i = 0; i < 15; i++)
        sideTrim(
          'box',
          s * 0.933,
          0.592 + ((i % 2) - 0.5) * 0.041,
          i * 0.124 - 0.917,
          0.012,
          0.041,
          0.115,
          0xf4dfbe,
        )
      sign(sideTrim, '出租', s * 0.927, 0.729, 0.344, 0.376, 0.121, '#186052', '#fff3be', s * half)
      sign(p, 'TAXI', 0, 1.611, -0.264 + s * 0.124, 0.517, 0.146, '#ffdf5b', '#251c18', s === 1 ? 0 : Math.PI)
    }
  }
  if (taxi) p('round', 0, 1.609, -0.264, 0.581, 0.197, 0.238, 0xffc619)
  if (id === 'wagon') rack(p, body)
  if (sport) wing(p, color)
  if (id === 'pickup') bed(p, color)
  if (condition < 92) {
    for (const s of sides)
      for (let j = 0; j < 4; j++)
        p(
          'box',
          s * 0.913,
          base - 0.116 + j * 0.019,
          -0.47,
          0.012,
          0.008,
          0.537 - j * 0.094,
          0xad9990,
          0,
          0,
          0.054,
        )
    if (condition < 45) p('box', 0, 0.245, 2.343, 1.713, 0.092, 0.073, black, 0.052, 0.082)
  }
}
function rack(p, body) {
  const y = body.roof
  for (const s of sides) {
    for (const z of [-1.63, -0.704, 0.242]) p('round', s * 0.592, y + 0.098, z, 0.087, 0.126, 0.122, black)
    p('round', s * 0.592, y + 0.15, -0.697, 0.057, 0.054, 2.028, rubber)
    p('nickel', s * 0.592, y + 0.178, -0.697, 0.029, 0.011, 1.913, chrome)
    p('round', 0, y + 0.151, -0.69 + s * 0.608, 1.241, 0.045, 0.057, black)
    for (const x of [-0.417, -0.227, 0, 0.227, 0.417])
      p('mirror', x, y + 0.081, -0.697, 0.029, 0.02, 1.873, rubber)
  }
  p('round', 0, 1.535, -1.986, 1.503, 0.052, 0.141, black)
  for (let i = 0; i < 7; i++)
    p('box', 0, 1.026 + 0.057 * i, -2.172 + 0.022 * i, 1.317, 0.004, 0.004, 0x573a24)
  p('round', 0.077, 1.067, -2.179, 0.651, 0.021, 0.025, black, 0, 0.082)
  p('box', 0.138, 1.025, -2.199, 0.377, 0.018, 0.022, black, 0.052, 0.179)
  p('pole', -0.41, 1.69, -1.581, 0.016, 0.323, 0.016, black, 0, 0, -0.471)
  for (const s of sides) {
    p('box', s * 0.713, 0.861, -2.178, 0.013, 0.128, 0.026, 0x3a2526)
    p('nickel', s * 0.482, 0.822, -2.232, 0.203, 0.028, 0.011, chrome)
    for (let j = 0; j < 5; j++)
      p('box', s * (0.414 + j * 0.033), 0.822, -2.241, 0.019, 0.013, 0.011, 0x453b3a)
  }
}
function wing(p, color) {
  for (const s of sides) {
    p('round', 0.552 * s, 0.943, -1.969, 0.061, 0.244, 0.127, black, 0, 0, -0.19)
    if (s < 0) {
      p('pole', 0.511 * s, 0.194, -2.137, 0.087, 0.377, 0.087, 0x8b8582, 0, 0, half)
      p('pole', 0.511 * s, 0.194, -2.331, 0.069, 0.019, 0.069, black, 0, 0, half)
    }
  }
  p('mirror', 0, 1.041, -1.989, 1.717, 0.056, 0.258, color, 0, 0, 0.076)
  p('round', 0, 1.013, -2.082, 1.703, 0.034, 0.083, black)
}
function bed(p, color) {
  for (const s of sides) {
    p('round', 0.833 * s, 0.997, -1.214, 0.086, 0.183, 1.862, color)
    p('round', 0.815 * s, 1.091, -1.214, 0.126, 0.051, 1.867, black)
    p('nickel', 0.812 * s, 1.127, -1.214, 0.045, 0.038, 1.853, chrome)
  }
  p('round', 0, 1.044, -2.124, 1.629, 0.103, 0.128, color)
  p('round', 0, 1.106, -2.136, 1.687, 0.048, 0.066, black)
  p('box', 0, 1.051, -1.274, 1.584, 0.092, 1.623, 0x372623)
  for (let j = 0; j < 5; j++) {
    const u = (j < 3 ? j - 1 : j - 3.5) * 0.397,
      y = j < 3 ? 1.258 : 1.512,
      z = -1.213 + (j % 3) * 0.032
    p('pole', u, y, z, 0.322, 1.55, 0.318, j % 2 ? 0x4a3024 : 0x70503d, 0, 0, half)
    for (const [r, c, i] of [
      [0.279, 0xc99965, 0],
      [0.187, 0xa97746, 1],
      [0.135, 0xbf8f52, 2],
    ])
      p('pole', u, y, z - 0.779 - 0.006 * i, r, 0.008, r, c, 0, 0, half)
  }
  for (const s of sides) {
    const z = -1.211 + s * 0.44
    p('box', 0, 1.681, z, 0.812, 0.023, 0.044, 0xc2a77a)
    for (const end of sides) p('box', 0.574 * end, 1.379, z, 0.036, 0.701, 0.044, 0xc2a77a, 0, end * 0.52)
  }
}
