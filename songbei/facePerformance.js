import frames from './capture.json' with { type: 'json' }

// Keep the operator's timing but remove resting bias and extreme calibration
// poses. Cross-fade the loop instead of cutting to the first sample.
const clamp = (v, lo = -1, hi = 1) => Math.max(lo, Math.min(v, hi))
const nibble = (x) => Math.round(clamp(x) * 7) + 8
const mix = (a, b, t) => a + (b - a) * t
export function facePerformance(t, v, acting, focus) {
  const clock = acting?.captureTime ?? t
  const f = (Math.max(0, clock) * (23 + (v % 5)) + v * 61) % (frames.length - 14)
  const n = Math.floor(f),
    a = f - n
  const at = (k) => {
    const raw = (i) => mix(frames[i][k], frames[i + 1][k], a)
    return n < 13 ? mix(raw(n + frames.length - 14), raw(n), f / 13) : raw(n)
  }
  const stress = focus || acting?.mood === 1 || acting?.mood === 4
  const lift = acting?.mood === 3 || acting?.mood === 6
  const intensity = acting?.emphasis ?? 0
  // Shift attention on a short saccade, then fixate. Dialogue uses
  // the scene partner as its target instead of sweeping the street.
  const attention = (clock + v * 1.73) % 6.7
  const hold = (beat, span) =>
    0.5 * (Math.tanh((attention - beat) * 24) - Math.tanh((attention - beat - span) * 16))
  const glance = hold(1.45, 0.91) - hold(4.28, 0.46)
  const gaze = focus ? 0 : clamp(((at(2) + 8) / 29 + 0.41 * glance) * (acting?.speaking ? 0.36 : 1))
  const pitch = focus ? 0 : clamp((at(4) + 42) / 22 - 0.2) * (acting?.speaking ? 0.34 : 1)
  // A wrinkled nose lifts the upper cheek. Keep the capture's unilateral
  // squint out of the full-blink channel, or the other eye closes with it.
  const wrinkle = clamp((at(11) - 11) / 30)
  const lidBias = clamp(at(10) / 61)
  const cheek = clamp(
    (at(5) - 10) / 37 + 0.21 * wrinkle + 0.22 * intensity + (lift ? 0.18 : stress ? 0.08 : 0),
  )
  const raised = clamp((0.48 * at(6)) / 73 + intensity * 0.16 + (lift ? 0.44 : stress ? -0.19 : 0.06))
  const chin = clamp(at(7) * 0.004 + (acting?.jaw || 0) * 0.35 + Math.sin(0.7 * clock + v) * 0.16)
  const seal = clamp((at(9) - 5) / 27 + (stress ? 0.23 : 0))
  const asym = clamp((at(8) - 1) * 0.18 + 0.23 * Math.sin(v + 1.41 * clock))
  return {
    blink: clamp((at(0) - 19) / 24, 0, 1),
    // Each of the three colour floats has spare precision for two 4-bit channels.
    extra:
      (nibble(pitch) * 16 + nibble(gaze)) * 65536 +
      (nibble(raised) * 16 + nibble(cheek)) * 256 +
      (nibble(chin) * 16 + nibble(0.54 * asym + 0.23 * seal + 0.66 * lidBias)),
  }
}

// Separated look, weight shift and shoulder response. A glance holds for
// a moment and the head follows the eyes, rather than swinging like a pendulum.
export function posture(t, id) {
  const phase = t + id * 1.47,
    u = phase % 9.7
  const beat = (where, span) => Math.exp(-(((u - where) / span) ** 4))
  const side = id % 2 ? 1 : -1
  return {
    glance: side * (0.239 * beat(2.47, 0.69) - 0.128 * beat(6.28, 0.46)) + 0.024 * Math.sin(phase * 2.23),
    drop: 0.092 * beat(6.03, 0.49) + 0.012 * Math.sin(phase * 1.76),
    settle: Math.tanh(3 * Math.sin(phase * 0.621)) * 0.025,
    shrug: 0.016 * beat(2.73, 0.59) - 0.017 * beat(6.52, 0.34),
  }
}
