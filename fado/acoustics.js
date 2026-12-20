import { ensemble } from './instruments.js'
// Sampled strings and original synthesis. All voices share a compressor and a short, damped room return.
export function studio(ctx) {
  const master = ctx.createDynamicsCompressor()
  master.threshold.value = -14
  master.ratio.value = 4
  master.attack.value = 0.004
  master.release.value = 0.18
  master.connect(ctx.destination)
  const send = ctx.createConvolver(),
    impulse = ctx.createBuffer(2, (ctx.sampleRate * 1.38) | 0, ctx.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch)
    for (let i = 0; i < data.length; i++)
      data[i] =
        (Math.random() * 2 - 1) *
        Math.exp((-7.4 * i) / data.length) *
        (i > ctx.sampleRate * 0.016 ? 1 : 0)
  }
  send.buffer = impulse
  const wet = ctx.createGain()
  wet.gain.value = 0.21
  send.connect(wet).connect(master)
  function channel() {
    const bus = ctx.createGain()
    bus.connect(master)
    bus.connect(send)
    return bus
  }
  const music = channel(),
    fx = channel(),
    street = channel(),
    cafe = channel(),
    house = channel()
  // Reduce shellac hiss above the intelligibility band. A small broad
  // lift at the singer's formants helps on phone speakers. The cues are
  // clocked from the source before this EQ, never from a processed mix.
  const vinyl = ctx.createBiquadFilter()
  vinyl.type = 'highshelf'
  vinyl.frequency.value = 3750
  vinyl.gain.value = -3.2
  const presence = ctx.createBiquadFilter()
  presence.type = 'peaking'
  presence.frequency.value = 1460
  presence.Q.value = 0.78
  presence.gain.value = 1.1
  vinyl.connect(presence).connect(music)
  const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate)
  const wave = noise.getChannelData(0)
  for (let j = 0; j < wave.length; j++) wave[j] = Math.random() * 2 - 1
  function gain(bus, value, seconds = 0.15) {
    bus.gain.setTargetAtTime(value, ctx.currentTime, seconds)
  }
  function route(src, bus, t, v, d, pan, attack = 0.002) {
    const env = ctx.createGain(),
      pos = ctx.createStereoPanner()
    pos.pan.value = Math.min(1, Math.max(-1, pan))
    env.gain.setValueAtTime(0.00001, t)
    env.gain.exponentialRampToValueAtTime(Math.max(0.0001, v), t + attack)
    env.gain.exponentialRampToValueAtTime(0.00001, t + attack + d)
    src.connect(env).connect(pos).connect(bus)
  }
  function hiss(bus, t, hz, q, v, d, pan, attack) {
    const src = ctx.createBufferSource(),
      band = ctx.createBiquadFilter()
    band.type = 'bandpass'
    band.frequency.value = hz
    band.Q.value = q
    src.buffer = noise
    src.loop = true
    src.connect(band)
    route(band, bus, t, v, d, pan, attack)
    src.start(t, Math.random() * 2)
    src.stop(t + d + (attack || 0) + 0.03)
  }
  function tone(bus, t, hz, v, d, pan, fall = 1, attack = 0.002) {
    const o = ctx.createOscillator()
    o.frequency.setValueAtTime(hz, t)
    o.frequency.exponentialRampToValueAtTime(hz * fall, t + d)
    route(o, bus, t, v, d, pan, attack)
    o.start(t)
    o.stop(t + d + attack + 0.02)
  }
  // Precompute a plucked, stiff string at a few pitches. Higher modes
  // decay earlier; the bridge and body emphasize a changing subset of modes.
  const sample = ensemble(ctx)
  const attacks = []
  let stage
  function release() {
    attacks.length = 0
    if (!stage) return
    // Fade the outgoing performance, including notes queued just ahead of
    // the playhead. No new source can feed the retired submix.
    gain(stage, 0, 0.016)
    stage = null
  }
  function hands(now) {
    let bass = 0,
      pick = 0
    for (const hit of attacks) {
      const age = now - hit.t
      if (age < 0 || age > 0.6) continue
      const level = hit.velocity * Math.exp(-age * 11)
      if (hit.steel) pick = Math.max(pick, level)
      else bass = Math.max(bass, level)
    }
    return { bass, pick }
  }
  const cache = new Map()
  function string(key, t, velocity, steel = false, short = false, slide = false) {
    attacks.push({ t, steel, velocity: Math.min(1, velocity * (steel ? 6 : 7)) })
    if (attacks.length > 32) attacks.shift()
    if (!stage) {
      stage = ctx.createGain()
      stage.connect(music)
    }
    if (sample(key, t, velocity, steel, short, slide, stage)) return
    const rate = 24000,
      root = Math.round(key / 3) * 3,
      id = root + ':' + steel
    if (!cache.has(id)) {
      const buf = ctx.createBuffer(1, rate * 2, rate),
        out = buf.getChannelData(0)
      const base = 440 * 2 ** ((root - 69) / 12)
      for (let n = 1; n <= (steel ? 19 : 12); n++) {
        const f = base * n * Math.sqrt(1 + n * n * (steel ? 0.000035 : 0.000016))
        if (f > 9600) break
        const body =
          1 + 0.6 * Math.exp(-(((f - 190) / 59) ** 2)) + 0.27 * Math.exp(-(((f - 480) / 115) ** 2))
        const amp = (body * Math.sin(n * (steel ? 0.44 : 0.79))) / n ** (steel ? 1.09 : 1.22)
        const decay = Math.exp(-(3.1 + n * (steel ? 0.63 : 1.32)) / rate)
        const delta = 2 * Math.cos((2 * Math.PI * f) / rate) * decay,
          loss = decay * decay
        let x = 0,
          y = Math.sin((2 * Math.PI * f) / rate) * amp
        for (let i = 0; i < out.length; i++) {
          const z = delta * y - loss * x
          x = y
          y = z
          out[i] += z
        }
      }
      for (let i = 0; i < out.length; i++)
        out[i] = Math.tanh(out[i]) * Math.min(1, i / 72, (out.length - i) / 140)
      cache.set(id, buf)
    }
    const pan = steel ? -0.28 : 0.25
    for (const cents of steel ? [-4, 4] : [0]) {
      const node = ctx.createBufferSource()
      node.buffer = cache.get(id)
      node.playbackRate.value = 2 ** ((key - root + cents / 100) / 12)
      const when = t + (cents > 0 ? 0.009 : 0)
      route(node, stage, when, velocity * (steel ? 0.66 : 1), short ? 0.75 : 3.8, pan)
      node.start(when)
    }
    hiss(stage, t, steel ? 3200 : 1390, 1, velocity * 0.12, 0.064, pan)
  }
  function ring(bus, t, f, v, d, x, modes) {
    hiss(bus, t, 3340, 1, v * 0.77, 0.067, x)
    modes.forEach((m, i) => tone(bus, t, f * m, v / (1 + i * 0.64), d / (1 + i * 0.28), x))
  }
  function coin(t, x) {
    for (const [delay, amp] of [
      [0, 1],
      [0.105, 0.62],
      [0.169, 0.4],
      [0.211, 0.22],
      [0.243, 0.13],
    ]) {
      ring(
        fx,
        t + delay,
        1670 + Math.random() * 105,
        0.055 * amp,
        0.37,
        x + delay,
        [1, 1.59, 2.73, 3.08, 4.17],
      )
      tone(fx, t + delay, 280, 0.097 * amp, 0.11, x, 0.52)
    }
  }
  function glass(bus, t, x) {
    ring(bus, t, 1290, 0.042, 1.4, x, [1, 2.4, 4.33])
    ring(bus, t + 0.071, 1546, 0.032, 1.16, x + 0.19, [1, 2.51, 4.14])
  }
  function dine(bus, t, x) {
    ring(bus, t, 685, 0.029, 0.26, x, [1, 1.36, 2.22, 3.17])
    hiss(bus, t + 0.08, 2340, 3, 0.074, 0.4, x, 0.074)
    ring(bus, t + 0.29, 2210, 0.021, 0.32, x - 0.12, [1, 1.49, 2.5])
    // Knife, fork and a short bite.
    for (let i = 0; i < 8; i++)
      hiss(bus, t + 0.59 + i * 0.028, 500 + Math.random() * 1700, 1, 0.028, 0.058, x)
  }
  function pour(bus, t, x) {
    hiss(bus, t, 980, 0.85, 0.051, 1.36, x, 0.126)
    for (let i = 0; i < 26; i++)
      tone(bus, t + i * 0.031, 280 + 13 * i + Math.random() * 139, 0.016, 0.079, x, 1.54)
    glass(bus, t + 1.03, x)
  }
  function steps(bus, t, x) {
    for (let i = 0; i < 4; i++) {
      const u = t + i * 0.262,
        pan = x + i * 0.12
      tone(bus, u, 175, 0.047, 0.131, pan, 0.56)
      hiss(bus, u, 770, 0.94, 0.1, 0.14, pan)
      hiss(bus, u + 0.064, 2330, 0.83, 0.024, 0.16, pan)
    }
  }
  function tram(bus, t) {
    for (let i = 0; i < 2; i++)
      ring(bus, t + 0.42 * i, 746, 0.053, 1.14, -0.65 + i * 0.19, [1, 1.51, 2.06, 2.76, 3.81])
    for (let i = 0; i < 17; i++) {
      const u = t + i * 0.157,
        pan = i * 0.11 - 0.88
      hiss(bus, u, 151, 0.76, 0.132, 0.694, pan, 0.052)
      tone(bus, u, 86 + (i % 2) * 11, 0.048, 0.29, pan, 0.93)
      hiss(bus, u + 0.061, 896, 1.6, 0.034, 0.283, pan)
    }
  }
  function applause(bus, t) {
    for (let i = 0; i < 64; i++) {
      const x = Math.random() * 1.8 - 0.9,
        at = t + Math.random() * 1.65
      hiss(bus, at, 754 + Math.random() * 520, 0.88, 0.111, 0.185, x)
      hiss(bus, at + 0.006, 3150, 1, 0.048, 0.082, x)
    }
  }
  // Unintelligible, distant vowel-like formants behind occupied tables.
  function murmur(bus, t, x) {
    for (let j = 0; j < 3; j++) {
      const at = t + j * 0.21
      for (const f of [390, 810, 1480])
        hiss(bus, at, f * (0.74 + Math.random() * 0.52), 5, 0.054, 0.49, x, 0.092)
    }
  }
  function ambient(kind, t, x) {
    if (kind === 'street') {
      steps(street, t, x)
      if (Math.random() < 0.43) tram(street, t + 0.15)
      else {
        murmur(street, t + 0.16, x)
        tone(street, t + 0.5, 823, 0.012, 0.89, -x, 0.62, 0.14)
      }
    } else if (kind === 'cafe') {
      murmur(cafe, t, x)
      ;[dine, glass, pour][Math.floor(Math.random() * 3)](cafe, t + 0.37, -x)
    } else if (kind === 'house') hiss(house, t, 440, 1.8, 0.036, 1.52, x, 0.56)
  }
  function cue(k, t) {
    if (['hire', 'sign', 'cash', 'critic', 'raise'].includes(k)) coin(t, -0.22)
    if (k === 'close') {
      coin(t, 0.13)
      coin(t + 0.24, -0.22)
    }
    if (k === 'seat' || k === 'dine') dine(fx, t, 0.42)
    if (k === 'seat' || k === 'bar' || k === 'pour') pour(fx, t + 0.27, -0.48)
    if (k === 'glass' || k === 'renew') glass(fx, t, 0.09)
    if (k === 'place') steps(fx, t, -0.23)
    if (k === 'tram') tram(fx, t)
    if (['clap', 'star', 'post', 'curtain'].includes(k)) applause(fx, t)
    if (['compose', 'note', 'bonusNote', 'star'].includes(k)) {
      hiss(fx, t, 1267, 1.3, 0.091, 0.38, -0.08, 0.066)
      ;[440, 554, 659].forEach((hz, i) => tone(fx, t + 0.12 * i, hz, 0.047, 0.77, 0.1))
    }
  }
  return { music, vinyl, fx, street, cafe, house, gain, string, cue, ambient, release, hands }
}
