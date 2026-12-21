import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { apollyon } from './avenger.js'
import { wicket } from './borough.js'
import { places } from './scenery.js'
import { inDistrict } from './world.js'

// Exercise the actual geometry constructors without decoding browser images on Node.
test('both wicket leaves swing inward and can close for a new game', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const root = new T.Group()
  const open = wicket(root, 0, 0, 0)
  const [left, right] = root.children[0].children
  assert.equal(open(0, false), 0)
  assert.equal(open(2, true), 1)
  assert.ok(left.rotation.y > 1.5 && right.rotation.y < -1.5)
  assert.equal(open(0.05, false), 0)
})
test('the flame anchor survives batching and follows the head through a strike', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const foe = apollyon()
  const { muzzle, pose } = foe.userData
  pose(0)
  const p = muzzle.getWorldPosition(new T.Vector3())
  assert.ok(p.y > 2 && p.z > 0.7)
  pose(0.5, 0, 0.5)
  assert.ok(p.distanceTo(muzzle.getWorldPosition(new T.Vector3())) > 0.15)
})

test('harvest hides fruit without removing the arbor', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const root = new T.Group()
  const orchard = places(root, 1, () => 0, () => 0.1)
  const site = inDistrict[1].find((p) => p.kind === 'vine')
  const vine = root.children.find((o) => o.position.x === site.x && o.position.z === -site.d)
  const grapes = vine.children.at(-1)
  orchard.update(1, { d: site.d, pack: { used: [] } })
  assert.ok(grapes.visible)
  orchard.update(2, { d: site.d, pack: { used: [site.id] } })
  assert.ok(vine.visible)
  assert.equal(grapes.visible, false)
})
