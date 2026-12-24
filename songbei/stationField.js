// World coordinates, in metres. The curb between the station wall and the taxi lane stays walkable.
import { signal, resetTrail } from './platform.js'
export const clues = [
  { x: 52.8, z: -10.52 },
  { x: 57.4, z: -10.92 },
  { x: 61.3, z: -10.36 },
]
export const lookout = { x: 59, z: -6.1 }
export const end = { x: 82, z: -6.1 }
export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export function suspect(s) {
  const m = s.metres || 0
  return { x: 65 + m, z: -6.1 - 0.62 * Math.sin((m * Math.PI) / 8.5) }
}
export function startTail(s, g) {
  if (!['brief', 'lost', 'caught'].includes(s.phase) || distance(g, lookout) > 1.45) return false
  resetTrail(s)
  s.gap = distance(g, suspect(s))
  return true
}
export function track(s, g, moved, dt) {
  if (s.phase !== 'trail') return
  const cue = signal(s)
  if (cue === 'walk') s.metres = Math.min(17, s.metres + 1.46 * dt)
  s.clock += dt
  s.gap = distance(g, suspect(s))
  const seen = cue === 'turn' && moved
  const danger = seen ? 1.3 : s.gap < 3.4 ? 1 : s.gap > 10 ? 0.53 : -0.39
  s.risk = Math.min(1, Math.max(0, s.risk + danger * dt))
  if (s.risk >= 1 || s.gap < 1.55 || s.gap > 12.5) s.phase = s.gap > 10 ? 'lost' : 'caught'
}
export const questioning = (s) => ['swear', 'snap', 'stamp', 'done'].includes(s.phase)
export function nearest(s, g) {
  const points =
    s.phase === 'desk' ? clues.filter((_, i) => !(s.finds & (1 << i))) : [questioning(s) ? end : lookout]
  return points.sort((a, b) => distance(a, g) - distance(b, g))[0]
}
export function evidenceRange(pt) {
  return pt === end ? 2.35 : pt === lookout ? 1.45 : 1.84
}
export function steer(g, pt, arrival) {
  const dx = pt.x - g.x,
    dz = pt.z - g.z,
    d = Math.hypot(dx, dz)
  if (d <= arrival) return [0, 0]
  const speed = Math.min(1, (d - arrival) * 1.8 + 0.18)
  return [(dx / d) * speed, (dz / d) * speed]
}
