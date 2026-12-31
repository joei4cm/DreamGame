import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chaseYaw, cameraLimit, followRig, streetBoom, pedestrianLift, clearRoof } from './followCamera.js'
test('camera follows through wrap and eases after manual rotation', () => {
  const g = { speed: 17, angle: Math.PI - 0.02 }
  const m = { slip: 0 }
  assert.equal(chaseYaw(1, g, m, 0.02, 0), 1)
  const y = chaseYaw(0.01, g, m, 0.02, 1)
  assert.ok(y < 0.01 && y > -0.02)
})
test('camera clears old and rotated outlying buildings; braking does not snap the lens', () => {
  assert.ok(cameraLimit(10, 19, 1, 0, 9, []) < 1.5)
  assert.ok(cameraLimit(105, 98, 1, 0, 9, [{ bx: 115, bz: 98, cos: 0, sin: 1 }]) < 5.5)
  const g = { x: 0, z: 0, speed: 22 }
  const run = followRig(),
    frame = (t) => run(g, t, 0, { yawRate: 0, pitch: 0 }, false, 1, [])
  const fast = frame(1)
  g.speed = 0
  assert.ok(fast.fov - frame(1.03).fov < 1)
  assert.ok(frame(3).fov < fast.fov - 4)
})

test('影院墙边沿街跑动，镜头留在街侧并避开招牌', () => {
  for (const dir of [-1, 1]) {
    const view = streetBoom(dir * 11.36, -20, dir * 0.53, 0.848, 5.97, [])
    assert.ok(view.dx * dir < -0.8 && view.lift < 1 && view.dz > 4)
  }
  const fromDoor = streetBoom(11.52, -20, -0.53, 0.848, 5.97, [])
  assert.ok(fromDoor.dx < -3 && fromDoor.dz > 4 && fromDoor.lift === 0)
  const clear = streetBoom(0, 0, 0, 1, 5, [])
  assert.deepEqual(clear, { dx: 0, dz: 5, lift: 0 })
})

test('步行镜头越过横穿视线的面包车，驶离后平稳复位，忽略身后与侧街的车', () => {
  const f = pedestrianLift(),
    van = { x: 0, z: 3, angle: Math.PI / 2, style: 'van' }
  const g = { x: 0, z: 0, traffic: [van] }
  const at = (t) => f(g, t, 0, 5.95, 2.19)
  const high = at(0)
  assert.ok(high > 1 && high <= 2.55)
  van.x = 6
  assert.ok(at(0.05) > 0 && at(0.1) < high)
  for (let i = 2; i < 28; i++) at(i * 0.1)
  assert.ok(at(2.9) < 0.001)
  van.x = 0
  van.z = -3
  assert.equal(at(4), 0)
})

test('面包车横穿时视野避开车顶，跟随距离不突变成头顶俯视', () => {
  const f = pedestrianLift()
  const van = { x: 0, z: 2.6, angle: Math.PI / 2, style: 'van' }
  const g = { x: 0, z: 0, traffic: [van] }
  for (const dz of [3.58, 5.01]) {
    const boom = { dx: 0, dz }
    const height = clearRoof(boom, 2.055, f(g, dz, 0, dz, 2.055))
    assert.ok(Math.abs(Math.hypot(boom.dz, height - 1.19) - Math.hypot(dz, 2.055 - 1.19)) < 1e-6)
    assert.ok(Math.atan2(height - 1.19, boom.dz) < Math.PI / 3)
    assert.ok(1.19 + (height - 1.19) * (van.z - 1.18) / boom.dz >= 2.24 - 1e-6)
  }
})
