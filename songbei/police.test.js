import test from 'node:test'
import assert from 'node:assert/strict'
import {
  begin,
  update,
  route,
  follow,
  changeSeat,
  tailSuspect,
  restoreStreet,
  dist,
} from './town.js'
import { files } from './cases.js'
import {
  scene,
  examine,
  points,
  openCase,
  signal,
  resolve,
  note,
  missing,
  retry,
  chasing,
} from './police.js'

function driveToCall(g) {
  const p = scene(g),
    path = route(g, p)
  for (let n = 0; n < 1300 && g.duty.phase === 'call'; n++) follow(g, path, p, 0.025)
  assert.equal(g.duty.phase, 'act')
  update(g, 0, 0, 4.7)
  assert.ok(chasing(g))
}
function intercept(g) {
  const d = g.duty
  signal(g)
  for (let n = 0; n < 1550 && chasing(g); n++) tailSuspect(g, 0.025)
  assert.equal(d.phase, 'scene')
  assert.ok(d.seen.includes(5))
  assert.equal(d.fugitive, null)
  assert.equal(g.condition, 100)
}
function load(g) {
  const save = JSON.parse(JSON.stringify(g))
  restoreStreet(save)
  return save
}
for (const [id, f] of files.entries()) {
  test(f.title + ' · 线索可以换序，错证和猜测不能结案', () => {
    let g = begin(0)
    openCase(g, id)
    if (f.car) {
      assert.ok(changeSeat(g))
      driveToCall(g)
      assert.equal(openCase(g, (id + 1) % files.length), false)
      update(g, 0, 0, 1.35)
      g = load(g)
      intercept(g)
      assert.ok(changeSeat(g))
    } else {
      const p = scene(g)
      Object.assign(g, { x: p.x, z: p.z })
      update(g, 0, 0, 5)
    }
    const [a, b] = f.proof
    assert.equal(resolve(g, f.answer, a, b), false)
    for (const i of [3, 1, 2, 4, 0]) {
      const p = points(g)[i]
      Object.assign(g, { x: p.x, z: p.z })
      examine(g, i, 'collect')
      if (i >= 3) examine(g, i, 'ask')
    }
    const index = f.people.findIndex((w) => w[4] != null)
    const key = f.people[index][4]
    const witness = points(g)[index + 3]
    Object.assign(g, { x: witness.x, z: witness.z })
    examine(g, index + 3, 'show', (key + 1) % 3)
    assert.ok(!g.duty.revised)
    assert.ok(missing(g))
    examine(g, index + 3, 'show', key)
    assert.ok(note(g, index + 3).includes('补充笔录'))
    g = load(g)
    assert.equal(missing(g), '')
    assert.ok(!resolve(g, (f.answer + 1) % 3, b, a))
    assert.ok(!resolve(g, f.answer, b, b))
    assert.ok(resolve(g, f.answer, b, a))
    const cash = g.cash
    assert.ok(!resolve(g, f.answer, b, a))
    assert.equal(g.cash, cash)
    openCase(g, (id + 1) % files.length)
    g = load(g)
    openCase(g, id)
    assert.ok(g.duty.closed)
    assert.equal(g.duty.errors, 2)
  })
}
test('弃追后用证人线索二次布控，存档保留原始物证', () => {
  let g = begin(0)
  openCase(g, 0)
  changeSeat(g)
  driveToCall(g)
  update(g, 0, 0, 40)
  assert.equal(g.duty.phase, 'lost')
  assert.ok(!retry(g))
  assert.ok(changeSeat(g))
  for (const point of [points(g)[0], points(g)[3]]) {
    Object.assign(g, { x: point.x, z: point.z })
    examine(g, point.slot, 'collect')
    if (point.slot === 3) examine(g, 3, 'ask')
  }
  assert.ok(!retry(g))
  Object.assign(g, { x: g.car.x + 2.7, z: g.car.z })
  assert.ok(changeSeat(g))
  assert.ok(retry(g))
  driveToCall(g)
  g = load(g)
  intercept(g)
  assert.deepEqual(g.duty.seen, [0, 3, 5])
  assert.equal(g.duty.tries, 2)
})
test('步行巡逻会目击案件，其他角色没有警用权限，旧档保留任务', () => {
  const g = begin(0)
  delete g.duty
  delete g.records
  g.step = 3
  restoreStreet(g)
  assert.equal(g.step, 3)
  Object.assign(g, { x: 14, z: 2 })
  update(g, 1, 0, 0.1)
  assert.equal(g.duty.id, 4)
  assert.equal(g.duty.phase, 'act')
  assert.ok(dist(g, scene(g)) < 10)
  for (const role of [1, 2]) {
    const h = begin(role)
    assert.equal(openCase(h, 0), false)
    assert.equal(signal(h), false)
    assert.equal(h.duty, undefined)
  }
})
