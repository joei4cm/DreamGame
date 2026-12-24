// A cycle starts on the right foot. Units are metres and radians.
// Keep the accumulator and the foot solver on the same distance scale.
import { side, back, laden, shoulder } from './stanceData.js'

const { max, min, sin, cos, abs, PI } = Math
const mix = (a, b, t) => a + (b - a) * t
function smooth(lo, hi, x) {
  const t = min(1, max(0, (x - lo) / (hi - lo)))
  return t * t * (3 - 2 * t)
}
export function stepDistance(run, strafe) {
  const lateral = sin(strafe)
  return mix(0.94 + 0.85 * run, 0.728, max(0, -cos(strafe)) ** 2) - 0.32 * lateral * lateral
}

export function shoulderKick(kick) {
  if (!kick) return 0
  const f = (1 - min(1, max(0, kick))) * (shoulder.length - 1)
  const i = Math.floor(f)
  return 0.001 * mix(shoulder[i], shoulder[min(i + 1, shoulder.length - 1)], f - i)
}

function sample(clip, phase) {
  const x = (phase - Math.floor(phase)) * clip.length
  const a = Math.floor(x) % clip.length
  const b = (a + 1) % clip.length
  return (k) => 0.001 * mix(clip[a][k], clip[b][k], x - Math.floor(x))
}

// Adjust the captured swing around flat contact so the foot's horizontal
// motion cancels world travel, including when moving diagonally under aim.
export function directedGait(gait, step, run, s, strafe, carrying) {
  if (abs(strafe) < 0.001 && !carrying) return gait
  const t = step / (2 * PI) - 0.25
  const base = s > 0 ? 0 : 4
  const phase = t + (s < 0 ? 0.5 : 0)
  let q = phase - Math.floor(phase)
  const f = cos(strafe),
    x = sin(strafe)
  const lateral = x * x,
    retreat = max(0, -f) ** 2
  const delta = stepDistance(run, strafe)
  const sideTrack = sample(side, t + (x < 0 ? 0.5 : 0))
  const mirror = x < 0 ? 4 - base : base
  const reverse = sample(back, t)
  const load = carrying ? sample(laden, t) : null
  const right = x < 0 ? -1 : 1
  const plant = mix(0.39, 0.305, lateral)
  if (q > 0.82) q -= 1
  const lock = smooth(-0.118, 0, q) * (1 - smooth(plant, plant + 0.133, q))
  const travel = 2 * delta * (0.5 * plant - q)
  // Interpolate in the travel direction. Reversing the captured forward
  // animation would produce heel-first instead of toe-first backwards steps.
  const pass = (a, k) =>
    mix(mix(load ? load(base + k) : a, reverse(base + k), retreat), sideTrack(mirror + k), lateral)
  const width = 0.097 + delta * plant * abs(x)
  const forward = load ? load(base + 3) * 1.39 : gait.z
  const rz = f * (f < 0 ? -reverse(base + 3) * 1.35 : forward)
  const rx = right * sideTrack(mirror + 2) * 1.52 * abs(x)
  // For one-footed shuffles the leading foot always opens out, never crosses.
  gait.x = s * max(0.081, width + s * mix(rx, travel * x, lock))
  gait.z = mix(rz + sideTrack(mirror + 3) * lateral, travel * f, lock)
  gait.y = pass(gait.y, 0)
  gait.toe = pass(gait.toe, 1) * (1 - 0.8 * lock)
  gait.bob = mix(mix(load ? load(8) : gait.bob, reverse(8), retreat), sideTrack(8), lateral)
  gait.sway = mix(gait.sway, 0.043 * x * sin(t * PI * 2), lateral)
  gait.twist = mix(mix(load ? load(9) : gait.twist, reverse(9), retreat), right * sideTrack(9), lateral)
  if (load) {
    gait.lift = load(10)
    gait.reach = load(11)
  }
  return gait
}
