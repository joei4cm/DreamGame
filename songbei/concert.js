import { localized } from '../languages/display.js'
import { done, postcard } from './night.js'

let audio
export function play(notes, long = false) {
  if (!window.AudioContext) return
  audio ??= new AudioContext()
  audio.resume().catch(() => {})
  function tone(f, start, len, volume, type = 'sine') {
    const osc = audio.createOscillator(),
      amp = audio.createGain()
    osc.frequency.value = f
    osc.type = type
    amp.gain.setValueAtTime(0.00001, start)
    amp.gain.exponentialRampToValueAtTime(volume, start + 0.014)
    amp.gain.exponentialRampToValueAtTime(0.00001, start + len)
    osc.connect(amp).connect(audio.destination)
    osc.start(start)
    osc.stop(start + len + 0.02)
  }
  const start = audio.currentTime + 0.02
  notes.forEach((n, i) => {
    const t = start + i * (long ? 0.34 : 0.244),
      f = [392, 440, 493.88, 587.33, 659.26][n]
    tone(f, t, 1.15, 0.08)
    tone(f * 2.005, t, 0.48, 0.016)
    if (long) {
      tone(
        [196, 146.83, 164.81, 130.81][Math.floor(i / 2) % 4] * (i % 2 ? 1.5 : 1),
        t,
        0.84,
        0.046,
        'triangle',
      )
      tone(f * 0.5, t + 0.045, 0.68, 0.024)
    }
  })
}

