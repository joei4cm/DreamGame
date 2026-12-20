import test from 'node:test'
import assert from 'node:assert/strict'
import { create, drill, act } from './rules.js'
import { contents, pickup, pocket } from './collection.js'

test('a visit alone does not award a card, a chained refill still awards Beijing once', () => {
  const g = drill()
  const before = structuredClone(g)
  assert.equal(pickup(before, g), undefined)
  assert.equal(act(g, { type: 'end' }), true)
  assert.equal(g.alerts.length, 4)
  g.log = []
  assert.deepEqual(pickup(before, g), { owner: 0, city: 34 })
  assert.equal(pickup(g, g), undefined)
  assert.match(contents(g.players[0]), /查看收藏 · 北京/)
  assert.doesNotMatch(contents(g.players[0]), /查看收藏 · 西安/)
})

test('the card belongs to the departing player even after a handoff, and a seventh card is kept', () => {
  const g = create(2)
  const [a, b] = g.players
  a.at = g.board[0]
  a.cards = g.deck.splice(0, 6)
  g.step = 'move'
  const before = structuredClone(g)
  assert.equal(act(g, { type: 'end' }), true)
  assert.equal(g.turn, 1)
  assert.deepEqual(pickup(before, g), { owner: 0, city: a.at })
  assert.equal(contents(a).match(/data-do="kept-0-/g).length, 7)
  assert.equal(contents(b).match(/class="empty-slot"/g).length, 6)
  assert.doesNotMatch(contents(b), /data-do="kept-/)
  assert.match(pocket(a), /已收藏 7 张/)
})
