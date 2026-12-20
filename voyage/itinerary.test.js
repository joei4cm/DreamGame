import test from 'node:test'
import assert from 'node:assert/strict'
import { create, active, roads, total } from './rules.js'
import { travelPlans, breakdown } from './itinerary.js'

test('换乘时保留不同余票的路径，找到无需补票的路线', () => {
  const g = create(1),
    p = active(g)
  p.at = 1
  p.hand = [1, 2, 1, 1, 1]
  const snapshot = structuredClone(g)
  const plan = travelPlans(g)[56]
  assert.equal(plan.missing, 0)
  const { remaining, missing, legs } = breakdown(g, plan)
  assert.equal(total(missing), 0)
  assert.equal(legs.at(-1).to, 56)
  assert.equal(total(remaining) + total(plan.needs), 6)
  assert.deepEqual(g, snapshot)
})
test('同色票按行程顺序分配，双票路段只显示实际缺口', () => {
  const g = create(1)
  active(g).hand = [0, 2, 0, 0, 0]
  const { legs, missing } = breakdown(g, {
    path: [
      { color: 1, cost: 1 },
      { color: 1, cost: 2 },
      { color: 1, cost: 1 },
    ],
  })
  assert.deepEqual(
    legs.map((l) => l.deficit),
    [0, 1, 1],
  )
  assert.deepEqual(missing, [0, 2, 0, 0, 0])
})
test('野火和拥堵阻断目标，风暴和核污染进入行程预算', () => {
  const g = create(2, { traffic: true }),
    p = active(g)
  p.at = 1
  const [a, b, c] = roads(g, p)
  g.players[1].at = a.to
  g.fire = [b.to]
  g.storm = [c.to]
  g.nuclear = [c.to]
  p.hand[c.color] = 2
  const plans = travelPlans(g)
  assert.ok(!plans[a.to] && !plans[b.to])
  assert.ok(plans[c.to].pollution)
  assert.equal(plans[c.to].needs[c.color], 2)
})
