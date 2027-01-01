import test from 'node:test'
import assert from 'node:assert/strict'
import { begin, route, follow, changeSeat } from './town.js'
import { startRoam, initGear } from './garage.js'
import { streetBoard } from './streetStories.js'
import { recordStreet, tapeTitle, dedications } from './cassette.js'
import { history } from './residents.js'
import { decodeBytes } from './bytes.js'

function tapeRun() {
  let g = begin(1),
    actions,
    target,
    sounds
  startRoam(g)
  initGear(g)
  const play = (clips) => {
    sounds = clips.map((c) => c.id)
  }
  const desk = {
    stop() {},
    message() {},
    popup: (name, text, a) => (actions = a),
    navigate: (p) => (target = p),
    play,
  }
  const choose = (s) => {
    const v = actions.find(([n]) => n.includes(s))
    assert.ok(v, s)
    return v[1]()
  }
  const open = () => {
    streetBoard(g, desk)
    choose(tapeTitle)
  }
  const tick = (n, moved = false) => {
    while (n-- > 0) recordStreet(g, 0.025, moved, play)
  }
  open()
  choose('装入')
  function walk(name) {
    open()
    choose(name)
    const path = route(g, target)
    for (let n = 0; n < 1200 && path.length; n++) follow(g, path, target, 0.025)
    assert.ok(
      Math.hypot(g.x - target.x, g.z - target.z) < 6,
      JSON.stringify([g.x, g.z, target, path.slice(0, 2)]),
    )
    tick(80)
  }
  return {
    get g() {
      return g
    },
    get sounds() {
      return sounds
    },
    open,
    choose,
    tick,
    walk,
    reload: () => (g = structuredClone(g)),
  }
}

test('收音须在街上站定，行走、暂停、进店和追捕会中断，旧进度不会重复收音', () => {
  const run = tapeRun(),
    g = run.g
  run.tick(100)
  assert.equal(g.tape.clips.length, 0)
  g.drive = false
  run.tick(60)
  run.tick(1, true)
  run.tick(21)
  assert.equal(g.tape.clips.length, 0)
  for (const k of ['heat', 'inside', 'drive']) {
    g[k] = 1
    run.tick(2)
    g[k] = 0
    run.tick(64)
    assert.equal(g.tape.clips.length, 0)
  }
  run.open()
  run.choose('暂停')
  run.tick(100)
  assert.equal(g.tape.clips.length, 0)
  run.open()
  run.choose('继续')
  run.tick(180)
  assert.deepEqual(
    g.tape.clips.map((c) => c.id),
    [0],
  )
})
for (const family of [true, false])
  test('沿街导航、读档、回放与一次性结局 ' + (family ? '亲人' : '广播'), () => {
    const run = tapeRun()
    assert.ok(changeSeat(run.g))
    run.tick(80)
    run.reload()
    for (const s of family ? ['电话铃', '站台汽笛'] : ['站台汽笛', '电话铃']) run.walk(s)
    run.open()
    run.choose('回放')
    assert.deepEqual(run.sounds, family ? [0, 1, 2] : [0, 2, 1])
    const { g } = run,
      rep = g.rep,
      brew = g.gear.items.brew
    run.choose(family ? '寄给弟弟' : '交给电台')
    run.reload()
    run.open()
    run.choose('回放')
    assert.equal(run.g.rep, rep + (family ? 0 : 3))
    assert.equal(run.g.gear.items.brew, brew + (family ? 1 : 0))
    assert.equal(history(run.g, 2).log.filter((row) => row.kind === tapeTitle).length, 1)
    assert.equal(run.g.tape.ending, family ? 0 : 1)
    assert.ok(!run.g.tape.armed)
    assert.equal(dedications(run.g), false)
    run.g.minutes += 1440
    assert.equal(dedications(run.g), !family)
  })
test('二进制模型数据按字节保留，包括最高位与尾部补齐', () => {
  for (const n of [1, 2, 3, 1001]) {
    const bytes = Uint8Array.from({ length: n }, (_, i) => 255 - (i % 256))
    assert.deepEqual(decodeBytes(Buffer.from(bytes).toString('base64')), bytes)
  }
})
