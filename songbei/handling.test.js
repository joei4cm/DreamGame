import assert from 'node:assert/strict'
import test from 'node:test'
import { drive, getMotion } from './motion.js'
import { initGear, startRoam } from './garage.js'
import { begin, update, walkable } from './town.js'
import { blocked, taxi } from './life.js'

const run = (g, input, duration, limit = 19, sky = '晴', hz = 100) => {
  for (let i = 0; i < Math.round(hz * duration); i++) {
    const step = drive(g, input, 1 / hz, limit, sky)
    g.angle = step.yaw
    g.x += step.dx / hz
    g.z += step.dz / hz
  }
}
const car = (speed) => ({ x: 0, z: 0, angle: 0, speed })

test('方向短按可以修正车道，松手快速回正，40 至 120 Hz 的路径相符', () => {
  for (const hz of [40, 60, 100, 120]) {
    const g = car(15)
    run(g, { gas: 1, turn: 1 }, 0.1, 15, '晴', hz)
    run(g, { gas: 1 }, 0.65, 15, '晴', hz)
    assert.ok(g.x < -0.25 && g.x > -0.42)
    assert.ok(g.angle > -0.045 && g.angle < -0.024)
    assert.equal(getMotion(g).steer, 0)
  }
})

test('摇杆中位无漂移，高速下半舵与满舵仍可区分', () => {
  const idle = car(0)
  run(idle, { turn: -0.06, gas: 0.07 }, 2)
  assert.equal(idle.z, 0)
  assert.equal(getMotion(idle).steer, 0)
  const rates = [0.25, 0.5, 0.75, 1].map((turn) => {
    const g = car(26)
    run(g, { gas: 1, turn }, 0.5, 26)
    return -getMotion(g).yawRate
  })
  assert.ok(rates[0] > 0)
  for (let i = 1; i < rates.length; i++) assert.ok(rates[i] > rates[i - 1] * 1.3)
})

test('持续反向先刹停再入倒挡，脚刹独立且不倒溜', () => {
  const g = car(15)
  run(g, { gas: -1 }, 0.73)
  assert.equal(g.speed, 0)
  assert.ok(getMotion(g).shifting > 0)
  run(g, { gas: -1 }, 0.47)
  assert.ok(g.speed < 0)
  run(g, { gas: -1, footBrake: true }, 0.6)
  assert.equal(g.speed, 0)
  assert.equal(getMotion(g).handbrake, false)
  assert.equal(getMotion(g).throttle, 0)
  assert.equal(getMotion(g).braking, true)
  run(g, { gas: 1 }, 0.18)
  assert.ok(g.speed > 0)
})

test('湿地脚刹受胎种影响，脚刹不锁后轮，手刹滑移更显著', () => {
  const stop = (brake, tires) => {
    const g = car(18)
    g.gear = { wear: { tires } }
    run(g, { brake, footBrake: !brake, turn: 1 }, 0.3, 18, '雷雨')
    return g
  }
  assert.ok(stop(false, 'wheels').z < stop(false, 'slick').z)
  assert.ok(getMotion(stop(true)).slip > getMotion(stop(false)).slip + 1.5)
})

function clearRoad() {
  const g = begin(1)
  initGear(g)
  startRoam(g)
  return Object.assign(g, { people: [], traffic: [], parked: [] })
}

test('雪夜从饺子馆加速出发，左转和右转允许不同入弯时机', () => {
  for (const turn of [-1, 1]) {
    let safe = 0
    // Turn-in every two metres. Release nine degrees before the exit
    // heading, then pass through the junction under full throttle.
    for (let cut = 22; cut <= 36; cut += 2) {
      const g = clearRoad()
      let released = false
      for (let frame = 0; frame < 185 && Math.abs(g.z) < 18; frame++) {
        if (turn > 0 ? g.angle < 0.16 : g.angle > Math.PI - 0.16) released = true
        update(g, 0, 0, 0.025, false, { gas: 1, turn: !released && g.x > cut ? turn : 0 })
        if (g.contact) break
      }
      if (!g.contact && turn * g.z >= 18 && g.condition === 100) safe++
      if (cut === 28 || cut === 30) {
        assert.ok(turn * g.z >= 18 && Math.abs(g.x - 40) < 3)
        assert.ok(Math.abs(g.angle - (turn > 0 ? 0 : Math.PI)) < 0.08)
      }
    }
    assert.ok(safe >= 6)
  }
})

test('擦过文化宫外墙可顺势滑离，正撞仍停车并扣车况，低速停车不伤人', () => {
  const g = Object.assign(clearRoad(), { x: 7.32, z: -22, speed: 10, angle: 0.22, runup: 4 })
  let grazed = false
  for (let i = 0; i < 19; i++) {
    update(g, 0, 0, 0.025, false, { gas: 1 })
    if (getMotion(g).impact > 0) grazed = true
    assert.ok(walkable(g.x, g.z, true) && !blocked(g, taxi(g)))
  }
  assert.ok(grazed && g.z > -17 && g.speed > 9)
  assert.equal(g.condition, 100)
  for (const slow of [false, true]) {
    const headOn = Object.assign(clearRoad(), {
      x: slow ? 6.5 : 3,
      z: -20,
      speed: slow ? 1 : 10,
      angle: Math.PI / 2,
      runup: 6,
    })
    update(headOn, 0, 0, 1.5, false, { gas: slow ? 0.12 : 1 })
    assert.equal(headOn.speed, 0)
    assert.equal(headOn.contact, '路边设施')
    assert.ok(!blocked(headOn, taxi(headOn)))
    assert.equal(headOn.condition === 100, slow)
    const x = headOn.x
    update(headOn, 0, 0, 0.5, false, { gas: -1, turn: 0.2 })
    assert.ok(headOn.x < x)
  }
})

test('停车擦肩与行人冲突分开处理，行人不会被沿墙滑移绕过', () => {
  const g = Object.assign(clearRoad(), {
    x: 2.44,
    z: -1,
    angle: -0.12,
    speed: 12,
    runup: 5,
    parked: [{ ...taxi({ x: 0, z: 0 }), condition: 100, style: 'sedan' }],
  })
  update(g, 0, 0, 0.3, false, { gas: 1 })
  assert.ok(g.z > 2 && g.speed > 10 && !blocked(g, taxi(g)))
  assert.equal(g.heat, 0)
  const p = Object.assign(clearRoad(), {
    x: 0,
    z: 0,
    angle: 0,
    speed: 10,
    runup: 5,
    people: [{ id: 1, x: 1.21, z: 2.78, r: 0.4, step: 0, rest: 10 }],
  })
  assert.match(update(p, 0, 0, 0.3, false, { gas: 1 }), /行人/)
  assert.equal(p.speed, 0)
  assert.equal(p.heat, 2)
  assert.ok(!blocked(p, taxi(p)))
})
