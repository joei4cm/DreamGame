import { conditions } from './climate.js'
import { spec } from './vehicles.js'
import { getMotion } from './motion.js'
import { stereoOffset, shoeContact } from './contactAudio.js'
import { weather, frozen } from './seasons.js'
import { voiceFor, harmonics, engineMix, passBy, guidedSpeed } from './engineMix.js'

// One audio graph per page, unlocked only from a gesture. Keeping both
// oscillators on the same clock avoids slipping out of phase during shifts.
let ctx,
  air,
  previous,
  rig,
  lastImpact = -1
export function ignite() {
  if (!window.AudioContext) return
  if (!ctx) {
    ctx = new AudioContext()
    air = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 3.73), ctx.sampleRate)
    const samples = air.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
    rig = engineGraph()
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
}

function engineGraph() {
  const noise = ctx.createBufferSource()
  noise.buffer = air
  noise.loop = true
  const pan = ctx.createStereoPanner()
  pan.connect(ctx.destination)
  function channel(src, type, q, destination = ctx.destination) {
    const filter = ctx.createBiquadFilter()
    filter.type = type
    filter.Q.value = q
    const level = ctx.createGain()
    level.gain.value = 0
    src.connect(filter).connect(level).connect(destination)
    return { src, level: level.gain, cutoff: filter.frequency }
  }
  const exhaust = channel(ctx.createOscillator(), 'lowpass', -0.5)
  const intake = channel(ctx.createOscillator(), 'lowpass', -1)
  const rasp = channel(noise, 'bandpass', 1.5)
  const road = channel(noise, 'bandpass', 0.85)
  const rainfall = channel(noise, 'bandpass', 0.59)
  const gust = channel(noise, 'bandpass', 0.97)
  const rumble = channel(noise, 'lowpass', 0.63)
  const wind = channel(noise, 'bandpass', 0.77)
  const tyres = channel(noise, 'bandpass', 3.4)
  const reverse = channel(ctx.createOscillator(), 'lowpass', -1)
  const passing = channel(ctx.createOscillator(), 'lowpass', -1, pan)
  passing.src.type = 'triangle'
  const rush = channel(noise, 'bandpass', 0.85, pan)
  const engine = [exhaust, intake, rasp, road, wind, tyres, reverse]
  const start = ctx.currentTime + 0.01
  for (const src of [noise, exhaust.src, intake.src, reverse.src, passing.src]) src.start(start)
  let voice,
    moving = false,
    approaching = false
  const waves = new Map()
  const smooth = (param, value, t, tau = 0.045) => param.setTargetAtTime(value, t, tau)
  function set(part, t, level, hz, pitch) {
    smooth(part.level, level, t)
    smooth(part.cutoff, hz, t)
    if (pitch != null) smooth(part.src.frequency, pitch, t, 0.025)
  }
  function update(g, m, speed, gas, sky, yaw, t) {
    const air = g ? conditions(g, g.time + (g.inside?.clock || 0)) : null
    const attenuation = g?.inside?.key != null ? 0.19 : g?.drive ? 0.48 : 1
    const level = air ? attenuation : 0
    set(rainfall, t, level * (air?.wet || 0) * 0.071, 1260 + 2600 * attenuation)
    set(gust, t, level * (air?.wind || 0) * 0.089, 154 + (air?.breeze || 0) * 245)
    set(rumble, t, (air?.thunder || 0) * (0.37 + 0.26 * attenuation), 69 + 31 * (air?.thunder || 0))
    if (g && !g.inside && !g.block.boat) {
      const { gain, hz, pan: balance } = passBy(g, yaw, speed)
      if (gain) {
        smooth(pan.pan, balance, t, 0.07)
        set(passing, t, gain, 480, hz)
        set(rush, t, gain * 1.4, hz * 10)
        approaching = true
      } else fadeTraffic(t)
    } else fadeTraffic(t)
    if (!m) {
      if (moving) for (const part of engine) smooth(part.level, 0, t, 0.027)
      moving = false
      return
    }
    const next = voiceFor(g)
    if (voice !== next) {
      voice = next
      if (!waves.has(voice))
        waves.set(
          voice,
          [false, true].map((mode) => {
            const { real, imag } = harmonics(voice, mode)
            return ctx.createPeriodicWave(real, imag)
          }),
        )
      const [low, high] = waves.get(voice)
      exhaust.src.setPeriodicWave(low)
      intake.src.setPeriodicWave(high)
    }
    const mix = engineMix(g, m, speed, gas, sky, t)
    if (!moving) {
      for (const part of [exhaust, intake]) part.src.frequency.setValueAtTime(mix.crank, t)
    }
    moving = true
    set(exhaust, t, mix.body, mix.cutoff * 0.55, mix.crank)
    set(intake, t, mix.intake, mix.cutoff, mix.crank)
    set(rasp, t, mix.rasp, mix.cutoff * 1.21)
    set(road, t, mix.road, mix.tread)
    set(wind, t, mix.wind, 210)
    set(tyres, t, mix.grind, mix.friction)
    set(reverse, t, mix.reverse, 1300, 245 + Math.abs(speed) * 78)
  }
  function fadeTraffic(t) {
    if (approaching) for (const part of [passing, rush]) smooth(part.level, 0, t)
    approaching = false
  }
  return update
}

