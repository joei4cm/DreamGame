import { illustration } from './kitArt.js'
import { stock, owned, applyGear } from './garage.js'
import { localized } from '../languages/display.js'
import { fight } from './standoff.js'

const slots = ['pistol', 'coach', 'hands', 'kits']
export function wheelSector(dx, dy, dead) {
  if (Math.hypot(dx, dy) < dead) return -1
  return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : dy < 0 ? 0 : 2
}
export function selectTool(g, id, walkable) {
  if (
    !slots.includes(id) ||
    !g.arms ||
    g.inside ||
    g.drive ||
    g.block.boat ||
    ['act', 'chase'].includes(g.duty?.phase)
  )
    return ''
  if (id === 'kits') return applyGear(g, id)
  if (id === 'hands') return g.arms.drawn ? fight(g, 'draw', walkable) : '徒手'
  if (!owned(g, id)) return '先在背包购入双管猎枪'
  if (!g.gear.wear.weapon) applyGear(g, id)
  if (g.gear.wear.weapon !== id) return fight(g, 'swap', walkable)
  return g.arms.drawn ? stock[id][0] : fight(g, 'draw', walkable)
}
export function quickWheel(button, canOpen, player, start, commit) {
  const ring = document.createElement('div')
  ring.id = 'quickWheel'
  ring.hidden = true
  const center = document.createElement('strong')
  const tiles = slots.map((id, i) => {
    const item = document.createElement('div')
    item.innerHTML =
      (id === 'hands' ? document.querySelector('#punch svg').outerHTML : illustration(id, 'radial' + i)) +
      '<span></span><b></b>'
    ring.append(item)
    return item
  })
  ring.append(center)
  document.body.append(ring)
  let origin = null,
    pending,
    chosen = -1
  function mark(k) {
    chosen = k
    tiles.forEach((o, i) => o.classList.toggle('selected', k === i))
    center.textContent = localized(k === -1 ? '取消' : '松开选定')
  }
  function open(point) {
    if (!canOpen() || !ring.hidden) return false
    clearTimeout(pending)
    start()
    origin = point
    const g = player()
    slots.forEach((id, i) => {
      const item = tiles[i],
        has = id === 'hands' || owned(g, id) > 0
      item.querySelector('span').textContent = localized(id === 'hands' ? '徒手' : stock[id][0])
      item.querySelector('b').textContent =
        id === 'hands'
          ? ''
          : id === 'kits'
            ? '× ' + owned(g, id)
            : has
              ? g.arms.clips[id] + ' / ' + g.arms.reserve
              : '¥ ' + stock[id][2]
      item.classList.toggle('absent', !has)
      item.classList.toggle('current', id === (g.arms.drawn ? g.gear.wear.weapon : 'hands'))
    })
    mark(-1)
    ring.hidden = false
    return true
  }
  function close(use = false) {
    clearTimeout(pending)
    if (ring.hidden) return
    const value = slots[chosen]
    ring.hidden = true
    origin = null
    if (use && value && canOpen()) commit(value)
  }
  window.addEventListener('pointermove', (e) => {
    if (ring.hidden || (origin && e.pointerId !== origin.pointerId)) return
    const k = wheelSector(
      e.clientX - (origin?.clientX ?? innerWidth / 2),
      e.clientY - (origin?.clientY ?? innerHeight / 2),
      origin ? 19 : ring.offsetWidth * 0.14,
    )
    if (k !== chosen) mark(k)
  })
  let consumed = false
  button.onpointerdown = (e) => {
    if (e.button !== 0 || !ring.hidden) return
    button.setPointerCapture(e.pointerId)
    consumed = false
    pending = setTimeout(() => {
      consumed = open(e)
    }, 280)
  }
  button.onpointerup = () => {
    if (origin || ring.hidden) close(true)
  }
  button.onlostpointercapture = () => {
    if (origin || ring.hidden) close()
  }
  button.addEventListener(
    'click',
    (e) => {
      if (consumed && e.detail) {
        e.stopImmediatePropagation()
        consumed = false
      }
    },
    true,
  )
  return {
    active: () => !ring.hidden,
    close,
    key(e) {
      if (e.key === 'Tab' && !e.repeat && open(null)) {
        e.preventDefault()
        return true
      }
      if (ring.hidden) return false
      e.preventDefault()
      if (e.key === 'Escape') close()
      const k = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].indexOf(e.key)
      if (k >= 0) mark(k)
      return true
    },
    release(e) {
      if (e.key === 'Tab' && !origin) close(true)
    },
  }
}
