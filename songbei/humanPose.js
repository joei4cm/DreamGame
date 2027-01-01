// Joint positions in metres, +Z is forward. Solve an elbow or knee along the
// plane specified by its bend direction, including when limbs cross the body.
import { punchArc } from './performance.js'
import { explain } from './shopTake.js'
import * as T from 'three'
import { samplePunch, sampleGait, sampleDraw, sampleLeap } from './gait.js'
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

export function joint(a, b, dir, len, knee = false, distal = len) {
  const vx = b[0] - a[0],
    vy = b[1] - a[1],
    vz = b[2] - a[2]
  const length = hypot(vx, vy, vz)
  const u = (dir[0] * vx + dir[1] * vy + dir[2] * vz) / max(0.00001, length ** 2)
  const x = dir[0] - u * vx,
    y = dir[1] - u * vy,
    z = dir[2] - u * vz
  // A hard clamp at full extension amplifies millimetres of ankle travel
  // into a visible knee snap. Join the straight and bent solutions with
  // a quadratic tangent on both sides. Preserve exact elbow IK.
  // The elbow lies at the intersection of spheres centred on the
  // shoulder and wrist. The upper arm is longer for most of this cast.
  const midpoint = 0.5 + (len ** 2 - distal ** 2) / max(0.00001, 2 * length ** 2)
  const offset = len ** 2 - length ** 2 * midpoint ** 2
  const zone = 0.005
  const span =
    knee && abs(offset) < zone
      ? 0.00016 + (offset + zone) ** 2 / (4 * zone)
      : knee
        ? 0.00016 + max(0, offset)
        : max(0.00016, offset)
  const bend = Math.sqrt(span) / max(0.0001, hypot(x, y, z))
  return [a[0] + vx * midpoint + x * bend, a[1] + vy * midpoint + y * bend, a[2] + vz * midpoint + z * bend]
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

const mix = (a, b, u) => a + (b - a) * u
const blend = (a, b, u) => a.map((x, i) => mix(x, b[i], u))
export function ease(a, b, t) {
  const u = min(1, max(0, (t - a) / (b - a)))
  return u * u * (3 - 2 * u)
}

// Presentation-only. Keep save data and hit detection independent of render rate.
// Firing cancels the raise so the muzzle is always aligned on the first shot.
const raises = new WeakMap()
export function aimWeight(actor, time, aiming) {
  if (!actor?.block) return +aiming
  if (!aiming) {
    raises.delete(actor)
    return 0
  }
  if (actor.arms.kick || time <= 0) raises.set(actor, time - 1)
  const since = raises.get(actor)
  if (since == null || time < since) raises.set(actor, time)
  return sampleDraw((time - raises.get(actor)) / 0.31)
}

// Spring forward from a staggered guard, then recover through the back leg.
// Shoulder rotation must lead the glove. The contact frame is shared with
// the damage check, independent of the clip length or the rendering rate.
export function boxingPose(action) {
  if (!action) return null
  const { move, side = 1, phase = 0 } = action
  const hook = move === 'hook',
    cross = move === 'cross'
  const throwing = hook || cross || move === 'jab'
  const { extension, turn } = throwing ? samplePunch(move, phase, side) : { extension: 0, turn: 0 }
  const arc = throwing ? punchArc(move, phase) : null
  const block = move === 'block' ? 1 : 0
  const load =
    move === 'windup'
      ? ease(0, 0.6, phase)
      : throwing
        ? ease(0, 0.08, phase) * (1 - ease(0.08, 0.24, phase)) * 0.32
        : 0
  const hit = move === 'hit' ? ease(0, 0.32, phase) * (1 - ease(0.32, 1, phase)) : 0
  return {
    side,
    hook,
    arc,
    cross,
    extension,
    turn,
    block,
    load,
    hit,
    sway: side * (0.046 * turn + 0.07 * load - 0.05 * hit),
    depth: 0.088 * turn - 0.084 * load - 0.062 * hit,
    drop: -0.091 + 0.021 * turn - 0.04 * load - 0.026 * block - 0.06 * hit,
    twist:
      mix(0.147, -side * (hook ? 0.907 : cross ? 0.771 : 0.549), turn) + side * (0.48 * load + 0.373 * hit),
    lean: 0.127 + 0.129 * turn - 0.416 * hit + 0.115 * block,
  }
}
function boxingArm(s, box, shoulder) {
  const { side, hook, extension, block, hit, load } = box
  const fist = s === side
  const raised = block + (!fist ? extension * 0.45 : 0)
  const guard = [
    s * (0.148 - 0.046 * raised + 0.132 * hit),
    shoulder[1] + 0.109 + 0.092 * raised - 0.163 * hit,
    0.31 + 0.032 * s - 0.103 * hit,
  ]
  if (!fist) {
    guard[1] += box.arc?.cover || 0
    guard[2] += box.arc?.parry || 0
    return guard
  }
  const wind = [s * 0.344, shoulder[1] + 0.038, 0.129]
  const strike = [
    s * (0.012 + 0.26 * (hook ? 1 - extension : 0)),
    1.43 + (hook ? 0.018 : 0.043) * extension,
    hook ? 0.849 : 0.947,
  ]
  const wrist = blend(blend(guard, wind, load), strike, extension)
  if (box.arc) {
    wrist[0] += s * box.arc.lateral
    wrist[1] += box.arc.lift
  }
  return wrist
}

// Capture curves have been retargeted to a forward-facing actor. The last
// stage gives the foot explicit contact constraints for the current action.
export function footPose(
  s,
  step,
  motion,
  run,
  tuck,
  down,
  vault,
  roll,
  skate,
  strafe,
  gait = motion ? sampleGait(step, run, s) : null,
  box,
  ride,
  ready = 0,
  crouch = 0,
) {
  let dx = mix(s * (0.105 + 0.053 * ready), gait?.x ?? s * 0.09, motion)
  let dz = mix(s * (0.058 - 0.22 * ready), gait?.z ?? 0, motion)
  let y = (gait?.y ?? 0) * motion
  let toe = (gait?.toe ?? 0) * motion
  let yaw = s * 0.086
  if (motion && !skate && !vault && !ride && !down && !box && !strafe) {
    // Begin rolling off the ball before the rear ankle reaches maximum
    // extension. Match the shorter stance time of the running take.
    const clock = step / (2 * PI) - s * 0.25
    const cycle = clock - Math.floor(clock)
    const rise = ease(0.29 - 0.167 * run, 0.477 - 0.172 * run, cycle)
    const fall = 1 - ease(0.48 - 0.162 * run, 0.652 - 0.139 * run, cycle)
    toe += motion * (1 - ready) * (1 - tuck) * (1 - crouch) * (0.336 - 0.168 * run) * rise * fall
  }
  if (skate) {
    dx = s * (0.121 + 0.334 * motion * (0.5 + 0.5 * sin(step + (s < 0 ? PI : 0))))
    y *= 0.44
    dz *= 0.76
    toe *= 0.42
    yaw = s * 0.241
  }
  if (strafe) {
    dx += dz * sin(strafe)
    dz *= cos(strafe)
    yaw += 0.35 * sin(strafe)
  }
  if (tuck) {
    y = mix(y, s > 0 ? 0.321 : 0.167, tuck)
    dz = mix(dz, s * 0.26, tuck)
    toe = mix(toe, s > 0 ? 0.132 : 0.86, tuck)
  }
  if (vault) {
    const first = s !== vault.side
    const t = vault.phase
    const through = ease(first ? 0.055 : 0.143, first ? 0.41 : 0.56, t)
    const release = ease(first ? 0.64 : 0.72, first ? 0.946 : 0.994, t)
    // Preserve the lead/trail delay of a captured obstacle run while
    // reserving enough clearance for barriers of different heights.
    const leap = sampleLeap(t)
    const bend = mix(through * (1 - release), first ? leap.front : leap.back, 0.235)
    dx = mix(dx, -0.41 * vault.side + 0.104 * s, roll)
    dz = mix(dz, (first ? 0.346 : -0.137) + 0.34 * (t - 0.5), roll)
    y = mix(y, first ? 0.54 : 0.456, bend)
    toe = mix(toe, first ? -0.099 : 0.731, bend)
    yaw -= 0.54 * roll * vault.side
  } else if (ride) {
    const outside = s === ride.side
    const weight = ease(outside ? 0.5 : 0.322, outside ? 0.849 : 0.696, ride.phase)
    const stepOver = sin(PI * weight)
    dx = mix(dx, s * 0.121, weight) + 0.074 * s * stepOver
    dz = mix(dz, 0.535 - 0.045 * s, weight)
    const floor = max(0.295, ride.height - 0.47)
    y = mix(y, floor, weight) + (outside ? 0.201 : 0.153) * stepOver
    toe = -0.154 * weight + (outside ? 0.19 : -0.15) * stepOver
    yaw += s * 0.28 * stepOver
  } else if (box) {
    const push = s === box.side ? box.turn : 0
    const stance = 1 - 0.78 * motion
    dx += s * 0.073 * stance
    dz += (-0.274 * s + 0.052 * box.turn) * stance
    yaw += s * 0.289 * push
    toe += 0.21 * push
  }
  if (crouch) {
    dx += s * 0.049 * crouch
    yaw += s * 0.18 * crouch
  }
  if (down) {
    y = 0
    dx = s * 0.18
    dz = 0.627 + s * 0.113
    toe = -0.54
  }
  // Keep the boot floor above pavement while pivoting at heel or toe.
  y = max(0, y, sin(toe) * 0.222, -sin(toe) * 0.093)
  return { toe, ankle: [dx, y + 0.102, dz], heel: [dx, y, dz], roll, yaw }
}

export function armPose(
  s,
  gesture,
  time,
  step,
  walk,
  run,
  tuck,
  down,
  vault,
  aim,
  shoulder,
  gait,
  box,
  ride,
  acting,
  prop,
  brace = 0,
  landing = 0,
  rig,
) {
  const t = time
  const offset = [
    s * (0.066 + 0.009 * cos(t * 0.57 + s)),
    -0.573 + 0.004 * cos(t * 1.8 + s) + s * 0.003,
    0.078 + 0.026 * sin(t * 0.81 + s) + 0.022 * s,
  ]
  const swing = gait ? [gait.armX, gait.armY, gait.armZ] : offset
  const airborne = [s * 0.155, -0.257, 0.11 - s * 0.257]
  const arm = blend(blend(offset, swing, walk), airborne, tuck)
  let wrist = arm.map((v, i) => shoulder[i] + v)
  let pole = [s * 0.33, -0.25 + 0.94 * walk * (gait?.elbow || 0), -1]
  if (gait?.poleY != null && !gesture) {
    pole = blend(pole, [0.2 * s + 0.45 * gait.poleX, gait.poleY, gait.elbow * 3.2 - 0.25], walk * 0.78)
  }
  if (aim) {
    wrist = (s > 0 ? aim.grip : aim.support).wrist
    pole = [s * (0.53 + 0.156 * aim.brace), -1, -0.24 - 0.14 * aim.brace]
  } else if (down) {
    wrist = [s * 0.264, 0.169, 0.13]
    pole = [s * 0.4, 0, -1]
  } else if (vault) {
    const plant = s === vault.side
    const t = vault.phase
    const w = ease(0.016, 0.324, t) * (1 - ease(0.684, 0.981, t))
    const goal = plant
      ? [s * 0.332, vault.height - vault.lift + 0.071, vault.reach]
      : [s * 0.691, 1.24 - 0.194 * t, 0.436 - 0.58 * t]
    wrist = blend(wrist, goal, w)
    pole = [s * 0.66, -0.14, -1]
  } else if (ride) {
    const latching = ride.phase > 0.59
    const hand = s === (latching ? ride.side : -ride.side)
    const wheel = [s * 0.154, shoulder[1] - 0.111, 0.461]
    wrist = blend(wrist, wheel, ease(0.23, 0.82, ride.phase))
    if (ride.transfer) {
      wrist[1] += 0.061 * ride.transfer.handLift
      wrist[2] += 0.071 * ride.transfer.handPush
      wrist[0] += s * 0.078 * ride.transfer.fold
    }
    pole = [s * 0.46, -1, -0.37]
    if (hand && ride.reach > 0) {
      // Place the centre of the curled fingers, not the wrist, at the
      // rotating latch. Keep the elbow plane of the ordinary arm solve.
      const grasp = joint(shoulder, ride.handle, pole, 0.311, false, 0.387)
      wrist = blend(wrist, blend(ride.handle, grasp, 0.076 / 0.387), ride.reach)
    }
  } else if (box) {
    wrist = boxingArm(s, box, shoulder)
    const arc = box.side === s && box.arc ? box.arc.elbow : 0
    pole = [s * ((box.hook ? 0.47 + 0.37 * box.extension : 0.24) + arc), -1, -0.17]
  } else
    switch (gesture) {
      case 'call':
        if (s === 1) {
          wrist = [0.126, 1.559 + 0.009 * sin(2 * t), 0.067]
          pole = [0.31, -1, 0.26]
        }
        break
      case 'wave':
        if (s === 1) {
          const lift = acting?.wave ?? 1
          const beat = acting?.beat ?? t
          wrist = blend(wrist, [0.398 + 0.097 * sin(beat * 10), 1.679 + 0.024 * cos(beat * 10), 0.19], lift)
          wrist[0] += 0.106 * Math.sin(PI * lift)
          wrist[2] += 0.194 * Math.sin(PI * lift)
          pole = [0.5, -1, -0.3]
        }
        break
      case 'dine': {
        const { sip, reach = 0, lift = 0, mouth = [0, 1.21, 0.18] } = acting
        if (s > 0) {
          wrist = blend([0.163, 0.827, 0.424], [mouth[0] + 0.044, mouth[1] - 0.079, mouth[2] + 0.083], sip)
          wrist[1] += 0.046 * sin(PI * sip)
        } else {
          wrist = blend([-0.22, 0.869, 0.339], [-0.127, 0.986, 0.479], reach)
          wrist = blend(wrist, [mouth[0] - 0.157, mouth[1] - 0.047, mouth[2] + 0.214], lift)
        }
        pole = [s * 0.57, -1, -0.1]
        break
      }
      case 'talk': {
        const cursor = (t * 24) % explain.length,
          i = Math.floor(cursor),
          k = s > 0 ? 0 : 3
        const channel = (j) =>
          mix(explain[i][k + j], explain[(i + 1) % explain.length][k + j], cursor - i) * 0.001
        const beat = acting?.emphasis ?? 0.28
        const age = acting?.beat
        const energy =
          age == null || acting.speaking
            ? 1
            : ease(0, 0.39, age) * (1 - ease(2.27, 2.985, age)) * (0.67 + 0.23 * cos(age * 4.21 + s * 1.6))
        wrist = blend(
          wrist,
          [
            s * (0.205 + 0.5 * Math.abs(channel(0))),
            1.21 + 0.69 * channel(1) + beat * 0.052,
            0.212 + 0.6 * Math.abs(channel(2)) + 0.047 * beat,
          ],
          energy,
        )
        break
      }
      case 'evidence': {
        const reach = 0.5 + 0.5 * sin(t * 1.65)
        wrist = [s * 0.204, 1.131 + reach * 0.049, 0.315 + reach * 0.085]
        pole = [s * 0.44, -0.86, -0.24]
        break
      }
      case 'carry':
        wrist = [s * 0.238, 1.013, 0.376]
        break
      case 'read':
        wrist = [s * 0.215, 1.185, 0.38]
        break
      case 'camera':
        wrist = [s * 0.109, 1.51, 0.296]
        pole = [s * 0.57, -1, -0.18]
        break
      case 'shiver':
        wrist = [-s * 0.184, 1.316 + 0.014 * sin(22 * t + s), 0.202 + 0.02 * s]
        break
      case 'work':
        wrist = [s * 0.099, s > 0 ? 1.112 : 1.055, 0.334]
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
  if (prop) wrist = prop.at(...wrist)
  if (acting?.exchange && !aim && s === (acting.passSide ?? 1)) {
    wrist = blend(wrist, [0.152 * s, 1.164 + 0.016 * sin(2 * t), 0.35], acting.exchange)
    pole = [0.45 * s, -1, -0.3]
  }
  if (acting?.gesture && !aim && !gesture) {
    const beat = acting.gesture,
      forward = s === (acting.gestureSide ?? 1)
    const hand = [
      s * (forward ? 0.163 : 0.214) + 0.032 * sin(t * 3),
      1.14 + (forward ? 0.19 : 0.064) * beat + 0.028 * cos(t * 2 + s),
      0.36 + 0.053 * sin(t * 2),
    ]
    wrist = blend(wrist, hand, Math.min(1, beat * (forward ? 2.35 : 0.93)))
    pole = [s * 0.58, -1, -0.41]
  }
  if (acting?.object && !gesture && !aim && s === 1) {
    const a = acting.present
    wrist = [
      0.18 - 0.077 * a + 0.013 * sin(t * 2.13),
      1.008 + 0.289 * a + 0.013 * cos(2.43 * t),
      0.242 + 0.157 * a,
    ]
    pole = [0.73, -1, -0.43]
  }
  if (acting?.umbrella && s === -1) {
    wrist = [-0.221 - 0.014 * sin(t * 1.87), 1.216 + 0.014 * sin(step * 2) * walk, 0.251]
    pole = [-0.51, -1, -0.26]
  }
  // Crouch into a landing with arms out for balance. A hard stop instead
  // catches the wall with one hand leading, still solving both elbows by IK.
  if (landing) {
    wrist = blend(wrist, [s * 0.439, shoulder[1] - 0.36, shoulder[2] + 0.199 + 0.078 * s], landing)
    pole = blend(pole, [0.6 * s, -0.35, -1], landing)
  }
  if (brace) {
    const weight = brace + s * 0.42 * brace * (1 - brace)
    wrist = blend(wrist, [s * 0.226, 1.327 + 0.064 * s, 0.403], weight)
    pole = blend(pole, [s * 0.78, -1, -0.21], weight)
  }
  const length = hypot(...wrist.map((v, i) => v - shoulder[i]))
  // Keep the captured limb lengths through standing, walking and running.
  // Grips and authored reaches have their own contact targets.
  const natural =
    rig &&
    !gesture &&
    !aim &&
    !box &&
    !down &&
    !vault &&
    !ride &&
    !acting?.umbrella &&
    !acting?.exchange &&
    !acting?.speaking
  const upper = natural ? rig[1] : 0.311
  const lower = natural ? rig[2] : 0.311
  const reach = upper + lower - 0.004
  if (length > reach && !gesture && !aim) wrist = blend(shoulder, wrist, reach / length)
  const elbow = joint(shoulder, wrist, pole, upper, false, lower)
  return { wrist, elbow }
}

export function gestureProps(p, gesture, time) {
  if (gesture === 'call') {
    const y = 1.573 + 0.009 * sin(2 * time)
    p('round', 0.125, y, 0.07, 0.035, 0.194, 0.036, 0x252827, 0, 0, -0.28)
    for (const side of [-1, 1])
      p('ball', 0.109, y + side * 0.086, 0.071 - side * 0.026, 0.053, 0.047, 0.059, 0x141a1c)
  } else if (gesture === 'camera') {
    p('round', 0, 1.558, 0.315, 0.244, 0.134, 0.081, 0x272529)
    p('box', 0, 1.613, 0.316, 0.243, 0.017, 0.084, 0xb9b3a5)
    p('pole', 0, 1.556, 0.394, 0.095, 0.095, 0.095, 0x17171a, 0, 0, Math.PI / 2)
    p('pole', 0, 1.556, 0.446, 0.078, 0.012, 0.078, 0x355173, 0, 0, Math.PI / 2)
  } else if (gesture === 'read') {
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
  } else if (gesture === 'evidence') {
    const reach = 0.5 + 0.5 * sin(time * 1.65)
    const y = 1.194 + reach * 0.049,
      z = 0.315 + reach * 0.085
    p('round', 0, y, z, 0.398, 0.139, 0.259, 0x822924)
    for (const side of [-1, 1]) {
      p('box', 0, y + 0.06 * side, z, 0.401, 0.009, 0.265, 0xa07846)
      p('round', side * 0.142, y + 0.011, z + 0.13, 0.04, 0.052, 0.012, 0xd5a956)
      p('box', side * 0.102, y + 0.086, z, 0.02, 0.048, 0.025, 0x6d5841)
    }
    p('round', 0, y + 0.11, z, 0.22, 0.024, 0.027, 0x49352b)
    p('round', 0, y, z + 0.133, 0.174, 0.083, 0.004, 0xe1c591)
    for (let i = 0; i < 5; i++)
      p('box', -0.05 + 0.029 * i, y - 0.016, z + 0.137, 0.004, 0.038, 0.002, 0x622d20)
  } else if (gesture === 'carry') {
    p('round', 0, 1.105, 0.376, 0.452, 0.294, 0.31, 0xa6703b)
    for (const x of [-0.097, 0.097]) p('box', x, 1.105, 0.377, 0.038, 0.301, 0.316, 0xeadab7)
    p('box', 0.023, 1.147, 0.535, 0.082, 0.071, 0.013, 0xfff0cc)
  } else if (gesture === 'work') {
    p('round', 0, 1.111, 0.37, 0.288, 0.031, 0.026, 0x839090, 0, 0.18)
    p('round', 0.083, 1.126, 0.37, 0.098, 0.039, 0.031, 0x9e3824, 0, 0.18)
    for (const s of [-1, 1])
      p('round', -0.143, 1.085 + s * 0.029, 0.37, 0.066, 0.019, 0.031, 0x99a6a1, 0, 0.18 - 0.31 * s)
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
