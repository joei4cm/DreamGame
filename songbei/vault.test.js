import { test } from 'node:test'
import assert from 'node:assert/strict'
import { barriers, barrierAt, skirtBarrier } from './barriers.js'
import { getMotion } from './motion.js'
import { vaultHint, vaultStep } from './vault.js'
import { begin, changeSeat, restoreStreet, route, update } from './town.js'
import { blocked, solid, taxi, walker } from './life.js'
import { alarm, pursue } from './safety.js'
import { outdoor } from './outskirts.js'
import { loadRows } from '../languages/build.mjs'

function fixture(b = barriers[0], dir = 1) {
  const g = begin(0)
  g.people = []
  g.traffic = []
  const axis = b.across ? 'z' : 'x'
  const angle = b.across ? (dir === 1 ? 0 : Math.PI) : (dir * Math.PI) / 2
  Object.assign(g, { x: b.x, z: b.z, angle })
  g[axis] -= dir * 1.05
  return { g, axis, dir, m: getMotion(g) }
}
test('20 处街边障碍均有双向碰撞、可用落点和多语言提示', () => {
  const words = new Set(loadRows('.').map((row) => row[0]))
  assert.ok(barriers.length >= 20)
  for (const b of barriers) {
    assert.ok(solid(walker(b)))
    assert.ok(solid(taxi(b)))
    for (const dir of [-1, 1]) {
      const { g, axis, m } = fixture(b, dir)
      assert.ok(!blocked(g, walker(g)), b.id)
      assert.ok(words.has(vaultHint(g)), b.id)
      for (let i = 0; i < 36; i++) vaultStep(g, 0, 0, 0.025, { jump: true })
      assert.ok((g[axis] - b[axis]) * dir > 1, b.id)
      assert.ok(outdoor(g.x, g.z) && !blocked(g, walker(g)), b.id)
      assert.equal(m.takeoff, 1)
      assert.equal(m.touchdown, 1)
      assert.equal(m.height, 0)
    }
  }
})
test('跑动遇墙停下，翻越中能读档恢复并且按住只落地一次', () => {
  const { g, m } = fixture()
  update(g, 1, 0, 0.42, false, { run: true })
  assert.ok(g.x < 8.9)
  assert.match(vaultHint(g), /矮墙/)
  update(g, 0, 0, 0.36, false, { jump: true })
  assert.ok(m.height > 0.7 && Math.abs(m.vault.reach) < 0.28)
  assert.ok(m.vault.phase > 0.41 && m.vault.phase < 0.57)
  assert.equal(changeSeat(g), false)
  const saved = JSON.parse(JSON.stringify(g))
  restoreStreet(saved)
  assert.equal(getMotion(saved).height, 0)
  assert.equal(solid(walker(saved)), false)
  update(g, 0, 0, 0.76, false, { jump: true })
  assert.equal(m.vault, null)
  assert.equal(m.takeoff, 1)
  assert.equal(m.touchdown, 1)
  assert.ok(g.x > 10)
})
test('落点被占、临时来车或转身时不能穿越障碍', () => {
  const { g, m } = fixture()
  g.angle = 0
  assert.equal(vaultHint(g), '')
  g.angle = Math.PI / 2
  const person = walker({ x: 10.51, z: -20 })
  g.people.push(person)
  assert.equal(vaultHint(g), '落点被挡')
  assert.equal(vaultStep(g, 1, 0, 0.02, { jump: true }), false)
  g.people.length = 0
  update(g, 0, 0, 0.025, false, {})
  vaultStep(g, 1, 0, 0.02, { jump: true })
  g.car = { x: 11.78, z: -20, angle: 0 }
  for (let i = 0; i < 34; i++) vaultStep(g, 0, 0, 0.025, {})
  assert.equal(m.vault, null)
  assert.equal(g.x, 8.45)
  assert.equal(blocked(g, walker(g)), '')
})
test('步行导航正确绕行，不在拐角穿墙', () => {
  const { g } = fixture()
  const target = { x: 11, z: -20 }
  const path = route(g, target)
  assert.ok(path.some((p) => Math.abs(p.z + 20) > 3))
  let u = g
  for (const node of path) {
    for (let j = 1; j <= 32; j++) {
      const x = u.x + ((node.x - u.x) * j) / 32
      const z = u.z + ((node.z - u.z) * j) / 32
      assert.ok(!solid(walker({ x, z })))
    }
    u = node
  }
  assert.deepEqual(u, target)
})
test('巡警在每处矮墙两侧追捕均能绕行', () => {
  for (const b of barriers)
    for (const dir of [1, -1]) {
      const { g: p, axis } = fixture(b, dir)
      const goal = { x: b.x, z: b.z }
      goal[axis] += dir * 1.23
      for (let j = 0; j < 128; j++) {
        const step = skirtBarrier(p, goal) || goal
        const dx = step.x - p.x,
          dz = step.z - p.z
        const k = Math.min(1, 0.21 / Math.hypot(dx, dz))
        p.x += dx * k
        p.z += dz * k
        assert.ok(!barrierAt(p.x, p.z), b.id)
        assert.ok(outdoor(p.x, p.z), b.id)
        if (Math.hypot(p.x - goal.x, p.z - goal.z) < 0.2) break
      }
      assert.ok(Math.hypot(p.x - goal.x, p.z - goal.z) < 0.2, b.id)
    }
})

test('旧档街坊停在新围栏中时恢复到空地并重新寻路', () => {
  const g = begin(0)
  const n = g.people[3]
  Object.assign(n, { x: 9.5, z: -20, path: [{ x: 10, z: -20 }] })
  restoreStreet(g)
  assert.equal(n.path, null)
  assert.equal(solid(walker(n)), false)
})

test('隔墙时巡警不能直接逮捕，绕过墙角后可继续追捕', () => {
  const { g } = fixture()
  g.x = 8.8
  alarm(g, 1, '顺走零钱')
  const officer = g.patrol
  Object.assign(officer, { x: 10.2, z: -20, cruiser: false })
  assert.equal(vaultHint(g), '落点被挡')
  let around = false
  for (let frame = 0; frame < 400 && g.patrol; frame++) {
    g.time += 0.025
    pursue(g, 0.025, outdoor)
    assert.equal(barrierAt(officer.x, officer.z), undefined)
    if (Math.abs(officer.z + 20) > 3.3) around = true
    if (!around || g.time < officer.grace) assert.equal(officer.hold, 0)
  }
  assert.ok(around)
  assert.equal(g.heat, 0)
  assert.equal(g.x, 26)
})
