const instruments = {
  harp: [0, [68.92, 47.96, 71.89, 61.87, 75.89, 54.91]],
  pizz: [6, [57.04, 36.02, 49.96, 43]],
  clarinet: [10, [70.03, 82.05, 62.02, 74.03]],
  flute: [14, [68.98, 81, 63.97, 75.98, 88.01]],
  short: [19, [68.92, 61.87, 75.97]],
  glock: [22, [79.08]],
  bassoon: [23, [45.01, 48.05, 60.01, 64.03, 55]],
  click: [28, [60]],
}
// Original pieces. Each row starts with a chord, then eighth notes in MIDI notation.
// A zero holds the preceding note; a dash (-1) leaves room for an answer.
const harmony = {
  G: [43, 55, 59, 62],
  D: [38, 54, 57, 62],
  C: [36, 55, 60, 64],
  B: [47, 54, 59, 63],
  F: [41, 53, 57, 60],
  A: [45, 52, 57, 61],
  E: [40, 52, 56, 59],
  Bb: [46, 53, 58, 62],
  em: [40, 55, 59, 64],
  dm: [38, 53, 57, 62],
  am: [45, 52, 57, 60],
  gm: [43, 55, 58, 62],
}
const days = [
  // A little walking polka, two bars per row.
  {
    pulse: 0.264,
    lead: 'clarinet',
    answer: 'reed',
    bars: [
      ['G', 67, 71, 74, 0, 71, 69, 67, -1],
      ['D', 66, 69, 72, 0, 69, 66, 62, -1],
      ['D', 62, 66, 69, 72, 74, 72, 69, 66],
      ['G', 67, 0, 71, 0, 74, 0, -1, 62],
      ['G', 67, 71, 74, 0, 79, 0, 78, 74],
      ['C', 76, 72, 67, 0, 64, 0, 67, -1],
      ['D', 66, 67, 69, 72, 71, 69, 66, 62],
      ['G', 67, 0, -1, 71, 67, 0, 0, -1],
      ['C', 72, 0, 76, 0, 79, 76, 72, -1],
      ['G', 71, 0, 74, 0, 79, 74, 71, -1],
      ['D', 69, 72, 74, 78, 81, 0, 78, 74],
      ['G', 79, 0, 0, 74, 71, 0, -1, 67],
      ['C', 64, 0, 67, 72, 76, 74, 72, 67],
      ['G', 71, 74, 71, -1, 67, 0, 62, 0],
      ['D', 66, 69, 74, 0, 72, 69, 66, -1],
      ['G', 67, 0, 62, 0, 67, 0, 0, -1],
    ],
  },
  // The accordion waltz leans slightly into the second beat.
  {
    pulse: 0.317,
    lead: 'reed',
    answer: 'flute',
    bars: [
      ['am', 69, 0, 72, 71, 69, 64],
      ['E', 68, 0, 71, 0, 76, 0],
      ['E', 74, 0, 71, 68, 64, 68],
      ['am', 69, 0, 0, 0, -1, 64],
      ['dm', 65, 0, 69, 72, 74, 0],
      ['am', 72, 0, 69, 0, 64, 0],
      ['E', 68, 0, 71, 0, 74, 71],
      ['am', 69, 0, 0, 0, -1, -1],
      ['C', 76, 0, 79, 76, 72, 67],
      ['G', 74, 0, 0, 71, 67, 0],
      ['F', 69, 72, 77, 76, 72, 0],
      ['C', 67, 0, 0, 64, 67, 0],
      ['dm', 65, 0, 69, 0, 74, 72],
      ['am', 69, 0, 72, 76, 81, 0],
      ['E', 80, 0, 76, 74, 71, 68],
      ['am', 69, 0, 0, 0, 0, -1],
    ],
  },
  // Alternating pairs and triples underneath a D minor furiant.
  {
    pulse: 0.228,
    lead: 'short',
    answer: 'clarinet',
    bars: [
      ['dm', 62, 65, 69, 65, 74, 0],
      ['A', 73, 0, 69, 0, 64, -1],
      ['gm', 67, 70, 74, 79, 77, 74],
      ['dm', 69, 0, 65, 62, 0, -1],
      ['Bb', 70, 0, 65, 0, 62, 65],
      ['C', 67, 0, 72, 0, 76, 0],
      ['A', 73, 74, 76, 81, 76, 73],
      ['dm', 74, 0, -1, 69, 0, -1],
      ['F', 77, 0, 72, 0, 69, 0],
      ['C', 72, 0, 67, 0, 64, 0],
      ['gm', 67, 69, 70, 74, 79, 0],
      ['dm', 77, 76, 74, 69, 0, -1],
      ['Bb', 70, 0, 74, 0, 77, 74],
      ['gm', 79, 0, 74, 0, 70, 67],
      ['A', 69, 73, 76, 73, 69, 0],
      ['dm', 62, 0, 65, 74, 0, -1],
    ],
  },
  // A final jig. The invitation from day one returns above a new bass line.
  {
    pulse: 0.254,
    lead: 'flute',
    answer: 'reed',
    bars: [
      ['G', 74, 71, 67, 74, 0, 71],
      ['C', 72, 76, 79, 76, 0, 72],
      ['D', 69, 74, 78, 81, 78, 74],
      ['G', 79, 0, 0, 74, 0, -1],
      ['em', 76, 71, 67, 76, 74, 71],
      ['B', 75, 0, 71, 66, 0, 63],
      ['B', 59, 63, 66, 71, 75, 78],
      ['em', 76, 0, 0, 71, 0, -1],
      ['C', 72, 76, 79, 84, 0, 79],
      ['G', 83, 0, 79, 74, 71, 67],
      ['am', 69, 72, 76, 81, 79, 76],
      ['D', 78, 0, 74, 69, 0, 62],
      ['G', 67, 71, 74, 71, 69, 67],
      ['C', 72, 0, 64, 67, 0, 72],
      ['D', 69, 72, 74, 78, 81, 78],
      ['G', 79, 0, 74, 67, 0, -1],
    ],
  },
]
const hz = (key) => 440 * 2 ** ((key - 69) / 12)
const clamp = (n, a, b) => Math.max(a, Math.min(b, n))

