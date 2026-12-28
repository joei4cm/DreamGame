import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { portraits } from './cast.js'
import { person } from './models.js'
import { humanShapes } from './humanSculpt.js'
import { sampleGait } from './gait.js'
import { strideLayer } from './performance.js'

test('八名角色在游戏中各自使用独立的头部、发型、冬衣和四肢表面', () => {
  const keys = [/^visage/, /Hair$/, /^(overcoat|parka)_/, /^denimCalf_/, /^sleeve_/]
  const unique = keys.map(() => new Set())
  const sources = new Set()
  for (const [id, role] of portraits) {
    const parts = new Set()
    person((name) => parts.add(name), 0, 0, 0, role, 0, 2, true, { walk: 1, run: 0.5 }, false, id)
    const source = new Set()
    for (const [i, re] of keys.entries()) {
      const names = [...parts].filter((n) => re.test(n))
      assert.equal(names.length, 1, String(re))
      const mesh = humanShapes[names[0]]
      const { position, normal, proximal } = mesh.attributes
      assert.ok(normal.array.every(Number.isFinite))
      assert.ok(mesh.index.array.every((v) => v < position.count))
      const hash = createHash('sha256')
      hash.update(i === 1 ? position.array : mesh.index.array)
      unique[i].add(hash.digest('hex'))
      if (i >= 2) source.add(mesh.userData.scan)
      if (i >= 3) {
        assert.equal(proximal.count, position.count)
        assert.ok(proximal.array.every((x) => x >= 0 && x <= 1))
        assert.ok(proximal.array.includes(0) && proximal.array.includes(1))
        assert.ok(proximal.array.filter((x) => x > 0 && x < 1).length > 80)
      }
    }
    assert.equal(source.size, 1)
    sources.add([...source][0])
  }
  assert.equal(sources.size, 8)
  for (const [i, set] of unique.entries()) assert.equal(set.size, 8, String(keys[i]))
})

test('走、跑、过渡时，肩肘腕连续摆动，落脚时两臂方向相反', () => {
  for (const id of portraits.keys())
    for (const run of [0, 0.5, 1]) {
      const reach = (side, k) => {
        const phase = (k * Math.PI) / 24
        return strideLayer(sampleGait(phase, run, side), phase, run, side, id)
      }
      for (const side of [-1, 1]) {
        const a = reach(side, 12),
          b = reach(side, 36)
        assert.ok((b.armZ - a.armZ) * side > 0.11)
        for (let k = 0; k < 48; k++) {
          const p = reach(side, k),
            q = reach(side, k + 1)
          assert.ok(Math.hypot(q.armX - p.armX, q.armY - p.armY, q.armZ - p.armZ) < 0.098)
        }
      }
    }
})
