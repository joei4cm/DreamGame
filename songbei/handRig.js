// Render-only constraints. The receiver, stock, loading hand and ammunition
// share a transform. IK finishes at the wrist, behind the centre of the fist.
import { shotLayer } from './performance.js'
import { frame, ease } from './humanPose.js'
const { sin, cos, PI } = Math
const zero = [0, 0, 0]
const between = (a, b, t) => a.map((n, i) => n + (b[i] - n) * t)
const metal = 0x373c41,
  brass = 0xd5ac54,
  dark = 0x1e2022

export function holds(p, arms, ready, kick, crouch, bob, step, walk, fire = shotLayer(arms.kick || 0)) {
  const t = arms.reload || 0
  const long = arms.long
  // Hold open for the loading stroke instead of opening and closing
  // around a single sinusoidal peak.
  const load = ease(0, 0.24, t) * (1 - ease(0.765, 0.985, t))
  const low = 1 - ready
  const sway = (1 - kick) * walk * ready
  const pitch = (arms.pitch || 0) * ready * (1 - load)
  const angle =
    pitch +
    (long ? 0.126 : 0.162) * kick +
    fire.lift * (long ? 0.038 : 0.067) -
    load * (long ? 0.154 : -0.18) -
    low * (long ? 0.42 : 0.89)
  const roll = load * (long ? 0.193 : -0.253) - 0.057 * kick + fire.drift * 0.062 + 0.019 * sin(step) * sway
  const centre = [
    0.08 +
      fire.drift * (long ? 0.008 : 0.016) +
      0.121 * low +
      load * (long ? 0.105 : 0.039) +
      0.012 * sway * sin(step),
    1.38 -
      0.452 * crouch -
      load * (long ? 0.194 : 0.163) +
      0.036 * kick +
      0.012 * fire.lift -
      0.378 * low +
      0.307 * sin(pitch) +
      0.167 * sway * bob,
    0.2 + 0.307 * cos(pitch) - 0.086 * kick - 0.178 * low - load * (long ? 0.066 : 0.123),
  ]
  const gun = frame(p, zero, centre, 0, roll, -angle)
  const tube = long ? frame(p, [0, 0, 0.08], gun.at(0, 0, 0.08), 0, roll, 0.51 * load - angle) : gun
  const hold = long ? tube.at(-0.033, -0.081, 0.182) : gun.at(-0.045, -0.113, 0.041)
  const slot = arms.clips?.coach ? 0.018 : -0.018
  const fix = long ? tube.at(slot, 0, 0.082) : gun.at(0, -0.128, 0.007)
  const lower = long ? tube.at(slot, 0.011, -0.054) : gun.at(0, -0.272, 0.041)
  const pouch = [-0.205, 0.919 - 0.453 * crouch, 0.172]
  const retrieve = ease(0.128, 0.389, t)
  const bring = ease(0.408, 0.681, t)
  const seat = ease(0.681, 0.817, t)
  const back = ease(0.83, 0.993, t)
  const ammo = between(between(pouch, lower, bring), fix, seat)
  ammo[0] -= 0.055 * sin(PI * bring)
  // Curl fingers around the magazine base or brass rim, not over the
  // ejection port. Left hand leaves the front grip to reach the belt.
  const from = between(hold, pouch, retrieve)
  const pad = long ? tube.at(-0.052, 0.018, 0.047) : gun.at(-0.04, -0.184, 0.024)
  const hand = ammo.map((n, i) => n + pad[i] - fix[i])
  const support = between(between(from, hand, ease(0.363, 0.459, t)), hold, back)
  const casingAngle = long ? angle - 0.51 * load : angle + 0.18
  const handTilt = angle - (long ? 0.51 * load : 0)
  const lead = gun.at(0.023, long ? -0.064 : -0.083, long ? -0.044 : -0.015)
  const anchor = (at, pitch, bank) => {
    const f = frame(p, [0, 0, 0.076], at, 0, bank, -pitch)
    return { emit: f, wrist: f.at(0, 0, 0) }
  }
  return {
    brace: fire.elbow,
    grip: anchor(lead, angle, roll),
    support: anchor(support, handTilt - 0.588 * (retrieve - bring), roll + 0.19),
    renderFeed() {
      if (long) {
        // Only the loaded chambers contain rims. The free cartridge
        // travels from the belt into the chamber on this load cycle.
        if (load > 0) {
          if (arms.clips?.coach) shell(tube, -0.018, 0, 0.082)
          if (t >= 0.36) shell(frame(p, zero, ammo, 0, roll, -casingAngle), 0, 0, 0)
        }
      } else {
        if (t < 0.344) {
          const drop = ease(0.116, 0.344, t)
          const old = frame(
            p,
            zero,
            gun.at(-0.034 * drop, -0.128 - 0.374 * drop, 0.007 + 0.08 * drop),
            0,
            roll - drop * 0.84,
            -casingAngle,
          )
          magazine(old)
        }
        if (t >= 0.36) magazine(frame(p, zero, ammo, 0, roll, -casingAngle))
      }
    },
    gun: (type, x, y, z, w, h, d, c, a = 0) => gun(type, x, y, z, w, h, d, c, 0, 0, a),
    tube: (type, x, y, z, w, h, d, c, a = 0) => tube(type, x, y, z, w, h, d, c, 0, 0, a),
  }
}
function shell(put, x, y, z) {
  put('pole', x, y, z, 0.026, 0.052, 0.026, 0xb73829, 0, 0, PI / 2)
  put('pole', x, y, z - 0.031, 0.03, 0.012, 0.03, brass, 0, 0, PI / 2)
}
function magazine(put) {
  put('round', 0, 0, 0, 0.032, 0.126, 0.048, metal)
  put('round', 0, -0.064, 0, 0.044, 0.011, 0.054, dark)
  put('pole', 0, 0.064, 0.002, 0.012, 0.037, 0.012, brass, 0, 0, PI / 2)
}

