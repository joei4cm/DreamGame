import test from 'node:test'
import assert from 'node:assert/strict'
import { begin, waitUntil, restoreStreet, update, changeSeat } from './town.js'
import { board, checkRiver, invite, weather, season, festival, nextWeather } from './seasons.js'
import { meet, celebrate, outing, biteWindow } from './outings.js'
import { openShop, startRace } from './living.js'
import { routine } from './clock.js'
import { pins } from './addresses.js'

function arrive(g, id) {
  g.x = pins[id].x
  g.z = pins[id].z
  g.drive = false
}
test('四季循环，跨季照常结算小铺，旧存档按街钟恢复', () => {
  const g = begin(2)
  arrive(g, 20)
  g.cash = 60
  assert.ok(openShop(g))
  for (let i = 1; i <= 4; i++) {
    waitUntil(g, 9, 4)
    assert.equal(season(g), i % 4)
    assert.equal(g.block.shop.next, g.minutes / 30 + 1)
  }
  assert.ok(g.block.shop.sales > 0)
  assert.equal(festival(g), '除夕')
  const copy = JSON.parse(JSON.stringify(g))
  restoreStreet(copy)
  assert.equal(copy.block.shop.total, g.block.shop.total)
  assert.equal(weather(copy), weather(g))
})
test('江面解冻自动上岸，不能穿冰鞋或徒步入水', () => {
  const g = begin(0)
  arrive(g, 19)
  assert.ok(startRace(g))
  g.minutes = 4 * 1440 - 0.01
  g.z = 145
  update(g, 0, 0, 0.02)
  assert.equal(g.z, 127)
  assert.ok(!g.block.race)
  update(g, 0, 1, 0.5)
  assert.ok(g.z < 128)
  arrive(g, 19)
  assert.ok(!startRace(g))
  assert.ok(!outing(g, 'snow', 3))
})
test('雷雨前可驾船，雷雨时返航，下一段雨天可垂钓', () => {
  const g = begin(1)
  arrive(g, 21)
  assert.equal(board(g), false)
  waitUntil(g, 11, 9)
  assert.equal(nextWeather(g), '雷雨')
  assert.ok(board(g))
  assert.ok(!changeSeat(g))
  const x = g.x
  update(g, 1, 0, 0.4)
  assert.ok(g.x > x)
  const clear = biteWindow(g)
  g.minutes += 60
  assert.ok(checkRiver(g))
  assert.ok(!g.block.boat)
  arrive(g, 21)
  assert.ok(!board(g))
  assert.ok(!outing(g, 'fish', 4))
  waitUntil(g, 18)
  assert.ok(biteWindow(g) > clear)
  assert.ok(board(g))
  assert.ok(outing(g, 'fish', 3))
  const cash = g.cash
  assert.ok(outing(g, 'fish', 4))
  assert.equal(g.cash, cash)
})
test('赴约改道，须准时到场，读档后不会重复邀请和结算', () => {
  const g = begin(0)
  const i = invite(g)
  assert.equal(i.kind, 'meal')
  arrive(g, 8)
  assert.equal(meet(g, 'meal'), false)
  i.accepted = true
  assert.match(routine(i, g).verb, /赴约/)
  arrive(g, 0)
  assert.equal(meet(g, 'meal'), false)
  arrive(g, 8)
  assert.ok(meet(g, 'meal'))
  assert.equal(g.block.friends[i.id].points, 2)
  restoreStreet(g)
  assert.ok(!meet(g, 'meal'))
  assert.ok(!invite(g))
  waitUntil(g, 9, 1)
  const next = invite(g)
  assert.equal(next.kind, 'visit')
  next.accepted = true
  waitUntil(g, 10, 1)
  assert.ok(!meet(g, 'visit'))
  assert.equal(invite(g).kind, 'snow')
  delete g.block.invite
  assert.ok(!invite(g))
})
test('灯谜答错可重试，领奖每天一次，下一年可再次参加', () => {
  const g = begin(1)
  waitUntil(g, 19, 3)
  arrive(g, 0)
  assert.ok(!celebrate(g, 0))
  assert.ok(celebrate(g, 1))
  assert.ok(!celebrate(g, 1))
  assert.deepEqual(g.block.notes, ['元宵节　灯笼'])
  waitUntil(g, 19, 16)
  assert.ok(celebrate(g, 1))
})
test('共同活动获胜才增进交情，失败不消耗邀约', () => {
  const g = begin(2)
  for (const [gap, place, kind] of [
    [2, 19, 'snow'],
    [6, 21, 'fish'],
  ]) {
    waitUntil(g, 9, gap)
    const i = invite(g)
    assert.equal(i.kind, kind)
    i.accepted = true
    arrive(g, place)
    assert.ok(!outing(g, kind, 0))
    assert.ok(g.block.invite)
    assert.match(outing(g, kind, 3), /交情/)
    assert.ok(!g.block.invite)
  }
})
