import test from 'node:test'
import assert from 'node:assert/strict'
import { start, decode, act, rehearse } from './journey.js'
import { sites, interact, nearest } from './world.js'
import { craft, station, kit, defaults } from './craft.js'
import { performanceFor } from './performance.js'
const arrive = (s, id) => {
  const p = sites[id]
  Object.assign(s, { x: p.x, d: p.d })
  assert.equal(nearest(s), p)
  return p
}
const visit = (s, id) => interact(s, arrive(s, id))
const restore = (s) => decode(JSON.stringify(s))

test('city workshop crafts only from available materials, gems can be moved without duplication', () => {
  const s = start()
  visit(s, 80)
  assert.equal(interact(s, sites[80]), undefined)
  assert.equal(s.kit.iron, 3)
  assert.equal(s.kit.raw, 1)
  assert.equal(craft(s, 2), false)
  arrive(s, 73)
  assert.equal(craft(s, 1), false)
  assert.equal(s.kit.iron, 3)
  visit(s, 1)
  arrive(s, 73)
  for (const i of [1, 2, 3, 4]) assert.ok(craft(s, i))
  assert.deepEqual(s.kit, { iron: 0, raw: 0, gem: 0, soup: 0, staff: true, armor: true, socket: 1 })
  assert.equal(craft(s, 5), false)
  assert.ok(craft(s, 6))
  assert.equal(craft(s, 6), false)
  assert.equal(s.kit.gem, 1)
  assert.ok(craft(s, 5))
  assert.equal(s.kit.socket, 2)
  assert.equal(restore(s).kit.gem, 0)
})
test('a cold camp requires wood before cooking, soup restores health and stamina once', () => {
  const s = start()
  visit(s, 69)
  arrive(s, 0)
  assert.equal(station(s), null)
  assert.equal(craft(s, 0), false)
  visit(s, 1)
  visit(s, 0)
  assert.ok(craft(s, 0))
  assert.equal(s.pack.grain, 1)
  act(s, 'soup', () => {})
  assert.equal(s.kit.soup, 1)
  s.hp = 32
  s.sp = 21
  act(s, 'soup', () => {})
  assert.deepEqual([s.hp, s.sp, s.kit.soup], [77, 100, 0])
})
test('staff, bracers and sockets affect combat and do not replace story relics', () => {
  for (const [socket, hit, hurt] of [
    [0, 19, 18],
    [1, 22, 18],
    [2, 19, 16],
  ]) {
    const s = rehearse(0, true)
    s.weapon = 0
    Object.assign(s.kit, { staff: true, armor: true, socket })
    const hp = s.hp,
      foe = s.battle.hp
    act(s, 'strike', () => {})
    assert.equal(foe - s.battle.hp, hit)
    assert.equal(hp - s.hp, hurt)
  }
})
test('legacy saves gain a default face and empty kit, impossible equipment is rejected', () => {
  const s = start()
  delete s.look
  delete s.kit
  const fresh = restore(s)
  assert.deepEqual(fresh.look, defaults())
  assert.deepEqual(fresh.kit, kit())
  fresh.look = [5, -100, 100, 63, -5, 20]
  assert.deepEqual(restore(fresh).look, fresh.look)
  fresh.look[2] = 101
  assert.throws(() => restore(fresh))
  fresh.look = defaults()
  fresh.kit.socket = 2
  assert.throws(() => restore(fresh))
})
test('actors have independent speech, exertion and cyclic locomotion', () => {
  const hero = performanceFor('hero', 1),
    friend = performanceFor('friend', 2)
  const pose = (phase, run = 0) => hero(1, 1, 1, run, { phase }, false, 0).gait
  const start = pose(0)
  assert.deepEqual(start, pose(2 * Math.PI))
  assert.notDeepEqual(start, pose(0, 1))
  const a = hero(1, 1, 1, 0, { kind: 'strike', power: 1, age: 0.1 }, true, 1)
  const b = friend(1, 1, 1, 0, {}, false, 0)
  for (const track of [a.attack, a.speaking, a.gait, b.gait]) {
    assert.equal(track.length, 16)
    assert.ok(track.every(Number.isFinite))
  }
  assert.equal(b.speaking, null)
  assert.equal(b.strain, 0)
  assert.notEqual(a.phase, b.phase)
})
