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

// Only sell the uninterrupted prefix. A second use of a colour must be
// checked against the tickets left after the first use, including storm fares.
export function payable(g, plan) {
  const { legs } = breakdown(g, plan)
  const path = []
  for (const leg of legs) {
    if (leg.blocked || leg.deficit) break
    path.push(leg)
  }
  return path
}

// Preserve the default planner's ranking. Offer up to two other affordable
// simple routes, prioritising fewer tickets and avoiding polluted transfers.
export function alternatives(g, suggested) {
  if (!suggested?.path.length || suggested.missing) return suggested ? [suggested] : []
  const p = active(g)
  const budget = Math.min(total(p.hand), total(suggested.needs) + 2)
  const candidates = []
  const queue = [{ to: p.at, path: [], needs: hand(), pollution: false }]
  for (let n = 0; n < queue.length && n < 3000 && candidates.length < 16; n++) {
    const route = queue[n]
    for (const e of roads(g, p, route.to)) {
      if (e.blocked || e.to === p.at || route.path.some((x) => x.to === e.to)) continue
      const needs = route.needs.slice()
      needs[e.color] += e.cost
      const cost = total(needs)
      if (needs[e.color] > p.hand[e.color] || cost > budget) continue
      const pollution = route.pollution || (!g.exposed && g.nuclear.includes(e.to))
      const next = {
        to: e.to,
        path: [...route.path, e],
        needs,
        pollution,
        missing: 0,
        weight: cost + Number(pollution),
      }
      if (e.to === suggested.to) {
        if (next.path.some((leg, i) => leg.to !== suggested.path[i]?.to)) candidates.push(next)
      } else if (cost < budget) queue.push(next)
    }
  }
  return [
    suggested,
    ...candidates.sort((a, b) => a.weight - b.weight || a.path.length - b.path.length).slice(0, 2),
  ]
}

export function journey(g, plan) {
  const p = active(g)
  return { id: p.id, round: g.round, from: p.at, legs: payable(g, plan), index: 0 }
}

// Revalidate the original itinerary against the latest authoritative board.
// Never reroute, reroll or spend a different ticket without another decision.
export function nextLeg(g, trip) {
  const p = active(g),
    leg = trip.legs[trip.index]
  if (
    !leg ||
    g.over ||
    g.task ||
    g.step !== 'move' ||
    p.id !== trip.id ||
    g.round !== trip.round ||
    p.at !== (trip.index ? trip.legs[trip.index - 1].to : trip.from)
  )
    return
  return roads(g).find((e) => e.legal && e.to === leg.to && e.color === leg.color && e.cost === leg.cost)
}
