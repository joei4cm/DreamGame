import test from 'node:test'
import assert from 'node:assert/strict'
import { chapters, campaignOrder } from './chapters.js'
import { create, tick, troop } from './battle.js'
import { stepCampaign } from './campaign.js'
import { height, metres, mobility, river } from './terrain.js'

test('七卷顺序覆盖每个独立战场，单位与经文可查', () => {
  assert.equal(chapters.length, 27)
  assert.equal(new Set(campaignOrder.map((id) => chapters[id].era)).size, 7)
  assert.deepEqual(
    campaignOrder.slice().sort((a, b) => a - b),
    chapters.map((_, i) => i),
  )
  const signatures = new Set()
  for (const [i, c] of chapters.entries()) {
    assert.ok(c.unit > 0)
    assert.ok(c.events.every(([, , quote, ref]) => quote.length > 5 && ref.includes(':')))
    if (i >= 3) {
      assert.equal(c.ranks.length, 2)
      for (const kinds of c.ranks) assert.ok(kinds.length === 6 && kinds.every((k) => troop[k]))
      assert.ok(c.objective.every((s) => s.length))
    }
    const profile = []
    for (const x of [-37, -12, 0, 11, 37])
      for (const z of [-21, 8, 21]) {
        assert.ok(Number.isFinite(height(i, x, z)))
        profile.push(metres(i, x, z))
      }
    signatures.add(profile.join(','))
  }
  assert.equal(signatures.size, chapters.length)
  assert.ok(
    mobility(9, river(9, 11), 11, 1, 0, 'cart', 0) > mobility(9, river(9, 0), 0, 1, 0, 'cart', 0),
  )
})

test('扩展战役双方即时战略开局，触发两次变局，包含征募与真实地形', () => {
  for (let i = 3; i < chapters.length; i++)
    for (const side of [0, 1]) {
      const g = create(side, () => 0.4, i, { difficulty: 1 })
      for (let n = 0; n < 270; n++) tick(g, 0.1)
      assert.deepEqual(
        g.events.map((e) => e.id),
        [0, 1, 2],
        chapters[i].title,
      )
      assert.ok(g.mission.status)
      assert.ok(g.units.every((u) => Number.isFinite(u.x + u.z + u.hp)))
      assert.ok(g.stores.length === 2)
    }
})

const handlers = { event() {}, effect() {}, hurt() {} }
const park = (g, s, i) => {
  const { x, z } = g.mission.zones[i]
  Object.assign(g.units[s * 6 + i], { x, z, order: { type: 'hold' } })
}
function setup(id) {
  const g = create(0, () => 0.4, id, { difficulty: 1 })
  for (const u of g.units) Object.assign(u, { x: u.s ? 34 : -34, z: 0 })
  return g
}
function step(g, n) {
  for (let i = 0; i < n && g.winner === null; i++) {
    g.time++
    stepCampaign(g, 1, handlers)
  }
}
test('防守、争夺与救援判定，先守后圈不能倒置完成任务', () => {
  const d = setup(4)
  park(d, 1, 0)
  step(d, 22)
  park(d, 0, 0)
  step(d, 1)
  assert.equal(d.mission.score[1], 0)
  step(d, 80)
  assert.equal(d.winner, 0)
  const lost = setup(4)
  park(lost, 1, 0)
  step(lost, 26)
  assert.equal(lost.winner, 1)
  const s = setup(9)
  park(s, 1, 0)
  park(s, 1, 1)
  step(s, 10)
  assert.equal(s.mission.score[1], 30)
  step(s, 40)
  assert.equal(s.winner, 1)
  const r = setup(3)
  park(r, 0, 1)
  step(r, 40)
  assert.equal(r.mission.score[1], 0)
  park(r, 0, 0)
  step(r, 30)
  assert.equal(r.winner, 0)
  const timeout = setup(3)
  step(timeout, 100)
  assert.equal(timeout.winner, 1)
})
test('诗班需坚守，双坡需齐驻，修墙可筑塔加速，饥荒影响开局', () => {
  const g = setup(19)
  park(g, 0, 0)
  g.units[0].order = null
  step(g, 24)
  assert.equal(g.mission.score[0], 0)
  g.units[0].order = { type: 'hold' }
  step(g, 40)
  assert.equal(g.winner, 0)
  const p = setup(20)
  park(p, 0, 0)
  step(p, 20)
  assert.equal(p.mission.score[0], 0)
  park(p, 0, 1)
  step(p, 30)
  assert.equal(p.winner, 0)
  const b = setup(25)
  park(b, 0, 0)
  park(b, 0, 1)
  b.sites.push({ ...b.mission.zones[0], s: 0, kind: 'tower', progress: 1, hp: 10 })
  step(b, 20)
  assert.deepEqual(b.mission.score, [40, 20])
  step(b, 20)
  assert.equal(b.winner, 0)
  const f = setup(24)
  assert.equal(f.stores[1].food - f.stores[0].food, 36)
})

test('红海开路前不计进度，连续封锁可被打断，三队过海与截断退路分别判胜', () => {
  const g = setup(26)
  park(g, 0, 0)
  step(g, 6)
  assert.equal(g.mission.score[0], 0)
  step(g, 37)
  assert.equal(g.winner, 0)
  const h = setup(26)
  park(h, 1, 0)
  step(h, 16)
  assert.equal(h.mission.score[1], 10)
  park(h, 0, 0)
  step(h, 1)
  assert.equal(h.mission.score[1], 0)
  h.units[0].x = -33
  step(h, 12)
  assert.equal(h.winner, 1)
})
