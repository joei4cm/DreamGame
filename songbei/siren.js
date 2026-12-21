// Audio is created only by an explicit press of the siren control.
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
