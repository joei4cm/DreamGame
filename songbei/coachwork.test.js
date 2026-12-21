import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { vehicleShapes, shells } from './coachwork.js'
import { vehicles } from './vehicles.js'
import { roadCar } from './models.js'

test('冲压车身、玻璃、窗框和轮胎的顶点、法线、三角面、车轴间距', () => {
  const face = new T.Triangle()
  for (const [name, geo] of Object.entries(vehicleShapes)) {
    const { position, normal, color } = geo.attributes
    assert.equal(position.count, normal.count)
    if (color) assert.equal(color.count, position.count)
    for (const attr of Object.values(geo.attributes)) assert.ok(attr.array.every(Number.isFinite), name)
    for (let j = 0; j < geo.index.count; j += 3) {
      face.setFromAttributeAndIndices(position, ...geo.index.array.subarray(j, j + 3))
      assert.ok(face.getArea() > 1e-8, name + ' triangle ' + j / 3)
    }
    geo.computeBoundingBox()
    const box = geo.boundingBox
    assert.ok(box.min.x >= -1 && box.max.x <= 1 && box.min.z >= -2.25 && box.max.z <= 2.25, name)
  }
  for (const [id, body] of Object.entries(shells)) {
    assert.ok(Math.abs(2 * body.track - vehicles[id].wheelbase) < 0.001, id)
  }
})
function draw(style, distance, occupied = true) {
  const pieces = []
  roadCar(
    (type, ...params) => pieces.push({ type, params }),
    () => {},
    { x: 2, z: 4, angle: 1.21, style, color: 0x375e4f },
    true,
    65,
    1.04,
    false,
    true,
    { steer: 0.2, impact: 0, roll: 0.011, pitch: 0.013, occupied },
    1,
    distance,
  )
  assert.ok(pieces.every((p) => p.params.every(Number.isFinite)))
  return pieces
}
test('同车远景保留车身、玻璃和灯具，停放时去掉驾驶员，近景转向不漂移', () => {
  for (const style of [...Object.keys(shells), 'police', 'taxi']) {
    const near = draw(style, 3)
    const parked = draw(style, 3, false)
    const distant = draw(style, 28)
    const filter = (parts, prefix) => parts.filter((p) => p.type.startsWith(prefix))
    assert.ok(near.length > parked.length)
    for (const key of ['press_', 'tint_', 'seal_'])
      assert.deepEqual(filter(near, key), filter(distant, key))
    if (style !== 'police') assert.ok(distant.length < near.length * 0.45)
    const hubs = filter(near, 'rubberRing')
    assert.equal(hubs.length, 4)
    assert.equal(hubs.filter((p) => Math.abs(Math.sin(p.params[7] - 1.21)) > 0.01).length, 2)
  }
})
