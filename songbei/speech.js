import { mediaURL } from './media.js'
import shop from './shopLines.json' with { type: 'json' }
import shopCues from './shopCues.json' with { type: 'json' }
import calls from './calls.json' with { type: 'json' }
import callCues from './callCues.json' with { type: 'json' }
import daily from './daily.json' with { type: 'json' }
import extra from './dailyCues.json' with { type: 'json' }
import story from './voices.json' with { type: 'json' }
import mainCues from './speech.json' with { type: 'json' }
import samples from './capture.json' with { type: 'json' }

const cues = { ...mainCues, ...extra, ...callCues, ...shopCues },
  lines = { ...story, ...daily, ...calls, ...shop }
let player,
  gain = 1
const key = 'songbei.voice'
export function initSpeech() {
  try {
    const saved = localStorage.getItem(key)
    if (saved !== null && [0, 0.5, 1].includes(+saved)) gain = +saved
  } catch {}
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) quietStreet()
    if (!player) return
    if (document.hidden && !player.paused) {
      player.dataset.resume = '1'
      player.pause()
    } else if (!document.hidden && player.dataset.resume) {
      delete player.dataset.resume
      player.play().catch(() => {})
    }
  })
}
function mixButton(title, clip) {
  const mix = document.createElement('button')
  mix.className = 'replay voiceLevel'
  mix.title = '对白音量'
  mix.type = 'button'
  const apply = () => {
    clip.muted = !gain
    clip.volume = gain
    mix.textContent = gain === 1 ? '100%' : gain ? '50%' : '0%'
    mix.setAttribute('aria-label', mix.title + ' ' + mix.textContent)
  }
  mix.onclick = () => {
    gain = gain === 1 ? 0.5 : gain === 0 ? 1 : 0
    apply()
    try {
      localStorage.setItem(key, gain)
    } catch {}
    if (gain && (clip.paused || clip.ended)) clip.play().catch(() => {})
  }
  title.append(mix)
  apply()
}

