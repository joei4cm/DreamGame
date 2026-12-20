// Original 6/8 rondalla miniature "季风回航". One pulse is an eighth note.
// A, A', B, C are written out separately. The bandurria and bowed lines trade the lead.
const chords = {
  d: [38, 57, 62, 65],
  g: [43, 55, 58, 62],
  a: [33, 57, 61, 64],
  f: [41, 57, 60, 65],
  b: [34, 53, 58, 62],
  c: [36, 55, 60, 64],
  e: [40, 55, 58, 64],
  D: [38, 57, 62, 66],
}
const bars = [
  ['d', 74, 0, 69, 65, 67, 69],
  ['g', 70, 0, 67, 62, 0, 65],
  ['a', 64, 0, 67, 69, 73, 0],
  ['d', 74, 0, 0, 0, 69, 72],
  ['b', 74, 0, 77, 79, 77, 74],
  ['f', 72, 0, 69, 65, 0, 67],
  ['e', 70, 0, 69, 67, 64, 0],
  ['a', 69, 0, 0, 0, 0, 73],
  ['d', 74, 0, 69, 65, 0, 62],
  ['g', 67, 0, 70, 74, 0, 70],
  ['a', 73, 0, 76, 79, 76, 73],
  ['d', 74, 0, 0, 0, 72, 69],
  ['b', 70, 0, 74, 77, 0, 74],
  ['g', 79, 0, 0, 77, 74, 70],
  ['a', 69, 0, 73, 76, 73, 69],
  ['d', 74, 0, 0, 0, 0, 0],
  ['f', 69, 0, 72, 77, 0, 0],
  ['c', 79, 0, 76, 72, 0, 67],
  ['d', 69, 0, 74, 77, 76, 74],
  ['b', 70, 0, 0, 0, 65, 67],
  ['g', 70, 0, 67, 74, 0, 77],
  ['d', 81, 0, 0, 77, 76, 74],
  ['e', 76, 0, 70, 67, 0, 64],
  ['a', 69, 0, 73, 76, 0, 0],
  ['d', 77, 0, 76, 74, 69, 0],
  ['c', 79, 0, 76, 72, 0, 67],
  ['b', 70, 0, 74, 77, 74, 70],
  ['a', 69, 0, 0, 0, 0, 64],
  ['g', 67, 0, 70, 74, 0, 77],
  ['d', 76, 74, 69, 65, 0, 62],
  ['a', 64, 0, 69, 73, 0, 76],
  ['D', 74, 0, 0, 0, 0, 0],
]
const freq = (m) => 440 * 2 ** ((m - 69) / 12)
const tau = 2 * Math.PI
const pulse = 0.245
// Instrument samples are generated locally, without requests or third-party recordings.
function voice(ctx, kind, m) {
  const rate = 24000
  const seconds = {
    bass: 1.38,
    string: 2.7,
    lute: 1.48,
    metal: 1.25,
    drum: 0.52,
    surf: 3.4,
    dice: 0.105,
  }[kind]
  const out = ctx.createBuffer(1, Math.floor(seconds * rate), rate)
  const data = out.getChannelData(0)
  const f = freq(m),
    step = (f * tau) / rate
  const sin = Math.sin,
    exp = Math.exp
  let low = 0,
    mid = 0
  for (let i = 0; i < data.length; i++) {
    const t = i / rate,
      p = step * i,
      noise = Math.random() * 2 - 1
    low += 0.043 * (noise - low)
    mid += 0.29 * (noise - mid)
    let v
    if (kind === 'lute' || kind === 'bass') {
      // Short pick transient and two courses, each partial decays at its own speed.
      const bass = kind === 'bass'
      const first = sin(p) + 0.76 * sin(p * 1.0034 + 0.14)
      const body = first + 0.58 * exp(-2 * t) * sin(p * 2.0006) + 0.34 * exp(-5 * t) * sin(3.008 * p)
      v = 0.34 * body * exp(-(bass ? 2.7 : 3.6) * t) + 0.11 * mid * exp(-55 * t)
      if (!bass) v += 0.15 * exp(-8 * t) * sin(p * 5.022)
    } else if (kind === 'string') {
      const vibrato = 0.18 * sin(33 * t + m)
      const a = p + vibrato,
        b = p * 1.004 - 0.7 * vibrato
      v =
        0.21 *
        (sin(a) +
          sin(b) +
          sin(0.996 * p + 0.04) +
          0.34 * sin(2 * b) +
          0.24 * sin(3 * a) +
          0.13 * sin(5 * b) +
          0.12 * mid)
    } else if (kind === 'metal') {
      v = 0.38 * exp(-4 * t) * (sin(p) + 0.51 * sin(p * 2.69) + 0.24 * sin(p * 4.13) * exp(-9 * t))
    } else if (kind === 'drum') {
      v = 0.81 * exp(-10 * t) * sin(p + 9 * (1 - exp(-48 * t))) + 0.35 * exp(-24 * t) * mid
    } else if (kind === 'surf') {
      v = (low + 0.23 * mid) * sin((Math.PI * t) / seconds) ** 2 * (0.68 + 0.16 * sin(t * 4))
    } else {
      v = exp(-68 * t) * (0.55 * mid + 0.5 * sin(p) + 0.35 * sin(p * 1.68) + 0.28 * noise)
    }
    data[i] = v * Math.min(1, i / 20, (data.length - i) / 240)
  }
  return out
}