export function heldProp(p, gesture, gait, step, walk, time) {
  // Parent the moving object AND its hand contact points to this frame.
  if (gesture === 'carry') {
    const a = [0, 1.105, 0.376]
    return frame(
      p,
      a,
      [
        0.018 * walk * sin(step),
        a[1] + (gait?.lift || 0) * walk + 0.004 * sin(time * 2),
        a[2] + (gait?.reach || 0) * walk,
      ],
      (gait?.twist || 0) * 0.33,
      walk * 0.027 * cos(step),
      -0.03,
    )
  }
  if (gesture === 'read') {
    const a = [0, 1.285, 0.412]
    return frame(
      p,
      a,
      [0, a[1] + 0.011 * sin(time * 1.33), a[2] + 0.012 * cos(time * 1.67)],
      0.056 * sin(time),
      0.04 * sin(time * 1.1),
      0.051 * cos(time * 1.22),
    )
  }
  if (gesture === 'camera') {
    const a = [0, 1.556, 0.315]
    return frame(p, a, a, 0.038 * sin(time * 1.1), 0.01 * cos(time), 0.015 * sin(time * 2.2))
  }
  if (gesture === 'work') {
    const a = [0, 1.09, 0.363]
    return frame(p, a, a, 0, -0.12 + 0.59 * sin(3.22 * time), -0.108)
  }
  return null
}

// Wrist and prop share the same palm pivot throughout a witness's hand-off.
export function presentEvidence(put, wrist, acting, time, skin) {
  const amount = acting.present
  const hand = frame(put, zero, wrist, -0.19, 0.12 + 0.075 * sin(1.84 * time), 0.23 * (1 - amount))
  hand('gripL', 0, 0, 0, 1, 1, 1, skin, 0, 0.09, -1.39)
  const card = frame(
    put,
    zero,
    hand.at(-0.039, 0.023, 0.106),
    -0.18,
    -0.115 + 0.055 * sin(2.17 * time),
    -0.07 + 0.12 * (1 - amount),
  )
  if (acting.object === 'tape') {
    card('round', 0, 0, 0, 0.117, 0.076, 0.016, 0x181a20)
    card('box', 0, 0.006, 0.009, 0.105, 0.046, 0.003, 0xe0c8a0)
    card('box', 0, 0.021, 0.011, 0.1, 0.009, 0.001, 0xa03729)
    card('box', 0, 0, 0.011, 0.057, 0.022, 0.002, 0x262627)
    for (const s of [-1, 1]) {
      card('pole', s * 0.026, 0, 0.013, 0.022, 0.003, 0.022, 0x312d2a, 0, 0, PI / 2)
      card('wheel', s * 0.026, 0, 0.015, 0.016, 0.016, 0.005, 0xe6d8bd)
      card('pole', s * 0.044, -0.028, 0.01, 0.004, 0.002, 0.004, brass, 0, 0, PI / 2)
    }
  } else if (acting.object === 'film') {
    card('box', -0.029, 0.006, 0, 0.177, 0.059, 0.002, 0x321f17)
    for (let i = 0; i < 3; i++)
      card('box', -0.081 + i * 0.052, 0.006, 0.002, 0.049, 0.039, 0.002, i === 1 ? 0xac7750 : 0x795448)
    for (const s of [-1, 1])
      for (let i = 0; i < 15; i++)
        card('box', -0.11 + i * 0.0115, 0.006 + s * 0.025, 0.002, 0.006, 0.004, 0.001, 0xefa969)
  } else {
    card('box', 0.012, 0.016, 0, 0.11, 0.135, 0.003, 0xf1d497)
    for (let i = 0; i < 8; i++)
      card(
        'box',
        0.012,
        0.067 - i * 0.012,
        0.002,
        0.089,
        i === 0 ? 0.006 : 0.001,
        0.001,
        i === 0 ? 0x702919 : 0x665b41,
      )
    card('wheel', -0.016, -0.028, 0.004, 0.029, 0.029, 0.005, 0xae2e22)
  }
}
