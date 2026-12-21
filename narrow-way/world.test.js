import { test } from 'node:test'
import assert from 'node:assert/strict'
import { start, current, tick, proceed, decode, peril } from './journey.js'
import { ground } from './land.js'
import { road } from './story.js'
import { refuge } from './trials.js'
import { phrase, expression } from './speech.js'
import { route } from './routing.js'
import {
  sites,
  span,
  inDistrict,
  region,
  local,
  locate,
  tracked,
  interact,
  recovered,
  lit,
  waypoint,
} from './world.js'
const noop = () => {}
const save = (s) => decode(JSON.stringify(s))
function place(s, kind, c = 0) {
  const p = inDistrict[c].find((p) => p.kind === kind)
  s.x = p.x
  s.d = locate(s, p).d
  return p
}
test('all districts share an elevation at their border and a continuous absolute coordinate', () => {
  for (let c = 0; c < road.length - 1; c++) {
    for (const x of [-45, -29, 0, 13, 37]) {
      assert.ok(Math.abs(ground(c, x, 127.9999) - ground(c + 1, x, -16)) < 0.001)
      assert.ok(Math.abs(ground(c, x, 104) - ground(c, x, 104.0001)) < 0.001)
    }
    const s = { ...start(), c, i: road[c].steps.length - 1 }
    s.d = current(s).d
    const before = s.d + c * span
    proceed(s, noop)
    assert.equal(s.c, c + 1)
    assert.equal(s.d + s.c * span, before)
    assert.equal(region(save(s)), c)
  }
})
test('walk into the next region and back, with no story interaction or loss on save', () => {
  let s = start()
  const q = current(s)
  for (const f of [1, -1]) {
    for (let i = 0; i < 330; i++) tick(s, 0.09, { f, r: 0 }, noop)
    s = save(s)
    assert.equal(current(s), q)
    assert.equal(local(s).c, f === 1 ? 1 : 0)
  }
})
test('world markers are bounded, convert on the road and survive loading older saves', () => {
  const s = start()
  delete s.pack
  const next = save(s)
  next.pack.point = waypoint(6, 0.75, 0.5)
  assert.equal(tracked(save(next)).d, span * 6 + 56)
  assert.equal(tracked(next).x, 27)
  next.pack.point.d = 4000
  assert.throws(() => save(next))
  next.pack.point = null
  next.pack.used = [0, 0]
  assert.throws(() => save(next))
  next.pack.used = [sites.length]
  assert.throws(() => save(next))
})
test('wood spent on the bridge opens another route and cannot be collected twice', () => {
  let s = start()
  const p = place(s, 'wood')
  interact(s, p)
  interact(s, p)
  assert.equal(s.pack.wood, 2)
  interact(s, place(s, 'bridge'))
  s = save(s)
  assert.equal(s.pack.wood, 0)
  s.i = 3
  s.d = 50
  assert.equal(peril(s), '')
  assert.ok(refuge(s))
  s.d = 64
  tick(s, 0.02, { f: 0, r: 0 }, noop)
  assert.equal(refuge(s), undefined)
  assert.equal(s.i, 3)
})
test('autopilot respects the bog without requiring a bridge', () => {
  const s = Object.assign(start(), { x: 12, d: 38 })
  const end = { x: 12, d: 66 }
  assert.ok(route(s, end, () => true).length > 1)
  interact(s, place(s, 'wood'))
  interact(s, place(s, 'bridge'))
  assert.deepEqual(
    route(s, end, () => true),
    [end],
  )
})
test('camp travel and crafting are independent of narrative progress', () => {
  const s = start(),
    before = s.bread,
    leaves = s.leaves
  for (const kind of ['grain', 'mill', 'oven', 'wood', 'herb']) interact(s, place(s, kind))
  assert.equal(s.bread, before + 3)
  const a = place(s, 'camp')
  interact(s, a)
  interact(s, a, 'brew')
  assert.equal(s.leaves, leaves + 1)
  s.hp = 13
  interact(s, a, 'rest')
  assert.equal(s.hp, 100)
  const b = place(s, 'camp', 4)
  interact(s, b)
  assert.equal(region(s), 4)
  interact(s, b, a)
  assert.equal(lit(save(s)).length, 2)
  assert.equal(region(s), 0)
  assert.equal(s.i, 0)
})
test('each bell points to a distinct cache with one reward', () => {
  const s = start()
  for (let c = 0; c < road.length; c++) {
    interact(s, place(s, 'chest', c))
    assert.equal(recovered(s), c)
    interact(s, place(s, 'bell', c))
    const chest = place(s, 'chest', c)
    assert.equal(tracked(s).id, chest.id)
    interact(s, chest)
    assert.equal(tracked(s), null)
    assert.equal(interact(s, chest), undefined)
  }
  assert.equal(recovered(save(s)), 12)
})
test('lips round and spread separately, pause at punctuation and settle permanently', () => {
  for (const line of ['路，心。', 'Ou, i!', 'う、い。']) {
    const keys = phrase(line)
    assert.ok(keys.some((v) => v.value[1] > 0.7))
    assert.ok(keys.some((v) => v.value[2] > 0.7))
    const i = keys.findIndex((v, j) => j > 1 && v.value[0] === 0)
    assert.equal(expression(keys, keys[i].at + 0.09)[0], 0)
    assert.deepEqual(expression(keys, 15), [0, 0, 0, 0])
  }
})
