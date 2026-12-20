// Original 6/8 tune in D Dorian. A flute answers the lute in the second
// strain. The short look-ahead clock leaves the audio thread keeping time.
const changes = [
  [38, 45, 53, 57],
  [36, 43, 52, 55],
  [43, 50, 55, 59],
  [38, 45, 53, 57],
  [41, 48, 53, 57],
  [36, 43, 52, 55],
  [45, 52, 57, 60],
  [38, 45, 50, 57],
  [43, 50, 55, 59],
  [38, 45, 53, 57],
  [36, 43, 52, 55],
  [41, 48, 53, 57],
  [43, 50, 55, 59],
  [45, 52, 55, 60],
  [45, 52, 57, 61],
  [38, 45, 53, 57],
]
const strain = [
  [62, 0, 65, 69, 0, 67],
  [64, 0, 0, 60, 0, 62],
  [59, 0, 62, 67, 69, 71],
  [69, 0, 0, 65, 0, 64],
  [65, 0, 69, 72, 0, 69],
  [67, 0, 0, 64, 65, 67],
  [69, 72, 69, 64, 67, 64],
  [62, 0, 0, 0, 0, 0],
  [71, 0, 69, 67, 0, 62],
  [65, 67, 69, 62, 0, 0],
  [64, 0, 67, 72, 74, 76],
  [72, 0, 0, 69, 0, 0],
  [67, 0, 69, 71, 0, 74],
  [72, 0, 69, 67, 0, 64],
  [69, 67, 64, 61, 0, 64],
  [62, 0, 0, 0, 0, 0],
]
const hz = (note) => 440 * Math.pow(2, (note - 69) / 12)
const beat = 0.257
const instruments = {
  harp: [0, [68.92, 47.96, 71.89, 61.87, 75.89, 54.91]],
  cello: [6, [57.04, 49.96, 43]],
  horn: [9, [57, 59.99, 49.9, 55]],
  flute: [13, [68.98, 81, 63.97, 75.98, 88.01]],
  short: [18, [68.92, 61.87, 75.97]],
  drum: [21, [60]],
  glock: [22, [79.08]],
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
// A second, quieter 16-bar air for the river. Sustain and tempo change at bar boundaries.
const riverAir = [
  [62, 0, 69, 0, 67, 65],
  [64, 0, 0, 67, 0, 64],
  [62, 67, 69, 71, 0, 69],
  [65, 0, 0, 62, 0, 0],
  [60, 0, 65, 69, 0, 72],
  [67, 0, 64, 60, 0, 0],
  [64, 0, 69, 67, 0, 64],
  [62, 0, 0, 0, 0, 0],
  [67, 0, 71, 74, 0, 71],
  [69, 0, 65, 62, 0, 0],
  [60, 64, 67, 72, 0, 74],
  [69, 0, 65, 60, 0, 0],
  [59, 0, 62, 67, 0, 69],
  [72, 0, 67, 64, 0, 60],
  [61, 0, 64, 69, 0, 67],
  [65, 64, 62, 0, 0, 0],
]
const timber = {
  wood: [0.18, 36, 1.66],
  stone: [0.35, 25, 2.87],
  slide: [0.46, 12, 1.3],
  lute: [1.6, 3.6, 2.002],
  wind: [5, 0, 0],
  brook: [4, 0, 0],
}

export class Music {
  constructor() {
    this.on = true
    this.bar = 0
    this.buffers = new Map()
    this.level = { music: 1, ambience: 1, effects: 1 }
    this.scene()
  }
  scene({ river = false, remaining = 72 } = {}) {
    this.river = !!river
    this.ending = remaining <= 12
  }
  mix(settings) {
    for (const [key, value] of Object.entries(settings)) {
      if (!(key in this.level) || !Number.isFinite(+value)) continue
      this.level[key] = Math.min(1, Math.max(0, +value))
      if (this.ctx) this[key].gain.setTargetAtTime(this.level[key], this.ctx.currentTime, 0.04)
    }
  }
  start() {
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext
    if (!this.on || !AC) return
    if (!this.ctx) {
      try {
        this.ctx = new AC()
      } catch {
        return
      }
      const ctx = this.ctx
      this.sample = ensemble(ctx)
      const bus = ctx.createGain()
      bus.gain.value = 0.67
      const limiter = ctx.createDynamicsCompressor()
      limiter.threshold.value = -11
      bus.connect(limiter).connect(ctx.destination)
      for (const key of Object.keys(this.level)) {
        const fader = ctx.createGain()
        fader.gain.value = this.level[key]
        fader.connect(bus)
        this[key] = fader
      }
      const dark = ctx.createBiquadFilter()
      dark.frequency.value = 2500
      this.music.connect(dark)
      for (const [seconds, level] of [
        [0.16, 0.137],
        [0.276, 0.093],
      ]) {
        const delay = ctx.createDelay(),
          wet = ctx.createGain()
        delay.delayTime.value = seconds
        wet.gain.value = level
        dark.connect(delay).connect(wet).connect(bus)
      }
      this.next = ctx.currentTime + 0.09
      document.addEventListener('visibilitychange', () => this.transport())
    }
    this.transport()
  }
  transport() {
    if (!this.ctx) return
    if (!this.on || document.hidden) {
      clearInterval(this.timer)
      this.timer = null
      this.ctx.suspend().catch(() => {})
      return
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {})
    if (this.timer) return
    const schedule = () => {
      const now = this.ctx.currentTime
      if (this.next < now) this.next = now + 0.028
      while (this.next < now + 0.55) {
        this.next += this.phrase(this.next, this.bar)
        this.bar = (this.bar + 1) % 64
      }
    }
    schedule()
    this.timer = setInterval(schedule, 150)
  }
  set(on) {
    this.on = !!on
    if (this.on) this.start()
    else this.transport()
  }
  contact(kind, n, t, amp, pan = 0, channel = this.effects) {
    const [duration, damp, ratio] = timber[kind]
    const key = kind + n
    if (!this.buffers.has(key)) {
      const rate = 24000
      const b = this.ctx.createBuffer(1, Math.floor(duration * rate), rate)
      const data = b.getChannelData(0)
      let low = 0,
        mid = 0
      for (let i = 0; i < data.length; i++) {
        const x = i / rate,
          p = x * 2 * Math.PI * hz(n),
          noise = Math.random() * 2 - 1
        low += 0.026 * (noise - low)
        mid += 0.24 * (noise - mid)
        if (kind === 'wind' || kind === 'brook') {
          const water = kind === 'brook'
          data[i] =
            (low + (water ? 0.23 * mid : 0)) *
            (0.71 + 0.18 * Math.sin(x * 5) + 0.09 * Math.sin(x * 13)) *
            Math.sin((Math.PI * x) / duration) ** 2
        } else if (kind === 'slide') {
          data[i] = (mid * 0.7 + low + 0.09 * Math.sin(p * 0.36)) * Math.exp(-x * 11)
        } else {
          const wave =
            0.52 * Math.sin(p) +
            0.24 * Math.sin(p * ratio) +
            0.14 * Math.sin(p * (kind === 'lute' ? 3.012 : 3.67))
          data[i] =
            (wave + (kind === 'lute' ? 0.11 : 0.83) * mid * Math.exp(-40 * x)) *
            Math.exp(-damp * x) *
            Math.min(1, i / 17)
        }
      }
      this.buffers.set(key, b)
    }
    const src = this.ctx.createBufferSource(),
      gain = this.ctx.createGain(),
      pos = this.ctx.createStereoPanner()
    src.buffer = this.buffers.get(key)
    gain.gain.value = amp
    pos.pan.value = pan
    src.connect(gain).connect(pos).connect(channel)
    src.start(t)
  }
  note(kind, n, t, duration, amp, pan = 0, out = this.music) {
    if (!this.sample(out, kind, n, t, duration, amp, pan)) {
      this.contact(kind === 'drum' ? 'wood' : 'lute', kind === 'drum' ? 39 : n, t, amp * 0.56, pan, out)
    }
  }
  birds(t) {
    for (const [delay, frequency] of [
      [0, 1920],
      [0.17, 2380],
      [0.49, 1720],
    ]) {
      const osc = this.ctx.createOscillator(),
        gain = this.ctx.createGain()
      const at = t + delay
      osc.frequency.setValueAtTime(frequency, at)
      osc.frequency.exponentialRampToValueAtTime(frequency * 1.45, at + 0.075)
      osc.frequency.exponentialRampToValueAtTime(frequency * 0.89, at + 0.19)
      gain.gain.setValueAtTime(0, at)
      gain.gain.linearRampToValueAtTime(0.011, at + 0.06)
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.2)
      osc.connect(gain).connect(this.ambience)
      osc.start(at)
      osc.stop(at + 0.22)
    }
  }
  phrase(t, bar) {
    const i = bar % 16,
      part = Math.floor(bar / 16)
    const [bass, fifth, third, top] = changes[i]
    const pace = this.ending ? 0.234 : this.river ? 0.293 : beat
    const span = pace * 6
    const line = (this.river !== (part === 2) ? riverAir : strain)[i]
    // Independent ambience, with restrained bird calls at the ends of phrases.
    this.contact(
      this.river ? 'brook' : 'wind',
      50,
      t,
      this.river ? 0.25 : 0.16,
      bar % 2 ? 0.51 : -0.51,
      this.ambience,
    )
    if (bar % 12 === 7) this.birds(t + 0.63)
    const pulse = this.ending || part === 1 || part === 3
    const melody = this.river || part === 1 ? 'flute' : part === 2 ? 'short' : 'harp'
    this.note('cello', bass, t, span + 0.135, 0.292, -0.23)
    if (this.ending || i === 7 || i === 15) this.note('horn', fifth, t + 0.08, span * 0.89, 0.219, 0.3)
    const pick =
      part === 2 ? [bass, top, third, fifth, third, top] : [bass + 12, fifth, third, top, 0, third]
    pick.forEach((n, k) => {
      if (n && (i % 8 !== 7 || k < 4))
        this.note('harp', n, t + pace * k, k === 0 ? 1.3 : 0.79, k ? 0.228 : 0.287, -0.45)
      if (pulse && (k === 0 || k === 3)) {
        this.note('drum', k === 0 ? 56 : 64, t + pace * k, 0.87, k === 0 ? 0.29 : 0.15, 0.32)
        this.note('short', top, t + pace * k + 0.022, 0.44, 0.232, 0.46)
      }
    })
    line.forEach((n, k) => {
      if (!n) return
      const at = t + pace * k + 0.021
      const following = line.findIndex((v, j) => j > k && v)
      const duration = (following < 0 ? 6 - k : following - k) * pace
      this.note(
        melody,
        n + 12,
        at,
        melody === 'harp' ? duration + 0.42 : duration + 0.056,
        melody === 'flute' ? 0.239 : 0.321,
        0.21,
      )
      if (this.ending || part === 3)
        this.note('flute', n + 12, at + 0.028, duration + 0.074, 0.165, -0.23)
    })
    return span
  }
  hit(name) {
    if (!this.on || document.hidden) return
    this.start()
    if (!this.ctx) return
    const t = this.ctx.currentTime + 0.014
    const tap = (kind, n, delay, level, pan) => this.contact(kind, n, t + delay, level, pan)
    const cue = (kind, n, delay, len, level, pan) =>
      this.note(kind, n, t + delay, len, level, pan, this.effects)
    switch (name) {
      case 'draw':
        tap('slide', 53, 0, 0.44, 0.2)
        break
      case 'rotate':
        tap('slide', 55, 0, 0.24, -0.24)
        tap('wood', 72, 0.022, 0.25)
        tap('wood', 66, 0.061, 0.14, 0.23)
        break
      case 'pawn':
        tap('wood', 79, 0, 0.39)
        tap('wood', 74, 0.038, 0.19)
        break
      case 'turn':
        cue('harp', 74, 0, 0.56, 0.26)
        break
      case 'river':
        this.contact('brook', 50, t, 0.6, 0, this.effects)
        cue('flute', 76, 0.071, 0.54, 0.25)
        break
      case 'win':
        for (const [j, n] of [50, 57, 62, 66, 69, 74, 78, 81, 86].entries())
          cue('harp', n, 0.102 * j, 1.49, 0.416, (j - 4) * 0.14)
        cue('horn', 50, 0, 0.81, 0.47, -0.3)
        cue('horn', 57, 0.61, 1.42, 0.35, 0.31)
        cue('flute', 74, 0.81, 1.21, 0.31)
        cue('drum', 53, 0.71, 0.91, 0.56)
        break
      default:
        tap('stone', 47, 0, 0.53, -0.12)
        tap('wood', 61, 0.026, 0.36)
        tap('wood', 54, 0.094, 0.133, 0.17)
        if (name === 'land') break
        if (name === 'road') {
          for (let i = 0; i < 4; i++) tap('wood', 49 + i, 0.14 + i * 0.092, 0.22, (i - 2) * 0.23)
          cue('short', 69, 0.47, 0.53, 0.37)
        } else if (name === 'city') {
          cue('drum', 54, 0.03, 0.75, 0.59)
          cue('horn', 50, 0.073, 0.47, 0.43)
          cue('horn', 57, 0.41, 0.91, 0.38)
        } else if (name === 'abbey') {
          cue('glock', 62, 0.08, 1.91, 0.5, -0.2)
          cue('glock', 69, 0.49, 1.71, 0.38, 0.21)
        } else if (name === 'farm') {
          cue('flute', 74, 0.07, 0.32, 0.28)
          cue('flute', 81, 0.33, 0.75, 0.23)
        } else if (name === 'score')
          for (const [j, n] of [74, 81, 86].entries()) cue('harp', n, j * 0.12, 0.79, 0.36)
    }
  }
}
