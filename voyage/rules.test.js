import test from 'node:test'
import assert from 'node:assert/strict'
import {
  act,
  active,
  bot,
  choices,
  create,
  drill,
  eventDeck,
  phase,
  roads,
  routes,
  total,
} from './rules.js'
import { graph, ids, place } from './cities.js'
import { newRoom, begin, join, applyAction, playAI, replaceOffline, snapshot } from './room.js'

function random(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
const doAction = (g, type, value) =>
  assert.ok(act(g, { type, value, to: value }), JSON.stringify([phase(g), type, value]))
const fixture = (n = 2) => {
  const g = create(n, { market: true, events: true }, random(2))
  g.board = [33, 14, 78, 52]
  g.players[0].at = 34
  g.players[0].home = 34
  g.step = 'move'
  return g
}
function event(card, loc, setup = () => {}) {
  const g = fixture()
  g.players[0].at = 33
  g.players[1].at = 15
  g.deck = [55, 56, 57, 58, 59, ...(loc ? [loc] : []), card]
  setup(g)
  doAction(g, 'end')
  return g
}
test('81 distinct cards, 3 connected transit stops, 100 tickets, 18 events and 4 public destinations', () => {
  for (let n = 1; n <= 6; n++) {
    const g = create(n, { events: true, first: n - 1 }, random(n))
    assert.equal(active(g).id, n - 1)
    assert.equal(g.board.length, 4)
    assert.equal(g.deck.length, 99 - 4 - n)
    assert.deepEqual(g.deck.filter((x) => typeof x === 'string').sort(), [...eventDeck].sort())
    assert.deepEqual(
      [...g.board, ...g.deck.filter(Number.isInteger), ...g.players.map((p) => p.home)].sort(
        (a, b) => a - b,
      ),
      ids.slice(0, 81),
    )
    assert.equal(total(g.bank), 100)
    assert.equal(routes(g).filter(Boolean).length, 84)
    for (const p of g.players) {
      assert.equal(p.home, p.at)
      assert.equal(p.cards.length + total(p.hand), 0)
    }
  }
  for (const i of ids) {
    assert.equal(graph[i].length, new Set(graph[i].map((e) => e.to)).size)
    for (const e of graph[i]) assert.ok(graph[e.to].some((r) => r.to === i && r.color === e.color))
  }
  assert.deepEqual([14, 34, 42, 43, 50, 52, 78].map(place), [
    '摩尔曼斯克',
    '北京',
    '东京',
    '北海道',
    '悉尼',
    '奥克兰',
    '内罗毕',
  ])
})
test('roll once, walk multiple edges, ignore pass-through, refill on stop, conserve unused tickets', () => {
  const g = fixture(),
    p = active(g)
  g.step = 'roll'
  g.board[2] = 37
  assert.ok(!act(g, { type: 'move', to: 33 }))
  assert.ok(act(g, { type: 'roll' }, () => 0.9))
  assert.ok(!act(g, { type: 'roll' }))
  doAction(g, 'choose', 4)
  doAction(g, 'choose', 0)
  assert.ok(!act(g, { type: 'move', to: 37 }))
  doAction(g, 'move', 33)
  assert.deepEqual(p.cards, [])
  doAction(g, 'move', 37)
  doAction(g, 'end')
  assert.deepEqual(p.cards, [37])
  assert.ok(g.board.includes(33))
  assert.equal(g.board.length, 4)
  assert.equal(total(g.bank), 100)
  assert.equal(g.turn, 1)
  assert.ok(act(g, { type: 'roll' }, () => 0.33))
  doAction(g, 'end')
  assert.equal(g.round, 2)
  assert.equal(g.players[1].hand[1], 2)
})
test('must collect six in addition to start, then win on arriving home', () => {
  const g = fixture(1),
    p = active(g)
  p.cards = [1, 2, 3, 4, 5]
  p.hand[4] = 4
  doAction(g, 'move', 33)
  doAction(g, 'move', 34)
  assert.equal(g.over, false)
  doAction(g, 'move', 33)
  doAction(g, 'end')
  assert.equal(p.cards.length, 6)
  assert.equal(g.over, false)
  act(g, { type: 'roll' }, () => 0)
  doAction(g, 'move', 34)
  assert.equal(g.winner, 0)
  assert.equal(g.over, true)
  assert.ok(!act(g, { type: 'end' }))
})
test('market conserves stock, refuses gifts, can decline, and closes after first step', () => {
  const g = fixture(),
    p = active(g)
  p.hand[0] = 4
  g.players[1].hand[1] = 1
  const a = { type: 'offer', to: 1, give: [1, 0, 0, 0, 0], want: [0, 1, 0, 0, 0] }
  assert.ok(!act(g, { ...a, want: [0, 0, 0, 0, 0] }))
  assert.ok(!act(g, { ...a, give: [-2, 0, 0, 0, 0] }))
  assert.ok(act(g, a))
  assert.equal(active(g).id, 1)
  doAction(g, 'decline')
  assert.equal(p.hand[0], 4)
  assert.ok(act(g, { type: 'exchange', from: 0, color: 4 }))
  assert.equal(g.bank[4], 19)
  assert.ok(act(g, a))
  doAction(g, 'accept')
  assert.deepEqual(p.hand, [0, 1, 0, 0, 1])
  assert.equal(g.players[1].hand[0], 1)
  doAction(g, 'move', 33)
  assert.ok(!act(g, { ...a, give: a.want, want: a.give }))
})
test('traffic, fire and storm restrict each edge', () => {
  const g = fixture()
  const p = active(g)
  p.hand[4] = 1
  g.traffic = true
  g.players[1].at = 33
  const move = { type: 'move', to: 33 }
  assert.ok(!act(g, move))
  g.traffic = false
  g.fire = [33]
  assert.ok(!act(g, move))
  g.fire = []
  g.storm = [33]
  assert.ok(!act(g, move))
  p.hand[4]++
  assert.ok(act(g, move))
  assert.equal(p.hand[4], 0)
})
test('extra event drawn for a location is discarded without resolving, conflict clears matching cards only', () => {
  const g = event('fire', 35, (g) => g.deck.splice(-1, 0, 'storm'))
  assert.deepEqual(g.fire, [35])
  assert.deepEqual(g.storm, [])
  assert.deepEqual(g.discard, ['fire', 'storm', 35])
  assert.equal(g.board.length, 4)
  const c = event('conflict', 42, (g) => (g.board = [33, 43, 52, 36]))
  assert.deepEqual(c.board, [52, 59, 58, 57])
  assert.deepEqual(c.discard, ['conflict', 42, 43, 36])
  assert.deepEqual(event('storm', 50).storm, [50])
})
test('pandemic spreads first, rounds loss up, and clears on one or two wilds', () => {
  const g = event('plague', 34, (g) => (g.players[0].hand[2] = 3))
  assert.ok(choices(g).includes(33))
  assert.ok(!choices(g).includes(15))
  doAction(g, 'choose', 33)
  assert.equal(g.task.count, 2)
  doAction(g, 'choose', 2)
  doAction(g, 'choose', 2)
  const other = structuredClone(g)
  act(g, { type: 'roll' }, () => 0.92)
  assert.deepEqual(g.plague, [])
  assert.equal(g.wild, 2)
  const rolls = [0.01, 0.94]
  act(other, { type: 'roll' }, () => rolls.pop())
  assert.equal(phase(other), 'clear')
  doAction(other, 'choose', 34)
  assert.equal(phase(other), 'wild')
  assert.deepEqual(other.plague, [33])
})
test('nuclear zone includes neighbors, charges one extra ticket even if passing through', () => {
  const g = event('nuclear', 34)
  assert.equal(g.nuclear.length, graph[34].length + 1)
  assert.ok(g.nuclear.includes(33))
  g.turn = 0
  g.step = 'move'
  const p = active(g)
  p.at = 32
  p.hand = [1, 0, 0, 1, 1]
  doAction(g, 'move', 33)
  doAction(g, 'move', 37)
  doAction(g, 'end')
  assert.equal(phase(g), 'lose')
  doAction(g, 'choose', 4)
  assert.equal(total(p.hand), 0)
})
test('continent effects use current positions, protests allow ties to be broken by current player', () => {
  const setup = (g) => g.players.forEach((p) => (p.hand[3] = 1))
  const g = event('protest', null, setup)
  assert.deepEqual(choices(g), [0, 1])
  doAction(g, 'choose', 0)
  assert.equal(active(g).id, 1)
  doAction(g, 'choose', 3)
  assert.equal(g.players[0].hand[3], 1)
  const a = event('invasion', 35, setup)
  assert.equal(active(a).id, 0)
  doAction(a, 'choose', 3)
  assert.equal(a.players[1].hand[3], 1)
  const b = event('prosperity', 35)
  assert.equal(b.players[0].hand[0], 1)
  assert.equal(total(b.players[1].hand), 0)
})
test('polar jump and group movement are ordered, free and resumable', () => {
  const g = event('ice', null, (g) => (g.players[1].at = 82))
  assert.equal(active(g).id, 1)
  doAction(g, 'choose', 78)
  assert.equal(g.players[1].at, 78)
  assert.equal(g.board.length, 4)
  const a = event('go4')
  assert.deepEqual(choices(a), [34])
  doAction(a, 'choose', 34)
  assert.equal(active(a).id, 1)
  doAction(a, 'choose', 16)
  assert.equal(a.players[1].at, 16)
  assert.equal(total(a.bank), 100)
})
test('authoritative online room hides deck, rejects stale/out-of-turn and invalid actions, resumes and delegates', () => {
  const r = newRoom('房主', 3, { market: true })
  const key = '1'.repeat(32)
  assert.equal(join(r, key, '甲'), 1)
  begin(r)
  const g = r.game,
    s = snapshot(r, 1)
  assert.equal(s.game.deck, undefined)
  assert.equal(s.seats[1].token, undefined)
  assert.equal(s.game.market, true)
  const roll = { version: r.version, type: 'roll' }
  assert.ok(!applyAction(r, 1, roll))
  assert.ok(applyAction(r, 0, roll))
  assert.ok(!applyAction(r, 0, roll))
  while (phase(g) === 'wild')
    assert.ok(applyAction(r, 0, { type: 'choose', value: 0, version: r.version }))
  assert.ok(!applyAction(r, 0, { type: 'move', to: 'NaN', version: r.version }))
  assert.ok(applyAction(r, 0, { type: 'end', version: r.version }))
  r.seats[1].online = false
  assert.equal(join(r, key, '甲'), 1)
  r.seats[1].online = false
  replaceOffline(r, 1)
  assert.equal(join(r, key, '甲'), -1)
  assert.ok(playAI(r))
})
test('solo through six seats can finish with all modules, conserving all five ticket colors', () => {
  for (let n = 1; n <= 6; n++) {
    const rng = random(188 + n),
      g = create(n, { market: true, traffic: true, events: true }, rng)
    for (let j = 0; j < 1800 && !g.over; j++) {
      assert.ok(act(g, bot(g), rng))
      g.bank.forEach((stock, i) => assert.equal(stock + total(g.players.map((p) => p.hand[i])), 20))
    }
    assert.ok(g.over, 'players ' + n)
    const w = g.players[g.winner]
    assert.ok(w.cards.length >= 6)
    assert.equal(w.at, w.home)
  }
})
test('successive draws pause for decisions before refilling and preserve every event notice', () => {
  const g = event('protest', null, (g) => {
    g.players.forEach((p) => (p.hand[0] = 1))
    g.deck = [50, 35, 'fire', 43, 'storm', 'protest']
  })
  const resumed = JSON.parse(JSON.stringify(g))
  doAction(resumed, 'choose', 1)
  assert.equal(phase(resumed), 'lose')
  doAction(resumed, 'choose', 0)
  assert.deepEqual(
    resumed.alerts.map((e) => e.kind),
    ['protest', 'storm', 'fire'],
  )
  assert.deepEqual(resumed.storm, [43])
  assert.deepEqual(resumed.fire, [35])
  assert.equal(resumed.board.length, 4)
  assert.equal(active(resumed).id, 1)
})

test('event movements charge each exposed traveller once even across chained draws and reload', () => {
  const g = event('go4', null, (g) => {
    g.nuclear = [34, 16, 33, 15]
    g.players.forEach((p) => (p.hand[1] = 2))
    g.deck = [55, 'go4', 'go4']
  })
  doAction(g, 'choose', 34)
  doAction(g, 'choose', 16)
  doAction(g, 'choose', 33)
  doAction(g, 'choose', 15)
  const copy = JSON.parse(JSON.stringify(g))
  for (const id of [0, 1]) {
    assert.equal(active(copy).id, id)
    assert.equal(copy.task.reason, '核污染')
    doAction(copy, 'choose', 1)
  }
  assert.equal(phase(copy), 'roll')
  assert.deepEqual(
    copy.players.map((p) => p.hand[1]),
    [1, 1],
  )
  assert.deepEqual(
    copy.alerts.map((a) => a.people),
    [
      [0, 1],
      [0, 1],
    ],
  )
})
test('dispatches retain exact public outcomes, while persistent markers survive ordinary turns', () => {
  const g = event('conflict', 42, (g) => {
    g.board = [33, 43, 52, 36]
    g.fire = [17]
  })
  assert.deepEqual(g.alerts[0].removed, [43, 36])
  g.step = 'move'
  doAction(g, 'end')
  assert.equal(g.alerts.length, 0)
  assert.equal(g.reports[0].loc, 42)
  assert.deepEqual(g.fire, [17])
  const p = event('prosperity', 35, (g) => (g.bank[0] = 0))
  assert.deepEqual(p.alerts[0].people, [])
  const t = event('protest', null, (g) => (g.players[0].hand[1] = 1))
  doAction(t, 'choose', 1)
  assert.equal(t.alerts[0].region, 1)
  assert.deepEqual(t.alerts[0].people, [0])
})

test('practice preserves the deck and uses the normal four-event refill and loss pipeline', () => {
  const g = drill()
  assert.equal(active(g).at, 34)
  const cards = [...g.deck, ...g.board, 33]
  assert.deepEqual(
    cards.filter(Number.isInteger).sort((a, b) => a - b),
    ids.slice(0, 81),
  )
  assert.deepEqual(cards.filter((c) => typeof c === 'string').sort(), [...eventDeck].sort())
  doAction(g, 'end')
  assert.deepEqual(
    g.alerts.map((a) => a.kind),
    ['fire', 'storm', 'plague', 'nuclear'],
  )
  assert.equal(g.task.reason, '核污染')
  doAction(g, 'choose', 0)
  assert.equal(phase(g), 'spread')
  doAction(g, 'choose', 34)
  assert.equal(g.task.reason, '疫情')
  assert.equal(g.task.count, 2)
  doAction(g, 'choose', 2)
  doAction(g, 'choose', 2)
  assert.equal(phase(g), 'roll')
  assert.equal(total(g.bank) + total(active(g).hand), 100)
})
