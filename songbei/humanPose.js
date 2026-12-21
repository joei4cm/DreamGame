// Joint positions in metres, +Z is forward. Solve an elbow or knee along the
// plane specified by its bend direction, including when limbs cross the body.
import * as T from 'three'
const { sin, cos, hypot, max, min, abs, PI } = Math
const point = new T.Vector3(),
  rot = new T.Euler(0, 0, 0, 'YXZ'),
  q = new T.Quaternion()

export function frame(put, origin, pivot, yaw, roll, pitch) {
  const base = new T.Quaternion().setFromEuler(rot.set(pitch, yaw, roll, 'YXZ'))
  function at(x, y, z) {
    const p = point.set(x - origin[0], y - origin[1], z - origin[2]).applyQuaternion(base)
    return [p.x + pivot[0], p.y + pivot[1], p.z + pivot[2]]
  }
  const emit = (type, x, y, z, w, h, d, c, ry = 0, rz = 0, rx = 0) => {
    const v = at(x, y, z)
    q.setFromEuler(rot.set(rx, ry, rz, 'YXZ')).premultiply(base)
    rot.setFromQuaternion(q, 'YXZ')
    put(type, ...v, w, h, d, c, rot.y, rot.z, rot.x)
  }
  emit.at = at
  return emit
}

export function joint(a, b, dir, len) {
  const vx = b[0] - a[0],
    vy = b[1] - a[1],
    vz = b[2] - a[2]
  const length = hypot(vx, vy, vz)
  const u = (dir[0] * vx + dir[1] * vy + dir[2] * vz) / max(0.00001, length ** 2)
  const x = dir[0] - u * vx,
    y = dir[1] - u * vy,
    z = dir[2] - u * vz
  const bend = Math.sqrt(max(0.00016, len ** 2 - length ** 2 * 0.25)) / max(0.0001, hypot(x, y, z))
  return [a[0] + vx * 0.5 + x * bend, a[1] + vy * 0.5 + y * bend, a[2] + vz * 0.5 + z * bend]
}
export function link(p, part, a, b, w, d, c, pad = 0.083) {
  const x = a[0] - b[0],
    y = a[1] - b[1],
    z = a[2] - b[2]
  const span = hypot(x, y, z)
  // Use a horizontal roll rather than a 180-degree yaw at the bottom of an arc.
  p(
    part,
    (a[0] + b[0]) * 0.5,
    (a[1] + b[1]) * 0.5,
    (a[2] + b[2]) * 0.5,
    w,
    span + pad,
    d,
    c,
    0,
    -Math.atan2(x, hypot(z, y)),
    Math.atan2(z, y),
  )
}

// Alternating stance and swing. A planted sole travels backwards at a constant
// velocity relative to the hip. Takeoff bends the rear ankle before advancing it.
export function footPose(s, step, motion, run, tuck, down, vault, roll, skate, strafe) {
  const cycle = step + (s < 0 ? PI : 0)
  const phase = (((cycle / (2 * PI) + 0.75) % 1) + 1) % 1
  const stance = 0.51 - 0.205 * run
  const inAir = max(0, (phase - stance) / (1 - stance))
  const swing = sin(PI * inAir),
    arc = 0.5 - 0.5 * cos(PI * inAir)
  const stride = 0.381 + 0.077 * run
  const walk = phase < stance ? 1 - (2 * phase) / stance : 2 * arc - 1
  let dx = s * (0.105 - 0.022 * motion + 0.03 * abs(strafe))
  let dz = walk * stride * motion + 0.058 * (1 - motion) * s
  let y = swing * (0.11 + run * (0.225 - 0.139 * walk)) * motion
  let toe = (0.4 + run * 0.62) * swing * (0.55 - 0.72 * walk) * motion
  if (skate) {
    dx = s * (0.121 + 0.334 * motion * (0.5 + 0.5 * sin(cycle)))
    y *= 0.44
    dz *= 0.76
    toe *= 0.42
  }
  if (strafe) {
    dx += dz * sin(strafe)
    dz *= cos(strafe)
  }
  if (tuck) {
    y += (s > 0 ? 0.321 : 0.167) * tuck
    dz = dz * (1 - tuck) + s * 0.26 * tuck
    toe = toe * (1 - tuck) + (s > 0 ? 0.132 : 0.86) * tuck
  }
  if (vault) {
    const leading = s === vault.side
    const steer = sin(PI * vault.phase)
    const weight = steer ** 0.7
    const sweep = (vault.phase - 0.5) * 0.7
    dx += weight * (-0.415 * vault.side + s * 0.017)
    dz += weight * ((leading ? 0.31 : -0.141) + sweep - dz)
    y += weight * ((leading ? 0.492 : 0.387) - y)
    toe += weight * ((leading ? 0.06 : 0.611) - toe)
  }
  if (down) {
    y = 0
    dx = s * 0.18
    dz = 0.627 + s * 0.113
    toe = -0.54
  }
  return { toe, ankle: [dx, y + 0.102, dz], heel: [dx, y + max(0, -toe * 0.08), dz], roll }
}

