import { test } from 'node:test'
import assert from 'node:assert/strict'
import { walkable, begin, update } from './town.js'
import { initGear } from './garage.js'
import { newRun, signal, photograph } from './platform.js'
import { clues, suspect, lookout, startTail, track, end, distance, steer } from './stationField.js'
import { threadBoard } from './thread.js'
import { direction } from './speech.js'

function ready() {
  const s = { ...newRun(), phase: 'brief', finds: 7 }
  assert.ok(!startTail(s, end))
  assert.ok(startTail(s, lookout))
  return s
}

test('物证、路口与交接都在可通行的街面，角色按实际步幅移动，途中可读档', () => {
  let s = ready()
  const g = Object.assign(begin(1), lookout, { drive: false })
  initGear(g)
  for (const p of clues) assert.ok(walkable(p.x, p.z, false))
  for (let i = 0; i < 1000 && signal(s) !== 'photo'; i++) {
    if (i === 270) s = structuredClone(s)
    const p = suspect(s)
    assert.ok(walkable(p.x, p.z, false))
    const [dx, dz] = signal(s) === 'walk' ? steer(g, { x: p.x - 5.42, z: p.z }, 0.16) : [0, 0]
    const old = { x: g.x, z: g.z }
    update(g, dx, dz, 0.025, false, {})
    track(s, g, distance(g, old) > 0.002, 0.025)
    assert.equal(s.phase, 'trail')
    assert.equal(s.gap, distance(g, suspect(s)))
  }
  assert.equal(s.metres, 17)
  assert.ok(distance(suspect(s), end) < 0.001)
  assert.ok(photograph(s))
  assert.ok(!photograph(s))
})
test('站着不跟会跟丢，横向移动也会被发现，靠太近不能拍摄', () => {
  const s = ready()
  for (let i = 0; i < 500; i++) track(s, lookout, false, 0.025)
  assert.equal(s.phase, 'lost')
  assert.ok(startTail(s, lookout))
  s.clock = 4.07
  for (let i = 0; i < 40; i++) track(s, { x: 59, z: -6 + i * 0.024 }, true, 0.025)
  assert.equal(s.phase, 'caught')
  assert.ok(startTail(s, lookout))
  s.metres = 17
  track(s, end, true, 0.025)
  assert.ok(!photograph(s))
  assert.equal(s.phase, 'caught')
})
test('在路口读档时无需重回站门、打开窗口或重置会话', () => {
  const g = Object.assign(begin(1), end, { drive: false })
  g.thread = { atStation: true, station: { ...ready(), phase: 'snap', inStreet: true } }
  let calls = 0
  threadBoard(g, {
    stop() {},
    message: assert.fail,
    popup: assert.fail,
    onStreet() {
      calls++
    },
  })
  assert.equal(calls, 1)
  assert.equal(g.thread.station.phase, 'snap')
})
test('语气按素材时间推进，重听回到原节奏，其余对白不变', () => {
  assert.deepEqual(direction('opening', 1), { rate: 1, volume: 1 })
  assert.ok(direction('swear', 2).rate > direction('swear', 3).rate)
  assert.ok(direction('push', 1).volume > direction('tender', 1).volume)
})
test('旧案可以回到街头重演，新选择不能改写原证词', () => {
  const g = begin(1)
  const original = { ...newRun(), phase: 'done', trust: true }
  g.thread = { opened: true, station: original, ticketRecorded: true }
  let choices
  const ui = {
    stop() {},
    message: assert.fail,
    popup(h, b, options) {
      choices = options
    },
    interview() {},
    navigate: (p) => Object.assign(g, { x: p.x, z: p.z }),
    onStreet(leave, replay) {
      assert.notEqual(replay, original)
      replay.trust = false
      replay.phase = 'done'
      leave()
    },
  }
  threadBoard(g, ui)
  choices.find(([name]) => name.includes('街头重演'))[1]()
  choices.find(([name]) => name === '去车站搜查')[1]()
  threadBoard(g, ui)
  assert.equal(g.thread.atStation, false)
  assert.equal(g.thread.retake, undefined)
  assert.equal(g.thread.station.trust, true)
  assert.ok(g.thread.ticketRecorded)
})
