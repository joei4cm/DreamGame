import test from 'node:test'
import assert from 'node:assert/strict'
import { negative, keep, readPhotos } from './photos.js'
import { movingSites } from './scenery.js'
import { landmark } from './landmarks.js'
import { ids } from './cities.js'

const previous = { players: [{ at: 34 }, { at: 43 }], round: 4 }
const next = { players: [{ at: 34 }, { at: 42 }], flight: { id: 1, from: 43, to: 42 } }
const seats = [{ ai: false }, { ai: false }]
test('到站留影只在位置变化时触发，同屏旅客共享，电脑和联机对手不入册', () => {
  assert.equal(negative(previous, previous, seats), undefined)
  assert.equal(negative(next, next, seats), undefined)
  assert.deepEqual(negative(previous, next, seats, null, 123), {
    photo: { from: 43, to: 42, id: 1, taken: 123, round: 4 },
    mine: true,
  })
  assert.equal(negative(previous, next, seats, 0).mine, false)
  assert.equal(negative(previous, next, seats, 1).mine, true)
  assert.equal(negative(previous, next, [seats[0], { ai: true }], null).mine, false)
})

test('重访保留新照片，修改星标只更新一张，单条损坏或拒绝写入时仍可翻看', (t) => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  const store = Object.create({
    getItem(k) {
      return this[k]
    },
    setItem(k, v) {
      this[k] = v
    },
  })
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: store })
  t.after(() => {
    if (descriptor) Object.defineProperty(globalThis, 'localStorage', descriptor)
    else delete globalThis.localStorage
  })
  const { photo } = negative(previous, next, seats, 1, 123)
  const second = { ...photo, taken: 234 }
  keep(photo)
  keep(second)
  keep({ ...photo, star: true })
  store['voyage.photo.1.corrupt'] = '{'
  store['voyage.photo.1.234.1.127'] = JSON.stringify({ ...second, to: 127 })
  assert.deepEqual(readPhotos(), [second, { ...photo, star: true }])
  store.setItem = () => {
    throw Error('quota')
  }
  assert.equal(keep({ ...second, star: true }), false)
  assert.deepEqual(readPhotos(), [
    { ...second, star: true },
    { ...photo, star: true },
  ])
})
test('所有目的地都有合影模型，动态地标的姿态随时间变化', () => {
  for (const id of ids) {
    const base = landmark(id, { portrait: true })
    assert.ok(base.length > 0)
    if (!movingSites.includes(id)) continue
    const moving = landmark(id, { portrait: true, phase: Math.PI / 2 })
    assert.ok(moving.every((face) => face.slice(0, 3).every((v) => v.every(Number.isFinite))))
    assert.notDeepEqual(base, moving, '动态地标 ' + id)
  }
})
