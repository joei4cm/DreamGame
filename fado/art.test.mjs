import test from 'node:test'
import assert from 'node:assert/strict'
import { areas, names } from './balance.js'
import { casting } from './performance.js'
import { stations } from './illumination.js'
import { phrase } from './audio.js'

test('每个行动在印刷面上都对应可区分的落点', () => {
  assert.equal(stations.length, areas.length)
  for (const [i, [x, y]] of stations.entries()) {
    assert.ok(x >= 75 && x <= 1125 && y >= 60 && y <= 780)
    for (const [a, b] of stations.slice(0, i)) assert.ok(Math.hypot(a - x, b - y) > 150)
  }
})
test('换人、续聘及看板轮替只显示当下的三人，复用原有模型', () => {
  const objects = []
  const { book, trio } = casting(objects, (parent, role, key) => {
    const model = { role, key, root: { visible: true } }
    parent.push(model)
    return model
  })
  const band = names.map((list, i) => ({ name: list[i + 1] }))
  book(band)
  const first = trio.slice()
  assert.deepEqual(
    trio.map((m) => m.key),
    [1, 2, 3],
  )
  book([null, { name: 'Manuel' }, band[2]])
  assert.equal(first[0].root.visible, false)
  assert.equal(first[1].root.visible, false)
  assert.equal(first[2].root.visible, true)
  assert.equal(trio[1].key, 3)
  book(band)
  assert.equal(objects.length, 5)
  assert.deepEqual(
    objects.filter((m) => m.root.visible),
    first,
  )
  assert.equal(trio[1], first[1])
})
test('无声卡时演奏时钟仍可推进，重拍后音符亮度衰减', () => {
  const start = phrase(0),
    next = phrase(0.05)
  assert.equal(start.count, 0)
  assert.ok(next.count > start.count && next.accent < start.accent)
})

import {
  townProjection,
  boardPoint,
  printPoint,
  sheet,
  districts,
  artistSlot,
  alfamaSVG,
} from './district-vector.js'
test('主板、印刷和触点同一比例，托盘换边也不拉伸', () => {
  for (const [w, h] of [
    [1440, 520],
    [820, 310],
    [370, 302],
    [540, 800],
    [284, 155],
    [255, 1500],
  ]) {
    const { unit, horizontal, side, cx, cy } = townProjection(w, h)
    assert.ok(Math.abs((horizontal * sheet.span) / (unit * sheet.rise) - 10 / 7) < 1e-10)
    assert.equal(side, w / h > 1.38)
    for (const [x, y] of [
      [0, 0],
      [1200, 840],
      ...stations,
      ...districts.flatMap((mid) => Array.from({ length: 6 }, (_, i) => artistSlot(mid, i))),
    ]) {
      const pt = boardPoint(x, y)
      assert.ok(Math.abs((pt.x - cx) * horizontal) <= w / 2 && Math.abs((pt.d - cy) * unit) <= h / 2)
      const [a, b] = printPoint(pt)
      assert.ok(Math.hypot(x - a, y - b) < 1e-9)
    }
  }
  const svg = alfamaSVG()
  assert.equal(svg.match(/href="#space"/g).length, 8)
  assert.match(svg, /viewBox="0 0 1200 840"/)
})
