import { frozen } from './seasons.js'

// Match the repeating 40 m paint, kerbs and four rotated iron covers
// drawn by pavement(). Depth is metres; grip loss is dimensionless.
const sat = (n) => Math.max(0, Math.min(1, n))
const block = (x) => x - 40 * Math.round(x / 40)
function sample(x, z, winter) {
  if (Math.abs(x) >= 80 || z < -80 || z > 127) return 0
  const u = block(x),
    v = block(z)
  const across = Math.min(Math.abs(u), Math.abs(v))
  const along = Math.max(Math.abs(u), Math.abs(v))
  const shoulder = sat((across - 5.9) / 1.45) * sat((along - 6.8) / 2)
  // Each casting sits slightly lower in the tarmac; its rim is raised.
  let iron = 0
  if (Math.abs(along - 6.371) < 0.55 && Math.abs(across - 1.417) < 0.55) {
    const r =
      Math.abs(u) < Math.abs(v)
        ? Math.hypot(u - Math.sign(v) * 1.417, Math.abs(v) - 6.371)
        : Math.hypot(v + Math.sign(u) * 1.417, Math.abs(u) - 6.371)
    iron = 0.016 * sat(1 - Math.abs(r - 0.394) / 0.15) - 0.037 * sat((0.405 - r) * 8)
  }
  return iron + shoulder * (winter ? 0.053 : 0.02) * (0.75 + 0.25 * Math.sin(along * 2.3))
}

export function wheelContact(g, motion, car, h, sky) {
  const winter = sky === '雪' || frozen(g)
  const wet = winter || sky.includes('雨')
  const c = Math.cos(g.angle),
    s = Math.sin(g.angle)
  const half = car.wheelbase * 0.5
  const wheel = (x, z) => sample((g.x ?? 0) + c * x + s * z, (g.z ?? 0) - s * x + c * z, winter)
  const fl = wheel(-0.812, half),
    fr = wheel(0.812, half)
  const rl = wheel(-0.812, -half),
    rr = wheel(0.812, -half)
  const front = (fl + fr) * 0.5
  const rear = (rl + rr) * 0.5
  const bed = (front + rear) * 0.5
  const speed = sat(Math.abs(g.speed || 0) / 11)
  const shock = sat(Math.abs(bed - (motion.lastBed ?? bed)) * 98) * speed
  motion.lastBed = bed
  motion.rumble = Math.max(shock, (motion.rumble || 0) * Math.exp(-h * 13))
  const lift = motion.roadLift || 0
  motion.liftSpeed = (motion.liftSpeed || 0) + h * ((bed - lift) * 510 - (motion.liftSpeed || 0) * 21)
  motion.roadLift = lift + h * motion.liftSpeed
  motion.camber = (fr + rr - fl - rl) / 3.248
  motion.grade = (rear - front) / car.wheelbase
  const bank = sat(bed / (winter ? 0.047 : 0.017))
  const metal = sat(-bed * 98)
  motion.grit = bank
  return 1 - bank * (winter ? 0.23 : wet ? 0.16 : 0.095) - metal * (wet ? 0.24 : 0.12)
}
