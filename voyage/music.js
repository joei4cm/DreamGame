import { guide } from './postcards.js'

// sample bank offsets (2.4 s per note), concert MIDI pitches
const samples = {
  piano: [0, 48, 60, 69],
  guitar: [3, 48, 60, 69],
  harp: [6, 48, 62, 69],
  flute: [9, 60, 69],
  cello: [11, 57, 60, 69],
  sax: [14, 60, 69],
  reed: [16, 62, 70],
  violin: [18, 60, 69],
  bars: [20, 67, 72],
  bass: [22, 45, 52],
}
const major = [0, 2, 4, 5, 7, 9, 11],
  minor = [0, 2, 3, 5, 7, 8, 10],
  pent = [0, 2, 4, 7, 9],
  east = [0, 1, 4, 5, 7, 8, 10]
// Lead, accompaniment, scale, tempo, meter and melodic onsets in beats.
const styles = {
  lyre: ['guitar', 'harp', minor, 88, 3, [0, 0.5, 1, 2]],
  snow: ['harp', 'piano', pent, 60, 4, [0, 1.5, 2, 3]],
  strings: ['violin', 'piano', minor, 68, 4, [0, 1, 1.5, 2.5]],
  chamber: ['cello', 'harp', major, 80, 4, [0, 1, 2, 3.5]],
  waltz: ['reed', 'piano', major, 102, 3, [0, 1, 1.5, 2]],
  steppe: ['cello', 'guitar', pent, 74, 4, [0, 1, 2.5, 3]],
  desert: ['reed', 'guitar', east, 91, 4, [0, 0.5, 2, 2.5]],
  monsoon: ['flute', 'guitar', minor, 79, 4, [0, 1.5, 2.5, 3]],
  bamboo: ['flute', 'harp', pent, 76, 4, [0, 1, 1.5, 3]],
  island: ['guitar', 'bars', pent, 92, 4, [0, 0.75, 1.5, 3]],
  bronze: ['bars', 'harp', pent, 89, 4, [0, 0.5, 1.5, 2.5]],
  swing: ['reed', 'piano', major, 112, 4, [0, 2 / 3, 2, 8 / 3]],
  jazz: ['sax', 'piano', pent, 89, 4, [0, 2 / 3, 1, 8 / 3]],
  bossa: ['flute', 'guitar', major, 94, 4, [0, 0.5, 1.5, 3]],
  latin: ['guitar', 'piano', major, 104, 4, [0, 1, 1.5, 2.5]],
  tango: ['reed', 'guitar', minor, 105, 4, [0, 1.5, 2, 3.5]],
  savanna: ['bars', 'guitar', pent, 103, 4, [0, 0.5, 1.5, 3]],
}
export function score(id) {
  const { motif, style } = guide[id]
  const [lead, back, scale, bpm, meter, rhythm] = styles[style]
  const root = 60 + [0, 2, -3, -5, -2, 3, 5][id % 7]
  const beat = 60 / (bpm + (id % 5) - 2)
  const note = (d) =>
    root + scale[((d % scale.length) + scale.length) % scale.length] + 12 * Math.floor(d / scale.length)
  const steps = Array.from(motif, Number)
  const notes = []
  const swing = ['jazz', 'swing', 'bossa'].includes(style)
  const progression = scale === pent ? [0, 3, 4, 1, 0, 4, 3, 0] : [0, 5, 3, 4, 0, 3, 4, 0]
  for (let bar = 0; bar < 16; bar++) {
    const add = (voice, pitch, at, len, gain) =>
      notes.push({ voice, pitch, at: (bar * meter + at) * beat, len: len * beat, gain })
    const degree = progression[bar % 8],
      home = note(degree)
    const low = home > 64 ? home - 24 : home - 12
    const adjust = scale === pent ? 1 : 2
    const chord = [low, note(degree + adjust) - 12, note(degree + adjust * 2) - 12]
    add('bass', low > 46 ? low - 12 : low, 0, 1.7, 0.29)
    if (bar % 8 !== 7) add('bass', low - 5, meter === 3 ? 2 : 2.5, 0.8, 0.2)
    if (swing || meter === 3) {
      for (const t of meter === 3 ? [1, 2] : [2 / 3, 2.5])
        chord.forEach((n, j) => add(back, n + 12, t + 0.021 * j, 0.62, 0.072))
    } else {
      for (let k = 0; k < 4; k++)
        add(back, chord[[0, 2, 1, 2][k]] + (k === 3 ? 12 : 0), k + 0.035, 1.35, 0.15)
    }
    const phrase = bar % 8
    for (let j = 0; j < 4; j++) {
      const step = steps[(phrase % 2) * 4 + (phrase === 5 ? 3 - j : j)]
      if (phrase === 7) {
        if (!j) add(lead, root, 0, 2.3, 0.26)
        continue
      }
      if (!step) continue
      const pitch = note(step - 1 + [0, 0, 1, -1, 0, 0, -1][phrase])
      const time = rhythm[j]
      const voice = bar >= 8 && bar < 12 ? (lead === 'harp' ? 'piano' : 'harp') : lead
      add(voice, pitch, time, ((rhythm[j + 1] ?? meter) - time) * 0.92, j === 0 ? 0.28 : 0.23)
    }
  }
  notes.sort((a, b) => a.at - b.at)
  return { notes, length: 16 * meter * beat }
}

