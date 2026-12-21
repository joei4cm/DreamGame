// Source frame ranges, licence and retargeting notes live in GAIT.md.
// All tables store millimetres, milliradians or 1/1000 of a unit weight.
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
  function read(k) {
    const a = walk[i][k] * (1 - t) + walk[j][k] * t
    const b = sprint[i][k] * (1 - t) + sprint[j][k] * t
    return (a + (b - a) * mix) * 0.001
  }
  return {
    x: read(base),
    y: read(base + 1),
    z: read(base + 2),
    toe: read(base + 3),
    armX: read(base + 4),
    armY: read(base + 5),
    armZ: read(base + 6),
    bob: read(14),
    sway: read(15),
    twist: read(16),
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
