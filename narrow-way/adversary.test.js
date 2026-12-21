import { test } from 'node:test'
import assert from 'node:assert/strict'
import { rehearse, enemyHit, tick, decode, act } from './journey.js'
import { footprint, counter, family } from './adversary.js'
import { landscape, spatial } from './soundscape.js'
import { errand } from './routine.js'
import clips from './capture.json' with { type: 'json' }
import bank from './foley.json' with { type: 'json' }
const noop = () => {}
test('Apollyon winds up once, with three distinct impact points after disarming', () => {
  const s = rehearse(0),
    b = s.battle
  assert.equal(footprint(s)[0].d, b.d)
  Object.assign(b, { timer: 1.15, fallen: true, intent: 1 })
  const events = []
  for (let i = 0; i < 12; i++) tick(s, 0.05, { r: 0, f: 0 }, (name) => events.push(name))
  assert.equal(events.filter((n) => n === 'foretell').length, 1)
  const targets = footprint(s)
  assert.equal(targets.length, 3)
  s.x = targets[0].x
  const hp = s.hp
  enemyHit(s, noop)
  assert.ok(s.hp < hp)
  assert.equal(b.aim, undefined)
})
test('prayer breaks whisper, shielding prevents it', () => {
  const s = rehearse(1)
  s.battle.focus = 2
  enemyHit(s, noop)
  assert.equal(s.battle.focus, 1)
  assert.ok(s.battle.hushed)
  assert.equal(counter(s, 'heavy'), 1.25)
  assert.ok(!s.battle.hushed)
  s.guard = 0.75
  enemyHit(s, noop)
  assert.ok(!s.battle.hushed)
})
test('rift drains stamina and heals only on a hit, not after leaving the marked area', () => {
  for (const moved of [true, false]) {
    const s = rehearse(2),
      b = s.battle
    b.hp = 102
    b.aim = { x: s.x, d: s.d }
    assert.equal(footprint(s).length, 3)
    if (moved) s.d -= 3
    enemyHit(s, noop)
    assert.equal(s.sp, moved ? 100 : 84)
    assert.equal(b.hp, moved ? 102 : 110)
  }
})
test('silk impedes movement, persists through save and breaks on heavy contact', () => {
  const s = rehearse(3),
    free = rehearse(3)
  enemyHit(s, noop)
  assert.ok(s.battle.bound)
  assert.equal(decode(JSON.stringify(s)).battle.bound, true)
  const x = s.x
  for (const a of [s, free]) tick(a, 0.06, { f: 0, r: 1 }, noop)
  assert.ok(s.x > x && s.x < free.x)
  act(s, 'heavy', noop)
  assert.ok(!s.battle.bound)
})
test('turn based dodge counters all four opening attacks', () => {
  for (let i = 0; i < 4; i++) {
    const s = rehearse(i, true)
    assert.equal(family(s), i)
    const hp = s.hp
    act(s, 'dash', noop)
    assert.equal(s.hp, hp)
    assert.equal(s.battle.round, 1)
    assert.ok(!s.battle.bound && !s.battle.hushed)
  }
})
test('resident timetables vary by time, weather and trial', () => {
  const job = (elapsed, w = '晴光', trial = false) => errand(6, 0, 45, elapsed, w, trial)
  assert.equal(job(0).activity, 'craft')
  assert.notEqual(job(12).d, job(0).d)
  assert.ok(job(12, '风暴').shelter)
  assert.ok(job(12, '夜雾').shelter)
  assert.ok(job(12, '晴光', true).watch)
})
test('field beds and relative stereo direction track listener', () => {
  const s = { c: 7, d: 40, x: 0, yaw: 0 }
  assert.ok(landscape(s, '晴光').birds)
  assert.ok(landscape(s, '夜雾').crickets)
  assert.ok(landscape(s, '雨幕').stream)
  assert.ok(!landscape(s, '风暴').birds)
  assert.ok(spatial(s, 3, 40).pan > 0)
  s.yaw = Math.PI
  assert.ok(spatial(s, 3, 40).pan < 0)
  assert.ok(spatial(s, 4, 40).gain > spatial(s, 9, 40).gain)
})
test('nine full motion takes and nonoverlapping foley slices', () => {
  assert.equal(Object.keys(clips).length, 9)
  for (const take of Object.values(clips))
    assert.ok(take.length && take.every((row) => row.length === 16 && row.every(Number.isFinite)))
  let end = 0
  for (const [at, len] of Object.values(bank)) {
    assert.ok(at >= end && len > 0)
    end = at + len
  }
  assert.ok(end <= 19.49)
})
