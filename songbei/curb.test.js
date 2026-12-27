import { test } from 'node:test'
import assert from 'node:assert/strict'
import { begin, update, waitUntil, restoreStreet, dist } from './town.js'
import { nearby, converse, blocked } from './life.js'
import { appointments, history, residents } from './residents.js'
import { curbActions, curbCaption, scare } from './curb.js'
import { streetSet } from './streetSet.js'

function start() {
  const g = begin(2)
  const n = nearby(g)
  converse(g, n, 'greet')
  const action = curbActions(g, n, () => {}).find(([a]) => a.includes('压马路'))
  action[1]()
  return g
}

test('A walk follows the real player, keeps the personal story across a save and pays once', () => {
  let g = start()
  // At 1.9 m/s the story starts after just over 5 seconds.
  for (let i = 0; i < 8; i++) update(g, 0, 1, 0.8, false, { run: false })
  assert.ok(g.block.stroll.meters >= 10 && g.block.stroll.meters < 13)
  assert.equal(curbCaption(g, g.people[0]), residents[0].question)
  g = JSON.parse(JSON.stringify(g))
  restoreStreet(g)
  const n = g.people[0]
  for (let i = 0; i < 12; i++) update(g, 0, 1, 0.8, false, { run: false })
  assert.equal(g.block.stroll, undefined)
  assert.equal(g.rep, 2)
  assert.equal(history(g, n.id).log[0].kind, '散步')
  assert.ok(n.z > 23 && !blocked(g, n, n))
  assert.equal(
    curbActions(g, n, () => {}).some(([a]) => a.includes('压马路')),
    false,
  )
})
test('Drawing a gun cancels a walk. A targeted resident recalls the incident once', () => {
  const g = start(),
    n = g.people[0]
  g.arms = { drawn: true }
  scare(g, n)
  scare(g, n)
  assert.equal(history(g, n.id).log.filter((r) => r.kind === '芥蒂').length, 1)
  assert.equal(g.block.stroll, undefined)
  assert.match(curbCaption(g, n), /躲开/)
  assert.deepEqual(
    curbActions(g, n, () => {}),
    [],
  )
})
test('A shop worker provides real vehicle repair and checks the car is within reach', () => {
  const g = begin(2),
    n = g.people[1]
  n.x = 1
  n.z = 1
  g.condition = 44
  let line = ''
  const a = curbActions(g, n, (s) => (line = s))[0]
  a[1]()
  assert.equal(g.condition, 59)
  assert.equal(g.cash, 15)
  assert.match(line, /老车/)
  g.car.x = 28
  a[1]()
  assert.equal(g.condition, 59)
})
test('Scheduled pairs appear together at three places. Closed kitchens stop steaming', () => {
  const g = begin(2)
  update(g, 0, 0, 0.025)
  for (const m of appointments(20)) {
    const a = g.people[m.a],
      b = g.people[m.b]
    assert.ok(dist(a, b) < 4)
    assert.ok(['talk', 'wave'].includes(a.pose.gesture))
    assert.ok(['talk', 'wave'].includes(b.pose.gesture))
  }
  const steam = () => {
    let count = 0
    streetSet(
      g,
      (shape, x, y, z) => {
        assert.ok([x, y, z].every(Number.isFinite))
        if (shape === 'mist') count++
      },
      () => {},
      g.time,
    )
    return count
  }
  assert.ok(steam() > 0)
  waitUntil(g, 2)
  assert.equal(steam(), 0)
})
