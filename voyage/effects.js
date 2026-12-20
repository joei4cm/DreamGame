// One noise table per audio context. Audio must never consume the game's dice RNG.
let noise
export function soundEffect(ctx, kind) {
  const start = ctx.currentTime
  function voice(hz, end, level, delay, duration, type = 'sine') {
    const t = start + delay,
      g = ctx.createGain()
    const filtered = type === 'bandpass'
    const node = filtered ? ctx.createBufferSource() : ctx.createOscillator()
    const source = filtered ? ctx.createBiquadFilter() : node
    if (filtered) {
      if (!noise) {
        noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
        const samples = noise.getChannelData(0)
        let seed = 127
        for (let i = 0; i < samples.length; i++) {
          seed = (seed * 16807) % 2147483647
          samples[i] = seed / 1073741824 - 1
        }
      }
      node.buffer = noise
      node.connect(source)
    }
    source.type = type
    source.frequency.setValueAtTime(hz, t)
    source.frequency.exponentialRampToValueAtTime(end, t + duration)
    g.gain.setValueAtTime(0.00001, t)
    g.gain.linearRampToValueAtTime(level, t + Math.min(duration * 0.14, 0.075))
    g.gain.exponentialRampToValueAtTime(0.00001, t + duration)
    source.connect(g).connect(ctx.destination)
    node.start(t)
    node.stop(t + duration + 0.005)
  }
  const air = (...a) => voice(...a, 'bandpass')
  switch (kind) {
    case 'focus':
      voice(1230, 1230, 0.032, 0, 0.11)
      voice(1540, 1540, 0.025, 0.064, 0.11)
      break
    case 'shutter':
      air(4700, 1350, 0.29, 0, 0.082)
      voice(471, 144, 0.105, 0, 0.074, 'triangle')
      air(3300, 800, 0.29, 0.07, 0.142)
      voice(245, 96, 0.1, 0.082, 0.1)
      break
    case 'knock':
      air(2100, 670, 0.29, 0, 0.087)
      voice(366, 128, 0.13, 0, 0.125)
      voice(784, 556, 0.044, 0.007, 0.07)
      break
    case 'paper':
      air(1210, 6300, 0.23, 0, 0.37)
      air(3270, 950, 0.15, 0.09, 0.27)
      break
    case 'clip':
      air(5100, 1000, 0.33, 0, 0.11)
      voice(740, 316, 0.13, 0.014, 0.105, 'triangle')
      air(2760, 930, 0.25, 0.047, 0.2)
      break
    case 'fire':
      air(320, 96, 0.58, 0, 1.82)
      air(2230, 1320, 0.135, 0.18, 1.38)
      for (let i = 0; i < 13; i++) air(4000 - i * 92, 460, 0.22, i * i * 0.007, 0.058)
      break
    case 'storm':
      air(820, 110, 0.8, 0, 0.51)
      voice(130, 42, 0.19, 0.07, 1.56)
      air(306, 65, 0.83, 0.19, 1.65)
      air(3400, 1650, 0.14, 0.1, 1.83)
      break
    case 'plague':
      for (let i = 0; i < 4; i++)
        voice(614 - i * 28, 274, 0.081 / (1 + i * 0.47), i * 0.22, 0.83, 'triangle')
      break
    case 'nuclear':
      voice(285, 675, 0.069, 0, 0.77, 'triangle')
      voice(674, 285, 0.05, 0.44, 0.85, 'triangle')
      for (let i = 0; i < 15; i++) air(2950, 920, 0.35, Math.sqrt(i) * 0.289, 0.036)
      break
    case 'ice':
    case 'invasion':
    case 'conflict':
    case 'protest':
      air(720, 240, 0.4, 0, 0.72)
      voice(392, 294, 0.09, 0, 0.48, 'triangle')
      voice(294, 196, 0.09, 0.19, 0.57, 'triangle')
      break
    default:
      voice(988, 988, 0.062, 0, 0.32)
      voice(1480, 1480, 0.049, 0.074, 0.44)
  }
}

