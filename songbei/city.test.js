import assert from 'node:assert/strict'
import test from 'node:test'
import {
  begin,
  route,
  follow,
  update,
  action,
  waitUntil,
  changeSeat,
  restoreStreet,
  pins,
  nearest,
  choices,
  surrender,
} from './town.js'
import { enter } from './rooms.js'
import { buildings } from './addresses.js'
import { business, clock, daylight } from './clock.js'
import { alarm, aid } from './safety.js'
import { episodes, stopAt, broadcast } from './radio.js'
import { encounter, settle } from './encounters.js'
import { nearby, taxi } from './life.js'
function quiet(role = 1) {
  const g = begin(role)
  g.traffic = []
  g.people = []
  return g
}
test('车身连续接触只结算一次，导航刹车与浮点尾帧不扣血', () => {
  const g = quiet()
  update(g, 1, 0, 0.3)
  assert.equal(g.condition, 100)
  // The western avenue is open now. Test the old town wall near the restaurant.
  update(g, 1, 0, 0.7, true)
  assert.equal(g.condition, 100)
  update(g, 0, 1, 1)
  assert.equal(g.condition, 69)
  assert.equal(g.hp, 82)
  const stop = g.z
  update(g, 0, 1, 3)
  assert.equal(g.condition, 69)
  assert.ok(stop > 8 && stop < 9)
  assert.equal(g.z, stop)
})
test('撞伤街坊，下车救助降级，投案后存档保留车损', () => {
  const g = quiet()
  const n = { id: 1, x: 0, z: 10, r: 0.4, rest: 10 }
  g.people = [n]
  assert.match(update(g, 0, 1, 1), /行人/)
  assert.equal(g.heat, 2)
  assert.ok(n.hurtUntil > g.minutes)
  assert.ok(g.patrol.cruiser)
  assert.equal(waitUntil(g, 6), undefined)
  assert.ok(changeSeat(g))
  assert.equal(nearby(g), n)
  assert.match(aid(g, n), /急诊/)
  assert.equal(g.heat, 1)
  assert.equal(aid(g, n), undefined)
  surrender(g)
  assert.equal(nearest(g), 4)
  assert.equal(g.heat, 0)
  const loaded = JSON.parse(JSON.stringify(g))
  restoreStreet(loaded)
  assert.ok(loaded.condition < 100)
  assert.equal(loaded.condition, g.condition)
})
test('撞车会报警，重伤送医，医院和修车铺可在没钱时救济', () => {
  const g = quiet()
  g.hp = 10
  g.traffic = [{ ...taxi({ x: 0, z: 13 }), horizontal: false, dir: 1, speed: 0 }]
  assert.match(update(g, 0, 1, 1), /紧急送医/)
  assert.equal(g.drive, false)
  assert.ok(g.hp > 0)
  assert.equal(nearest(g), 6)
  assert.equal(g.cash, 0)
  action(g, 6, 'heal')
  assert.equal(g.hp, 100)
  Object.assign(g, pins[3])
  assert.ok(!choices(g, 3).some(([, op]) => op === 'repair'))
  Object.assign(g.car, pins[3])
  action(g, 3, 'repair')
  assert.equal(g.condition, 100)
  assert.equal(g.cash, 0)
})
test('拉开距离后甩掉巡警，重新出现重置搜寻进度', () => {
  const g = quiet()
  alarm(g, 1, '顺走零钱')
  update(g, 0, 1, 2)
  assert.ok(g.patrol.lost > 0)
  update(g, 0, -1, 0.5)
  assert.equal(g.patrol.lost, 0)
  update(g, 0, 1, 1)
  update(g, 1, 0, 3)
  update(g, 0, 0, 5)
  assert.equal(g.heat, 0)
  assert.equal(g.cash, 18)
})
test('跨午夜客流减少，打烊后仍能按约交接，等开门后可进屋', () => {
  const g = begin(0)
  const theatre = buildings.find((b) => b.id === 0)
  waitUntil(g, 1)
  assert.equal(clock(g), '01:00')
  assert.equal(daylight(g), 0)
  const night = g.people.filter((n) => !n.hidden).length
  Object.assign(g, { x: 14, z: -9 })
  assert.ok(!business(g, theatre).open)
  assert.equal(enter(g), false)
  assert.ok(!choices(g, 0).some(([, op]) => op === 'steal'))
  action(g, 0, 'solve')
  assert.equal(g.step, 1)
  action(g, 0, 'wait')
  assert.equal(clock(g), '09:00')
  assert.ok(daylight(g) > 0)
  assert.ok(g.people.filter((n) => !n.hidden).length > night)
  assert.ok(enter(g))
})
test('轮播尊重时段，10 条支线均能读档续办，完成后只结一次', () => {
  for (const [id, scene] of episodes.entries()) {
    let g = quiet(0)
    waitUntil(g, 1)
    for (let i = 0; i < 15; i++) {
      broadcast(g)
      assert.notEqual(episodes[g.bulletin.id].shift, 'day')
    }
    g.bulletin = { id, step: 0, taken: true }
    for (let i = 0; i < 3; i++) {
      const pin = stopAt(g)[0]
      Object.assign(g, pins[pin])
      action(g, pin, 'report')
      g = JSON.parse(JSON.stringify(g))
      restoreStreet(g)
    }
    action(g, nearest(g), 'report')
    assert.equal(g.cash, 36)
    assert.deepEqual(g.completed, [id])
    assert.ok(g.clippings[0].includes(scene.title))
  }
})
test('街头偶遇在场才能选择，逾期清理，旧档补回默认状态', () => {
  const g = quiet(2)
  delete g.minutes
  delete g.hp
  delete g.bulletin
  restoreStreet(g)
  assert.equal(g.hp, 100)
  const n = { id: 2, x: 9, z: 0, r: 0.4 }
  g.people = [n]
  g.nextMeeting = 0
  encounter(g, () => 0)
  assert.equal(settle(g, n, 0), undefined)
  g.x = 8
  assert.match(settle(g, n, 0), /街坊/)
  assert.equal(settle(g, n, 1), undefined)
  assert.equal(g.cash, 20)
  g.minutes += 50
  encounter(g, () => 0)
  assert.ok(g.meeting)
  g.minutes += 80
  encounter(g)
  assert.equal(g.meeting, null)
})
test('电台分歧改变最后一站与剪报，存读档后仍然有效', () => {
  for (const [id, scene] of episodes.entries()) {
    if (!scene.fork) continue
    const g = quiet(scene.fork[5] === 'taxi' ? 1 : 2)
    g.bulletin = { id, step: 1, taken: true }
    Object.assign(g, pins[stopAt(g)[0]])
    action(g, nearest(g), 'alternate')
    assert.equal(stopAt(g)[0], scene.fork[1][0])
    const save = JSON.parse(JSON.stringify(g))
    Object.assign(save, pins[stopAt(save)[0]])
    action(save, nearest(save), 'report')
    assert.equal(save.cash, 18 + scene.fork[3])
    assert.ok(save.clippings[0].includes(scene.fork[2]))
  }
})
test('白天从公交总站去修车铺，带路会绕过同向慢行街坊', () => {
  const g = begin(2)
  waitUntil(g, 1)
  waitUntil(g, 12)
  for (const id of [12, 3, 12]) {
    update(g, 0, 0, 1.5)
    const path = route(g, pins[id])
    for (let i = 0; i < 800 && path.length; i++) follow(g, path, pins[id], 0.025)
    assert.equal(nearest(g), id)
  }
  assert.equal(g.hp, 100)
})
