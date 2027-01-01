import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, MeshBasicMaterial } from 'three'
import { batch } from './geometry.js'

test('街树挡住第三人称人物时让开视线，绕过后回到原位', () => {
  // Use a stand-in mesh here. Production bakes the tree geometry at build time.
  const scene = new Scene()
  const block = batch(scene, { poplar: ['box', new MeshBasicMaterial()] })
  for (const x of [0, 3]) block.streetProp('poplar', x, 0, 2, 1, .81, 1, 0x674933)
  block.flush()
  const heights = () => [13,29].map(i => scene.children[0].instanceMatrix.array[i])
  block.clearSight({x:0,z:5},0,0)
  assert.deepEqual(heights(),[-30,0])
  block.clearSight({x:0,z:-5},0,0)
  assert.deepEqual(heights(),[0,0])
})
