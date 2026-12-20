import test from 'node:test'
import assert from 'node:assert/strict'
import { create, choices, act, bot, adScore, results, starCount, price } from './rules.js'
import { newRoom, join, begin, snapshot, applyAction } from './room.js'
function play(g, ...a) {
  assert.ok(act(g, a), JSON.stringify([g.phase, a]))
}
test('开局客群、抽袋、起始资金与名气价格', () => {
  for (const n of [2, 3, 4]) {
    const g = create(n)
    assert.equal(g.street.filter((s) => s.critic).length, n - 1)
    assert.equal(g.bag.length, 9 * n - 12)
    assert.equal(g.ps[0].money, 5)
    assert.deepEqual(g.ps[0].notes, [1, 0, 0, 0])
    assert.deepEqual(
      g.market.map((a) => price(a[0])),
      [2, 3, 2],
    )
    assert.equal(price({ type: 1, fame: 5 }), 17)
    assert.equal(price({ type: 1, fame: 5 }, true), 15)
  }
})
test('派遣可撤回，雇用后不能撤回，挤出奖励交给原玩家', () => {
  const g = create()
  play(g, 'place', 0)
  play(g, 'undo')
  assert.equal(g.board[0][0], null)
  play(g, 'place', 0)
  play(g, 'hire', 0, 0)
  assert.equal(act(g, ['undo']), false)
  play(g, 'hire', 1, 0)
  assert.equal(g.ps[0].money, 0)
  play(g, 'place', 0)
  assert.equal(g.actor, 0)
  play(g, 'resolve', 1)
  play(g, 'cash', 1)
  assert.equal(g.ps[0].money, 1)
  assert.equal(g.actor, 1)
  assert.equal(act(g, ['undo']), false)
  play(g, 'hire', 0, 0)
  play(g, 'end')
  assert(!choices(g).some((o) => o.action[1] === 0))
})
test('关店只收桌上餐费，吧台掌声可用，升 6 级需三人并得星，评论家开桌', () => {
  const g = create(),
    p = g.ps[0]
  p.band[0] = { type: 0, name: 'Pedro', fame: 5 }
  p.track = 3
  p.critic = true
  p.criticAt = 0
  p.tables = [{ people: [0, 2, 1], table: 1 }]
  p.bar = [2]
  play(g, 'place', 7)
  play(g, 'close')
  assert.equal(p.money, 11)
  assert.equal(act(g, ['clap', 0, 0, 1, 2]), false)
  play(g, 'clap', 0, 0, 2, 2)
  assert.equal(p.band[0], null)
  assert.equal(p.points, 6)
  assert.deepEqual(p.stars, [0])
  play(g, 'done')
  play(g, 'renew')
  play(g, 'return', 0)
  assert.equal(p.track, 5)
  assert.equal(p.tables.length, 0)
})
test('看板两侧共用歌手，平手合并名次向下取整，终局共享胜利', () => {
  const g = create(4)
  g.ps[0].band[1] = { type: 1, fame: 3, name: 'Maria' }
  for (const r of [5, 6]) {
    play(g, 'place', r)
    assert(choices(g).some((o) => o.action[0] === 'post'))
    play(g, 'undo')
  }
  assert.equal(adScore([1, 1, 1, 0], [14, 8, 5], 1), 9)
  assert.equal(adScore([1, 1, 0, 0], [12, 7, 4], 1), 9)
  assert.equal(adScore([1, 1, 0, 0], [12, 7, 4], 2), 0)
  assert(results(create(3)).every((r) => r.win))
})
test('联机快照只公开下一首谱，校验座位和版本', () => {
  const room = newRoom('甲', 2)
  join(room, 'a'.repeat(32), '乙')
  begin(room)
  const s = snapshot(room, 1)
  assert(!('token' in s.seats[1]))
  assert(!('deck' in s.game))
  assert(!('bag' in s.game))
  assert.deepEqual(s.game.next, room.game.deck[0])
  const pkt = { action: ['place', 4], version: s.version }
  assert(!applyAction(room, 1, pkt))
  assert(applyAction(room, 0, pkt))
  assert(!applyAction(room, 0, pkt))
})
test('固定种子模拟两至四人，第三颗星后最后一轮人人行动，顾客总数守恒', () => {
  const old = Math.random
  let seed = 37
  Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32
  try {
    for (const n of [2, 3, 4])
      for (const special of [true, false]) {
        const g = create(n, { special, duo: special, first: n - 1 })
        while (!g.over && g.seq < 3000) {
          play(g, ...bot(g))
          for (const p of g.ps) {
            const { opening, earned, spent, entries } = p.book
            assert.equal(opening + earned - spent, p.money)
            assert(entries.length <= 36)
            assert(p.money >= 0)
          }
          const people = [
            ...g.bag,
            ...g.discard,
            ...g.street.flatMap((s) => s.people),
            ...g.ps.flatMap((p) => [...p.bar, ...p.tables.flatMap((t) => t.people)]),
          ]
          assert.equal(people.length, 9 * n)
        }
        assert(g.over)
        assert(starCount(g) >= 3)
        assert(g.ps.every((p) => p.turns === g.round))
        assert(g.results[0].win)
        assert(g.results.every((r) => Number.isFinite(r.total)))
      }
  } finally {
    Math.random = old
  }
})
