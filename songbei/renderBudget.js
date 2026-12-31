// Leave the interactive HUD at native CSS coordinates. Reduce only the street
// buffer after sustained slow frames, and recover gradually after a turn.
export function streetBudget(compact, software) {
  let level = 0,
    slow = 0,
    fast = 0,
    last = 0
  return {
    get lowPower() {
      return level === 2
    },
    ratio(w, h, dpr) {
      const limit = software
        ? compact
          ? 420000
          : 593000
        : compact
          ? [680000, 485000, 340000][level]
          : Infinity
      return Math.min(software ? 1 : compact ? 1.4 : 1.65, dpr, Math.sqrt(limit / (w * h)))
    },
    frame(now) {
      const dt = now - last
      last = now
      if (!compact || software || dt <= 0 || dt > 250) {
        slow = fast = 0
        return false
      }
      slow = dt > 53 ? slow + 1 : Math.max(0, slow - 1)
      fast = dt < 39 ? fast + 1 : Math.max(0, fast - 4)
      if (slow >= 15 && level < 2) level++
      else if (fast >= 120 && level > 0) level--
      else return false
      slow = fast = 0
      return true
    },
  }
}
