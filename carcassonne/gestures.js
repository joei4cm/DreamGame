// Touch and pen share a ground-plane anchor. When the second contact lifts,
// keep dragging with the remaining finger and never turn a pinch into a tap.
export function gestures(canvas, { enabled, ground, zoom, pan, tap, hover, begin }) {
  const touches = new Map()
  let previous,
    first,
    moved = false
  const point = (e) => ({ x: e.clientX, y: e.clientY })
  const middle = () => {
    const [a, b] = touches.values()
    if (!b) return a
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) }
  }
  const clear = () => {
    touches.clear()
    moved = false
    first = previous = null
    hover(null)
  }
  canvas.onpointerdown = (e) => {
    if (!enabled() || e.button !== 0 || touches.size >= 2) return
    canvas.setPointerCapture(e.pointerId)
    touches.set(e.pointerId, point(e))
    previous = middle()
    if (touches.size === 1) {
      first = previous
      moved = false
    } else moved = true
    hover(null)
  }
  canvas.onpointermove = (e) => {
    if (!enabled()) return
    if (!touches.has(e.pointerId)) {
      if (!touches.size && e.pointerType === 'mouse') hover(point(e))
      return
    }
    touches.set(e.pointerId, point(e))
    const p = middle()
    if (!moved && Math.hypot(p.x - first.x, p.y - first.y) < (e.pointerType === 'mouse' ? 4 : 9)) return
    moved = true
    begin()
    const before = ground(previous.x, previous.y)
    if (p.d && previous.d) zoom(p.d / previous.d)
    const after = ground(p.x, p.y)
    pan(before.x - after.x, before.z - after.z)
    previous = p
  }
  function end(e) {
    if (!touches.delete(e.pointerId)) return
    if (touches.size) {
      previous = middle()
      moved = true
      return
    }
    if (
      enabled() &&
      e.type === 'pointerup' &&
      !moved &&
      Math.hypot(e.clientX - first.x, e.clientY - first.y) < 10
    )
      tap(point(e), e.pointerType !== 'mouse')
    clear()
  }
  canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = end
  canvas.onpointerleave = () => {
    if (!touches.size) hover(null)
  }
  canvas.onwheel = (e) => {
    if (!enabled()) return
    e.preventDefault()
    begin()
    const before = ground(e.clientX, e.clientY)
    const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1)
    zoom(Math.exp(-dy * 0.0014))
    const after = ground(e.clientX, e.clientY)
    pan(before.x - after.x, before.z - after.z)
  }
  window.addEventListener('blur', clear)
  return clear
}
