// Original modal score. Short filtered noise bursts share the same reverberation as the strings.
let ctx,
  out,
  noise,
  verb,
  wind,
  filter,
  beat = 0,
  next = 0,
  step = 0,
  muted = false
export function enable() {
  if (!window.AudioContext) return
  if (ctx) {
    ctx.resume().catch(() => {})
    return
  }
  ctx = new AudioContext()
  out = ctx.createGain()
  out.gain.value = 0.54
  const comp = ctx.createDynamicsCompressor()
  out.connect(comp).connect(ctx.destination)
  const buf = (seconds, decay) => {
    const b = ctx.createBuffer(2, ctx.sampleRate * seconds, ctx.sampleRate)
    for (let k = 0; k < 2; k++) {
      const a = b.getChannelData(k)
      for (let j = 0; j < a.length; j++) a[j] = (Math.random() * 2 - 1) * (1 - j / a.length) ** decay
    }
    return b
  }
  noise = buf(2, 0)
  verb = ctx.createConvolver()
  verb.buffer = buf(2.7, 3.6)
  const send = ctx.createGain()
  send.gain.value = 0.236
  verb.connect(send).connect(out)
  const src = ctx.createBufferSource()
  src.buffer = noise
  src.loop = true
  filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 400
  wind = ctx.createGain()
  wind.gain.value = 0.05
  src.connect(filter).connect(wind).connect(out)
  src.start()
}
export function mute() {
  muted = !muted
  if (ctx) out.gain.setTargetAtTime(muted ? 0 : 0.54, ctx.currentTime, 0.03)
  return muted
}
function note(f, len, gain, type = 'sine', delay = 0, attack = 0.012, end = f, pan = 0) {
  const t = ctx.currentTime + delay
  const amp = ctx.createGain(),
    source = type === 'air' ? ctx.createBufferSource() : ctx.createOscillator()
  let target = source
  if (type === 'air') {
    source.buffer = noise
    const eq = ctx.createBiquadFilter()
    eq.type = 'bandpass'
    eq.Q.value = 0.7
    target = source.connect(eq)
  } else source.type = type
  target.frequency.setValueAtTime(f, t)
  target.frequency.exponentialRampToValueAtTime(end, t + len)
  amp.gain.setValueAtTime(0.0001, t)
  amp.gain.exponentialRampToValueAtTime(gain, t + attack)
  amp.gain.exponentialRampToValueAtTime(0.0001, t + len)
  const pos = ctx.createStereoPanner()
  pos.pan.value = pan
  target.connect(amp).connect(pos)
  pos.connect(verb)
  pos.connect(out)
  source.start(t)
  source.stop(t + len + 0.02)
}
function bell(f, g, d = 0) {
  for (const [n, k] of [
    [1, 1],
    [2, 0.49],
    [2.99, 0.2],
    [4.15, 0.081],
    [6.82, 0.034],
  ])
    note(f * n, 2.37 / Math.sqrt(n), g * k, 'sine', d, 0.006)
}
export function sound(id) {
  if (!ctx || muted) return
  switch (id) {
    case 'strike':
    case 'heavy':
    case 'dash':
      note(540, 0.42, 0.34, 'air', 0, 0.11, 3400)
      note(280, 0.36, 0.16, 'triangle', 0.02, 0.062, 46)
      if (id === 'heavy') bell(659, 0.08, 0.14)
      break
    case 'hurt':
    case 'hit':
    case 'enemy':
    case 'fall':
    case 'fight':
      note(131, 0.41, 0.47, 'sine', 0, 0.009, 28)
      note(1854, 0.28, 0.46, 'air', 0, 0.009, 140)
      if (id === 'fight' || id === 'enemy')
        for (const f of [74, 76, 112]) note(f, 1.31, 0.091, 'sawtooth', 0.02, 0.13, 32)
      break
    case 'block':
    case 'armor':
    case 'unlock':
      bell(865, 0.23)
      bell(1256, 0.11, 0.06)
      note(2596, 0.25, 0.32, 'air')
      break
    case 'charge':
    case 'roar':
      for (const hz of [49, 51, 69, 97]) note(hz, 1.15, 0.094, 'sawtooth', 0, 0.144, 27)
      note(317, 1.27, 0.64, 'air', 0, 0.24, 107)
      break
    case 'step':
      bell(392, 0.065)
      note(530, 0.41, 0.14, 'air', 0, 0.032, 146)
      break
    case 'toll':
      for (const d of [0, 1.74, 3.72]) bell(98, 0.162, d)
      break
    case 'thunder':
      note(138, 1.91, 0.57, 'air', 0, 0.07, 42)
      note(84, 2, 0.25, 'sine', 0.15, 0.19, 27)
      break
    case 'end':
    case 'free':
    case 'won':
    case 'seal':
    case 'heal':
    case 'chapter':
      ;[293.66, 440, 587, 740, 880].forEach((f, i) => bell(f, 0.096, i * 0.133))
      break
    case 'death':
      note(174, 3, 0.23, 'triangle', 0, 0.03, 54)
      break
    default:
      note(480, 0.083, 0.084, 'air')
      note(392, 0.23, 0.053, 'sine', 0.02)
  }
}
export function score(s, w, moving) {
  if (!ctx || muted) return
  const t = ctx.currentTime,
    fight = !!s?.battle,
    dark = fight || [5, 8].includes(s?.c)
  if (moving && t > step) {
    note(140 + Math.random() * 75, 0.18, 0.19, 'air', 0, 0.013, 62, Math.sin(step * 11) * 0.32)
    note(1100, 0.127, 0.063, 'air', 0.01)
    step = t + 0.28
  }
  const storm = w === '风暴',
    rain = w === '雨幕' || storm
  wind.gain.setTargetAtTime(rain ? 0.13 : 0.064, t, 0.6)
  filter.frequency.setTargetAtTime(rain ? 2300 : 390 + 122 * sin(t), t, 0.51)
  if (next > t) return
  const scale = dark ? [0, 1, 3, 5, 7, 8, 10, 12, 15, 17] : [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]
  const root = [0, -5, -3, -7, 0, -3, -5, -7][Math.floor(beat / 8) % 8],
    base = 146.832 * 2 ** (root / 12)
  const i = beat % 16,
    duration = fight ? 0.212 : 0.451
  if (beat % 8 === 0) {
    for (const j of [0, 7, 12, 19])
      note(base * 2 ** (j / 12), duration * 12, j === 0 ? 0.114 : 0.055, 'triangle', 0, duration * 2)
  }
  if (!fight && ![3, 6, 7, 9, 12, 14].includes(i)) {
    const f = base * 2 ** (scale[[2, 3, 4, 0, 5, 4, 0, 0, 3, 0, 2, 4, 0, 1, 0, 0][i]] / 12)
    bell(f, 0.059)
    note(f * 2.001, 1.95, 0.032, 'sine', 0, 0.32)
  } else if (fight) {
    if ([0, 3, 4, 7, 8, 12, 14].includes(i)) {
      note(129, 0.33, 0.36, 'sine', 0, 0.007, 36)
      note(630, 0.19, 0.12, 'air')
    }
    note(base * 2 ** (scale[[0, 4, 3, 4, 1, 4, 3, 4][i % 8]] / 12), 0.38, 0.081, 'triangle')
  }
  next = t + duration
  beat++
}
const { sin } = Math
