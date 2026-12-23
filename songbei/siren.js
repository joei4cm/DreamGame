// Shared by street effects and radio cues after a player gesture.
let context,
  level,
  audible = false
export function startSiren() {
  if (!window.AudioContext) return
  if (!context) {
    context = new AudioContext()
    const tone = context.createOscillator(),
      sweep = context.createOscillator()
    const depth = context.createGain()
    level = context.createGain()
    level.gain.value = 0
    tone.type = 'triangle'
    tone.frequency.value = 698
    sweep.type = 'sine'
    sweep.frequency.value = 1.24
    depth.gain.value = 186
    sweep.connect(depth).connect(tone.frequency)
    tone.connect(level).connect(context.destination)
    tone.start()
    sweep.start()
  }
  context.resume().catch(() => {})
  setAudible(true)
}
export function setAudible(on) {
  if (!level || audible === on) return
  audible = on
  level.gain.setTargetAtTime(on ? 0.035 : 0, context.currentTime, 0.047)
}

// Short noise transients on the street audio context, with a quieter alley reflection.
let grain
export function gunSound(kind, impact) {
  if (!context || context.state !== 'running') return
  const ctx = context
  if (!grain) {
    grain = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.45), ctx.sampleRate)
    const data = grain.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  function pulse(delay, duration, freq, level, type) {
    const time = ctx.currentTime + delay
    const amp = ctx.createGain()
    const src = type === 'bass' ? ctx.createOscillator() : ctx.createBufferSource()
    if (type === 'bass') {
      src.frequency.value = freq
      src.frequency.setValueAtTime(freq, time)
      src.frequency.exponentialRampToValueAtTime(47, time + duration)
      src.connect(amp)
    } else {
      const filter = ctx.createBiquadFilter()
      filter.type = type
      filter.frequency.value = freq
      filter.Q.value = type === 'highpass' ? 0.32 : 1.9
      src.buffer = grain
      src.connect(filter).connect(amp)
    }
    amp.gain.setValueAtTime(0.0001, time)
    amp.gain.exponentialRampToValueAtTime(level, time + 0.003)
    amp.gain.exponentialRampToValueAtTime(0.0001, time + duration)
    amp.connect(ctx.destination)
    src.start(time)
    src.stop(time + duration + 0.01)
  }
  if (kind === 'bell') {
    for (const f of [648, 1316, 1796]) {
      const src = ctx.createOscillator(),
        amp = ctx.createGain()
      src.frequency.value = f
      const t = ctx.currentTime
      amp.gain.setValueAtTime(0.025, t)
      amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.6)
      src.connect(amp).connect(ctx.destination)
      src.start(t)
      src.stop(t + 0.61)
    }
    return
  }
  if (kind === 'swish') {
    pulse(0, 0.13, 970, 0.095, 'bandpass')
    pulse(0.042, 0.1, 1660, 0.071, 'highpass')
    return
  }
  if (['heavy', 'thud', 'parry'].includes(kind)) {
    const parry = kind === 'parry',
      heavy = kind === 'heavy'
    pulse(0, heavy ? 0.23 : 0.13, parry ? 318 : heavy ? 128 : 196, heavy ? 0.29 : 0.19, 'bass')
    pulse(0.012, 0.1, parry ? 1980 : 790, 0.36, 'bandpass')
    pulse(0.044, 0.18, 520, 0.12, 'lowpass')
    return
  }
  if (kind === 'load' || kind === 'ready') {
    pulse(0, 0.087, 2470, 0.19, 'bandpass')
    pulse(0.072, 0.095, 1240, 0.16, 'bandpass')
    return
  }
  // Short, delayed material response to distinguish a hard stop from a miss.
  if (impact === 'car') {
    pulse(0.077, 0.17, 930, 0.22, 'bass')
    pulse(0.116, 0.22, 3670, 0.27, 'bandpass')
  } else if (impact === 'wall' || impact === 'ground') {
    pulse(0.09, 0.115, 1780, 0.25, 'bandpass')
    pulse(0.16, 0.125, 2620, 0.12, 'highpass')
  } else if (impact === 'patrol') {
    pulse(0.076, 0.095, 365, 0.24, 'bass')
    pulse(0.102, 0.082, 1950, 0.17, 'bandpass')
  }
  const heavy = kind === 'coach',
    level = kind === 'reply' ? 0.19 : heavy ? 0.49 : 0.36
  pulse(0, 0.09, 1280, level, 'highpass')
  pulse(0.001, heavy ? 0.38 : 0.28, heavy ? 144 : 211, level * 0.58, 'bass')
  pulse(0.012, 0.29, 573, level * 0.87, 'lowpass')
  pulse(0.12, 0.32, 1247, level * 0.35, 'bandpass')
  pulse(0.29, 0.15, 4060, level * 0.27, 'bandpass')
}

// Route the telephone bell and the pulse traces through the unlocked street
// context. A new scrub cancels the previous audition, including scheduled notes.
let monitor
export function endCue() {
  if (monitor) {
    monitor.disconnect()
    monitor = null
  }
}
export function cueSound(rows) {
  if (!context || context.state === 'closed') return
  endCue()
  monitor = context.createGain()
  monitor.connect(context.destination)
  const cue = (hz, delay, duration, level, type) => {
    const o = context.createOscillator(),
      e = context.createGain(),
      t = context.currentTime + delay
    o.type = type
    o.frequency.value = hz
    e.gain.setValueAtTime(0, t)
    e.gain.linearRampToValueAtTime(level, t + 0.006)
    e.gain.exponentialRampToValueAtTime(0.0001, t + duration)
    o.connect(e).connect(monitor)
    o.start(t)
    o.stop(t + duration + 0.01)
  }
  if (rows)
    rows.forEach((row, i) =>
      row.forEach((v, j) => cue(190 + v * 39, i * 1.08 + j * 0.12, 0.145, v * 0.011, 'triangle')),
    )
  else
    for (const delay of [0, 0.58])
      for (const hz of [809, 1317, 2027])
        for (let k = 0; k < 4; k++) cue(hz, delay + k * 0.067, 0.29, 0.033, 'sine')
}

// A low string pulse under the station search, two warning beats and the
// shutter cue. Disconnect the whole phrase when the current shot changes.
export function scorePlatform(kind) {
  if (!context || context.state !== 'running') return
  endCue()
  monitor = context.createGain()
  monitor.connect(context.destination)
  function note(hz, at, len, amp, attack = 0.06) {
    const t = context.currentTime + at
    const n = context.createOscillator(),
      a = context.createGain()
    n.type = 'triangle'
    n.frequency.value = hz
    a.gain.setValueAtTime(0.00001, t)
    a.gain.linearRampToValueAtTime(amp, t + attack)
    a.gain.exponentialRampToValueAtTime(0.00001, t + len)
    n.connect(a).connect(monitor)
    n.start(t)
    n.stop(t + len)
  }
  if (kind === 'photo') {
    note(554, 0, 0.65, 0.055)
    note(830, 0.11, 0.95, 0.044)
    return
  }
  if (kind === 'warn') {
    note(104, 0, 0.24, 0.17, 0.01)
    note(84, 0.25, 0.3, 0.14, 0.01)
    return
  }
  const track = kind === 'trail'
  for (let i = 0; i < 12; i++) {
    const t = i * (track ? 0.59 : 1.24)
    note([55, 55, 82.41, 58.27][i % 4], t, 2.4, 0.086)
    note([220, 329.63, 246.94, 233.08, 164.81, 110][i % 6], t + 0.16, 1.8, 0.023)
    if (i % 3 === 0) note(111, t, 4.8, 0.047, 0.72)
  }
}
