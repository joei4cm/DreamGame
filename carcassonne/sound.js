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

export class Music {
  constructor() {
    this.on = true
    this.bar = 0
    this.buffers = new Map()
  }
  start() {
    const Context = globalThis.AudioContext || globalThis.webkitAudioContext
    if (!this.on || !Context) return
    if (!this.ctx) {
      const ctx = (this.ctx = new Context())
      const bus = (this.bus = ctx.createGain())
      bus.gain.value = 0.72
      bus.connect(ctx.destination)
      // Muted reflections instead of a long reverb that clouds the board clicks.
      const delay = ctx.createDelay()
      delay.delayTime.value = beat * 1.5
      const dark = ctx.createBiquadFilter()
      dark.frequency.value = 1950
      const wet = ctx.createGain()
      wet.gain.value = 0.18
      bus.connect(delay).connect(dark).connect(wet)
      wet.connect(ctx.destination)
      wet.connect(delay)
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {})
    if (this.timer) return
    this.next = this.ctx.currentTime + 0.05
    const schedule = () => {
      const now = this.ctx.currentTime
      if (this.next < now) this.next = now + 0.04
      while (this.next < now + 0.48) {
        this.phrase(this.next, this.bar)
        this.next += beat * 6
        this.bar = (this.bar + 1) % 64
      }
    }
    schedule()
    this.timer = setInterval(schedule, 150)
  }
  set(on) {
    this.on = !!on
    if (this.on) this.start()
    else {
      clearInterval(this.timer)
      this.timer = null
    }
    if (this.bus) this.bus.gain.setTargetAtTime(this.on ? 0.72 : 0, this.ctx.currentTime, 0.025)
  }
  // Damped string with a short pick transient, stiff-string overtones and
  // sympathetic octave. Cache each pitch rather than synthesising every bar.
  sample(kind, note) {
    const key = kind + note
    if (this.buffers.has(key)) return this.buffers.get(key)
    const rate = this.ctx.sampleRate
    const string = kind === 'lute'
    const buffer = this.ctx.createBuffer(1, Math.round(rate * (string ? 1.36 : 0.23)), rate)
    const data = buffer.getChannelData(0)
    const w = 2 * Math.PI * hz(note)
    let last = 0
    for (let i = 0; i < data.length; i++) {
      const t = i / rate
      const x = t * w
      last = last * 0.63 + (Math.random() - 0.5) * 0.74
      if (string) {
        const body =
          0.54 * Math.sin(x) +
          0.13 * Math.sin(x * 1.003) +
          0.21 * Math.sin(x * 2.002) * Math.exp(-t * 3) +
          0.1 * Math.sin(x * 3.01) * Math.exp(-t * 5)
        data[i] = body * Math.exp(-4.7 * t) * Math.min(1, t * 600) + 0.11 * last * Math.exp(-120 * t)
      } else {
        const strike = 0.51 * Math.sin(x) + 0.27 * Math.sin(1.66 * x) + 0.14 * Math.sin(3.61 * x)
        data[i] = strike * Math.exp(-t * 35) + last * Math.exp(-t * 85)
      }
    }
    this.buffers.set(key, buffer)
    return buffer
  }
  strike(note, time, level, kind = 'lute') {
    const node = this.ctx.createBufferSource()
    node.buffer = this.sample(kind, note)
    const gain = this.ctx.createGain()
    gain.gain.value = level
    node.connect(gain).connect(this.bus)
    node.start(time)
  }
  flute(note, time, duration) {
    const osc = this.ctx.createOscillator(),
      gain = this.ctx.createGain()
    const f = hz(note)
    osc.frequency.setValueAtTime(f * 0.986, time)
    osc.frequency.exponentialRampToValueAtTime(f, time + 0.056)
    osc.frequency.linearRampToValueAtTime(f * 1.003, time + duration * 0.6)
    osc.frequency.linearRampToValueAtTime(f * 0.999, time + duration)
    gain.gain.setValueAtTime(0, time)
    gain.gain.linearRampToValueAtTime(0.057, time + 0.066)
    gain.gain.linearRampToValueAtTime(0.037, time + duration * 0.77)
    gain.gain.linearRampToValueAtTime(0, time + duration + 0.052)
    osc.connect(gain).connect(this.bus)
    osc.start(time)
    osc.stop(time + duration + 0.07)
  }
  phrase(time, bar) {
    const i = bar % 16
    const [bass, fifth, third, top] = changes[i]
    const part = Math.floor(bar / 16)
    const picking =
      part === 2 ? [bass, top, third, fifth, third, top] : [bass, fifth, third, top, 0, third]
    picking.forEach((n, j) => {
      if (n && (i % 8 !== 7 || j < 4)) this.strike(n, time + j * beat, j ? 0.07 : 0.147)
    })
    if (part === 2) return
    const tune = strain[i]
    tune.forEach((n, j) => {
      if (!n) return
      const when = time + beat * j + 0.013
      if (part === 1 || (part === 3 && i >= 8)) {
        const next = tune.findIndex((v, k) => k > j && v)
        this.flute(n + 12, when, ((next < 0 ? 6 : next) - j) * beat * 0.92)
      } else this.strike(n + 12, when, 0.107)
    })
  }
  hit(name) {
    if (!this.on) return
    this.start()
    if (!this.ctx) return
    const t = this.ctx.currentTime
    const tap = (note, offset, level) => this.strike(note, t + offset, level, 'wood')
    if (name === 'rotate') {
      tap(72, 0, 0.19)
      tap(66, 0.039, 0.12)
    }
    if (name === 'land') {
      tap(48, 0, 0.56)
      tap(60, 0.023, 0.32)
      tap(53, 0.081, 0.13)
    }
    if (name === 'pawn') {
      tap(79, 0, 0.36)
      tap(74, 0.034, 0.2)
    }
    if (name === 'turn') this.strike(74, t, 0.13)
    const flourish =
      name === 'win' ? [50, 57, 62, 66, 69, 74, 78, 81, 86] : name === 'score' ? [74, 81, 86] : []
    flourish.forEach((n, i) => this.strike(n, t + i * 0.098, 0.25))
  }
}
