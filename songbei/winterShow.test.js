import test from 'node:test'
import assert from 'node:assert/strict'
import { Scene } from 'three'
import { nightShow, scatter } from './winterShow.js'

test('转动镜头不会带走已点燃的烟花，切换平面时隐藏', () => {
  const scene = new Scene()
  const draw = nightShow(scene, true)
  const g = { x: 1, z: 2, block: { fireworks: { at: 11, palette: 2 } } }
  const fire = scene.children[0]
  draw(g, true, 12, 0, { wind: 0 })
  assert.ok(fire.visible)
  const anchor = fire.position.clone()
  g.x += 6
  draw(g, true, 14, 1, { wind: 1 })
  assert.deepEqual(fire.position, anchor)
  draw(g, false, 15, 2, {})
  assert.equal(fire.visible, false)
})

test('碰撞瞬间带起雪雾，颗粒随时间消失', () => {
  const hit = { x: 3, z: 4, time: 3 }
  const draw = t => {
    const items = []
    scatter((...args) => items.push(args), hit, t, { winter: true }, 0)
    return items
  }
  assert.equal(draw(2).length, 0)
  assert.equal(draw(3.1).filter(i => i[0] === 'mist').length, 1)
  assert.ok(draw(3.2).some(i => i[0] === 'rock' && i[2] > 0))
  assert.equal(draw(4).length, 0)
})
