import test from 'node:test'
import assert from 'node:assert/strict'
import { advanceArms, initArms, fight } from './standoff.js'
import { begin } from './town.js'
import { initGear } from './garage.js'
import { pressTrigger, takePress, cancelPress } from './weaponInput.js'
const open = () => true
function play() {
  const g = begin(2)
  Object.assign(g, { x: 8.66, z: -20, traffic: [], people: [], car: { x: 5, z: 5, angle: 0 } })
  initGear(g)
  initArms(g)
  fight(g, 'draw', open)
  return g
}
function tick(g, n) {
  for (let i = 0; i < n; i++) {
    g.time += 0.025
    advanceArms(g, 0.025, open)
  }
}
test('a covered tap raises the body before firing once and automatically returns low', () => {
  const g = play()
  fight(g, 'duck', open)
  tick(g, 12)
  assert.equal(g.arms.duck, 1)
  assert.equal(pressTrigger(g), true)
  assert.equal(takePress(g), false)
  tick(g, 7)
  assert.ok(g.arms.duck <= 0.22)
  assert.equal(takePress(g), true)
  fight(g, 'fire', open)
  assert.equal(g.arms.clips.pistol, 7)
  assert.equal(takePress(g), false)
  tick(g, 22)
  assert.equal(g.arms.duck, 1)
})
test('no delayed shots after swapping, leaving cover, cancellation, or loading a save', () => {
  for (const change of ['swap', 'exit', 'cancel', 'restore']) {
    let g = play()
    fight(g, 'duck', open)
    tick(g, 12)
    pressTrigger(g)
    if (change === 'swap') {
      g.gear.items.coach = 1
      fight(g, 'swap', open)
    }
    if (change === 'exit') g.x = -19
    if (change === 'cancel') cancelPress(g)
    if (change === 'restore') g = structuredClone(g)
    tick(g, 9)
    assert.equal(takePress(g), false)
    assert.equal(g.arms.clips.pistol, 8)
  }
})
test('a tap near the end of cycling or reloading can be consumed only once', () => {
  const g = play()
  fight(g, 'fire', open)
  assert.equal(pressTrigger(g), false)
  tick(g, 8)
  assert.equal(pressTrigger(g), true)
  tick(g, 5)
  assert.equal(takePress(g), true)
  assert.equal(takePress(g), false)
  fight(g, 'reload', open)
  assert.equal(pressTrigger(g), false)
  tick(g, 45)
  assert.equal(pressTrigger(g), true)
  tick(g, 6)
  assert.equal(takePress(g), true)
  assert.equal(takePress(g), false)
})

import { wheelSector, selectTool } from './quickWheel.js'
test('weapon wheel respects inventory, independent chambers, health and holstering', () => {
  const g = play()
  assert.deepEqual(
    [
      [0, -35],
      [35, 7],
      [-5, 44],
      [-42, 9],
      [6, 3],
    ].map(([x, y]) => wheelSector(x, y, 15)),
    [0, 1, 2, 3, -1],
  )
  const price = g.cash
  selectTool(g, 'coach', open)
  assert.equal(g.gear.wear.weapon, 'pistol')
  assert.equal(g.cash, price)
  g.gear.items.coach = 1
  g.arms.clips.pistol = 3
  selectTool(g, 'coach', open)
  assert.ok(g.arms.long)
  assert.equal(g.arms.clips.coach, 2)
  selectTool(g, 'pistol', open)
  assert.equal(g.arms.clips.pistol, 3)
  selectTool(g, 'hands', open)
  assert.ok(!g.arms.drawn)
  Object.assign(g, { kits: 1, hp: 43 })
  selectTool(g, 'kits', open)
  assert.equal(g.kits, 0)
  assert.equal(g.hp, 78)
})
