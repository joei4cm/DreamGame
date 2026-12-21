import { test } from 'node:test'
import assert from 'node:assert/strict'
import { loadRows } from '../languages/build.mjs'
import { buildings, centralCount, doorway } from './addresses.js'
import { lots, yards, outdoor } from './outskirts.js'
import { enter, inspect, leave, roomOf } from './rooms.js'
import { begin, restoreStreet, route, dist } from './town.js'
import { machine, instrumentWall } from './machinery.js'
const blocks = buildings.slice(centralCount)

test('郊区每栋可见楼体都能沿步道进屋，存档保留物件和印记', () => {
  const g = begin(0)
  g.people = []
  g.traffic = []
  assert.equal(blocks.length, lots.length + yards.length)
  const translation = new Set(loadRows('.').map((r) => r[0]))
  const sites = [...yards, ...lots]
  for (const [i, b] of blocks.entries()) {
    assert.deepEqual([b.bx, b.bz], [sites[i].x, sites[i].z])
    for (const s of [b.kind, b.name, b.host, b.task, b.line, b.stamp, b.hint, ...b.furniture])
      assert.ok(translation.has(s), s)
    const p = b.approach
    for (let t = 0.24; t < 1; t += 0.1) {
      const x = b.x + t * (p.x - b.x),
        z = b.z + t * (p.z - b.z)
      assert.ok(outdoor(x, z), b.address)
      assert.equal(doorway({ x, z }), b, b.address)
    }
    Object.assign(g, { x: p.x, z: p.z })
    assert.ok(enter(g), b.address)
    const f = roomOf[b.key].focus
    Object.assign(g.inside, { x: f.x - Math.sign(f.x) * 1.94, z: f.z })
    assert.equal(inspect(g), b.line)
    const copy = JSON.parse(JSON.stringify(g))
    restoreStreet(copy)
    assert.equal(copy.inside.key, b.key)
    assert.equal(copy.inside.active, true)
    assert.ok(copy.memories.includes(b.key))
    leave(g)
    assert.equal(doorway(g), b, b.address)
  }
})

test('郊区各门牌均有步行和开车路线，导航可达门口或路边', () => {
  for (const driving of [0, 1]) {
    const g = begin(driving)
    g.people = []
    g.traffic = []
    for (const b of blocks) {
      const p = b.approach,
        end = route(g, p).at(-1)
      assert.ok(end && dist(end, p) < (driving ? 4.9 : 1), b.address + ' ' + JSON.stringify(end))
      Object.assign(g, end)
      if (driving) Object.assign(g.car, end)
    }
  }
})
test('五个地标的设备各有独立运动部件', () => {
  for (const b of blocks.filter((b) => b.gate)) {
    function frame(t, on = true) {
      const calls = []
      machine((...args) => calls.push(args), b.stamp, on, t)
      instrumentWall((...args) => calls.push(args), b.stamp, on, t)
      assert.ok(calls.length >= 4 && calls.every((c) => c.slice(1).every(Number.isFinite)), b.name)
      return calls
    }
    assert.notDeepEqual(frame(0.17), frame(1.4), b.name)
    assert.deepEqual(frame(0.17, false), frame(1.4, false), b.name)
  }
})
