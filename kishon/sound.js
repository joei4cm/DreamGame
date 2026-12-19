// Layer a short horn call and drum hit without external audio files.
let audio
export function call(event) {
  if (!window.AudioContext) return
  audio ??= new AudioContext()
  if (audio.state === 'suspended') audio.resume().catch(() => {})
  const notes = {
    start: [147, 220, 294],
    signal: [196, 196, 294, 392],
    end: [294, 220, 147],
    step: [84],
  }[event]
  notes.forEach((hz, i) => {
    const t = audio.currentTime + i * 0.22,
      drum = event === 'step'
    const o = audio.createOscillator(),
      a = audio.createGain()
    o.type = drum ? 'sine' : 'triangle'
    o.frequency.setValueAtTime(hz * 0.94, t)
    o.frequency.exponentialRampToValueAtTime(drum ? 40 : hz, t + 0.07)
    a.gain.setValueAtTime(0.0001, t)
    a.gain.exponentialRampToValueAtTime(drum ? 0.085 : 0.067, t + 0.035)
    a.gain.exponentialRampToValueAtTime(0.0001, t + (drum ? 0.2 : 0.9))
    o.connect(a).connect(audio.destination)
    o.start(t)
    o.stop(t + 1)
  })
}
