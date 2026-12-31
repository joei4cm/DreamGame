import { drink } from './shopTake.js'

const ease = (a, b, x) => {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return u * u * (3 - 2 * u)
}
const beat = (t, a, b, c, d) => ease(a, b, t) * (1 - ease(c, d, t))

// A small anticipation, hand raise, two waves, then a relaxed elbow.
// Use the same envelope in street conversations and scripted greetings.
export function greeting(age) {
  return beat(age, 0.07, 0.58, 1.39, 2.08)
}

// Eyes move first, then head and shoulders. Driving, landing a jump,
// crouching and weapon aim keep the player's original heading.
export function attention() {
  let turn = 0,
    look = 0,
    nod = 0,
    last = -1
  return (t, x, z, heading, pace, people, free = true) => {
    const dt = t - last
    if (!free || t <= 0 || dt < 0 || dt > 0.4 || last < 0) turn = look = nod = 0
    last = t
    if (!free || t <= 0) return
    let best = 0,
      angle = 0
    for (const other of people) {
      if (!other || other.hidden || other.running) continue
      const dx = other.x - x,
        dz = other.z - z
      const distance = Math.hypot(dx, dz)
      if (distance > 4.35 || distance < 0.36) continue
      const a = Math.atan2(dx, dz) - heading
      const delta = Math.atan2(Math.sin(a), Math.cos(a))
      const presence = (1 - ease(1.3, 4.35, distance)) * (1 - ease(0.87, 1.76, Math.abs(delta)))
      const greeting = other.emote?.until > t || other.pose?.gesture === 'talk'
      const weight = presence * (greeting ? 1 : 0.59)
      if (weight > best) {
        best = weight
        angle = delta
      }
    }
    const factor = best * (1 - ease(0.16, 0.92, pace))
    const target = factor * Math.max(-0.55, Math.min(0.55, angle * 0.63))
    const elapsed = Math.min(0.075, Math.max(0, dt))
    const change = target - turn
    look += (Math.max(-3, Math.min(3, change * 7 + target * 3)) - look) * (1 - Math.exp(-elapsed * 21))
    nod += (0.051 * factor * (0.48 + 0.52 * Math.sin(t * 3.5)) - nod) * (1 - Math.exp(-elapsed * 4))
    turn += change * (1 - Math.exp(-elapsed * 6.1))
    if (Math.abs(turn) + Math.abs(look) + nod < 0.005) return
    return { turn, look: Math.round(look), nod }
  }
}

// Interpolate the CMU take. Leave room for eating, swallowing and
// acknowledging the person across the table between sips.
export function supper(time, side, speech) {
  const t = (time + (side > 0 ? 0 : 8.13)) % 16
  const frame = Math.max(0, (t - 6.4) * 20)
  const i = Math.floor(frame)
  const sip =
    speech || t < 6.4 ? 0 : ((drink[i] || 0) * (1 - frame + i) + (drink[i + 1] || 0) * (frame - i)) * 0.001
  const reach = speech ? 0 : beat(t, 0.32, 1.28, 2.89, 4.35)
  const lift = reach * ease(1.57, 2.64, t)
  const chew = speech ? 0 : beat(t, 2.67, 3.08, 4.83, 5.82)
  const bite = speech ? 0 : beat(t, 2.28, 2.55, 2.78, 3.02)
  const greet = beat(t, 4.23, 5.17, 5.61, 6.43)
  return {
    sip,
    reach,
    lift,
    bite,
    food: reach > 0 && t > 1.53 && t < 2.71,
    turn: -side * 0.39 * greet + 0.065 * Math.sin(t * 1.2) * (1 - sip) * (1 - reach),
    lean: 0.074 + reach * 0.169 - lift * 0.085 - sip * 0.061,
    nod: 0.11 + 0.164 * (reach - lift) - 0.174 * sip + 0.021 * chew * Math.sin(9 * t),
    jaw: speech?.jaw ?? 0.41 * bite + 0.127 * chew * (1 + Math.cos(t * 9)),
    look: Math.round(-side * greet * 2),
    ...speech,
  }
}
