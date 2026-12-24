import { controls, dash, intercept, shelter, startRoad } from './raidStreet.js'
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
  Object.assign(g, { x: 30, z: -40 })
  shelter(g, s)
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

test('主驾驶同时按方向和油门，松手或刹车减速，等待油门期间不会丢目标', () => {
  const g = open(),
    s = setup(g)
  startRoad(g, s, true)
  const start = { x: g.x, z: g.z, angle: g.angle }
  const touches = new Map([
    ['w', 2],
    ['a', 4],
  ])
  const keys = new Set()
  for (let i = 0; i < 50; i++) driveScene(g, s, 0.025, {})
  assert.equal(s.progress, 0)
  assert.equal(g.x, start.x)
  for (let i = 0; i < 28; i++) driveScene(g, s, 0.025, controls(keys, touches))
  assert.ok(g.x > start.x + 1)
  assert.ok(g.angle > start.angle + 0.2)
  assert.ok(g.speed > 3)
  touches.clear()
  keys.add(' ')
  for (let i = 0; i < 25; i++) driveScene(g, s, 0.025, controls(keys, touches))
  assert.equal(g.speed, 0)
  assert.equal(controls(new Set(['arrowdown']), touches).gas, -1)
})

test('手动跟车在城市路网上转过两个左弯，经物理油门、转向和刹车完成追捕', () => {
  const g = open(),
    s = setup(g)
  startRoad(g, s, true)
  let north = false
  // A test driver only sees the suspect, road coordinates and danger lamps.
  for (let k = 0; k < 1200 && s.phase === 'road'; k++) {
    let heading =
      g.x < 70 && g.z > -8
        ? Math.atan2(13, -g.z)
        : g.z > -31
          ? Math.atan2(78 - g.x, -12)
          : Math.atan2(-13, -40 - g.z)
    if (s.alert && g.x < 66)
      heading = Math.atan2(
        Math.sign(Math.sin(heading)) * 9,
        -g.z + (g.z > -15 ? 0 : -40) + (g.z > -15 ? -1 : 1) * s.aim * 3,
      )
    const turn = Math.max(
      -1,
      Math.min(1, -Math.atan2(Math.sin(heading - g.angle), Math.cos(heading - g.angle)) * 2.5),
    )
    const gap = Math.hypot(g.x - s.car.x, g.z - s.car.z)
    driveScene(g, s, 0.025, { gas: gap > 9 ? 1 : 0.47, turn, brake: gap < 7.5 })
    if (g.x > 70 && g.z < -24) north = true
  }
  assert.ok(north)
  assert.equal(s.phase, 'stand')
  assert.equal(s.volley, 3)
  assert.equal(s.damage, 0)
})

test('左右冲刺会暴露，命中点由油桶、车身、水泥墩实际几何决定，探身后可以还击', () => {
  for (const side of [-1, 0, 1]) {
    const g = open(),
      s = setup(g)
    Object.assign(g, { x: 30, z: -40 })
    Object.assign(s, { turn: 0, phase: 'fight' })
    shelter(g, s)
    if (side) {
      s.clock = 3.1
      dash(s, side)
      fire(g, s, 0)
      assert.equal(s.rounds, 4)
      fight(g, s, 0.25)
      assert.equal(s.health, 2)
      fight(g, s, 1.65)
      assert.ok(s.cover)
    } else s.cover = true
    assert.equal(s.slot, 1 + side)
    assert.ok(!s.dash)
    const hp = s.health
    const wall = s.walls[s.slot]
    for (let i = 0; i < 2; i++) {
      fight(g, s, 3.4)
      assert.equal(s.health, hp)
      const p = g.traces.at(-1)
      assert.ok(Math.abs(p.z - wall.z) <= wall.d + 0.001)
      assert.ok(p.y <= wall.h)
    }
    s.cover = false
    fight(g, s, 0.3)
    fire(g, s, 1)
    assert.equal(s.actors[1].hp, 1)
  }
  assert.equal(intercept([], { x: 1, y: 1, z: 1 }, { x: 0, y: 0, z: 0 }), undefined)
})
