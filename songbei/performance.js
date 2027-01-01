import { walkCarry, runCarry, jabArc, crossArc, hookArc } from './carryData.js'
import { streetWalk, slowWalk, streetRun, easyRun } from './weightData.js'
import { regular, relaxed, pace, sprint } from './reachData.js'

// Shoulder breadth, upper and lower arm, walk take mix, sprint take mix,
// pelvis travel, rib-cage rotation. Indexed in cast order, not NPC number.
export const rigs = [
  [0.196, 0.302, 0.285, 0.56, 0.32, 0.92, 1.02],
  [0.206, 0.307, 0.281, 0.14, 0.72, 0.83, 0.84],
  [0.192, 0.311, 0.291, 0.82, 0.54, 1.06, 1.13],
  [0.178, 0.288, 0.275, 0.27, 0.36, 1.06, 0.86],
  [0.181, 0.294, 0.271, 0.46, 0.23, 1.14, 0.99],
  [0.203, 0.309, 0.284, 0.71, 0.87, 1.05, 1.12],
  [0.191, 0.295, 0.279, 0.08, 0.15, 0.73, 0.74],
  [0.185, 0.298, 0.278, 0.49, 0.67, 1.11, 1.08],
]
import { brisk, dash, sit, stand, settle } from './performanceData.js'

function track(data, f, loop = false) {
  const t = loop ? (f - Math.floor(f)) * data.length : Math.min(1, Math.max(0, f)) * (data.length - 1)
  const i = Math.floor(t),
    j = (i + 1) % data.length
  return (k) => (data[i][k] + (data[j][k] - data[i][k]) * (t - i)) * 0.001
}

// The heel clock controls world travel. Shoulder and hand motion follow
// the second capture, with softer weight changes on the smaller frames.
export function strideLayer(g, step, run, side, id) {
  const t = step / (2 * Math.PI) - 0.25
  const walk = track(brisk, t, true),
    fast = track(dash, t, true)
  const k = side > 0 ? 3 : 7
  const [, arm, forearm, walkMix, runMix, travel, rotation] = rigs[id % rigs.length]
  const read = (i) => walk(i) * (1 - run) + fast(i) * run
  // Keep pelvis and ribcage on the same take as the arm tracks.
  // Each actor moves between a relaxed and a brisk transfer of weight.
  const w = track(streetWalk, t, true),
    r = track(slowWalk, t, true),
    j = track(streetRun, t, true),
    e = track(easyRun, t, true)
  const stroke = (i) =>
    (w(i) * (1 - walkMix) + r(i) * walkMix) * (1 - run) + (j(i) * (1 - runMix) + e(i) * runMix) * run
  // Scapulae slide relative to the rib cage. Sample both sides at the
  // same clock position to retain the actor's asymmetry as speed changes.
  const loose = track(walkCarry, t, true)
  const hard = track(runCarry, t, true)
  const carry = (i) => loose(i) * (1 - run) + hard(i) * run
  const shoulder = side > 0 ? 7 : 14
  const clavicle = side > 0 ? 4 : 5
  g.reach = carry(clavicle) * 0.69
  g.headBank = -0.69 * carry(0)
  g.headOffset = 0.57 * carry(8)
  g.lean = 0.4 * read(0) + 0.6 * stroke(5)
  g.nod = 0.32 * read(1) + 0.42 * stroke(6) + 0.34 * carry(1)
  g.shoulder = 0.21 * read(k) + 0.62 * stroke(shoulder) + 0.32 * carry(clavicle + 2)
  g.sway = (0.38 * g.sway + 0.62 * stroke(0)) * travel
  g.pelvis = (0.31 * g.pelvis + 0.51 * stroke(2) + 0.18 * carry(3)) * rotation
  g.twist = (0.38 * g.twist + 0.6 * stroke(3) + 0.2 * carry(2)) * rotation
  g.bank = 0.32 * g.bank + 0.68 * stroke(4)
  g.bob = 0.31 * g.bob + 0.17 * read(2) + 0.52 * stroke(1)
  // Reconstruct each wrist from the recorded segment directions. All four
  // takes start on the same right footfall, including their elbow poles.
  const a = track(regular, t, true),
    b = track(relaxed, t, true),
    c = track(pace, t, true),
    d = track(sprint, t, true)
  function reach(axis) {
    const i = (side > 0 ? 0 : 6) + axis
    const base =
      (a(i) * (1 - walkMix) + b(i) * walkMix) * (1 - run) + (c(i) * (1 - runMix) + d(i) * runMix) * run
    return 0.45 * base + 0.55 * stroke(shoulder + 1 + axis)
  }
  const y = arm * reach(1) + forearm * reach(4)
  const z = arm * reach(2) + forearm * reach(5)
  const clearance = 0.069 + 0.012 * run
  const x =
    side * (clearance + 0.24 * side * (arm * reach(0) + forearm * reach(3)) - 0.16 * Math.max(0, z - 0.12))
  const scale = Math.min(1, 0.579 / Math.hypot(x, y, z))
  g.elbow = reach(2) * arm
  g.poleY = reach(1)
  g.poleX = reach(0)
  g.armX = x * scale
  g.armY = y * scale
  g.armZ = z * scale
  return g
}

export function carTransfer(enter, phase) {
  const read = track(enter ? sit : stand, (phase - 0.314) / 0.577)
  return { weight: read(0), fold: read(1), handLift: read(2), handPush: read(3) }
}
export function shotLayer(kick) {
  const read = track(settle, 1 - kick)
  return { lift: read(0), drift: read(1), elbow: read(2), shoulder: read(3) }
}

// These are offsets from the guard-to-contact line, in metres. The
// corresponding glove passes through the existing hit frame at t=.45.
export function punchArc(move, phase) {
  const take = track(move === 'jab' ? jabArc : move === 'cross' ? crossArc : hookArc, phase)
  return {
    lateral: 0.61 * take(0),
    lift: 0.4 * take(1),
    elbow: 1.56 * take(2),
    cover: 0.55 * take(3),
    parry: 0.46 * take(4),
    slip: 0.64 * take(5),
    dip: 0.71 * take(6),
  }
}
