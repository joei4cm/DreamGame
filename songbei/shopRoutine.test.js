import test from 'node:test'
import assert from 'node:assert/strict'
import { buildings } from './addresses.js'
import { roomOf, walkToCounter, approachCounter, within } from './rooms.js'
import { liveFixtures, tendShop } from './shopRoutine.js'
import { overlap, walker } from './life.js'
import { begin } from './town.js'
import { fixtures, nextLine } from './premises.js'
import { pedestrianStride } from './motion.js'
test('every shop shift reaches both stations, avoids the player and keeps moving customers tappable', () => {
  const g = begin(1),
    fail = []
  for (const b of buildings) {
    const room = roomOf[b.key],
      base = fixtures(b, room)
    if (!base.driver) continue
    const p = (g.inside = { key: b.key, x: 0, z: 2.975, angle: Math.PI, clock: 0, walk: 0 })
    const live = liveFixtures(b, room, p)
    const actors = ['host', 'driver', ...(!base.diner ? ['patron'] : [])]
    for (let i = 0; i < 320; i++) {
      tendShop(b, room, p, 0.05, null, false)
      for (const key of actors) {
        const o = live[key]
        assert.ok(
          ![...room.objects, walker(p), live.host, live.driver, live.patron, live.diner].some(
            (r) => r && r !== o && overlap(r, o),
          ),
          b.key + ' ' + key + ' ' + i,
        )
      }
    }
    for (const key of actors) {
      if (live[key].walk < 2.3) fail.push(b.key + ' ' + key + ' ' + live[key].walk.toFixed(2))
      assert.ok(walkToCounter(g, key))
      let action
      for (let k = 0; k < 160 && !action; k++) action = approachCounter(g, 0, 0, 0.05)
      assert.equal(action, key)
      const o = live[key],
        dist = o.walk
      for (let k = 0; k < 50; k++) approachCounter(g, 0, 0, 0.05, o)
      assert.equal(o.walk, dist)
      assert.ok(within(p, o))
    }
    assert.notEqual(live.host, base.host)
  }
  assert.deepEqual(fail, [])
})
test('return conversations change independently of other shops', () => {
  const g = { minutes: 780 }
  assert.equal(nextLine(g, buildings[39], 'dumpling'), 'dumplingDay')
  assert.equal(nextLine(g, buildings[39], 'dumpling'), 'dumplingAgain')
  assert.equal(nextLine(g, buildings[39], 'driverThanks'), 'driverDone')
  assert.equal(nextLine(g, buildings[1], 'driver'), 'driver')
  assert.equal(nextLine(g, buildings[23], 'driver'), 'driver')
})
test('distance drives walk, sprint and settling, without taking extra steps on redraw', () => {
  const n = { step: 0 }
  let m
  for (let i = 0; i < 50; i++) {
    n.step += 0.045
    m = pedestrianStride(n, i * 0.03)
  }
  assert.ok(m.pace > 0.95 && m.run < 0.03)
  const at = m.phase
  pedestrianStride(n, 1.47)
  assert.equal(m.phase, at)
  for (let i = 50; i < 75; i++) {
    n.step += 0.147
    m = pedestrianStride(n, i * 0.03)
  }
  assert.ok(m.run > 0.96)
  for (let i = 75; i < 90; i++) m = pedestrianStride(n, i * 0.03)
  assert.ok(m.run < 0.05 && m.pace < 0.05)
})
test('loading in a shop restores the actual actors without carrying a selected target', () => {
  const b = buildings[23],
    room = roomOf[b.key],
    p = { key: b.key, x: 0, z: 2.97 }
  for (let i = 0; i < 76; i++) tendShop(b, room, p, 0.05, null, false)
  const first = liveFixtures(b, room, p),
    copy = liveFixtures(b, room, JSON.parse(JSON.stringify(p)))
  for (const key of ['host', 'patron', 'driver']) {
    assert.notEqual(first[key], copy[key])
    assert.equal(first[key].x, copy[key].x)
    assert.equal(first[key].z, copy[key].z)
  }
})
