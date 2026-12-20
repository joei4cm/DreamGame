import test from 'node:test'
import assert from 'node:assert/strict'
import { folios, playFolio, voicings } from './folios.js'
import { records, recordingFrame, sequenceIndex } from './recordings.js'
import { encores, selectTune, phrase } from './audio.js'

test('record navigation wraps and a direct instrumental can still lead into the vocal queue', () => {
  const [first, second, instrumental] = records
  assert.equal(sequenceIndex(undefined, 1, false), 0)
  assert.equal(sequenceIndex(undefined, -1, false), 2)
  assert.equal(sequenceIndex(first, -1, false), 2)
  assert.equal(sequenceIndex(first, -1, true), 1)
  assert.equal(sequenceIndex(second, 1, true), 0)
  assert.equal(sequenceIndex(instrumental, 1, true), 0)
  assert.equal(sequenceIndex(instrumental, -1, true), 1)
})

test('the 1904 settings have playable parts through the register change on the repeat', () => {
  assert.equal(folios.length, 7)
  assert.deepEqual(
    encores.slice(3),
    folios.map((f) => f.title),
  )
  for (const f of folios) {
    assert.equal(f.line.length, f.harmony.length, f.title)
    assert.ok([...f.harmony].every((c) => c === '-' || voicings[c]))
    for (const row of f.line) assert.equal(row.length, 8)
    for (const verse of [0, 1]) {
      let time = 0,
        lead = 0,
        viola = 0
      let last = -1
      for (let n = 0; n < f.line.length * 8; n++) {
        const beat = playFolio(f, n, verse, time, (key, t, v, steel) => {
          assert.ok(Number.isInteger(key) && key >= (steel ? 50 : 40) && key <= 89, f.title)
          assert.ok(v > 0 && v < 0.3)
          assert.ok(t >= time - 0.05 && t < time + 0.45)
          if (steel) {
            assert.ok(t > last)
            last = t
            lead++
          } else viola++
        })
        assert.ok(beat > 0.12 && beat < 0.5)
        time += beat
      }
      assert.ok(lead > f.line.length && viola > f.line.length)
      assert.ok(time >= 19 && time < 90)
    }
  }
})

test('guitar scores have a stable silent singer before playback, including old songs', () => {
  for (let i = 0; i < 3 + encores.length; i++) {
    selectTune(i)
    const f = phrase(17)
    assert.ok(Number.isFinite(f.count))
    assert.equal(f.voice, 0)
    assert.equal(f.melody, false)
  }
  selectTune(null)
})

test('paused, buffering and seeking records do not produce singing or plucking', () => {
  for (const cfg of [{ seeking: true }, { paused: true }, { readyState: 1 }]) {
    const player = { currentTime: 0, readyState: 4, ...cfg }
    const f = recordingFrame({ player, track: records[0], data: Uint8Array.of(255, 255, 255, 255) })
    assert.deepEqual([f.voice, f.bass, f.pick, f.accent], [0, 0, 0, 0])
  }
})
