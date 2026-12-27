import test from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { begin } from './town.js'
import { buildings } from './addresses.js'
import { roomOf, walkToCounter, approachCounter, within } from './rooms.js'
import { fixtures, shopOffer, lineText, nearestFixture } from './premises.js'
import { roomAxes, pickMark } from './shopLens.js'
import { initGear, owned } from './garage.js'
import { roomVoice, shopGreeting } from './everyday.js'
import lines from './shopLines.json' with { type: 'json' }
import cues from './shopCues.json' with { type: 'json' }
import { roomPerformance, performanceAt } from './speech.js'
import { drink, explain } from './shopTake.js'

function at(key) {
  const g = begin(1)
  initGear(g)
  g.minutes = 14 * 60
  g.inside = { key, x: 0, z: 2.975, angle: Math.PI, clock: 0, walk: 0 }
  const b = buildings[key]
  const targets = fixtures(b, roomOf[key])
  return { g, targets, offer: (key) => shopOffer(g, b, targets[key]) }
}
test('every shop has walkable approaches for each purchase, customer and conversation', () => {
  for (const b of buildings) {
    const { g, targets } = at(b.key)
    if (!targets.driver) continue
    for (const [name, pos] of Object.entries(targets)) {
      const id = b.name + ' ' + name
      assert.ok(walkToCounter(g, name), id)
      let action
      for (let i = 0; i < 180 && !action; i++) action = approachCounter(g, 0, 0, 0.04)
      assert.equal(action, name, id)
      assert.ok(within(g.inside, pos), id)
      if (pos.item) assert.ok(shopOffer(g, b, pos).button.includes('¥'))
    }
    const take = shopGreeting(b)
    assert.ok(lineText(take), b.name)
    assert.equal(roomVoice(b, lineText(take)), take)
  }
})
test('meal, grocery, delivery and once-a-day payment use live save values', () => {
  const { g, offer } = at(39)
  g.hp = 80
  const original = g.cash
  offer('plate').run()
  assert.equal(g.cash, original - 3)
  assert.equal(g.hp, 100)
  offer('plate').run()
  assert.equal(g.cash, original - 3)
  const exchange = offer('patron')
  assert.equal(exchange.run().line, 'skaterThanks')
  assert.equal(owned(g, 'brew'), 0)
  assert.equal(g.rep, 1)
  exchange.run()
  assert.equal(g.cash, original + 2)
  assert.equal(offer('patron').button, undefined)
  g.minutes += 1440
  assert.ok(offer('patron').button)
  offer('patron').run()
  assert.equal(g.rep, 1)
  offer('goods').run()
  assert.equal(owned(g, 'brew'), 1)
  const stale = offer('goods')
  g.inside = null
  stale.run()
  assert.equal(owned(g, 'brew'), 1)
})
test('out of stock and failed payments cannot mint inventory or reputation', () => {
  const { g, offer, targets } = at(23)
  assert.equal(nearestFixture(g.inside, targets), 'driver')
  g.cash = 2
  offer('goods').run()
  offer('driver').run()
  assert.equal(g.rep, 0)
  g.cash = 4
  offer('goods').run()
  assert.equal(owned(g, 'cell'), 1)
  assert.equal(offer('driver').run().line, 'driverThanks')
  assert.equal(owned(g, 'cell'), 0)
  assert.equal(g.cash, 6)
})
test('movement follows orbit and resets on plan view, displaced badges keep their own hit zones', () => {
  const p = { orbit: Math.PI / 2 }
  assert.ok(Math.abs(roomAxes(p, 0, -1, false)[0] + 1) < 1e-6)
  assert.deepEqual(roomAxes(p, 0, -1, true), [0, -1])
  p.overhead = true
  assert.deepEqual(roomAxes(p, 0, -1, false), [0, -1])
  assert.equal(
    pickMark([{ x: 2, y: 65, end: 150, badge: { x: 50, y: 200, w: 96 }, key: 'patron' }], 70, 199),
    'patron',
  )
})
test('indoor voice, visemes and measured motion data are present and finite', () => {
  assert.equal(roomPerformance(), undefined)
  for (const id of Object.keys(lines)) {
    assert.ok(statSync('./speech/' + id + '.mp3').size > 3000)
    assert.ok(cues[id][1].length > 10)
    assert.ok(Number.isFinite(performanceAt(id, 0.7).jaw))
  }
  assert.ok(Math.max(...drink) > 950)
  assert.ok(
    explain.length > 100 && explain.every((frame) => frame.length === 6 && frame.every(Number.isFinite)),
  )
})
