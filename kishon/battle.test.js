import test from 'node:test'
import assert from 'node:assert/strict'
import { create, tick, command, flag, rally, dodge, troop, blowHorn } from './battle.js'
import { metres, mobility, river } from './terrain.js'
import { model } from './models.js'
import { chapters } from './chapters.js'
import { recorder } from './replay.js'
const advance = (g, n) => {
  for (let i = 0; i < n * 25 && g.winner === null; i++) tick(g, 0.04)
}
test('双方选边、三场战役能完成，终局锁定结果', () => {
  for (let side = 0; side < 2; side++)
    for (let c = 0; c < 3; c++) {
      const g = create(side, () => 0.4, c)
      const u = g.units.find((u) => u.s === side),
        v = g.units.find((u) => u.s !== side)
      const old = v.order
      command(g, [u.id, v.id], { type: 'hold' })
      assert.equal(u.order.type, 'hold')
      assert.equal(v.order, old)
      command(g, [u.id], null)
      advance(g, 145)
      assert.ok(g.winner !== null)
      const time = g.time
      tick(g, 0.05)
      assert.equal(g.time, time)
    }
})
test('雨涨、夜袭与勇士对阵分别触发', () => {
  const g = create(0, () => 0)
  advance(g, 21)
  assert.equal(g.flood, 1)
  const night = create(0, () => 0, 1)
  advance(night, 8)
  assert(night.signal)
  assert.equal(night.flood, 0)
  assert(night.units.some((u) => u.stun > 0))
  const duel = create(0, () => 0, 2)
  const x = duel.units[1].x
  advance(duel, 1)
  assert.equal(duel.units[1].x, x)
  advance(duel, 20)
  assert(!duel.duel)
})
test('占领必须守旗，守军出现会打断进度', () => {
  const g = create(0)
  for (const u of g.units) {
    u.stun = 30
    u.x = 0
  }
  Object.assign(g.units[0], flag(1))
  advance(g, 5)
  assert.equal(g.winner, null)
  Object.assign(
    g.units.find((u) => u.s === 1),
    flag(1),
  )
  advance(g, 6)
  assert.equal(g.capture[0], 0)
  g.units.find((u) => u.s === 1).x = 0
  advance(g, 9)
  assert.equal(g.winner, 0)
})

test('三地采样独立，河水上涨主要阻碍战车', () => {
  assert.deepEqual(
    [0, 1, 2].map((i) => metres(i, 0, 0)),
    [52, 42, 266],
  )
  for (const i of [0, 1, 2]) assert(metres(i, 22, 0) > metres(i, 0, 0))
  const speed = (k, f, x = river(0, 0)) => mobility(0, x, 0, 0, 1, k, f)
  assert(speed('cart', 1) < speed('cart', 0) * 0.2)
  assert(speed('cart', 1) < speed('spear', 1))
  assert.equal(speed('cart', 0, 20), speed('cart', 1, 20))
})
test('每章依序触发三个事件，引用包含出处且不会重复', () => {
  for (const i of [0, 1, 2]) {
    const g = create(0, () => 0.5, i)
    advance(g, 130)
    assert.deepEqual(
      g.events.map((e) => e.id),
      [0, 1, 2],
    )
    for (const e of g.events) assert(e.ref.includes(':') && e.quote.length > 5)
    assert(chapters[i].after[1].includes(':') && chapters[i].before[1].includes(':'))
    assert.equal(g.winner, 0)
  }
})
test('夜袭避开火把可保存兵力，振军缩短眩晕且有冷却', () => {
  const night = create(1, () => 0, 1)
  const remote = night.units.at(-1)
  remote.x = 33
  advance(night, 7.1)
  assert(!remote.panic)
  const near = night.units.find((u) => u.panic)
  const before = near.stun
  assert(rally(night))
  assert(near.stun < before)
  assert(!rally(night))
  assert(night.ability[1] > night.fervor[1])
})
test('飞石在途才可闪避，改变勇士对阵，反事实结局不误引经文', () => {
  for (const evade of [false, true]) {
    const g = create(1, () => 0, 2)
    assert(!rally(g) && !dodge(g))
    advance(g, 4)
    assert.equal(g.units[0].stones, 4)
    if (evade) {
      assert(dodge(g))
      assert(!dodge(g))
    }
    advance(g, 5)
    assert(!g.duel)
    assert.equal(g.units[0].hp === 0, evade)
    assert.equal(g.events[2].quote.includes('胜了那非利士人'), !evade)
  }
})
test('对手阵营可以通过调度、闪避和振军在三场战役取胜', () => {
  for (let i = 0; i < 3; i++) {
    const g = create(1, () => 0.4, i)
    if (i === 1)
      command(
        g,
        g.units.map((u) => u.id),
        { type: 'move', ...flag(0), raid: true },
      )
    for (let j = 0; j < 3000 && g.winner === null; j++) {
      if (i === 2 && g.arrows.some((a) => g.time - a.time > 0.35)) dodge(g)
      if (g.time > 4) rally(g)
      tick(g, 0.04)
    }
    assert.equal(g.winner, 1, chapters[i].title)
  }
})
test('兵模、双马车和军旗均提供完整顶点属性与关节', () => {
  for (const k of [...Object.keys(troop), 'standard'])
    for (const low of [true, false]) {
      const mesh = model(k, 1, false, low)
      const { color, position, joint } = mesh.attributes
      assert.equal(color.count, position.count)
      assert.equal(joint.count, position.count)
      assert(joint.array.some((n) => n !== 0))
      assert(position.array.every(Number.isFinite))
      mesh.dispose()
    }
})

test('提前吹角只触发一次，四秒后溃退，手动指令受阵营限制', () => {
  const g = create(0, () => 0.5, 1)
  assert(!blowHorn(g))
  advance(g, 5)
  assert(blowHorn(g))
  assert(!blowHorn(g))
  advance(g, 0.2)
  assert(g.signal)
  assert(g.events[1].time < 5.1)
  assert(!blowHorn(g))
  advance(g, 4)
  assert.equal(g.events.length, 3)
  const red = create(1, () => 0.5, 1)
  advance(red, 5)
  assert(!blowHorn(red))
})
test('战况回放能回看不同时间点，不改变战果与单位位置', () => {
  for (const chapter of [0, 1, 2]) {
    const g = create(0, () => 0.3, chapter),
      tape = recorder()
    tape.record(g)
    while (g.winner === null && g.time < 125) {
      tick(g, 0.04)
      tape.record(g)
    }
    assert.equal(tape.clips(g).length, 2)
    const result = structuredClone(g)
    assert(tape.sample(8).signal === (chapter !== 0))
    assert.equal(tape.sample(0).signal, false)
    for (const clip of tape.clips(g)) {
      const frame = tape.sample(clip.start)
      assert.notEqual(frame.units[0], g.units[0])
      assert(frame.units.every((u) => Number.isFinite(u.x + u.z)))
      assert(clip.end > clip.start)
    }
    assert.deepEqual(g, result)
  }
})
