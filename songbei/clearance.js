import { glance } from './chassis.js'
import { bump, getMotion } from './motion.js'
import { taxi, overlap } from './life.js'
import { feedback, manifold, strikeCar } from './crash.js'

// Test the full oriented car at each trial. Street furniture includes both
// angled rectangles and discs and the mountain shoulder follows a spline.
// A world-X/Z-only slide would snag on every oblique kerb.
const scrapeLimit = 0.55
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a))

// A vehicle contact transfers momentum. The same geometry can also
// guide a shallow scrape past the bumper without reporting an accident.
export function deflect(g, dx, dz, h, blocked, yaw) {
  const parked = g.contact === '路边车辆'
  const fixed = g.contact === '路边设施' || g.contact === '街道边界'
  const speed = Math.hypot(dx, dz) / h
  if (parked || g.contact === '来车') {
    const next = taxi({ x: g.x + dx, z: g.z + dz }, yaw)
    const other = (parked ? g.parked : g.traffic).find((b) => overlap(next, b))
    const contact = other && manifold(next, other, taxi(g))
    if (contact) {
      const hit = strikeCar(g, next, other, contact, dx / h, dz / h, parked)
      if (hit.scrape) {
        if (
          Math.abs(dx * contact.nz - dz * contact.nx) > Math.abs(dx * contact.nx + dz * contact.nz) &&
          glide(g, dx, dz, h, blocked, true)
        )
          g.contact = ''
        else if (hit.recoiling) {
          // A freshly struck car is still rotating. Advance up to the
          // new point of contact instead of converting a second touch
          // into an abrupt full stop.
          let t = 0
          for (let step = 0.5; step > 0.015; step *= 0.5) {
            const u = t + step
            if (!blocked(g.x + u * dx, g.z + u * dz, g.angle + u * (yaw - g.angle))) t = u
          }
          g.x += t * dx
          g.z += t * dz
          g.angle += t * (yaw - g.angle)
          g.speed *= 0.86
          g.contact = ''
        } else if (parked || !other.speed || other.braking) bump(g)
      }
      return hit
    }
  }
  if (fixed) {
    if (glide(g, dx, dz, h, blocked, false)) {
      g.contact = ''
      return
    }
    const nx = -dx / (h * speed),
      nz = -dz / (h * speed)
    // If a wall is struck at near-normal incidence, use the leading
    // bumper, including for a reversing car.
    feedback(g, { x: g.x - 2.27 * nx, z: g.z - 2.27 * nz, nx, nz }, speed, speed, false, 'stone')
  }
  bump(g)
  if (fixed) return { delta: speed, scrape: speed < 2.6 }
}

function glide(g, dx, dz, h, blocked, parked) {
  const motion = getMotion(g)
  const length = Math.hypot(dx, dz)
  const heading = Math.atan2(dx, dz)
  const clear = (t, angle = g.angle) => {
    const distance = length * Math.cos(t)
    return !blocked(g.x + Math.sin(heading + t) * distance, g.z + Math.cos(heading + t) * distance, angle)
  }
  // The steering sweep alone can clip a bumper. Try translation alone
  // before searching for the nearest clear tangent in a narrow cone.
  let offset = 0
  if (!clear(0)) {
    if (clear(scrapeLimit)) offset = scrapeLimit
    else if (clear(-scrapeLimit)) offset = -scrapeLimit
    else return false
    let lo = 0
    for (let i = 0; i < 5; i++) {
      const trial = (lo + offset) / 2
      if (clear(trial)) offset = trial
      else lo = trial
    }
  }
  const strike = (length * Math.abs(Math.sin(offset))) / h
  if (strike > (parked ? 2.25 : 6.5)) return false
  const tangent = heading + offset
  if (!parked && strike > 0.7) {
    const nx = Math.cos(tangent) * Math.sign(offset),
      nz = -Math.sin(tangent) * Math.sign(offset)
    feedback(
      g,
      { x: g.x - nx + Math.sin(heading) * 1.72, z: g.z - nz + Math.cos(heading) * 1.72, nx, nz },
      length / h,
      strike,
      true,
      'stone',
    )
  }
  const distance = length * Math.cos(offset)
  // Align a little more of the nose each tick. On reversing this is the
  // tail's direction, so the car must not spin round to face the travel.
  const delta = wrap(tangent - g.angle - (g.speed < 0 ? Math.PI : 0))
  const angularStep = Math.max(-1.9 * h, Math.min(1.9 * h, delta))
  if (clear(offset, g.angle + angularStep)) g.angle += angularStep
  g.x += Math.sin(tangent) * distance
  g.z += Math.cos(tangent) * distance
  motion.impact = Math.max(motion.impact, Math.min(0.4, strike * 0.06))
  motion.yawRate = 0
  if (parked || !glance(motion, g, tangent, length / h, offset, h)) {
    motion.slip *= Math.exp(-18 * h)
    g.speed *= Math.exp(-(0.65 + Math.abs(offset) * 3) * h)
  }
  return true
}
