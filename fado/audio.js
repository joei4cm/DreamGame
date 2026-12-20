import { folios, playFolio } from './folios.js'
import { records, recordingFrame, sequenceIndex } from './recordings.js'
import { studio } from './acoustics.js'
// Original 16-bar pieces. Nylon alternating bass and a paired steel course
// play independent voices, passing a phrase back and forth every two bars.
const chords = {
  a: [45, 52, 57, 60, 64],
  d: [38, 45, 53, 57, 62],
  e: [40, 47, 56, 59, 62],
  g: [43, 50, 55, 59, 65],
  c: [36, 43, 55, 60, 64],
  f: [41, 48, 53, 57, 60],
  b: [47, 53, 57, 62, 65],
  A: [45, 52, 55, 61, 64],
}
const songs = [
  [
    'cggccgacAdgcaeaa',
    0.254,
    [
      [76, 79, 79, 0, 76, 74, 72, 0],
      [71, 74, 77, 76, 74, 71, 67, 0],
      [67, 69, 71, 0, 74, 77, 74, 71],
      [72, 76, 79, 0, 76, 0, 0, 0],
      [79, 81, 79, 76, 72, 76, 79, 0],
      [74, 71, 67, 0, 74, 76, 77, 74],
      [76, 72, 69, 0, 72, 0, 71, 69],
      [67, 72, 76, 79, 84, 0, 0, 0],
      [81, 0, 79, 76, 73, 69, 73, 76],
      [77, 0, 76, 74, 69, 74, 77, 0],
      [79, 77, 74, 71, 67, 0, 71, 74],
      [76, 79, 76, 72, 67, 0, 0, 0],
      [72, 71, 69, 76, 72, 69, 0, 0],
      [68, 71, 74, 77, 76, 74, 71, 68],
      [69, 72, 76, 0, 81, 79, 76, 72],
      [69, 0, 0, 64, 69, 0, 0, 0],
    ],
  ],
  [
    'aeaaAddeagcfbeaa',
    0.347,
    [
      [0, 0, 76, 0, 74, 72, 71, 72],
      [68, 71, 74, 0, 76, 0, 74, 71],
      [72, 0, 71, 69, 64, 0, 67, 69],
      [72, 71, 69, 0, 0, 0, 0, 0],
      [73, 0, 76, 0, 79, 77, 76, 73],
      [74, 77, 81, 0, 81, 79, 77, 76],
      [77, 0, 76, 74, 72, 74, 0, 69],
      [68, 0, 71, 74, 76, 0, 0, 0],
      [76, 0, 74, 72, 69, 71, 72, 0],
      [71, 0, 74, 77, 79, 0, 77, 74],
      [76, 0, 74, 72, 67, 0, 69, 71],
      [72, 0, 77, 76, 74, 72, 71, 69],
      [71, 74, 77, 0, 74, 71, 69, 0],
      [68, 0, 71, 74, 76, 0, 77, 76],
      [76, 72, 0, 71, 69, 0, 64, 0],
      [69, 0, 0, 0, 0, 0, 0, 0],
    ],
  ],
  [
    'addaeeaacgfdbeaa',
    0.292,
    [
      [69, 72, 76, 81, 0, 0, 79, 76],
      [77, 0, 81, 0, 77, 74, 69, 0],
      [74, 77, 76, 74, 72, 69, 65, 0],
      [64, 69, 72, 76, 0, 72, 71, 69],
      [68, 71, 74, 76, 77, 0, 74, 71],
      [76, 0, 71, 68, 64, 68, 71, 74],
      [72, 76, 81, 0, 83, 81, 76, 0],
      [72, 0, 71, 69, 64, 0, 0, 0],
      [84, 0, 79, 76, 79, 0, 76, 72],
      [71, 74, 77, 79, 83, 0, 79, 77],
      [81, 79, 77, 76, 72, 69, 65, 0],
      [69, 74, 77, 81, 86, 0, 81, 77],
      [77, 74, 71, 0, 74, 77, 74, 71],
      [76, 0, 77, 76, 74, 71, 68, 64],
      [69, 72, 76, 81, 84, 0, 83, 81],
      [81, 0, 0, 76, 81, 0, 0, 0],
    ],
  ],
  // A minor call and response; the second voice climbs back down in thirds.
  [
    'aaeeaaeeaaddaaea',
    0.389,
    [
      [0, 0, 69, 71, 72, 0, 76, 0],
      [79, 0, 76, 74, 72, 0, 71, 69],
      [68, 0, 71, 74, 76, 0, 0, 74],
      [71, 68, 64, 0, 0, 0, 64, 68],
      [69, 0, 72, 0, 71, 69, 64, 0],
      [0, 69, 72, 76, 81, 0, 79, 76],
      [74, 71, 68, 0, 71, 74, 76, 0],
      [80, 0, 76, 0, 0, 74, 71, 68],
      [69, 0, 64, 69, 72, 0, 71, 72],
      [76, 0, 72, 0, 81, 79, 76, 72],
      [77, 0, 74, 69, 65, 0, 69, 74],
      [77, 81, 86, 0, 81, 0, 77, 74],
      [76, 0, 72, 0, 69, 71, 72, 76],
      [81, 0, 79, 76, 72, 0, 0, 69],
      [68, 71, 74, 76, 80, 0, 76, 71],
      [69, 0, 0, 0, 0, 0, 0, 0],
    ],
  ],
  // Corrido in A major. Short syncopated answers between the two guitars.
  [
    'AAeeAAeAAAeeAeeA',
    0.204,
    [
      [76, 0, 73, 76, 81, 76, 73, 0],
      [69, 73, 76, 81, 85, 83, 81, 76],
      [80, 0, 76, 74, 71, 0, 68, 71],
      [74, 71, 68, 64, 68, 71, 74, 76],
      [73, 0, 69, 73, 76, 0, 81, 85],
      [88, 85, 81, 76, 73, 76, 81, 0],
      [80, 76, 74, 71, 68, 0, 71, 68],
      [69, 0, 0, 73, 76, 0, 0, 0],
      [81, 85, 88, 85, 81, 0, 76, 73],
      [69, 0, 73, 76, 81, 0, 83, 85],
      [86, 83, 80, 76, 74, 0, 76, 80],
      [83, 0, 80, 76, 74, 71, 68, 64],
      [69, 0, 73, 76, 81, 76, 73, 69],
      [68, 71, 74, 76, 80, 76, 74, 71],
      [76, 80, 83, 86, 88, 0, 80, 83],
      [81, 0, 0, 76, 69, 0, 0, 0],
    ],
  ],
  // A lilting promenade in C major with a borrowed dominant at the turn.
  [
    'ccggccgccffcgcca',
    0.287,
    [
      [64, 67, 72, 0, 76, 74, 72, 0],
      [79, 0, 76, 0, 72, 0, 76, 79],
      [83, 0, 79, 77, 74, 0, 71, 74],
      [79, 77, 74, 71, 67, 0, 0, 67],
      [72, 0, 76, 79, 84, 0, 0, 83],
      [79, 76, 72, 0, 67, 0, 64, 67],
      [71, 74, 77, 0, 79, 77, 74, 71],
      [72, 0, 0, 0, 0, 0, 67, 71],
      [72, 0, 76, 0, 79, 84, 83, 79],
      [81, 0, 77, 76, 72, 0, 69, 72],
      [77, 0, 81, 84, 89, 0, 84, 81],
      [79, 76, 72, 67, 64, 0, 67, 72],
      [71, 0, 74, 77, 79, 0, 83, 86],
      [84, 79, 76, 72, 67, 0, 0, 0],
      [0, 67, 72, 76, 79, 0, 76, 72],
      [69, 0, 0, 0, 0, 0, 0, 0],
    ],
  ],
]
export const encores = [
  '小调 · 窗前的信',
  '快板 · 石阶回声',
  '晚风 · 特茹河',
  ...folios.map((f) => f.title),
]
let selectedTune = null,
  festivalTune = 1
