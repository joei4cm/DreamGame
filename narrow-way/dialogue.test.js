import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { statSync } from 'node:fs'
import { script, delivery, dialogue } from './dialogue.js'
import { decode, start } from './journey.js'
import { survey, explored, vistas } from './survey.js'
import { interact, nearest, span } from './world.js'
import { loadRows } from '../languages/build.mjs'
test('the shipped recordings cover the cast and have complete phoneme and loudness tracks', () => {
  const expected = JSON.parse(execFileSync(process.execPath, ['tools/lines.mjs']))
  assert.deepEqual(Object.keys(expected), Object.keys(script))
  for (const [line, row] of Object.entries(script)) {
    const [num, actor, , rate, phones, timing, env] = row
    assert.equal(actor, expected[line])
    assert.equal(timing.length, phones.length + 2)
    assert.equal(
      timing.reduce((a, b) => a + b, 0),
      env.length,
    )
    const track = delivery(row)
    const seconds = statSync('voices/' + num + '.mp3').size / 7000
    assert.ok(Math.abs(seconds - track.duration) < 0.32, num)
    let peak = 0
    for (let f = 0; f < env.length; f++) {
      const { pose } = track.sample(((f + 0.5) * 600) / rate)
      assert.ok(pose.every(Number.isFinite), num)
      peak = Math.max(peak, pose[0])
    }
    assert.ok(peak > 0.22, num)
    assert.deepEqual(track.sample(track.duration).pose, [0, 0, 0, 0])
  }
})
test('labials close the lips between rounded and spread vowels', () => {
  const track = delivery(['001', 'A', 'firm', 24000, 'ㄨㄇㄧ', [1, 10, 10, 10, 1], Array(32).fill(99)])
  assert.ok(track.sample(0.15).pose[1] > 0.7)
  assert.equal(track.sample(0.38).pose[0], 0)
  assert.ok(track.sample(0.65).pose[2] > 0.6)
})
test('the audio clock drives gestures and a late file cannot start after a skip', async () => {
  const [one, two] = Object.keys(script)
  const pending = {},
    started = []
  const node = () => ({
    gain: {},
    connect(other) {
      return other
    },
    start(t) {
      started.push(t)
    },
    stop() {
      this.onended()
    },
  })
  const ctx = { currentTime: 3, createBufferSource: node, createGain: node }
  const speech = dialogue(ctx, node(), node(), (num) => new Promise((resolve) => (pending[num] = resolve)))
  const tick = () => new Promise((r) => setImmediate(r))
  speech.speak(one)
  speech.speak(two)
  pending[script[one][0]]({})
  await tick()
  assert.deepEqual(started, [])
  pending[script[two][0]]({})
  await tick()
  assert.deepEqual(started, [3.04])
  ctx.currentTime = 4.04
  assert.equal(speech.live().time, 1)
  speech.speak(two)
  await tick()
  assert.equal(speech.live().time, 0)
  speech.stop()
  assert.equal(speech.live(), null)
})
test('charted trails cross district boundaries, survive saves and reject invalid ids', () => {
  const s = start()
  delete s.chart
  assert.deepEqual(decode(JSON.stringify(s)).chart, { path: [], found: [] })
  survey(s)
  assert.equal(explored(s, 0, 0, 44), false)
  s.d = 127
  survey(s)
  assert.ok(explored(s, 1, 0, 127 - span))
  s.d = span + 43
  s.x = 10
  assert.equal(survey(s).name, '果园藤架')
  assert.equal(survey(s), undefined)
  assert.deepEqual(decode(JSON.stringify(s)).chart, s.chart)
  s.chart.found.push(vistas.length)
  assert.throws(() => decode(JSON.stringify(s)))
})
test('the well replenishes the traveler, and each landmark has map translations', () => {
  const s = start()
  Object.assign(s, { x: -5.55, d: -10, hp: 65, sp: 20 })
  assert.equal(survey(s).kind, 'water')
  interact(s, nearest(s))
  assert.equal(s.hp, 95)
  assert.equal(s.sp, 100)
  const names = loadRows('.').map((r) => r[0])
  for (const v of vistas) assert.ok(names.includes(v.name))
})
