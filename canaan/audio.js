// Pentatonic lyre, answering bass and frame drum. No external samples.
let ctx,
  master,
  step = 0,
  loop
export function sound(on) {
  if (!on) {
    clearInterval(loop)
    ctx?.suspend()
    return
  }
  ctx ??= new AudioContext()
  ctx.resume()
  if (!master) {
    master = ctx.createGain()
    master.gain.value = 0.34
    master.connect(ctx.destination)
  }
  const phrase = [
    62, 65, 69, 70, 69, 65, 64, 0, 62, 64, 65, 69, 67, 65, 64, 0, 58, 62, 65, 69, 70, 72, 69, 0, 67, 65, 64,
    61, 62, 0, 0, 0,
  ]
  const beat = () => {
    const i = step++ % 32
    if (i % 4 === 0) note([38, 38, 41, 36, 34, 34, 33, 38][i / 4], 2, 0.26, 'sine')
    if (i % 8 === 0) note(28, 0.23, 0.45, 'sine', 0, true)
    if (phrase[i]) {
      note(phrase[i], 1.4, 0.12)
      note(phrase[i] + 12, 0.42, 0.046, 'sine', 0.025)
      note(phrase[i], 1.3, 0.036, 'sine', 0.48)
    }
  }
  clearInterval(loop)
  beat()
  loop = setInterval(beat, 335)
}
function note(n, d, v, type = 'triangle', dt = 0, drum = false) {
  if (!ctx || ctx.state === 'suspended') return
  const a = ctx.currentTime + dt,
    o = ctx.createOscillator(),
    g = ctx.createGain()
  o.type = type
  o.frequency.value = 440 * 2 ** ((n - 69) / 12)
  if (drum) o.frequency.exponentialRampToValueAtTime(22, a + d)
  g.gain.setValueAtTime(0.0001, a)
  g.gain.exponentialRampToValueAtTime(v, a + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, a + d)
  o.connect(g).connect(master)
  o.start(a)
  o.stop(a + d + 0.01)
}
export function fx(type) {
  if (type === 'roll')
    for (let i = 0; i < 6; i++) note(58 + (i % 3) * 4, 0.09, 0.27, 'triangle', i * 0.073, true)
  else if (type === 'win')
    [62, 65, 69, 74, 77, 81].forEach((n, i) => note(n, 2, 0.37, 'triangle', i * 0.19))
  else if (type === 'plague') note(35, 1.6, 0.25, 'sawtooth')
  else if (['village', 'city', 'wall', 'improve', 'road'].includes(type))
    [50, 57, 69].forEach((n, i) => note(n, 0.64, 0.23, 'triangle', i * 0.1))
  else note(76, 0.19, 0.095)
}