function localized(pan) {
  if (Math.abs(pan) < 0.015) return ctx.destination
  const output = ctx.createStereoPanner()
  output.pan.value = pan
  output.connect(ctx.destination)
  return output
}

function sound(hz, level, len, delay = 0, tone = false, output = ctx.destination) {
  const t = ctx.currentTime + delay
  const gain = ctx.createGain()
  const source = tone ? ctx.createOscillator() : ctx.createBufferSource()
  if (tone) source.connect(gain)
  else source.buffer = air
  const filt = tone ? source : ctx.createBiquadFilter()
  if (!tone) source.connect(filt).connect(gain)
  filt.frequency.setValueAtTime(hz, t)
  filt.frequency.exponentialRampToValueAtTime(hz * 0.34, t + len)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(level, t + 0.006)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + len)
  gain.connect(output)
  if (tone) source.start(t)
  else source.start(t, Math.random() * 2)
  source.stop(t + len)
}
// Poll game time so pausing before the door shuts also pauses its sound.
const doors = new WeakMap()
export function doorSounds(g, timing) {
  if (timing) doors.set(g, { ...timing, start: g.time, enter: g.drive, x: g.x, z: g.z })
}
function listenForDoors(g, yaw) {
  const d = doors.get(g)
  if (!d) return
  const t = g.time - d.start
  if (g.drive !== d.enter || t < 0 || t > d.close + 0.5) {
    doors.delete(g)
    return
  }
  const cut = Math.hypot(g.x - d.x, g.z - d.z) > 0.18 || Math.abs(g.speed) > 0.65
  let output
  const atDoor = (hz, gain, len, delay, tone) => {
    output ??= localized(stereoOffset((d.xLatch ?? g.x) - g.x, (d.zLatch ?? g.z) - g.z, yaw))
    sound(hz, gain, len, delay, tone, output)
  }
  if (!d.opened && t >= d.latch) {
    d.opened = true
    atDoor(2300, 0.2, 0.066)
    atDoor(930, 0.13, 0.14, 0.042)
  }
  if (cut || t >= d.close) {
    doors.delete(g)
    atDoor(119, 0.23, 0.205, 0, true)
    atDoor(606, 0.21, 0.21, 0.017)
    atDoor(2441, 0.083, 0.061, 0.066)
  }
}
let audibleStreet = false
export function motor(on, speed = 0, gas = false, g = null, yaw = 0) {
  audibleStreet = !!g
  if (!ctx) return
  const t = ctx.currentTime
  const motion = g && getMotion(g)
  const sky = g ? weather(g) : '晴'
  const cruise = on && motion && !speed ? guidedSpeed(g, motion, previous) : 0
  if (cruise) {
    const automatic = { throttle: 0.36, rpm: 950 + cruise * 124 }
    rig(g, automatic, cruise, gas, sky, yaw, t)
  } else rig(g, on ? (motion ?? {}) : null, speed, gas, sky, yaw, t)
  if (g && !g.inside && !g.block.boat) {
    const staged = doors.has(g)
    listenForDoors(g, yaw)
    if (previous && previous.driving !== g.drive) {
      // Latch, cabin thump, then starter. Tones follow the actual drivetrain.
      if (!staged) sound(1650, 0.186, 0.055)
      if (!staged) sound(198, 0.205, 0.146, 0.025, true)
      if (on) {
        sound(347, 0.11, 0.28, 0.138)
        sound(133 * spec(g).note, 0.083, 0.21, 0.224, true)
      }
    }
    if (previous?.motion === motion) {
      if (on) {
        if (motion.gear !== previous.gear) {
          sound(391, 0.078, 0.108)
          sound(motion.gear > previous.gear ? 119 : 158, 0.041, 0.103, 0.034, true)
        }
        if (motion.braking && !previous.braking && Math.abs(speed) > 2.3) {
          sound(motion.handbrake ? 2210 : 850, 0.063, 0.128)
        }
        if (motion.rumble > 0.29 && previous.rumble <= 0.29) {
          sound(118 * spec(g).note, 0.15 * motion.rumble, 0.114, 0, true)
          sound(539, 0.06 * motion.rumble, 0.091, 0.018)
        }
        const crash = motion.crash
        if (crash && previous.crash !== crash && g.time - crash.time < 0.23 && t - lastImpact > 0.13) {
          lastImpact = t
          const k = 0.23 + 0.77 * crash.force
          if (crash.scrape) {
            for (let i = 0; i < 4; i++) sound(1600 + i * 347, k * 0.25, 0.135, i * 0.049)
          } else {
            sound(137 * spec(g).note, 0.28 * k, 0.3, 0, true)
            sound(crash.material === 'metal' ? 2900 : 870, 0.44 * k, 0.23)
            sound(crash.material === 'metal' ? 625 : 315, 0.29 * k, 0.28, 0.051)
            if (crash.force > 0.55) sound(4050, 0.13 * k, 0.42, 0.083)
          }
        } else if (motion.impact > 0.18 && previous.impact < motion.impact && t - lastImpact > 0.24) {
          lastImpact = t
          // Short, light taps on a scrape, longer metal resonance on harder hits.
          const force = 0.28 + 0.72 * motion.impact
          sound(195 * spec(g).note, 0.21 * force, 0.37 * force, 0, true)
          sound(2604, 0.31 * force, 0.49 * force)
          sound(602, 0.29 * force, 0.34 * force, 0.042)
        }
      } else {
        if (motion.bracedAt !== previous.bracedAt && motion.brace > 0) {
          sound(124, 0.14 * motion.brace, 0.12, 0, true)
          sound(603, 0.095 * motion.brace, 0.21, 0.026)
        }
        const landing = motion.touchdown !== previous.touchdown
        if (landing || previous.footsteps !== motion.footsteps) {
          const step = shoeContact(g, motion, yaw, sky, frozen(g), landing)
          const out = localized(step.pan)
          sound(182, 0.058 * step.force, 0.115, 0, true, out)
          sound(step.hz, 0.194 * step.force, step.decay, 0, false, out)
          sound(step.toe, 0.14 * step.force, 0.128, step.delay, false, out)
          if (step.surface === 'wet') sound(3260, 0.056 * step.force, 0.09, 0.08, false, out)
        }
        if (previous.takeoff !== motion.takeoff) sound(2360, 0.139, 0.32)
      }
    }
    const { touchdown, takeoff, gear, impact, footsteps } = motion
    previous = {
      motion,
      crash: motion.crash,
      rumble: motion.rumble || 0,
      bracedAt: motion.bracedAt,
      braking: motion.braking,
      touchdown,
      takeoff,
      gear,
      impact,
      footsteps,
      driving: g.drive,
      walk: g.walk,
      time: g.time,
    }
  } else previous = null
}

