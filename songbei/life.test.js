import { business } from './clock.js'
import assert from 'node:assert/strict'
import test from 'node:test'
import { buildings, centralCount, doorway, streetLamp } from './addresses.js'
import {
  begin,
  changeSeat,
  dist,
  follow,
  restoreStreet,
  route,
  update,
  walkable,
  waitUntil,
} from './town.js'
import { blocked, converse, deliver, nearby, overlap, parcelFor, taxi, walker } from './life.js'
import { enter, inspect, leave, moveRoom, roomOf, within } from './rooms.js'

test('全城独立地址，门口、首层、屋主和物件都能到达，出门保留原位置', () => {
  assert.equal(centralCount, 66)
  assert.equal(buildings.length, 118)
  assert.equal(new Set(buildings.map((b) => b.address)).size, buildings.length)
  const g = begin(0)
  for (const b of buildings) {
    const { x, z } = b.approach
    assert.ok(walkable(x, z))
    Object.assign(g, { x, z })
    assert.equal(doorway(g), b)
    if (!business(g, b).open) waitUntil(g, business(g, b).start)
    assert.ok(enter(g))
    assert.ok(!changeSeat(g))
    const room = roomOf[b.key]
    // Cover the same 3.86 m at the indoor walking pace, then approach the exhibit.
    moveRoom(g, 0, -1, 1.6)
    assert.ok(within(g.inside, room.host))
    moveRoom(g, Math.sign(room.focus.x), 0, 1.7)
    assert.ok(!overlap(walker(g.inside), room.focus))
    assert.equal(inspect(g), b.line)
    inspect(g)
    leave(g)
    assert.deepEqual([g.x, g.z], [x, z])
  }
  assert.equal(g.visited.length, buildings.length)
  assert.equal(g.memories.length, buildings.length)
  assert.equal(g.rep, buildings.length)
})

test('街坊对话、接单、存档、送错地址与一次性结算', () => {
  let g = begin(2)
  assert.equal(g.people.length, 36)
  assert.equal(g.traffic.length, 12)
  const n = nearby(g)
  converse(g, n, 'greet')
  converse(g, n, 'greet')
  converse(g, n, 'accept')
  assert.equal(g.rep, 1)
  assert.equal(g.delivery, n.id)
  Object.assign(g, { x: buildings[0].approach.x, z: buildings[0].approach.z })
  enter(g)
  deliver(g)
  leave(g)
  assert.equal(g.cash, 18)
  const { x, z } = parcelFor(n).approach
  Object.assign(g, { x, z })
  enter(g)
  g = JSON.parse(JSON.stringify(g))
  restoreStreet(g)
  assert.equal(g.inside.key, parcelFor(n).key)
  moveRoom(g, 0, -1, 1.3)
  deliver(g)
  deliver(g)
  assert.equal(g.cash, 26)
  assert.equal(g.rep, 3)
  assert.equal(g.delivery, null)
})

test('大时间步下人撞车、车撞人、车车相撞，刹车不穿透', () => {
  const g = begin(0)
  g.people = []
  g.traffic = []
  g.car = { x: 0, z: 5, angle: 0 }
  update(g, 0, 1, 1)
  assert.ok(g.z < 2.31 && g.z > 2)
  assert.equal(g.contact, '警车')
  assert.ok(changeSeat(g))
  g.people = [{ id: 1, x: 0, z: 10, r: 0.4, rest: 3 }]
  update(g, 0, 1, 0.8)
  assert.equal(g.contact, '行人')
  assert.ok(!overlap(taxi(g), g.people[0]))
  g.people = []
  const other = { ...taxi({ x: 0, z: 15, angle: Math.PI / 2 }), horizontal: true, dir: 1, speed: 0 }
  g.traffic = [other]
  update(g, 0, 1, 1)
  assert.equal(g.contact, '来车')
  assert.ok(!overlap(taxi(g), other))
  assert.ok(g.z > 11 && g.z < 11.7)
  const angled = taxi({ x: 0, z: 0, angle: Math.PI / 4 })
  assert.ok(overlap(angled, walker({ x: 1.49, z: 1.49 })))
  assert.ok(!overlap(angled, walker({ x: 1.49, z: -1.49 })))
})

test('行人和车辆在同一世界中运行，车身不交叠，行人不穿过玩家', () => {
  const g = begin(0)
  for (let i = 0; i < 145; i++) {
    update(g, 0, 0, 0.125)
    for (const n of [...g.people, ...g.traffic]) {
      assert.ok(!blocked(g, n, n))
      assert.ok(!overlap(n, walker(g)))
    }
  }
  assert.ok(g.people.some((n) => n.step > 10))
  assert.ok(g.traffic.some((n) => !n.braking))
})

test('旧存档位于路灯时迁移到相邻空地', () => {
  const g = begin(2)
  delete g.people
  delete g.traffic
  delete g.visited
  g.x = 20 + streetLamp(20, -20, 0)
  g.z = -8
  restoreStreet(g)
  assert.ok(!blocked(g, walker(g)))
  assert.ok(dist(g, { x: 18.874, z: -8 }) < 2)
  assert.equal(g.visited.length, 0)
})

test('驾驶巡访老城 66 栋楼并在入口下车，遇到车流自动绕行', () => {
  const g = begin(1)
  for (const b of buildings.slice(0, centralCount)) {
    const path = route(g, b.approach)
    for (let i = 0; i < 1800 && path.length; i++) follow(g, path, b.approach, 0.025)
    assert.ok(changeSeat(g))
    assert.equal(doorway(g)?.key, b.key, b.address)
    if (!business(g, b).open) waitUntil(g, business(g, b).start)
    assert.ok(enter(g))
    leave(g)
    assert.ok(changeSeat(g))
  }
  assert.equal(g.visited.length, 66)
})
