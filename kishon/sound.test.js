import test from 'node:test'
import assert from 'node:assert/strict'
import { position, tension, pulse } from './score.js'
import { soundscape, call, unlockAudio } from './sound.js'

test('score stays playable and bounded through three cycles at every chapter and dynamic', () => {
  const timbres = new Set()
  for (let chapter = 0; chapter <= 26; chapter++)
    for (const level of [0, 0.4, 0.9, 1]) {
      for (let i = 0; i < 192 * 3; i++) {
        const beat = pulse(i, chapter, level)
        assert.ok(beat.duration > 0.09 && beat.duration < 0.18)
        for (const { name, hz, volume, hold, pan } of beat.notes) {
          timbres.add(name)
          assert.ok(hz > 35 && hz < 1050)
          assert.ok(volume > 0 && volume < 0.2 && hold > 0 && Math.abs(pan) <= 1)
        }
      }
    }
  assert.equal(timbres.size, 7)
})
test('camera, gates and zoom attenuate the right flank', () => {
  assert.equal(position({ x: 0, z: 0 }, {}).level, 1)
  const u = { x: 20, z: 4 },
    p = position(u, { cx: 10, cz: 4, zoom: 1 })
  assert.ok(p.pan > 0)
  assert.ok(position(u, { cx: 10, cz: 4, zoom: 3 }).level < p.level)
  assert.ok(position(u, { cx: 30 }).pan < 0)
})
test('drums arrive with combat and leave during stealth, campaign state remains read-only', () => {
  const g = { time: 5, chapter: 0, units: [], arrows: [], effects: [] }
  const travel = tension(g, 'play')
  g.units = Array.from({ length: 12 }, () => ({ hp: 100, attackTime: 4.9 }))
  const battle = tension(g, 'play')
  assert.ok(battle > travel)
  const intense = pulse(6, 0, battle),
    quiet = pulse(6, 0, travel)
  assert.ok(intense.duration < quiet.duration)
  assert.ok(intense.notes.some((n) => n.name === 'drum'))
  assert.ok(!quiet.notes.some((n) => n.name === 'drum'))
  g.chapter = 1
  assert.ok(tension(g, 'play') < travel)
  Object.freeze(g)
  soundscape(g, { mode: 'play' })
  unlockAudio()
  call('signal')
})
