// Pelvis-relative rotations in milliradians from tools/retarget.py.
// Blend in joint space, leaving grip, defence and camera timing under player control.
import clips from './capture.json' with { type: 'json' }
import { contact, duration } from './motion.js'
function sample(name, phase, loop = true) {
  const frames = clips[name],
    i =
      (loop ? phase - Math.floor(phase) : Math.max(0, Math.min(phase, 1))) *
      (frames.length - (loop ? 0 : 1))
  const lo = Math.floor(i),
    a = frames[lo],
    b = frames[(lo + 1) % frames.length]
  return a.map((x, j) => (x + (b[j] - x) * (i - lo)) * 0.001)
}
const manner = {
  hero: [1, 1, 0.39],
  keeper: [0.87, 0.65, 0.17],
  angel: [0.78, 0.35, 0.75],
  sage: [0.72, 0.64, 0.58],
  hope: [1.12, 0.91, 0.95],
  friend: [1.04, 0.79, 0.37],
  giant: [0.57, 0.41, 0.14],
  rich: [0.94, 1, 0.23],
}
export function performanceFor(role, seed) {
  const [pace, amplitude, start] = manner[role]
  const phase = (seed * 0.618 + start) % 1
  let speed = 0,
    emphasis = 0,
    strain = 0
  return (t, ease, walk, run, motion, talk, hurt) => {
    speed += (run - speed) * ease
    const voice = motion.voice
    const energy = voice ? (0.18 + voice.accent * 0.91) * (voice.style === 'gentle' ? 0.71 : 1) : 1
    emphasis += ((talk ? amplitude * energy : 0) - emphasis) * ease
    strain = Math.max(hurt, strain * (1 - ease * 0.46))
    const cycle = motion.phase !== undefined ? motion.phase / (2 * Math.PI) : t * pace * 0.93 + phase
    const gait = sample('walk', cycle)
    if (speed > 0.001) {
      const jog = sample('run', cycle + 0.5)
      for (let j = 0; j < 16; j++) gait[j] += (jog[j] - gait[j]) * speed
    }
    const kind = motion.kind,
      age = motion.age
    const accent =
      age <= duration[kind]
        ? age < contact[kind]
          ? (0.54 * age) / contact[kind]
          : 0.54 + (0.46 * (age - contact[kind])) / (duration[kind] - contact[kind])
        : 1
    const attack = motion.power
      ? sample(motion.heavy ? 'heavy' : motion.side < 0 ? 'backswing' : 'cut', accent, false)
      : null
    const activity =
      motion.activity || (talk && ['keeper', 'sage', 'rich'].includes(role) ? 'beckon' : 'speak')
    const span = clips[activity].length / 30
    const speaking =
      emphasis > 0.001 || motion.activity
        ? sample(activity, Math.abs(((((voice?.time ?? t) * pace) / span + phase) % 2) - 1), false)
        : null
    const timer = (t + phase * 9) % (3.65 + phase)
    const blink = Math.max(0, 1 - Math.abs(timer - 0.095) / 0.095)
    return { gait, attack, speaking, emphasis, strain, blink, phase, pace }
  }
}
