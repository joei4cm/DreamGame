import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Euler, Vector3 } from 'three'
import { person } from './models.js'
import { auto } from './carTrim.js'
import { beginBoarding, sampleBoarding, boardPerson } from './boarding.js'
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

test('左右车门不同朝向进出，转身靠近后没有多绕一整圈', () => {
  for (const side of [-1, 1])
    for (const yaw of [-5.9, -3.7, -2, 0, 2, 3.7, 5.9]) {
      const { actor, foot } = fixture('wagon', side)
      foot.angle = yaw
      beginBoarding(actor, foot)
      for (let i = 20; i < 100; i++) {
        actor.time = (1.47 * i) / 100
        const facing = sampleBoarding(actor).angle - actor.car.angle
        assert.ok(facing * side <= 1e-6 && Math.abs(facing) <= 1.221)
      }
    }
})

test('三名主角双向进出五种车型，手心和实际绘制的内外把手距离小于 3 厘米', () => {
  for (const style of ['sedan', 'coupe', 'pickup', 'van', 'wagon'])
    for (const side of [-1, 1])
      for (const enter of [true, false]) {
        const { actor, foot } = fixture(style, side)
        if (!enter) Object.assign(actor, foot, { drive: false })
        beginBoarding(actor, foot)
        for (const phase of [0.215, 0.26, 0.31, 0.765, 0.81, 0.89]) {
          actor.time = 1.47 * (enter ? phase : 1 - phase)
          const entry = sampleBoarding(actor)
          const inner = phase > 0.59
          const hand = (inner ? side : -side) > 0 ? 'fistL' : 'fistR'
          const grips = []
          auto(
            (type, x, y, z, w, h, d) => {
              if (type === 'nickel' && Math.abs(d - (inner ? 0.143 : 0.179)) < 1e-6 && x * side > 0)
                grips.push(new Vector3(actor.car.x + z, y, actor.car.z - x))
            },
            () => {},
            () => {},
            style,
            0,
            0,
            false,
            100,
            0,
            false,
            false,
            { door: entry.door },
          )
          assert.equal(entry.ride.reach, 1)
          for (const role of [0, 1, 2]) {
            actor.role = role
            let palm
            boardPerson(
              (type, x, y, z, w, h, d, col, yaw, roll, pitch) => {
                if (type === hand)
                  palm = new Vector3(0, -0.076, 0)
                    .applyEuler(new Euler(pitch, yaw, roll, 'YXZ'))
                    .add(new Vector3(x, y, z))
              },
              actor,
              entry,
              0,
              person,
            )
            const error = Math.min(...grips.map((g) => g.distanceTo(palm)))
            assert.ok(error < 0.03, [style, side, enter, phase, role, error].join(' '))
          }
        }
      }
})

test('低车顶的轿跑车，入座时双膝不能翻到地板下', () => {
  const { actor, foot } = fixture('coupe')
  actor.role = 1
  beginBoarding(actor, foot)
  for (const t of [1.08, 1.19, 1.34, 1.46]) {
    actor.time = t
    const draw = () => {}
    let legs
    draw.fit = () => ({ sides }) => { legs = sides }
    boardPerson(draw, actor, sampleBoarding(actor), 0, person)
    for (const { knee, hip, foot } of legs) {
      assert.ok(knee[1] > hip[1] && knee[1] > foot.ankle[1])
    }
  }
})
