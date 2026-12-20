const instruments = {
  harp: [0, [68.92, 47.96, 71.89, 61.87, 75.89, 54.91]],
  pizz: [6, [57.04, 36.02, 49.96, 43]],
  flute: [10, [68.98, 81, 63.97, 75.98, 88.01]],
  clarinet: [15, [70.03, 82.05, 62.02, 74.03]],
  fiddle: [19, [57.04, 69.02, 64.07, 76.06]],
  tambourine: [23, [60]],
  drum: [24, [60]],
  click: [25, [60]],
}
// One gapless file of individually recorded notes. See MUSIC.md for sources and assembly.
// Playback schedules a fresh envelope for every note. No samples block game startup.
function ensemble(ctx) {
  let bank
  fetch('ensemble.mp3')
    .then((r) => {
      if (!r.ok) throw new Error('sample bank unavailable')
      return r.arrayBuffer()
    })
    .then((bytes) => ctx.decodeAudioData(bytes))
    .then((buffer) => {
      bank = buffer
    })
    .catch(() => {})
  return (out, kind, m, t, len, volume, pan = 0, bend = 0) => {
    if (!bank) return false
    const [first, keys] = instruments[kind]
    let n = 0
    for (let i = 1; i < keys.length; i++) if (Math.abs(keys[i] - m) < Math.abs(keys[n] - m)) n = i
    const voice = ctx.createBufferSource(),
      gain = ctx.createGain(),
      place = ctx.createStereoPanner()
    voice.buffer = bank
    const rate = 2 ** ((m - keys[n]) / 12)
    const end = t + Math.min(2.14 / rate, len)
    const hold = Math.min(0.11, (end - t) * 0.3)
    voice.playbackRate.setValueAtTime(rate * 2 ** (bend / 12), t)
    if (bend) voice.playbackRate.exponentialRampToValueAtTime(rate, t + Math.min(0.065, hold))
    place.pan.value = pan
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(volume, t + 0.004)
    gain.gain.setValueAtTime(volume, end - hold)
    gain.gain.linearRampToValueAtTime(0, end)
    voice.connect(gain).connect(place).connect(out)
    voice.start(t, (first + n) * 2.25 + 0.017)
    voice.stop(end + 0.004)
    return true
  }
}
// "白帆" • 6/8 in G, harp and flute in dialogue, then a violin answer.
// "石巷霍拉" • 4/4 in D Freygish, clarinet and fiddle over a syncopated frame drum.
// A zero extends the last note. A negative value is an explicit rest.
const coast = [
  ['G', 71, 0, 69, 67, 0, 62],
  ['C', 64, 0, 67, 72, 71, 67],
  ['a', 69, 0, 0, 64, 66, 67],
  ['D', 66, 0, 62, 69, 0, 0],
  ['G', 71, 0, 74, 76, 74, 71],
  ['e', 67, 0, 64, 71, 0, 69],
  ['C', 67, 69, 71, 72, 0, 76],
  ['D', 74, 0, 0, -1, 71, 69],
  ['e', 67, 0, 71, 76, 0, 74],
  ['b', 71, 0, 66, 62, 0, 66],
  ['C', 67, 0, 0, 72, 71, 67],
  ['G', 62, 0, 0, 67, 0, 71],
  ['a', 69, 71, 72, 76, 0, 79],
  ['e', 78, 76, 74, 71, 0, 67],
  ['D', 69, 0, 74, 72, 0, 66],
  ['G', 67, 0, 0, 0, 0, -1],
  ['C', 72, 0, 76, 79, 78, 76],
  ['b', 74, 0, 71, 66, 0, 0],
  ['a', 64, 0, 69, 72, 0, 76],
  ['D', 74, 0, 69, 66, 0, 62],
  ['G', 67, 0, 74, 71, 69, 67],
  ['C', 64, 0, 67, 72, 71, 69],
  ['D', 66, 0, 69, 74, 0, 66],
  ['G', 67, 0, 0, -1, 62, 0],
]
const israel = [
  ['D', 62, 63, 66, 67, 69, 0, 67, 66],
  ['E', 67, 0, 63, 62, 63, 0, 0, -1],
  ['D', 66, 67, 69, 70, 69, 67, 66, 63],
  ['D', 62, 0, -1, 69, 62, 0, 0, -1],
  ['g', 67, 69, 70, 0, 74, 72, 70, 69],
  ['D', 69, 0, 66, 0, 62, 63, 66, 69],
  ['E', 70, 67, 63, 0, 67, 66, 63, 60],
  ['D', 62, 0, 0, -1, 62, 63, 66, 0],
  ['g', 70, 0, 74, 0, 79, 77, 75, 74],
  ['c', 75, 0, 72, 0, 67, 0, -1, 72],
  ['g', 74, 0, 70, 0, 67, 69, 70, 72],
  ['D', 69, 0, 66, 0, 62, 0, -1, 66],
  ['E', 67, 0, 63, 67, 70, 67, 63, 67],
  ['g', 74, 0, 70, 74, 79, 75, 74, 70],
  ['D', 69, 67, 66, 63, 66, 0, 69, 0],
  ['D', 74, 0, 0, 0, -1, 69, 70, 72],
  ['g', 74, 70, 74, 0, 67, 69, 70, 0],
  ['c', 72, 0, 67, 0, 63, 67, 72, 0],
  ['E', 70, 0, 67, 70, 75, 0, 72, 70],
  ['D', 69, 0, 66, 0, 62, 0, -1, 62],
  ['g', 67, 70, 74, 70, 67, 0, -1, 67],
  ['E', 63, 67, 70, 67, 63, 0, -1, 63],
  ['D', 66, 67, 69, 70, 69, 66, 63, 0],
  ['D', 62, 0, 0, 0, -1, -1, 62, 0],
]
// A measure starts with a chord. 0 holds a note and -1 leaves space to breathe.
const sakura = [
  ['G', 74, 0, 71, 69, 0, 67],
  ['e', 64, 0, 0, -1, 62, 64],
  ['G', 67, 69, 71, 74, 0, 76],
  ['D', 69, 0, 0, 0, -1, -1],
  ['e', 71, 74, 76, 79, 0, 76],
  ['C', 74, 0, 71, 69, 0, 67],
  ['a', 64, 0, 67, 69, 71, 69],
  ['G', 67, 0, 0, 0, -1, -1],
  ['C', 76, 0, 0, 74, 0, 71],
  ['G', 74, 0, 0, 67, 0, 69],
  ['e', 71, 0, 74, 76, 0, 79],
  ['D', 81, 0, 0, 0, -1, 79],
  ['C', 76, 0, 74, 71, 0, 69],
  ['e', 67, 0, 64, 62, 0, 64],
  ['D', 69, 0, 71, 74, 0, 69],
  ['G', 67, 0, 0, 0, -1, -1],
]
const fjord = [
  ['e', 64, 0, 0, 71, 0, 0],
  ['G', 74, 0, 0, 0, 71, 69],
  ['C', 67, 0, 69, 72, 0, 0],
  ['D', 66, 0, 0, -1, 67, 69],
  ['e', 71, 0, 0, 76, 0, 0],
  ['b', 78, 0, 0, 74, 0, 71],
  ['a', 72, 0, 71, 69, 0, 66],
  ['e', 64, 0, 0, 0, -1, -1],
  ['G', 79, 0, 0, 0, 78, 76],
  ['D', 74, 0, 0, 69, 0, 0],
  ['a', 72, 0, 0, 0, 71, 69],
  ['C', 67, 0, 0, -1, 64, 67],
  ['a', 69, 0, 0, 76, 0, 74],
  ['G', 71, 0, 0, 67, 0, 69],
  ['b', 66, 0, 67, 71, 0, 66],
  ['e', 64, 0, 0, 0, 0, -1],
]
const nile = [
  ['D', 62, 0, -1, 63, 66, 0, 67, 69],
  ['E', 70, 0, 0, 69, 67, 0, -1, 66],
  ['g', 67, 0, 70, 69, 67, 66, 63, 0],
  ['D', 62, 0, 0, 0, -1, -1, 62, 63],
  ['D', 66, 0, 67, 69, 74, 0, 0, -1],
  ['c', 72, 0, 70, 72, 75, 0, 74, 72],
  ['g', 70, 0, 0, 67, 69, 70, 69, 67],
  ['D', 66, 0, 0, 0, 62, 0, -1, -1],
  ['g', 79, 0, 0, 78, 75, 0, 74, 72],
  ['D', 74, 0, 0, 0, 69, 0, -1, -1],
  ['E', 70, 0, 72, 74, 75, 0, 74, 72],
  ['g', 70, 0, 0, 67, 62, 0, -1, -1],
  ['c', 63, 0, 0, 67, 72, 0, 70, 69],
  ['g', 70, 0, 67, 66, 67, 0, 69, 70],
  ['D', 69, 0, 0, 67, 66, 0, 63, 0],
  ['D', 62, 0, 0, 0, 0, -1, -1, -1],
]
const scores = {
  coast: [coast, 0.302, 'flute', 'harp', 0.284],
  israel: [israel, 0.225, 'clarinet', 'fiddle', 0.143],
  sakura: [sakura, 0.324, 'harp', 'flute', 0.235],
  fjord: [fjord, 0.36, 'fiddle', 'clarinet', 0.35],
  nile: [nile, 0.268, 'flute', 'clarinet', 0.197],
}
const chords = {
  G: [43, 55, 59, 62],
  C: [36, 55, 60, 64],
  D: [38, 57, 62, 66],
  a: [45, 52, 57, 60],
  e: [40, 55, 59, 64],
  b: [47, 54, 59, 62],
  E: [39, 55, 58, 63],
  g: [43, 55, 58, 62],
  c: [36, 55, 60, 63],
}
let ac,
  master,
  score,
  sample,
  timer,
  step = 0,
  theme = 'coast',
  next = 0