export const tuneIndex = () => selectedTune
export function selectTune(n) {
  selectedTune = n
  changeTune(n ?? festivalTune)
}
let ctx,
  mix,
  timer,
  next,
  step = 0,
  verse = 0,
  arrangement = 1,
  zone = 'live',
  occupied = 0,
  ambientAt = 0,
  enabled = false
export const levels = { music: 68, room: 62, effects: 74 }
try {
  const l = JSON.parse(localStorage.getItem('fado.levels'))
  for (const k of Object.keys(levels))
    if (Number.isFinite(l?.[k])) levels[k] = Math.max(0, Math.min(100, l[k]))
} catch {}
function balance() {
  if (!mix) return
  const outside = ['street', 'district', 'bill', 'board'].includes(zone),
    onStage = ['theatre', 'live'].includes(zone)
  mix.gain(mix.music, (levels.music / 86) * (outside ? 0.68 : onStage ? 1 : 0.78))
  mix.gain(mix.fx, levels.effects / 75, 0.035)
  const room = levels.room / 64
  mix.gain(mix.street, room * (outside ? 1 : zone === 'dining' ? 0.12 : 0))
  mix.gain(
    mix.cafe,
    room * (zone === 'dining' ? 1 : zone === 'district' ? 0.57 : 0.09) * Math.min(1, occupied * 0.32),
  )
  mix.gain(mix.house, room * (onStage ? 0.43 : 0))
}
export function adjust(k, v) {
  levels[k] = Number(v)
  balance()
  try {
    localStorage.setItem('fado.levels', JSON.stringify(levels))
  } catch {}
}
function changeTune(n) {
  if (arrangement !== n) {
    step = 0
    verse = 0
    beats.length = 0
    mix?.release()
    if (ctx) next = ctx.currentTime + 0.06
    arrangement = n
  }
}
export function setNight(n, mode = 'live', guests = 0) {
  festivalTune = n
  changeTune(selectedTune ?? n)
  const change = zone !== mode
  if (change || (!occupied && guests)) ambientAt = 0
  zone = mode
  occupied = guests
  balance()
  if (change && zone === 'theatre') cue('curtain')
}
const beats = []
// Map scheduled beats (including the slight swing and phrase pauses) to
// a continuous visual clock. Historical transfers use their own synchronized cue sheets.
export function phrase(t) {
  if (manual) return recordingFrame(manual)
  const now = ctx?.currentTime
  let b
  if (!manual && enabled) {
    for (let i = beats.length - 1; i >= 0; i--) {
      if (beats[i].start <= now) {
        b = beats[i]
        break
      }
    }
  }
  const count = b
    ? b.step + Math.min(1, (now - b.start) / b.duration) * b.advance
    : t / (songs[arrangement]?.[1] ?? 0.32)
  const { bass, pick } = enabled && mix ? mix.hands(now) : { bass: 0, pick: 0 }
  const accent = mix ? Math.max(bass, pick) : Math.exp(-5 * (count % 1))
  return { count, bass, pick, voice: 0, melody: false, accent }
}
function schedule() {
  const now = ctx.currentTime
  if (next < now) next = now + 0.054
  const old = folios[arrangement - songs.length]
  const length = old ? old.line.length * 8 : 128
  const advance = old ? 0.5 : 1
  while (!manual && next < now + 0.27) {
    const duration = old ? playFolio(old, step, verse, next, mix.string) : playOriginal()
    beats.push({ step: (verse * length + step) * advance, advance, start: next, duration })
    if (beats.length > 12) beats.shift()
    next += duration
    if (++step === length) {
      verse++
      step = 0
    }
  }
  if (now >= ambientAt) {
    const x = Math.random() * 1.4 - 0.7
    if (['street', 'district', 'bill', 'board'].includes(zone)) mix.ambient('street', now + 0.08, x)
    if (occupied && ['dining', 'district'].includes(zone)) mix.ambient('cafe', now + 0.36, -x)
    if (['live', 'theatre'].includes(zone)) mix.ambient('house', now + 0.1, x)
    ambientAt = now + 3.2 + Math.random() * 3.1
  }
}
function playOriginal() {
  const [pattern, beat, melody] = songs[arrangement]
  const bar = step >> 3,
    i = step % 8,
    ch = chords[pattern[bar]]
  // Breathe at the end of a sung phrase. The bass anticipates the next
  // chord, while the upper strings answer in the spaces between phrases.
  const cadence = bar % 4 === 3,
    opening = bar < 2 && verse === 0
  const space = cadence && i >= 5
  const t = next + (i % 2 ? beat * 0.065 : 0) + (Math.random() - 0.5) * 0.012
  const lift = 1 + 0.09 * Math.sin(step * 0.21) - 0.08 * (bar % 4 === 3)
  const low = ch[0] < 40 ? ch[0] + 12 : ch[0]
  if (i === 0 || (i === 4 && !opening)) {
    const bass = i === 0 ? low : ch[1]
    mix.string(bass, t, 0.223 * lift)
  } else if (!space && (i === 2 || i === 6)) {
    const chord = ch.slice(2)
    if (i === 6) chord.reverse()
    chord.forEach((n, j) => mix.string(n, t + 0.016 * j, 0.083 * lift, false, i === 6))
  } else if (!space && i % 2 && (i === 3 || verse % 2) && !opening) {
    mix.string(ch[i === 3 ? 4 : 2], t, 0.064, false, true)
  }
  const key = melody[bar][i]
  const rest = verse % 3 === 1 && bar % 4 === 0 && i < 4
  const hold = !melody[bar][i + 1] || space
  if (key && !rest) {
    const pitch = key - (verse % 3 === 2 && bar < 8 ? 12 : 0)
    if ((bar + verse) % 3 === 1 && i === 2) mix.string(pitch - 1, t - 0.048, 0.082, true, true)
    mix.string(
      pitch,
      t + 0.025,
      (i % 2 ? 0.141 : 0.191) * lift,
      true,
      !hold,
      hold && i !== 7 && (bar + verse) % 2 === 0,
    )
    if (i === 4 && (bar + verse) % 4 === 1) mix.string(pitch, t + beat * 0.56, 0.086, true, true)
  } else if (!key && i === 6 && cadence && bar !== 15) {
    mix.string(ch[3], t, 0.111, true, true)
    mix.string(ch[4], t + beat * 0.57, 0.126, true, true)
  }
  return (
    beat * (1 + 0.028 * Math.sin(step * 0.42) + (space ? 0.098 : 0) + (cadence && i === 7 ? 0.18 : 0))
  )
}
export function music(on) {
  if (!window.AudioContext || enabled === on) return
  if (!ctx) {
    ctx = new AudioContext()
    mix = studio(ctx)
    balance()
    document.addEventListener('visibilitychange', () => {
      if (enabled) {
        if (document.hidden) {
          ctx.suspend()
          manual?.player.pause()
        } else {
          ctx.resume()
          resumePlayer()
        }
      }
    })
  }
  clearInterval(timer)
  enabled = on
  if (on) {
    ctx.resume()
    resumePlayer()
    if (!next || next < ctx.currentTime) next = ctx.currentTime + 0.065
    ambientAt = 0
    timer = setInterval(schedule, 60)
  } else {
    manual?.player.pause()
    ctx.suspend()
  }
}
export function cue(kind) {
  if (ctx && enabled) mix.cue(kind, ctx.currentTime + 0.015)
}

