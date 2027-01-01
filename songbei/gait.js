// Source frame ranges, licence and retargeting notes live in GAIT.md.
// All tables store millimetres, milliradians or 1/1000 of a unit weight.
import { amble, jog } from './strideData.js'
import { walk, sprint, jab, cross, hook, draw, recoil, front, back } from './gaitData.js'

export function sampleGait(step, run, side) {
  // The footfall sound and the distance accumulator use the same clock.
  const phase = step / (2 * Math.PI) - 0.25
  const sample = (phase - Math.floor(phase)) * walk.length
  const i = Math.min(walk.length - 1, Math.floor(sample))
  const j = (i + 1) % walk.length
  const t = sample - i
  const mix = Math.min(1, Math.max(run, 0))
  const base = side < 0 ? 7 : 0
  // Periodic tangents keep wrists, shoulders and hip rotation moving
  // through sample boundaries. Leave planted travel on the distance clock.
  const prev = (i + walk.length - 1) % walk.length,
    next = (j + 1) % walk.length
  const u = 1 - t,
    f = u * u * (1 + 2 * t),
    h = 0.5 * t * u
  function curve(data, k) {
    const a = data[i][k],
      b = data[j][k]
    return a * f + b * (1 - f) + h * (u * (b - data[prev][k]) - t * (data[next][k] - a))
  }
  const contact = (sample + (side < 0 ? walk.length / 2 : 0)) % walk.length
  function read(k) {
    const fixed = k === base + 2
    const a = fixed && contact < 18 ? walk[i][k] * u + walk[j][k] * t : curve(walk, k)
    const b = fixed && contact < 8 ? sprint[i][k] * u + sprint[j][k] * t : curve(sprint, k)
    return (a + (b - a) * mix) * 0.001
  }
  const track = (k) => {
    const a = curve(amble, k)
    const b = curve(jog, k)
    return (a + (b - a) * mix) * 0.001
  }
  // Retain the old heel clock so that footsteps, snow prints and sound agree.
  const arm = side < 0 ? 9 : 5
  const armX = side * (0.068 - mix * 0.038) + track(arm) * 0.66
  const armY = -0.552 + mix * 0.198 + track(arm + 1)
  const armZ = 0.041 + mix * 0.126 + track(arm + 2) * 1.45
  const scale = Math.min(1, 0.58 / Math.hypot(armX, armY, armZ))
  return {
    x: read(base),
    y: Math.max(0, 0.53 * read(base + 1) + 0.47 * track(arm + 3)),
    z: read(base + 2),
    toe: read(base + 3),
    armX: 0.63 * read(base + 4) + 0.37 * scale * armX,
    armY: 0.63 * read(base + 5) + 0.37 * scale * armY,
    armZ: 0.63 * read(base + 6) + 0.37 * scale * armZ,
    bob: 0.27 * read(14) + 0.73 * track(0),
    sway: 0.55 * read(15) + 0.45 * track(1),
    pelvis: track(2),
    twist: 0.39 * read(16) + 0.61 * track(3),
    bank: track(4),
  }
}

// These ratios are handedness-independent. The target solver in humanPose
// mirrors the attacking shoulder and glove to match the chosen side.
export function samplePunch(move, phase) {
  const clip = move === 'hook' ? hook : move === 'cross' ? cross : jab
  const sample = Math.min(1, Math.max(0, phase)) * (clip.length - 1)
  const i = Math.min(clip.length - 2, Math.floor(sample))
  const t = sample - i
  const a = clip[i],
    b = clip[i + 1]
  return {
    extension: (a[0] + (b[0] - a[0]) * t) * 0.001,
    turn: (a[1] + (b[1] - a[1]) * t) * 0.001,
  }
}

function sample(clip, phase) {
  const t = Math.max(0, Math.min(phase, 1)) * (clip.length - 1)
  const i = Math.min(clip.length - 2, Math.floor(t))
  return (clip[i] + (clip[i + 1] - clip[i]) * (t - i)) * 0.001
}
export const sampleDraw = (phase) => sample(draw, phase)
export const sampleRecoil = (phase) => sample(recoil, phase)
export function sampleLeap(phase) {
  return { front: sample(front, phase), back: sample(back, phase) }
}
