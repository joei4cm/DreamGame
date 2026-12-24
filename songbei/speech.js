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
  // Smooth the energy envelope on the scale of a syllable. The jaw still
  // reaches a full stop for bilabials and silence at either side of a line.
  const voiced = (k) => jaw(at(k)) * 0.69 + 0.155 * (jaw(at(k - 1)) + jaw(at(k + 1)))
  const mouth = (k) => ((at(k) & 3) === 0 ? 0 : voiced(k))
  const frame = lines[id][0] * 41 + time * 30
  const sample = (index) => samples[index % samples.length]
  const [blink, brow, look, squint] = sample(Math.floor(frame)).map(
    (v, j) => v + (sample(Math.floor(frame) + 1)[j] - v) * (frame % 1),
  )
  const anticipation = (at(i + 2) >> 2) / 63
  return {
    jaw: ratio(mouth(i), mouth(i + 1)),
    round: ratio(round(at(i)), round(at(i + 1))),
    emphasis: strength,
    blink: clamp((blink - 6) * 0.026 + squint * 0.003),
    brow: clamp(0.31 + brow * 0.005 + strength * 0.16 + anticipation * 0.13),
    look: Math.round((look + 8) * 0.064),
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
  call: [
    [0, 1.06],
    [2.12, 0.95],
    [3.06, 1.07],
    [3.84, 0.94],
  ],
  booth: [
    [0, 0.95],
    [1.44, 1.04],
    [2.53, 0.95],
    [3.76, 1.08],
    [5.05, 0.96],
  ],
  video: [
    [0, 1.09],
    [1.95, 1.04],
    [3.85, 1.12],
    [4.98, 0.97],
  ],
  porter: [
    [0, 0.96],
    [2.2, 1.05],
    [3.7, 1.1],
    [5.96, 0.95],
  ],
  slip: [
    [0, 0.94],
    [1.72, 1.07],
    [2.9, 0.98],
    [4.19, 1.08],
    [6.08, 0.95],
  ],
  box: [
    [0, 1.02],
    [2.09, 0.96],
    [3.18, 1.07],
    [4.77, 0.94],
  ],
  shift: [
    [0, 0.96],
    [1.23, 1.07],
    [2.65, 1.02],
    [4.1, 0.94],
  ],
  film: [
    [0, 1.05],
    [2.96, 1.1],
    [4.41, 0.94],
  ],
  wire: [
    [0, 1.06],
    [2.54, 1.1],
    [4.9, 0.97],
  ],
  stage: [
    [0, 1.09],
    [2.5, 0.95],
    [3.17, 1.04],
    [4.29, 0.96],
  ],
  clock: [
    [0, 1.04],
    [2.5, 1.09],
    [3.82, 0.94],
  ],
  reveal: [
    [0, 0.95],
    [2.83, 1.04],
    [5.5, 1.08],
    [7.78, 0.95],
  ],
  truth: [
    [0, 0.98],
    [2.61, 1.09],
    [4.4, 1.03],
    [6, 0.94],
  ],
  cold: [
    [0, 0.95],
    [1.76, 1.05],
    [3.21, 1.02],
    [5.1, 0.95],
  ],
  trust: [
    [0, 1.05],
    [2.89, 0.96],
    [3.65, 1.05],
    [4.53, 0.95],
  ],
  public: [
    [0, 1.01],
    [1.42, 0.96],
    [2.39, 1.07],
    [3.68, 0.96],
  ],
  sealed: [
    [0, 0.94],
    [2.1, 1.08],
    [3.36, 1.02],
    [4.1, 0.97],
  ],
  denied: [
    [0, 0.96],
    [2.69, 1.06],
    [4.39, 0.95],
  ],
  prologue: [
    [0, 1.05],
    [1.47, 0.96],
    [3.28, 1.07],
    [4.8, 0.95],
  ],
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