const instruments = {
  pizz: [0, [57.04, 36.02, 49.96, 43]],
  cello: [4, [57.04, 49.96, 43]],
  horn: [7, [57, 59.99, 49.9, 55]],
  short: [11, [68.92, 61.87, 75.97]],
  fiddle: [14, [57.04, 69.02, 64.07, 76.06]],
  flute: [18, [68.98, 81, 63.97, 75.98, 88.01]],
  tambourine: [23, [60]],
  click: [24, [60]],
  drum: [25, [60]],
  glock: [26, [79.08]],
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

export function Sound() {
  let ctx,
    bus,
    wet,
    timer,
    enabled = false,
    index = 0,
    next = 0,
    circuit = 0
  const samples = new Map()
  let sampled,
    phase = 'auction'
  const volumes = { music: 1, ambience: 1, effects: 1 }
  const tracks = {}
  function mix(settings) {
    for (const [key, value] of Object.entries(settings)) {
      if (!(key in volumes) || !Number.isFinite(+value)) continue
      volumes[key] = Math.min(1, Math.max(0, +value))
      if (ctx) tracks[key].gain.setTargetAtTime(volumes[key], ctx.currentTime, 0.04)
    }
  }
  function init() {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    ctx = new AC()
    bus = ctx.createGain()
    bus.gain.value = 0.64
    sampled = ensemble(ctx)
    for (const [key, volume] of Object.entries(volumes)) {
      const fader = ctx.createGain()
      fader.gain.value = volume
      fader.connect(bus)
      tracks[key] = fader
    }
    const limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value = -12
    limiter.ratio.value = 5
    bus.connect(limiter).connect(ctx.destination)
    // Parallel early and late reflections over the quay.
    wet = ctx.createGain()
    wet.gain.value = 0.132
    tracks.music.connect(wet)
    const filter = ctx.createBiquadFilter()
    filter.frequency.value = 2800
    wet.connect(filter)
    for (const dt of [0.092, 0.154, 0.247]) {
      const echo = ctx.createDelay()
      echo.delayTime.value = dt
      filter.connect(echo).connect(bus)
    }
  }
  function sound(track, kind, m, start, volume, pan = 0, duration = 2.9) {
    const out = tracks[track]
    if (kind === 'bass' && sampled(out, 'pizz', m, start, Math.min(duration, 1.3), volume * 1.45, pan))
      return
    if (kind === 'drum' && sampled(out, 'drum', m + 23, start, 0.85, volume * 1.41, pan)) return
    if (kind === 'string' && sampled(out, m < 56 ? 'cello' : 'fiddle', m, start, duration, volume, pan))
      return
    if (kind === 'dice') sampled(out, 'click', m - 17, start, 0.124, volume * 0.45, pan)
    const anchor = kind === 'lute' || kind === 'string' || kind === 'bass' ? Math.round(m / 5) * 5 : m
    const key = kind + anchor
    if (!samples.has(key)) samples.set(key, voice(ctx, kind, anchor))
    const s = ctx.createBufferSource(),
      gain = ctx.createGain()
    s.buffer = samples.get(key)
    s.playbackRate.value = 2 ** ((m - anchor) / 12)
    const level = gain.gain
    level.setValueAtTime(0, start)
    level.linearRampToValueAtTime(
      volume,
      start + (kind === 'string' ? Math.min(duration * 0.4, 0.215) : 0.002),
    )
    level.setValueAtTime(volume, start + duration * (kind === 'string' ? 0.7 : 0.85))
    level.linearRampToValueAtTime(0, start + duration)
    const stereo = ctx.createStereoPanner()
    stereo.pan.value = pan
    s.connect(gain).connect(stereo)
    stereo.connect(out)
    s.start(start)
    s.stop(start + duration + 0.005)
  }
  function soundscape(j, t) {
    const pan = j % 4 ? -0.36 : 0.34
    sound('ambience', 'surf', 55, t, 0.223, pan, 3.4)
    if (j % 6 === 2) sound('ambience', 'surf', 55, t + 1.23, 0.144, -pan, 2.82)
    if (j % 12 === 4) {
      sampled(tracks.ambience, 'glock', 62, t + 0.52, 1.96, 0.096, -0.66)
      sampled(tracks.ambience, 'glock', 57, t + 1.1, 1.81, 0.088, 0.32)
    }
    // Distant seabirds rise in pitch before gliding back down.
    if (j % 14 !== 0) return
    for (const off of [0.6, 1.07]) {
      const osc = ctx.createOscillator(),
        gain = ctx.createGain(),
        place = ctx.createStereoPanner()
      const at = t + off
      osc.frequency.setValueAtTime(853, at)
      osc.frequency.exponentialRampToValueAtTime(1432, at + 0.11)
      osc.frequency.exponentialRampToValueAtTime(806, at + 0.345)
      gain.gain.setValueAtTime(0, at)
      gain.gain.linearRampToValueAtTime(0.011, at + 0.09)
      gain.gain.linearRampToValueAtTime(0, at + 0.36)
      place.pan.value = -0.61
      osc.connect(gain).connect(place).connect(tracks.ambience)
      osc.start(at)
      osc.stop(at + 0.39)
    }
  }
  function score(i, t) {
    const note = (...args) => sound('music', ...args)
    const j = Math.floor(i / 6),
      k = i % 6
    const [chord, ...line] = bars[j]
    const [root, a, b, c] = chords[chord]
    const atSea = ['start', 'roll', 'pilot', 'board', 'plunder'].includes(phase)
    const danger = phase === 'plunder' || phase === 'board'
    const bridge = j >= 16 && j < 24
    const swell = (j >= 8 && j < 16) || j >= 24 || atSea
    if (!k) {
      note('bass', root, t, 0.325, -0.1)
      if (j % 2 === 0) soundscape(j, t)
      if (swell || bridge) note('string', b - 12, t, 0.204, -0.35, 1.67)
      if (swell) note('string', c - 12, t + 0.04, 0.132, 0.41, 1.49)
      if (danger) sampled(tracks.music, 'horn', root + 12, t, 1.14, 0.25, -0.35)
    }
    if (k === 3) note('bass', root + 7, t, 0.175, 0.05, 0.78)
    const pick = (circuit % 2 ? [a, c, b, a, b, c] : [a, b, c, a, c, b])[k]
    note('lute', pick, t + 0.013, 0.122, -0.43, 0.86)
    if (atSea && k % 3 === 1) sampled(tracks.music, 'short', c, t + 0.01, 0.4, 0.219, -0.25)
    const m = line[k]
    if (m) {
      const sustain = line.slice(k + 1).findIndex(Boolean)
      const length = (sustain === -1 ? 6 - k : sustain + 1) * pulse
      if (danger || bridge || circuit % 2) note('string', m, t, 0.254, 0.22, length + 0.135)
      else sampled(tracks.music, 'flute', m, t + 0.016, length + 0.065, 0.18, 0.4)
      note('lute', m, t, bridge ? 0.134 : 0.213, 0.27, length + 0.31)
      if (swell && length >= 0.73)
        for (let n = 1; n < 5; n++) note('lute', m, t + 0.105 * n, 0.092, 0.3, 0.24)
    }
    if (swell && (k === 0 || k === 3 || (danger && k === 5))) note('drum', 37, t, k === 0 ? 0.26 : 0.15)
    if (atSea && k === 3) sampled(tracks.music, 'tambourine', 62, t, 0.37, 0.134, 0.57)
    if (j % 8 === 7 && !k) note('metal', a + 12, t, 0.081, 0.48)
  }
  function pump() {
    if (!enabled || document.hidden) return
    const t = ctx.currentTime
    if (next < t - 0.04) next = t + 0.05
    while (next < t + 0.46) {
      score(index, next)
      if (++index === bars.length * 6) {
        index = 0
        circuit++
      }
      next += pulse
    }
  }
  function activity() {
    if (!ctx) return
    clearInterval(timer)
    if (!enabled || document.hidden) {
      ctx.suspend().catch(() => {})
      return
    }
    ctx.resume().catch(() => {})
    pump()
    timer = setInterval(pump, 140)
  }
  function enable(on) {
    if (on && !ctx) {
      try {
        init()
      } catch {
        return
      }
      if (!ctx) return
      document.addEventListener('visibilitychange', activity)
    }
    enabled = !!on
    activity()
  }
  function play(event) {
    if (!ctx || !enabled || document.hidden || !event) return
    const note = (...args) => sound('effects', ...args)
    if (!['wake', 'arrival', 'skip', 'pass', 'redeem', 'mortgage'].includes(event.type))
      phase = event.type
    const t = ctx.currentTime + 0.016
    const coin = (count = 3) => {
      for (let i = 0; i < count; i++)
        note('metal', [88, 93, 100, 95][i % 4], t + i * 0.069, 0.23 - 0.012 * i, i % 2 ? -0.32 : 0.3)
    }
    const hit = (m, delay = 0) => note('dice', m, t + delay, 0.4)
    switch (event.type) {
      case 'wake':
        note('surf', 55, t, 0.47, -0.4, 1.3)
        note('surf', 55, t + 0.31, 0.32, 0.55, 1.89)
        break
      case 'arrival':
        sampled(tracks.effects, 'glock', 66, t, 1.54, 0.45, -0.2)
        sampled(tracks.effects, 'glock', 74, t + 0.29, 1.47, 0.44, 0.2)
        break
      case 'roll':
        for (let i = 0; i < 13; i++)
          note(
            'dice',
            60 + [8, 5, 12, 2, 16][i % 5],
            t + i * 0.027 + i * i * 0.0026,
            0.46 - i * 0.017,
            ((i % 3) - 1) * 0.43,
          )
        for (const [j, n] of (event.dice || []).entries())
          if (n) note('lute', [62, 65, 69][j], t + 0.7 + j * 0.08, 0.24, (j - 1) * 0.4)
        break
      case 'bid':
        hit(46)
        coin(1)
        break
      case 'buy':
      case 'mortgage':
      case 'redeem':
        coin(3)
        break
      case 'start':
      case 'pilot':
        note('metal', 74, t, 0.39, -0.33)
        note('metal', 81, t + 0.26, 0.34, 0.25)
        note('surf', 55, t, 0.39)
        break
      case 'load':
      case 'place':
        hit(52)
        hit(63, 0.075)
        note('lute', 57, t + 0.034, 0.25)
        break
      case 'board':
      case 'plunder':
        note('drum', 37, t, 0.6)
        note('drum', 32, t + 0.17, 0.49)
        note('string', 45, t, 0.46, -0.25, 0.9)
        note('string', 48, t + 0.04, 0.34, 0.25, 0.86)
        note('metal', 67, t + 0.19, 0.3)
        break
      case 'end':
        sampled(tracks.effects, 'horn', 50, t + 0.64, 1.71, 0.36, -0.32)
        sampled(tracks.effects, 'horn', 57, t + 0.86, 1.71, 0.33, 0.31)
        sampled(tracks.effects, 'flute', 74, t + 1.14, 1.56, 0.31, 0.04)
        note('drum', 37, t + 0.62, 0.433)
        break
      case 'pay':
        coin(7)
        for (const [j, m] of [50, 57, 62, 65, 69, 74].entries())
          note('lute', m, t + 0.085 * j, 0.35, j * 0.12 - 0.34)
        note('string', 62, t, 0.22, 0.14, 1.84)
        break
      default:
        hit(58)
    }
  }
  function close() {
    enabled = false
    clearInterval(timer)
    document.removeEventListener('visibilitychange', activity)
    ctx?.close().catch(() => {})
    ctx = null
    samples.clear()
    sampled = bus = wet = null
    for (const key of Object.keys(tracks)) delete tracks[key]
    next = index = circuit = 0
  }
  return { enable, play, close, mix }
}
