import { guide } from './postcards.js'
import { editions } from './scores/index.js'
import { themes } from './heritage.js'
import { ensembles } from './ensembles.js'

// Pulse patterns use eighth notes. For mixed metres the two instruments mark
// different groupings over the same cycle.
const pulse = {
  syrtos: [7, [0, 3, 5], [0, 1, 3, 4, 5, 6]],
  six: [6, [0, 3], [0, 2, 4]],
  waltz: [6, [0], [2, 4]],
  twelve: [12, [0, 5, 6, 10], [1, 3, 4, 7, 9, 11]],
  horse: [8, [0, 3, 4, 7], [1, 2, 5, 6]],
  march: [8, [0, 4], [2, 6]],
  tango: [8, [0, 3, 6], [0, 3, 6, 7]],
  bossa: [8, [0, 4], [0, 3, 5, 6.5]],
  rumba: [8, [0, 3, 6], [1, 2.5, 4, 5, 7]],
  island: [8, [0, 4], [2, 3, 6, 7]],
  latin: [8, [0, 3, 5], [1, 4, 6]],
  swing: [8, [0, 2, 4, 6], [1.33, 4, 6.33]],
  maqsum: [8, [0, 4], [1, 3, 6]],
  hora: [8, [0, 4], [2, 3, 6, 7]],
  drone: [8, [0], [0, 2, 4, 6]],
  river: [8, [0], [0, 3, 4, 6]],
  weave: [8, [0, 4], [1, 3, 5, 7]],
  drift: [8, [0], [0, 4.5]],
}
const modes = {
  minor: [0, 2, 3, 5, 7, 8, 10],
  major: [0, 2, 4, 5, 7, 9, 11],
  pent: [0, 2, 4, 7, 9],
  open: [0, 3, 5, 7, 10],
  hijaz: [0, 1, 4, 5, 7, 8, 10],
  harmonic: [0, 2, 3, 5, 7, 8, 11],
  in: [0, 1, 5, 7, 8],
  pelog: [0, 1, 3, 7, 8],
  blues: [0, 3, 5, 6, 7, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
  ethiopic: [0, 1, 5, 7, 8],
}

function arrange(id, add) {
  const [lead, back, mode, style, speed, key] = ensembles[id].split(' ')
  const scale = modes[mode],
    center = Number(key),
    beat = 60 / Number(speed)
  const [width, bass, comp] = pulse[style]
  const tones = Array.from(guide[id].motif, Number)
  const count = scale.length
  const pitch = (n) => center + scale[((n % count) + count) % count] + Math.floor(n / count) * 12
  const fixed = ['drone', 'drift', 'horse', 'weave'].includes(style)
  const groove = [
    'maqsum',
    'latin',
    'tango',
    'bossa',
    'rumba',
    'swing',
    'hora',
    'island',
    'horse',
    'syrtos',
    'twelve',
    'six',
    'weave',
  ].includes(style)
  for (let b = 0; b < 16; b++) {
    const part = b % 8
    const at = (n) => ((b * width + n) * beat) / 2
    const step = fixed ? 0 : [0, 0, 2, 1, 0, -2, -1, 0][part]
    const root = pitch(step)
    const low = root > 64 ? root - 24 : root - 12
    const chord = [
      low,
      pitch(step + (count === 5 ? 1 : 2)) - 12,
      pitch(step + (count === 5 ? 3 : 4)) - 12,
    ]
    const cadence = part === 7
    bass.forEach((t, k) => {
      if (cadence && k) return
      add('bass', low - 12 + (k % 2 ? 7 : 0), at(t), beat * (groove ? 0.6 : 1.7), 0.18)
      if (groove) add('skin', 42, at(t), 0.18, 0.056)
    })
    comp.forEach((t, k) => {
      if (cadence && k > 1) return
      if (['bossa', 'tango', 'swing', 'island', 'waltz'].includes(style)) {
        chord.forEach((n, j) => add(back, n + 12, at(t) + j * 0.013, beat * 0.55, 0.086))
      } else {
        const n = style === 'drone' ? [0, 7, 12, 7][k] + low : chord[(k + (b % 2)) % 3]
        add(back, n + (style === 'weave' || n < 52 ? 12 : 0), at(t), beat * (groove ? 0.6 : 1.45), 0.145)
      }
      if (groove) add('brush', 60, at(t), 0.072, 0.036)
    })
    const timing =
      style === 'drift'
        ? [0, 3, 5]
        : style === 'swing'
          ? [0, 1.33, 4, 5.33]
          : style === 'bossa'
            ? [0, 2, 3, 6]
            : style === 'maqsum'
              ? [0, 1, 3, 4, 6]
              : style === 'weave'
                ? [0, 2, 4, 6]
                : width === 12
                  ? [0, 2, 5, 6, 8, 10]
                  : width === 7
                    ? [0, 2, 3, 5]
                    : width === 6
                      ? [0, 2, 3, 4]
                      : [
                          [0, 2, 3, 5],
                          [0, 1, 4, 6],
                          [0, 3, 5, 7],
                          [1, 2, 4, 5],
                        ][(b + tones[0]) % 4]
    timing.forEach((t, k) => {
      if (cadence && k) return
      const n = tones[((part % 2) * 4 + (part === 5 ? 3 - k : k) + 8) % 8]
      if (!n && !cadence) return
      const d = cadence ? 0 : n - 1 + (part === 2 ? 1 : part === 3 ? -1 : 0)
      const p = pitch(d - (n > count + 2 ? count : 0))
      const len = (((timing[k + 1] ?? width) - t) * beat) / 2
      const voice = b >= 8 && b < 12 ? back : lead
      if (k === 1 && len > 0.5 && ['hijaz', 'harmonic', 'lydian', 'in'].includes(mode))
        add(voice, pitch(d + 1), at(t) - 0.083, 0.08, 0.112)
      add(voice, p, at(t), cadence ? beat * 2 : len * 0.93, k ? 0.22 : 0.27)
      if (style === 'weave' || (style === 'rumba' && b >= 8))
        add(back, p - 12, at(t + 1), beat * 0.38, 0.17)
    })
  }
  return 8 * width * beat
}

function folk(id, add) {
  const [root, bpm, width, lead, back, style, line, changes] = themes[id]
  const bars = line.split('|').map((bar) => bar.trim().split(' '))
  const beat = 60 / bpm,
    chords = changes.split(' ')
  const repeats = Math.max(2, Math.ceil(26 / ((beat * bars.length * width) / 2)))
  for (let r = 0; r < repeats; r++) {
    bars.forEach((bar, b) => {
      const at = (slot) => (((r * bars.length + b) * width + slot) * beat) / 2
      const ch = chords[b],
        base = root + parseInt(ch, 10)
      const low = base > 65 ? base - 24 : base - 12
      const swans = style === 'swans'
      const peal = style === 'peal'
      const bass = swans ? [0, 2, 4, 6] : style === 'havana' ? [0, 3, 4, 6] : width === 6 ? [0] : [0, 4]
      bass.forEach((slot, k) =>
        add(
          swans ? 'pizz' : 'bass',
          low + (k % 2 ? 7 : 0) - (low >= 48 ? 12 : 0),
          at(slot),
          beat * (swans ? 0.38 : 1),
          0.21,
        ),
      )
      const comp =
        style === 'latin' ? [1, 3, 6] : style === 'havana' ? [3, 4, 6] : width === 6 ? [2, 4] : [2, 6]
      comp.forEach((slot, k) => {
        const third = ch.endsWith('m') ? 3 : 4
        add(back, low + 7, at(slot), beat * 0.64, 0.115)
        add(back, low + third, at(slot) + 0.012, beat * 0.62, 0.103)
        if (style === 'latin' || style === 'havana') add('brush', 62, at(slot), 0.085, 0.058)
      })
      bar.forEach((key, k) => {
        if (key === '.' || key === '-') return
        let length = 1
        while (bar[k + length] === '-') length++
        const note = root + Number(key)
        const voice =
          r % 2 === 0
            ? lead
            : {
                reed: 'flute',
                musicbox: 'harp',
                flute: 'koto',
                accordion: 'fiddle',
                fiddle: 'reed',
                banjo: 'nylon',
                nylon: 'fiddle',
                trumpet: 'reed',
                violin: 'mute',
              }[lead]
        add(voice, note, at(k), beat * length * (swans ? 0.28 : 0.465), 0.248)
        if (swans) add('flute', note - [3, 4, 4, 3, 4, 3, 3, 3][b], at(k), beat * 0.27, 0.124)
        if (peal && b >= 2) add('choir', note - 12, at(k), beat * 0.61, 0.12)
      })
    })
  }
  return (repeats * bars.length * width * beat) / 2
}

function edition(id, add) {
  const { parts, bpm, beats, voices } = editions[id]
  const beat = 60 / bpm
  const turn = id === 37 || id === 38 || id === 40 || id === 42 || id === 34
  const repeats = turn ? 2 : 1
  for (let r = 0; r < repeats; r++) {
    const at = (t) => (t + r * beats) * beat
    parts.forEach((part, k) => {
      for (let j = 0; j < part.length; j += 4) {
        const t = part[j] / 96,
          len = part[j + 1] / 96
        let pitch = part[j + 2],
          voice = voices[k]
        if (id === 7 && t < 32 && k === 0) pitch += 12
        if (id === 7 && t >= 32 && !k) voice = 'reed'
        if (id === 37 && r) voice = 'dulcimer'
        if (id === 38 && r) voice = 'flute'
        if (id === 40 && r) voice = 'harp'
        if (id === 42 && r) voice = 'shakuhachi'
        if (id === 34 && r) voice = k ? 'reed' : 'pizz'
        const accent = (part[j + 3] / 86) * (1 + 0.07 * Math.cos((t * Math.PI) / 2))
        const volume = turn ? 0.26 : k ? 0.125 : 0.179
        add(voice, pitch, at(t) + 0.0018 * (pitch % 7), len * beat * 0.98, volume * accent)
        if (turn && len >= 0.92 && t + 0.48 < beats)
          add(id === 42 ? 'koto' : 'harp', pitch - 12, at(t + 0.38), beat * 0.61, 0.12)
      }
    })
    if (turn) {
      const tonic = { 34: 55, 37: 55, 38: 55, 40: 57, 42: 52 }[id]
      for (let t = 0; t < beats - 1; t += 2) {
        add(id === 42 ? 'koto' : 'nylon', tonic + (t % 8 === 6 ? 7 : 0), at(t), 1.35, 0.145)
        if (t % 4 === 0) add('bass', tonic - 12, at(t), 1.42, 0.136)
        if (id === 37)
          add(r ? 'flute' : 'dulcimer', tonic + [7, 9, 12, 7][(t / 2) % 4], at(t + 1.5), 0.42, 0.097)
      }
    }
  }
  return repeats * beats * beat + 0.85
}

export function score(id) {
  if (id === 3) return { file: 'lisboa.mp3' }
  const notes = []
  const add = (voice, pitch, at, len, gain) => notes.push({ voice, pitch, at, len, gain })
  const length = (editions[id] ? edition : themes[id] ? folk : arrange)(id, add)
  notes.sort((a, b) => a.at - b.at)
  return { notes, length }
}