const clamp = (x) => Math.max(0, Math.min(1, x))
export function performanceAt(id, time) {
  const [rate, frames] = cues[id] ?? [24000, []]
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
  const capture = sample(Math.floor(frame)).map(
    (v, j) => v + (sample(Math.floor(frame) + 1)[j] - v) * (frame % 1),
  )
  const [blink, brow, look, squint] = capture
  // Let the voice determine the phoneme. Scale each component of the
  // captured performance separately so a silent frame cannot open the jaw.
  const aperture = ratio(mouth(i), mouth(i + 1))
  const rounded = ratio(round(at(i)), round(at(i + 1)))
  const open = clamp((capture[12] - capture[13]) / 76)
  const funnel = clamp((capture[14] + capture[15] - 15) / 82)
  const wide = clamp((capture[16] - 17 + capture[23] * 0.41) / 82)
  const roll = clamp((capture[19] + capture[20]) * 0.014)
  const release = clamp((capture[17] + capture[18]) * 0.011)
  const articulation = clamp(aperture * 4)
  const anticipation = (at(i + 2) >> 2) / 63
  return {
    jaw: Math.min(0.59, aperture * (0.944 + 0.096 * open + 0.066 * release - 0.041 * roll)),
    spread: articulation * clamp(0.19 + wide * 0.49 + 0.34 * (1 - rounded) - funnel * 0.18 - rounded * 0.67),
    protrude: articulation * clamp(0.52 * rounded + 0.24 * funnel + (0.38 * capture[22]) / 39),
    captureTime: time,

    round: clamp(rounded * (0.93 + 0.21 * funnel)),
    emphasis: strength,
    blink: clamp((blink - 6) * 0.026 + squint * 0.003 - capture[21] * 0.00048),
    brow: clamp(0.31 + brow * 0.005 + strength * 0.16 + anticipation * 0.13),
    look: Math.round((look + 8) * 0.064),
  }
}
export function silence() {
  quietStreet()
  if (!player) return
  player.onerror = player.onplay = player.onpause = player.ontimeupdate = player.onloadedmetadata = null
  player.pause()
  player.removeAttribute('src')
  player.load()
  player = null
}
export function speak(dlg, id) {
  silence()
  const heading = dlg.querySelector('h2')
  heading.querySelectorAll('.listen,.voiceLevel').forEach((b) => b.remove())
  const clip = new Audio(mediaURL('./speech/' + id + '.mp3'))
  clip.dataset.line = id
  if (shop[id]) {
    clip.preservesPitch = true
    // A rushed question, an older shopkeeper and a short greeting have
    // different cadences. Playback time remains the lip-sync clock.
    clip.playbackRate = [1.025, 1.04, 1.115, 1.05, 1.01][shop[id][0]]
  }
  player = clip
  if (phrasing[id]) {
    clip.preservesPitch = true
    const shape = () => {
      const { rate, volume } = direction(id, clip.currentTime)
      if (clip.playbackRate !== rate) clip.playbackRate = rate
      clip.volume = volume * gain
    }
    clip.ontimeupdate = shape
    shape()
    const [rate, frames] = cues[id] ?? [24000, []]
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
  heading.append(btn)
  mixButton(heading, clip)
  clip.onerror = () => {
    btn.title = '语音加载失败，点此重试'
    btn.textContent = '↻'
  }
  const start = () =>
    clip.play().catch(() => {
      btn.textContent = '▷'
    })
  btn.onclick = () => {
    if (clip.error) clip.load()
    if (clip.paused) {
      if (clip.ended) clip.currentTime = 0
      start()
    } else clip.pause()
  }
  clip.onplay = () => {
    btn.textContent = 'Ⅱ'
    btn.title = '暂停'
    btn.setAttribute('aria-label', btn.title)
  }
  clip.onpause = () => {
    btn.textContent = clip.ended ? '↻' : '▷'
    btn.title = clip.ended ? '重听' : '继续'
    btn.setAttribute('aria-label', btn.title)
  }
  clip.onended = clip.onpause
  start()
  return clip
}

// Direction for the existing takes. Seconds are in the original recording, so
// replay, variable tempo, lips and the ticket insert all use the same clock.
const phrasing = {
  call: [
    [0, 1.06],
    [2.64, 0.95],
    [3.81, 1.07],
    [4.79, 0.94],
  ],
  booth: [
    [0, 0.95],
    [1.49, 1.04],
    [2.62, 0.95],
    [3.89, 1.08],
    [5.22, 0.96],
  ],
  video: [
    [0, 1.09],
    [1.62, 1.04],
    [3.2, 1.12],
    [4.14, 0.97],
  ],
  porter: [
    [0, 0.96],
    [2.24, 1.05],
    [3.77, 1.1],
    [6.07, 0.95],
  ],
  slip: [
    [0, 0.94],
    [1.84, 1.07],
    [3.09, 0.98],
    [4.47, 1.08],
    [6.49, 0.95],
  ],
  box: [
    [0, 1.02],
    [2.33, 0.96],
    [3.55, 1.07],
    [5.32, 0.94],
  ],
  shift: [
    [0, 0.96],
    [1.28, 1.07],
    [2.75, 1.02],
    [4.26, 0.94],
  ],
  film: [
    [0, 1.05],
    [2.79, 1.1],
    [4.15, 0.94],
  ],
  wire: [
    [0, 1.06],
    [2.2, 1.1],
    [4.24, 0.97],
  ],
  stage: [
    [0, 1.09],
    [2.36, 0.95],
    [3.0, 1.04],
    [4.05, 0.96],
  ],
  clock: [
    [0, 1.04],
    [2.48, 1.09],
    [3.79, 0.94],
  ],
  reveal: [
    [0, 0.95],
    [2.64, 1.04],
    [5.14, 1.08],
    [7.27, 0.95],
  ],
  truth: [
    [0, 0.98],
    [2.49, 1.09],
    [4.21, 1.03],
    [6, 0.94],
  ],
  cold: [
    [0, 0.95],
    [1.73, 1.05],
    [3.16, 1.02],
    [5.02, 0.95],
  ],
  trust: [
    [0, 1.05],
    [2.38, 0.96],
    [3.01, 1.05],
    [3.73, 0.95],
  ],
  public: [
    [0, 1.01],
    [1.46, 0.96],
    [2.45, 1.07],
    [3.78, 0.96],
  ],
  sealed: [
    [0, 0.94],
    [2.18, 1.08],
    [3.49, 1.02],
    [4.26, 0.97],
  ],
  denied: [
    [0, 0.96],
    [2.35, 1.06],
    [3.83, 0.95],
  ],
  prologue: [
    [0, 1.05],
    [1.22, 0.96],
    [2.71, 1.07],
    [3.97, 0.95],
  ],
  station: [
    [0, 1.04],
    [1.45, 1.1],
    [4.46, 0.95],
  ],
  chase: [
    [0, 0.95],
    [1.07, 1.06],
    [2.62, 1.12],
    [4.28, 0.95],
  ],
  caught: [
    [0, 1.09],
    [1.75, 1.04],
    [3.98, 1.12],
    [5.06, 0.94],
  ],
  swear: [
    [0, 0.96],
    [1.63, 1.11],
    [2.41, 0.94],
    [3.4, 1.09],
    [4.45, 0.95],
  ],
  dodge: [
    [0, 0.94],
    [1.11, 1.08],
    [2.01, 1.12],
    [2.88, 0.95],
  ],
  snap: [
    [0, 1.1],
    [1.74, 0.97],
    [3.2, 0.92],
    [4.3, 1.09],
    [6.42, 0.94],
  ],
  push: [
    [0, 0.95],
    [1.16, 1.1],
    [2.78, 1.07],
    [3.98, 0.93],
  ],
  stamp: [
    [0, 1.04],
    [2.04, 1.09],
    [4.05, 0.97],
    [6.07, 0.91],
  ],
  tender: [
    [0, 0.96],
    [1.68, 1.05],
    [3.4, 0.95],
    [4.79, 0.92],
  ],
  refuse: [
    [0, 1.08],
    [2.19, 0.95],
    [3.49, 1.06],
    [4.5, 0.94],
  ],
  coda: [
    [0, 1.08],
    [1.97, 0.96],
    [2.84, 1.05],
    [3.74, 0.96],
  ],
}
export function direction(id, time) {
  const beats = phrasing[id]
  if (!beats) return { rate: 1, volume: 1 }
  const [start, rate] = beats.findLast(([at]) => at <= time) || beats[0]
  const force = id === 'tender' ? 0.84 : id === 'push' || id === 'caught' ? 1 : 0.94
  return { rate, volume: force * (0.93 + 0.07 * Math.exp(-((time - start) * 3))) }
}

export function roomPerformance() {
  const id = player?.dataset.line
  if (!id || (!daily[id] && !shop[id]) || player.paused || player.ended) return
  const face = performanceAt(id, player.currentTime)
  if (!shop[id]) return { id, ...face, speaking: true, nod: face.emphasis * 0.085, mood: 3 }
  const t = player.currentTime
  const actor = shop[id][0]
  const reply = /Thanks|Done|Again/.test(id)
  const question = shop[id][1].endsWith('？')
  const end = Number.isFinite(player.duration) ? clamp((player.duration - t) / 0.51) : 1
  const ease = clamp(t / 0.36) * end
  const beat = ease * (0.48 + 0.31 * Math.sin(4.6 * t + actor) + face.emphasis * 0.21)
  const reach = reply ? Math.sin(Math.PI * clamp((t - 0.11) / 1.3)) : 0
  return {
    id,
    ...face,
    speaking: true,
    mood: reply ? 6 : 3,
    nod: 0.059 * face.emphasis + 0.077 * beat - (question ? 0.115 * (1 - end) : 0),
    bank: (question ? 0.082 : -0.038) * beat,
    turn: Math.sin(t * 2.15) * 0.09 * ease,
    gesture: beat * (actor === 2 ? 0.77 : 0.54),
    gestureSide: actor % 2 ? -1 : 1,
    exchange: reach,
    lean: reach * 0.081,
    lift: beat * 0.019,
  }
}

// Street barks never compete with an interview. An emote is a one-shot
// object; do not play it again after a pause, shop visit or dialogue.
const heard = new WeakSet()
let nearbyClip, nearbyActor
const callMap = new Map(Object.entries(calls).map(([key, [, text]]) => [text, key.slice(0, -1)]))
export function quietStreet() {
  nearbyClip?.pause()
  nearbyClip = nearbyActor = null
}
export function hearStreet(g, enabled) {
  if (!enabled || g.drive || g.inside || player || !gain) {
    quietStreet()
    return
  }
  if (nearbyClip?.ended) quietStreet()
  if (nearbyClip) {
    const distance = Math.hypot(g.x - nearbyActor.x, g.z - nearbyActor.z)
    if (distance > 8 || nearbyActor.hidden) quietStreet()
    else nearbyClip.volume = gain * 0.79 * Math.min(1, 3 / Math.max(distance, 1))
    return
  }
  for (const n of g.people) {
    const e = n.emote
    if (
      !e ||
      e.until <= g.time ||
      !e.text ||
      heard.has(e) ||
      n.hidden ||
      Math.hypot(g.x - n.x, g.z - n.z) > 5.7
    )
      continue
    heard.add(e)
    const call = callMap.get(e.text === '到啦！人缘 +1' ? '到啦！' : e.text)
    const take = call ? call + ([0, 3].includes(daily['street' + n.id]?.[0]) ? 'f' : 'm') : 'family' + n.id
    if (!call && daily[take]?.[1] !== e.text) continue
    const clip = new Audio(mediaURL('./speech/' + take + '.mp3'))
    clip.dataset.line = take
    nearbyActor = n
    nearbyClip = clip
    clip.volume = 0.62 * gain
    clip.play().catch(() => {
      if (nearbyClip === clip) quietStreet()
    })
    return
  }
}
export function streetPerformance(n) {
  if (n !== nearbyActor || !nearbyClip || nearbyClip.paused || nearbyClip.ended) return
  return { ...performanceAt(nearbyClip.dataset.line, nearbyClip.currentTime), speaking: true }
}
