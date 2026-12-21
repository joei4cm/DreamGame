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
