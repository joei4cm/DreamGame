import { cities, neighbors, route } from './cities.js'
export const days = 12
export const active = (g) => g.players[g.order[g.turn]]
export function shuffle(items, rng) {
  const a = items.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
export function create(n, rng = Math.random) {
  if (!Number.isInteger(n) || n < 1 || n > 6) throw Error('无效人数')
  const start = [0, 2, 3, 6, 9, 11, 12, 14, 16, 17, 19, 21][Math.floor(rng() * 12)]
  const ids = cities.map((c) => c.id).filter((i) => i !== start)
  const first = shuffle(neighbors[start], rng)[0]
  const deck = shuffle(
    ids.filter((i) => i !== first),
    rng,
  )
  const sky = Array.from({ length: 3 }, () => shuffle([0, 1, 2, 3], rng)).flat()
  const players = Array.from({ length: n }, (_, id) => ({
    id,
    at: start,
    score: 0,
    tickets: 1,
    visited: [start],
    kept: [],
    sent: [],
    stars: 0,
    sets: 0,
  }))
  return {
    players,
    order: players.map((p) => p.id),
    turn: 0,
    day: 1,
    start,
    sky,
    stars: [first, ...deck.splice(0, 2)],
    deck,
    log: [],
    over: false,
  }
}
export function collection(ids) {
  return [0, 1, 2, 3].map((t) => ids.filter((i) => cities[i].theme === t).length)
}
export function geography(p) {
  return new Set(p.visited.map((i) => cities[i].region)).size
}
// A preview is also the only source of scoring and route costs for human and AI actions.
export function preview(g, to, send = false) {
  const p = active(g)
  if (g.over || !Number.isInteger(to) || !cities[to] || to === p.at) return null
  const path = route(p.at, to)
  const cost = path.length === 2 ? 0 : path[1] === null ? 2 : 1
  const fresh = !p.visited.includes(to)
  const first = g.players.every((o) => !o.visited.includes(to))
  const starred = g.stars.includes(to)
  const subject = cities[to].theme === g.sky[g.day - 1]
  const bonus =
    fresh && geography(p) === 5 && !p.visited.some((i) => cities[i].region === cities[to].region)
  const kept = fresh && !send ? [...p.kept, to] : p.kept
  const set = Math.min(...collection(kept)) > p.sets
  const details = fresh
    ? [
        ['新城市', 2],
        ['首访', first ? 1 : 0],
        ['星标', starred ? 4 : 0],
        ['主题', subject ? 2 : 0],
        ['四主题', set ? 5 : 0],
        ['六大洲', bonus ? 6 : 0],
      ].filter((item) => item[1])
    : []
  return {
    from: p.at,
    to,
    path,
    cost,
    fresh,
    first,
    starred,
    subject,
    send: fresh && send,
    set,
    details,
    points: details.reduce((s, [, v]) => s + v, 0),
    tickets: Math.min(3, p.tickets - cost + Number(send || !fresh)),
    legal: p.tickets >= cost && (!send || (fresh && p.tickets - cost < 3)),
  }
}
export function actions(g) {
  if (g.over) return []
  return cities.flatMap(({ id }) => [preview(g, id), preview(g, id, true)]).filter((a) => a?.legal)
}
export function act(g, to, send = false) {
  const a = preview(g, to, send)
  if (!a?.legal || typeof send !== 'boolean') return false
  const p = active(g)
  p.at = to
  p.tickets = a.tickets
  p.score += a.points
  if (a.fresh) {
    p.visited.push(to)
    ;(a.send ? p.sent : p.kept).push(to)
    if (a.set) p.sets++
    if (a.starred) {
      p.stars++
      g.stars = g.stars.filter((i) => i !== to)
    }
  }
  g.log.push({ ...a, id: p.id, day: g.day })
  if (++g.turn === g.players.length) {
    g.turn = 0
    if (g.day === days) {
      g.over = true
      return true
    }
    g.day++
    g.order.push(g.order.shift())
    // Claimed or already visited destinations are never offered as new commissions.
    while (g.stars.length < 3 && g.deck.length) {
      const i = g.deck.shift()
      if (g.players.every((u) => !u.visited.includes(i))) g.stars.push(i)
    }
  }
  return true
}
export function rank(g) {
  return g.players
    .slice()
    .sort((a, b) => b.score - a.score || b.stars - a.stars || b.visited.length - a.visited.length)
}
export function winners(g) {
  const top = rank(g)[0]
  return g.players.filter(
    (p) => p.score === top.score && p.stars === top.stars && p.visited.length === top.visited.length,
  )
}
export function bot(g, rng = Math.random) {
  const p = active(g),
    counts = collection(p.kept)
  let best,
    hi = -Infinity
  for (const a of actions(g)) {
    const start = p.visited.some((i) => cities[i].region === cities[a.to].region) ? 0 : 1
    const setPart = counts[cities[a.to].theme] === p.sets
    const option = neighbors[a.to].some((i) => g.stars.includes(i)) ? 1 : 0
    const score =
      a.points +
      (g.day < days
        ? start * 0.9 +
          (!a.send && setPart && a.fresh ? 1.6 : 0) +
          [0, 1.2, 2, 2.3][a.tickets] +
          option * 0.82
        : 0) +
      rng() * 0.75
    if (score > hi) {
      hi = score
      best = a
    }
  }
  return best
}