const setting = 'rummy.audio.mode'
export let sound = 2
try {
  const stored = localStorage.getItem(setting)
  if (['0', '1', '2'].includes(stored)) sound = Number(stored)
} catch {}
function tone(out, f, t, len, amp, type = 'sine', fall = 1) {
  const osc = ac.createOscillator(),
    gain = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(f, t)
  osc.frequency.exponentialRampToValueAtTime(f * fall, t + len)
  gain.gain.setValueAtTime(0, t)
  gain.gain.linearRampToValueAtTime(amp, t + 0.003)
  gain.gain.exponentialRampToValueAtTime(0.00001, t + len)
  osc.connect(gain).connect(out)
  osc.start(t)
  osc.stop(t + len + 0.01)
}
function play(out, kind, m, t, len, amp, pan, bend) {
  if (sample(out, kind, m, t, len, amp, pan, bend)) return
  const f = 440 * 2 ** ((m - 69) / 12)
  tone(out, f, t, len, amp * 0.46, 'triangle', 0.998)
  tone(out, f * 2.004, t, len * 0.54, amp * 0.19)
}
function beat(i, t) {
  const [bars, pulse, firstLead, secondLead] = scores[theme]
  const beats = bars[0].length - 1
  const dance = beats === 8
  const j = Math.floor(i / beats) % bars.length,
    k = i % beats,
    second = i >= bars.length * beats
  const [key, ...line] = bars[j],
    [root, a, b, c] = chords[key],
    m = line[k]
  const instrument = (kind, n, volume, duration, pan, offset = 0, bend = 0) =>
    play(score, kind, n, t + offset, duration, volume, pan, bend)
  if (dance) {
    if (k === 0 || k === 4) instrument('pizz', root + (k === 4 ? 7 : 0), 0.46, 0.56, -0.14)
    if ([0, 3, 6].includes(k)) {
      instrument('drum', k === 0 ? 60 : 68, k === 0 ? 0.36 : 0.21, 0.6, 0.18)
      if (k !== 0 || j % 2) instrument('tambourine', 59, 0.13, 0.34, 0.51)
    }
    if (k === 2 || k === 6) {
      instrument('harp', a, 0.24, 0.29, -0.54)
      instrument('harp', c, 0.19, 0.3, -0.33, 0.019)
    }
    if (j >= 8 && j < 16 && k % 4 === 0) instrument('fiddle', k === 0 ? b : a, 0.165, 0.87, -0.42)
  } else {
    if (k === 0) instrument('pizz', root, 0.39, 0.96, -0.14)
    instrument('harp', [a, b, c, b, c, b][k], k ? 0.22 : 0.28, 1.13, -0.38, 0.01)
    if (k === 3 && j % 2 === 0) instrument('pizz', root + 7, 0.21, 0.58, 0.17)
    if (k === 0 && j >= 8) instrument('fiddle', b, 0.119, 1.57, -0.31)
    if (k === 3 && j >= 16) instrument('tambourine', 54, 0.083, 0.42, 0.42)
  }
  if (m > 0) {
    const gap = line.slice(k + 1).findIndex((n) => n !== 0)
    const sustain = (gap < 0 ? beats - k : 1 + gap) * pulse
    const lead = second ? secondLead : firstLead
    if (dance && sustain > 0.33 && k === 0) instrument('clarinet', m + 1, 0.13, 0.078, 0.27)
    instrument(
      lead,
      m,
      dance ? 0.265 : 0.219,
      sustain + 0.046,
      0.28,
      dance && sustain > 0.33 && k === 0 ? 0.054 : 0.012,
      dance && k === 4 ? -1.4 : 0,
    )
    if (j >= 16 && k === 0)
      instrument(dance ? 'harp' : 'flute', m + (m > 71 ? 0 : 12), 0.121, sustain + 0.06, -0.19, 0.03)
  }
  return pulse
}
function pump() {
  if (!ac || sound !== 2 || document.hidden) return
  if (next < ac.currentTime - 0.03) next = ac.currentTime + 0.04
  while (next < ac.currentTime + 0.55) {
    next += beat(step++, next)
    const [bars] = scores[theme]
    if (step >= (bars[0].length - 1) * bars.length * 2) step = 0
  }
}
function transport() {
  if (!ac) return
  clearInterval(timer)
  if (!sound || document.hidden) {
    ac.suspend().catch(() => {})
    return
  }
  ac.resume().catch(() => {})
  if (sound === 2) {
    pump()
    timer = setInterval(pump, 145)
  }
}
function crossfade() {
  const t = ac.currentTime
  if (score) score.gain.setTargetAtTime(0, t, 0.041)
  score = ac.createGain()
  score.gain.value = 0
  score.gain.setTargetAtTime(0.87, t, 0.12)
  score.connect(master)
  const echo = ac.createDelay()
  echo.delayTime.value = scores[theme][4]
  const room = ac.createGain()
  room.gain.value = 0.149
  score.connect(echo).connect(room).connect(master)
  next = t + 0.04
  step = 0
}
export function unlock() {
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return
  if (!ac) {
    try {
      ac = new AC()
    } catch {
      return
    }
    master = ac.createGain()
    master.gain.value = 0.69
    const limiter = ac.createDynamicsCompressor()
    limiter.threshold.value = -12
    master.connect(limiter).connect(ac.destination)
    sample = ensemble(ac)
    crossfade()
    document.addEventListener('visibilitychange', transport)
    transport()
  } else if (sound && ac.state === 'suspended' && !document.hidden) ac.resume().catch(() => {})
}
export function setTheme(key) {
  const target = Object.hasOwn(scores, key) ? key : 'coast'
  if (target === theme) return
  theme = target
  if (ac) {
    crossfade()
    pump()
    clack(1, false, 'hint')
  }
}
export function toggle() {
  sound = (sound + 1) % 3
  try {
    localStorage.setItem(setting, String(sound))
  } catch {}
  unlock()
  if (!ac) return
  crossfade()
  transport()
  clack()
}
export function clack(count = 1, win = false, kind = '') {
  if (!ac || !sound || document.hidden) return
  const now = ac.currentTime + 0.009,
    folk = theme === 'israel'
  const taps = Math.min(12, count)
  for (let i = 0; i < taps; i++) {
    const t = now + i * (kind === 'deal' ? 0.057 : 0.035)
    const x = kind === 'undo' ? -1 : 1
    const f = kind === 'invalid' ? 230 : kind === 'joker' ? 670 : 402 + Math.random() * 115
    sample(master, 'click', 48 + Math.random() * 4, t, 0.105, 0.29, x * (i / (taps || 1) - 0.4))
    tone(master, f, t, 0.083, 0.13, 'triangle', 0.75)
    tone(master, f * 2.69, t + 0.011, 0.044, 0.098)
    tone(master, f * 0.58, t + 0.018, 0.086, 0.085)
  }
  const flourish =
    win || kind === 'open' || kind === 'win'
      ? folk
        ? [62, 66, 69, 74, 78, 81]
        : [55, 59, 62, 67, 71, 74]
      : { hint: [67, 74], draw: [64], undo: [72, 67], joker: [74, 79, 81], invalid: [50, 49] }[kind]
  if (!flourish) return
  const t = now + 0.042
  for (const [j, m] of flourish.entries())
    play(master, 'harp', m, t + j * 0.079, 0.97, 0.34, (j - 2) * 0.13)
  if (win || kind === 'win')
    play(master, folk ? 'clarinet' : 'flute', flourish.at(-1), t + 0.39, 0.88, 0.25, 0.29)
}
