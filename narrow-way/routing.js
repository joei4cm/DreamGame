// Sample walkable edges when steering to a quest or an optional star. The avatar
// still traverses the returned path using normal terrain, speed and damage rules.
import { used, bridge, span } from './world.js'
import { distance } from './journey.js'
export function route(s, end, canWalk) {
  // Never send a traveller through the bog to reach an optional site.
  // Three crossings: the stones, the outer banks and the repaired deck.
  const flooded = (x, d) => {
    const north = d + s.c * span
    const pos = north - 5 * span
    if (
      pos > -12 &&
      pos < 119 &&
      Math.abs(x) > 4.89 &&
      Math.abs(x) < 16.4 &&
      Math.min(Math.abs(pos - 32), Math.abs(pos - 78)) > 1.84
    )
      return true
    if (north > 3 * span + 80 && north < 3 * span + 91 && Math.abs(x) > 2.2 && Math.abs(x) < 12.3)
      return true
    return (
      north > 39.7 &&
      north < 64.3 &&
      Math.abs(x) > 2.22 &&
      Math.abs(x) < 18.33 &&
      !(used(s, bridge) && Math.abs(x - 12) < 1.21)
    )
  }
  const avoid = s.pack && !flooded(s.x, s.d) && !flooded(end.x, end.d)
  function clear(a, b) {
    const count = Math.ceil(distance(a, b) * 3)
    for (let i = 1; i <= count; i++) {
      const x = a.x + ((b.x - a.x) * i) / count,
        d = a.d + ((b.d - a.d) * i) / count
      if ((avoid && flooded(x, d)) || !canWalk(x, d) || !canWalk(x, d - (b.d - a.d) / count)) return false
    }
    return true
  }
  if (clear(s, end)) return [end]
  const frontier = [{ x: s.x, d: s.d, cost: 0 }],
    seen = new Set()
  // Keep the most promising grid step at the end of the queue.
  while (frontier.length) {
    const cell = frontier.pop()
    if (distance(cell, end) < (end.kind === 'mill' ? 2.63 : 2.37)) {
      let node = cell,
        path = [end]
      while (node.parent) {
        if (!clear(node.parent, path[0])) path.unshift(node)
        node = node.parent
      }
      return path
    }
    for (const [x, d] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ]) {
      const next = { x: cell.x + x, d: cell.d + d, parent: cell }
      const key = Math.round(next.x) + ',' + Math.round(next.d)
      if (
        seen.has(key) ||
        Math.abs(next.x) > 53 ||
        next.d < Math.min(s.d, end.d) - 32 ||
        next.d > Math.max(s.d, end.d) + 32 ||
        !clear(cell, next)
      )
        continue
      seen.add(key)
      next.cost = cell.cost + Math.hypot(x, d)
      next.rank = next.cost + distance(next, end) * 1.16
      let lo = 0,
        hi = frontier.length
      while (lo < hi) {
        const mid = (lo + hi) >> 1
        if (frontier[mid].rank > next.rank) lo = mid + 1
        else hi = mid
      }
      frontier.splice(lo, 0, next)
    }
  }
  return [end]
}
