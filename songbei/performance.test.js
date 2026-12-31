import test from 'node:test'
import assert from 'node:assert/strict'
import { humanShapes } from './humanSculpt.js'
import { person } from './models.js'
import { portraits } from './cast.js'
import { carTransfer, shotLayer, strideLayer } from './performance.js'
import { sampleGait } from './gait.js'
import { readFileSync } from 'node:fs'

test('八名角色实际提交独立的扫描版躯干、衣袖和裤腿，眼睛仍由肖像骨架驱动', () => {
  const heads = new Set(),
    fits = new Set()
  for (const [id, [v, role]] of portraits.entries()) {
    const parts = []
    person((name) => parts.push(name), 0, 0, 0, role, 0, 1, true, { run: 0.8 }, false, v)
    heads.add(parts.find((x) => x.startsWith('visage')))
    const coat = parts.find((x) => x.startsWith('overcoat') || x.startsWith('parka'))
    assert.ok(coat.endsWith('_' + id))
    for (const [key, n] of [
      ['denimCalf', 2],
      ['denimThigh', 2],
      ['sleeve', 2],
      ['upperArm', 2],
    ])
      assert.equal(parts.filter((x) => x === key + '_' + id).length, n)
    fits.add(humanShapes[coat].attributes.position.array.join(','))
  }
  assert.equal(heads.size, 8)
  assert.ok(heads.has('visageDan') && !heads.has('visageElder'))
  assert.equal(fits.size, 8)
  const licenses = readFileSync(new URL('./cast-LICENSE.txt', import.meta.url), 'utf8')
  assert.equal(new Set(licenses.match(/\* source:.*/g)).size, 13)
  assert.match(licenses, /agc-jacket-asset-982cb3a76be1453fbe929d6a00922403/)
  assert.match(licenses, /leather-jacket-c9e54b0c51a8424e8f05b774d42c7f80/)
})
test('起身与坐下重心单调但不镜像，回正时枪口与肩膀不再偏移', () => {
  for (const enter of [false, true]) {
    let previous = 0
    for (let i = 0; i <= 100; i++) {
      const t = carTransfer(enter, i / 100)
      assert.ok(t.weight >= previous - 1e-6 && t.weight <= 1)
      previous = t.weight
      if (!i || i === 100) assert.equal(t.fold, 0)
    }
    assert.equal(previous, 1)
  }
  assert.notDeepEqual(carTransfer(true, 0.55), carTransfer(false, 0.55))
  assert.ok(shotLayer(0.6).lift > 0.7)
  for (const k of [0, 1]) assert.ok(Object.values(shotLayer(k)).every((v) => !v))
})
test('八人走跑动捕在循环处连续，保持脚步锁定', () => {
  for (let id = 0; id < 8; id++)
    for (const run of [0, 0.4, 1])
      for (const s of [-1, 1]) {
        const at = (t) => strideLayer(sampleGait(t, run, s), t, run, s, id)
        const a = at(Math.PI / 2 - 0.000001),
          b = at(Math.PI / 2 + 0.000001)
        for (const field in a) assert.ok(Math.abs(a[field] - b[field]) < 0.001, field)
        for (let i = 0; i < 32; i++) {
          const t = (Math.PI * i) / 16,
            g = at(t),
            raw = sampleGait(t, run, s)
          assert.ok(Math.hypot(g.armX, g.armY, g.armZ) < 0.61)
          assert.equal(raw.z, g.z)
        }
      }
})

test('移动、举枪和换乘时衣袖与裤管各自保持一个连续网格，批次扩容后关节仍与各人对应', async () => {
  const { Scene } = await import('three')
  const { batch } = await import('./geometry.js')
  const scene = new Scene()
  const { put, flush } = batch(scene, {}, true)
  for (const count of [1, 9, 2]) {
    for (let i = 0; i < count; i++) {
      const actor =
        i % 3 === 1
          ? { arms: { drawn: true, kick: 0.62 } }
          : i % 3 === 2
            ? {
                ride: {
                  side: 1,
                  height: 0.43,
                  phase: 0.59,
                  bend: 0.7,
                  sit: 0.4,
                  reach: 0,
                  handle: [0.32, 1, 0.21],
                },
              }
            : null
      person(put, i, 0, 0.31 * i, 1, i * 0.47, 1, true, { run: actor ? 0 : 1 }, false, 0, null, false, actor)
    }
    flush()
    const arms = scene.children.filter((m) => m.geometry.attributes.elbowJoint)
    assert.equal(arms.length, 1)
    const [arm] = arms
    assert.equal(arm.count, 2 * count)
    const joint = arm.geometry.attributes.elbowJoint
    for (let i = 0; i < arm.count; i++) {
      const m = joint.array.slice(i * 16, (i + 1) * 16)
      assert.ok(m.every(Number.isFinite))
      assert.ok(Math.abs(m[15] - 1) < 1e-5)
    }
    assert.ok(arm.customDepthMaterial)
    const legs = scene.children.filter((m) => m.geometry.attributes.thighJoint)
    assert.equal(legs.length, 1)
    const [leg] = legs
    assert.equal(leg.count, 2 * count)
    assert.ok(leg.geometry.attributes.thighJoint.array.every(Number.isFinite))
    assert.ok(leg.geometry.attributes.thighJoint.array[15] > 0.99)
    assert.ok(leg.customDepthMaterial)
  }
})

test('桌面和竖屏默认跟随视距启用细分面部，临界处有回差，远处回收精度', async () => {
  const { batch } = await import('./geometry.js')
  const { Scene, PerspectiveCamera } = await import('three')
  const scene = new Scene(),
    camera = new PerspectiveCamera()
  const { put, flush } = batch(scene, {}, true)
  const base = humanShapes.visageM
  const at = (z) => {
    camera.position.z = z
    put('visageM', 0, 0, 0, 1, 1, 1, 0)
    flush(camera)
    return scene.children[0].geometry
  }
  assert.equal(at(7), base)
  const near = at(5.01)
  assert.ok(near.index.count > base.index.count)
  assert.equal(at(3.58), near)
  assert.equal(at(5.9), near)
  assert.equal(at(6.4), base)
  assert.equal(at(5.9), base)
})
