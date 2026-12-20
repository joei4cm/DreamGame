// Two engine harmonics through a damped low-pass. Always unlock on user input.
let ctx, base, rumble, volume, filter
export function ignite() {
  if (!window.AudioContext) return
  if (!ctx) {
    ctx = new AudioContext()
    base = ctx.createOscillator()
    rumble = ctx.createOscillator()
    filter = ctx.createBiquadFilter()
    filter.Q.value = 0.8
    volume = ctx.createGain()
    volume.gain.value = 0
    filter.connect(volume).connect(ctx.destination)
    base.type = 'sawtooth'
    rumble.type = 'triangle'
    for (const part of [base, rumble]) {
      part.connect(filter)
      part.start()
    }
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
}
export function motor(on, speed = 0, gas = false) {
  if (!ctx) return
  const t = ctx.currentTime,
    v = Math.abs(speed)
  const hz = 41 + v * 3.1 + (v % 7) * 4 + (gas ? 14 : 0)
  base.frequency.setTargetAtTime(hz, t, 0.08)
  rumble.frequency.setTargetAtTime(hz * 0.49, t, 0.11)
  filter.frequency.setTargetAtTime(hz * 2.65, t, 0.06)
  volume.gain.setTargetAtTime(on ? 0.022 + v * 0.0016 : 0, t, 0.09)
}
