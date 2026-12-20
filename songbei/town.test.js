import test from 'node:test'
import assert from 'node:assert/strict'
import {
  begin,
  changeSeat,
  parkAtCurb,
  pins,
  update,
  action,
  nearest,
  route,
  choices,
  current,
  walkable,
  dist,
  target,
  stories,
} from './town.js'

function go(g, id) {
  const path = route(g, pins[id])
  for (let n = 0; n < 1800 && path.length; n++) {
    const v = path[0]
    if (dist(v, g) < 0.51) {
      path.shift()
      continue
    }
    update(g, v.x - g.x, v.z - g.z, 0.025)
    assert.ok(walkable(g.x, g.z))
  }
  assert.equal(nearest(g), id)
}
for (const role of [0, 1, 2])
  test('街道寻路、角色任务与读档 ' + role, () => {
    let g = begin(role)
    assert.equal(
      choices(g, 1).some((a) => a[1] === 'solve'),
      false,
    )
    for (let step = 0; step < stories[role].length; step++) {
      const id = target(g)
      go(g, id)
      if (role === 0 && step === 4) {
        assert.match(action(g, id, 'wrong'), /证据不足/)
        assert.equal(g.step, 4)
      }
      action(g, id, 'solve')
      assert.equal(g.step, step + 1)
      g = JSON.parse(JSON.stringify(g))
    }
    assert(!current(g))
    assert.ok(g.rep > 0 && g.cash > 18)
  })
test('委托与主线并行，善恶选择、追捕及罚款', () => {
  const g = begin(2)
  go(g, 9)
  action(g, 9, 'accept')
  assert.equal(target(g), 4)
  go(g, 4)
  action(g, 4, 'deliver')
  assert.deepEqual(g.jobs, [1])
  assert.equal(target(g), 7)
  action(g, 4, 'help')
  const cash = g.cash
  action(g, 4, 'steal')
  assert.equal(g.cash, cash)
  go(g, 2)
  action(g, 2, 'steal')
  assert(g.heat)
  for (let n = 0; n < 180; n++) update(g, 0, 0, 0.05)
  assert.equal(g.heat, 0)
  assert.equal(g.x, 26)
  assert(g.cash < cash)
})

test('驾车访问十四个地点，留出车身宽度并能在车旁上下车', () => {
  const g = begin(1)
  for (const [i, pin] of pins.entries()) {
    go(g, i)
    assert.ok(dist(g, pin) < 3.7, pin.name)
    assert.ok(walkable(g.x, g.z, true))
    const pos = { ...g.car }
    assert.ok(changeSeat(g))
    assert.ok(!g.drive && walkable(g.x, g.z) && dist(g, g.car) > 1.5)
    assert.ok(changeSeat(g))
    assert.deepEqual([g.x, g.z, g.angle], [pos.x, pos.z, pos.angle])
  }
})
test('旧停车位移回路边，步行顶墙不原地踏步', () => {
  const curb = parkAtCurb({ x: 11, z: 19 })
  assert.deepEqual(curb, { x: 8, z: 19 })
  const g = { ...begin(0), x: 11.4, z: 20 }
  update(g, 1, 0, 0.05)
  assert.equal(g.walk, 0)
  assert.equal(changeSeat(g), false)
})
