import test from 'node:test'
import assert from 'node:assert/strict'
import { person } from './models.js'
import { humanShapes } from './humanSculpt.js'
import { getMotion } from './motion.js'
import { joint, footPose } from './humanPose.js'

test('人物材质的曲面顶点、法线、颜色与索引有效', () => {
  for (const [type, g] of Object.entries(humanShapes)) {
    for (const key of ['position', 'normal', 'color']) {
      assert.equal(g.attributes[key].count, g.attributes.position.count, type)
      assert.ok(g.attributes[key].array.every(Number.isFinite), type)
    }
    assert.ok(
      g.index.array.every((k) => k < g.attributes.position.count),
      type,
    )
  }
})
test('生活手势、扣枪、翻越和跌坐不生成退化部件', () => {
  const g = { block: {} }
  const gestures = ['wave', 'talk', 'read', 'carry', 'shiver', 'work', 'skate', 'eat', 'fear']
  for (let i = 0; i < 36; i++) {
    const m = getMotion(g)
    m.vault = i < 9 ? { side: i % 2 ? 1 : -1, phase: i / 8, reach: 1 - i / 4, height: 0.92 } : null
    m.height = i < 9 ? 0.63 * Math.sin((Math.PI * i) / 8) : 0
    g.arms = {
      long: i % 2,
      drawn: i >= 9 && i < 20,
      pitch: Math.cos(i),
      down: i === 20,
      vest: i % 3 === 0,
      reload: 0.4,
    }
    const emit = (type, ...args) => {
      assert.ok(args.every(Number.isFinite), type)
      assert.ok(
        args.slice(3, 6).every((v) => v > 0),
        type,
      )
    }
    person(
      emit,
      1,
      -1,
      0.5,
      i % 7,
      0.42 * i,
      i,
      true,
      { run: 0.7, gesture: gestures[i % 9] },
      i % 2,
      i,
      null,
      false,
      g,
    )
  }
})
test('双骨骼约束维持肘腕长度，行走足底始终在路面上方', () => {
  const shoulder = [0.18, 1.34, 0],
    wrist = [0.08, 1.2, 0.45]
  const elbow = joint(shoulder, wrist, [1, -1, 0], 0.29)
  for (const q of [shoulder, wrist]) {
    assert.ok(Math.abs(Math.hypot(...elbow.map((v, i) => v - q[i])) - 0.29) < 0.00001)
  }
  for (let i = 0; i < 60; i++)
    for (const side of [-1, 1]) {
      const pose = footPose(side, i * 0.13, 1, i / 60, 0, false, null, 0, false, 0)
      assert.ok(pose.heel[1] >= 0)
    }
})

test('近景头部保留眼球、眼睑和下颌形变，表情不影响肤色', () => {
  for (const key of ['visageM', 'visageMature', 'visageF', 'visageElder']) {
    const { attributes: a } = humanShapes[key]
    for (const attr of ['rest', 'cells', 'delta']) {
      assert.equal(a[attr].count, a.position.count)
      assert.ok(a[attr].array.every(Number.isFinite))
    }
    let eyes = 0,
      lids = 0,
      jaw = 0
    for (let i = 0; i < a.position.count; i++) {
      if (a.cells.getX(i)) eyes++
      else if (Math.abs(a.delta.getY(i)) > 0.001) {
        if (a.rest.getY(i) > -0.27) lids++
        else jaw++
      }
    }
    assert.ok(eyes && lids && jaw, key)
  }
  function signal(time, gesture) {
    let tint
    person(
      (type, ...a) => {
        if (type === 'visageM') tint = a[6]
      },
      0,
      0,
      0,
      0,
      0,
      time,
      true,
      { gesture, run: 0 },
    )
    return tint
  }
  const idle = signal(0, ''),
    blink = signal(1.57, ''),
    talk = signal(0, 'talk')
  assert.equal(idle >> 8, 0)
  assert.ok(blink >> 16)
  assert.equal(blink & 65535, idle)
  assert.equal(talk & 0xff00ff, idle)
  assert.ok(talk >> 8)
})
