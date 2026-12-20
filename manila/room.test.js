import test from 'node:test'
import assert from 'node:assert/strict'
import { newRoom, begin, join, snapshot, applyAction, playAI, replaceOffline } from './room.js'
test('联机既有客位恢复、资料保密、拒绝越权和重复消息', () => {
  const r = newRoom('海员', 3, { first: 1 })
  const code = '2'.repeat(32)
  assert.equal(join(r, code, '客人'), 1)
  begin(r)
  assert.equal(join(r, 'a'.repeat(32), '迟到'), -1)
  const s = snapshot(r, 1)
  assert.equal(s.game.players[0].shares, null)
  assert.equal(s.game.players[2].loans, null)
  assert.ok(s.game.players[1].shares)
  assert.ok(!('rng' in s.game))
  assert.ok(!JSON.stringify(s).includes(code))
  const packet = { revision: s.revision, action: 'bid:1' }
  assert.equal(applyAction(r, 0, packet), false)
  assert.ok(applyAction(r, 1, packet))
  assert.equal(applyAction(r, 1, packet), false)
  assert.ok(playAI(r))
  r.seats[1].online = false
  assert.equal(join(r, code, '回座'), 1)
  r.seats[1].online = false
  replaceOffline(r, 1)
  assert.ok(r.seats[1].ai)
  assert.equal(join(r, code, '回座'), -1)
})
