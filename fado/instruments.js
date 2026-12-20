// The two banks occupy consecutive 2.5 s slices of one gapless MP3.
// Keep this in sync with the packing order in MUSIC.md.
const banks = [
  [40, 45, 50, 55, 59, 64, 69],
  [52, 55, 59, 62, 65, 69, 72, 74],
]
export function ensemble(ctx, bus) {
  let buffer
  fetch('guitars.mp3')
    .then((r) => r.arrayBuffer())
    .then((b) => ctx.decodeAudioData(b))
    .then((b) => (buffer = b))
    .catch(() => console.warn('吉他采样加载失败，使用备用音色'))
  const strings = new Map()
  function pluck(key, time, volume, steel, short, slide) {
    if (!buffer) return false
    const bank = banks[Number(steel)]
    const root = bank.reduce((best, n) => (Math.abs(n - key) < Math.abs(best - key) ? n : best))
    const offset = 2.5 * (bank.indexOf(root) + (steel ? banks[0].length : 0))
    const lane = steel ? 'solo' : key <= 52 ? 'bass' : 'nylon' + root
    const previous = strings.get(lane)
    // Damp the previous note on the same course, letting other strings ring.
    if (previous && previous.time < time - 0.015)
      for (const amp of previous.amps) {
        amp.gain.cancelScheduledValues(time)
        amp.gain.setTargetAtTime(0, time, steel ? 0.038 : 0.056)
      }
    const amps = []
    strings.set(lane, { time, amps })
    const strength = volume * (0.95 + 0.1 * Math.random())
    for (let i = 0; i < (steel ? 2 : 1); i++) {
      const node = ctx.createBufferSource(),
        amp = ctx.createGain(),
        pan = ctx.createStereoPanner()
      node.buffer = buffer
      const start = time + (i ? 0.006 + Math.random() * 0.005 : 0)
      const pitch = 2 ** ((key - root + (steel ? (i ? 0.044 : -0.034) : 0)) / 12)
      node.playbackRate.value = pitch
      if (slide) {
        node.detune.setValueAtTime(-75, start)
        node.detune.linearRampToValueAtTime(0, start + 0.074)
      }
      if (steel && !short) {
        for (let j = 0; j < 15; j++)
          node.detune.linearRampToValueAtTime(
            (j % 2 ? 1 : -1) * Math.min(8, j * 2),
            start + 0.21 + j * 0.09,
          )
      }
      const duration = Math.min(short ? 0.34 : 2.1, 2.45 / pitch)
      amp.gain.value = strength * (steel ? (i ? 0.61 : 0.93) : 1.25)
      amp.gain.setTargetAtTime(0, start + duration * 0.62, duration * 0.07)
      pan.pan.value = steel ? (i ? -0.15 : -0.38) : key <= 52 ? 0.09 : 0.32
      node.connect(amp).connect(pan).connect(bus)
      node.start(start, offset)
      node.stop(start + duration)
      amps.push(amp)
    }
    return true
  }
  return pluck
}
