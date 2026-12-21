import { test } from 'node:test'
import assert from 'node:assert/strict'
import { landmarks, roads, yards, outdoor } from './outskirts.js'
import { begin, walkable, route, restoreStreet, dist } from './town.js'
import { loadRows } from '../languages/build.mjs'

test('郊区环线与所有支路中心可行车，仓库和山体挡车', () => {
  for (const road of roads) for (const [x, z] of road) assert.ok(outdoor(x, z, true), [x, z].join(','))
  for (const p of yards) assert.equal(walkable(p.x, p.z), false, p.x)
  assert.equal(outdoor(0, 154, true), false)
  assert.equal(outdoor(0, 154, false), true)
})
test('五处郊区任务地标有翻译且驾车和步行都能抵达和存档', () => {
  const text = new Set(loadRows('.').map((r) => r[0]))
  for (const drive of [true, false]) {
    const g = begin(+drive)
    g.people = []
    g.traffic = []
    for (const p of landmarks) {
      assert.ok(text.has(p.name))
      const end = route(g, p).at(-1)
      assert.ok(end && dist(end, p) <= 1, p.name)
      g.x = p.x
      g.z = p.z
      if (drive) Object.assign(g.car, { x: p.x, z: p.z })
      restoreStreet(g)
      assert.ok(dist(g, p) < 0.1, p.name)
    }
  }
})
