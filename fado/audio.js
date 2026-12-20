import { studio } from './acoustics.js'
// Original 16-bar pieces. Nylon alternating bass and a paired steel course
// play independent voices, passing a phrase back and forth every two bars.
const chords = {
  a: [45, 52, 57, 60, 64],
  d: [38, 45, 53, 57, 62],
  e: [40, 47, 56, 59, 62],
  g: [43, 50, 55, 59, 65],
  c: [36, 43, 55, 60, 64],
  f: [41, 48, 53, 57, 60],
  b: [47, 53, 57, 62, 65],
  A: [45, 52, 55, 61, 64],
}
const songs = [
  [
    'cggccgacAdgcaeaa',
    0.254,
    [
      [76, 79, 79, 0, 76, 74, 72, 0],
      [71, 74, 77, 76, 74, 71, 67, 0],
      [67, 69, 71, 0, 74, 77, 74, 71],
      [72, 76, 79, 0, 76, 0, 0, 0],
      [79, 81, 79, 76, 72, 76, 79, 0],
      [74, 71, 67, 0, 74, 76, 77, 74],
      [76, 72, 69, 0, 72, 0, 71, 69],
      [67, 72, 76, 79, 84, 0, 0, 0],
      [81, 0, 79, 76, 73, 69, 73, 76],
      [77, 0, 76, 74, 69, 74, 77, 0],
      [79, 77, 74, 71, 67, 0, 71, 74],
      [76, 79, 76, 72, 67, 0, 0, 0],
      [72, 71, 69, 76, 72, 69, 0, 0],
      [68, 71, 74, 77, 76, 74, 71, 68],
      [69, 72, 76, 0, 81, 79, 76, 72],
      [69, 0, 0, 64, 69, 0, 0, 0],
    ],
  ],
  [
    'aeaaAddeagcfbeaa',
    0.347,
    [
      [0, 0, 76, 0, 74, 72, 71, 72],
      [68, 71, 74, 0, 76, 0, 74, 71],
      [72, 0, 71, 69, 64, 0, 67, 69],
      [72, 71, 69, 0, 0, 0, 0, 0],
      [73, 0, 76, 0, 79, 77, 76, 73],
      [74, 77, 81, 0, 81, 79, 77, 76],
      [77, 0, 76, 74, 72, 74, 0, 69],
      [68, 0, 71, 74, 76, 0, 0, 0],
      [76, 0, 74, 72, 69, 71, 72, 0],
      [71, 0, 74, 77, 79, 0, 77, 74],
      [76, 0, 74, 72, 67, 0, 69, 71],
      [72, 0, 77, 76, 74, 72, 71, 69],
      [71, 74, 77, 0, 74, 71, 69, 0],
      [68, 0, 71, 74, 76, 0, 77, 76],
      [76, 72, 0, 71, 69, 0, 64, 0],
      [69, 0, 0, 0, 0, 0, 0, 0],
    ],
  ],
  [
    'addaeeaacgfdbeaa',
    0.292,
    [
      [69, 72, 76, 81, 0, 0, 79, 76],
      [77, 0, 81, 0, 77, 74, 69, 0],
      [74, 77, 76, 74, 72, 69, 65, 0],
      [64, 69, 72, 76, 0, 72, 71, 69],
      [68, 71, 74, 76, 77, 0, 74, 71],
      [76, 0, 71, 68, 64, 68, 71, 74],
      [72, 76, 81, 0, 83, 81, 76, 0],
      [72, 0, 71, 69, 64, 0, 0, 0],
      [84, 0, 79, 76, 79, 0, 76, 72],
      [71, 74, 77, 79, 83, 0, 79, 77],
      [81, 79, 77, 76, 72, 69, 65, 0],
      [69, 74, 77, 81, 86, 0, 81, 77],
      [77, 74, 71, 0, 74, 77, 74, 71],
      [76, 0, 77, 76, 74, 71, 68, 64],
      [69, 72, 76, 81, 84, 0, 83, 81],
      [81, 0, 0, 76, 81, 0, 0, 0],
    ],
  ],
]
let ctx,
  mix,
  timer,
  next,
  step = 0,
  arrangement = 1,
  zone = 'live',
  occupied = 0,
  ambientAt = 0,
  enabled = false
