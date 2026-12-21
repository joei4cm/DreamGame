import { bump, getMotion } from './motion.js'

// Test the full oriented car at each trial. Street furniture includes both
// angled rectangles and discs and the mountain shoulder follows a spline.
// A world-X/Z-only slide would snag on every oblique kerb.
const scrapeLimit = 0.55
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a))

// The only objects we may brush past are static. A pedestrian or a car in
// motion always stays in the original impact / witness / pursuit path.
export function deflect(g, dx, dz, h, blocked) {
  const parked = g.contact === '路边车辆'
  const fixed = parked || g.contact === '路边设施' || g.contact === '街道边界'
  if (fixed && glide(g, dx, dz, h, blocked, parked)) {
    g.contact = ''
    return
  }
  // A parking tap should not injure the driver just because they previously
  // covered a long distance without stopping.
  if (fixed && Math.hypot(dx, dz) / h < 2.25) g.runup = 0
  bump(g)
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
  motion.slip *= Math.exp(-18 * h)
  g.speed *= Math.exp(-(0.65 + Math.abs(offset) * 3) * h)
  return true
}
