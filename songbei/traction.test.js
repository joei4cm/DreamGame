import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { drive, getMotion } from './motion.js'
import { bodyRecoil, coast, manifold, strikeCar } from './crash.js'
import { tyreTrail } from './tyreTrail.js'
import { loadPhysics } from './physics.js'
await loadPhysics()

test('雪堤增加阻力，压井盖时轮胎回馈短脉冲，离开后弹簧复位', () => {
  function run(x) {
    const g = { x, z: 2, angle: 0, speed: 12 }
    let peak = 0,
      height = 0
    for (let i = 0; i < 120; i++) {
      const d = drive(g, { gas: 1 }, 0.01, 26, '雪')
      g.z += d.dz * 0.01
      const m = getMotion(g)
      peak = Math.max(peak, m.rumble)
      height = Math.max(height, Math.abs(m.roadLift))
    }
    return { m: getMotion(g), speed: g.speed, peak, height }
  }
  const covered = run(1.417 + 0.812)
  const dry = run(3.6),
    bank = run(7.2)
  assert.ok(covered.peak > 0.29 && covered.height > 0.003)
  assert.ok(covered.m.rumble < 0.01 && Math.abs(covered.m.roadLift) < 0.001)
  assert.equal(dry.peak, 0)
  assert.ok(bank.speed < dry.speed - 0.7 && bank.m.surfaceGrip < dry.m.surfaceGrip)
})

test('被追尾一方悬架抬头后复位，低帧率下滑移距离不打折', () => {
  function driveOff(dt) {
    const a = { x: 0, z: 0, w: 1.02, l: 2.31, angle: 0 }
    const b = { ...a, z: 4.58, style: 'coupe' }
    const g = { ...a, time: 0, car: { style: 'pickup' } }
    strikeCar(g, a, b, manifold(a, b, { ...a, z: -0.4 }), 0, 22, true)
    assert.ok(bodyRecoil(b, 0.09).pitch < -0.02)
    assert.equal(bodyRecoil(b, 2), null)
    assert.equal(bodyRecoil({ ...b }, 0.09), null)
    for (let t = 0; t < 0.3999; t += dt) coast(b, dt, () => true)
    return b.z
  }
  assert.ok(Math.abs(driveOff(0.1) - driveOff(0.01)) < 0.03)
})

test('胎痕一批绘制，左右连续、回绕有上限、传送和离车立即清空', () => {
  const scene = new T.Scene()
  const trace = tyreTrail(scene, true)
  const mesh = scene.children[0]
  const draw = (i) => trace({ x: 1, z: i * 0.25, angle: 0 }, 1 + i * 0.01, 0.52)
  for (let i = 0; i < 200; i++) draw(i)
  const data = mesh.geometry
  assert.equal(data.drawRange.count, 80 * 12)
  assert.equal(data.attributes.position.getZ(2), data.attributes.position.getZ(8))
  assert.equal(scene.children.length, 1)
  draw(400)
  assert.equal(mesh.visible, false)
  draw(401)
  assert.equal(mesh.visible, true)
  trace(null, 5, 0)
  assert.equal(mesh.visible, false)
})
