import test from 'node:test'
import assert from 'node:assert/strict'
import { create, tick, command, flag } from './battle.js'
const advance = (g, n) => {
  for (let i = 0; i < n * 25 && g.winner === null; i++) tick(g, 0.04)
}
test('双方选边、三场战役能完成，终局锁定结果', () => {
  for (let side = 0; side < 2; side++)
    for (let c = 0; c < 3; c++) {
      const g = create(side, () => 0.4, c)
      const u = g.units.find((u) => u.s === side),
        v = g.units.find((u) => u.s !== side)
      const old = v.order
      command(g, [u.id, v.id], { type: 'hold' })
      assert.equal(u.order.type, 'hold')
      assert.equal(v.order, old)
      command(g, [u.id], null)
      advance(g, 145)
      assert.ok(g.winner !== null)
      const time = g.time
      tick(g, 0.05)
      assert.equal(g.time, time)
    }
})
test('雨涨、夜袭与勇士对阵分别触发', () => {
  const g = create(0, () => 0)
  advance(g, 21)
  assert.equal(g.flood, 1)
  const night = create(0, () => 0, 1)
  advance(night, 8)
  assert(night.signal)
  assert.equal(night.flood, 0)
  assert(night.units.some((u) => u.stun > 0))
  const duel = create(0, () => 0, 2)
  const x = duel.units[1].x
  advance(duel, 1)
  assert.equal(duel.units[1].x, x)
  advance(duel, 20)
  assert(!duel.duel)
})
test('占领必须守旗，守军出现会打断进度', () => {
  const g = create(0)
  for (const u of g.units) {
    u.stun = 30
    u.x = 0
  }
  Object.assign(g.units[0], flag(1))
  advance(g, 5)
  assert.equal(g.winner, null)
  Object.assign(g.units[5], flag(1))
  advance(g, 6)
  assert.equal(g.capture[0], 0)
  g.units[5].x = 0
  advance(g, 9)
  assert.equal(g.winner, 0)
})
