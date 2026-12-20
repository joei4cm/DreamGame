// A minor, alternating bass and a plucked upper voice.
const chords = [
  [45, 52, 57, 60, 64],
  [40, 52, 56, 59, 62],
  [45, 52, 57, 60, 64],
  [38, 50, 57, 62, 65],
  [43, 50, 55, 59, 65],
  [36, 48, 55, 60, 64],
  [41, 53, 57, 60, 65],
  [40, 52, 56, 59, 62],
]
const lead = [
  [76, 0, 74, 72, 71, 72, 0, 69],
  [68, 71, 74, 0, 76, 0, 74, 71],
  [72, 0, 71, 69, 64, 0, 67, 69],
  [77, 0, 76, 74, 72, 74, 0, 69],
  [71, 0, 74, 77, 79, 0, 77, 74],
  [76, 0, 74, 72, 67, 0, 69, 71],
  [72, 0, 77, 76, 74, 72, 71, 69],
  [68, 0, 71, 74, 76, 0, 0, 0],
]
let ctx,
  bus,
  timer,
  next,
  step = 0
function pluck(key, t, v, d) {
  const hz = 440 * 2 ** ((key - 69) / 12)
  for (const harmonic of [1, 2, 3]) {
    const o = ctx.createOscillator(),
      a = ctx.createGain()
    o.frequency.value = hz * harmonic
    a.gain.setValueAtTime(0, t)
    a.gain.linearRampToValueAtTime(v / harmonic ** 2, t + 0.008)
    a.gain.exponentialRampToValueAtTime(0.0001, t + d / harmonic)
    o.connect(a).connect(bus)
    o.start(t)
    o.stop(t + d + 0.05)
  }
}
let arrangement = 1
export function setNight(n) {
  arrangement = n
}
function schedule() {
  if (next < ctx.currentTime) next = ctx.currentTime
  while (next < ctx.currentTime + 0.24) {
    const bar = step >> 3,
      i = step % 8
    pluck(chords[bar][[0, 2, 3, 4, 1, 4, 3, 2][i]], next, i % 4 ? 0.046 : 0.085, 1.3)
    if (lead[bar][i]) pluck(lead[bar][i], next + 0.022, 0.065, 1)
    if (arrangement === 0 && i % 2) pluck(chords[bar][3] + 12, next + 0.073, 0.026, 0.17)
    if (arrangement === 2 && i % 4 === 0) pluck(chords[bar][4] + 12, next + 0.012, 0.034, 1.58)
    next += [0.255, 0.32, 0.285][arrangement]
    step = (step + 1) % 64
  }
}
export function music(on) {
  if (!window.AudioContext) return
  if (!ctx) {
    ctx = new AudioContext()
    bus = ctx.createGain()
    bus.connect(ctx.destination)
    const echo = ctx.createDelay(),
      gain = ctx.createGain()
    echo.delayTime.value = 0.19
    gain.gain.value = 0.17
    bus.connect(echo).connect(gain).connect(ctx.destination)
  }
  clearInterval(timer)
  if (on) {
    ctx.resume()
    next = ctx.currentTime + 0.05
    schedule()
    timer = setInterval(schedule, 100)
  } else ctx.suspend()
}
export function cue(kind) {
  if (!ctx || !timer) return
  const keys = {
    hire: [64, 69, 72],
    seat: [60, 64],
    compose: [69, 72, 76, 81],
    clap: [72, 76, 79],
    close: [52, 57],
    post: [67, 71, 74],
    star: [69, 72, 76, 81, 88],
  }[kind] || [64]
  keys.forEach((k, i) => pluck(k, ctx.currentTime + i * 0.086, 0.099, 0.64))
}
