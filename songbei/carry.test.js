import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { punchArc, strideLayer } from './performance.js'
import { sampleGait } from './gait.js'
import { crownOffset, fitPanels } from './fibreShape.js'
import { unpack } from './wardrobe.js'

test('后发际与扫描衣裤的形变不拉动脸、手、鞋，偏移小于四毫米', () => {
  assert.equal(crownOffset(0, 1.59, 0.13), 0)
  assert.ok(
    Array.from({ length: 20 }, (_, i) => crownOffset(0.006 * i - 0.05, 1.647, -0.12)).some(
      (z) => Math.abs(z) > 0.0001,
    ),
  )
  for (const key of ['eric', 'hide', 'dennis', 'nathan', 'work', 'sophia']) {
    const bytes = readFileSync(new URL('wardrobe/' + key + '.bin', import.meta.url))
    const { mesh } = unpack(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))
    const p = mesh.attributes.position
    const orig = p.clone()
    fitPanels(mesh)
    let changed = 0
    for (let i = 0; i < p.count; i++) {
      const d = Math.abs(p.getZ(i) - orig.getZ(i))
      assert.ok(d < 0.004)
      if (p.getY(i) < 0.5 || Math.abs(p.getX(i)) > 0.2 || orig.getZ(i) > 0) assert.equal(d, 0)
      if (d > 0.00001) changed++
    }
    assert.ok(changed > 10, key + ' ' + changed)
  }
})
test('肩带和头部步态同相循环，格斗弧保留命中时刻和收拳姿势', () => {
  for (const side of [-1, 1])
    for (const run of [0, 0.5, 1]) {
      const sample = (t) => strideLayer(sampleGait(t, run, side), t, run, side, 1)
      for (const field of ['headOffset', 'reach', 'headBank']) {
        const a = sample(0.21)[field]
        assert.ok(Math.abs(a - sample(0.21 + 2 * Math.PI)[field]) < 1e-8)
        const samples = Array.from({ length: 48 }, (_, i) => sample((i * Math.PI) / 24)[field])
        assert.ok(Math.max(...samples) - Math.min(...samples) > 0.002, field)
      }
    }
  for (const kind of ['jab', 'cross', 'hook']) {
    for (const t of [0, 0.45, 1]) assert.ok(Object.values(punchArc(kind, t)).every((v) => v === 0))
    assert.ok(Object.values(punchArc(kind, 0.68)).some((v) => Math.abs(v) > 0.002))
  }
})
