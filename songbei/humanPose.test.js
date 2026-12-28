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
  assert.equal((idle >> 8) & 0x1fff, 0)
  assert.ok(((blink >> 16) & 31) > 25)
  assert.equal(blink & 0xe0ffff, idle & 0xe0ffff)
  assert.equal(talk & 0xff00ff, idle & 0xff00ff)
  assert.notEqual(Math.floor(blink / 16777216), Math.floor(idle / 16777216))
  assert.ok((talk >> 8) & 63)
})

// Check the final render transforms rather than just the animation curves.
function skeleton(actor, time = 2, step = 0, pace = 0) {
  const parts = []
  person(
    (name, ...v) => {
      assert.ok(v.every(Number.isFinite), name)
      parts.push({ name, x: v[0], y: v[1], z: v[2], yaw: v[7], pitch: v[9] })
    },
    0,
    0,
    0,
    0,
    step,
    time,
    true,
    pace,
    false,
    0,
    null,
    false,
    actor,
  )
  return (name) => parts.find((p) => p.name === name)
}

test('左右撑墙时手掌锁住墙顶，过墙双脚抬离墙面', () => {
  for (const side of [-1, 1]) {
    for (const f of [0.45, 0.5, 0.55]) {
      const g = { block: {} },
        m = getMotion(g)
      m.vault = { side, phase: f, reach: 1.16 * Math.cos(Math.PI * f), height: 0.92 }
      m.height = 0.706 * Math.sin(f * Math.PI) ** 1.17
      const joint = skeleton(g)
      const palm = joint(side === 1 ? 'spreadL' : 'spreadR')
      assert.ok(Math.abs(palm.z - m.vault.reach) < 0.025)
      assert.ok(Math.abs(palm.y - 0.92) < 0.06)
      assert.ok(joint('boot').y > 0.92)
    }
  }
})

test('直拳、后手和摆拳的前伸与命中帧对齐，起手和收拳均回防', () => {
  for (const move of ['jab', 'cross', 'hook']) {
    for (const side of [-1, 1]) {
      const glove = (phase) => skeleton({ brawl: { move, phase, side } })(side === 1 ? 'fistL' : 'fistR')
      assert.ok(glove(0.45).z > glove(0).z + 0.43)
      assert.ok(glove(0.45).y > 1.36)
      assert.ok(Math.abs(glove(0).z - glove(1).z) < 0.015)
    }
  }
})

test('抽枪、后坐、回正同一套连续姿态，收枪不遗留枪口', () => {
  const actor = { block: {}, arms: { drawn: true } }
  const barrel = (t) => skeleton(actor, t)('gripL')
  const start = barrel(2),
    aim = barrel(2.4)
  assert.ok(aim.y > start.y + 0.26)
  actor.arms.kick = 0.8
  const peak = barrel(2.44)
  assert.ok(peak.z < aim.z - 0.04)
  actor.arms.kick = 0
  assert.ok(Math.abs(barrel(2.6).z - aim.z) < 0.005)
  actor.arms.drawn = false
  assert.equal(barrel(3), undefined)
})

test('跨入驾驶室两足分时抬起，坐定脚跟不低于底盘', () => {
  const floor = (side, phase, height) =>
    footPose(side, 0, 0, 0, 0, false, null, 0, false, 0, null, null, { side: 1, phase, height }).heel[1]
  assert.ok(floor(-1, 0.45, 0.45) > floor(1, 0.45, 0.45) + 0.19)
  for (const side of [-1, 1]) {
    assert.ok(floor(side, 0.65, 0.45) > 0.3)
    assert.ok(floor(side, 1, 0.45) >= 0.29)
    assert.ok(floor(side, 1, 0.99) >= 0.43)
  }
})

test('不同脸型保留眼位，近景肌肉和对话表情随时间变化', () => {
  const keys = ['visageLean', 'visageRound', 'visageMature', 'visageSilver', 'visageBelle']
  for (const key of keys) {
    const a = humanShapes[key].attributes
    for (const name of ['alarmed', 'relief', 'rounded']) {
      assert.equal(a[name].count, a.position.count)
      assert.ok(a[name].array.some((x) => Math.abs(x) > 0.001))
    }
  }
  const lean = humanShapes.visageLean.attributes,
    wide = humanShapes.visageRound.attributes
  // Each face has its own triangle indices. Compare the same anatomical slab.
  function jawRadius({ position: p, cells }) {
    let w = 0
    for (let i = 0; i < p.count; i++) {
      if (!cells.getX(i) && Math.abs(p.getY(i) - 1.55) < 0.01 && p.getZ(i) > 0)
        w = Math.max(w, Math.abs(p.getX(i)))
    }
    return w
  }
  assert.ok(jawRadius(wide) > jawRadius(lean) + 0.004)
  const codes = []
  for (const mood of [0, 2, 3, 4]) {
    person(
      (type, ...a) => {
        if (type.startsWith('visage')) codes.push((a[6] & 255) >> 5)
      },
      0,
      0,
      0,
      3,
      0,
      2,
      true,
      { run: 0, acting: { mood, speaking: true, look: -2 } },
      false,
      9,
    )
  }
  assert.deepEqual(codes, [0, 2, 3, 4])
})

test('证人举起磁带时，卷轴间距不变，磁带跟着左手靠近镜头', () => {
  const at = (present) => {
    const spools = []
    let palm
    person(
      (type, x, y, z, w, h, d, color) => {
        if (type === 'wheel' && color === 0xe6d8bd) spools.push([x, y, z])
        if (type === 'gripL') palm = [x, y, z]
      },
      0,
      0,
      0,
      3,
      0,
      2,
      true,
      { run: 0, acting: { object: 'tape', present } },
      false,
      9,
    )
    assert.equal(spools.length, 2)
    const [a, b] = spools
    const distance = (v, u) => Math.hypot(...v.map((x, i) => x - u[i]))
    return {
      width: distance(a, b),
      reach: distance(
        a.map((x, i) => (x + b[i]) / 2),
        palm,
      ),
      palm,
    }
  }
  const down = at(0),
    up = at(1)
  assert.ok(up.palm[1] - down.palm[1] > 0.21)
  assert.ok(up.palm[2] - down.palm[2] > 0.1)
  assert.ok(Math.abs(up.width - down.width) < 1e-5)
  assert.ok(Math.abs(up.reach - down.reach) < 0.005)
})
