// Audio is created only by an explicit press of the siren control.
let context,
  level,
  audible = false
export function startSiren() {
  if (!window.AudioContext) return
  if (!context) {
    context = new AudioContext()
    const tone = context.createOscillator(),
      sweep = context.createOscillator()
    const depth = context.createGain()
    level = context.createGain()
    level.gain.value = 0
    tone.type = 'triangle'
    tone.frequency.value = 698
    sweep.type = 'sine'
    sweep.frequency.value = 1.24
    depth.gain.value = 186
    sweep.connect(depth).connect(tone.frequency)
    tone.connect(level).connect(context.destination)
    tone.start()
    sweep.start()
  }
  context.resume().catch(() => {})
  setAudible(true)
}
export function setAudible(on) {
  if (!level || audible === on) return
  audible = on
  level.gain.setTargetAtTime(on ? 0.035 : 0, context.currentTime, 0.047)
}
