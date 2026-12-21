import { test } from 'node:test'
import assert from 'node:assert/strict'
import { beginBoarding, sampleBoarding } from './boarding.js'
import { doorLimits, hinged } from './boardingHinge.js'

function fixture(style = 'sedan', side = 1) {
  const car = { style, x: 4, z: 10, angle: Math.PI / 2 }
  const foot = { x: car.x + doorLimits(style)[0] + 0.182, z: car.z - 1.46 * side, angle: 0 }
  const actor = { car, x: car.x, z: car.z, drive: true, time: 0, speed: 0 }
  return { actor, foot }
}
test('五种车体两侧车门绕同一铰链开合，进出动作互逆且不改变存档', () => {
  for (const style of ['sedan', 'coupe', 'pickup', 'van', 'wagon'])
    for (const side of [-1, 1]) {
      const { actor, foot } = fixture(style, side)
      const other = { ...actor, ...foot, drive: false }
      const latch = beginBoarding(actor, foot)
      assert.ok(latch.latch < latch.close)
      beginBoarding(other)
      assert.equal(sampleBoarding(actor).door.open, 0)
      assert.equal(sampleBoarding(other).ride.sit, 1)
      actor.time = 0.76
      other.time = 1.47 - actor.time
      const before = structuredClone(actor)
      const e = sampleBoarding(actor),
        leave = sampleBoarding(other)
      assert.deepEqual(actor, before)
      assert.equal(e.door.side, side)
      assert.equal(e.door.open, 1)
      assert.ok(Math.abs(e.x - leave.x) + Math.abs(e.z - leave.z) < 1e-7)
      assert.ok(e.ride.handle.every(Number.isFinite))
      const pin = [side * 0.883, e.door.hinge]
      assert.deepEqual(hinged(e.door, ...pin), pin)
      assert.ok(hinged(e.door, pin[0], pin[1] - 1)[0] * side > 1.5)
      actor.time = 1.465
      assert.equal(sampleBoarding(actor).door.open, 0)
      actor.time = 1.5
      assert.equal(sampleBoarding(actor), null)
    }
})
test('起步、走开、换乘、重新读档均不能留下半开的门', () => {
  for (const patch of [{ drive: false }, { x: 6 }, { speed: 2 }, { car: {} }, { inside: true }]) {
    const { actor, foot } = fixture()
    beginBoarding(actor, foot)
    assert.equal(sampleBoarding(structuredClone(actor)), null)
    Object.assign(actor, patch)
    assert.equal(sampleBoarding(actor), null)
  }
})