export function soundtrack() {
  let ctx, bank, loading, current, channel, clock, timer, sequence, index
  function unlock() {
    if (!window.AudioContext) return
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})
  }
  function play(n, t) {
    const [offset, ...keys] = samples[n.voice]
    const base = keys.reduce((a, b) => (Math.abs(a - n.pitch) <= Math.abs(b - n.pitch) ? a : b))
    const rate = 2 ** ((n.pitch - base) / 12)
    const voice = ctx.createBufferSource(),
      gain = ctx.createGain()
    const length = Math.min(2.37 / rate, n.len + 0.18)
    voice.buffer = bank
    voice.playbackRate.value = rate
    voice.connect(gain).connect(channel)
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(n.gain, t + 0.016)
    gain.gain.setTargetAtTime(0, t + length * 0.67, length * 0.07)
    voice.start(t, (offset + keys.indexOf(base)) * 2.4)
    voice.stop(t + length)
  }
  function schedule() {
    while (clock + sequence.notes[index].at < ctx.currentTime + 0.55) {
      const n = sequence.notes[index++]
      if (clock + n.at >= ctx.currentTime - 0.03) play(n, clock + n.at)
      if (index === sequence.notes.length) {
        index = 0
        clock += sequence.length
      }
    }
  }
  function stop() {
    clearInterval(timer)
    current = null
    if (!channel) return
    const old = channel
    old.gain.cancelScheduledValues(ctx.currentTime)
    old.gain.setTargetAtTime(0, ctx.currentTime, 0.12)
    setTimeout(() => old.disconnect(), 800)
    channel = null
  }
  async function tune(id) {
    if (id === current) return
    stop()
    if (!ctx || !id) return
    current = id
    try {
      loading ??= fetch('instruments.mp3')
        .then((r) => r.arrayBuffer())
        .then((b) => ctx.decodeAudioData(b))
      bank = await loading
    } catch {
      loading = null
      current = null
      return false
    }
    if (current !== id || channel) return
    channel = ctx.createGain()
    channel.gain.value = 0
    channel.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 0.65)
    channel.connect(ctx.destination)
    const echo = ctx.createDelay(),
      wet = ctx.createGain()
    echo.delayTime.value = 0.225
    wet.gain.value = 0.135
    channel.connect(echo).connect(wet).connect(ctx.destination)
    sequence = score(id)
    index = 0
    clock = ctx.currentTime + 0.06
    schedule()
    timer = setInterval(schedule, 150)
  }
  return { unlock, tune, stop }
}