const inks = {
  storm: '#92ddff',
  fire: '#ff762c',
  nuclear: '#ffdb27',
  plague: '#bc69f6',
  conflict: '#ff5968',
  protest: '#ff9d45',
  invasion: '#acf55b',
  ice: '#b0fcff',
}
let stop
// Re-project on every frame as players can still drag the board under a dispatch.
export function impact(reports, sound) {
  stop?.()
  if (document.hidden) return
  const view = document.querySelector('#window')
  const layer = document.createElement('canvas')
  layer.className = 'impact'
  layer.setAttribute('aria-hidden', 'true')
  view.append(layer)
  const c = layer.getContext('2d'),
    d = Math.min(devicePixelRatio, 1.6)
  const start = performance.now()
  const sites = reports.slice(-4).map(({ kind, loc }, i) => ({
    kind,
    wait: i * 260,
    played: false,
    color: inks[kind] ?? '#93ffcf',
    loc,
  }))
  let frame
  stop = () => {
    cancelAnimationFrame(frame)
    layer.remove()
    stop = null
  }
  function draw(now) {
    const time = now - start
    if (
      document.hidden ||
      view.closest('.quiet') ||
      !view.offsetWidth ||
      time > sites.at(-1).wait + 1540
    )
      return stop()
    frame = requestAnimationFrame(draw)
    const rect = view.getBoundingClientRect(),
      w = rect.width,
      h = rect.height
    if (layer.width !== Math.round(w * d) || layer.height !== Math.round(h * d)) {
      layer.width = Math.round(w * d)
      layer.height = Math.round(h * d)
      c.setTransform(d, 0, 0, d, 0, 0)
    }
    c.clearRect(0, 0, w, h)
    for (const site of sites) {
      const { loc, kind, color, wait } = site
      const t = (time - wait) / 1540
      if (t < 0 || t > 1) continue
      if (!site.played) {
        sound(kind)
        site.played = true
      }
      const b = loc
        ? view.querySelector('[data-city="' + loc + '"] .dot')?.getBoundingClientRect()
        : null
      const x = b ? Math.max(9, Math.min(w - 9, b.x + b.width / 2 - rect.left)) : w / 2
      const y = b ? Math.max(9, Math.min(h - 9, b.y + b.height / 2 - rect.top)) : h / 2
      c.save()
      c.translate(x, y)
      const intensity = Math.min(1, t * 12) * (1 - t)
      const light = c.createRadialGradient(0, 0, 0, 0, 0, 180)
      light.addColorStop(0, color)
      light.addColorStop(1, color + '00')
      c.globalAlpha = intensity * 0.72
      c.fillStyle = light
      c.fillRect(-180, -180, 360, 360)
      for (const delay of [0, 0.21]) {
        const f = t - delay
        if (f <= 0) continue
        c.globalAlpha = intensity
        c.beginPath()
        c.ellipse(0, 0, 19 + f * 116, 16 + f * 78, 0, 0, Math.PI * 2)
        c.strokeStyle = color
        c.lineWidth = 5 * (1 - t)
        c.stroke()
      }
      if (kind === 'nuclear') {
        c.save()
        c.rotate(t * Math.PI * 2)
        for (let sector = 0; sector < 3; sector++) {
          c.rotate((Math.PI * 2) / 3)
          c.beginPath()
          c.arc(0, 0, 45 + 50 * t, 0, Math.PI / 3)
          c.arc(0, 0, 18, Math.PI / 3, 0, true)
          c.closePath()
          c.globalAlpha = intensity * 0.46
          c.fillStyle = color
          c.fill()
          c.lineWidth = 1.4
          c.strokeStyle = '#713321'
          c.stroke()
        }
        c.restore()
      }
      if (kind === 'storm' && t < 0.44) {
        c.globalAlpha = intensity * (1 - t / 0.44)
        c.beginPath()
        c.moveTo(0, 0)
        for (let i = 1; i < 16; i++) c.lineTo(i * 3 + Math.sin(i * 174) * 14, -i * 14)
        c.shadowColor = '#144eff'
        c.shadowBlur = 12
        c.lineWidth = 5
        c.strokeStyle = 'white'
        c.stroke()
        c.shadowBlur = 0
      }
      for (let i = 0; i < 44; i++) {
        const u = t * 1.48 - (i % 7) * 0.069
        if (u < 0 || u > 1) continue
        const a = i * 2.4,
          r = 13 + u * (52 + (i % 6) * 18)
        let px = Math.cos(a) * r,
          py = Math.sin(a) * r * 0.79
        c.globalAlpha = Math.sin(Math.PI * u)
        c.fillStyle = i % 3 ? color : '#fff4be'
        if (kind === 'storm') {
          c.fillRect(px - 22 * u, py + u * 176 - 152, 2, 14)
          continue
        }
        if (kind === 'fire') py -= u * (1 - u) * 366
        if (kind === 'plague') {
          py -= u * 33
          px += Math.sin(a + u * 7) * 13
        }
        c.beginPath()
        c.arc(px, py, (kind === 'plague' ? 8 : 4) * (1 - u) + 1, 0, 2 * Math.PI)
        c.fill()
        if (kind === 'nuclear') {
          c.strokeStyle = '#ad6810'
          c.lineWidth = 1
          c.stroke()
        }
      }
      c.restore()
    }
  }
  draw(start)
}
