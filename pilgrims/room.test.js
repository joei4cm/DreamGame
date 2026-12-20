import test from 'node:test'
import assert from 'node:assert/strict'
import { newRoom, join, begin, replaceOffline, snapshot, applyAction, playAI } from './room.js'
import { chooseAI, scores } from './rules.js'
const first = '1'.repeat(32),
  second = '2'.repeat(32)
test('房间隐藏牌库、凭证、其他人的手牌和未选定的旅程', () => {
  const room = newRoom('夜行', 3, { advanced: true })
  assert.equal(join(room, first, '银杏'), 1)
  assert.equal(join(room, second, '海棠'), 2)
  assert.ok(begin(room))
  const v = snapshot(room, 1)
  for (const key of [
    'rng',
    'discard',
    'soloDeck',
    'items',
    'questsDeck',
    'jobs',
    'decks',
    'companions',
    'journeys',
  ])
    assert.equal(key in v.game, false)
  assert.ok(!JSON.stringify(v).includes(first))
  assert.deepEqual(
    v.game.players.map((p) => p.hand.filter(Boolean).length),
    [0, 1, 0],
  )
  assert.equal(v.choices.length, 0)
  for (let i = 0; i < 3; i++)
    assert.ok(applyAction(room, room.game.turn, { revision: room.revision, action: 0 }))
  assert.equal(snapshot(room, 0).choices.length, 2)
  assert.equal(snapshot(room, 1).choices.length, 0)
  assert.ok(!JSON.stringify(snapshot(room, 1)).includes(room.game.jobs[0].options[0].name))
})
test('四人同行，拒绝越权与重发，断线回座、托管、结算和同桌再来', () => {
  let r = newRoom('红巾', 4, { advanced: true, side: 'B' })
  join(r, first, '青衫')
  join(r, second, '白云')
  begin(r)
  assert.equal(join(r, '4'.repeat(32), '后来者'), -1)
  assert.equal(playAI(r), true)
  const packet = { revision: r.revision, action: 1 }
  assert.equal(applyAction(r, 1, packet), false)
  assert.equal(applyAction(r, 2, { ...packet, action: -1 }), false)
  assert.equal(applyAction(r, 2, packet), true)
  assert.equal(applyAction(r, 2, packet), false)
  r.seats[1].online = false
  assert.equal(join(r, first, '他人'), 1)
  assert.equal(r.seats[1].name, '青衫')
  r.seats[2].online = false
  assert.ok(replaceOffline(r, 2))
  assert.equal(join(r, second, '白云'), -1)
  let moves = 0
  while (!r.game.over) {
    const i = r.game.turn
    if (i > 1) assert.ok(playAI(r))
    else {
      const view = snapshot(r, i),
        action = chooseAI(r.game)
      assert.ok(view.choices[action])
      assert.ok(applyAction(r, i, { revision: view.revision, action }))
    }
    if (++moves % 15 === 0) r = JSON.parse(JSON.stringify(r))
    assert.ok(moves < 600)
  }
  assert.deepEqual(snapshot(r, 1).game.totals, scores(r.game))
  assert.deepEqual(snapshot(r, 1).game.winners, snapshot(r, 0).game.winners)
  assert.ok(begin(r))
  assert.equal(r.game.round, 1)
})
