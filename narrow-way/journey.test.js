import { refuge } from './trials.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { road } from './story.js'
import {
  start,
  current,
  resolve,
  act,
  tick,
  face,
  decode,
  takeSeal,
  shrine,
  weather,
  peril,
} from './journey.js'
const noop = () => {}
const idle = { r: 0, f: 0 }
function walk(s) {
  while (refuge(s)) {
    Object.assign(s, refuge(s))
    tick(s, 0.03, idle, noop)
  }
  const { x, d } = current(s)
  Object.assign(s, { x, d: d - 2.2 })
  face(s)
  resolve(s, noop)
}
for (const turn of [true, false])
  test((turn ? 'turn' : 'real time') + ' route, progression and ending after save/load', () => {
    let s = start(turn),
      stages = 0
    while (!s.finished) {
      assert.ok(stages++ < 100)
      assert.ok(!s.dead)
      if (s.c === 2 && s.i === 1) assert.equal(s.freed, true)
      if (s.c === 3 && s.i === 2) assert.ok(!s.bag.includes(3))
      if (s.c === 4) assert.ok(s.bag.includes(4))
      if (s.c === 8 && s.i > 1) assert.ok(s.bag.includes(5))
      walk(s)
      let actions = 0
      while (s.battle) {
        assert.ok(!s.dead && actions++ < 80)
        if (!s.turn) for (let j = 0; j < 10; j++) tick(s, 0.1, idle, noop)
        const a = s.battle.disarmed
          ? 'recover'
          : s.sp < 50 || (s.turn && s.battle.round % 2 === 1)
            ? s.battle.intent === 2
              ? 'dash'
              : 'guard'
            : 'heavy'
        face(s, s.battle)
        act(s, a, noop)
        s = decode(JSON.stringify(s))
      }
      s = decode(JSON.stringify(s))
    }
    assert.ok(s.bag.includes(3) && s.party === 'hope' && s.wins >= 4)
    assert.equal(stages, road.flatMap((c) => c.steps).length)
  })