// Simulate an accordion's two slightly detuned ranks with one cached spectrum.
// The same reeds serve as a lightweight fallback until acoustic samples arrive.
function bellows(ctx) {
  const spectrum = Float32Array.from([
    0, 1, 0.52, 0.77, 0.48, 0.23, 0.12, 0.16, 0.17, 0.093, 0.062, 0.05, 0.024, 0.018,
  ])
  const wave = ctx.createPeriodicWave(new Float32Array(spectrum.length), spectrum)
  return (out, key, t, duration, amp, pan, pair) => {
    const gain = ctx.createGain(),
      place = ctx.createStereoPanner()
    const end = t + duration,
      attack = Math.min(0.056, duration * 0.23)
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(amp * (pair ? 0.28 : 0.48), t + attack)
    gain.gain.linearRampToValueAtTime(amp * (pair ? 0.19 : 0.26), end - attack)
    gain.gain.linearRampToValueAtTime(0, end)
    place.pan.value = pan
    gain.connect(place).connect(out)
    for (const cents of pair ? [-6, 7] : [0]) {
      const osc = ctx.createOscillator()
      if (pair) osc.setPeriodicWave(wave)
      else osc.type = 'triangle'
      osc.detune.setValueAtTime(cents - 11, t)
      osc.detune.linearRampToValueAtTime(cents, t + attack)
      osc.detune.linearRampToValueAtTime(cents - 3, end)
      osc.frequency.value = hz(key)
      osc.connect(gain)
      osc.start(t)
      osc.stop(end + 0.002)
    }
  }
}
function sampler(ctx) {
  const reed = bellows(ctx)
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
  return (out, kind, key, t, duration, amp, pan = 0, bend = 0) => {
    if (kind === 'reed' || !bank) {
      return reed(
        out,
        key,
        t,
        kind === 'reed' ? duration : Math.min(0.57, duration),
        amp,
        pan,
        kind === 'reed',
      )
    }
    const [first, keys] = instruments[kind]
    let n = 0
    for (let i = 1; i < keys.length; i++) if (Math.abs(keys[i] - key) < Math.abs(keys[n] - key)) n = i
    const index = first + n,
      short = index >= 23
    const offset = short ? 23 * 2.25 + (index - 23) * 0.75 : index * 2.25
    const voice = ctx.createBufferSource(),
      gain = ctx.createGain(),
      place = ctx.createStereoPanner()
    voice.buffer = bank
    const rate = 2 ** ((key - keys[n]) / 12)
    const end = t + Math.min((short ? 0.68 : 2.14) / rate, duration)
    const hold = Math.min(0.105, (end - t) * 0.31)
    voice.playbackRate.setValueAtTime(rate * 2 ** (bend / 12), t)
    if (bend) voice.playbackRate.exponentialRampToValueAtTime(rate, t + Math.min(0.067, hold))
    place.pan.value = pan
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(amp, t + 0.004)
    gain.gain.setValueAtTime(amp, end - hold)
    gain.gain.linearRampToValueAtTime(0, end)
    voice.connect(gain).connect(place).connect(out)
    voice.start(t, offset + 0.017)
    voice.stop(end + 0.004)
  }
}

