import test from 'node:test'
import assert from 'node:assert/strict'
import { shoeContact, stereoOffset } from './contactAudio.js'
import { beginBoarding } from './boarding.js'

test('门锁声源在对应车门，镜头转向后左右声像反转', () => {
  for (const side of [-1, 1]) {
    const car = { style: 'coupe', x: 5, z: 12, angle: Math.PI / 3 }
    const entry = beginBoarding(
      { ...car, car, drive: true, time: 1 },
      { x: 5 + side, z: 12 - side, angle: 1 },
    )
    const pan = (yaw) => stereoOffset(entry.xLatch - car.x, entry.zLatch - car.z, yaw)
    assert.ok(pan(car.angle) * side > 0.55)
    assert.ok(Math.abs(pan(car.angle) + pan(car.angle + Math.PI)) < 1e-6)
  }
})
test('鞋底声像跟随支撑点，雪、湿地、冰面和干地有独立音色，双脚落地居中', () => {
  const at = (sky, winter, z = 0, land = false) =>
    shoeContact({ x: 0, z }, { sole: { x: -0.16, z }, run: 0, footsteps: 3 }, 0, sky, winter, land)
  const dry = at('晴', false),
    wet = at('雨', false),
    snow = at('晴', true),
    ice = at('晴', true, 129)
  assert.deepEqual(
    [dry, wet, snow, ice].map((p) => p.surface),
    ['dry', 'wet', 'snow', 'ice'],
  )
  assert.equal(new Set([dry, wet, snow, ice].map((p) => p.hz)).size, 4)
  assert.ok(snow.decay > dry.decay && dry.pan < 0)
  const landed = at('晴', true, 0, true)
  assert.ok(landed.force > snow.force && landed.pan === 0)
})
