// Original plucked-string motif and short contact transients. Audio starts on a gesture.
let ac,
  master,
  timer,
  step = 0
export let sound = 1
function tone(f, t, len, amp, type = 'sine', fall = 1) {
  const osc = ac.createOscillator(),
    gain = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(f, t)
  osc.frequency.exponentialRampToValueAtTime(f * fall, t + len)
  gain.gain.setValueAtTime(0, t)
  gain.gain.linearRampToValueAtTime(amp, t + 0.002)
  gain.gain.exponentialRampToValueAtTime(0.00001, t + len)
  osc.connect(gain).connect(master)
  osc.start(t)
  osc.stop(t + len + 0.01)
}
function pluck(f, t, len, v) {
  tone(f, t, len, v, 'triangle', 0.998)
  tone(f * 2.002, t, len * 0.48, v * 0.48)
  tone(f * 3.016, t, len * 0.4, v * 0.15)
  tone(f, t + 0.18, len * 0.7, v * 0.14)
}
function measure() {
  if (!sound || sound < 2 || !ac || document.hidden) return
  const bass = [146.83, 130.81, 116.54, 110, 146.83, 98, 110, 146.83]
  const melody = [
    0,
    2,
    3,
    7,
    5,
    3,
    2,
    null,
    3,
    5,
    7,
    10,
    7,
    null,
    5,
    3,
    2,
    3,
    5,
    2,
    0,
    null,
    -2,
    null,
    -1,
    2,
    5,
    8,
    7,
    5,
    2,
    -1,
    0,
    null,
    7,
    12,
    10,
    7,
    5,
    3,
    -2,
    2,
    3,
    5,
    7,
    3,
    2,
    null,
    -1,
    2,
    5,
    null,
    8,
    7,
    5,
    2,
    0,
    null,
    null,
    7,
    3,
    2,
    0,
    null,
  ]
  const t = ac.currentTime
  if (step % 4 === 0) pluck(bass[step >> 3], t, 1.04, 0.11)
  if (step % 4 === 2) pluck(bass[step >> 3] * 1.5, t, 0.8, 0.07)
  if (melody[step] !== null) pluck(293.66 * 2 ** (melody[step] / 12), t, 0.89, 0.068)
  step = (step + 1) % 64
}
export function unlock() {
  if (!window.AudioContext) return
  if (!ac) {
    ac = new AudioContext()
    master = ac.createGain()
    master.gain.value = 0.55
    master.connect(ac.destination)
    timer = setInterval(measure, 248)
  }
  if (ac.state === 'suspended') ac.resume().catch(() => {})
}
export function toggle() {
  sound = (sound + 1) % 3
  if (master) master.gain.setTargetAtTime(sound ? 0.55 : 0, ac.currentTime, 0.03)
  clack()
}
export function clack(count = 1, win = false) {
  if (!ac || !sound) return
  for (let n = 0; n < Math.min(count, 12); n++) {
    const t = ac.currentTime + 0.024 * n,
      f = 420 + Math.random() * 60
    tone(f, t, 0.082, 0.18, 'triangle', 0.71)
    tone(f * 3.3, t, 0.049, 0.16, 'sine', 0.92)
    tone(f * 0.51, t + 0.015, 0.1, 0.15)
    tone(f * 2.64, t + 0.025, 0.033, 0.07, 'triangle', 0.85)
  }
  if (win)
    [0, 4, 7, 12, 16, 19].forEach((s, i) =>
      pluck(293.66 * 2 ** (s / 12), ac.currentTime + i * 0.085, 1.2, 0.18),
    )
}