// Band-limited rustle, twig snaps, paper and footfalls come from the same noise floor.
// Synthesis happens once per texture, at low sample rate, never on the animation frame.
function forest(ctx) {
  const buffers = new Map()
  return (out, kind, t, amp, pan, pitch = 1) => {
    if (!buffers.has(kind)) {
      const rate = 16000,
        seconds = { leaves: 4.2, fire: 3.28, paper: 0.39, boot: 0.22, knock: 0.145 }[kind]
      const buffer = ctx.createBuffer(1, Math.floor(rate * seconds), rate)
      const data = buffer.getChannelData(0)
      let low = 0,
        mid = 0,
        pop = 0
      for (let i = 0; i < data.length; i++) {
        const u = i / rate,
          x = u / seconds,
          white = Math.random() * 2 - 1
        low += 0.033 * (white - low)
        mid += 0.24 * (white - mid)
        const edge = Math.sin(x * Math.PI)
        if (kind === 'leaves')
          data[i] =
            (low + 0.15 * mid) * edge * edge * (0.62 + 0.16 * Math.cos(7 * u) + 0.14 * Math.sin(u * 12))
        if (kind === 'fire') {
          if (Math.random() < 0.0007) pop = 0.37 + Math.random() * 0.33
          pop *= 0.991
          data[i] = (0.41 * low + 0.064 * mid + pop * white) * edge
        }
        if (kind === 'boot')
          data[i] =
            (0.38 * mid + 0.74 * low + 0.36 * Math.sin(2 * Math.PI * 117 * u)) * Math.exp(-26 * u)
        if (kind === 'paper') data[i] = mid * edge * (0.57 + 0.4 * Math.sin(u * 35))
        if (kind === 'knock')
          data[i] =
            (0.31 * white +
              0.48 * Math.sin(2 * Math.PI * 518 * u) +
              0.23 * Math.sin(2 * Math.PI * 1061 * u)) *
            Math.exp(-56 * u)
        data[i] *= Math.min(1, i / 8, (data.length - i) / 86)
      }
      buffers.set(kind, buffer)
    }
    const node = ctx.createBufferSource(),
      gain = ctx.createGain(),
      place = ctx.createStereoPanner()
    node.buffer = buffers.get(kind)
    node.playbackRate.value = pitch
    gain.gain.value = amp
    place.pan.value = pan
    node.connect(gain).connect(place).connect(out)
    node.start(t)
  }
}
function birds(ctx, out, t, amp, pan) {
  for (const [at, hz] of [
    [0, 1640],
    [0.176, 2160],
    [0.43, 1880],
  ]) {
    const osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      place = ctx.createStereoPanner()
    const when = t + at
    osc.frequency.setValueAtTime(hz, when)
    osc.frequency.exponentialRampToValueAtTime(hz * 1.48, when + 0.063)
    osc.frequency.exponentialRampToValueAtTime(hz * 0.87, when + 0.159)
    gain.gain.setValueAtTime(0, when)
    gain.gain.linearRampToValueAtTime(amp, when + 0.034)
    gain.gain.exponentialRampToValueAtTime(0.00001, when + 0.16)
    place.pan.value = pan
    osc.connect(gain).connect(place).connect(out)
    osc.start(when)
    osc.stop(when + 0.165)
  }
}

