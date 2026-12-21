import { dialogue } from './dialogue.js'
let speech
export function say(line, follow) {
  speech?.speak(line, follow)
}
export function hush() {
  speech?.stop()
}
export function speaking() {
  return speech?.live()
}
import { family } from './adversary.js'
import { soundscape, spatial } from './soundscape.js'
let layer
// Original modal score. Short filtered noise bursts share the same reverberation as the strings.
let ctx,
  out,
  noise,
  verb,
  wind,
  filter,
  lastWind = '',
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
  layer = soundscape(ctx, out, verb)
  speech = dialogue(ctx, out, verb, async (num) => {
    const r = await fetch('voices/' + num + '.mp3')
    if (!r.ok) throw Error('Dialogue missing')
    return ctx.decodeAudioData(await r.arrayBuffer())
  })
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
export function sound(id, weapon = 0, s = null, n) {
  if (ctx && !muted) {
    layer.effect(id, weapon, s, n)
    if (playing && ['perfect', 'finishBlow', 'foretell', 'thunder', 'hit'].includes(id)) {
      const volume = playing.volume.gain,
        t = ctx.currentTime
      volume.cancelScheduledValues(t)
      volume.setTargetAtTime(ducked ? 0.18 : 0.39, t, 0.026)
      volume.setTargetAtTime(ducked ? 0.31 : 0.69, t + 0.27, 0.24)
    }
  }
  if (id === 'foretell' || id === 'guard') {
    if (!ctx || muted || id === 'guard') return
    const { pan, gain } = spatial(s, s.battle.x, s.battle.d)
    const level = 0.44 + 0.56 * gain
    // Every warning has a different rhythm, even when played through a mono speaker.
    switch (family(s)) {
      case 0:
        for (const side of [-1, 1]) {
          note(109, 0.87, 0.18 * level, 'triangle', 0, 0.14, 39 + side * 2, pan)
          note(251, 0.91, 0.38 * level, 'air', 0.04, 0.26, n === 1 ? 2410 : 72, side * 0.48 + pan * 0.46)
        }
        break
      case 1:
        for (let j = 0; j < 3; j++) {
          const side = j === 1 ? -0.7 : 0.7
          note(1630, 0.44, 0.21 * level, 'air', j * 0.196, 0.111, 476, side)
          note(323, 0.41, 0.069 * level, 'sine', j * 0.196, 0.19, 294 + 5 * j, side)
        }
        break
      case 2:
        for (const j of [-1, 0, 1]) {
          note(76, 0.62, 0.22 * level, 'sine', 0.205 * (j + 1), 0.015, 32, 0.67 * j)
          note(194, 0.53, 0.26 * level, 'air', 0.205 * (j + 1), 0.063, 1120, 0.67 * j)
        }
        break
      case 3:
        for (let i = 0; i < 4; i++) {
          note(
            314 + i * 57,
            0.41,
            0.097 * level,
            'triangle',
            0.154 * i,
            0.01,
            638 + i * 86,
            i % 2 ? -0.56 : 0.56,
          )
          note(3370, 0.27, 0.17 * level, 'air', 0.154 * i, 0.014, 788, pan)
        }
    }
    return
  }
  if (!ctx || muted) return
  switch (id) {
    case 'knock':
      for (const delay of [0, 0.169, 0.33]) {
        note(194, 0.38, 0.53, 'triangle', delay, 0.004, 99)
        note(694, 0.19, 0.39, 'air', delay, 0.008, 116)
      }
      note(410, 0.89, 0.18, 'air', 0.37, 0.11, 176)
      note(127, 0.72, 0.049, 'sawtooth', 0.48, 0.091, 79)
      break
    case 'arrows':
      for (let j = 0; j < 7; j++) {
        note(3750 - j * 154, 0.73, 0.151, 'air', j * 0.009, 0.203, 487, -0.92 + j * 0.27)
        note(317, 0.27, 0.186, 'air', 0.72 + j * 0.01, 0.006, 53, -0.92 + j * 0.27)
      }
      break
    case 'bread':
      for (const t of [0, 0.068, 0.14]) note(2100, 0.11, 0.28, 'air', t, 0.004, 372)
      bell(392, 0.073, 0.17)
      break
    case 'leaves':
      note(887, 0.96, 0.25, 'air', 0, 0.15, 2860)
      for (const [n, f] of [523, 784, 1046].entries()) bell(f, 0.082, n * 0.1)
      break
    case 'perfect':
      bell(1280, 0.14)
      note(4117, 0.78, 0.36, 'air', 0.008, 0.005, 537)
      note(180, 0.65, 0.42, 'sine', 0, 0.04, 42)
      break
    case 'finishBlow':
      note(78, 0.89, 0.58, 'sine', 0, 0.02, 24)
      note(974, 0.61, 0.48, 'air', 0, 0.037, 62)
      break
    case 'invoke':
      for (let i = 0; i < 4; i++) bell([98, 196, 294][weapon] * [1, 1.5, 2, 3][i], 0.08, i * 0.059)
      note(250, 0.74, 0.42, 'air', 0, 0.04, 36)
      break
    case 'skill':
    case 'strike':
    case 'heavy':
      if (weapon === 2) {
        for (let i = 0; i < 3; i++) bell([440, 659, 880][i], 0.062, 0.068 * i)
        note(440, 0.58, 0.22, 'air', 0, 0.137, 2860)
      } else {
        const delay = id === 'strike' ? 0.024 : 0.184
        note(weapon ? 641 : 276, 0.38, 0.47, 'air', delay, 0.12, weapon ? 4320 : 1400)
        if (weapon) bell(id === 'skill' ? 988 : 784, 0.051, delay + 0.127)
        else note(132, 0.27, 0.23, 'triangle', delay + 0.13, 0.004, 55)
      }
      break
    case 'dash':
      note(540, 0.42, 0.34, 'air', 0, 0.11, 3400)
      note(280, 0.36, 0.16, 'triangle', 0.02, 0.062, 46)

      break
    case 'hit': {
      if (!s?.battle) break
      const weight = Math.min(1, n / 68)
      const { pan } = spatial(s, s.battle.x, s.battle.d)
      note(176, 0.19 + 0.19 * weight, 0.29 + weight * 0.24, 'sine', 0, 0.004, 39, pan)
      if (s.c === 5) {
        for (const dir of [-1, 1])
          note(460 + dir * 13, 0.72, 0.108, 'triangle', 0.031, 0.047, 165, dir * 0.7)
      } else {
        note(2880, 0.19, 0.34, 'air', 0, 0.003, 329, pan)
        note(860, 0.32, 0.178, 'air', 0.04, 0.016, 66, -pan)
        if (weapon === 1) note(1384, 0.54, 0.045, 'sine', 0.014, 0.002, 1261, -pan)
      }
      break
    }
    case 'hurt':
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
    case 'sweep':
      for (let j = 0; j < 4; j++) note(640, 0.47, 0.26, 'air', 0.51 * j, 0.12, 1860, j % 2 ? 0.4 : -0.4)
      break
    case 'pour':
      note(2350, 1.66, 0.16, 'air', 0.52, 0.27, 590)
      for (let i = 0; i < 21; i++) {
        const f = 641 + 323 * Math.sin(i * 13.1)
        note(f, 0.118, 0.044, 'sine', 0.56 + i * 0.073, 0.008, f * 1.87, Math.cos(i) * 0.39)
      }
      break
    case 'bars':
      for (const f of [113, 295, 465]) note(f, 1.46, 0.094, 'triangle', 0, 0.008, f * 0.98)
      note(97, 1.74, 0.33, 'air', 0.26, 0.44, 48, -0.67)
      break
    case 'step':
      bell(392, 0.065)
      note(530, 0.41, 0.14, 'air', 0, 0.032, 146)
      break
    case 'timber':
      for (const d of [0, 0.135, 0.32]) {
        note(135, 0.16, 0.19, 'triangle', d, 0.004, 77)
        note(730, 0.19, 0.14, 'air', d, 0.004, 231)
      }
      break
    case 'mill':
      for (let i = 0; i < 4; i++) note(430, 0.4, 0.32, 'air', i * 0.19, 0.053, 75)
      break
    case 'water':
      note(1400, 0.81, 0.12, 'air', 0, 0.12, 2150)
      for (let j = 0; j < 5; j++) note(494 + j * 109, 0.16, 0.053, 'sine', j * 0.116, 0.014, 810 + j * 153)
      break
    case 'toll':
      for (const d of [0, 1.74, 3.72]) bell(98, 0.162, d)
      break
    case 'thunder':
      note(138, 1.91, 0.57, 'air', 0, 0.07, 42)
      note(84, 2, 0.25, 'sine', 0.15, 0.19, 27)
      break
    case 'won':
      if (s?.c === 4) {
        for (let i = 0; i < 4; i++) {
          note(678, 0.45, 0.23 / (i + 1), 'air', i * 0.48, 0.086, 74, 0.19 * i)
          note(98, 0.42, 0.11 / (i + 1), 'sine', i * 0.48, 0.04, 41)
        }
      } else note(320, 1.43, 0.08, 'air', 0, 0.16, 3250, -0.25)
      ;[147, 220, 293.66, 440, 587, 740].forEach((f, i) => bell(f, 0.08, 0.21 + i * 0.154))
      break
    case 'end':
    case 'free':
    case 'seal':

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
export function score(s, w, footfall, talking = false) {
  if (!ctx || muted) return
  layer.update(s, w, footfall, talking)
  const t = ctx.currentTime,
    fight = !!s?.battle,
    dark = fight || [5, 8].includes(s?.c)
  if (footfall) {
    const water = (s.c === 11 && Math.abs(s.d - 52) < 15) || (s.c === 0 && Math.abs(s.d - 52) < 13)
    const stone = s.c === 6 || s.c === 8 || (s.c === 0 && s.d < 20)
    const pan = footfall * 0.27
    note(126 + Math.random() * 41, 0.186, 0.225, 'air', 0, 0.021, 62, pan)
    if (water) {
      for (let j = 0; j < 6; j++) {
        note(468 + Math.random() * 1410, 0.186, 0.084, 'air', 0.017 * j, 0.026, 2960, pan)
        note(216 + Math.random() * 280, 0.074, 0.029, 'sine', 0.029 * j, 0.023, 1700, pan)
      }
    } else if (stone) {
      note(912, 0.084, 0.122, 'air', 0.01, 0.007, 145, pan)
      note(272, 0.097, 0.047, 'triangle', 0, 0.006, 96, pan)
    } else note(2170, 0.273, 0.104, 'air', 0.029, 0.061, 550, pan)
    if (s.bag.includes(4)) note(5489, 0.22, 0.038, 'air', 0.076, 0.022, 2233, pan)
  }
  const storm = w === '风暴',
    rain = w === '雨幕' || storm
  if (w !== lastWind || t > windTime) {
    windTime = t + 0.47
    lastWind = w
    wind.gain.setTargetAtTime(
      (!s?.c && s?.d < 18 ? 0.031 : rain ? 0.056 : 0.025) * (1 + 0.23 * sin(t * 2)),
      t,
      0.38,
    )
    filter.frequency.setTargetAtTime(rain ? 2300 : 390 + 122 * sin(t), t, 0.51)
  }
  const cue = fight
    ? 'battle'
    : s?.finished || s?.c === 11
      ? 'light'
      : dark || s?.c === 4 || s?.c === 10
        ? 'night'
        : [2, 6, 7, 9].includes(s?.c)
          ? 'brook'
          : 'road'
  changeTrack(cue, talking)
}
let windTime = 0,
  desired = '',
  playing,
  ducked = false,
  request = 0
const { sin } = Math
const decoded = new Map()
function sample(cue) {
  if (!decoded.has(cue)) {
    const loading = fetch('score/' + cue + '.mp3')
      .then((r) => {
        if (!r.ok) throw Error(r.statusText)
        return r.arrayBuffer()
      })
      .then((b) => ctx.decodeAudioData(b))
    decoded.set(cue, loading)
    if (decoded.size > 3) decoded.delete(decoded.keys().next().value)
  }
  return decoded.get(cue)
}
function changeTrack(cue, talking) {
  if (ducked !== talking) {
    ducked = talking
    playing?.volume.gain.setTargetAtTime(talking ? 0.31 : 0.69, ctx.currentTime, 0.3)
  }
  if (desired === cue) return
  desired = cue
  const id = ++request
  sample(cue)
    .then((buffer) => {
      if (id !== request) return
      const time = ctx.currentTime,
        fade = cue === 'battle' ? 0.64 : 2.3
      if (playing) {
        const { volume, source } = playing
        volume.gain.cancelScheduledValues(time)
        volume.gain.setTargetAtTime(0, time, fade * 0.24)
        source.stop(time + fade * 1.6)
      }
      const source = ctx.createBufferSource(),
        volume = ctx.createGain()
      volume.gain.value = 0
      volume.gain.setTargetAtTime(ducked ? 0.31 : 0.69, time, fade * 0.29)
      source.buffer = buffer
      source.loop = true
      source.connect(volume).connect(out)
      source.onended = () => {
        volume.disconnect()
        source.disconnect()
      }
      source.start()
      playing = { source, volume }
    })
    .catch(() => {
      decoded.delete(cue)
      if (id === request)
        setTimeout(() => {
          if (id === request) desired = ''
        }, 8000)
    })
}
