import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  encounters,
  rehearse,
  start,
  resolve,
  current,
  beginAction,
  enemyHit,
  focus,
  tick,
  decode,
} from './journey.js'
import { stroke, contact, duration } from './motion.js'
const idle = { f: 0, r: 0 },
  noop = () => {}
function valley(weapon = 1, turn = false) {
  const s = Object.assign(start(turn), { c: 4, i: 1, weapon, freed: true, bag: [0, 1, 2, 3, 4] })
  const q = current(s)
  s.x = q.x
  s.d = q.d - 2.5
  resolve(s, noop)
  return s
}
test('strike lands once at contact, including a save during anticipation', () => {
  let s = valley()
  const hp = s.battle.hp
  beginAction(s, 'strike', noop)
  beginAction(s, 'skill', noop)
  tick(s, 0.12, idle, noop)
  assert.equal(s.battle.hp, hp)
  s = decode(JSON.stringify(s))
  tick(s, 0.06, idle, noop)
  assert.equal(s.battle.hp, hp - 26)
  tick(s, 0.08, idle, noop)
  assert.equal(s.battle.hp, hp - 26)
})
test('missing a skill costs time but does not spend courage', () => {
  const s = valley()
  const hp = s.battle.hp
  beginAction(s, 'skill', noop)
  s.d -= 10
  for (let i = 0; i < 4; i++) tick(s, 0.1, idle, noop)
  assert.equal(s.battle.hp, hp)
  assert.equal(focus(s.battle), 3)
  assert.ok(s.cd > 0)
})
test('turn skills interrupt, ward or heal once and require recharge', () => {
  for (const weapon of [0, 1, 2]) {
    const s = valley(weapon, true)
    s.hp = 60
    s.sp = 30
    const hp = s.battle.hp
    beginAction(s, 'skill', noop)
    const b = s.battle
    assert.ok(b.hp < hp)
    assert.equal(b.round, weapon ? 1 : 0)
    if (!weapon) assert.equal(s.sp, 100)
    if (weapon === 1) assert.equal(s.hp, 60)
    if (weapon === 2) assert.ok(s.hp > 60)
    const left = b.hp
    beginAction(s, 'skill', noop)
    assert.equal(b.hp, left)
    assert.equal(focus(b), weapon === 1 ? 1 : 0)
  }
})
test('only manual late guards earn a riposte', () => {
  const s = valley()
  beginAction(s, 'skill', noop)
  for (let i = 0; i < 4; i++) tick(s, 0.1, idle, noop)
  enemyHit(s, noop)
  assert.equal(s.battle.riposte, false)
  assert.equal(focus(s.battle), 1)
  s.cd = 0
  beginAction(s, 'guard', noop)
  enemyHit(s, noop)
  assert.equal(s.battle.riposte, true)
  assert.equal(focus(s.battle), 3)
})
test('reject invalid pending actions and courage', () => {
  const s = valley()
  for (const field of [
    { focus: -1 },
    { focus: 4 },
    { windup: { kind: 'heavy', left: 1 } },
    { windup: { kind: 'unknown', left: 0 } },
  ]) {
    assert.throws(() => decode(JSON.stringify({ ...s, battle: { ...s.battle, ...field } })))
  }
})
test('the weapon reaches full extension on contact and returns to rest', () => {
  for (const k of Object.keys(contact)) {
    assert.equal(stroke(k, 0, 1).power, 0)
    assert.equal(stroke(k, contact[k], 1).reach, 1)
    assert.equal(stroke(k, duration[k], 1).power, 0)
  }
})
test('all practice encounters end without progressing the chapter', () => {
  assert.equal(encounters.length, 4)
  for (const [i, e] of encounters.entries()) {
    const s = rehearse(i, true)
    assert.ok(s.battle)
    for (let j = 0; j < 20 && s.battle; j++) {
      beginAction(
        s,
        s.battle.disarmed
          ? 'recover'
          : focus(s.battle) === 3
            ? 'skill'
            : s.battle.intent === 2
              ? 'dash'
              : 'heavy',
        noop,
      )
    }
    assert.equal(s.wins, 1)
    assert.equal(s.c, e.c)
    assert.equal(s.i, e.i)
  }
})
