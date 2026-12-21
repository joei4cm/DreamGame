import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRows } from '../languages/build.mjs'
import { start, decode, current, resolve, enemyHit, act } from './journey.js'
import { road } from './story.js'
import { sites, nearest, answer } from './world.js'
import { tales, availableStop, unfinished, countTales, memory, recollection } from './tales.js'

const stop = (key) => sites.find((p) => p.kind === 'tale' && p.key === key)
function visit(s, p) {
  Object.assign(s, { x: p.x, d: p.d })
  s.pack.pin = p.id
  assert.equal(nearest(s)?.id, p.id, p.key)
}
const reload = (s) => decode(JSON.stringify(s))
const silent = () => {}

test('All encounters, optional routes, testimony order and one-time rewards survive saves', () => {
  for (const choice of [0, 1]) {
    let s = start()
    assert.equal(recollection(s), '')
    for (const t of tales) {
      Object.assign(s, { c: t.c, i: road[t.c].steps.length - 1, hp: 33, sp: 23 })
      const stops = t.stops.map(([key]) => stop(key))
      if (t.parallel && choice) stops.reverse()
      for (const p of stops) {
        visit(s, p)
        assert.equal(answer(s, p, p.answers.length), false)
        if (t.parallel && unfinished(s, t).length === 1) {
          assert.equal(answer(s, p, 0), false)
          assert.equal(answer(s, p, 0, 'envy'), false)
          assert.equal(s.hp, 33)
        }
        assert.equal(answer(s, p, p.answers.length > 1 ? choice : 0, 'pickthank'), true)
        s = reload(s)
        assert.equal(answer(s, p, 0, 'pickthank'), false)
      }
      assert.equal(memory(s, t), t.record[choice] || t.record[0])
      assert.equal(s.hp, 53)
      assert.equal(s.sp, 100)
    }
    assert.equal(countTales(s), 10)
    assert.equal(Object.keys(s.memories).length, 21)
    assert.match(recollection(s), /虚望/)
  }
})
test('Legacy save, wrong order, remote answers, practice and gated clues', () => {
  const s = start()
  delete s.memories
  assert.deepEqual(reload(s).memories, {})
  for (const memories of [null, [], { foo: 0 }, { obstinate: 0 }, { obstinate: 9 }])
    assert.throws(() => reload({ ...s, memories }))
  s.memories = {}
  s.i = 1
  const p = stop('obstinate')
  assert.equal(answer(s, p, 0), false)
  visit(s, p)
  assert.equal(availableStop({ ...s, practice: true }, p), false)
  assert.equal(answer(s, p, 1), true)
  assert.equal(availableStop(s, stop('prints')), false)
  s.i++
  assert.equal(availableStop(s, stop('prints')), true)
  assert.throws(() => reload({ ...s, c: 10, i: 4, memories: { heart: 0 } }))
})
test('Backtracking to a skipped tale uses world coordinates without moving the main story', () => {
  const s = start(),
    p = stop('broom')
  Object.assign(s, { c: 2, x: p.x, d: p.d - 144 })
  assert.equal(answer(s, p, 0), true)
  assert.equal(reload(s).c, 2)
  assert.equal(s.i, 0)
})
function begin(c, i, memories, confess = false, turn = true) {
  const s = Object.assign(start(turn), { c, i, memories })
  const { x, d } = current(s)
  Object.assign(s, { x, d: d - 2, bag: [0, 1, 2, 3, 4] })
  resolve(s, silent, false, confess)
  return reload(s)
}
test('Apollyon remembers the challenge and recovery grants one riposte', () => {
  for (const turn of [false, true]) {
    const s = begin(4, 1, {}, true, turn)
    assert.equal(s.battle.intent, 1)
    s.battle.disarmed = true
    s.battle.focus = 0
    act(s, 'recover', silent)
    assert.equal(s.battle.riposte, true)
    assert.equal(s.battle.focus, 3)
    act(s, 'strike', silent)
    assert.equal(s.battle.riposte, false)
    assert.equal(begin(4, 1, {}).battle.intent, 0)
    s.battle.challenged = 'yes'
    assert.throws(() => reload(s))
  }
})
test('A warning from Sincere changes only the encounter on the Enchanted Ground', () => {
  const attack = begin(10, 2, { experience: 0, sincere: 0 })
  const guard = begin(10, 2, { experience: 0, sincere: 1 })
  assert.ok(attack.battle.open)
  assert.equal(guard.battle.open, false)
  enemyHit(guard, silent)
  assert.equal(guard.hp, 100)
  enemyHit(guard, silent)
  assert.ok(guard.hp < 100)
  assert.equal(begin(10, 2, {}).battle.open, false)
})
test('Tales have localised names, lines, answers and journal entries', () => {
  const rows = new Set(loadRows(new URL('.', import.meta.url).pathname).map((r) => r[0]))
  for (const t of tales) {
    for (const text of [
      t.title,
      ...t.record,
      ...t.stops.flatMap(([, , , speaker, , line, choices]) => [speaker, line, ...choices]),
    ])
      assert.ok(rows.has(text), text)
  }
})
