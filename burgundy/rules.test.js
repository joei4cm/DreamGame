import test from 'node:test'
import assert from 'node:assert/strict'
import { cells, create, active, moves, act, bot, results, finish, total } from './rules.js'
function start(n = 2) {
  const g = create(n)
  act(
    g,
    moves(g).find((m) => m.i === 18),
  )
  return g
}
test('图板、开局和牌库数量', () => {
  for (const n of [2, 3, 4]) {
    const g = create(n)
    assert.equal(cells.length, 37)
    assert.equal(cells[18].near.length, 6)
    assert.deepEqual(
      moves(g).map((x) => x.i),
      [1, 2, 6, 18],
    )
    assert.equal(g.deck.length + 8 * n + n, 164)
    assert.equal(g.supply[6].length, n * 2)
    assert.equal(total(g.ports.map(total)), 1)
  }
})
test('工人可环绕改点、满仓弃牌、黑市购买不耗骰', () => {
  const g = start(),
    p = active(g)
  p.dice = [1, 3]
  p.hand = [{ k: 0 }, { k: 1 }, { k: 2 }]
  const m = moves(g).find((x) => x.h === 5 && x.j === 0)
  assert.equal(m.cost, 1)
  act(g, m, 1)
  assert.equal(p.hand[2], m.t)
  assert.equal(p.workers, 0)
  assert.equal(p.hand[1].k, 2)
  p.coins = 4
  act(
    g,
    moves(g).find((x) => x.op === 'buy'),
  )
  assert.equal(p.coins, 2)
  assert.deepEqual(p.dice, [0, 3])
  assert.ok(!moves(g).some((m) => m.op === 'buy'))
})
test('船舶优先级在下一轮生效，选择新货种，港口跨阶段保留', () => {
  const g = start(),
    p = active(g)
  g.round = 4
  p.dice = [5, 0]
  p.hand = [{ k: 2 }]
  p.cargo = [0, 0, 0, 1, 0, 0, 2]
  g.ports[0] = [0, 1, 0, 2, 2, 0, 0]
  act(
    g,
    moves(g).find((m) => m.op === 'place' && m.i === 19),
  )
  const load = moves(g).filter((m) => m.h === 0)
  assert.equal(load.length, 2)
  act(
    g,
    load.find((m) => m.take.includes(4)),
  )
  assert.equal(p.cargo[3], 3)
  assert.equal(p.cargo[4], 2)
  assert.equal(g.ports[0][1], 1)
  finish(g)
  const q = active(g)
  q.board[17] = { k: 2 }
  q.stamp = ++g.stamp
  q.board[24] = { k: 1 }
  q.dice = [0, 0]
  assert.equal(g.order[0], 0)
  finish(g)
  assert.equal(g.order[0], 1)
  assert.equal(q.coins, 2)
  assert.ok(g.ports[0][1] >= 1)
  assert.equal(g.round, 5)
})
test('城镇排重、区域计分、颜色奖励和修道院', () => {
  const g = start(),
    p = active(g)
  p.hand = [{ k: 4, v: 1 }]
  p.dice = [3, 0]
  p.board[23] = { k: 4, v: 1 }
  p.board[22] = { k: 4, v: 0 }
  p.dice = [6, 0]
  assert.ok(!moves(g).some((m) => m.op === 'place' && m.i === 28))
  p.board[0] = { k: 5, v: 1 }
  act(
    g,
    moves(g).find((m) => m.op === 'place' && m.i === 28),
  )
  assert.equal(p.score, 20)
  p.board[5] = { k: 5, v: 15 }
  p.hand = [{ k: 4, v: 1 }]
  p.dice = [3, 0]
  act(
    g,
    moves(g).find((m) => m.op === 'place' && m.i === 11),
  )
  assert.equal(p.score, 35)
  p.board[2] = { k: 5, v: 17 }
  assert.equal(results(g)[0].parts[4], 12)
})
test('2–4 人模拟完整 25 轮并多次序列化恢复', () => {
  for (let n = 2; n <= 4; n++) {
    let g = start(n),
      steps = 0
    while (!g.over && steps++ < 800) {
      if (steps % 23 === 0) g = JSON.parse(JSON.stringify(g))
      bot(g)
      for (const p of g.players) {
        assert.ok(p.coins >= 0 && p.workers >= 0 && p.hand.length <= 3)
        assert.ok(p.cargo.filter(Boolean).length <= 3)
      }
    }
    assert.equal(g.round, 25)
    assert.ok(results(g).every((x) => Number.isFinite(x.sum)))
  }
})
test('城堡免费行动，售货、同分判定和终局修道院', () => {
  const g = start(),
    p = active(g),
    q = g.players[1]
  p.board[11] = { k: 4, v: 6 }
  p.hand = [{ k: 0 }]
  p.dice = [6, 2]
  p.cargo = [0, 0, 0, 0, 2, 0, 0]
  act(
    g,
    moves(g).find((m) => m.op === 'place' && m.i === 6 && m.j === 0),
  )
  assert.equal(g.bonus, 'wild')
  act(
    g,
    moves(g).find((m) => m.op === 'sell'),
  )
  assert.equal(p.dice[1], 2)
  assert.equal(p.coins, 2)
  assert.equal(p.score, 4)
  p.board[12] = { k: 5, v: 15 }
  p.board[7] = { k: 5, v: 25 }
  assert.equal(results(g)[0].parts[4], 4)
  q.score = results(g)[0].sum - total(q.cargo) - q.coins - Math.floor(q.workers / 2)
  assert.equal(results(g)[0].p.id, 1)
  q.board = p.board.slice()
  q.sold = p.sold.slice()
  q.score -= 4
  assert.equal(results(g)[0].p.id, 1)
})
