import test from 'node:test'
import assert from 'node:assert/strict'
import { create, act, quote, dinner, choices } from './rules.js'
import { pieces } from './coins.js'
import { newRoom, join, begin, snapshot, applyAction } from './room.js'

test('开局五枚金币，大额换币前后总额相同', () => {
  assert.deepEqual(pieces(5), [1, 1, 1, 1, 1])
  for (let amount = 0; amount < 500; amount++)
    assert.equal(
      pieces(amount).reduce((a, b) => a + b, 0),
      amount,
    )
})

test('付款预览不入账，联机重复提交只付一次，旧存档沿用现有余额', () => {
  const r = newRoom('甲', 2)
  join(r, 'b'.repeat(32), '乙')
  begin(r)
  const p = r.game.ps[0]
  delete p.book
  p.money = 4
  assert(applyAction(r, 0, { action: ['place', 0], version: r.version }))
  const packet = { action: ['hire', 0, 0], version: r.version }
  const slip = quote(snapshot(r, 0).game, packet.action)
  assert.equal(slip.before, 4)
  assert.deepEqual(
    slip.lines.map((a) => a[1]),
    [-1, -1],
  )
  assert.equal(slip.after, 2)
  assert.equal(p.money, 4)
  assert(!p.book)
  assert(applyAction(r, 0, packet))
  assert(!applyAction(r, 0, packet))
  assert.equal(p.money, 2)
  assert.equal(p.book.opening, 4)
  assert.equal(p.book.spent, 2)
  assert.equal(p.book.entries.length, 1)
  assert.deepEqual(snapshot(r, 1).game.ps[0].book, p.book)
})

test('Marina 先支付全价，再返 2 元，收入和支出分开记账', () => {
  const g = create(2, { special: true }),
    p = g.ps[0]
  assert(act(g, ['place', 1]))
  const action = ['hire', 2, g.market[2].findIndex((m) => m.id === 'marina')]
  p.money = 3
  assert(!act(g, action))
  assert.equal(p.book.entries.length, 0)
  p.money = 5
  assert(act(g, action))
  assert.equal(p.money, 3)
  assert.equal(p.book.earned, 2)
  assert.equal(p.book.spent, 4)
  assert(p.band[2].spent)
  assert.equal(p.book.entries.length, 1)
})

test('两桌餐费只收一次，吧台与评论家不付钱，掌声期间沿用关店单价', () => {
  const g = create(),
    p = g.ps[0]
  p.track = 6
  p.critic = true
  p.criticAt = 2
  p.tables = [
    { table: 0, people: [2, 0] },
    { table: 1, people: [0, 2, 1] },
  ]
  p.bar = [1]
  assert.equal(dinner(g, p).due, 10)
  assert(act(g, ['place', 7]))
  assert.deepEqual(
    quote(g, ['close']).lines.map((l) => l[1]),
    [4, 6, 0, 0],
  )
  assert(act(g, ['close']))
  assert(!act(g, ['close']))
  p.track = 8
  assert.deepEqual(dinner(g, p), { paid: true, count: 5, rate: 2, total: 10, due: 0 })
  assert.equal(p.money, 15)
  assert.equal(p.book.earned, 10)
  assert.equal(p.book.entries.length, 1)
})

test('挤出格购买音符、接客、提升名气和收款均由被挤出者结算', () => {
  for (const [area, seat, kind, delta] of [
    [0, 3, 'bar', -1],
    [2, 3, 'bonusNote', -2],
    [4, 2, 'raise', -2],
    [4, 1, 'cash', 2],
  ]) {
    const g = create()
    g.phase = 'reward'
    g.actor = 1
    g.benefit = { area, seat }
    g.ps[1].band[0] = { name: 'Pedro', type: 0, fame: 1 }
    const { action } = choices(g).find((o) => o.action[0] === kind)
    assert(act(g, action))
    assert.equal(g.ps[1].money, 5 + delta)
    assert.equal(g.ps[0].money, 5)
    assert.equal(g.event.id, 1)
    assert.equal(g.ps[1].book.entries.length, 1)
  }
})
