import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createGame, actions, apply, ai, hidden, forecast, contractLabel, wind, REPAIR } from './rules.js'
import { newRoom, snapshot, begin, applyAction, playAI } from './room.js'

const take = (g, ...ids) => {
  for (const id of ids) assert.ok(apply(g, id), g.phase + ' ' + id)
}
function depart(options = {}) {
  const g = createGame({ seed: 19, advanced: true, ...options })
  take(g, 'bid:1', ...Array(g.count - 1).fill('pass'), 'skip', 'load:3', 'start:5:4:0')
  return g
}
test('Classic games skip the guild round and keep the original random stream', () => {
  const g = depart({ advanced: false, variant: true })
  assert.equal(g.phase, 'place')
  assert.equal(forecast(g), '')
  assert.equal(contractLabel(g, 0), '')
  assert.equal(wind(g, 0), 0)
  assert.equal(apply(g, 'contract:0'), false)
  assert.deepEqual(createGame({ seed: 23 }), createGame({ seed: 23, advanced: false }))
})
test('Captain leads a single public signing round. Quotes decline and the server verifies them', () => {
  const g = depart({ first: 2, count: 5 })
  assert.equal(g.turn, 2)
  assert.equal(apply(g, 'contract:0', 1), false)
  assert.equal(apply(g, 'contract:9'), false)
  const c = g.players[2].cash
  take(
    g,
    { id: 'contract:0', reward: 100, fee: -99 },
    'contract:0',
    'contract:0',
    'contract:0',
    'contract:0',
  )
  assert.equal(g.players[2].cash, c - 2)
  assert.deepEqual(
    g.contracts.map((c) => c.reward),
    [4, 4, 7, 6, 5],
  )
  assert.equal(g.turn, 2)
  assert.equal(g.phase, 'place')
  assert.equal(g.placement, 0)
  assert.equal(g.players[2].workers, 3)
  assert.match(contractLabel(hidden(g, 0), 2), /豆蔻.*7/)
  assert.equal(apply(g, 'contract:1'), false)
})
test('Signing requires cash. Mortgaging a share leaves the same signing opportunity open', () => {
  const g = depart()
  const p = g.players[g.turn]
  p.cash = 1
  assert.equal(apply(g, 'contract:0'), false)
  const a = actions(g).find((a) => a.id.startsWith('mortgage:'))
  take(g, a, 'contract:1', 'skip', 'skip')
  assert.equal(p.cash, 11)
  assert.equal(p.loanCount, 1)
  assert.equal(g.contracts[2], null)
})
test('Natural dice and an announced drift on just the first leg', () => {
  const patterns = [
    [1, 1, 1],
    [-1, -1, -1],
    [1, 0, -1],
    [-1, 0, 1],
    [0, 0, 0],
    [0, 0, 0],
  ]
  for (const [weather, drift] of patterns.entries()) {
    const g = depart()
    g.weather = weather
    take(g, ...Array(9).fill('skip'))
    g.rng = 1
    assert.deepEqual(
      g.boats.map((_, i) => wind(g, i)),
      drift,
    )
    const start = g.boats.map((b) => b.pos)
    take(g, 'roll')
    assert.deepEqual(g.dice, [2, 3, 4])
    assert.deepEqual(
      g.boats.map((b) => b.pos),
      start.map((p, i) => p + drift[i] + g.dice[i]),
    )
    const after = g.boats.map((b) => b.pos)
    g.rng = 1
    take(g, 'skip', 'skip', 'skip', 'roll')
    assert.deepEqual(
      g.boats.map((_, i) => wind(g, i)),
      drift,
    )
    assert.deepEqual(
      g.boats.map((b) => b.pos),
      after.map((p, i) => p + g.dice[i]),
    )
  }
})
test('One payout per contract, no bonus after looting or removal. The bank funds shipyard bonuses', () => {
  for (const weather of [4, 5]) {
    const g = depart()
    g.weather = weather
    take(g, 'contract:0', 'contract:1', 'contract:2')
    g.phase = 'pay'
    Object.assign(g.boats[0], { dock: 0, crew: [0, 0] })
    Object.assign(g.boats[1], { dock: 1, looted: true })
    Object.assign(g.boats[2], { repair: 0, crew: [2] })
    g.insurer = 1
    g.dock[0] = 2
    g.repair[0] = 2
    take(g, 'pay')
    assert.equal(g.ledger[0], 24 + 7)
    assert.equal(g.ledger[1], -REPAIR[0].pay)
    assert.equal(g.ledger[2], 6 + 6 + 4)
    assert.deepEqual(
      g.lastContracts.map((c) => c.fulfilled),
      [true, false, false],
    )
    assert.deepEqual(g.contracts, [null, null, null])
    assert.notEqual(g.weather, weather)
    assert.equal(g.phase, 'auction')
  }
})
test('Joining a guild room exposes the forecast but no seed. Stale contracts cannot double-charge', () => {
  const room = newRoom('虎', 3, { advanced: true, seed: 4001 })
  assert.equal(snapshot(room, 0).advanced, true)
  begin(room)
  const g = room.game
  take(g, 'bid:1', 'pass', 'pass', 'skip', 'load:3', 'start:3:3:3')
  const s = snapshot(room, 0)
  assert.equal(s.options.seed, undefined)
  assert.ok(forecast(s.game))
  const packet = { revision: s.revision, action: 'contract:1' }
  assert.equal(applyAction(room, 0, packet), true)
  assert.equal(applyAction(room, 0, packet), false)
  assert.ok(playAI(room))
  assert.ok(playAI(room))
  assert.equal(snapshot(room, 2).game.phase, 'place')
})
test('Complete 3–5 seat voyages with both boarding variants and public-information contract AI', () => {
  let fulfilled = 0
  const forecasts = new Set()
  for (const count of [3, 4, 5])
    for (const variant of [true, false]) {
      const g = createGame({
        count,
        variant,
        first: count - 1,
        seed: 123 + count * 43 + Number(variant),
        advanced: true,
      })
      while (g.phase !== 'end' && g.seq < 1000) {
        forecasts.add(g.weather)
        const command = ai(g)
        if (g.phase === 'contract') assert.deepEqual(ai(hidden(g, g.turn)), command)
        take(g, command)
        if (g.event.type === 'pay') fulfilled += g.lastContracts.filter((c) => c?.fulfilled).length
        assert.ok(g.players.every((p) => Number.isInteger(p.cash) && p.cash >= 0))
      }
      assert.equal(g.phase, 'end')
      assert.ok(g.winners.length)
    }
  assert.ok(fulfilled > 0)
  assert.equal(forecasts.size, 6)
})
