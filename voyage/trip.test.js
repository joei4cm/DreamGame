import { test } from 'node:test'
import assert from 'node:assert/strict'
import { act, active, create, quota, roads, total, goal } from './rules.js'
import { newRoom, begin, snapshot } from './room.js'
import { journey, nextLeg, alternatives, payable, travelPlans } from './itinerary.js'
import { tableChange, dieMesh } from './tabletop.js'
import { pocket, contents } from './collection.js'

test('旧存档和无效设置沿用六张，房主可以设置六至十二张', () => {
  assert.equal(quota({}), 6)
  for (const q of [1, '9', 12.5, 13, null]) assert.equal(create(1, { quota: q }).quota, 6)
  for (let q = 6; q <= 12; q++) {
    const room = newRoom('主机', 6, { quota: q })
    begin(room)
    const g = snapshot(room, 4).game
    assert.equal(quota(g), q)
    assert.equal(contents(active(g), false, q).match(/empty-slot/g).length, q)
    assert.match(pocket(active(g), q), new RegExp('目标 ' + q + ' 张'))
  }
})

test('回家和电脑寻路都遵从本局目标', () => {
  const g = create(1, { quota: 9 }),
    p = active(g)
  g.step = 'move'
  p.hand.fill(3)
  const next = roads(g)[0].to
  p.cards = g.deck.splice(-6)
  assert.notEqual(goal(g)?.to, p.home)
  const home = () => {
    for (const to of [next, p.home]) assert.ok(act(g, { type: 'move', to }))
  }
  home()
  assert.equal(g.over, false)
  p.cards.push(...g.deck.splice(-3))
  p.hand.fill(3)
  assert.equal(goal(g).to, p.home)
  home()
  assert.equal(g.winner, 0)
})

test('色骰和票面来自实际结算，票库见底、万能面和交棒不产生假车票', () => {
  const g = create(2)
  g.bank[3] = 1
  g.players[1].hand[0] = 4
  let prev = structuredClone(g)
  act(g, { type: 'roll' }, () => 0.55)
  assert.deepEqual(tableChange(prev, g), { dice: [3, 3], gains: [3], spent: [] })
  prev = structuredClone(g)
  act(g, { type: 'end' })
  assert.deepEqual(tableChange(prev, g), { dice: [], gains: [], spent: [] })
  prev = structuredClone(g)
  act(g, { type: 'roll' }, () => 0.999)
  assert.deepEqual(tableChange(prev, g), { dice: [5, 5], gains: [], spent: [] })
  prev = structuredClone(g)
  act(g, { type: 'choose', value: 2 })
  assert.deepEqual(tableChange(prev, g).gains, [2])
  for (let i = 0; i < 6; i++) assert.ok(dieMesh(i).every((f) => f.flat().every(Number.isFinite)))
})

function fixture() {
  const g = create(1, { quota: 8 }, () => 0.4)
  active(g).hand.fill(3)
  g.step = 'move'
  g.storm = [34]
  return g
}
test('选择不同路线，连续两段按实扣票，经过星标不代收牌', () => {
  const g = fixture(),
    p = active(g)
  g.board = [34, 43, 37, 42]
  const plans = alternatives(g, travelPlans(g)[43])
  assert.equal(new Set(plans.map((a) => a.path.map((e) => e.to).join('-'))).size, 3)
  const trip = journey(
    g,
    plans.find((q) => q.path[0].to === 34),
  )
  for (const cost of [2, 1]) {
    const leg = nextLeg(g, trip)
    assert.equal(leg.cost, cost)
    const previous = structuredClone(g)
    assert.ok(act(g, { type: 'move', to: leg.to }))
    assert.deepEqual(tableChange(previous, g).spent, Array(cost).fill(leg.color))
    trip.index++
  }
  assert.equal(total(p.hand), 12)
  assert.equal(p.at, 43)
  assert.equal(nextLeg(g, trip), undefined)
  assert.deepEqual(p.cards, [])
  act(g, { type: 'end' })
  assert.deepEqual(p.cards, [43])
})
test('不足额时仅能走到可支付的站，状态变化不多走一步', () => {
  const g = fixture()
  const path = [
    { to: 2, color: 3, cost: 2 },
    { to: 3, color: 3, cost: 2 },
    { to: 4, color: 0, cost: 1 },
  ]
  assert.equal(payable(g, { path }).length, 1)
  const trip = journey(g, travelPlans(g)[15])
  const leg = nextLeg(g, trip)
  for (const changes of [
    { over: true },
    { round: g.round + 1 },
    { step: 'roll' },
    { task: { type: 'lose', id: 0 } },
    { fire: [leg.to] },
    { storm: [leg.to] },
  ])
    assert.equal(nextLeg({ ...g, ...changes }, trip), undefined)
  active(g).hand[leg.color] = 0
  assert.equal(nextLeg(g, trip), undefined)
})
