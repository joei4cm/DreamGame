import test from 'node:test'
import assert from 'node:assert/strict'
import { meld, createGame, ai, apply, hidden, inspect, points } from './rules.js'
import { newRoom, begin, join, applyAction, snapshot, replaceOffline } from './room.js'
function gen(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2 ** 32
}
test('同点不可重复颜色，顺子不跨 13，百搭取最大合法点', () => {
  assert.equal(meld([0, 52, 13]), null)
  assert.equal(meld([11, 12, 0]), null)
  assert.deepEqual(meld([8, 6, 104]).group, [6, 104, 8])
  assert.equal(meld([11, 12, 104]).value, 36)
  assert.equal(meld([12, 25, 38, 51]).value, 52)
  assert.equal(meld([104, 105, 12]).value, 39)
  assert.equal(points([104, 105, 0]), 61)
})
test('破冰、拆组重排、重复用牌或收回他人牌均由主机判定', () => {
  const g = createGame()
  Object.assign(g, {
    hands: [
      [0, 1, 2, 9, 10, 11, 12],
      [3, 4, 5, 6],
    ],
    table: [[22, 23, 24]],
  })
  assert.ok(inspect(g, [...g.table, [0, 1, 2]]).error)
  assert.ok(
    inspect(g, [
      [22, 23, 24, 25],
      [9, 10, 11],
    ]).error,
  )
  assert.ok(inspect(g, [[9, 10, 11]]).error)
  assert.ok(inspect(g, [...g.table, [9, 10, 11], [9, 10, 11]]).error)
  assert.ok(apply(g, { kind: 'play', table: [...g.table, [9, 10, 11]] }, 0))
  g.turn = 0
  assert.ok(apply(g, { kind: 'play', table: [[9, 10, 11, 12], g.table[0]] }, 0))
  assert.equal(g.hands[0].length, 3)
  assert.ok(inspect(g, [...g.table]).error)
})
test('无牌可摸，连续过牌后按最少点结算，轮换先手', () => {
  const g = createGame({ rounds: 3, count: 3 })
  Object.assign(g, { hands: [[0], [1], [104]], pool: [] })
  for (let i = 0; i < 3; i++) assert.ok(apply(g, { kind: 'draw' }, i))
  assert.equal(g.phase, 'between')
  assert.deepEqual(g.totals, [30, -1, -29])
  assert.equal(apply(g, { kind: 'next' }, 1), false)
  assert.ok(apply(g, { kind: 'next' }, 0))
  assert.equal(g.turn, 1)
  assert.equal(g.round, 2)
})
test('邀请、断线重连、补位、防重放且不向对手发送私牌', () => {
  const room = newRoom('房主', 3)
  const token = 'a'.repeat(32)
  assert.equal(join(room, token, '客人'), 1)
  begin(room)
  const view = snapshot(room, 1)
  assert.equal(view.game.hands[0], 14)
  assert.equal(view.game.hands[1].length, 14)
  assert.equal(typeof view.game.pool, 'number')
  const packet = { revision: view.revision, action: { kind: 'draw' } }
  assert.equal(applyAction(room, 1, packet), false)
  assert.equal(applyAction(room, 0, packet), true)
  assert.equal(applyAction(room, 1, packet), false)
  room.seats[1].online = false
  assert.equal(join(room, token, '客人'), 1)
  room.seats[1].online = false
  replaceOffline(room, 1)
  assert.ok(room.seats[1].ai)
  assert.equal(join(room, token, '客人'), -1)
})
test('两到四人多局无人死锁、106 张守恒、积分零和', () => {
  for (let count = 2; count <= 4; count++) {
    const rng = gen(count)
    const rounds = [1, 3, 5][count - 2]
    const g = createGame({ rounds, count, rng })
    for (let step = 0; step < 1200 && g.phase !== 'end'; step++) {
      const next = g.phase === 'between'
      assert.ok(apply(g, next ? { kind: 'next' } : ai(hidden(g, g.turn)), next ? 0 : g.turn, rng))
      const tiles = g.hands.flat().concat(g.table.flat(), g.pool)
      assert.equal(tiles.length, 106)
      assert.equal(new Set(tiles).size, 106)
      assert.equal(
        g.totals.reduce((s, t) => s + t),
        0,
      )
      assert.ok(g.table.every(meld))
    }
    assert.equal(g.phase, 'end')
    assert.equal(g.history.length, rounds)
  }
})
test('僵局并列时，余分从本局先手沿座次分给赢家', () => {
  const g = createGame({ count: 4, rounds: 3 })
  Object.assign(g, { round: 2, turn: 1, hands: [[1], [13], [2], [39]], pool: [] })
  for (const i of [1, 2, 3, 0]) assert.ok(apply(g, { kind: 'draw' }, i))
  assert.deepEqual(g.history[0].diff, [-1, 2, -2, 1])
  assert.equal(ai(g), null)
})
test('拒绝无效牌号、重复的同张百搭与非行动方视图', () => {
  for (const group of [[1, 104, 104], [1, 2, 106], [1, 2, 1.5], null]) assert.equal(meld(group), null)
  const g = hidden(createGame(), 1)
  assert.ok(inspect(g, []).error)
  assert.equal(ai(g), null)
})
test('提示可从两组各挪一张组成同点，或换下太阳补入另一组', () => {
  for (const [table, id] of [
    [
      [
        [0, 1, 2, 3],
        [13, 14, 15, 16],
      ],
      26,
    ],
    [
      [
        [0, 104, 26, 39],
        [4, 5, 6],
      ],
      13,
    ],
  ]) {
    const g = createGame()
    g.opened[0] = true
    g.hands[0] = [id]
    g.table = table
    const before = structuredClone(g)
    const action = ai(hidden(g, 0))
    assert.equal(action.kind, 'play')
    assert.deepEqual(g, before)
    assert.ok(apply(g, action, 0))
    assert.equal(g.hands[0].length, 0)
    assert.equal(g.phase, 'end')
  }
})
