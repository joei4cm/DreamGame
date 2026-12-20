import test from 'node:test'
import assert from 'node:assert/strict'
import { names, landmark } from './landmarks.js'
import { render } from './miniature.js'
import { passenger } from './passengers.js'
import { colors, transport, vehicles } from './transport.js'
import { ids, links } from './cities.js'

test('every location and polar station has a renderable named model', () => {
  assert.equal(names.length, ids.length + 1)
  for (const i of ids) {
    const mesh = landmark(i)
    assert.ok(names[i] && mesh.length > 0)
    for (const face of mesh) {
      assert.ok(
        face.slice(0, 3).every((v) => v.length === 3 && v.every(Number.isFinite)),
        names[i],
      )
      assert.ok(Number.isInteger(face[3]))
    }
    const data = render(mesh, 48, 0.35, 0.31)
    assert.ok(data.filter((v, k) => k % 4 === 3 && v).length > 100, names[i])
  }
})
test('changing the camera changes the projected landmark', () => {
  const mesh = landmark(58)
  assert.notDeepEqual(render(mesh, 90, 0.35), render(mesh, 90, 1.4))
})
test('transport is symmetric for all 155 routes and six passengers have all ride types', () => {
  const used = new Set()
  assert.equal(links.length, 155)
  for (const [a, b] of links) {
    const ride = transport(a, b)
    assert.equal(ride, transport(b, a))
    assert.ok(vehicles[ride])
    used.add(ride)
  }
  assert.equal(used.size, 6)
  assert.equal(transport(60, 2), 4)
  assert.equal(transport(82, 83), 6)
  assert.equal(transport(44, 45), 3)
  colors.forEach((_, id) =>
    vehicles.forEach((_, kind) => {
      const mesh = passenger(id, kind)
      assert.ok(mesh.length > 0)
      assert.ok(mesh.every((face) => face.slice(0, 3).every((p) => p.every(Number.isFinite))))
    }),
  )
})
