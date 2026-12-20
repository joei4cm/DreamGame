import { cities, links } from './cities.js'
import { active, preview } from './rules.js'
import { icon } from './art.js'
export const colors = ['#c24129', '#16668b', '#6f437d', '#177558', '#88512d', '#ae3160']
const adjusted = {
  0: [173, 106],
  1: [184, 169],
  4: [314, 282],
  5: [335, 349],
  8: [490, 49],
  9: [551, 104],
  10: [609, 147],
  11: [702, 123],
  12: [521, 197],
  13: [669, 207],
  18: [935, 128],
  19: [1040, 161],
  21: [1030, 414],
  22: [1105, 460],
}
const xy = cities.map((c) => adjusted[c.id] || [(c.lon + 180) * 3.2, (83 - c.lat) * 3.56])
const W = 1152,
  H = 510
function arc(a, b) {
  const [x, y] = xy[a],
    [u, v] = xy[b]
  const wrap = Math.abs(x - u) > W / 2
  const dx = wrap ? (u > x ? u - W : u + W) : u
  const start = wrap ? (u > x ? x + W : x - W) : x
  function segment(j, k) {
    const h = Math.min(y, v) - Math.min(64, Math.abs(j - k) * 0.25)
    return 'M' + j + ' ' + y + ' Q' + (j + k) / 2 + ' ' + h + ' ' + k + ' ' + v
  }
  return segment(x, dx) + (wrap ? ' ' + segment(start, u) : '')
}
function itinerary(path) {
  if (path.includes(null)) return arc(path[0], path.at(-1))
  return path
    .slice(1)
    .map((id, i) => arc(path[i], id))
    .join(' ')
}
export function atlas(choose) {
  const win = document.querySelector('#window'),
    stage = document.querySelector('#stage')
  let x = 0,
    y = 0,
    z = 1,
    focus,
    manual = false,
    drag,
    stopTap = false
  const svg = (path) => `<path d="${path}"/>`
  stage.innerHTML = `<svg viewBox="0 0 1152 510" id="roads"><g class="routes">${links.map(([a, b]) => svg(arc(a, b))).join('')}</g><g id="free"></g><path id="line"/></svg>
 <div id="compass">N<div>✥</div></div>
 <div id="markers"></div><div id="jet">${icon('plane', 26)}</div>`
  const jet = stage.querySelector('#jet')
  function adjust() {
    const w = win.clientWidth,
      h = win.clientHeight
    const bound = (v, size, room) =>
      size < room ? (room - size) / 2 : Math.max(room - size, Math.min(0, v))
    x = bound(x, W * z, w)
    y = bound(y, H * z, h)
    stage.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + z + ')'
    stage.style.setProperty('--inv', Math.min(1.32, Math.max(0.76, 1 / z)))
  }
  function center(id = focus) {
    if (id === undefined || !xy[id]) return
    x = win.clientWidth / 2 - xy[id][0] * z
    y = win.clientHeight / 2 - xy[id][1] * z
    adjust()
  }
  function fit() {
    const w = win.clientWidth,
      h = win.clientHeight
    if (!w || !h) return
    z = w < 750 ? Math.max(0.83, Math.min(1.25, h / H)) : Math.max(0.66, Math.min(w / W, h / H))
    center()
  }
  new ResizeObserver(fit).observe(win)
  function zoom(r, a = win.clientWidth / 2, b = win.clientHeight / 2) {
    const old = z
    z = Math.min(2.3, Math.max(0.66, z * r))
    x = a + ((x - a) * z) / old
    y = b + ((y - b) * z) / old
    manual = true
    adjust()
  }
  win.onwheel = (e) => {
    e.preventDefault()
    zoom(
      e.deltaY > 0 ? 0.86 : 1.16,
      e.clientX - win.getBoundingClientRect().left,
      e.clientY - win.getBoundingClientRect().top,
    )
  }
  win.onpointerdown = (e) => {
    stopTap = false
    drag = { x: e.clientX, y: e.clientY, sx: x, sy: y }
  }
  win.onpointermove = (e) => {
    if (!drag) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (Math.hypot(dx, dy) < 7 && !stopTap) return
    win.setPointerCapture(e.pointerId)
    stopTap = manual = true
    x = dx + drag.sx
    y = dy + drag.sy
    adjust()
  }
  win.onpointerup = win.onpointercancel = () => {
    drag = null
  }
  stage.onclick = (e) => {
    const b = e.target.closest('[data-city]')
    if (b && (!stopTap || !e.detail)) choose(+b.dataset.city)
  }
  function paint(g, target, reset = false) {
    const p = active(g)
    focus = p.at
    if (reset) {
      cancelAnimationFrame(animation)
      jet.hidden = true
      manual = false
      fit()
    } else if (!manual) center()
    stage.querySelector('#free').innerHTML = links
      .filter((pair) => pair.includes(focus))
      .map(([a, b]) => svg(arc(a, b)))
      .join('')
    const a = preview(g, target)
    stage.querySelector('#line').setAttribute('d', a ? itinerary(a.path) : '')
    stage.querySelector('#markers').innerHTML = cities
      .map((c) => {
        const id = c.id,
          [px, py] = xy[id],
          on = p.at === id,
          selected = target === id,
          star = g.stars.includes(id)
        const cost = preview(g, id)?.cost
        const label = id === 7 ? '布宜诺斯' : c.name
        const people = g.players.filter((u) => u.at === id && u.id !== p.id)
        return `<button data-city="${id}" aria-label="${c.name}" class="marker ${on ? 'current' : cost === 0 ? 'near' : ''} ${selected ? 'picked' : ''} ${star ? 'star' : ''} ${p.visited.includes(id) ? 'visited' : ''}" style="left:${px}px;top:${py}px;--me:${colors[p.id]}">
    <span class="dot">${on ? icon('plane', 17) : star ? '★' : p.visited.includes(id) ? '✓' : cost === 0 ? '+' : ''}</span>
    <span class="town">${label}</span>
    <span class="others">${people.map((u) => `<b style="background:${colors[u.id]}">${u.id + 1}</b>`).join('')}</span></button>`
      })
      .join('')
  }
  let animation
  function fly(a) {
    cancelAnimationFrame(animation)
    jet.hidden = false
    jet.style.color = colors[a.id]
    const path = stage.querySelector('#line')
    const d = itinerary(a.path)
    path.setAttribute('d', d)
    const length = path.getTotalLength()
    const start = performance.now()
    function step(t) {
      const k = Math.min(1, (t - start) / 805),
        s = k * k * (3 - 2 * k)
      const b = path.getPointAtLength(length * s),
        v = path.getPointAtLength(Math.min(length, length * s + 1))
      if (!manual && W * z > win.clientWidth + 60) {
        x = win.clientWidth / 2 - b.x * z
        y = win.clientHeight / 2 - b.y * z
        adjust()
      }
      jet.style.transform = `translate(${b.x}px,${b.y}px) translate(-50%,-50%) rotate(${Math.atan2(v.y - b.y, v.x - b.x) + Math.PI / 2}rad)`
      if (k < 1) animation = requestAnimationFrame(step)
      else jet.hidden = true
    }
    animation = requestAnimationFrame(step)
  }
  jet.hidden = true
  return { paint, fly, center, fit, zoom }
}

// End-of-trip map traces every flight, retaining the two ends of dateline crossings.
export function journey(g, id) {
  const p = g.players[id]
  const lines = g.log
    .filter((a) => a.id === id)
    .map((a) => itinerary(a.path))
    .join(' ')
  const pins = p.visited
    .map((i) => {
      const [x, y] = xy[i]
      return `<circle cx="${x}" cy="${y}" r="${i === p.at ? 17 : 10}"/>`
    })
    .join('')
  const [x, y] = xy[g.start]
  return `<svg class="journey" viewBox="0 0 1152 510" aria-label="旅行航线图">
 <path d="${lines}" stroke="${colors[id]}" fill="none" stroke-width="6" stroke-dasharray="13 7"/>
 <g fill="${colors[id]}" stroke="#fff2d4" stroke-width="4">${pins}</g>
 <circle cx="${x}" cy="${y}" r="17" fill="#ffc346" stroke="#6f411b" stroke-width="4"/>
 </svg>`
}
