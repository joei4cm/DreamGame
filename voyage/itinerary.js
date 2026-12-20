import { active, hand, roads, routes, total } from './rules.js'

// Two paths to the same transfer can leave different tickets for the last leg.
// Retain incomparable balances while looking for a route affordable right now.
export function travelPlans(g, p = active(g)) {
  const best = routes(g, p)
  if (!total(p.hand) || !best.some((q) => q.missing)) return best
  const labels = [],
    queue = [best[p.at]]
  labels[p.at] = queue.slice()
  for (let n = 0; n < queue.length; n++) {
    const r = queue[n]
    if (!labels[r.to].includes(r)) continue
    for (const e of roads(g, p, r.to)) {
      if (e.blocked || r.needs[e.color] + e.cost > p.hand[e.color]) continue
      const needs = r.needs.slice()
      needs[e.color] += e.cost
      const pollution = !!(r.pollution || (!g.exposed && g.nuclear.includes(e.to)))
      const infection = g.plague.includes(e.to) ? Math.ceil((total(p.hand) - total(needs)) / 2) : 0
      const next = {
        to: e.to,
        path: [...r.path, e],
        needs,
        pollution,
        missing: 0,
        weight: total(needs) + Number(pollution) + infection,
      }
      const seen = labels[e.to] ?? []
      if (seen.some((q) => dominates(q, next))) continue
      labels[e.to] = [...seen.filter((q) => !dominates(next, q)), next]
      queue.push(next)
      if (!best[e.to] || best[e.to].missing || best[e.to].weight > next.weight) best[e.to] = next
    }
  }
  return best
}
function dominates(a, b) {
  return (!a.pollution || b.pollution) && a.needs.every((n, i) => n <= b.needs[i])
}
export function breakdown(g, plan) {
  const remaining = [...active(g).hand],
    missing = hand()
  const legs = plan.path.map((e) => {
    const deficit = Math.max(0, e.cost - remaining[e.color])
    missing[e.color] += deficit
    remaining[e.color] = Math.max(0, remaining[e.color] - e.cost)
    return { ...e, deficit }
  })
  return { remaining, missing, legs }
}
