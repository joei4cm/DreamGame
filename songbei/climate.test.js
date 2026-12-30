import test from 'node:test'
import assert from 'node:assert/strict'
import { conditions, doorstep } from './climate.js'
import { person } from './models.js'
import { props } from './joinery.js'

test('all 64 weather fronts, including midnight and new year, blend continuously', () => {
  for (let minutes = 360; minutes <= 23040; minutes += 360) {
    for (const boundary of [minutes - 8, minutes, minutes + 8]) {
      const left = conditions({ minutes: boundary - 0.001 }),
        right = conditions({ minutes: boundary + 0.001 })
      for (const k of ['wet', 'water', 'snow', 'fog', 'cloud', 'wind', 'storm']) {
        assert.ok(Math.abs(left[k] - right[k]) < 0.001, k + ' at ' + boundary)
      }
    }
    assert.deepEqual(conditions({ minutes }), conditions({ minutes: minutes + 23040 }))
  }
})
test('rain ends before the street dries, and lightning leads the thunder', () => {
  const storm = { minutes: 13800 }
  assert.equal(conditions(storm, 0).flash, 0)
  assert.ok(conditions(storm, 11.94).flash > 0.98)
  assert.equal(conditions(storm, 11.94).thunder, 0)
  assert.ok(conditions(storm, 13.5).thunder > 0.95)
  const noon = 6 * 1440 + 720
  assert.equal(conditions({ minutes: noon + 20 }).wet, 0)
  assert.ok(conditions({ minutes: noon + 20 }).water > 0.58)
  assert.equal(conditions({ minutes: noon + 93 }).water, 0)
})
test('only early indoor steps track in slush, and marks dry or reset between visits', () => {
  const soles = doorstep(),
    room = { walk: 0.62, angle: 0, x: 0, z: 1 }
  const air = conditions({ minutes: 1230 })
  const first = soles(room, air, 1)
  assert.equal(first.length, 1)
  room.walk += 0.53
  const next = soles(room, air, 1.3)
  assert.ok(next[1].x * first[0].x < 0)
  assert.ok(next[0].scale < first[0].scale)
  assert.equal(soles(room, air, 14).length, 0)
  assert.equal(soles({ ...room }, conditions({ minutes: 8 * 1440 + 845 }), 1).length, 0)
})
test('weather props have finite normals and summer walkers shed their winter scarf', () => {
  for (const mesh of Object.values(props)) {
    for (const key of ['position', 'normal']) assert.ok(mesh.attributes[key].array.every(Number.isFinite))
  }
  function walker(minutes, umbrella) {
    const parts = []
    person(
      (name, ...a) => {
        assert.ok(a.slice(0, 6).every(Number.isFinite), name)
        parts.push(name)
      },
      0,
      0,
      0.4,
      1,
      1.2,
      3,
      true,
      { run: 0.6, air: conditions({ minutes }), umbrella },
      false,
      0,
    )
    return parts
  }
  assert.ok(walker(1230, false).includes('shawl'))
  const parts = walker(13800, true)
  assert.ok(!parts.includes('shawl'))
  assert.equal(parts.filter((t) => t === 'parasol').length, 1)
})