export function armPose(s, gesture, time, step, walk, run, tuck, down, vault, aim, shoulder) {
  const t = time
  const pump = -s * walk * sin(step + 0.17) * (1 - tuck) - s * tuck * 0.66
  const bend = abs(pump)
  const z = shoulder[2] + 0.075 + 0.029 * sin(t * 0.94 + s) + 0.35 * pump + 0.049 * run
  const x = shoulder[0] + s * (0.048 + 0.016 * cos(t * 0.57 + s) - 0.049 * pump)
  let wrist = [
    x,
    shoulder[1] - 0.538 + 0.112 * bend + 0.182 * run + 0.129 * tuck + 0.012 * cos(t * 1.8 + s),
    z,
  ]
  let pole = [s * 0.33, -0.25, -1]
  if (aim) {
    wrist = aim.at(
      s < 0 ? 0.033 : 0.102,
      aim.y - (s < 0 ? 0.103 : 0.086),
      aim.z + (s < 0 ? (aim.long ? 0.202 : 0.049) : 0),
    )
    pole = [s * 0.53, -1, -0.24]
  } else if (down) {
    wrist = [s * 0.264, 0.169, 0.13]
    pole = [s * 0.4, 0, -1]
  } else if (vault) {
    const contact = s === vault.side
    const w = min(1, sin(PI * vault.phase) * 1.76)
    const goal = contact
      ? [s * 0.332, vault.height - vault.lift + 0.081, vault.reach]
      : [s * 0.723, 1.15, 0.21]
    wrist = wrist.map((v, i) => v + (goal[i] - v) * w)
    pole = [s * 0.56, -0.14, -1]
  } else
    switch (gesture) {
      case 'wave':
        if (s === 1) {
          wrist = [0.442 + 0.12 * sin(7 * t), 1.716 + 0.023 * cos(14 * t), 0.188]
          pole = [0.5, -1, -0.3]
        }
        break
      case 'talk':
        wrist = [
          s * (0.189 + 0.071 * sin(t * 3 + s)),
          1.162 + 0.105 * cos(3 * t + s),
          0.346 + 0.062 * sin(t * 3 + s),
        ]
        break
      case 'carry':
        wrist = [s * 0.238, 1.013, 0.376]
        break
      case 'read':
        wrist = [s * 0.215, 1.185, 0.399]
        break
      case 'shiver':
        wrist = [-s * 0.184, 1.316 + 0.014 * sin(22 * t + s), 0.202 + 0.02 * s]
        break
      case 'work':
        wrist = [s * 0.122, 1.117 + 0.235 * sin(4 * t), 0.451 + 0.055 * cos(4 * t)]
        break
      case 'skate':
        wrist = [s * (0.669 - 0.13 * sin(step)), 1.12 + s * 0.134 * sin(step), s * 0.358 * cos(step)]
        break
      case 'eat':
        wrist =
          s < 0 ? [-0.084, 1.213, 0.329] : [0.07, 1.411 + 0.116 * sin(3 * t), 0.264 - 0.093 * sin(3 * t)]
        break
      case 'fear':
        wrist = [s * 0.151, 1.574 + 0.032 * sin(t * 6 + s), 0.261]
        pole = [s * 0.31, -1, -0.15]
        break
    }
  const elbow = joint(shoulder, wrist, pole, 0.299)
  return { wrist, elbow }
}

export function gestureProps(p, gesture, time) {
  if (gesture === 'read') {
    for (const s of [-1, 1]) {
      p('box', s * 0.118, 1.287, 0.411, 0.239, 0.306, 0.011, 0xe2d5b4, s * 0.204, 0, 0.257)
      for (let j = 0; j < 7; j++)
        p(
          'box',
          s * 0.118,
          1.393 - j * 0.036,
          0.445 - j * 0.009,
          0.178,
          0.009,
          0.012,
          j ? 0x625850 : 0xad3426,
          s * 0.204,
          0,
          0.257,
        )
    }
  } else if (gesture === 'carry') {
    p('round', 0, 1.105, 0.376, 0.452, 0.294, 0.31, 0xa6703b)
    for (const x of [-0.097, 0.097]) p('box', x, 1.105, 0.377, 0.038, 0.301, 0.316, 0xeadab7)
    p('box', 0.023, 1.147, 0.535, 0.082, 0.071, 0.013, 0xfff0cc)
  } else if (gesture === 'eat') {
    p('pole', -0.088, 1.244, 0.315, 0.151, 0.117, 0.151, 0xe4e0c9)
    p('pole', -0.088, 1.303, 0.315, 0.157, 0.016, 0.157, 0x245888)
    p('pole', -0.088, 1.312, 0.315, 0.134, 0.008, 0.134, 0x723515)
    for (const x of [0.057, 0.072])
      p(
        'pole',
        x,
        1.413 + 0.116 * sin(3 * time),
        0.273 - 0.093 * sin(3 * time),
        0.009,
        0.231,
        0.009,
        0xe0b879,
        0,
        -0.44,
        1.47,
      )
  }
}
