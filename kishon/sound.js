import { pulse, tension, position, limit } from './score.js'
import { weatherAt } from './weather.js'

// One clock, a short look-ahead and three buses. Use audio time even at 2x simulation speed.
let audio,
  mix,
  wash,
  waves,
  master,
  echo,
  beds,
  context,
  timer,
  due,
  index = 0,
  heat = 0
let muted = false,
  sleeping = false,
  lastGame,
  lastTime = -1,
  nextScan = 0,
  active = false
const cooldown = new Map()
const random = (lo, hi) => lo + (hi - lo) * Math.random()
function bus(out, level = 1) {
  const gain = audio.createGain()
  gain.gain.value = level
  gain.connect(out)
  return gain
}
function fade(node, volume, seconds = 0.045) {
  node.gain.setTargetAtTime(volume, audio.currentTime, seconds)
}
function prepare() {
  const A = globalThis.AudioContext || globalThis.webkitAudioContext
  if (!A) return
  audio = new A()
  const compressor = audio.createDynamicsCompressor()
  compressor.threshold.value = -15
  compressor.knee.value = 12
  compressor.ratio.value = 5
  compressor.attack.value = 0.004
  compressor.release.value = 0.21
  compressor.connect(audio.destination)
  master = bus(compressor, muted ? 0 : 0.91)
  mix = { music: bus(master, 0.73), effects: bus(master), ambience: bus(master) }
  wash = audio.createBuffer(1, 3 * audio.sampleRate, audio.sampleRate)
  const samples = wash.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = random(-1, 1)
  const wave = (...partials) =>
    audio.createPeriodicWave(
      new Float32Array(partials.length + 1),
      new Float32Array([0, ...partials]),
    )
  waves = {
    pipe: wave(1, 0.26, 0.04, 0.08, 0.011),
    bow: wave(1, 0.51, 0.18, 0.2, 0.11, 0.098, 0.082, 0.08, 0.06, 0.032, 0.024),
    horn: wave(0.77, 1, 0.51, 0.26, 0.25, 0.18, 0.064, 0.031, 0.012),
    lyre: wave(1, 0.61, 0.36, 0.24, 0.077, 0.12, 0.053, 0.018, 0.045, 0.029, 0.034, 0.019),
  }
  // Two short, filtered reflections give the close players depth without a convolution load.
  echo = audio.createBiquadFilter()
  echo.frequency.value = 2370
  for (const [dt, p, v] of [
    [0.083, -0.52, 0.139],
    [0.174, 0.65, 0.102],
  ]) {
    const delay = audio.createDelay(0.25),
      pan = audio.createStereoPanner()
    delay.delayTime.value = dt
    pan.pan.value = p
    echo.connect(delay).connect(pan).connect(bus(master, v))
  }
  mix.music.connect(echo)
  mix.effects.connect(echo)
  beds = [air(315, -0.45, 0.85), air(555, 0.55, 0.7), air(3700, 0.1, 0.36), air(118, -0.15, 0.42)]
  globalThis.document?.addEventListener('visibilitychange', () => {
    sleeping = document.hidden
    update()
  })
}
function air(hz, pan, q) {
  const source = audio.createBufferSource(),
    filter = audio.createBiquadFilter(),
    p = audio.createStereoPanner()
  const volume = bus(mix.ambience, 0)
  source.buffer = wash
  source.loop = true
  source.playbackRate.value = random(0.71, 1.14)
  filter.type = 'bandpass'
  filter.frequency.value = hz
  filter.Q.value = q
  p.pan.value = pan
  source.connect(filter).connect(p).connect(volume)
  source.start(audio.currentTime, Math.random() * 2.9)
  return volume
}
export function unlockAudio() {
  if (!audio) prepare()
  if (!audio) return
  if (audio.state === 'suspended' || audio.state === 'interrupted') audio.resume().catch(() => {})
  if (!active) update()
}
function envelope(source, t, v, attack, duration, pan, out, hold = 0, endPan = pan) {
  const gain = audio.createGain(),
    stereo = audio.createStereoPanner()
  gain.gain.setValueAtTime(0.00001, t)
  gain.gain.linearRampToValueAtTime(v, t + attack)
  if (hold > attack) gain.gain.linearRampToValueAtTime(0.78 * v, t + hold)
  gain.gain.exponentialRampToValueAtTime(0.00001, t + duration)
  stereo.pan.setValueAtTime(limit(pan, -1, 1), t)
  if (pan !== endPan) stereo.pan.linearRampToValueAtTime(limit(endPan, -1, 1), t + duration * 0.55)
  source.connect(gain).connect(stereo).connect(out)
}
function noise(t, hz, v, duration, pan = 0, out = mix.effects, endPan = pan, slow = false) {
  const source = audio.createBufferSource(),
    filter = audio.createBiquadFilter()
  source.buffer = wash
  source.loop = true
  filter.type = hz < 265 ? 'lowpass' : 'bandpass'
  filter.frequency.setValueAtTime(hz, t)
  filter.frequency.exponentialRampToValueAtTime(hz * 0.38, t + duration)
  source.connect(filter)
  envelope(
    filter,
    t,
    v,
    slow ? duration * 0.25 : 0.004,
    duration,
    pan,
    out,
    slow ? duration * 0.37 : 0,
    endPan,
  )
  source.start(t, Math.random() * 2.7)
  source.stop(t + duration)
}
function tone(
  t,
  hz,
  end,
  v,
  attack,
  duration,
  pan = 0,
  instrument = '',
  out = mix.effects,
  hold = 0,
) {
  const osc = audio.createOscillator()
  if (instrument) osc.setPeriodicWave(waves[instrument])
  osc.frequency.setValueAtTime(hz, t)
  osc.frequency.exponentialRampToValueAtTime(end, t + Math.min(0.084, duration * 0.4))
  if (instrument && duration > 0.36 && instrument !== 'lyre') {
    const n = Math.ceil(duration * 10)
    for (let i = 1; i < n; i++)
      osc.detune.linearRampToValueAtTime(
        (i % 2 ? -1 : 1) * Math.min(8, i * 2),
        t + (i * duration) / n,
      )
  }
  envelope(osc, t, v, attack, duration, pan, out, hold)
  osc.start(t)
  osc.stop(t + duration)
}
function instrument(t, { name, hz, volume: v, hold, pan: p }, unit) {
  const out = mix.music,
    duration = unit * hold
  if (name === 'drum' || name === 'rim') {
    const rim = name === 'rim',
      low = limit(hz, 60, 98)
    tone(t, rim ? 240 : low * 1.9, rim ? 148 : low * 0.88, v, 0.005, rim ? 0.23 : 0.65, p, '', out)
    noise(t, rim ? 1780 : 641, v * 0.87, rim ? 0.14 : 0.24, p, out)
    tone(
      t + 0.002,
      rim ? 344 : low * 2.48,
      rim ? 280 : low * 1.73,
      v * 0.36,
      0.006,
      0.27,
      p,
      '',
      out,
    )
  } else if (name === 'sand') noise(t, 6400, v, 0.13, p, out, p, true)
  else if (name === 'lyre') {
    tone(t, hz * 1.017, hz, v, 0.004, duration + 0.31, p, name, out)
    tone(t + 0.007, hz * 1.997, hz * 1.992, v * 0.34, 0.003, duration * 0.65, p - 0.09, name, out)
  } else {
    const bowed = name === 'bow',
      attack = bowed ? 0.17 : Math.min(0.075, duration * 0.23)
    tone(
      t,
      hz * (bowed ? 0.993 : 0.956),
      hz,
      v,
      attack,
      duration + 0.22,
      p,
      name,
      out,
      duration * 0.77,
    )
    if (bowed)
      tone(
        t + 0.033,
        hz * 0.995,
        hz * 1.004,
        v * 0.57,
        0.14,
        duration + 0.15,
        -p,
        name,
        out,
        duration * 0.74,
      )
    else noise(t, 2450, 0.024, 0.19, p, out)
  }
}
function schedule() {
  if (!active || !context || audio.state === 'closed') return
  const { g, mode } = context
  const t = audio.currentTime
  // Drop missed pulses on long render stalls. Never fire a queued bar all at once.
  if (due < t) due = t + 0.009
  const target = tension(g, mode)
  while (due < t + 0.27) {
    heat += (target - heat) * (target > heat ? 0.23 : 0.091)
    const { notes, duration } = pulse(index++, g.chapter, heat)
    for (const note of notes) instrument(due + random(0, 0.008), note, duration)
    due += duration
  }
}
function update() {
  if (!audio) return
  const play = !!context && !(muted || sleeping || context.paused)
  fade(master, muted || sleeping ? 0 : 0.91, 0.012)
  if (play === active) return
  active = play
  if (play) {
    fade(mix.music, 0.83)
    fade(mix.ambience, 1)
    due = audio.currentTime + 0.035
    schedule()
    timer = setInterval(schedule, 72)
  } else {
    clearInterval(timer)
    fade(mix.music, 0, 0.075)
    fade(mix.ambience, 0, 0.075)
  }
}
function ready(key, seconds) {
  const t = audio.currentTime
  if ((cooldown.get(key) ?? -1) > t) return false
  cooldown.set(key, t + seconds)
  return true
}
function clang(t, p, v, shield = false) {
  const f = shield ? random(480, 716) : random(1280, 1860)
  noise(t, f, 0.26 * v, 0.19, p)
  noise(t + 0.04, f * 1.68, 0.14 * v, 0.41, p)
  for (const a of [1, 1.82, 2.26]) tone(t, f * a, f * a * 0.99, (0.032 * v) / a, 0.002, 0.31, p)
  tone(t, 200, shield ? 73 : 103, 0.12 * v, 0.004, 0.24, p)
}
function volley(a, t, camera) {
  const { pan: p, level: v } = position(a, camera)
  const { pan: target } = position(a.aim || a.v || a, camera)
  const stone = a.shot === 'stone',
    dart = a.shot === 'dart'
  noise(t, stone ? 600 : 1580, 0.17 * v, 0.16, p)
  if (!stone) {
    const pitch = dart ? 174 : 277
    tone(t, pitch * 1.62, pitch, 0.062 * v, 0.005, 0.192, p, 'lyre')
  }
  const flight = limit(a.duration || 0.55, 0.24, 0.95)
  noise(
    t + 0.023,
    stone ? 965 : dart ? 1760 : 3720,
    (a.hero ? 0.31 : 0.13) * v,
    flight,
    p,
    mix.effects,
    target,
    true,
  )
  if (a.hero) tone(t + 0.017, 610, 381, 0.069 * v, 0.097, 0.57, target)
}
function strike(e, g, t, p, v) {
  if (e.kind === 'hit') clang(t, p, v, g.units[e.id]?.kind === 'guard' || e.id < 0)
  else if (e.kind === 'fall') {
    noise(t, 318, 0.36 * v, 0.94, p)
    noise(t + 0.07, 2610, 0.15 * v, 0.86, p)
    tone(t, 104, 39, 0.14 * v, 0.021, 0.75, p)
  } else if (e.kind === 'fire') {
    noise(t, 193, 0.75 * v, 1.65, p)
    for (let i = 0; i < 6; i++)
      noise(t + random(0.05, 0.88), random(930, 4100), 0.105 * v, 0.085, p + random(-0.14, 0.14))
  } else if (e.kind === 'hail') {
    noise(t, 2640, 0.22 * v, 0.24, p)
    tone(t, 226, 58, 0.175 * v, 0.006, 0.35, p)
    for (let i = 1; i < 4; i++)
      noise(t + 0.08 * i, random(370, 2350), 0.22 * v, 0.25, p + random(-0.3, 0.3))
  } else if (e.kind === 'rally') {
    for (const [i, hz] of [293.66, 440, 587.33].entries())
      tone(t + i * 0.1, hz * 0.94, hz, 0.048 * v, 0.035, 0.58, p, 'horn')
  }
}
function field(g, camera) {
  const time = audio.currentTime
  const weather = weatherAt(g)
  const rain = weather.kind === 'rain' ? weather.intensity : g.flood || 0
  const water = g.chapter === 26 ? 1 : g.flood || 0
  const wind = (weather.kind === 'mist' ? 0.018 : 0.05) + 0.134 * weather.intensity
  const gust = Math.sin(time * 1.79) * 0.34 + Math.sin(time * 0.78) * 0.31
  fade(beds[0], wind * (1 - gust), 0.39)
  fade(beds[1], wind * (0.68 + 0.45 * gust), 0.41)
  fade(beds[2], rain * 0.066, 0.5)
  fade(beds[3], water * (0.33 + gust * 0.14), 0.27)
  if (camera.mode !== 'play' && camera.mode !== 'memory') return
  if (g.time < lastTime) lastTime = g.time - 0.06
  // Process each simulation event once and prioritize the nearest sound in a mass volley.
  for (const list of [g.effects, g.arrows]) {
    const recent = list.filter((e) => e.time > lastTime && g.time - e.time < 0.65)
    const here = recent
      .map((e) => ({ e, ...position(e, camera) }))
      .sort((a, b) => b.level - a.level)
    for (const { e, pan, level } of here) {
      if (e.shot) {
        if (e.hero || ready('projectile', 0.118)) volley(e, time, camera)
      } else {
        const gap = { hit: 0.083, fall: 0.17, fire: 0.54, hail: 0.105, rally: 0.79 }[e.kind]
        if (gap && ready(e.kind, gap)) strike(e, g, time, pan, level)
      }
    }
  }
  lastTime = g.time
  if (ready('foot', 0.227)) {
    let nearby = 0,
      stereo = 0,
      cart = 0
    for (const u of g.units)
      if (u.hp && u.moving) {
        const { level, pan } = position(u, camera)
        if (level > nearby) {
          nearby = level
          stereo = pan
          cart = u.kind === 'cart' ? 1 : 0
        }
      }
    if (nearby) {
      const v = nearby * (cart ? 0.105 : 0.052)
      for (let i = 0; i < (cart ? 3 : 2); i++) {
        const at = time + i * (cart ? 0.076 : 0.093)
        tone(at, cart ? 192 : 130, cart ? 117 : 78, v, 0.004, 0.16, stereo)
        noise(at, cart ? 864 : 498, v, 0.16, stereo)
      }
    }
  }
}
export function soundscape(g, camera) {
  const nextMute = !!camera.muted,
    pause = !!camera.paused
  const changed = nextMute !== muted || pause !== context?.paused || !!g !== !!context
  muted = nextMute
  if (g && (lastGame?.chapter !== g.chapter || (camera.mode === 'play' && lastGame !== g))) {
    lastTime = g.time - 0.12
    nextScan = 0
    heat = tension(g, camera.mode)
    index = 0
    cooldown.clear()
  }
  context = g ? { ...camera, g, paused: pause } : null
  lastGame = g
  if (changed) update()
  if (!audio || !active || !g || audio.currentTime < nextScan) return
  nextScan = audio.currentTime + 0.04
  field(g, camera)
}
export function call(event) {
  unlockAudio()
  if (!audio || sleeping || muted) return
  const t = audio.currentTime
  if (event === 'thunder') {
    noise(t, 820, 0.44, 0.71)
    noise(t + 0.034, 174, 1.08, 2.75)
    tone(t, 93, 42, 0.25, 0.041, 1.4)
    noise(t + 0.45, 116, 0.92, 2.12, -0.36)
    noise(t + 0.76, 175, 0.48, 1.86, 0.46)
  } else if (event === 'fire') {
    strike({ kind: 'fire' }, null, t, 0, 1)
  } else if (event === 'clash') {
    clang(t, random(-0.29, 0.29), 1)
  } else if (event === 'step' || event === 'march' || event === 'bass') {
    const low = event === 'bass'
    tone(t, low ? 102 : 172, low ? 54 : 87, low ? 0.104 : 0.067, 0.006, 0.26)
    noise(t, low ? 660 : 1120, 0.053, 0.13)
  } else {
    const victory = context?.g.winner === context?.side
    const phrase = {
      start: [0, 7, 12],
      signal: [5, 5, 12, 17],
      end: victory ? [0, 7, 12, 16] : [12, 7, 0],
    }[event]
    if (!phrase) return
    const root = [146.83, 130.81, 164.81, 123.47, 138.59][(context?.g.chapter ?? 0) % 5]
    for (const [i, semitone] of phrase.entries()) {
      const hz = root * 2 ** (semitone / 12),
        at = t + i * 0.226,
        dur = i === phrase.length - 1 ? 1.51 : 0.61
      tone(at, hz * 0.917, hz, 0.109, 0.046, dur, -0.15, 'horn', mix.effects, dur * 0.34)
      tone(
        at + 0.047,
        hz * 0.946,
        hz * 0.996,
        0.058,
        0.071,
        dur,
        0.34,
        'horn',
        mix.effects,
        dur * 0.31,
      )
      noise(at, 780, 0.098, 0.22)
    }
  }
}
