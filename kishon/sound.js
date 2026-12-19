// Layer a short horn call and drum hit without external audio files.
let audio
export function call(event) {
  if (!window.AudioContext) return
  audio ??= new AudioContext()
  if (audio.state === 'suspended') audio.resume().catch(() => {})
  if (['thunder', 'clash'].includes(event)) {
    const thunder = event === 'thunder'
    const duration = thunder ? 2.6 : 0.19,
      t = audio.currentTime
    const noise = audio.createBuffer(1, Math.ceil(duration * audio.sampleRate), audio.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 2
    const source = audio.createBufferSource(),
      filter = audio.createBiquadFilter(),
      gain = audio.createGain()
    source.buffer = noise
    filter.type = thunder ? 'lowpass' : 'bandpass'
    filter.frequency.value = thunder ? 184 : 1600 + Math.random() * 2000
    gain.gain.value = thunder ? 0.88 : 0.095
    source.connect(filter).connect(gain).connect(audio.destination)
    source.start(t)
    if (thunder) return
    event = 'step'
  }
  const notes = {
    start: [147, 220, 294],
    signal: [196, 196, 294, 392],
    end: [294, 220, 147],
    step: [84],
    bass: [115, 65],
    march: [141],
  }[event]
  notes.forEach((hz, i) => {
    const t = audio.currentTime + i * 0.22,
      drum = ['march', 'step', 'bass'].includes(event)
    const o = audio.createOscillator(),
      a = audio.createGain()
    o.type = drum ? 'sine' : 'triangle'
    o.frequency.setValueAtTime(hz * 0.94, t)
    o.frequency.exponentialRampToValueAtTime(drum ? 40 : hz, t + 0.07)
    a.gain.setValueAtTime(0.0001, t)
    a.gain.exponentialRampToValueAtTime(
      drum ? (event === 'march' ? 0.035 : event === 'bass' ? 0.08 : 0.085) : 0.067,
      t + 0.035,
    )
    a.gain.exponentialRampToValueAtTime(0.0001, t + (event === 'bass' ? 0.52 : drum ? 0.2 : 0.9))
    o.connect(a).connect(audio.destination)
    o.start(t)
    o.stop(t + 1)
  })
}
