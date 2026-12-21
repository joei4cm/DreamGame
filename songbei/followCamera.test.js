import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chaseYaw, cameraLimit, followRig, streetBoom } from './followCamera.js'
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
