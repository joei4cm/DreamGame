import { test } from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { begin, walkable } from './town.js'
import { threadBoard, threadTarget, threadNear } from './thread.js'
import { performanceAt } from './speech.js'
import { alarm, pursue } from './safety.js'
import { fight, initArms, advanceArms } from './standoff.js'
import { initGear, purchase } from './garage.js'
import { person } from './models.js'
import { loadRows } from '../languages/build.mjs'
import lines from './voices.json' with { type: 'json' }
import cues from './speech.json' with { type: 'json' }

test('三份旧卷按角色并案，异地不能直接结案，泄密影响署名，错证读档和重看均不重复发奖', () => {
  for (const [end, label] of ['自己署名', '隐去证人', '匿名寄回'].entries()) {
    let g = begin(1),
      choices = []
    const ui = {
      stop() {},
      message: assert.fail,
      navigate: (t) => assert.deepEqual(t, threadTarget(g)),
      interview() {},
      popup(h, s, rows) {
        choices = rows
      },
      open: [],
    }
    function pick(q) {
      const found = choices.find(([k]) => k.includes(q))
      assert.ok(found, q)
      choices = []
      found[1]()
    }
    const open = () => threadBoard(g, ui)
    open()
    pick('接过胶片')
    assert.ok(!choices.some(([name]) => name.includes('放映室')))
    Object.assign(g, {
      noir: { end: end === 2 ? 3 : 0 },
      series: { end: end === 1 ? 1 : 0 },
      echo: { end },
    })
    open()
    pick('去文化宫')
    assert.ok(!threadNear(g))
    const { x, z } = threadTarget(g)
    Object.assign(g, { x, z })
    open()
    pick('放大')
    pick('拨快')
    pick('重新')
    pick('拨慢')
    g = structuredClone(g)
    open()
    pick('手动')
    pick('请小周')
    pick('打开话筒')
    assert.equal(choices.length, end === 0 ? 3 : 2)
    pick(label)
    assert.equal(g.thread.errors, 1)
    assert.equal(g.thread.end, end)
    assert.equal(threadTarget(g), null)
    const prev = structuredClone(g)
    open()
    assert.deepEqual(prev, g)
  }
})
test('20 段字幕和音素帧与 MP3 齐备，闭口音和元音随时钟变化', () => {
  const subs = new Set(loadRows('.').map((row) => row[0]))
  for (const [id, [, line]] of Object.entries(lines)) {
    assert.ok(subs.has(line), id)
    const [rate, data] = cues[id]
    const size = statSync('speech/' + id + '.mp3').size
    assert.ok(Math.abs(size / 8000 - (data.length * 600) / rate) < 0.25, id)
    const seq = data.map((_, i) => performanceAt(id, (i * 600) / rate))
    assert.ok(seq.some((r) => r.jaw === 0) && seq.some((r) => r.jaw > 0.18), id)
    assert.ok(seq.every((r) => r.blink >= 0 && r.blink <= 1 && Number.isFinite(r.brow)))
    assert.equal(performanceAt(id, 100).jaw, 0)
  }
})
test('站立时双膝近直，步行动捕仍屈膝', () => {
  const pitches = []
  function pose(run, t) {
    person(
      (type, ...args) => {
        if (type === 'trouser') pitches.push(Math.abs(args[9]))
      },
      0,
      0,
      0,
      1,
      t,
      t,
      true,
      { run },
      false,
      0,
    )
  }
  for (let k = 0; k < 60; k++) pose(0, k * 0.1)
  assert.equal(pitches.length, 240)
  assert.ok(Math.max(...pitches) < 0.29, Math.max(...pitches))
  pitches.length = 0
  for (let k = 0; k < 60; k++) pose(1, k * 0.1)
  assert.ok(Math.max(...pitches) > 0.55)
})
test('一星预警不可刷新，驾车擦肩不算抓捕，原地停留仍被捕', () => {
  const g = begin(2)
  Object.assign(g, { drive: true, x: 0, z: 0 })
  alarm(g, 1, '交通事故')
  const until = g.patrol.grace
  for (let i = 0; i < 175; i++) {
    g.time += 0.05
    g.x += 0.3
    Object.assign(g.patrol, { x: g.x - 4, z: 0 })
    pursue(g, 0.05, () => true)
    assert.equal(g.patrol.hold, 0)
  }
  alarm(g, 1, '交通事故')
  assert.equal(g.patrol.grace, until)
  for (let i = 0; i < 90 && g.patrol; i++) {
    g.time += 0.05
    pursue(g, 0.05, () => true)
  }
  assert.equal(g.heat, 0)
})
test('双管逐发装填，装入一发即可打断，换枪不复制备弹', () => {
  const g = begin(2)
  g.cash = 100
  initGear(g)
  initArms(g)
  assert.ok(purchase(g, 'coach'))
  const doAction = (k) => fight(g, k, walkable)
  doAction('draw')
  doAction('swap')
  g.arms.clips.coach = 0
  doAction('reload')
  g.time += 0.92
  advanceArms(g, 0.92, walkable)
  assert.equal(g.arms.clips.coach, 1)
  assert.equal(g.arms.reserve, 15)
  doAction('fire')
  assert.equal(g.arms.loadUntil, 0)
  assert.equal(g.arms.clips.coach, 0)
  doAction('reload')
  doAction('swap')
  assert.equal(g.gear.wear.weapon, 'pistol')
  assert.equal(g.arms.loadUntil, 0)
  assert.equal(g.arms.reserve, 15)
})
