import { test } from 'node:test'
import assert from 'node:assert/strict'
import { begin, route, follow, update, walkable } from './town.js'
import { grantItem, initGear, owned, startRoam } from './garage.js'
import { history } from './residents.js'
import { endChase } from './safety.js'
import { noirActive, noirBoard, noirCar, noirHint, noirNearby, noirTarget, noirTick } from './noir.js'

function city() {
  const g = begin(1)
  startRoam(g)
  initGear(g)
  return g
}
function play(g) {
  let buttons = [],
    body = '',
    goal
  const ui = {
    stop() {
      goal = null
    },
    navigate(p) {
      goal = p
      assert.deepEqual(p, noirTarget(g))
      assert.ok(!p.manual)
    },
    popup(title, text, list) {
      body = text
      buttons = list
    },
    message(s) {
      body = s
    },
  }
  function open() {
    noirBoard(g, ui)
  }
  function pick(str) {
    const hit = buttons.find(([label]) => label.includes(str))
    assert.ok(hit, str + ': ' + buttons.map((b) => b[0]).join('/'))
    buttons = []
    hit[1]()
  }
  function arrive() {
    assert.ok(goal)
    const path = route(g, goal)
    for (let i = 0; i < 2400 && !noirNearby(g); i++) follow(g, path, goal, 0.025)
    assert.ok(noirNearby(g), [g.x, g.z, goal.name])
    open()
  }
  function papers() {
    pick('改查')
    arrive()
    pick('西行')
    pick('重新核对')
    pick('东行 · 1806')
    pick('去录像厅')
    arrive()
  }
  function decode() {
    for (const n of g.noir.signal) pick('◉  ' + n)
    assert.ok(g.noir.decoded)
    pick('去铸造车间')
    arrive()
  }
  open()
  return { open, pick, papers, arrive, decode, text: () => body }
}
test('夜班存根路线可走真实道路，错码重试、关闭对话、搁置读档都不重复收费', () => {
  const g = city()
  const a = play(g)
  a.pick('接听')
  assert.equal(owned(g, 'tape'), 1)
  a.papers()
  grantItem(g, 'cell')
  a.open()
  a.pick('装入电池')
  a.pick('◉  ' + (g.noir.signal[0] === 1 ? 2 : 1))
  a.pick('重新对齐')
  a.pick('搁置')
  assert.ok(!noirActive(g))
  const h = structuredClone(g)
  const b = play(h)
  b.pick('继续调查')
  b.open()
  assert.equal(owned(h, 'cell'), 0)
  b.decode()
  b.pick('随车工具')
  assert.equal(owned(h, 'wrench'), 0)
  assert.equal(owned(h, 'tape'), 0)
  assert.equal(h.cash, 86)
  assert.equal(h.noir.end, 0)
  assert.ok(!noirActive(h))
  b.open()
  assert.equal(h.cash, 86)
  assert.match(b.text(), /第九个工号/)
  assert.match(history(h, 1).log[0].text, /第九个工号/)
})
test('尾随受距离、下车和追捕限制，沿两处弯道跟车可集齐双证', () => {
  const g = city(),
    a = play(g)
  a.pick('接听')
  a.pick('跟踪')
  assert.ok(noirTarget(g).manual)
  for (let i = 0; i < 240; i++) noirTick(g, 0.05)
  assert.equal(g.noir.phase, 'lost')
  for (const test of [{ drive: false }, { heat: 1 }]) {
    a.open()
    a.pick('跟踪')
    Object.assign(g, test)
    noirTick(g, 0.05)
    assert.equal(g.noir.phase, 'lost')
    Object.assign(g, { drive: true, heat: 0 })
  }
  a.open()
  a.pick('跟踪')
  // Keep the turf and roadside furniture but isolate the pursuit from
  // ordinary traffic. Use analog driving inputs rather than moving the car.
  g.people = []
  g.traffic = []
  for (let i = 0; i < 1400 && noirCar(g); i++) {
    const p = noirCar(g)
    assert.ok(walkable(p.x, p.z, true))
    assert.ok(noirHint(g))
    const angle = Math.atan2(p.x - g.x, p.z - g.z) - g.angle
    const gap = Math.hypot(p.x - g.x, p.z - g.z)
    const axis = (x) => Math.min(1, Math.max(-1, x))
    const turn = axis(-Math.atan2(Math.sin(angle), Math.cos(angle)) * 1.8)
    const gas = axis((gap - 9) * 0.48 - g.speed * 0.26)
    update(g, 0, 0, 0.025, false, { gas, turn })
    noirTick(g, 0.025)
  }
  assert.equal(g.noir.phase, 'deck')
  a.open()
  a.pick('补查')
  a.arrive()
  a.pick('东行 · 1806')
  a.pick('去录像厅')
  a.arrive()
  a.pick('买电池')
  a.decode()
  a.pick('交两份')
  assert.equal(g.noir.end, 2)
  assert.equal(g.cash, 125)
  assert.equal(g.block.paper[0].text, history(g, 0).log[0].text)
})
test('零元通关可借电，救援超时或受损能从车间重试', () => {
  const g = city(),
    a = play(g)
  g.cash = 0
  a.pick('接听')
  a.papers()
  a.pick('手摇')
  a.pick('倒带')
  a.decode()
  function start() {
    a.pick('开车送')
    a.pick('发车')
    assert.ok(noirTarget(g).manual)
  }
  start()
  noirTick(g, 46)
  assert.equal(g.noir.phase, 'retry')
  a.open()
  start()
  g.condition -= 16
  noirTick(g, 0.1)
  assert.equal(g.noir.phase, 'retry')
  a.open()
  start()
  const p = noirTarget(g)
  Object.assign(g, { x: p.x, z: p.z })
  noirTick(g, 0.1)
  assert.equal(g.cash, 68)
  assert.equal(g.noir.end, 1)
})
test('交出磁带后赃款被冻结，街坊会记住，投案不会兑现', () => {
  const g = city(),
    a = play(g)
  a.pick('接听')
  a.papers()
  a.pick('买电池')
  a.decode()
  a.pick('收钱')
  assert.equal(g.heat, 2)
  assert.equal(g.patrol.loot, 118)
  assert.match(history(g, 1).upset, /绕道走/)
  assert.equal(g.cash, 37)
  endChase(g, true)
  a.open()
  assert.equal(g.cash, 0)
  assert.equal(g.noir.end, 3)
})
