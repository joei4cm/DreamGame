// Sample walkable edges when steering to a quest or an optional star. The avatar
// still traverses the returned path using normal terrain, speed and damage rules.
import { distance } from './journey.js'
export function route(s, end, canWalk) {
  function clear(a, b) {
    const count = Math.ceil(distance(a, b) * 3)
    for (let i = 1; i <= count; i++) {
      if (!canWalk(a.x + ((b.x - a.x) * i) / count, a.d + ((b.d - a.d) * i) / count)) return false
    }
    return true
  }
  if (clear(s, end)) return [end]
  const frontier = [{ x: s.x, d: s.d }],
    seen = new Set()
  for (let j = 0; j < frontier.length; j++) {
    const cell = frontier[j]
    if (distance(cell, end) < 2) {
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
        Math.abs(next.x) > 22 ||
        next.d < -3 ||
        next.d > Math.max(s.d, end.d) + 3 ||
        !clear(cell, next)
      )
        continue
      seen.add(key)
      frontier.push(next)
    }
  }
  return [end]
}
