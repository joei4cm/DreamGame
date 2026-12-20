// Single buffer and short envelopes keep overlapping volleys within the mix.
let audio, wash, output, reed
function prepare() {
  audio = new AudioContext()
  output = audio.createDynamicsCompressor()
  output.threshold.value = -14
  output.connect(audio.destination)
  wash = audio.createBuffer(1, 3 * audio.sampleRate, audio.sampleRate)
  const sample = wash.getChannelData(0)
  for (let i = 0; i < sample.length; i++) sample[i] = 2 * Math.random() - 1
  reed = audio.createPeriodicWave(
    new Float32Array(10),
    new Float32Array([0, 0.73, 1, 0.47, 0.26, 0.16, 0.15, 0.11, 0.03, 0.018]),
  )
}
function voice(source, t, volume, attack, duration, pan) {
  const envelope = audio.createGain(),
    panner = audio.createStereoPanner()
  envelope.gain.setValueAtTime(0.0001, t)
  envelope.gain.exponentialRampToValueAtTime(volume, t + attack)
  envelope.gain.exponentialRampToValueAtTime(0.0001, t + duration)
  panner.pan.value = pan
  source.connect(envelope).connect(panner).connect(output)
}
function impact(t, hz, volume, duration, pan = 0) {
  const noise = audio.createBufferSource(),
    filter = audio.createBiquadFilter()
  noise.buffer = wash
  noise.loop = true
  filter.type = hz < 280 ? 'lowpass' : 'bandpass'
  filter.frequency.setValueAtTime(hz, t)
  filter.frequency.exponentialRampToValueAtTime(hz * 0.4, t + duration)
  noise.connect(filter)
  voice(filter, t, volume, 0.006, duration, pan)
  noise.start(t, Math.random() * 2)
  noise.stop(t + duration)
}
function tone(t, hz, end, volume, attack, duration, pan = 0, horn = false) {
  const osc = audio.createOscillator()
  if (horn) osc.setPeriodicWave(reed)
  osc.frequency.setValueAtTime(hz, t)
  osc.frequency.exponentialRampToValueAtTime(end, t + 0.084)
  if (horn) osc.frequency.linearRampToValueAtTime(end * 1.013, t + duration)
  voice(osc, t, volume, attack, duration, pan)
  osc.start(t)
  osc.stop(t + duration)
}
export function call(event) {
  if (!window.AudioContext) return
  if (!audio) prepare()
  if (audio.state === 'suspended') audio.resume().catch(() => {})
  const t = audio.currentTime
  if (event === 'thunder') {
    impact(t, 820, 0.41, 0.69)
    impact(t + 0.034, 174, 1.13, 2.75)
    tone(t, 93, 42, 0.25, 0.041, 1.4)
    impact(t + 0.45, 116, 0.92, 2.12, -0.36)
    impact(t + 0.76, 175, 0.48, 1.86, 0.46)
  } else if (event === 'fire') {
    impact(t, 225, 1.1, 2.36)
    for (let n = 0; n < 19; n++)
      impact(t + Math.random() * 1.46, 540 + Math.random() * 3500, 0.098, 0.081, Math.random() - 0.5)
  } else if (event === 'clash') {
    const p = Math.random() - 0.5,
      h = 1330 + Math.random() * 710
    impact(t, h, 0.23, 0.204, p)
    impact(t + 0.052, h * 0.65, 0.112, 0.42, -p)
    for (const n of [1, 1.82, 2.26]) tone(t, h * n, h * n * 0.989, 0.019 / n, 0.002, 0.35, p)
    tone(t, 165, 60, 0.092, 0.004, 0.25, -p)
  } else if (['step', 'march', 'bass'].includes(event)) {
    const bass = event === 'bass',
      v = bass ? 0.094 : event === 'march' ? 0.037 : 0.069
    tone(t, bass ? 107 : 143, bass ? 48 : 68, v, 0.008, bass ? 0.44 : 0.22)
    impact(t, bass ? 680 : 1150, v * 0.67, 0.12)
  } else {
    const notes =
      { start: [147, 220, 294], signal: [196, 196, 294, 392], end: [294, 220, 147] }[event] ?? []
    notes.forEach((hz, i) => {
      const start = t + i * 0.239,
        duration = i === notes.length - 1 ? 1.35 : 0.69
      tone(start, hz * 0.936, hz, 0.117, 0.046, duration, -0.12, true)
      tone(start + 0.033, hz * 0.97, hz * 0.994, 0.063, 0.091, duration, 0.33, true)
      tone(start + 0.217, hz * 0.978, hz, 0.026, 0.04, duration, 0.68, true)
    })
  }
}
