// Player ground contacts belong to the simulation, not the render rate.
// Keep one world-space footprint from heel strike until the ball rolls off.
import { sampleGait } from './gait.js'
const { PI, sin, cos, hypot, abs } = Math
const blend = (a, b, t) => a + (b - a) * t
function ramp(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

// Aim the reaching boot slightly into a bend before touching down.
function lead(m) {
  return Math.min(0.215, Math.max(-0.215, (m.bank || 0) * (12 - 5 * m.run))) * m.pace
}

export function plant(g, m, old, travel) {
  const { x, z } = g
  if (
    g.drive ||
    g.inside ||
    m.height ||
    m.vault ||
    g.brawl ||
    g.arms?.drawn ||
    z >= 128 ||
    !Number.isFinite(x + z) ||
    !m.pace
  ) {
    m.sole = null
    return
  }
  const n = Math.floor(m.phase / PI + 0.5)
  const strike = (n - 0.5) * PI
  if (old < strike && m.phase >= strike) {
    const side = n % 2 ? 1 : -1
    const facing = g.angle ?? m.heading ?? 0
    const heading = (m.heading ?? facing) + lead(m)
    const clip = sampleGait(strike, m.run, side)
    // Rewind the last fraction of the step, including when crossing a
    // sample boundary at a low frame rate. Distances are already in metres.
    const offset = (travel * (m.phase - strike)) / (m.phase - old)
    const u = blend(side * 0.105, clip.x, m.pace)
    const v = blend(side * 0.058, clip.z, m.pace)
    m.sole = {
      side,
      strike,
      heading,
      pace: m.pace,
      x: x - sin(facing) * offset + cos(heading) * u + sin(heading) * v,
      z: z - cos(facing) * offset - sin(heading) * u + cos(heading) * v,
    }
  }
}

// Solve before the leg IK pass. A large pivot releases the boot rather than
// crossing the legs or stretching a knee. The original toe arc survives.
export function support(foot, player, side, x, z, yaw, step, run, pace, girth) {
  const sole = player.sole
  const phase = step / (2 * PI) - side * 0.25
  const swing = phase - Math.floor(phase)
  if (swing > 0.86 || swing < 0.065) {
    const angle = lead(player) * (swing > 0.86 ? ramp(0.86, 1, swing) : 1 - ramp(0, 0.065, swing))
    const [u, , v] = foot.heel
    foot.heel[0] = u * cos(angle) + v * sin(angle)
    foot.heel[2] = v * cos(angle) - u * sin(angle)
    foot.yaw += angle
  }
  if (sole?.side !== side) return
  const t = (step - sole.strike) / (2 * PI)
  const release = blend(0.31, 0.135, run)
  if (t < 0 || t >= release + 0.125) return
  const dx = sole.x - x,
    dz = sole.z - z
  const u = (cos(yaw) * dx - sin(yaw) * dz) / girth
  const v = (sin(yaw) * dx + cos(yaw) * dz) / girth
  const turn = Math.atan2(sin(sole.heading - yaw), cos(sole.heading - yaw))
  const heel = foot.heel
  const weight =
    ramp(0, 0.048, t) *
    (1 - ramp(release, release + 0.125, t)) *
    ramp(0.02, 0.062, u * side) *
    (1 - ramp(0.13, 0.25, hypot(u - heel[0], v - heel[2]))) *
    (1 - ramp(0.47, 0.94, abs(turn))) *
    ramp(0.16, 0.74, pace / sole.pace)
  heel[0] = blend(heel[0], u, weight)
  heel[2] = blend(heel[2], v, weight)
  foot.yaw = blend(foot.yaw, side * 0.086 + turn, weight)
  // Take weight on the flat sole. Release vertical constraint ahead of
  // toe-off so the ankle can follow the capture's upward trajectory.
  const flat = weight * (1 - ramp(release - 0.02, release + 0.05, t))
  foot.toe *= 1 - flat
  heel[1] = Math.max(heel[1] * (1 - flat), sin(foot.toe) * 0.222, -sin(foot.toe) * 0.093)
}
