import assert from 'node:assert/strict'
import test from 'node:test'
import { barge, island, pier, sailor, town } from './shipyard.js'

test('三套船体、水手和岸景的网格数据完整，题材会改变轮廓', () => {
  const points = new Map()
  for (const style of ['classic', 'lantern', 'jade']) {
    const pieces = [
      barge('#ca5710', false, 0, style),
      sailor('#21618e', style),
      town(6, style),
      barge(0x992917, true, -1, style),
      island(false, true, style),
      pier(true, style),
    ]
    points.set(
      style,
      pieces.map((p) => p.geometry.attributes.position.count),
    )
    for (const p of pieces) {
      const { attributes: a, index } = p.geometry
      for (const channel of ['position', 'normal', 'color', 'flex']) {
        assert.equal(a[channel].count, a.position.count)
        assert.ok(a[channel].array.every(Number.isFinite))
      }
      assert.ok(index.array.every((n) => n < a.position.count))
      assert.equal(p.material.userData.breeze.value, 0)
      p.material.dispose()
      p.geometry.dispose()
    }
  }
  for (let i = 0; i < 3; i++) {
    assert.equal(new Set([...points.values()].map((v) => v[i])).size, 3)
  }
})
