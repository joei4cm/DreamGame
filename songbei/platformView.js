import { inspectDesk, objects, shadow, signal, photograph } from './platform.js'
import { plate, stillLife, sweep, tracking, stationPlate } from './platformArt.js'
import { trailActors } from './testimony.js'
import { gunSound, scorePlatform } from './siren.js'
let work
export function releasePlatform() {
  if (!work) return
  work.listeners.abort()
  work = null
}
export function platformFrame(now, hidden) {
  if (!work) return
  if (hidden) {
    work.blur?.()
    return
  }
  work.frame?.(now)
}
function mount(dlg) {
  releasePlatform()
  const listeners = new AbortController()
  work = { listeners }
  const figure = document.createElement('figure'),
    canvas = plate(),
    info = document.createElement('b')
  dlg.className = 'wire cinema search'
  figure.className = 'replay lens'
  info.className = 'readout'
  figure.append(canvas, info)
  dlg.querySelector('p').before(figure)
  const controls = dlg.querySelector('div')
  const on = (el, k, f) => el.addEventListener(k, f, { signal: listeners.signal })
  return { canvas, c: canvas.getContext('2d'), info, controls, on, figure }
}
export function deskView(dlg, s, save) {
  const { canvas, c, info, controls, on } = mount(dlg)
  const art = stillLife(),
    btn = controls.firstElementChild
  let pos = [540, 220]
  const draw = () => {
    sweep(c, art, pos, s.finds, objects)
    btn.disabled = s.finds !== 7
    info.textContent = '01   /   ' + objects.filter((_, i) => s.finds & (1 << i)).length + ' • 3'
  }
  const collect = () => {
    const before = s.finds
    dlg.querySelector('p').textContent = inspectDesk(s, ...pos)
    if (before !== s.finds) {
      gunSound('swish')
      save()
    }
    draw()
  }
  const move = (e) => {
    const b = canvas.getBoundingClientRect()
    pos = [(1000 * (e.clientX - b.left)) / b.width, (435 * (e.clientY - b.top)) / b.height]
    draw()
  }
  on(canvas, 'pointermove', move)
  on(canvas, 'pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId)
    move(e)
  })
  on(canvas, 'pointerup', (e) => {
    move(e)
    collect()
  })
  canvas.tabIndex = 0
  const hint = document.createElement('button')
  hint.className = 'hint'
  hint.textContent = '提示 · 照亮一处'
  hint.onclick = () => {
    const target = objects.find((_, i) => !(s.finds & (1 << i)))
    if (target) {
      pos = target.slice(0, 2)
      draw()
      canvas.focus()
    }
  }
  controls.append(hint)
  on(canvas, 'keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      collect()
      return
    }
    const dir = ['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'].indexOf(e.key)
    if (dir === -1) return
    e.preventDefault()
    const i = dir % 2
    pos[i] = Math.max(0, Math.min(i ? 435 : 1000, pos[i] + (dir < 2 ? -29 : 29)))
    draw()
  })
  draw()
  scorePlatform('desk')
}
export function followView(dlg, s, save, next, gl, role, gear) {
  const { c, info, controls, on, figure } = mount(dlg)
  const art = stationPlate(),
    instructions = dlg.querySelector('p')
  const actorLayer = gl && trailActors()
  if (actorLayer) figure.insertBefore(actorLayer.canvas, info)
  const advance = document.createElement('button'),
    snap = document.createElement('button')
  advance.textContent = '按住跟踪 · 松手停步'
  snap.textContent = '拍下交接'
  advance.className = 'track'
  controls.append(advance, snap)
  const labels = {
    walk: '跟紧鸭舌帽，保持距离。',
    warn: '他要回头了，松手！',
    turn: '别动，他正看着你。',
    wait: '再等一等。',
    approach: '靠近一点，别让他出画。',
    close: '离得太近，暴露了！',
    photo: '交接就在眼前，拍照！',
  }
  let held = false,
    started = false,
    last = 0,
    prev = '',
    turn = 0
  const hold = () => {
    held = started = true
    advance.classList.add('pressed')
  }
  function release() {
    held = false
    advance.classList.remove('pressed')
  }
  work.blur = () => {
    release()
    started = false
    last = 0
  }
  on(window, 'blur', work.blur)
  on(document, 'visibilitychange', () => {
    if (document.hidden) work?.blur?.()
  })
  on(advance, 'pointerdown', (e) => {
    if (e.button === 0) {
      advance.setPointerCapture(e.pointerId)
      hold()
    }
  })
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) on(advance, ev, release)
  advance.oncontextmenu = (e) => e.preventDefault()
  on(dlg, 'keydown', (e) => {
    if (e.code === 'Space' && e.target !== snap && e.target.id !== 'close') {
      e.preventDefault()
      hold()
    }
  })
  on(dlg, 'keyup', (e) => {
    if (e.code === 'Space') {
      e.preventDefault()
      release()
    }
  })
  function finish() {
    releasePlatform()
    dlg.close()
    next()
    save()
  }
  snap.onclick = () => {
    if (!photograph(s)) return
    const photo = plate()
    photo.width = 348
    photo.height = 190
    const print = photo.getContext('2d')
    print.filter = 'grayscale(.83) contrast(1.24) sepia(.33)'
    for (const layer of figure.querySelectorAll('canvas')) {
      print.drawImage(
        layer,
        layer.width * 0.538,
        layer.height * 0.127,
        layer.width * 0.442,
        layer.height * 0.73,
        0,
        0,
        348,
        190,
      )
    }
    s.photo = photo.toDataURL('image/jpeg', 0.82)
    gunSound('load')
    finish()
  }
  function draw(dt) {
    const cue = signal(s),
      watch = cue === 'turn',
      photo = cue === 'photo'
    turn += ((watch ? 1 : 0) - turn) * Math.min(1, dt * 10)
    if (prev !== cue) {
      instructions.textContent = labels[cue]
      if (cue === 'warn') scorePlatform('warn')
      if (photo) scorePlatform('photo')
      prev = cue
    }
    snap.disabled = !photo
    advance.disabled = photo
    if (photo) release()
    figure.classList.toggle('alarm', watch || cue === 'warn' || s.risk > 0.45)
    figure.classList.toggle('ready', photo)
    info.textContent = '02    /    ' + s.gap.toFixed(1) + ' m     •    ' + Math.round(s.risk * 100) + '%'
    tracking(c, art, s, s.clock, actorLayer, watch)
    if (actorLayer) actorLayer.render(s, turn, held, cue === 'walk', role, gear)
    else if (photo) {
      c.fillStyle = '#203444'
      c.fillRect(763, 187, 54, 107)
      c.fillStyle = '#b88064'
      c.fillRect(770, 147, 33, 40)
      c.fillStyle = '#181a25'
      c.fillRect(764, 138, 44, 17)
      c.fillRect(768, 294, 16, 49)
      c.fillRect(794, 294, 16, 49)
      c.fillStyle = '#e9b05b'
      c.fillRect(706, 210, 66, 40)
      c.fillStyle = '#241613'
      c.fillText('0317', 719, 236)
    }
  }
  work.frame = (now) => {
    const dt = last ? Math.min(0.125, (now - last) / 1000) : 0
    if (last && dt < 0.032) return
    last = now
    if (!started) return
    shadow(s, held, dt)
    if (s.phase !== 'trail') {
      finish()
      return
    }
    draw(dt)
    if (signal(s) === 'photo') started = false
  }
  advance.focus({ preventScroll: true })
  scorePlatform('trail')
  draw(0)
}

// The player's own exposure, kept as a small print in the case save.
export function evidenceCards(dlg, s) {
  const list = dlg.querySelector('div')
  list.classList.add('exhibits')
  const art = stillLife()
  for (let i = 0; i < 3; i++) {
    const b = list.children[i]
    if (i === 2) {
      if (s.photo?.startsWith('data:image/jpeg;base64,')) {
        const img = document.createElement('img')
        img.src = s.photo
        img.alt = ''
        b.prepend(img)
      }
    } else {
      const card = plate()
      card.width = 220
      card.height = 124
      const [x, y] = objects[1 - i]
      card.getContext('2d').drawImage(art, x - 140, y - 85, 280, 162, 0, 0, 220, 124)
      b.prepend(card)
    }
  }
}
