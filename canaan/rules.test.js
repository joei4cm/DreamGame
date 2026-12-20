import test from 'node:test'
import assert from 'node:assert/strict'
import { tiles, edges, nodes, ports } from './board.js'
import { create, act, bot, active, task, moves, score, wallAccess, longest, sum, cards } from './rules.js'
import { newRoom, join, begin, applyAction, snapshot } from './room.js'

function match(phase = 'trade') {
  const g = create(3, { lesson: true })
  Object.assign(g, { setup: [], phase, order: [] })
  return g
}
function go(g, ...a) {
  assert.ok(act(g, a), 'expected ' + JSON.stringify(a) + ' in ' + task(g))
}
function give(p, ...ids) {
  p.hand = ids.map((type) => ({ type, fresh: false }))
}
function put(g, i, id, level = 1) {
  g.houses[i] = { id, level }
}
function predict(g, n) {
  g.phase = 'roll'
  give(g.ps[0], 4)
  go(g, 'play', 0)
  go(g, 'prophet', n)
}
test('shared edges, eleven holy intersections and setup order', () => {
  assert.equal(nodes.filter((n) => n.holy).length, 11)
  assert.equal(new Set(edges.map((e) => [e.a, e.b].sort().join())).size, edges.length)
  for (const n of [2, 3, 4]) {
    const g = create(n, { lesson: true })
    assert.deepEqual(
      g.setup,
      n === 2 ? [0, 1, 1, 1, 0, 0] : n === 3 ? [0, 1, 2, 2, 1, 0] : [0, 1, 2, 3, 3, 2, 1, 0],
    )
    assert(!act(g, ['village', nodes.find((n) => n.holy).id]))
    const [, i] = bot(g)
    go(g, 'village', i)
    assert(moves(g).every((a) => nodes[i].es.includes(a[1])))
    go(g, ...bot(g))
    for (const j of nodes[i].ns) assert(!act(g, ['village', j]))
    while (g.setup.length) go(g, ...bot(g))
    assert.equal(task(g), 'supply')
    const v = moves(g)[0][1]
    go(g, 'supply', v)
    while (task(g) === 'pick') go(g, 'pick', 0)
    assert.equal(sum(g.ps[0].h), nodes[v].ts.length)
  }
})
test('cities produce twice, blocked land never produces, copper gives a choice for each unit', () => {
  const g = match(),
    t = tiles.find((t) => t.type === 5)
  put(g, t.vs[0], 1, 2)
  predict(g, t.num)
  assert.equal(active(g).id, 1)
  go(g, 'pick', 0)
  go(g, 'pick', 3)
  assert.deepEqual(g.ps[1].h, [1, 0, 0, 1, 0])
  const h = match(),
    field = tiles[0]
  h.plague = field.id
  put(h, field.vs[0], 1, 2)
  predict(h, field.num)
  assert.equal(sum(h.ps[1].h), 0)
})
test('seven adds a black stone, discards floor half only above seven, then moves plague and steals', () => {
  const g = match()
  g.plague = 1
  g.ps[0].h[0] = 9
  g.ps[1].h[1] = 7
  put(g, tiles[0].vs[0], 1)
  predict(g, 7)
  assert.deepEqual(g.wall, [-1])
  assert.equal(g.leaders[2], -1)
  for (let i = 0; i < 4; i++) go(g, 'discard', 0)
  assert(!act(g, ['plague', 1]))
  go(g, 'plague', 0)
  go(g, 'steal', 1)
  assert.deepEqual(g.ps[0].h, [5, 1, 0, 0, 0])
  assert.equal(g.ps[1].h[1], 6)
})
test('roads can loop but never reuse an edge or traverse enemy towns, equal leaders lose bonus', () => {
  const g = match()
  const path = (t) => t.vs.map((v, i) => nodes[v].es.find((j) => nodes[t.vs[(i + 1) % 6]].es.includes(j)))
  const a = path(tiles[0]),
    b = path(tiles.at(-1))
  for (const e of a) g.roads[e] = 0
  assert.equal(longest(g, 0), 6)
  delete g.roads[a[0]]
  score(g)
  assert.equal(g.leaders[0], 0)
  for (const e of b.slice(1)) g.roads[e] = 1
  score(g)
  assert.equal(g.leaders[0], -1)
  put(g, tiles[0].vs[3], 1)
  assert.equal(longest(g, 0), 3)
})
test('nonadjacent villages, no trade after construction, correct stone cost for city', () => {
  const g = match(),
    p = g.ps[0]
  put(g, 0, 0)
  p.h = [5, 5, 5, 2, 3]
  go(g, 'city', 0)
  assert.deepEqual(p.h, [5, 5, 5, 0, 0])
  assert.equal(g.houses[0].level, 2)
  assert(!act(g, ['bank', 0, 1]))
  assert(!act(g, ['city', 0]))
})
test('foreign roads may link temple, pay only the final owner, blessing disappears on ties', () => {
  const g = match(),
    n = nodes.find((n) => n.holy),
    m = nodes[n.ns.find((v) => !nodes[v].holy) ?? n.ns[0]]
  const v = m.ns.find((i) => i !== n.id)
  put(g, n.id, 1)
  put(g, v, 0)
  for (const [i, j, id] of [
    [v, m.id, 0],
    [m.id, n.id, 2],
  ])
    g.roads[nodes[i].es.find((e) => nodes[j].es.includes(e))] = id
  assert.deepEqual(wallAccess(g, 0), [1])
  g.ps[0].h = [1, 0, 0, 1, 1]
  assert(!act(g, ['wall', 1, 3]))
  go(g, 'wall', 1, 0)
  go(g, 'bless', 3)
  assert.deepEqual(g.ps[1].h, [1, 0, 0, 0, 0])
  assert.equal(sum(g.ps[2].h), 0)
  assert.equal(g.ps[0].rate[3], 2)
  g.ps[1].wall++
  score(g)
  assert.equal(g.leaders[2], -1)
  assert.equal(g.bonus, null)
})
test('port rates and multi-resource exchange require mutual consent and sufficient cards', () => {
  const g = match(),
    [p, o] = g.ps
  const port = ports.find((e) => e.kind === 0)
  put(g, port.a, 0)
  score(g)
  p.h = [4, 1, 0, 0, 0]
  o.h = [0, 0, 2, 0, 0]
  go(g, 'bank', 0, 1)
  assert.deepEqual(p.h, [2, 2, 0, 0, 0])
  assert(!act(g, ['offer', 1, [-1, 1, 0, 0, 0], [0, 0, 2, 0, 0]]))
  go(g, 'offer', 1, [2, 1, 0, 0, 0], [0, 0, 2, 0, 0])
  assert(!act(g, ['end']))
  go(g, 'accept')
  assert.deepEqual(p.h, [0, 1, 2, 0, 0])
  assert.deepEqual(o.h, [2, 1, 0, 0, 0])
})
test('fresh event unavailable, fresh victory cards playable alongside an event', () => {
  const g = match(),
    p = g.ps[0]
  p.h = [0, 4, 4, 0, 4]
  give(p, 7)
  g.deck = [0, 11, 12]
  go(g, 'buy')
  go(g, 'buy')
  go(g, 'buy')
  assert(!act(g, ['play', 3]))
  go(g, 'play', 0)
  go(g, 'pick', 0)
  go(g, 'pick', 0)
  go(g, 'play', 0)
  go(g, 'play', 0)
  assert.equal(p.score, 2)
  assert.equal(p.hand.length, 1)
})
test('used priest can be stolen, high priest and rebellion are recalculated', () => {
  const g = match(),
    [p, o] = g.ps
  give(p, 5)
  o.up = [0, 0, 0]
  score(g)
  assert.equal(o.score, 2)
  go(g, 'play', 0)
  go(g, 'spy', 1, 0)
  assert.equal(o.score, 0)
  assert.equal(p.hand[0].type, 0)
  g.used = false
  give(p, 3)
  const d = g.deck.length
  go(g, 'play', 0)
  go(g, 'revolt', 1)
  assert.equal(g.deck.length, d + 2)
  assert.deepEqual(o.up, [])
})
test('all fifteen card types can resolve, including multi-step effects', () => {
  for (let i = 0; i < cards.length; i++) {
    const g = match('roll'),
      [p, o] = g.ps
    put(g, tiles[0].vs[0], 0)
    give(p, i)
    p.h = [3, 3, 3, 3, 3]
    o.h[0] = 1
    o.up = [0]
    go(g, 'play', 0)
    for (let j = 0; g.queue.length && j < 32; j++) go(g, ...moves(g)[0])
    assert.equal(g.queue.length, 0, cards[i])
    if (i === 9) assert.equal(Object.keys(g.roads).length, 2)
    if (i === 10) assert.equal(p.h[2], 5)
    if (i === 6) assert.equal(sum(g.ps[2].h), 1)
  }
})
test('12 on own turn or 28 stones, then score, donations and sudden death', () => {
  const g = match()
  g.ps[1].up = Array(12).fill(11)
  score(g)
  assert(!g.over)
  go(g, 'end')
  assert.equal(g.winner, 1)
  const h = match()
  h.wall = Array(28).fill(-1)
  score(h)
  assert(!h.over)
  h.ps[1].wall = 1
  h.ps[2].up = [11, 11]
  score(h)
  assert.equal(h.winner, 1)
})
test('host validates seat and revision and conceals cards including deck', () => {
  const r = newRoom('甲', 3, { lesson: true })
  assert.equal(join(r, 'c'.repeat(32), '乙'), 1)
  begin(r)
  give(r.game.ps[0], 9)
  const snap = snapshot(r, 1)
  assert.equal(snap.game.deck, undefined)
  assert.deepEqual(snap.game.ps[0].hand, [null])
  assert.equal(snap.game.ps[0].h, null)
  assert.equal(snap.seats[1].token, undefined)
  const move = { version: r.version, action: bot(r.game) }
  assert(!applyAction(r, 1, move))
  assert(applyAction(r, 0, move))
  assert(!applyAction(r, 0, move))
})
test('seeded 2–4 player games finish with only legal actions, including private views', (t) => {
  let seed = 3460
  t.mock.method(Math, 'random', () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  })
  for (let n = 2; n <= 4; n++) {
    const r = newRoom('甲', n)
    begin(r)
    const g = r.game
    while (!g.over && g.seq < 2000) {
      const a = bot(g)
      assert.deepEqual(moves(snapshot(r, active(g).id).game), moves(g))
      go(g, ...a)
      assert(g.ps.every((p) => p.h.every((x) => x >= 0)))
    }
    assert(g.over)
    assert(g.wall.length === 28 || g.ps[g.winner].score >= 12)
  }
})
