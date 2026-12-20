import { localized } from '../languages/display.js'
import { weather } from './seasons.js'
import { daylight } from './clock.js'
import { biteWindow } from './outings.js'

// A fixed logical court keeps touch aiming and hit tests in the same space.
export function playRound(g, dialog, kind, done) {
  const fish = kind === 'fish',
    canvas = document.createElement('canvas')
  canvas.className = 'court'
  canvas.width = 720
  canvas.height = 400
  const c = canvas.getContext('2d')
  c.scale(2, 2)
  dialog.querySelector('p').after(canvas)
  const button = dialog.querySelector('div button')
  const start = performance.now()
  const night = daylight(g) < 0.4,
    rain = weather(g) === '雨'
  let hits = 0,
    shots = 0,
    until = 0,
    ball,
    finished = false
  const circle = (x, y, r, color) => {
    c.fillStyle = color
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fill()
  }
  const rect = (x, y, w, h, color) => {
    c.fillStyle = color
    c.fillRect(x, y, w, h)
  }
  const text = (s, x, y) => {
    c.font = 'bold 13px sans-serif'
    c.fillStyle = '#fff9d8'
    c.textAlign = 'center'
    c.fillText(localized(s), x, y)
  }
  const lanes = [69, 180, 291]
  let index = 0,
    marker = 0
  function finish(n) {
    if (finished) return
    finished = true
    dialog.close()
    done(n)
  }
  function act(i) {
    if (finished || performance.now() < until) return
    shots++
    const diff = Math.abs(marker - 0.5)
    if (fish && diff <= biteWindow(g)) return finish(diff < 0.05 ? 4 : diff < 0.11 ? 3 : 2)
    if (!fish) {
      const hit = index === i
      if (hit) hits++
      ball = { x: lanes[i], hit }
    }
    until = performance.now() + 420
  }
  const controls = [...dialog.querySelectorAll('div button')]
  controls.forEach((el, i) => {
    el.onclick = () => act(i)
  })
  canvas.onclick = (e) => {
    const r = canvas.getBoundingClientRect()
    act(Math.min(2, Math.floor(((e.clientX - r.left) * 3) / r.width)))
  }
  function loop(now) {
    if (!dialog.open || !canvas.isConnected || finished) return
    if (now >= until && (hits === 3 || shots >= (fish ? 3 : 8))) return finish(hits)
    const t = (now - start) / 1000
    const sky = c.createLinearGradient(0, 0, 0, 153)
    sky.addColorStop(0, night ? '#101633' : rain ? '#354f70' : fish ? '#5aabb9' : '#274565')
    sky.addColorStop(1, night ? '#785880' : rain ? '#abbbc1' : fish ? '#ffe3a0' : '#9cc8df')
    rect(0, 0, 360, 200, sky)
    if (!rain) circle(269, 41, night ? 11 : 19, night ? '#fff6d2' : '#ffe5aa')
    if (night && !rain)
      for (let i = 0; i < 32; i++) circle((i * 81) % 360, (i * 38) % 55, 1, '#fff8')
    for (let i = 0; i < 32; i++)
      circle(i * 12, 99 + 5 * Math.sin(i), 14 + (i % 5), fish ? '#296554' : '#437284')
    rect(0, 93, 360, 107, fish ? (night ? '#0c3d58' : '#196378') : '#c2e1f3')
    for (let x = 0; x < 380; x += 64) {
      rect(x, 63, 7, 42, '#324551')
      rect(x, 62, 64, 4, '#533e3b')
      c.strokeStyle = '#344957'
      c.lineWidth = 2
      c.beginPath()
      c.moveTo(x, 62)
      c.lineTo(x + 32, 43)
      c.lineTo(x + 64, 62)
      c.stroke()
    }
    if (fish) {
      if (rain)
        for (let i = 0; i < 50; i++)
          rect((i * 71) % 360, (i * 53 + t * 137) % 137, 1, 7, '#cbefff99')
      marker = 0.5 - 0.5 * Math.cos(t * 1.72)
      const bite = Math.abs(marker - 0.5) <= biteWindow(g)
      for (let i = 0; i < 44; i++)
        rect(((i * 113 + t * 10) % 365) - 13, 98 + ((i * 29) % 74), 12 + (i % 14), 1, '#a3ecea65')
      const y = 121 + 3 * Math.sin(t * 5) + (bite ? 10 : 0)
      c.strokeStyle = '#ecdfb7'
      c.beginPath()
      c.moveTo(-4, 24)
      c.quadraticCurveTo(155, 14, 180, y)
      c.stroke()
      c.strokeStyle = '#a9ebe6'
      c.beginPath()
      c.ellipse(180, y + 5, 21 + 5 * Math.sin(t * 6), 5, 0, 0, 7)
      c.stroke()
      rect(178, y - 24, 4, 27, '#fff5d1')
      circle(180, y - 7, 5, '#ed5032')
      rect(30, 171, 300, 13, '#112f46')
      rect(180 - biteWindow(g) * 300, 171, biteWindow(g) * 600, 13, '#74d690')
      rect(28 + marker * 300, 167, 5, 21, '#ffd163')
      const prompt = bite ? '咬钩了！提竿' : '提竿'
      if (button.textContent !== prompt) button.textContent = prompt
      text(now < until ? '鱼跑了！再试试' : bite ? '现在提竿！' : '等浮漂下沉', 180, 153)
    } else {
      if (now >= until) index = [1, 0, 2, 1, 2, 0, 1][Math.floor(t / 1.36) % 7]
      for (const x of lanes) {
        if (x === lanes[index]) {
          circle(x, 109, 30, '#c74226')
          circle(x, 83, 20, '#f4cba1')
          circle(x, 70, 19, '#ec5326')
          rect(x - 23, 69, 46, 9, '#ffdf78')
          for (const d of [-1, 1]) circle(x + d * 8, 85, 2.6, '#282431')
          rect(x - 23, 97, 46, 10, '#f9c850')
        }
        circle(x, 161, 47, '#e9faff')
        rect(x - 46, 155, 92, 45, '#e9faff')
      }
      if (weather(g) === '雪')
        for (let i = 0; i < 65; i++) circle((i * 97) % 360, (i * 19 + t * 37) % 195, 1.7, '#fff')
      if (now < until && ball) {
        const u = 1 - (until - now) / 420
        circle(
          180 + (ball.x - 180) * u,
          182 - 84 * u - 48 * Math.sin(u * Math.PI),
          16 - u * 6,
          'white',
        )
        if (u > 0.55 && ball.hit) circle(ball.x, 89, 26, '#fff')
      }
    }
    rect(8, 8, 119, 24, '#173744db')
    text(
      fish ? '剩余 ' + (3 - shots) + ' 次提竿' : '命中 ' + hits + '/3   剩 ' + (8 - shots) + ' 球',
      67,
      25,
    )
    requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)
}
