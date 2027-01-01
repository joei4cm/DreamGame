// Fingers held on the direction pad must not be counted in a camera pinch.
export function orbit(canvas, rotate, zoom) {
  const points = new Map();
  const gap = () => {
    const [a, b] = points.values();
    return Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY);
  };
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('pointerdown', e => {
    if (points.size >= 2 || (e.pointerType==='mouse' && e.button===0)) return;
    canvas.setPointerCapture(e.pointerId);
    points.set(e.pointerId,e);
  });
  canvas.addEventListener('pointermove', e => {
    const old = points.get(e.pointerId);
    if (!old) return;
    const spacing = points.size === 2 ? gap() : 0;
    points.set(e.pointerId,e);
    if (points.size===1) rotate((old.clientX-e.clientX)*.008);
    else if (spacing>12 && gap()>12) zoom(spacing/gap());
  });
  for(const event of ['pointercancel','pointerup','lostpointercapture'])
    canvas.addEventListener(event,e=>points.delete(e.pointerId));
  window.addEventListener('blur',()=>points.clear());
}