// A local file never enters the room state. Ignore late errors from a
// previous player when the listener switches records during loading.
let manual = null
let voices = false
try {
  voices = localStorage.getItem('fado.vocals') === '1'
} catch {}
export const isVocalsOnly = () => voices
export async function vocalsOnly(on) {
  voices = !!on
  try {
    localStorage.setItem('fado.vocals', voices ? '1' : '0')
  } catch {}
  if (voices && !manual?.track?.entry) return skipRecord()
  window.dispatchEvent(new Event('fado-track'))
}
export async function skipRecord(delta = 1) {
  const index = sequenceIndex(manual?.track, delta, voices)
  try {
    await record(index)
  } finally {
    window.dispatchEvent(new Event('fado-track'))
  }
}
function resumePlayer() {
  const current = manual
  current?.player.play().catch(() => {
    if (current === manual && enabled && !document.hidden) {
      record(null)
      window.dispatchEvent(new Event('fado-track'))
    }
  })
}
export const recordName = () => manual?.name
export const currentRecord = () => manual?.track
export async function record(file) {
  if (manual) {
    manual.player.onended = null
    manual.player.pause()
    if (!manual.track) URL.revokeObjectURL(manual.player.src)
    manual.player.removeAttribute('src')
    manual.player.load()
    manual.source.disconnect()
    manual.meter.disconnect()
    manual = null
  }
  beats.length = 0
  if (!ctx) return
  mix.release()
  if (file == null) {
    next = ctx.currentTime + 0.05
    return
  }
  const track = typeof file === 'number' ? records[file] : null
  if (typeof file === 'number' && !track) throw new RangeError('唱片不存在')
  const player = new Audio(track ? track.stem + '.mp3' : URL.createObjectURL(file))
  player.loop = !track
  const source = ctx.createMediaElementSource(player),
    meter = ctx.createAnalyser()
  meter.fftSize = 1024
  meter.smoothingTimeConstant = 0.48
  source.connect(meter).connect(track ? mix.vinyl : mix.music)
  const current = {
    player,
    source,
    meter,
    track,
    spectrum: new Uint8Array(meter.frequencyBinCount),
    name: track?.title ?? file.name,
  }
  manual = current
  if (track)
    player.onended = () => {
      if (manual === current) skipRecord().catch(() => {}) // record() already fell back to guitars
    }
  if (track)
    fetch(track.stem + '.bin')
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((bytes) => {
        if (bytes) current.data = new Uint8Array(bytes)
      })
      .catch(() => {})
  if (!enabled || document.hidden) return
  try {
    await player.play()
  } catch (err) {
    if (current !== manual || !enabled || document.hidden) return
    record(null)
    throw err
  }
}

export function skipIntro() {
  if (manual?.track?.entry) manual.player.currentTime = manual.track.entry - 1
}

// Use the media clock for the needle. Seeking also moves the vocal and guitar cue cursors.
export function discTime() {
  const p = manual?.player
  return {
    elapsed: p?.currentTime || 0,
    length: Number.isFinite(p?.duration) ? p.duration : 0,
    spinning: !!p && !p.paused,
  }
}
export function seekDisc(fraction) {
  const p = manual?.player
  if (Number.isFinite(p?.duration) && Number.isFinite(fraction))
    p.currentTime = Math.max(0, Math.min(1, fraction)) * p.duration
}
