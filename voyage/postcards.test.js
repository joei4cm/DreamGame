import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { ids, place } from './cities.js'
import { guide } from './postcards.js'
import { score } from './music.js'
import { postcard, coupon } from './paper.js'

test('all board spaces have their own illustrated travel notes and music', () => {
  assert.equal(guide.length, ids.length + 1)
  const titles = new Set(),
    themes = new Set(),
    tracks = new Set()
  for (const i of ids) {
    const c = guide[i]
    assert.equal(c.city, place(i))
    assert.ok(c.teaser.length >= 8 && c.story.length >= 25, c.city)
    assert.ok(existsSync(new URL('./flags/' + c.flag + '.svg', import.meta.url)))
    assert.match(c.motif, /^[0-9]{8}$/)
    const music = score(i)
    assert.ok(music.length > 20 && music.notes.length >= 100)
    let start = -1
    for (const note of music.notes) {
      assert.ok(note.at >= start && note.at < music.length && note.len > 0)
      assert.ok(Number.isFinite(note.pitch))
      start = note.at
    }
    titles.add(c.track)
    themes.add(c.motif)
    tracks.add(music.notes.map((n) => n.pitch).join(','))
  }
  for (const items of [titles, themes, tracks]) assert.equal(items.size, ids.length)
})

test('physical card references keep their numbers and ticket choices retain color indexes', () => {
  for (const [i, landmark] of [
    [18, '祖国母亲在召唤'],
    [41, '韩服'],
    [43, '雪景'],
    [81, '好望角'],
    [8, '勃兰登堡门'],
    [10, '罗马斗兽场'],
  ]) {
    assert.ok(postcard(i).includes('<h3>' + landmark + '</h3>'))
  }
  for (let i = 0; i < 5; i++) {
    assert.match(coupon(i, 0, '领取', true), /disabled/)
    assert.ok(coupon(i, 1, '弃掉').includes('data-do="choose-' + i + '"'))
  }
})