export class Music {
  constructor() {
    this.on = false
    this.day = 1
    this.solo = false
  }
  set(on) {
    this.on = !!on
    if (!this.ctx && this.on) {
      const AC = globalThis.AudioContext || globalThis.webkitAudioContext
      if (!AC) return
      try {
        this.ctx = new AC()
      } catch {
        return
      }
      const c = this.ctx
      this.sample = sampler(c)
      this.noise = forest(c)
      const bus = c.createGain(),
        limiter = c.createDynamicsCompressor()
      bus.gain.value = 0.69
      limiter.threshold.value = -12
      limiter.knee.value = 14
      bus.connect(limiter).connect(c.destination)
      this.out = bus
      this.visibility = () => this.transport()
      document.addEventListener('visibilitychange', this.visibility)
      this.reset()
    }
    this.transport()
  }
  scene({ day = 1, solo = false } = {}) {
    const next = clamp(Math.floor(Number(day)) || 1, 1, 4)
    this.solo = !!solo
    if (next !== this.day) {
      this.day = next
      if (this.ctx) this.reset()
    }
  }
  reset() {
    const c = this.ctx,
      now = c.currentTime
    if (this.score) this.score.gain.setTargetAtTime(0, now, 0.061)
    this.score = c.createGain()
    this.score.gain.value = 0
    this.score.gain.setTargetAtTime(0.87, now, 0.157)
    this.score.connect(this.out)
    const room = c.createGain(),
      echo = c.createDelay(),
      dark = c.createBiquadFilter()
    dark.frequency.value = 2400
    room.gain.value = 0.146
    echo.delayTime.value = days[this.day - 1].pulse * 0.68
    this.score.connect(dark).connect(echo).connect(room).connect(this.out)
    this.next = now + 0.114
    this.step = 0
    this.pump()
  }
  transport() {
    const c = this.ctx
    if (!c) return
    if (!this.on || document.hidden) {
      clearInterval(this.timer)
      this.timer = null
      c.suspend().catch(() => {})
      return
    }
    if (c.state !== 'running') c.resume().catch(() => {})
    if (this.timer) return
    this.pump()
    this.timer = setInterval(() => this.pump(), 180)
  }
  pump() {
    if (!this.on || document.hidden) return
    const now = this.ctx.currentTime
    if (this.next < now - 0.025) this.next = now + 0.045
    while (this.next < now + 0.79) {
      this.next += this.pulse(this.step++, this.next)
    }
  }
  pulse(step, t) {
    const { pulse, bars, lead, answer } = days[this.day - 1]
    const beats = bars[0].length - 1
    const j = Math.floor(step / beats),
      bar = j % bars.length,
      k = step % beats
    const [chord, ...notes] = bars[bar],
      [root, low, mid, high] = harmony[chord]
    const change = Math.floor(j / bars.length) % 3
    const solo = this.solo,
      camp = this.day === 3 || (solo && this.day === 2)
    const play = (kind, key, duration, amp, pan, delay = 0, bend = 0) =>
      this.sample(this.score, kind, key, t + delay, duration, amp, pan, bend)
    if (k === 0) {
      if (bar % 2 === 0 || camp)
        this.noise(this.score, camp ? 'fire' : 'leaves', t, camp ? 0.165 : 0.225, bar % 4 ? 0.48 : -0.48)
      if (bar === 7 && !camp) birds(this.ctx, this.score, t + 0.72, 0.014, 0.57)
    }
    const triple = this.day === 4 || (this.day === 3 && bar % 4 >= 2)
    const stride = triple ? 3 : 2
    const accent = k % stride === 0
    const bass = k === 0 || (this.day === 1 && k === 4) || (triple && k === 3)
    if (bass) {
      play('pizz', root + (k === 0 ? 0 : 7), 0.76, 0.415, -0.25)
      if (!solo && bar % 4 === 2) play('bassoon', root + 12, 0.38, 0.24, 0.27, 0.014)
    }
    if (!accent && (!triple || k % stride === 2)) {
      const v = this.day === 2 ? 0.17 : 0.137
      play('reed', low, pulse * 0.81, v, -0.43)
      play('reed', high, pulse * 0.78, v, -0.41, 0.013)
      if (!solo && this.day >= 3) play('short', mid + 12, 0.3, 0.126, 0.4)
    }
    if (this.day === 2 && accent && k !== 0) play('harp', mid, 0.96, 0.24, -0.29)
    if ((this.day === 1 && k === 2) || (this.day === 3 && k === 4) || (this.day === 4 && k === 1))
      play('harp', high, 0.84, 0.238, 0.24, 0.023)
    if (k === 0 && bar % 8 === 7) play('glock', high + 12, 1.16, 0.173, 0.55)
    const m = notes[k]
    if (m > 0) {
      const gap = notes.slice(k + 1).findIndex((n) => n !== 0)
      const len = (gap < 0 ? beats - k : gap + 1) * pulse
      const swap = change === 1
      const voice = (swap ? bar < 8 : bar >= 8) ? answer : lead
      const rest = notes[k + 1] === -1
      const up = voice === 'flute' && m < 64 ? 12 : 0
      play(
        voice,
        m + up,
        len * (rest ? 0.69 : 0.91) + 0.037,
        voice === 'reed' ? 0.245 : 0.281,
        0.14,
        0.016,
        k === 0 && bar % 4 === 0 ? -0.86 : 0,
      )
      if (!solo && change === 2 && accent) play('short', m - 12, 0.32, 0.194, -0.28, 0.032)
      if (solo && k === 0) play('harp', m, 0.88, 0.139, -0.32, 0.054)
    } else if (m === -1 && bar % 2 === 1) play('bassoon', root + 12, 0.34, 0.251, -0.15)
    return pulse
  }
  hit(kind = 'tap') {
    if (!this.on || !this.ctx || document.hidden) return
    const c = this.ctx,
      t = c.currentTime + 0.01
    const note = (kind, m, dt, duration, amp, pan = 0, bend = 0) =>
      this.sample(this.out, kind, m, t + dt, duration, amp, pan, bend)
    const noise = (kind, dt, amp, pan = 0, pitch = 1) =>
      this.noise(this.out, kind, t + dt, amp, pan, pitch)
    const flourish = (kind, line, gap, amp) =>
      line.forEach((n, i) => note(kind, n, i * gap, 0.69, amp, (i / line.length - 0.5) * 0.66))
    switch (kind) {
      case 'start':
        flourish('harp', [55, 62, 67, 71, 74], 0.083, 0.39)
        note('clarinet', 79, 0.34, 0.61, 0.24, 0.28, -0.82)
        break
      case 'move':
        noise('boot', 0, 0.45, -0.34, 0.87)
        noise('boot', 0.156, 0.33, 0.08, 1.04)
        noise('boot', 0.31, 0.41, 0.39, 0.96)
        note('click', 51, 0.318, 0.178, 0.43, 0.4)
        break
      case 'draw':
        noise('paper', 0, 0.32, -0.27, 1.38)
        noise('knock', 0.228, 0.31, 0.18, 0.83)
        break
      case 'recruit':
        note('bassoon', 52, 0, 0.33, 0.54, -0.18)
        note('bassoon', 55, 0.165, 0.36, 0.42, 0.12)
        note('clarinet', 72, 0.319, 0.394, 0.29, 0.34, -1.73)
        break
      case 'clover':
        flourish('glock', [76, 81, 88], 0.095, 0.34)
        break
      case 'activate':
        noise('knock', 0, 0.37)
        note('short', 67, 0.028, 0.239, 0.38)
        note('short', 74, 0.154, 0.34, 0.33, 0.29)
        break
      case 'quest':
        flourish('harp', [50, 57, 62, 66, 69, 74], 0.071, 0.355)
        note('flute', 74, 0.35, 0.56, 0.251)
        break
      case 'day':
        noise('paper', 0, 0.243)
        note('glock', 67, 0.07, 1.21, 0.284, -0.24)
        note('glock', 74, 0.33, 1.18, 0.253, 0.24)
        break
      case 'bird':
        birds(c, this.out, t, 0.047, 0.34)
        break
      case 'win':
        flourish('harp', [43, 50, 55, 59, 62, 67, 71, 74, 79], 0.076, 0.398)
        note('reed', 67, 0.61, 0.72, 0.294, -0.32)
        note('reed', 71, 0.64, 0.74, 0.24, -0.18)
        note('clarinet', 74, 0.67, 0.76, 0.26, 0.23)
        note('glock', 79, 0.72, 1.51, 0.32, 0.42)
        break
      default:
        noise('knock', 0, 0.36, 0, 0.96 + Math.random() * 0.13)
        note('click', 56, 0.022, 0.103, 0.21)
    }
  }
}
