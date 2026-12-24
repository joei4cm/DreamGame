import lines from './voices.json' with { type: 'json' }
import cues from './speech.json' with { type: 'json' }
import samples from './capture.json' with { type: 'json' }

let player
const clamp = (x) => Math.max(0, Math.min(1, x))
export function performanceAt(id, time) {
  const [rate, frames] = cues[id]
  const cursor = (time * rate) / 600
  const at = (i) => frames[i] || 0
  const i = Math.floor(cursor),
    f = cursor - i
  const ratio = (v, w) => v + (w - v) * f
  // Hold labials closed. Blend within vowels and start the next shape slightly early.
  const jaw = (v) => [0, 0.24, 0.51, 0.32][v & 3] * Math.sqrt((v >> 2) / 63)
  const round = (v) => ((v & 3) === 1 ? (v >> 2) / 63 : 0)
  const strength = ratio(at(i) >> 2, at(i + 1) >> 2) / 63
  const [blink, brow, look, squint] = samples[(lines[id][0] * 41 + Math.floor(time * 30)) % samples.length]
  return {
    jaw: ratio(jaw(at(i)), jaw(at(i + 1))),
    round: ratio(round(at(i)), round(at(i + 1))),
    emphasis: strength,
    blink: clamp((blink - 6) * 0.026 + squint * 0.003),
    brow: clamp(0.32 + brow * 0.008 + strength * 0.21),
    look: Math.round(look * 0.08),
  }
}
export function silence() {
  if (!player) return
  player.pause()
  player.removeAttribute('src')
  player.load()
  player = null
}
export function speak(dlg, id) {
  const clip = new Audio('./speech/' + id + '.mp3')
  player = clip
  if (phrasing[id]) {
    clip.preservesPitch = true
    const shape = () => {
      const { rate, volume } = direction(id, clip.currentTime)
      if (clip.playbackRate !== rate) clip.playbackRate = rate
      clip.volume = volume
    }
    clip.ontimeupdate = shape
    shape()
    const [rate, frames] = cues[id]
    const preRoll = Math.max(0, (frames.findIndex((n) => n > 14) * 600) / rate - 0.16)
    clip.onloadedmetadata = () => {
      if (preRoll > 0) clip.currentTime = preRoll
    }
  }
  const btn = document.createElement('button')
  btn.className = 'listen replay'
  btn.textContent = '▷'
  btn.title = '重听'
  btn.setAttribute('aria-label', btn.title)
  dlg.querySelector('h2').append(btn)
  const start = () =>
    clip.play().catch(() => {
      btn.textContent = '▷'
    })
  btn.onclick = () => {
    if (clip.paused) {
      clip.currentTime = 0
      start()
    } else clip.pause()
  }
  clip.onplay = () => {
    btn.textContent = 'Ⅱ'
    btn.title = '暂停'
    btn.setAttribute('aria-label', btn.title)
  }
  clip.onpause = () => {
    btn.textContent = '↻'
    btn.title = '重听'
    btn.setAttribute('aria-label', btn.title)
  }
  start()
  return clip
}

// Direction for the existing takes. Seconds are in the original recording, so
// replay, variable tempo, lips and the ticket insert all use the same clock.
const phrasing = {
  station: [
    [0, 1.04],
    [1.5, 1.1],
    [4.6, 0.95],
  ],
  chase: [
    [0, 0.95],
    [1.03, 1.06],
    [2.52, 1.12],
    [4.11, 0.95],
  ],
  caught: [
    [0, 1.09],
    [1.94, 1.04],
    [4.42, 1.12],
    [5.62, 0.94],
  ],
  swear: [
    [0, 0.96],
    [1.88, 1.11],
    [2.77, 0.94],
    [3.91, 1.09],
    [5.12, 0.95],
  ],
  dodge: [
    [0, 0.94],
    [1.6, 1.08],
    [2.88, 1.12],
    [4.13, 0.95],
  ],
  snap: [
    [0, 1.1],
    [1.58, 0.97],
    [2.91, 0.92],
    [3.91, 1.09],
    [5.84, 0.94],
  ],
  push: [
    [0, 0.95],
    [1.42, 1.1],
    [3.41, 1.07],
    [4.88, 0.93],
  ],
  stamp: [
    [0, 1.04],
    [1.84, 1.09],
    [3.66, 0.97],
    [5.48, 0.91],
  ],
  tender: [
    [0, 0.96],
    [1.82, 1.05],
    [3.68, 0.95],
    [5.19, 0.92],
  ],
  refuse: [
    [0, 1.08],
    [2.4, 0.95],
    [3.83, 1.06],
    [4.94, 0.94],
  ],
  coda: [
    [0, 1.08],
    [2.13, 0.96],
    [3.08, 1.05],
    [4.05, 0.96],
  ],
}
export function direction(id, time) {
  const beats = phrasing[id]
  if (!beats) return { rate: 1, volume: 1 }
  const [start, rate] = beats.findLast(([at]) => at <= time) || beats[0]
  const force = id === 'tender' ? 0.84 : id === 'push' || id === 'caught' ? 1 : 0.94
  return { rate, volume: force * (0.93 + 0.07 * Math.exp(-((time - start) * 3))) }
}
