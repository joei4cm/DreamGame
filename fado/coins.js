import * as T from 'three'

// The opening five units are five individual pieces. Exchange bulk cash
// for larger denominations without ever displaying a different total.
export function pieces(amount) {
  if (!Number.isSafeInteger(amount) || amount < 0) return []
  const values = []
  for (const d of amount <= 5 ? [1] : [10, 5, 1]) {
    while (amount >= d) {
      values.push(d)
      amount -= d
    }
  }
  return values
}
function face(value) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const c = canvas.getContext('2d')
  c.translate(128, 128)
  c.rotate(-Math.PI / 2)
  const dark = value === 1 ? '#693209' : value === 5 ? '#194940' : '#671f2a'
  const gold = c.createLinearGradient(-96, -100, 66, 122)
  const glints =
    value === 1
      ? ['#ffd6a1', '#b35c31', '#ffd398', '#ce8650', '#6c361b']
      : value === 5
        ? ['#f6faff', '#99abb6', '#fffeee', '#a7b3c4', '#516371']
        : null
  for (const [i, [t, color]] of [
    [0, '#ffec9c'],
    [0.27, '#daa13c'],
    [0.53, '#fff1a5'],
    [0.73, '#efb447'],
    [1, '#a25516'],
  ].entries())
    gold.addColorStop(t, glints?.[i] ?? color)
  function disk(r, color, x = 0, y = 0) {
    c.fillStyle = color
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fill()
  }
  disk(128, gold)
  disk(119, '#915116')
  disk(115, gold)
  for (let i = 0; i < 28; i++) {
    c.rotate(Math.PI / 14)
    disk(5, '#814316', 0, -104)
    disk(4, '#fff4ad', -1, -105)
  }
  disk(95, '#92430b')
  disk(90, gold)
  const size = value < 10 ? 156 : value < 100 ? 119 : 85
  c.font = 'bold ' + size + 'px Georgia,serif'
  c.textAlign = 'center'
  c.fillStyle = '#fff2a4'
  c.fillText(value, 2, 4 + size * 0.34)
  c.fillStyle = dark
  c.fillText(value, 0, size * 0.34)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  return new T.MeshPhongMaterial({ map, specular: 0x755228, shininess: 28 })
}
function mint() {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return
  canvas.id = 'money-pieces'
  canvas.setAttribute('aria-hidden', 'true')
  document.body.append(canvas)
  const renderer = new T.WebGLRenderer({ context, canvas, alpha: true, antialias: true })
  renderer.setClearColor(0, 0)
  const world = new T.Scene(),
    camera = new T.OrthographicCamera(0, 1, 1, 0, 0.1, 3000)
  camera.position.z = 1600
  const lamp = new T.DirectionalLight(0xfff0cf, 2.05)
  lamp.position.set(-2, 5, 3)
  world.add(lamp, new T.HemisphereLight(0xffffff, 0xffbc64, 1.84))
  const edge = new T.MeshPhongMaterial({ color: 0xc48225, specular: 0xffeb9f, shininess: 22 })
  const cylinder = new T.CylinderGeometry(1, 1, 0.23, 60)
  const rim = new T.TorusGeometry(0.966, 0.039, 6, 56)
  const side = new T.MeshPhongMaterial({ color: 0xffdb79, shininess: 50 })
  const library = new Map(),
    display = new T.Group()
  world.add(display)
  let w = 0,
    h = 0
  return {
    begin() {
      if (innerWidth !== w || innerHeight !== h) {
        w = innerWidth
        h = innerHeight
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65))
        renderer.setSize(w, h, false)
        camera.right = w
        camera.top = h
        camera.updateProjectionMatrix()
      }
      display.clear()
    },
    add(n, x, y, r, z, spin = 0) {
      if (!library.has(n)) {
        const mat = face(n)
        library.set(n, new T.Mesh(cylinder, [edge, mat, mat]))
      }
      const coin = library.get(n).clone()
      const border = new T.Mesh(rim, side)
      border.rotation.x = -Math.PI / 2
      border.position.y = 0.117
      coin.add(border)
      coin.scale.setScalar(r)
      coin.position.set(x, h - y, z)
      coin.rotation.set(1 + spin, 0.035 * Math.sin(x), 0)
      display.add(coin)
    },
    end() {
      renderer.render(world, camera)
    },
  }
}
const point = (el) => {
  const b = el.getBoundingClientRect()
  return { x: b.left + b.width / 2, y: b.top + b.height / 2, w: b.width, h: b.height }
}
export function cashMotion() {
  let minting,
    frame,
    flights = [],
    drag,
    staticCoins = [],
    suppress = false
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const layer = document.createElement('div')
  layer.id = 'coin-fallback'
  layer.setAttribute('aria-hidden', 'true')
  document.body.append(layer)
  const fallback = {
    begin() {
      layer.replaceChildren()
    },
    add(n, x, y, r, z, spin = 0) {
      const e = document.createElement('i')
      e.textContent = n
      e.style.cssText =
        'left:' +
        x +
        'px;top:' +
        y +
        'px;width:' +
        2 * r +
        'px;height:' +
        2 * r +
        'px;font-size:' +
        r * (n > 9 ? 0.78 : 1.2) +
        'px;transform:translate(-50%,-50%) rotateX(' +
        (spin + 0.51) +
        'rad)'
      layer.append(e)
    },
    end() {},
  }
  const tray = () => document.querySelector('.cash-coins')
  const receipt = () => document.querySelector('.bill-coins')
  function layout() {
    if (!minting) {
      try {
        minting = mint()
      } catch {}
      minting ??= fallback
    }
    staticCoins = []
    for (const el of [tray(), receipt()]) {
      if (!el) continue
      const { x, y, w, h } = point(el),
        list = pieces(Number(el.dataset.value))
      if (!w || !h || !list.length) continue
      const box = el.closest('.slip')?.getBoundingClientRect()
      if (box && (y - h / 2 < box.top || y + h / 2 > box.bottom)) continue
      const cols = Math.min(list.length, 5)
      const radius = Math.min(h * 0.47, w / (2 + 1.14 * (cols - 1)), 27)
      const dx = Math.min(radius * 1.6, (w - 2 * radius) / Math.max(1, cols - 1))
      list.forEach((n, i) => {
        const col = Math.min(i, cols - 1),
          row = i - col
        staticCoins.push([
          n,
          x + (col - (cols - 1) / 2) * dx,
          y + Math.min(4, (list.length / cols) * 1.4) - Math.min(4, row) * 2,
          radius,
          50 + i * radius * 0.8,
        ])
      })
    }
    render()
  }
  function render() {
    cancelAnimationFrame(frame)
    if (!minting) return
    const now = performance.now()
    minting.begin()
    for (const coin of staticCoins) minting.add(...coin)
    flights = flights.filter((f) => now < f.start + 630)
    for (const { start, n, from, to } of flights) {
      if (now < start) continue
      const u = (now - start) / 630,
        t = 1 - (1 - u) ** 2
      const x = from.x + (to.x - from.x) * t
      const arc = Math.sin(u * Math.PI)
      const y = from.y + (to.y - from.y) * t - arc * Math.min(92, innerHeight * 0.11)
      minting.add(n, x, y, 14 + 9 * arc, 420 + arc * 150, Math.PI * 2 * u)
    }
    if (drag?.moved)
      drag.list.forEach((n, i) => {
        const offset = i - (drag.list.length - 1) / 2
        minting.add(n, drag.x + offset * 13, drag.y - 9 - 2 * i, 22, 800 + i * 18)
      })
    minting.end()
    if (flights.length) frame = requestAnimationFrame(render)
  }
  function refresh(entry, origin, seat) {
    drag = null
    if (!tray()) {
      flights = []
      if (minting) layout()
      return
    }
    layout()
    if (!entry || reduced.matches) return
    const wallet = point(seat || tray())
    const counter =
      origin || point(document.querySelector('aside h2') || document.querySelector('aside'))
    function fly(value, from, to, delay = 0) {
      for (const [i, n] of pieces(value).entries())
        flights.push({ n, from, to, start: performance.now() + delay + i * 82 })
    }
    fly(entry.spent, wallet, counter)
    fly(entry.income, counter, wallet, entry.spent ? 565 : 0)
    if (flights.length) render()
  }
  window.addEventListener('resize', () => {
    if (minting) layout()
  })
  document.addEventListener(
    'scroll',
    () => {
      if (receipt()) layout()
    },
    true,
  )
  document.addEventListener('pointerdown', (e) => {
    const source = e.target.closest('[data-transfer]')
    if (!source || !e.isPrimary || e.button !== 0) return
    const target = document.querySelector('[data-drop]')
    if (!target) return
    const value = Number(source.dataset.transfer)
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, list: pieces(value), target }
    source.setPointerCapture(e.pointerId)
  })
  document.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return
    if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return
    drag.moved = true
    drag.x = e.clientX
    drag.y = e.clientY
    drag.target.classList.add('receiving')
    render()
  })
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return
    const { moved, target } = drag
    target.classList.remove('receiving')
    drag = null
    render()
    if (!moved || e.type === 'pointercancel') return
    suppress = true
    setTimeout(() => (suppress = false), 0)
    if (target.contains(document.elementFromPoint(e.clientX, e.clientY)))
      document.querySelector('[data-do="settle"]')?.click()
  }
  document.addEventListener('pointerup', release)
  document.addEventListener('pointercancel', release)
  document.addEventListener(
    'click',
    (e) => {
      if (suppress && e.isTrusted) e.stopImmediatePropagation()
    },
    true,
  )
  return { refresh, point }
}