// A printable keepsake. All geometry is drawn at export resolution, independent of the viewport.
export function showCard(g, dialog, popup, open, sound = true) {
  const [title, intro, ending, items] = postcard(g)
  const tune = g.night.tune.length ? g.night.tune : [0, 2, 3, 2, 1, 0, 1, 0]
  const song = () => play([...tune, ...tune.map((v, i) => (i < 5 ? v : [2, 1, 0][i - 5]))], true)
  const photo = g.night.show === 1
  popup(title, intro + '\n' + ending, [
    [
      '保存明信片',
      () => {
        const a = document.createElement('a')
        a.href = c.toDataURL('image/png')
        a.download = '松北往事-' + title + '.png'
        a.click()
        showCard(g, dialog, popup, open, false)
      },
    ],
    ['返回磁带盒', open],
  ])
  dialog.classList.add('album', 'postcard')
  const c = document.createElement('canvas')
  c.width = 1080
  c.height = 750
  c.setAttribute('aria-label', '雪夜明信片，点天空放烟花')
  dialog.querySelector('h2').after(c)
  const ctx = c.getContext('2d')
  const rect = (x, y, w, h, color) => {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
  const circle = (x, y, r, col) => {
    ctx.fillStyle = col
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  const text = (s, x, y, size, col) => {
    ctx.fillStyle = col
    ctx.textAlign = 'center'
    ctx.font = 'bold ' + size + 'px "Noto Serif CJK SC",serif'
    ctx.fillText(localized(s), x, y, 960)
  }
  const sky = ctx.createLinearGradient(0, 0, 0, 570)
  ;['#0f1c37', '#314369', '#cf7963'].forEach((c, i) => sky.addColorStop(i / 2, c))
  rect(0, 0, 1080, 750, sky)
  const rand = (i) => Math.abs(Math.sin(i * 875.438) % 1)
  circle(835, 105, 52, '#ffdfa41d')
  circle(835, 105, 41, '#ffe7bd')
  for (let i = 0; i < 218; i++) circle(rand(i) * 1080, rand(i * 8) * 386, (i % 3) + 1, '#e6f5ff80')
  for (let i = 0; i < 23; i++) {
    const x = i * 51 - 24,
      y = 340 + rand(i + 8) * 105
    rect(x, y, 54, 206, '#36334a')
    rect(x, y, 54, 4, '#c5ccdc')
    for (let j = 0; j < 4; j++)
      for (let k = 0; k < 2; k++)
        if (rand(i * 11 + j * 4 + k) > 0.4) rect(x + 10 + k * 19, y + 15 + j * 24, 9, 12, '#ffd79c')
    if (i % 7 === 2) {
      rect(x, 243, 19, y - 243, '#4e3846')
      for (let k = 0; k < 3; k++) rect(x, 247 + k * 25, 19, 10, '#b07261')
      for (let k = 0; k < 18; k++) circle(x + 10 + k * 6, 235 - k * 3, 9 + k, '#e1ccda0c')
    }
  }
  rect(0, 504, 1080, 246, '#acb9d3')
  rect(0, 540, 1080, 210, '#dae1e9')
  rect(289, 339, 502, 172, '#992f25')
  for (let i = 0; i < 9; i++) rect(310 + i * 54, 400, 28, 93, i % 2 ? '#ffb752' : '#c87d43')
  for (let i = 0; i < 6; i++) {
    const x = 295 + i * 93
    rect(x, 398, 25, 111, '#ffebc3')
    rect(x - 6, 392, 37, 14, '#ffd690')
  }
  rect(277, 328, 526, 13, '#ffedda')
  rect(267, 503, 546, 13, '#ae6751')
  rect(245, 516, 590, 16, '#f1ddd1')
  text('松 北 工 人 文 化 宫', 540, 384, 38, '#ffedb3')
  text('★', 540, 329, 65, '#ffdc78')
  for (const side of [0, 1]) {
    const x = side ? 952 : 108
    rect(x, 254, 8, 313, '#1d2939')
    rect(x - 27, 250, 62, 7, '#192137')
    circle(x + 4, 284, 32, '#e04129')
    rect(x - 7, 313, 22, 8, '#ffd36c')
    rect(x, 321, 7, 31, '#be412c')
    for (let j = 0; j < 8; j++)
      circle(x + (side ? -1 : 1) * j * 48, 232 + Math.sin(j * 0.425) * 50, 6, '#ffda87')
  }
  const people = done(g).length + (done(g).length === 5 ? 1 : 0)
  for (let i = 0; i < people; i++) {
    const x = 540 + (i - (people - 1) * 0.5) * 72,
      y = 538 + 6 * (i % 2)
    rect(x - 15, y + 25, 12, 32, '#28263c')
    rect(x + 5, y + 25, 12, 32, '#28263c')
    rect(
      x - 24,
      y - 27,
      50,
      62,
      ['#315053', '#a94726', '#443451', '#34456b', '#834455', '#a68043'][i],
    )
    rect(x - 19, y - 54, 39, 31, '#e9ad85')
    rect(x - 22, y - 66, 45, 18, '#262b39')
    if (!photo) rect(x - 23, y - 51, 46, 29, '#332638')
    else for (const s of [-1, 1]) circle(x + s * 8, y - 41, 2.6, '#202435')
    rect(x - 25, y - 26, 52, 9, '#e9ac56')
  }
  rect(0, 620, 1080, 130, '#fff1d2')
  text('一九九六    /    ' + title, 540, 677, 39, '#9a392e')
  text(items, 540, 720, 24, '#363243')
  ctx.lineWidth = 8
  ctx.strokeStyle = '#ffecc3'
  ctx.strokeRect(8, 8, 1064, 734)
  const base = document.createElement('canvas')
  base.width = c.width
  base.height = c.height
  base.getContext('2d').drawImage(c, 0, 0)
  const now = performance.now(),
    bursts = []
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  let last = 0
  function burst(x, y, start, i) {
    bursts.push({ x, y, start, color: ['#f98760', '#ffe596', '#91fffa', '#ffaece'][i % 4] })
    if (bursts.length > 12) bursts.shift()
  }
  burst(270, 137, now - 530, 1)
  burst(686, 184, now - 300, 2)
  burst(460, 120, now + 240, 0)
  function render(time) {
    if (!c.isConnected || !dialog.open) return
    ctx.drawImage(base, 0, 0)
    if (!reduced && time - last > 1150) {
      last = time
      burst(145 + Math.random() * 775, 85 + Math.random() * 144, time, Math.floor(time / 357))
    }
    ctx.lineCap = 'round'
    for (const b of bursts) {
      const a = reduced ? 0.6 : (time - b.start) / 1400
      if (a < 0 || a > 1) continue
      ctx.globalAlpha = 1 - a * a
      ctx.strokeStyle = b.color
      for (let j = 0; j < 56; j++) {
        const angle = j * 2.4,
          r = 105 + 40 * Math.cos(j * 1.3)
        const at = (p) => [
          b.x + Math.sin(angle) * r * Math.sqrt(p),
          b.y + Math.cos(angle) * r * Math.sqrt(p) + 72 * p * p,
        ]
        ctx.beginPath()
        ctx.lineWidth = 3.4
        ctx.moveTo(...at(Math.max(0.001, a - 0.14)))
        ctx.lineTo(...at(a))
        ctx.stroke()
        circle(...at(a), 2.8, '#fff8e0')
      }
    }
    ctx.globalAlpha = 1
    if (!reduced)
      for (let i = 1; i < 70; i++)
        circle(
          (rand(i) * 1050 + time * 0.011) % 1080,
          (rand(i + 11) * 600 + time * 0.05) % 600,
          2 + (i % 3),
          '#ffffffe0',
        )
    if (!reduced) requestAnimationFrame(render)
  }
  c.onclick = (e) => {
    const box = c.getBoundingClientRect()
    const x = ((e.clientX - box.left) * 1080) / box.width
    burst(
      x,
      Math.min(375, ((e.clientY - box.top) * 750) / box.height),
      performance.now(),
      bursts.length,
    )
    play([Math.min(4, Math.floor(x / 216))])
    if (reduced) render(performance.now())
  }

  const listen = document.createElement('button')
  listen.className = 'replay'
  listen.textContent = '♪　重听返场曲　·　点天空放烟花'
  listen.onclick = song
  c.after(listen)
  if (sound) song()
  render(now)
}
