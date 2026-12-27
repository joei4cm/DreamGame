import test from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { begin } from './town.js'
import { buildings } from './addresses.js'
import { residents } from './residents.js'
import { approachCounter, walkToCounter, roomOf, within } from './rooms.js'
import { stride, getMotion, stepPose } from './motion.js'
import { dailyVoice, roomVoice } from './everyday.js'
import { performanceAt } from './speech.js'
import daily from './daily.json' with { type: 'json' }
import calls from './calls.json' with { type: 'json' }
import dailyCues from './dailyCues.json' with { type: 'json' }
import callCues from './callCues.json' with { type: 'json' }
import { trade } from './life.js'

test('every front door allows a route to the host, the keepsake and back', () => {
  const g = begin(0)
  for (const b of buildings) {
    g.inside = { key: b.key, x: 0, z: 2.975, angle: Math.PI, walk: 0, clock: 0 }
    for (const choice of ['host', 'focus', 'host']) {
      assert.equal(walkToCounter(g, choice), true, b.address)
      let result
      for (let i = 0; i < 170 && !result; i++) result = approachCounter(g, 0, 0, 0.05)
      assert.equal(result, choice, b.address)
      assert.ok(within(g.inside, roomOf[b.key][choice]))
    }
  }
})
test('manual controls cancel a trip and do not carry a pending action into another room', () => {
  const g = begin(0)
  g.inside = { key: 39, x: 0, z: 2.975, angle: Math.PI, walk: 0, clock: 0 }
  walkToCounter(g, 'host')
  approachCounter(g, 1, 0, 0.05)
  const start = g.inside.z
  for (let i = 0; i < 100; i++) assert.equal(approachCounter(g, 0, 0, 0.04), undefined)
  assert.equal(g.inside.z, start)
  assert.ok(g.inside.pace < 0.01)
  walkToCounter(g, 'host')
  g.inside = { ...g.inside }
  assert.equal(approachCounter(g, 0, 0, 0.05), undefined)
})
test('street stride follows ground speed and softens the turn across ±π', () => {
  const g = begin(0),
    m = getMotion(g)
  const march = (run, angle) => {
    const dt = 0.033
    const { dx, dz } = stride(g, Math.sin(angle), Math.cos(angle), dt, { run }, false)
    g.angle = angle
    const speed = Math.hypot(dx, dz)
    stepPose(g, speed * dt, dt, true)
    return speed
  }
  for (let i = 0; i < 30; i++) march(false, 3.06)
  const speed = march(false, -3.06)
  assert.ok(speed > 1.8 && speed < 2.1)
  assert.ok(Math.cos(m.heading) < -0.98 && Math.abs(m.heading - g.angle) > 0.01)
  assert.ok(m.run < 0.02)
  for (let i = 0; i < 30; i++) march(true, Math.PI)
  assert.ok(m.run > 0.97)
  g.arms = { drawn: true }
  for (let i = 0; i < 30; i++) march(true, Math.PI)
  assert.ok(m.run < 0.02)
})
test('resident and proprietor audio is routed by the actual spoken words', () => {
  for (const n of residents) {
    assert.equal(dailyVoice(trade(n)[1], n.id), 'street' + n.id)
    assert.equal(dailyVoice(n.question, n.id), 'family' + n.id)
    assert.equal(dailyVoice('菜单', n.id), null)
  }
  for (const b of buildings) {
    assert.equal(daily[roomVoice(b, b.line)][1], b.line)
    assert.ok(roomVoice(b, '外边冷，进来暖和暖和。').startsWith('warm'))
  }
})
test('every neighbourhood voice has a local recording, jaw cues and a silent tail', () => {
  const cues = { ...dailyCues, ...callCues }
  for (const id of Object.keys({ ...daily, ...calls })) {
    const [rate, frames] = cues[id] || []
    assert.ok(rate > 0 && frames?.length, id)
    const duration = (frames.length * 600) / rate
    assert.ok(Math.abs(statSync('speech/' + id + '.mp3').size / 8000 - duration) < 0.25, id)
    assert.ok(
      frames.some((x) => x > 20 && x & 3),
      id,
    )
    assert.equal(performanceAt(id, duration + 0.2).jaw, 0, id)
  }
})
