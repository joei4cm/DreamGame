import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { ids, place } from './cities.js'
import { guide } from './postcards.js'
import { score } from './score.js'
import { voices } from './music.js'
import { themes, programme } from './heritage.js'
import { editions } from './scores/index.js'
import { postcard, coupon } from './paper.js'

test('all board spaces have their own illustrated travel notes and music', () => {
  assert.equal(guide.length, ids.length + 1)
  const titles = new Set(),
    tracks = new Set()
  for (const i of ids) {
    const c = guide[i]
    assert.equal(c.city, place(i))
    assert.ok(c.teaser.length >= 8 && c.story.length >= 25, c.city)
    assert.ok(existsSync(new URL('./flags/' + c.flag + '.svg', import.meta.url)))
    assert.ok(c.context.length >= 10)
    titles.add(c.track)
    if (!programme[i]) assert.match(c.motif, /^[0-9]{8}$/)
    const music = score(i)
    if (music.file) {
      assert.ok(existsSync(new URL(music.file, import.meta.url)))
      tracks.add(music.file)
      continue
    }
    assert.ok(music.length > 20 && music.notes.length >= 70)
    let start = -1
    for (const note of music.notes) {
      assert.ok(note.at >= start && note.at < music.length && note.len > 0)
      assert.ok(Number.isFinite(note.pitch))
      assert.ok(voices.includes(note.voice) && note.gain > 0, c.city)
      start = note.at
    }
    tracks.add(music.notes.map((n) => n.pitch).join(','))
  }
  for (const items of [titles, tracks]) assert.equal(items.size, ids.length)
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

test('historical editions preserve credits, metre and the opening of the 1804 Jasmine tune', () => {
  for (const [id, e] of Object.entries(editions)) {
    assert.ok(programme[id] && e.source.startsWith('https://') && e.credit && e.license)
    assert.equal(e.parts.length, e.voices.length)
    for (const part of e.parts) assert.equal(part.length % 4, 0)
  }
  for (const value of Object.values(themes)) {
    const bars = value[6].split('|')
    assert.equal(bars.length, value[7].split(' ').length)
    assert.ok(bars.every((t) => t.trim().split(' ').length === value[2]))
  }
  assert.deepEqual(
    score(37)
      .notes.filter((n) => n.voice === 'flute')
      .slice(0, 7)
      .map((n) => n.pitch),
    [71, 71, 74, 76, 79, 79, 76],
  )
  assert.equal(guide[15].track, '四小天鹅舞曲')
  assert.equal(guide[3].edition, '历史录音')
})
