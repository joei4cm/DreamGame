import { score } from './score.js'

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
const extra = [
  'koto',
  'shamisen',
  'shakuhachi',
  'accordion',
  'bandoneon',
  'sitar',
  'dulcimer',
  'kalimba',
  'banjo',
  'pan',
  'marimba',
  'steel',
  'nylon',
  'pizz',
  'mute',
  'musicbox',
  'fiddle',
  'vibes',
  'trumpet',
  'choir',
]
export const voices = [...Object.keys(samples), ...extra, 'skin', 'brush']
// Balance the 78 rpm record, sparse sustained parts and dense ragtime chords
// against the other stations without flattening dynamics within a piece.
const levels = { 3: 0.205, 20: 0.8, 54: 0.78, 60: 0.41, 61: 0.41 }
export function soundtrack(offline, tracks = new Map()) {
  let ctx, current, channel, clock, timer, sequence, index, output, noise

  function unlock() {
    if (!offline && !window.AudioContext) return
    if (!ctx) {
      ctx = offline ?? new AudioContext()
      output = ctx.createDynamicsCompressor()
      output.threshold.value = -16
      output.ratio.value = 4
      output.connect(ctx.destination)
      const delay = ctx.createDelay(),
        send = ctx.createGain()
      delay.delayTime.value = 0.178
      send.gain.value = 0.099
      output.connect(delay).connect(send).connect(ctx.destination)
      noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.18), ctx.sampleRate)
      const data = noise.getChannelData(0)
      for (let j = 0; j < data.length; j++) data[j] = Math.random() - 0.5
    }
    if (!offline && ctx.state === 'suspended') ctx.resume().catch(() => {})
  }
  function asset(path) {
    if (!tracks.has(path))
      tracks.set(
        path,
        fetch(path)
          .then((res) => {
            if (!res.ok) throw Error(path)
            return res.arrayBuffer()
          })
          .then((bytes) => ctx.decodeAudioData(bytes))
          .catch((err) => {
            tracks.delete(path)
            throw err
          }),
      )
    return tracks.get(path)
  }
  function beat(n, t) {
    const envelope = ctx.createGain()
    const hit = n.voice === 'skin'
    const source = hit ? ctx.createOscillator() : ctx.createBufferSource()
    if (hit) {
      source.frequency.setValueAtTime(143, t)
      source.frequency.exponentialRampToValueAtTime(52, t + n.len * 0.5)
      source.connect(envelope)
    } else {
      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.value = 4300
      source.buffer = noise
      source.connect(filter).connect(envelope)
    }
    envelope.connect(channel)
    envelope.gain.setValueAtTime(n.gain, t)
    envelope.gain.exponentialRampToValueAtTime(0.0001, t + n.len)
    source.start(t)
    source.stop(t + n.len)
  }
  function play(n, t) {
    if (n.voice === 'skin' || n.voice === 'brush') return beat(n, t)
    const slot = extra.indexOf(n.voice)
    const [offset, ...keys] = slot < 0 ? samples[n.voice] : [slot * 4, 55, 60, 67, 74]
    const pitch = Math.max(29, Math.min(n.pitch, 94))
    const base = keys.reduce((a, b) => (Math.abs(a - pitch) <= Math.abs(b - pitch) ? a : b))
    const rate = 2 ** ((pitch - base) / 12)
    const voice = ctx.createBufferSource(),
      gain = ctx.createGain()
    const length = Math.min(2.365 / rate, n.len + 0.15)
    voice.buffer = slot < 0 ? sequence.classic : sequence.regional
    voice.playbackRate.value = rate
    voice.connect(gain).connect(channel)
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(n.gain, t + 0.013)
    gain.gain.setTargetAtTime(0, t + length * 0.72, length * 0.06)
    voice.start(t, (offset + keys.indexOf(base)) * 2.4)
    voice.stop(t + length)
  }
  function schedule() {
    while (clock + sequence.notes[index].at < ctx.currentTime + 0.62) {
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
    old.gain.setTargetAtTime(0, ctx.currentTime, 0.096)
    if (sequence.record) sequence.record.stop(ctx.currentTime + 0.65)
    setTimeout(() => old.disconnect(), 720)
    channel = null
    sequence = null
  }
  async function tune(id) {
    if (id === current) return
    stop()
    if (!ctx || !id) return
    current = id
    const track = score(id)
    try {
      if (track.file) track.audio = await asset(track.file)
      else
        [track.classic, track.regional] = await Promise.all([
          track.notes.some((n) => samples[n.voice]) ? asset('instruments.mp3') : null,
          track.notes.some((n) => extra.includes(n.voice)) ? asset('timbres.mp3') : null,
        ])
    } catch {
      if (current !== id || channel) return
      current = null
      return false
    }
    if (current !== id || channel) return
    sequence = track
    channel = ctx.createGain()
    channel.gain.setValueAtTime(0, ctx.currentTime)
    channel.gain.linearRampToValueAtTime(levels[id] ?? 0.64, ctx.currentTime + 0.23)
    channel.connect(output)
    if (track.audio) {
      const record = ctx.createBufferSource()
      track.record = record
      record.buffer = track.audio
      record.loop = true
      record.connect(channel)
      record.start()
    } else {
      index = 0
      clock = ctx.currentTime + 0.045
      if (offline) {
        for (const n of sequence.notes) {
          if (n.at >= ctx.length / ctx.sampleRate) break
          play(n, clock + n.at)
        }
      } else {
        schedule()
        timer = setInterval(schedule, 145)
      }
    }
  }
  async function excerpt(id) {
    unlock()
    if ((await tune(id)) === false) throw Error('城市配乐加载失败')
    const end = ctx.length / ctx.sampleRate
    channel.gain.setValueAtTime(levels[id] ?? 0.64, end - 0.35)
    channel.gain.linearRampToValueAtTime(0, end - 0.04)
    return offline.startRendering()
  }
  return { unlock, tune, stop, excerpt }
}
