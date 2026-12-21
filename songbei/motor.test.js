import { test } from 'node:test'
import assert from 'node:assert/strict'
import { voiceFor, harmonics, engineMix, passBy, guidedSpeed } from './engineMix.js'
import { getMotion, drive } from './motion.js'

const ride = { car: { style: 'sedan' }, condition: 100, drive: true, angle: 0, speed: 0, x: 0, z: 0 }

test('五种引擎有各自的脉冲谱，四冲程点火基频随 RPM 和缸数变化', () => {
  const pairs = { sedan: 4, wagon: 4, pickup: 4, coupe: 6, van: 3 }
  const profiles = new Set()
  for (const [style, cylinders] of Object.entries(pairs)) {
    const g = { ...ride, car: { style } }
    const voice = voiceFor(g)
    assert.equal(voice.pulses.length, cylinders)
    const exhaust = harmonics(voice, false)
    const induction = harmonics(voice, true)
    profiles.add(exhaust.real.join(','))
    assert.notDeepEqual(exhaust.real, induction.real)
    assert.equal(exhaust.real[0], 0)
    assert.equal(exhaust.imag[0], 0)
    const amplitude = Array.from(exhaust.real, (v, n) => Math.hypot(v, exhaust.imag[n]))
    const peak = amplitude.indexOf(Math.max(...amplitude))
    const { crank } = engineMix(g, { rpm: 3000 }, 11, true, '晴', 0)
    assert.equal(peak * crank, 25 * cylinders)
  }
  assert.equal(profiles.size, 5)
  assert.equal(voiceFor({ block: { car: 1 } }), voiceFor({ car: { style: 'wagon' } }))
})

test('路噪、倒挡、轮胎打滑与负载独立控制，换挡收油，车损使运转粗糙', () => {
  const at = (v, m = {}, sky = '晴', g = ride) =>
    engineMix(g, { rpm: 3200, throttle: 1, ...m }, v, true, sky, 0.37)
  const cruising = at(12)
  assert.equal(at(0, { slip: 3, braking: true }).grind, 0)
  assert.equal(at(0).road, 0)
  assert.equal(at(0).wind, 0)
  assert.equal(cruising.reverse, 0)
  assert.ok(at(-4).reverse > 0)
  assert.ok(at(24).wind > cruising.wind)
  assert.ok(at(12, { shift: 0.1 }).intake < cruising.intake)
  assert.ok(at(12, { braking: true }).intake < cruising.intake)
  assert.ok(at(12, { handbrake: true }).grind > at(12, { braking: true }).grind)
  assert.ok(at(12, { slip: -3 }).grind > cruising.grind)
  assert.ok(at(12, {}, '雷雨').road > cruising.road)
  assert.ok(at(12, {}, '雪').tread < cruising.tread)
  assert.ok(at(12, {}, '晴', { ...ride, condition: 10 }).rasp > cruising.rasp)
  assert.ok(at(12, {}, '晴', { ...ride, gear: { wear: { motor: 'race' } } }).intake > cruising.intake)
})

test('经过的车随视角改变声像，迎面来的车更高，停下、出事故或远离时无穿行声', () => {
  const car = { x: 3, z: 6, dir: -1, horizontal: false, speed: 7 }
  const g = { ...ride, traffic: [car], time: 8 }
  const incoming = passBy(g, 0, 10)
  assert.ok(incoming.pan > 0 && incoming.gain > 0)
  assert.ok(passBy(g, Math.PI, 10).pan < 0)
  assert.ok(passBy(g, 0, 0).hz < incoming.hz)
  car.z = -6
  assert.ok(passBy(g, 0, 10).hz < incoming.hz)
  for (const patch of [{ braking: true }, { crashed: 15 }, { z: 30 }, { speed: 0 }]) {
    assert.equal(passBy({ ...g, traffic: [{ ...car, ...patch }] }, 0, 10).gain, 0)
  }
})

test('把真实驱动数据送入混音器，干湿路加速、滑行、制动、反向均无非法参数', () => {
  for (const sky of ['晴', '雪', '雨']) {
    const g = { ...ride }
    const m = getMotion(g)
    for (let frame = 0; frame < 370; frame++) {
      const input = {
        gas: frame < 140 ? 1 : frame > 280 ? -1 : 0,
        turn: frame > 120 ? 0.5 : 0,
        brake: frame >= 220 && frame < 280,
      }
      const result = drive(g, input, 0.02, 18, sky)
      g.angle = result.yaw
      const mix = engineMix(g, m, g.speed, input.gas > 0, sky, frame * 0.02)
      assert.ok(Object.values(mix).every((n) => Number.isFinite(n) && n >= 0))
    }
    assert.ok(g.speed < 0)
  }
})

test('导航用里程估速，刹停、上车、传送都不会突然拉高转速', () => {
  const previous = { time: 4, walk: 12, motion: {}, driving: true }
  const now = { time: 4.5, walk: 20 }
  assert.equal(guidedSpeed(now, {}, previous), 16)
  assert.equal(guidedSpeed(now, previous.motion, previous), 0)
  assert.equal(guidedSpeed(now, {}, { ...previous, driving: false }), 0)
  assert.equal(guidedSpeed({ ...now, walk: 100 }, {}, previous), 0)
  assert.equal(guidedSpeed({ ...now, time: 4 }, {}, previous), 0)
})
