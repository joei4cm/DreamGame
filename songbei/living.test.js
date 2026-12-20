import test from 'node:test'
import assert from 'node:assert/strict'
import { begin, restoreStreet, waitUntil, walkable } from './town.js'
import { pins, buildings } from './addresses.js'
import { enter, leave } from './rooms.js'
import {
  reserve,
  handOver,
  buyHouse,
  moveHome,
  decorate,
  homeRoom,
  switchCar,
  shift,
  lot,
  openShop,
  restock,
  tradeTick,
  collectSales,
  upgrade,
  bond,
  connect,
  friends,
  startRace,
  skateTick,
  gates,
} from './living.js'

function visit(g, i) {
  g.x = pins[i].x
  g.z = pins[i].z
}
function reload(g) {
  const save = JSON.parse(JSON.stringify(g))
  restoreStreet(save)
  return save
}

test('老门牌与交情迁移，通话送礼每日一次，招待后读档仍在家中', () => {
  const old = begin(0)
  delete old.block
  old.met = [0, 1]
  old.sent = [0]
  const g = reload(old)
  assert.equal(bond(g, 0).points, 3)
  assert.equal(bond(g, 1).points, 1)
  assert.ok(connect(g, 0, 'call'))
  assert.ok(!connect(g, 0, 'call'))
  assert.ok(connect(g, 0, 'gift', 0))
  assert.ok(!connect(g, 0, 'gift', 1))
  assert.equal(g.cash, 14)
  assert.equal(friends(g), 1)
  assert.ok(!connect(g, 0, 'invite'))
  visit(g, 14)
  assert.ok(enter(g))
  assert.equal(g.inside.key, 58)
  assert.ok(connect(g, 0, 'invite'))
  assert.ok(!connect(g, 0, 'invite'))
  const next = reload(g)
  assert.equal(next.inside.guest, 0)
  leave(next)
  waitUntil(next, 6)
  const kits = next.kits
  assert.ok(connect(next, 0, 'call'))
  assert.equal(next.kits, kits + 1)
  assert.equal(bond(next, 0).points, 9)
  assert.ok(connect(next, 0, 'gift', 2))
  assert.equal(next.kits, kits + 1)
})

test('早市和学校分时开门，工钱只领一次，两套住房独立保留布置', () => {
  const g = begin(2)
  visit(g, 16)
  assert.equal(shift(g, 16, true), 0)
  waitUntil(g, 5)
  assert.equal(shift(g, 16, false), 0)
  assert.equal(shift(g, 16, true), 28)
  assert.equal(shift(g, 16, true), 0)
  visit(g, 14)
  assert.ok(!buyHouse(g, 14))
  visit(g, 15)
  waitUntil(g, 8)
  assert.equal(shift(g, 15, true), 32)
  assert.ok(!buyHouse(g, 14))
  visit(g, 14)
  assert.ok(buyHouse(g, 14))
  assert.equal(g.cash, 24)
  enter(g)
  assert.ok(homeRoom(g))
  assert.ok(decorate(g, 1))
  leave(g)
  visit(g, 18)
  g.cash = 138
  assert.ok(!moveHome(g, 18))
  assert.ok(buyHouse(g, 18))
  assert.ok(!buyHouse(g, 18))
  assert.ok(enter(g))
  assert.ok(decorate(g, 2))
  leave(g)
  visit(g, 14)
  assert.ok(moveHome(g, 14))
  assert.deepEqual(reload(g).block.decor, { 14: 1, 18: 2 })
})

test('私家车按车保留车况，旅行车增加运量，不能在异地购买', () => {
  const g = begin(2)
  g.cash = 180
  g.condition = 34
  assert.ok(!switchCar(g, 1, true))
  visit(g, 17)
  assert.ok(switchCar(g, 1, true))
  assert.equal(lot(g), 10)
  g.condition = 81
  assert.ok(switchCar(g, 2, true))
  assert.equal(g.cash, 0)
  assert.equal(lot(g), 6)
  visit(g, 14)
  assert.ok(switchCar(g, 1))
  assert.equal(g.condition, 81)
  assert.ok(switchCar(g, 0))
  assert.equal(g.condition, 34)
  assert.equal(g.cash, 0)
})

test('码头打工接手小铺，夜里不卖货，跳时与连续营业一致，读档不重复入账', () => {
  const g = begin(0)
  visit(g, 21)
  assert.equal(shift(g, 21, true), 20)
  visit(g, 20)
  assert.ok(openShop(g))
  assert.equal(g.cash, 0)
  assert.ok(!openShop(g))
  g.block.shop.price = 0
  waitUntil(g, 22)
  const count = g.block.shop.sales
  waitUntil(g, 5)
  assert.equal(g.block.shop.sales, count)
  const copy = reload(g)
  waitUntil(g, 17)
  while (copy.minutes < g.minutes) {
    copy.minutes += 30
    tradeTick(copy)
  }
  assert.deepEqual(copy.block.shop, g.block.shop)
  const save = reload(g)
  tradeTick(save)
  assert.deepEqual(save.block.shop, g.block.shop)
  assert.equal(collectSales(save), 48)
  assert.equal(collectSales(save), 0)
  assert.equal(save.cash, 48)
  assert.ok(!upgrade(save))
  assert.ok(restock(save, 1))
  assert.equal(save.cash, 36)
  visit(save, 16)
  assert.ok(!restock(save, 1))
  waitUntil(save, 5)
  assert.ok(restock(save, 1))
  assert.equal(save.cash, 30)
  visit(save, 20)
  save.cash = 55
  assert.ok(upgrade(save))
  assert.ok(!upgrade(save))
  assert.equal(save.cash, 0)
})

test('冰上限步行，必须按序绕旗，奖励每日一次，最好成绩保留', () => {
  const g = begin(2)
  assert.ok(walkable(0, 146))
  assert.ok(!walkable(0, 146, true))
  assert.equal(buildings[63].id, 19)
  for (const seconds of [2, 3]) {
    visit(g, 19)
    assert.ok(startRace(g))
    g.x = gates[3].x
    g.z = gates[3].z
    skateTick(g, 1)
    assert.equal(g.block.race.next, 0)
    for (const p of gates) {
      g.x = p.x
      g.z = p.z
      skateTick(g, seconds)
    }
    assert.equal(g.block.race, undefined)
    assert.equal(g.cash, 53)
    assert.equal(g.block.best, 12)
  }
})

test('街坊留货单扣减库存，跨夜仍能交付，计入营业额和交情', () => {
  const g = begin(0)
  g.cash = 38
  visit(g, 20)
  assert.ok(openShop(g))
  assert.ok(!reserve(g, 0))
  g.met = [0]
  g.block.friends[0] = { points: 8 }
  assert.ok(reserve(g, 0))
  assert.equal(g.block.shop.stock[0], 2)
  assert.ok(!reserve(g, 0))
  waitUntil(g, 6)
  visit(g, 16)
  assert.ok(!handOver(g))
  const copy = reload(g)
  const s = copy.block.shop
  const before = s.receipts
  visit(copy, 20)
  assert.ok(handOver(copy))
  assert.equal(s.receipts, before + 16)
  assert.equal(bond(copy, 0).points, 9)
  assert.ok(!handOver(copy))
  assert.ok(!reserve(copy, 0))
})
