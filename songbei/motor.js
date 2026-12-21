import { spec } from './vehicles.js'
import { getMotion } from './motion.js'
import { weather } from './seasons.js'
// One shared context, unlocked by the menu gesture. A four-cylinder engine
// fires twice per revolution. Filtered noise adds road hiss and tyre scrub.
let ctx, base, rumble, volume, filter, air, squeal, road, grind, previous
export function ignite() {
  if (!window.AudioContext) return
  if (!ctx) {
    ctx = new AudioContext()
    base = ctx.createOscillator()
    rumble = ctx.createOscillator()
    filter = ctx.createBiquadFilter()
    filter.Q.value = 0.8
    volume = ctx.createGain()
    volume.gain.value = 0
    filter.connect(volume).connect(ctx.destination)
    base.type = 'sawtooth'
    rumble.type = 'triangle'
    for (const part of [base, rumble]) {
      part.connect(filter)
      part.start()
    }
    air = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const samples = air.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
    const noise = ctx.createBufferSource()
    noise.buffer = air
    noise.loop = true
    road = ctx.createBiquadFilter()
    squeal = ctx.createBiquadFilter()
    squeal.type = 'bandpass'
    squeal.Q.value = 8.6
    grind = ctx.createGain()
    grind.gain.value = 0
    noise.connect(squeal).connect(grind).connect(ctx.destination)
    noise.connect(road).connect(volume)
    noise.start()
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
}
function sound(hz, level, len, delay = 0, tone = false) {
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
  gain.connect(ctx.destination)
  source.start(t)
  source.stop(t + len)
}
export function motor(on, speed = 0, gas = false, g = null) {
  if (!ctx) return
  const t = ctx.currentTime,
    v = Math.abs(speed)
  const motion = g && getMotion(g)
  const hz = ((motion?.rpm || 850) * spec(g).note) / 30
  const slide = on && motion ? Math.min(1, Math.abs(motion.slip) / 5 + (motion.braking ? v * 0.026 : 0)) : 0
  base.frequency.setTargetAtTime(hz, t, 0.043)
  rumble.frequency.setTargetAtTime(hz * 0.495, t, 0.057)
  filter.frequency.setTargetAtTime(hz * (gas ? 4.24 : 2.79), t, 0.051)
  volume.gain.setTargetAtTime(on ? 0.029 + v * 0.0011 : 0, t, 0.082)
  road.frequency.setTargetAtTime(95 + v * v * 1.68, t, 0.095)
  squeal.frequency.setTargetAtTime(610 + v * 31 + slide * 64 + 18 * Math.sin(23 * t), t, 0.056)
  grind.gain.setTargetAtTime(0.42 * slide, t, 0.084)
  if (g && !g.inside && !g.block.boat) {
    if (previous && previous.driving !== g.drive) {
      // Latch, cabin thump, then starter. Tones follow the actual drivetrain.
      sound(1650, 0.186, 0.055)
      sound(198, 0.205, 0.146, 0.025, true)
      if (on) {
        sound(347, 0.11, 0.28, 0.138)
        sound(133 * spec(g).note, 0.083, 0.21, 0.224, true)
      }
    }
    if (previous?.motion === motion) {
      if (on) {
        if (motion.gear !== previous.gear) sound(391, 0.078, 0.108)
        if (motion.impact > 0.18 && previous.impact < motion.impact) {
          sound(215, 0.21, 0.37, 0, true)
          sound(2604, 0.31, 0.49)
          sound(602, 0.29, 0.34, 0.042)
        }
      } else {
        const snow = weather(g) === '雪'
        const landing = motion.touchdown !== previous.touchdown
        if (landing || previous.footsteps !== motion.footsteps) {
          const accent = landing ? 1.65 : 0.78 + motion.run * 0.42
          sound(182, 0.058 * accent, 0.115, 0, true)
          sound(
            (snow ? 2080 : 1290) * (motion.footsteps % 2 ? 0.94 : 1.08),
            0.194 * accent,
            snow ? 0.208 : 0.137,
          )
          sound(604, 0.18 * accent, 0.153, 0.048)
        }
        if (previous.takeoff !== motion.takeoff) sound(2360, 0.139, 0.32)
      }
    }
    const { touchdown, takeoff, gear, impact, footsteps } = motion
    previous = { motion, touchdown, takeoff, gear, impact, footsteps, driving: g.drive }
  } else previous = null
}
