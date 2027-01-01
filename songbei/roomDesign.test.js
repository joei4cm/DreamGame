import test from 'node:test'
import assert from 'node:assert/strict'
import { buildings } from './addresses.js'
import { designFor, dressRoom } from './roomDesign.js'
import { solarPath } from './climate.js'
import { performanceAt } from './speech.js'
import lines from './shopLines.json' with { type: 'json' }
import capture from './capture.json' with { type: 'json' }
import { humanShapes } from './humanSculpt.js'

test('每个门牌都有固定布景，正视与俯视不堵中央通道', () => {
  const rooms = new Set(),
    seeds = new Set()
  for (const b of buildings) {
    const d = designFor(b)
    rooms.add(d.family)
    seeds.add(d.seed)
    const read = (top) => {
      const out = []
      dressRoom(
        (type, ...coords) => {
          assert.ok(type && coords.every(Number.isFinite), b.name + ' ' + type + ' ' + coords)
          const [x, y, z, w, h, l] = coords
          assert.ok(
            Math.abs(x) - w / 2 > 0.68 || Math.abs(z) - l / 2 > 3 || y - h / 2 > 2.2 || y + h / 2 < 0.1,
            b.name + ' ' + type + ' ' + coords,
          )
          out.push([type, ...coords])
        },
        b,
        0.72,
        777,
        top,
        false,
      )
      return out
    }
    const a = read(false)
    assert.ok(a.length > 30)
    read(true)
    assert.deepEqual(a, read(false))
  }
  assert.equal(rooms.size, 26)
  assert.equal(seeds.size, buildings.length)
})
test('季节、太阳方位与日中高度', () => {
  for (let season = 0; season < 4; season++) {
    const am = solarPath(480, season),
      pm = solarPath(960, season)
    assert.ok(am[0] < 0 && pm[0] > 0 && Math.abs(am[1] - pm[1]) < 1e-7)
    assert.ok(Math.abs(Math.hypot(...am) - 1) < 1e-7)
    assert.deepEqual(am, solarPath(1920, season))
  }
  assert.ok(solarPath(720, 2)[1] > solarPath(720, 0)[1])
})
test('八位主要角色加载高密度头网格，口型在静音后复位', () => {
  assert.equal(
    Object.entries(humanShapes).filter(([name, s]) => name.startsWith('visage') && s.index.count === 56700)
      .length,
    8,
  )
  assert.ok(capture.every((row) => row.length === 24 && row.every(Number.isFinite)))
  for (const id of Object.keys(lines)) {
    const rest = performanceAt(id, 100)
    assert.deepEqual([rest.jaw, rest.spread, rest.protrude], [0, 0, 0])
    const seq = Array.from({ length: 180 }, (_, i) => performanceAt(id, i / 40))
    assert.ok(
      seq.every((item) => Object.values(item).every(Number.isFinite)),
      id,
    )
    assert.ok(
      seq.some((item) => item.spread > 0 || item.protrude > 0),
      id,
    )
  }
})