// A single audio clock for the threshold, the player's feet and the room.
// No long-lived timers continue to clatter after a player leaves a shop.
let roomState
export function roomSound(room, kind, action = 'step') {
  if (!ctx) return
  if (action === 'enter' || action === 'exit') {
    roomState = null
    sound(1700, 0.09, 0.09)
    sound(146, 0.12, 0.166, 0.087, true)
    if (action === 'enter' && !['车间', '民居'].includes(kind)) {
      for (const hz of [1318, 2156, 3230]) {
        const chime = ctx.createOscillator(),
          level = ctx.createGain()
        const t = ctx.currentTime + 0.055
        chime.frequency.value = hz
        chime.connect(level).connect(ctx.destination)
        level.gain.setValueAtTime((0.032 * 1200) / hz, t)
        level.gain.exponentialRampToValueAtTime(0.0001, t + 0.62)
        chime.start(t)
        chime.stop(t + 0.63)
      }
    }
    return
  }
  const step = Math.floor(room.walk / 0.94 + 0.5)
  const pulse = Math.floor(room.clock / 3.4)
  if (roomState?.room === room) {
    if (step !== roomState.step) {
      const soft = Math.abs(room.x) < 1.1
      sound(soft ? 129 : 212, soft ? 0.031 : 0.062, 0.109, 0, true)
      sound(soft ? 530 : 1630, soft ? 0.054 : 0.112, 0.114, 0.02)
    }
    if (action === 'item' || pulse !== roomState.pulse) {
      if (kind === '饭馆') {
        sound(2300, 0.037, 0.077)
        sound(1430, 0.022, 0.112, 0.022, true)
        sound(2400, 0.034, 0.09, 0.109)
        sound(1163, 0.031, 0.173, 0.128, true)
        if (room.active) sound(2970, 0.065, 0.73, 0.183)
      } else if (kind === '车间') {
        sound(768, 0.105, 0.18)
        sound(1846, 0.041, 0.13, 0.035, true)
        sound(940, 0.06, 0.15, 0.27)
      } else if (kind === '书店' || kind === '阅览室' || action === 'item') {
        sound(2780, 0.044, 0.25)
        sound(5210, 0.052, 0.227, 0.132)
      }
    }
  }
  roomState = { room, step, pulse }
}

