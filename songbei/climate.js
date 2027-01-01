// The almanac remains authoritative for ferries, jobs and tyre grip. Blend
// the visible fronts around its six-hour boundaries, even after a load.
import { weather, season } from './seasons.js'

function ease(x) {
  const t = Math.min(1, Math.max(0, x))
  return t * t * (3 - 2 * t)
}
const rain = (s) => (s === '雷雨' ? 1 : s === '雨' ? 0.68 : 0)
const clouds = { 晴: 0.23, 阴: 0.78, 雾: 0.65, 雪: 0.74, 雨: 0.88, 雷雨: 1 }
export function conditions(g, time = g.time || 0) {
  const m = g.minutes,
    within = m % 360
  const a = weather({ minutes: (m + 23040 - 8) % 23040 }),
    b = weather({ minutes: m + 8 })
  const f = ease((within < 8 ? within + 8 : within - 352) / 16)
  const mix = (fn) => fn(a) * (1 - f) + fn(b) * f
  const wet = mix(rain),
    storm = mix((s) => +(s === '雷雨')),
    snow = mix((s) => +(s === '雪'))
  const breeze = 0.5 + 0.32 * Math.sin(time * 0.71) + 0.18 * Math.sin(time * 1.83)
  const wind = (0.17 + 0.19 * breeze) * (0.75 + wet + snow * 0.44 + storm * 0.72)
  const last = weather({ minutes: (m + 23040 - 360) % 23040 })
  const water = Math.max(wet, within >= 352 ? rain(a) : rain(last) * (1 - ease(within / 92)))
  // One distant strike per cycle. A diffuse flash decays before thunder
  // reaches the square. A stationary clock (reduced motion) has no flash.
  const phase = (time + 5.2) % 17
  const flash = time > 0 ? storm * ease(phase / 0.12) * (1 - ease((phase - 0.13) / 0.59)) : 0
  const thunder = storm * ease((phase - 1.36) / 0.22) * (1 - ease((phase - 1.6) / 4.6))
  return {
    wet,
    water,
    storm,
    snow,
    wind,
    breeze,
    flash,
    thunder,
    fog: mix((s) => +(s === '雾')),
    cloud: mix((s) => clouds[s]),
    winter: season(g) === 0,
    summer: season(g) === 2,
  }
}

// Damp soles dry with each step. Keep this purely visual, out of save files.
export function doorstep() {
  let lastRoom,
    marks = [],
    length = 0
  return (room, air, t) => {
    if (lastRoom !== room || length > room.walk) {
      marks = []
      length = 0
      lastRoom = room
    }
    if (!t || (!air.winter && air.water < 0.05)) return []
    if (room.walk < 5 && room.walk - length >= 0.47 && marks.length < 7) {
      length = room.walk
      const side = marks.length % 2 ? 0.109 : -0.109
      marks.push({
        x: room.x + side * Math.cos(room.angle),
        z: room.z - side * Math.sin(room.angle),
        angle: room.angle,
        at: t,
      })
    }
    return marks
      .map(({ x, z, angle, at }, i) => ({
        x,
        z,
        angle,
        scale: Math.max(0, 1 - (t - at) / 12) * (air.winter ? 0.72 : air.water) * (1 - i / 9),
      }))
      .filter((m) => m.scale > 0.08)
  }
}

// Solar noon falls at 12:00, matching the extended summer day in clock.js.
// Keep a small positive grazing angle while the sun fades at the horizon.
export function solarPath(minutes, seasonIndex) {
  const extra = [0, 1, 2, 0.6][seasonIndex]
  const u = Math.max(0, Math.min(1, ((minutes % 1440) / 60 - 5.5 + extra) / (13 + 2 * extra)))
  const arc = u * Math.PI
  const y = 0.115 + [0.54, 0.94, 1.68, 0.81][seasonIndex] * Math.sin(arc)
  const x = -Math.cos(arc)
  const scale = 1 / Math.hypot(x, y, 0.6)
  return [x * scale, y * scale, 0.6 * scale]
}
