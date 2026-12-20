import { cities, links, ids, place, dye } from './cities.js'
import { active, roads, choices, phase } from './rules.js'
import { icon } from './art.js'
export const colors = ['#c24129', '#16668b', '#6f437d', '#177558', '#88512d', '#ae3160']
const W = 2040,
  H = 1260,
  xy = cities.map((c) => c && [c.x, c.y])
function arc(a, b) {
  const [x, y] = xy[a],
    [u, v] = xy[b]
  const offset = Math.abs(x - u) > W / 2 ? (u > x ? -W : W) : 0
  return (
    'M' +
    x +
    ' ' +
    y +
    'L' +
    (u + offset) +
    ' ' +
    v +
    (offset ? ' M' + (x - offset) + ' ' + y + 'L' + u + ' ' + v : '')
  )
}
function monster() {
  return '<svg width="38" height="43" viewBox="0 0 38 43"><path stroke="#fff6de" stroke-width="2" fill="currentColor" d="M4 19Q-1 -2 10 6L14 10Q19 8 24 10Q39 -6 34 19L36 33Q37 42 25 39H13Q1 42 2 33Z"/><g fill="white"><circle cx="13" cy="21" r="6"/><circle cx="25" cy="21" r="6"/></g><g fill="#193c3d"><circle cx="14" cy="21" r="3"/><circle cx="24" cy="21" r="3"/><path d="M13 30Q19 34 25 30Q19 40 13 30"/></g></svg>'
}
export const hazards = (g) =>
  [
    ['plague', '疫'],
    ['storm', '风'],
    ['fire', '火'],
    ['nuclear', '核'],
  ].flatMap(([k, s]) => g[k].map((i) => [i, s]))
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
  stage.innerHTML = `<svg viewBox="0 0 2040 1260" id="roads">
 <g class="routes">${links.map(([a, b, c]) => `<path stroke="${dye[c]}" d="${arc(a, b)}"/>`).join('')}</g>
 <path class="stitch" d="${links.map(([a, b]) => arc(a, b)).join(' ')}"/>
 <path id="line"/><path id="trail" stroke="none"/></svg>
 <div id="markers"></div><div id="jet">${icon('plane', 34)}</div>`
  const jet = stage.querySelector('#jet')
  function adjust() {
    const w = win.clientWidth,
      h = win.clientHeight
    const bound = (v, size, room) =>
      size < room ? (room - size) / 2 : Math.max(room - size, Math.min(0, v))
    x = bound(x, W * z, w)
    y = bound(y, H * z, h)
    stage.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + z + ')'
    stage.style.setProperty('--inv', Math.min(2.08, Math.max(0.62, 1 / z)))
    stage.classList.toggle('far', z < 0.88)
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
    manual = false
    z = w < 760 ? 1.16 : Math.max(0.6, Math.min(w / W, h / H))
    center()
  }
  new ResizeObserver(fit).observe(win)
  function zoom(r, a = win.clientWidth / 2, b = win.clientHeight / 2) {
    const old = z
    z = Math.min(2.3, Math.max(0.29, z * r))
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
  function paint(g, target, plan, reset = false) {
    const p = active(g),
      changed = focus !== p.at
    focus = p.at
    if (reset) fit()
    else if (changed) {
      manual = false
      center()
    }
    const route = [focus, ...(plan?.path.map((e) => e.to) ?? [])]
    stage.querySelector('#line').setAttribute(
      'd',
      route
        .slice(1)
        .map((i, j) => arc(route[j], i))
        .join(' '),
    )
    const near = ['go', 'ice', 'spread', 'clear'].includes(phase(g))
      ? choices(g)
      : roads(g, p)
          .filter((e) => e.legal)
          .map((e) => e.to)
    const hazardsList = hazards(g)
    stage.querySelector('#markers').innerHTML = ids
      .map((i) => {
        const here = focus === i,
          home = p.home === i,
          goal = g.board.includes(i)
        const others = g.players.filter((o) => o.at === i && o.id !== p.id)
        const tags = hazardsList
          .filter(([n]) => i === n)
          .map(([, t]) => t)
          .join('')
        const cls = [
          here ? 'current' : '',
          home ? 'home' : '',
          goal ? 'star' : '',
          target === i ? 'picked' : '',
          near.includes(i) ? 'near' : '',
          others.length ? 'occupied' : '',
        ].join(' ')
        return `<button class="marker ${cls}" style="left:${cities[i].x}px;top:${cities[i].y}px;--me:${colors[p.id]}" data-city="${i}" aria-label="${place(i)} ${tags}" title="${place(i)} ${tags}"><span class="dot">${here ? monster() : home ? '⌂' : goal ? '★' : i}</span><span class="town">${place(i)}</span>
 <span class="others">${others.map((o) => `<b style="background:${colors[o.id]}">${o.id + 1}</b>`).join('')}</span>${tags ? `<i>${tags}</i>` : ''}</button>`
      })
      .join('')
  }
  let animation
  function fly(a) {
    cancelAnimationFrame(animation)
    jet.hidden = false
    jet.style.color = colors[a.id]
    const path = stage.querySelector('#trail')
    const d = arc(a.from, a.to)
    path.setAttribute('d', d)
    const length = path.getTotalLength()
    const start = performance.now()
    function step(t) {
      const k = Math.min(1, (t - start) / 425),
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
  return {
    locate(i) {
      manual = true
      z = Math.max(z, 1)
      center(i)
    },
    paint,
    fly,
    center,
    fit,
    zoom,
  }
}
