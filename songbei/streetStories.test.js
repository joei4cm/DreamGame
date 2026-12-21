import { test } from 'node:test'
import assert from 'node:assert/strict'
import { begin, route, follow, update } from './town.js'
import { streetTarget, streetNearby, streetBoard, streetTick } from './streetStories.js'
import { initGear, startRoam } from './garage.js'
import { tickStreet } from './life.js'
import { endChase } from './safety.js'
import { history } from './residents.js'
import { streetSet } from './streetSet.js'

function city() {
  const g = begin(1)
  startRoam(g)
  initGear(g)
  return g
}
// Use popup choices, including the exact arrival check used from E.
function actions(g) {
  let buttons = []
  const panel = {
    popup(title, body, choices) {
      buttons = choices
    },
    navigate(place) {
      assert.deepEqual(place, streetTarget(g))
      buttons = []
    },
    message() {},
    stop() {},
  }
  return {
    open: () => streetBoard(g, panel),
    choose(text) {
      const item = buttons.find(([label]) => label.includes(text))
      assert.ok(item, text + ' ' + buttons.map(([label]) => label))
      item[1]()
    },
    arrive() {
      const p = streetTarget(g)
      g.x = p.x
      g.z = p.z
      assert.ok(streetNearby(g))
      let count = 0
      streetSet(
        g,
        (shape, x, y, z) => {
          assert.ok([x, y, z].every(Number.isFinite))
          count++
        },
        () => {},
        g.time,
      )
      assert.ok(count > 0)
      streetBoard(g, panel)
    },
  }
}
test('A tram bell crosses town by car on the real route, tolls once and survives a reload', () => {
  const g = city()
  const { open, choose } = actions(g)
  open()
  choose('末班渡船')
  choose('接活')
  choose('去总站取铃')
  function driveTo() {
    const target = streetTarget(g)
    const path = route(g, target)
    for (let i = 0; i < 2200 && !streetNearby(g); i++) {
      follow(g, path, target, 0.025)
      streetTick(g, 0.025)
    }
    assert.ok(streetNearby(g), JSON.stringify([g.x, g.z, target]))
    open()
  }
  driveTo()
  choose('加固')
  assert.equal(g.gear.items.wrench, 0)
  assert.equal(g.streetJobs.active.remaining, 80)
  driveTo()
  choose('摇铃送行')
  assert.equal(g.cash, 86)
  const loaded = JSON.parse(JSON.stringify(g))
  const replay = actions(loaded)
  replay.open()
  replay.choose('末班渡船')
  assert.equal(loaded.streetJobs.active, undefined)
  assert.equal(loaded.cash, 86)
})
test('Damage on the last leg changes the destination payoff and relative memories', () => {
  const g = city()
  const { open, choose, arrive } = actions(g)
  open()
  choose('末班渡船')
  choose('接活')
  choose('去总站取铃')
  arrive()
  choose('发动')
  g.condition -= 11
  assert.ok(streetTick(g, 0.025))
  arrive()
  choose('候船室')
  assert.equal(g.cash, 59)
  assert.equal(history(g, 3).log[0].kind, '末班渡船')
  assert.equal(history(g, 2).log[0].kind, '末班渡船')
})
test('A real jump takes the key. A wiring mistake resets lamps but never removes the key', () => {
  const g = city()
  const { open, choose, arrive } = actions(g)
  open()
  choose('红灯')
  choose('接活')
  g.drive = false
  arrive()
  choose('我来跳')
  for (let i = 0; i < 6; i++) {
    update(g, 0, 0, 0.025, false, { jump: true })
    streetTick(g, 0.025)
  }
  assert.ok(g.streetJobs.active.key)
  assert.equal(g.gear.items.wrench, 1)
  open()
  choose('西山')
  arrive()
  choose('接白')
  choose('重新接线')
  assert.equal(g.streetJobs.active.lamps, 0)
  choose('接红')
  choose('接红')
  choose('接白')
  assert.equal(g.streetJobs.endings[1], 0)
})
test('Dock manifest can be reread. Stolen cash remains provisional until the outcome of the pursuit', () => {
  for (const branch of ['倒卖', '归还']) {
    const g = city()
    const { open, choose, arrive } = actions(g)
    open()
    choose('货签')
    choose('接活')
    g.drive = false
    arrive()
    choose('记下货单')
    arrive()
    choose('白绳')
    choose('重新核对')
    choose('回忆货单')
    choose('重新核对')
    choose('红绳 · 72')
    choose(branch)
    if (branch === '归还') {
      assert.equal(g.gear.items.jacket, 1)
      assert.equal(g.cash, 64)
      assert.equal(g.heat, 0)
    } else {
      assert.equal(g.cash, 40)
      assert.equal(g.heat, 2)
      assert.ok(history(g, 0).upset)
      assert.equal(g.patrol.loot, 65)
      endChase(g, false)
      assert.equal(g.cash, 105)
    }
  }
})
test('A witness flees a nearby gunshot once, avoids the player and remembers the scare', () => {
  const g = city()
  const n = g.people[0]
  g.people = [n]
  g.traffic = []
  g.x = 0
  g.z = 0
  g.drive = false
  Object.assign(n, { x: 2, z: 0, hidden: false })
  g.arms = { drawn: true, shot: g.time }
  for (let i = 0; i < 10; i++) {
    g.time += 0.04
    tickStreet(g, 0.04, route)
  }
  assert.ok(n.x > 3.3)
  assert.equal(history(g, n.id).log.length, 1)
})