test('terrain danger, weather and side rewards', () => {
  const s = start()
  s.x = 4
  s.d = 50
  assert.equal(peril(s), '泥沼')
  tick(s, 0.05, idle, noop)
  assert.ok(s.hp < 100)
  s.weatherTime += 30
  assert.equal(weather(s), '雨幕')
  Object.assign(s, shrine(s.c))
  assert.ok(takeSeal(s, noop))
  assert.ok(!takeSeal(s, noop))
  assert.equal(s.bread, 3)
})
test('guard counters darts but not ground smash, dodge counters smash', () => {
  const s = start(true)
  s.c = 4
  s.i = 1
  s.weapon = 1
  walk(s)
  act(s, 'guard', noop)
  assert.ok(s.battle.open)
  assert.equal(s.hp, 100)
  act(s, 'guard', noop)
  assert.equal(s.hp, 100)
  act(s, 'guard', noop)
  assert.ok(s.hp < 100)
  const hp = s.hp
  s.battle.intent = 2
  act(s, 'dash', noop)
  assert.equal(s.hp, hp)
  for (let j = 0; j < 12; j++) tick(s, 1, idle, noop)
  assert.equal(s.hp, hp)
})
test('sword is lost once in duel, can be retrieved after reload', () => {
  const s = start(true)
  s.c = 4
  s.i = 1
  s.weapon = 1
  walk(s)
  for (let i = 0; i < 3; i++) act(s, 'heavy', noop)
  assert.ok(s.battle.disarmed)
  const saved = decode(JSON.stringify(s))
  act(saved, 'recover', noop)
  assert.ok(!saved.battle.disarmed && saved.weapon === 1)
})
test('refuse invalid saves and remote interaction', () => {
  const s = start()
  resolve(s, noop)
  assert.equal(s.i, 0)
  for (const v of [
    undefined,
    '{}',
    'bad',
    JSON.stringify({ ...s, c: 100 }),
    JSON.stringify({ ...s, hp: 0 }),
  ])
    assert.throws(() => decode(v))
})
test('optional stars permit exactly one choice per pair', async () => {
  const { available, improve } = await import('./journey.js')
  const s = start()
  for (const c of [0, 1]) {
    s.c = c
    Object.assign(s, shrine(c))
    takeSeal(s, noop)
  }
  assert.equal(available(s), 1)
  assert.equal(improve(s, 0), true)
  assert.equal(improve(s, 1), false)
  assert.deepEqual(decode(JSON.stringify(s)).gifts, [1, 0, 0])
})
test('navigate through a gap and refuse to dash through a locked portcullis', async () => {
  const { route } = await import('./routing.js')
  const s = start()
  s.c = 8
  s.i = 2
  const path = route(s, { x: 0, d: 12 }, (x, d) => Math.abs(d - 6) > 1 || x >= 4)
  assert.ok(path.some((p) => p.x >= 4))
  Object.assign(s, { d: 29, x: 0, dash: 0.4 })
  tick(s, 0.1, { f: 1, r: 0 }, noop)
  assert.ok(s.d < 31)
})
test('turn combat and real time share the same live position and resources', () => {
  const s = start(true)
  s.c = 4
  s.i = 1
  s.weapon = 1
  walk(s)
  const b = s.battle,
    hp = b.hp
  tick(s, 1, idle, noop)
  assert.equal(b.timer, 2.3)
  s.turn = false
  tick(s, 0.3, idle, noop)
  assert.ok(Math.abs(b.timer - 2) < 1e-10)
  act(s, 'strike', noop)
  s.turn = true
  const state = decode(JSON.stringify(s))
  assert.ok(state.battle.hp < hp)
  assert.equal(state.battle.timer, b.timer)
})
test('a refuge must be reached, persists in a save and cannot reward standing still twice', () => {
  const s = { ...start(), i: 3, x: 3, d: 64 }
  resolve(s, noop)
  assert.equal(s.i, 3)
  Object.assign(s, refuge(s))
  tick(s, 0.016, idle, noop)
  const loaded = decode(JSON.stringify(s))
  tick(loaded, 0.016, idle, noop)
  assert.equal(loaded.footing, 1)
  assert.throws(() => decode(JSON.stringify({ ...s, footing: 30 })))
  walk(loaded)
  assert.equal(loaded.i, 4)
  assert.equal(loaded.footing, 0)
})
test('tempting paths have a real return route and the storm recedes on return', () => {
  for (const [c, i] of [
    [0, 4],
    [2, 3],
    [7, 0],
  ]) {
    const s = { ...start(), c, i }
    Object.assign(s, { x: current(s).x, d: current(s).d })
    resolve(s, noop, true)
    assert.ok(s.detour)
    for (let j = 0; j < 2; j++) {
      Object.assign(s, refuge(s))
      tick(s, 0.021, idle, noop)
    }
    assert.equal(weather(s), '风暴')
    const copy = decode(JSON.stringify(s))
    walk(copy)
    assert.equal(copy.detour, false)
    assert.equal(copy.footing, 0)
  }
})
test('real-time projectile locks a position and can be sidestepped', () => {
  const s = { ...start(), c: 4, i: 1, weapon: 1 }
  walk(s)
  s.battle.intent = 1
  s.battle.timer = 0.7
  for (let j = 0; j < 15; j++) tick(s, 0.05, { f: 0, r: 1 }, noop)
  assert.equal(s.hp, 100)
  assert.equal(s.battle.round, 1)
  assert.equal(s.battle.aim, undefined)
})
test('night and dawn cycle and the last bank clears', () => {
  const s = start()
  s.weatherTime = 92
  assert.equal(weather(s), '夜雾')
  s.weatherTime = 126
  assert.equal(weather(s), '晨辉')
  Object.assign(s, { weatherTime: 98, c: 11, i: 3 })
  assert.equal(weather(s), '晨辉')
})
test('darts at the wicket hit the marked lane only at impact and allow a dash', () => {
  const s = Object.assign(start(), { c: 1, d: 6.1, x: -2, weatherTime: 1.56 })
  const escape = decode(JSON.stringify(s)),
    other = decode(JSON.stringify(s))
  other.d = 10.5
  act(escape, 'dash', noop)
  assert.equal(peril(s), '')
  for (const state of [s, escape, other]) tick(state, 0.07, idle, noop)
  assert.equal(peril(s), '飞箭')
  assert.equal(s.hp, 91)
  assert.equal(escape.hp, 100)
  assert.equal(other.hp, 100)
  s.i = 1
  assert.equal(peril(s), '')
})
function duel() {
  const s = Object.assign(start(), { c: 4, i: 1, weapon: 1 })
  walk(s)
  return s
}
test('late guard cancels recovery for one riposte; early guard is a regular block', () => {
  for (const wait of [0.17, 0.61]) {
    const s = duel()
    s.battle.timer = wait
    act(s, 'guard', noop)
    for (let j = 0; j < Math.ceil(wait / 0.05); j++) tick(s, 0.05, idle, noop)
    assert.equal(s.hp, 100)
    assert.equal(s.battle.riposte, wait < 0.24)
    if (wait < 0.24) {
      assert.equal(s.cd, 0)
      const hp = s.battle.hp
      act(s, 'strike', noop)
      assert.equal(hp - s.battle.hp, 57)
      assert.equal(s.battle.riposte, false)
    }
  }
})
test('timed sword chain requires two cuts and a heavy hit', () => {
  for (const wait of [0.56, 1.18]) {
    const s = duel()
    const seen = []
    for (const action of ['strike', 'strike', 'heavy']) {
      act(s, action, (id) => seen.push(id))
      if (action !== 'heavy') for (let i = 0; i < 10; i++) tick(s, wait / 10, idle, noop)
    }
    assert.equal(seen.includes('finishBlow'), wait < 1)
  }
})
