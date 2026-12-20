import test from 'node:test'
import assert from 'node:assert/strict'
import { festivalFor, nights } from './festival.js'
test('节庆从第一轮开始，每三轮切换，跨年后回到游行', () => {
  assert.deepEqual(
    Array.from({ length: 10 }, (_, i) => festivalFor(i + 1)),
    [0, 0, 0, 1, 1, 1, 2, 2, 2, 0],
  )
  assert.equal(nights.length, 3)
})
