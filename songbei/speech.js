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
