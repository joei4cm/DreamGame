import test from 'node:test'
import assert from 'node:assert/strict'
import { act, active } from './rules.js'
import { practiceGame, practiceOptions, practiceNextRound, steps } from './tutorial.js'

test('教学关卡使用真实动作完成取货、交易和城镇计分', () => {
  const g = practiceGame(),
    p = g.players[0]
  for (const [i, step] of steps.entries()) {
    assert.equal(active(g), p)
    const options = practiceOptions(g, i)
    if (step.target === 'end') {
      assert.deepEqual(p.dice, [0, 0])
      assert.ok(!g.bonus)
      practiceNextRound(g)
      continue
    }
    assert.equal(options.length, 1, step.name)
    const [m] = options
    if (step.target === 'slot0') {
      assert.equal(m.t, p.hand[0])
      continue
    }
    if (m.op === 'sell') {
      assert.equal(p.cargo[4], 3)
      assert.equal(m.cost, 1)
    }
    act(g, m)
    if (m.op === 'sell') assert.deepEqual([p.coins, p.score, p.workers], [2, 6, 0])
    if (m.op === 'buy') assert.deepEqual([p.coins, p.workers, p.bought], [0, 2, true])
  }
  assert.equal(g.round, 2)
  assert.equal(p.score, 21)
  assert.deepEqual(p.board[11], { k: 4, v: 1 })
  assert.deepEqual(practiceOptions(g, steps.length), [])
})
