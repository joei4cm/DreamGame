import { desk } from './desk.js'
import { files } from './cases.js'
import { openCase, points } from './police.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import { begin, walkable } from './town.js'
import { initGear, startRoam } from './garage.js'
import { initArms } from './standoff.js'
import { casePlace } from './fieldCases.js'
import { pins } from './addresses.js'
import { setup, driveScene, fight, fire, outcome, canCall } from './crossfire.js'
import { threadBoard } from './thread.js'

function open() {
  const g = begin(1)
  initGear(g)
  initArms(g)
  startRoam(g)
  return g
}
test('证物都在可以走近的街边。手动驾驶任务不生成路边操作台', () => {
  const g = open()
  for (const [key, phase, i, kind] of [
    ['noir', 'diner', 8, 'tape'],
    ['noir', 'deck', 1, 'tape'],
    ['noir', 'works', 7, 'switch'],
    ['noir', 'archive', 12, 'register'],
    ['series', 'station', 5, 'register'],
    ['series', 'film', 8, 'film'],
    ['series', 'witness', 11, 'register'],
    ['series', 'house', 0, 'screen'],
    ['echo', 0, 9, 'phone'],
    ['echo', 1, 1, 'tape'],
    ['echo', 2, 5, 'register'],
    ['echo', 3, 9, 'phone'],
  ]) {
    g[key] = { phase, site: phase }
    const p = casePlace(g, key, pins[i])
    assert.equal(p.kind, kind)
    assert.ok(walkable(p.x, p.z + 1.64 * p.sign), p.name)
  }
  assert.equal(casePlace(g, 'noir', { manual: true }), null)
})
test('套牌车沿街穿过两个弯。换道躲过三次齐射，停在枪手前方', () => {
  const g = open(),
    s = setup(g)
  s.phase = 'road'
  for (let n = 0; n < 1000 && s.phase === 'road'; n++) {
    if (s.alert) s.lane = -s.aim
    driveScene(g, s, 0.025)
    assert.equal(g.x, g.car.x)
    assert.ok(walkable(g.x, g.z, true))
  }
  assert.equal(s.phase, 'stand')
  assert.equal(s.volley, 3)
  assert.equal(s.damage, 0)
  assert.ok(Math.abs(g.x - 30) < 1)
  assert.ok(Math.abs(g.z + 40) < 2)
})
test('掩体阻挡射击，换弹耗时，连点不能跳过后坐力，两个目标都要解除威胁', () => {
  const g = open(),
    s = { ...setup(g), phase: 'fight', turn: 0 }
  s.cover = true
  fire(g, s, 1)
  assert.equal(s.rounds, 4)
  fight(g, s, 3.3)
  assert.equal(s.health, 3)
  s.cover = false
  fight(g, s, 3.3)
  assert.equal(s.health, 2)
  fire(g, s, 0)
  fire(g, s, 0)
  assert.equal(s.actors[0].hp, 1)
  s.reload = 1
  fight(g, s, 0.65)
  fire(g, s, 1)
  assert.equal(s.rounds, 3)
  fight(g, s, 0.4)
  assert.equal(s.rounds, 4)
  for (const i of [0, 1, 1]) {
    fire(g, s, i)
    fight(g, s, 0.34)
  }
  assert.equal(s.phase, 'box')
  assert.equal(s.rounds, 1)
})
test('分机号与独立佐证能换来劝降。重演不覆盖原结局，证人奖励只能领一次', () => {
  const g = open()
  g.echo = { end: 0, found: [0, 1, 2] }
  const s = setup(g)
  s.film = true
  assert.ok(!canCall(s))
  g.noir = { archive: true, end: 0 }
  const known = setup(g)
  assert.ok(!canCall(known))
  known.film = true
  assert.ok(canCall(known))
  assert.ok(outcome(g, known, true))
  const prior = JSON.stringify(g)
  assert.ok(!outcome(g, known, false))
  assert.equal(JSON.stringify(g), prior)
  assert.ok(g.thread.second.proven)
  let actions
  threadBoard(g, {
    stop() {},
    popup(t, b, options) {
      actions = options
    },
    interview() {},
    raid() {},
  })
  assert.ok(actions.some(([name]) => name.includes('第二辆车')))
})

test('追车一直留在危险车道会被截停', () => {
  const g = open(),
    s = setup(g)
  s.phase = 'road'
  for (let n = 0; n < 1000 && s.phase === 'road'; n++) driveScene(g, s, 0.025)
  assert.equal(s.phase, 'lost')
  assert.equal(s.damage, 2)
})

test('各值班案件的检验和追问都留在当前街景，镜头指向对应证物或证人', () => {
  for (const [id, f] of files.entries()) {
    const g = begin(0)
    openCase(g, id)
    g.duty.phase = 'scene'
    let slot, options
    const ui = desk(g, {
      inspect(_title, _body, actions, at) {
        options = actions
        slot = at
      },
      popup() {
        assert.fail(f.title)
      },
    })
    for (let i = 0; i < 5; i++) {
      const { x, z } = points(g)[i]
      Object.assign(g, { x, z, drive: false })
      ui.visit(i)
      assert.equal(slot, i)
      options[0][1]()
      assert.equal(slot, i)
      assert.ok((i < 3 ? g.duty.seen : g.duty.asked).includes(i))
    }
  }
})