// Recreate each location's sound from its saved cue and weather, in the
// order discovered. Share the engine graph's noise buffer and audio clock.
let lastTape
export function playFieldTape(clips) {
  if (!ctx || ctx.state !== 'running') return
  lastTape?.disconnect()
  const bus = ctx.createGain()
  lastTape = bus
  bus.gain.value = 0.44
  bus.connect(ctx.destination)
  const cue = (t, hz, duration, volume, kind) => {
    const envelope = ctx.createGain()
    const node = kind ? ctx.createOscillator() : ctx.createBufferSource()
    if (kind) {
      node.type = kind
      node.frequency.value = hz
      node.connect(envelope)
    } else {
      node.buffer = air
      const band = ctx.createBiquadFilter()
      band.type = 'bandpass'
      band.frequency.value = hz
      node.connect(band).connect(envelope)
    }
    envelope.gain.setValueAtTime(0, t)
    envelope.gain.linearRampToValueAtTime(volume, t + Math.min(0.012, duration * 0.2))
    envelope.gain.exponentialRampToValueAtTime(0.0001, t + duration)
    envelope.connect(bus)
    node.start(t)
    node.stop(t + duration)
  }
  clips.forEach(({ id, sky }, i) => {
    const start = ctx.currentTime + 0.03 + i * 2
    cue(start, 1120, 0.078, 0.22)
    cue(start + 0.05, sky.includes('雨') ? 3400 : sky === '雪' ? 370 : 690, 1.95, 0.085)
    if (id === 0) {
      for (const offset of [0.14, 0.33, 0.52, 0.94, 1.09, 1.27]) {
        cue(start + offset, 172, 0.13, 0.26, 'triangle')
        cue(start + offset, 2240, 0.082, 0.31)
      }
      cue(start + 1.53, 1550, 0.4, 0.22)
    } else if (id === 1) {
      for (const offset of [0.1, 0.88])
        for (let j = 0; j < 7; j++) {
          const at = start + offset + j * 0.058
          cue(at, j % 2 ? 1417 : 1680, 0.183, 0.086, 'sine')
          cue(at, j % 2 ? 2584 : 3086, 0.134, 0.036, 'sine')
        }
    } else {
      cue(start + 0.09, 720, 1.8, 0.32)
      for (const f of [237, 294, 351]) cue(start + 0.27, f, 1.56, 0.117, 'triangle')
      for (const offset of [0.93, 1.14, 1.61, 1.82]) cue(start + offset, 325, 0.146, 0.34)
    }
  })
}

// The same impact can involve several rigid bodies. One spatial cue per
// audible contact group keeps the glass ringing distinct from the wooden knock.
export function freightSound(kind, volume, pan) {
  if (!audibleStreet || !ctx || ctx.state !== 'running') return
  const glass = kind === 'bottle'
  const hz = glass ? 1510 : kind === 'barrel' ? 268 : 121
  const output = ctx.createStereoPanner()
  output.pan.value = pan
  output.connect(ctx.destination)
  sound(glass ? 3590 : 742, volume * 0.15, 0.089)
  for (const ratio of [1, glass ? 1.72 : 2.41]) {
    const oscillator = ctx.createOscillator(),
      envelope = ctx.createGain()
    const at = ctx.currentTime,
      length = kind === 'crate' ? 0.15 : 0.35
    oscillator.frequency.value = hz * ratio * (0.98 + Math.random() * 0.04)
    oscillator.connect(envelope).connect(output)
    envelope.gain.setValueAtTime(0.0001, at)
    envelope.gain.linearRampToValueAtTime((volume * (glass ? 0.06 : 0.15)) / ratio, at + 0.004)
    envelope.gain.exponentialRampToValueAtTime(0.0001, at + length)
    oscillator.start(at)
    oscillator.stop(at + length)
  }
}
