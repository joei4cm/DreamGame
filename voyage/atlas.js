import { ice, coast, movingSites } from './scenery.js'
import { guide } from './postcards.js'
import { weather } from './weather.js'
import { cities, graph, links, ids, place, dye } from './cities.js'
import { badges, dangerAt, effects } from './incidents.js'
import { active, roads, choices, phase } from './rules.js'
import { names, landmark } from './landmarks.js'
import { render } from './miniature.js'
import { colors, transport, vehicles } from './transport.js'
export { colors }

const W = 2040,
  H = 1260
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))
const wrap = (dx) => dx - W * Math.round(dx / W)
const offset = (i, cols, rows) =>
  ((i % cols) * 100) / (cols - 1) + '% ' + (Math.floor(i / cols) * 100) / (rows - 1) + '%'
export const model = (i) =>
  `<i class="miniature" style="background-position:${offset(i - 1, 12, 7)}"></i>`
export const mascot = (id, ride = 0) =>
  `<i class="rider" style="background-position:${offset(id * 7 + ride, 7, 6)}"></i>`
function arc(a, b) {
  const { x, y } = cities[a],
    u = cities[b]
  return 'M' + x + ' ' + y + 'l' + wrap(u.x - x) + ' ' + (u.y - y)
}
export function atlas(choose) {
  const win = document.querySelector('#window'),
    stage = document.querySelector('#stage')
  const routes = links.map(([a, b, c]) => `<path stroke="${dye[c]}" d="${arc(a, b)}"/>`).join('')
  const all = links.map(([a, b]) => arc(a, b)).join(' ')
  stage.innerHTML = `<svg viewBox="0 0 2040 1260" id="roads">
 <g id="world"><path d="${all}" stroke="#8f672e" stroke-width="7.4" opacity=".44" transform="translate(0 1)"/>
 <path d="${all}" stroke="#fff5ce" stroke-width="7"/>
 <g class="routes">${routes}</g>
 <path class="stitch" d="${all}"/>
 <path id="guide"/><g id="pathColors"/><path id="line"/></g>
 <use href="#world" x="-2040"/><use href="#world" x="2040"/>
 </svg><div id="markers"></div>`
  const host = stage.querySelector('#markers')
  const effectsLayer = weather(win)
  const jet = document.createElement('div')
  jet.id = 'jet'
  jet.hidden = true
  win.append(jet)
  let x = 0,
    y = 0,
    z = 1,
    focus,
    frame,
    travel,
    stop = false,
    previousW,
    previousH
  const fingers = new Map()
  const table = win.closest('#table')
  // The northernmost / southernmost sites sit at 130 and 1170. On wide
  // screens trim just the empty ocean, preserving the map's aspect ratio.
  const minZoom = () =>
    Math.min(
      (win.clientWidth - 12) / W,
      (win.clientHeight - 12) / (table.classList.contains('desk') ? H - 104 : H),
    )
  const defaultZoom = () => (win.clientWidth < 740 ? 1.93 : clamp(win.clientWidth / 900, 1.32, 1.85))
  let lastZoom = 0,
    overview = false
  const copies = []
  // Work in display pixels. Reserve the station numbers and the larger goal badges
  // first, then fit ordinary names in the space between adjacent stations.
  function placeLabels() {
    if (z < 0.32 || z >= 1.22 || !host.firstChild) return
    const compact = table.classList.contains('desk') && z < 1.22
    const inv = clamp(1 / z, 0.31, 2.15),
      unit = z * inv
    const spots = ids.map((i) => {
      const el = host.children[i - 1],
        x = cities[i].x * z,
        y = cities[i].y * z
      const key = el.matches('.star,.current,.occupied,.picked,.home')
      const priority = el.matches('.current,.picked') ? 3 : key ? 2 : el.matches('.near,.next') ? 1 : 0
      return { i, el, x, y, key, priority }
    })
    const used = spots.map(({ x, y, key }) => [
      x - (key ? 17 : 9),
      y - (key ? 34 : 22),
      x + (key ? 17 : 9),
      y + 8,
    ])
    for (const { i, el, x, y, key } of spots.sort(
      (a, b) => b.priority - a.priority || place(a.i).length - place(b.i).length,
    )) {
      const w = (place(i).length * (key ? 12 : 10) + 10) * unit
      const h = (key ? 19 : 14) * unit
      const options = [
        [0, 10],
        [-w / 2 - 10, -h / 2],
        [w / 2 + 10, -h / 2],
        ...(compact
          ? [
              [0, -(key ? 39 : 25) - h],
              [-w / 2 - 9, 6],
              [w / 2 + 9, 6],
            ]
          : []),
      ]
      let found = false
      for (const [dx, dy] of options) {
        const l = x + dx - w / 2,
          r = l + w,
          t = y + dy,
          b = t + h
        if (
          l < 0 ||
          r > W * z ||
          t < (compact ? 68 : 0) * z ||
          b > (H - (compact ? 36 : 0)) * z ||
          used.some(([u, v, a, d]) => l < a && r > u && t < d && b > v)
        )
          continue
        used.push([l, t, r, b])
        el.style.setProperty('--tx', dx / unit + 'px')
        el.style.setProperty('--ty', dy / unit + 'px')
        found = true
        break
      }
      if (!found && key) used.push([x - w / 2, y + 9, x + w / 2, y + 9 + h])
      el.classList.toggle('caption', found)
    }
  }

  function adjust() {
    const w = win.clientWidth,
      h = win.clientHeight
    const full = W * z <= w + 1
    x = full ? (w - W * z) / 2 : w / 2 - (W / 2 + wrap((w / 2 - x) / z - W / 2)) * z
    y = H * z <= h ? (h - H * z) / 2 : overview ? (h - H * z) * 0.63 : clamp(y, h - H * z - 48, 48)
    stage.style.transform = `translate3d(${x}px,${y}px,0) scale(${z})`
    stage.classList.toggle('full', full)
    win.classList.toggle('board', full && win.clientWidth >= 720)
    if (z !== lastZoom || !copies.length) {
      const desk = win.parentNode
      const room = (w - W * z) / 2
      desk.classList.toggle('wide-board', full && room >= 172)
      desk.classList.toggle('tall-board', full && h - H * z >= 145 && w >= 720)
      desk.classList.toggle('portrait-board', full && h - H * z >= 302 && w >= 720)
      desk.classList.toggle('edge-tools', full && room < 62 && w >= 720)
      desk.style.setProperty('--rail', Math.min(room - 20, 245) + 'px')
      placeLabels()
      lastZoom = z
      stage.classList.toggle('far', z < 1.22)
      stage.classList.toggle('overview', z < 0.86)
      stage.classList.toggle('tiny', z < 0.32)
      stage.style.setProperty('--inv', clamp(1 / z, 0.31, 2.15))
      stage.style.setProperty('--size', clamp(z * 42, 28, 92) + 'px')
    }
    // Only the nearest copy of a city is interactive across the seam.
    const mid = (w / 2 - x) / z
    for (const i of ids) {
      const n = Math.round((mid - cities[i].x) / W)
      if (copies[i] !== n && host.children[i - 1]) {
        host.children[i - 1].style.left = cities[i].x + n * W + 'px'
        copies[i] = n
      }
    }
    effectsLayer.position(x, y, z, copies, w, h, W)
  }
  function center(id = focus) {
    if (!cities[id]) return
    x = win.clientWidth / 2 - cities[id].x * z
    y = win.clientHeight * 0.54 - cities[id].y * z
    adjust()
  }
  function fit() {
    overview = false
    z = defaultZoom()
    center()
  }
  function world() {
    overview = true
    z = minZoom()
    center()
  }
  function initialView() {
    if (win.clientWidth >= 720 && win.clientHeight >= 350) world()
    else fit()
  }
  const observer = new ResizeObserver(() => {
    const w = win.clientWidth,
      h = win.clientHeight
    if (!w || !h) return
    if (!previousW || Math.abs(w - previousW) > 100) initialView()
    else if (overview) {
      lastZoom = 0
      world()
    } else {
      x += (w - previousW) / 2
      y += (h - previousH) / 2
      adjust()
    }
    previousW = w
    previousH = h
  })
  observer.observe(win)
  function zoom(r, a = win.clientWidth / 2, b = win.clientHeight / 2) {
    overview = false
    const old = z
    z = clamp(z * r, minZoom(), 3.5)
    x = a + ((x - a) * z) / old
    y = b + ((y - b) * z) / old
    adjust()
  }
  win.onwheel = (e) => {
    e.preventDefault()
    if (travel) return
    const box = win.getBoundingClientRect()
    zoom(e.deltaY > 0 ? 0.87 : 1.15, e.clientX - box.left, e.clientY - box.top)
  }
  const vector = () => {
    const [a, b] = fingers.values()
    return b
      ? {
          x: (a.x + b.x) / 2,
          y: (a.y + b.y) / 2,
          len: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
        }
      : { ...a, len: 1 }
  }
  let start
  win.onpointerdown = (e) => {
    if (travel || fingers.size >= 2) return
    if (!fingers.size) stop = false
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    start = vector()
    if (fingers.size === 2) stop = true
  }
  win.onpointermove = (e) => {
    if (!fingers.has(e.pointerId) || travel) return
    const old = stop ? vector() : start
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const next = vector()
    if (!stop && Math.hypot(next.x - start.x, next.y - start.y) < 6) return
    if (!win.hasPointerCapture(e.pointerId)) win.setPointerCapture(e.pointerId)
    // The fitted map has no room to pan. Drag into a local view around the finger.
    if (
      !stop &&
      e.pointerType === 'touch' &&
      W * z <= win.clientWidth &&
      (overview || H * z <= win.clientHeight)
    ) {
      const box = win.getBoundingClientRect()
      zoom(
        Math.max(1, (win.clientHeight / H) * 1.5, (win.clientWidth / W) * 1.5) / z,
        start.x - box.left,
        start.y - box.top,
      )
    }
    stop = true
    x += next.x - old.x
    y += next.y - old.y
    if (fingers.size === 2) {
      const box = win.getBoundingClientRect()
      zoom(next.len / old.len, next.x - box.left, next.y - box.top)
    } else adjust()
  }
  win.onpointercancel = win.onpointerup = (e) => fingers.delete(e.pointerId)
  win.onlostpointercapture = (e) => {
    // Touch begins with implicit capture by the child under the finger. Transferring
    // it to the viewport bubbles a loss from that child, not the end of this drag.
    if (e.target === win) fingers.delete(e.pointerId)
  }
  stage.onclick = (e) => {
    const b = e.target.closest('[data-city]')
    if (b && !travel && (!stop || !e.detail)) choose(+b.dataset.city)
  }
  function highlight(route) {
    const segments = route.slice(1).map((to, j) => {
      const from = route[j]
      const e = graph[from].find((e) => e.to === to)
      return { d: arc(from, to), color: e ? dye[e.color] : '#a76a91' }
    })
    const d = segments.map((s) => s.d).join(' ')
    for (const id of ['#guide', '#line']) stage.querySelector(id).setAttribute('d', d)
    stage.querySelector('#pathColors').innerHTML = segments
      .map((s) => `<path stroke="${s.color}" d="${s.d}"/>`)
      .join('')
  }
  function paint(g, target, plan, reset = false) {
    if (travel) return
    const p = active(g),
      changed = focus !== p.at
    effectsLayer.scene(g)
    focus = p.at
    const route = [focus, ...(plan?.path.map((e) => e.to) ?? [])]
    highlight(route)
    const near = ['go', 'ice', 'spread', 'clear'].includes(phase(g))
      ? choices(g)
      : roads(g, p)
          .filter((e) => e.legal)
          .map((e) => e.to)

    host.innerHTML = ids
      .map((i) => {
        const here = focus === i,
          home = p.home === i,
          goal = g.board.includes(i)
        const others = g.players.filter((o) => o.at === i && o.id !== p.id)
        const kinds = dangerAt(g, i)
        const hazard = kinds.map((k) => effects[k]).join(' · ')
        const cls = [
          here ? 'current' : '',
          kinds.length ? 'affected' : '',
          home ? 'home' : '',
          goal ? 'star' : '',
          target === i ? 'picked' : '',
          near.includes(i) ? 'near' : '',
          others.length ? 'occupied' : '',
          route[1] === i ? 'next' : '',
        ].join(' ')
        const title = place(i) + ' · ' + names[i] + ' · ' + guide[i].teaser + ' ' + hazard
        return `<button class="marker ${cls}" style="top:${cities[i].y}px" data-city="${i}" aria-label="${title}" title="${title}">
 ${model(i)}<span class="dot">${goal ? '★' : home ? '⌂' : i}</span>
 <span class="town">${place(i)}</span>
 ${here ? mascot(p.id) : ''}
 <span class="others">${others.map((o) => `<b style="background:${colors[o.id]}">${o.id + 1}</b>`).join('')}</span>${badges(kinds)}</button>`
      })
      .join('')
    copies.length = 0
    if (reset) initialView()
    else if (overview) world()
    else if (changed) {
      center()
    } else adjust()
  }
  function finish(skipped = false) {
    if (!travel) return
    cancelAnimationFrame(frame)
    const t = travel
    travel = null
    jet.hidden = true
    stage.classList.remove('travelling')
    t.done(skipped)
    const actor = host.querySelector('.current .rider')
    if (actor && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      actor.animate(
        [
          { transform: 'translateY(-19px) scale(1.07)' },
          { transform: 'scale(1.13,.87)', offset: 0.5 },
          { transform: 'scale(1)' },
        ],
        { duration: 360 },
      )
  }
  function fly(a, done, remaining = []) {
    const from = cities[a.from],
      to = cities[a.to]
    const dx = wrap(to.x - from.x),
      dy = to.y - from.y
    const type = transport(a.from, a.to)
    fingers.clear()
    stop = false
    travel = { done }
    if (!overview && z < 1.05) z = defaultZoom()
    const duration = clamp(1000 + Math.hypot(dx, dy) * 1.45, 1100, 1750)
    const airborne = [4, 5].includes(type)
    jet.hidden = false
    jet.className = 'vehicle v' + type
    jet.style.setProperty('--dir', dx < 0 ? -1 : 1)
    jet.innerHTML = `<div class="shadow"></div><div class="body">${mascot(a.id, type)}<i></i><i></i><i></i></div>`
    jet.setAttribute('aria-label', vehicles[type] + ' · ' + place(a.from) + ' → ' + place(a.to))
    stage.classList.add('travelling')
    highlight([a.from, a.to, ...remaining])
    const start = performance.now()
    function step(now) {
      const k = clamp((now - start) / duration, 0, 1),
        s = k * k * (3 - 2 * k)
      const u = from.x + dx * s,
        v = from.y + dy * s
      const w = win.clientWidth,
        h = win.clientHeight
      // Follow long paths while keeping both endpoints in view on short hops.
      const followX = Math.max(0, 1 - (w * 0.49) / (Math.abs(dx) * z || 1)),
        followY = Math.max(0, 1 - (h * 0.48) / (Math.abs(dy) * z || 1))
      const drift = Math.sin(Math.PI * s)
      if (!overview) {
        x = w * 0.5 - (from.x + dx * (s + (0.5 - s) * (1 - followX) * drift)) * z
        y = h * 0.54 - (from.y + dy * (s + (0.5 - s) * (1 - followY) * drift)) * z
        adjust()
      }
      const px = w * 0.5 + wrap(u - (w * 0.5 - x) / z) * z
      const py = y + v * z
      // Reserve headroom for the balloon on short landscape screens.
      const lift = Math.sin(Math.PI * s) * (airborne ? clamp(py - 106, 0, 70) : 6)
      jet.style.setProperty('--scale', clamp(h / 220, 0.64, 1))
      const bob = Math.sin(k * Math.PI * (type === 3 ? 5 : 14)) * 2.2
      jet.style.transform = `translate3d(${px}px,${py}px,0)`
      jet.style.setProperty('--rise', -lift + bob + 'px')
      jet.style.setProperty('--tilt', (airborne ? (s - 0.5) * 19 : Math.sin(k * 17) * 3) + 'deg')
      if (k >= 1) finish()
      else frame = requestAnimationFrame(step)
    }
    step(start)
  }
  return {
    frameRoute(sites) {
      if (overview) return
      const xs = [cities[sites[0]].x],
        ys = sites.map((i) => cities[i].y)
      for (const id of sites.slice(1)) xs.push(xs.at(-1) + wrap(cities[id].x - xs.at(-1)))
      const mid = (a) => (Math.max(...a) + Math.min(...a)) / 2
      const w = win.clientWidth,
        h = win.clientHeight
      z = clamp(
        Math.min(
          (w - 78) / Math.max(1, Math.max(...xs) - Math.min(...xs)),
          Math.max(50, h - 155) / Math.max(1, Math.max(...ys) - Math.min(...ys)),
        ),
        minZoom(),
        defaultZoom(),
      )
      x = w / 2 - mid(xs) * z
      y = h * 0.53 - mid(ys) * z
      adjust()
    },
    frameSites(sites) {
      overview = false
      // Pick the nearest world copy to include routes across the map seam.
      const w = win.clientWidth,
        h = win.clientHeight
      const dx = sites.map((i) => Math.abs(wrap(cities[i].x - cities[focus].x)))
      const dy = sites.map((i) => Math.abs(cities[i].y - cities[focus].y))
      z = clamp(
        Math.min((w - 58) / (2 * Math.max(1, ...dx)), (h - 110) / (2 * Math.max(1, ...dy))),
        0.77,
        defaultZoom(),
      )
      center()
    },
    locate(i) {
      overview = false
      z = Math.max(z, defaultZoom())
      center(i)
    },
    paint,
    fly,
    finish,
    fit,
    zoom,
    world,
  }
}

// The detail sheet renders the original meshes, allowing full 360° inspection.
export function spin(canvas, i, animated = true) {
  const ctx = canvas.getContext('2d'),
    mesh = landmark(i)
  let yaw = 0.35,
    tilt = 0.36,
    drag,
    frame
  const full = canvas.width
  const motion = animated && movingSites.includes(i)
  const flakes = animated && ice.includes(i),
    waves = animated && coast.includes(i)
  let still
  function draw(time = performance.now()) {
    // Interactive rotation trades shadow sampling for responsiveness until release.
    const n = drag ? 180 : motion ? Math.min(316, full) : full
    if (canvas.width !== n) canvas.width = canvas.height = n
    const pose = motion && !drag ? landmark(i, { phase: time * 0.0036 }) : mesh
    if (!still || drag || motion)
      still = new ImageData(render(pose, n, yaw, tilt, { shadows: !drag }), n, n)
    ctx.putImageData(still, 0, 0)
    if (drag) return
    if (flakes) {
      ctx.fillStyle = '#ffffffdb'
      for (let k = 1; k <= 63; k++) {
        const y = (k * 79 + time * (0.029 + (k % 5) * 0.016)) % n
        ctx.beginPath()
        ctx.arc(
          n * (0.5 + 0.46 * Math.sin(k * 92)) + 12 * Math.sin(k + time * 0.0018),
          y,
          1 + (k % 4) * 0.7,
          0,
          2 * Math.PI,
        )
        ctx.fill()
      }
    }
    if (waves) {
      ctx.strokeStyle = '#f1ffffc9'
      ctx.lineWidth = 2
      // Only draw ripples on the miniature's visible water surface.
      for (let k = 0; k < 14; k++) {
        const x = n * (0.16 + (0.68 * ((k * 37) % 14)) / 14),
          y = n * (0.61 + (0.28 * ((k * 7) % 13)) / 13) + Math.sin(k + time * 0.003) * 4
        const px = 4 * (Math.floor(y) * n + Math.floor(x))
        if (still.data[px + 2] - still.data[px] < 64 || still.data[px + 1] < 110) continue
        ctx.beginPath()
        ctx.moveTo(x - 9, y)
        ctx.quadraticCurveTo(x, y + 4 * Math.sin(time * 0.005 + k), x + 9, y)
        ctx.stroke()
      }
    }
  }
  draw()
  if (motion || waves || flakes) {
    const animate = () => {
      if (!canvas.isConnected || !canvas.closest('dialog[open]')) return
      if (!document.hidden && !drag) draw()
      setTimeout(animate, motion ? 110 : 60)
    }
    setTimeout(animate, 130)
  }
  function update() {
    still = null
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(draw)
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    drag = { x: e.clientX, y: e.clientY, yaw, tilt }
  }
  canvas.onpointermove = (e) => {
    if (!drag) return
    yaw = drag.yaw - (e.clientX - drag.x) * 0.018
    tilt = clamp(drag.tilt + (e.clientY - drag.y) * 0.009, 0.05, 1.09)
    update()
  }
  canvas.onpointerup = canvas.onpointercancel = () => {
    drag = null
    update()
  }
  canvas.onkeydown = (e) => {
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault()
      yaw += e.key === 'ArrowLeft' ? -0.28 : 0.28
      update()
    }
  }
}
