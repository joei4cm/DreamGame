import test from 'node:test'
import assert from 'node:assert/strict'
import { bookmark, leaves } from './reading.js'

test('伴读按十二轮推进，与座次、分数和个人行动无关', () => {
  const pages = []
  for (let round = 1; round <= 4; round++)
    for (let step = 1; step <= 3; step++) {
      const page = bookmark({ round, step, turn: 0 })
      assert.equal(bookmark({ round, step, turn: 3 }), page)
      pages.push(leaves[page][0])
    }
  assert.equal(new Set(pages).size, 12)
  assert.equal(pages[0], '离开将亡城')
  assert.equal(pages[11], '天城')
  assert.equal(bookmark(null), 0)
})
