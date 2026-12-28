import test from 'node:test'
import assert from 'node:assert/strict'
import { portraits, witnesses, witnessNames } from './cast.js'
import { humanShapes } from './humanSculpt.js'
import { person } from './models.js'
import { paintFace, principals } from './portraitUV.js'

test('独立的肖像定位，眼睑不会把虹膜投到闭合的眼皮上', () => {
  const cells = new Set()
  for (const [id, [left, right, eyes, noseX, noseY, mouthX, mouthY]] of principals.entries()) {
    const pixel = (x, y) => {
      const [u, v] = paintFace(id, x, y)
      return [u * 1536, (1 - v) * 1024]
    }
    assert.ok(Math.abs(pixel(0, -0.461)[0] - noseX) < 1)
    assert.ok(Math.abs(pixel(0, -0.461)[1] - noseY) < 1)
    assert.ok(Math.abs(pixel(0, -0.721)[0] - mouthX) < 1)
    assert.ok(Math.abs(pixel(0, -0.721)[1] - mouthY) < 1)
    for (const s of [-1, 1]) {
      const top = pixel(s * 0.294, 0.019),
        bottom = pixel(s * 0.294, -0.041)
      assert.ok(Math.abs(top[0] - (s > 0 ? right : left)) < 1)
      assert.ok(top[1] < eyes - 5 && bottom[1] > eyes + 5)
    }
    cells.add(Math.floor(noseX / 384) + 4 * Math.floor(noseY / 512))
  }
  assert.equal(cells.size, 8)
})

test('八个近景网格有不同的纹理坐标，眼球与嘴唇保留独立形变', () => {
  const slots = new Set()
  for (const [name, mesh] of Object.entries(humanShapes)) {
    if (!name.startsWith('visage')) continue
    const { cells, delta, rest } = mesh.attributes
    const ids = new Set()
    for (let i = 0; i < cells.count; i++) {
      const u = cells.getY(i),
        v = cells.getZ(i)
      if (cells.getX(i)) {
        assert.equal(delta.getY(i), 0)
      } else if (Math.abs(rest.getX(i)) < 0.7 && rest.getZ(i) > -0.22 && Math.abs(rest.getY(i)) < 1.15) {
        ids.add(Math.floor(u * 4) + 4 * Math.floor((1 - v) * 2))
      }
    }
    assert.equal(ids.size, 1, name)
    slots.add([...ids][0])
  }
  assert.equal(slots.size, 8)
})

test('人物近景与案件使用相同人物，浏览不更换职业或服装', () => {
  assert.equal(portraits.length, 3 + witnessNames.length)
  for (const [id, role] of portraits) {
    if (id) assert.ok(witnesses.includes(portraits.find((x) => x[0] === id)))
    const parts = []
    person((name) => parts.push(name), 0, 0, 0, role, 0, 2, true, { run: 0, acting: { look: 0 } }, false, id)
    assert.equal(parts.filter((x) => x.startsWith('visage')).length, 1)
    assert.equal(parts.filter((x) => x.endsWith('Hair')).length, 1)
  }
})

test('近景细分保留眼球与表情分界，远处退回基础网格，切回近景复用缓冲', async () => {
  const { Scene, PerspectiveCamera } = await import('three')
  const { batch } = await import('./geometry.js')
  const scene = new Scene(),
    camera = new PerspectiveCamera()
  const { put, flush } = batch(scene, {}, true)
  function draw(z) {
    camera.position.z = z
    for (const key of ['visageM', 'longHair']) put(key, 0, 0, 0, 1, 1, 1, 0)
    flush(camera)
    return scene.children.map((m) => m.geometry)
  }
  const [close, hair] = draw(1)
  assert.equal(close.index.count, humanShapes.visageM.index.count * 4)
  const { cells, delta, position } = close.attributes
  for (const a of Object.values(close.attributes)) {
    assert.equal(a.count, position.count)
    assert.ok(a.array.every(Number.isFinite))
  }
  for (let i = 0; i < position.count; i++) {
    const eye = cells.getX(i)
    assert.ok(eye === 1 || eye === 0)
    if (eye) assert.equal(delta.getY(i), 0)
  }
  const [far, short] = draw(10)
  assert.equal(far, humanShapes.visageM)
  assert.ok(short.index.count > 0 && short.index.count < hair.index.count)
  assert.equal(short.attributes.position, hair.attributes.position)
  const again = draw(1)
  assert.equal(again[0], close)
  assert.equal(again[1], hair)
})

test('眼球取自各自肖像的左右虹膜，头颈所有开放边均收进衣领', () => {
  for (const [name, mesh] of Object.entries(humanShapes)) {
    if (!name.startsWith('visage')) continue
    const { cells, position, rest } = mesh.attributes
    const ids = new Set()
    const eyes = new Set()
    const boundary = new Set()
    const triangles = mesh.index.array
    for (let i = 0; i < triangles.length; i++) {
      const a = triangles[i],
        b = triangles[i + (i % 3 === 2 ? -2 : 1)]
      const edge = Math.min(a, b) * position.count + Math.max(a, b)
      if (!boundary.delete(edge)) boundary.add(edge)
    }
    assert.ok(boundary.size > 0)
    for (const key of boundary) {
      for (const i of [Math.floor(key / position.count), key % position.count]) {
        assert.ok(position.getY(i) < 1.43, name)
        assert.ok(Math.hypot(position.getX(i), position.getZ(i)) < 0.08, name)
      }
    }
    for (let i = 0; i < cells.count; i++) {
      if (cells.getX(i) === 0) continue
      const u = cells.getY(i),
        v = 1 - cells.getZ(i)
      const id = Math.floor(u * 4) + 4 * Math.floor(v * 2)
      const side = Number(rest.getX(i) > 0)
      ids.add(id)
      eyes.add(side)
      assert.ok(Math.abs(principals[id][side] - u * 1536) < 0.01, name)
      assert.ok(Math.abs(principals[id][2] - v * 1024) < 0.01, name)
    }
    assert.equal(ids.size, 1)
    assert.equal(eyes.size, 2)
  }
})
test('八人站立时双腕自然垂落，衣袖和裤腿接到袖口与裤裆', () => {
  for (const [id, role] of portraits) {
    for (let k = 0; k < 16; k++) {
      const parts = []
      person((name, x, y) => parts.push({ name, y }), 0, 0, 0, role, 0, k / 2, true, { run: 0 }, false, id)
      const wrists = parts.filter(({ name }) => name === 'restR' || name === 'restL')
      assert.equal(wrists.length, 2)
      assert.ok(Math.abs(wrists[0].y - wrists[1].y) < 0.036)
      assert.equal(parts.filter(({ name }) => name === 'knitCuff').length, 2)
      assert.ok(parts.some(({ name }) => name === 'denimSeat'))
    }
  }
})