export const levels = { music: 68, room: 62, effects: 74 }
try {
  const l = JSON.parse(localStorage.getItem('fado.levels'))
  for (const k of Object.keys(levels))
    if (Number.isFinite(l?.[k])) levels[k] = Math.max(0, Math.min(100, l[k]))
} catch {}
function balance() {
  if (!mix) return
  const outside = ['street', 'district', 'bill'].includes(zone),
    onStage = ['theatre', 'live'].includes(zone)
  mix.gain(mix.music, (levels.music / 86) * (outside ? 0.68 : onStage ? 1 : 0.78))
  mix.gain(mix.fx, levels.effects / 75, 0.035)
  const room = levels.room / 64
  mix.gain(mix.street, room * (outside ? 1 : zone === 'dining' ? 0.12 : 0))
  mix.gain(
    mix.cafe,
    room * (zone === 'dining' ? 1 : zone === 'district' ? 0.57 : 0.09) * Math.min(1, occupied * 0.32),
  )
  mix.gain(mix.house, room * (onStage ? 0.43 : 0))
}
export function adjust(k, v) {
  levels[k] = Number(v)
  balance()
  try {
    localStorage.setItem('fado.levels', JSON.stringify(levels))
  } catch {}
}
export function setNight(n, mode = 'live', guests = 0) {
  if (arrangement !== n) {
    step = 0
    arrangement = n
  }
  const change = zone !== mode
  if (change || (!occupied && guests)) ambientAt = 0
  zone = mode
  occupied = guests
  balance()
  if (change && zone === 'theatre') cue('curtain')
}
export function tempo() {
  return Math.PI / songs[arrangement][1]
}
function schedule() {
  const now = ctx.currentTime
  if (next < now) next = now + 0.018
  const [pattern, beat, melody] = songs[arrangement]
  while (next < now + 0.15) {
    const bar = step >> 3,
      i = step % 8,
      ch = chords[pattern[bar]]
    const t = next + (i % 2 ? beat * 0.047 : 0)
    if (i % 4 === 0) mix.string(ch[i ? 1 : 0], t, 0.238)
    else if (i % 2 === 0)
      ch.slice(2).forEach((key, j) => mix.string(key, t + 0.014 * j, 0.087, false, true))
    else mix.string(ch[i === 7 ? 2 : 3], t, 0.06, false, true)
    const key = melody[bar][i]
    if (key) {
      if (i === 0 && bar % 4 === 2) mix.string(key - 1, t, 0.062, true, true)
      mix.string(key, t + 0.033, i % 2 ? 0.112 : 0.149, true, !!melody[bar][i + 1])
      if (i === 4 && bar % 3 === 1) mix.string(key, t + beat * 0.54, 0.059, true, true)
    }
    next += beat * (1 + (i === 7 && bar % 4 === 3 ? 0.16 : 0))
    step = (step + 1) % 128
  }
  if (now >= ambientAt) {
    const x = Math.random() * 1.4 - 0.7
    if (['street', 'district', 'bill'].includes(zone)) mix.ambient('street', now + 0.08, x)
    if (occupied && ['dining', 'district'].includes(zone)) mix.ambient('cafe', now + 0.36, -x)
    if (['live', 'theatre'].includes(zone)) mix.ambient('house', now + 0.1, x)
    ambientAt = now + 3.2 + Math.random() * 3.1
  }
}
export function music(on) {
  if (!window.AudioContext) return
  if (!ctx) {
    ctx = new AudioContext()
    mix = studio(ctx)
    balance()
    document.addEventListener('visibilitychange', () => {
      if (enabled) document.hidden ? ctx.suspend() : ctx.resume()
    })
  }
  clearInterval(timer)
  enabled = on
  if (on) {
    ctx.resume()
    next = ctx.currentTime + 0.05
    ambientAt = 0
    schedule()
    timer = setInterval(schedule, 80)
  } else ctx.suspend()
}
export function cue(kind) {
  if (ctx && enabled) mix.cue(kind, ctx.currentTime + 0.015)
}
