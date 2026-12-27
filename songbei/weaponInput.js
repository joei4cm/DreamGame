// Input intent is never saved. The simulation still checks the muzzle, reload,
// line of sight and cover on the frame when the shot actually leaves.
import { getMotion } from './motion.js'

export function cancelPress(g) {
  if (!g) return
  const m = getMotion(g)
  m.pendingShot = null
  m.peekUntil = 0
}
export function pressTrigger(g) {
  const a = g.arms,
    m = getMotion(g)
  if (!a?.drawn) return false
  const id = g.gear.wear.weapon
  const loading = a.loadUntil > g.time && !(a.long && a.clips.coach)
  const wait = Math.max(loading ? a.loadUntil - g.time : 0, (a.next || 0) - g.time)
  // Just before the slide closes, accept one deliberate follow-up tap.
  if (wait > 0.17 || (!a.clips[id] && !loading)) return false
  if (a.sheltered) m.peekUntil = g.time + 0.49
  if (wait <= 0 && !(a.duck > 0.22)) return false
  m.pendingShot = { id, until: g.time + 0.36, cover: !!a.sheltered }
  return true
}
export function takePress(g) {
  const m = getMotion(g),
    a = g.arms,
    shot = m.pendingShot
  if (!shot) return false
  if (
    g.drive ||
    g.inside ||
    g.block.boat ||
    !a?.drawn ||
    g.gear.wear.weapon !== shot.id ||
    g.time > shot.until ||
    !!a.sheltered !== shot.cover
  ) {
    cancelPress(g)
    return false
  }
  if (a.duck > 0.22 || a.next > g.time || (a.loadUntil > g.time && !(a.long && a.clips.coach))) return false
  m.pendingShot = null
  return !!a.clips[shot.id]
}
