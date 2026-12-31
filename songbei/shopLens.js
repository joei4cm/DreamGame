import * as T from 'three'
import { liveFixtures } from './shopRoutine.js'
const clamp = T.MathUtils.clamp
// A camera reference, never serialized in a saved room. Hold it for the
// return move so dismissing a line doesn't jerk the view back to the aisle.
const conversations = new WeakMap()
export function roomSpeaker(room) {
  return conversations.get(room)
}
export function frameSpeaker(room, target) {
  if (!target.item) conversations.set(room, target)
  else conversations.delete(room)
}
export function roomAxes(p, x, z, flat) {
  const a = flat || p.overhead ? 0 : p.orbit || 0
  return [x * Math.cos(a) + z * Math.sin(a), z * Math.cos(a) - x * Math.sin(a)]
}
export function followRoom(camera, p, room, aspect) {
  const yaw = p.orbit || 0,
    c = Math.cos(yaw),
    s = Math.sin(yaw)
  const other = conversations.get(p)
  const close = other ? clamp(p.framing || 0, 0, 1) : 0
  const blend = close * close * (3 - 2 * close)
  const distance = other ? Math.hypot(p.x - other.x, p.z - other.z) : 0
  const seated = other?.y < 1.7
  const range = (p.range || 1) * (aspect < 0.8 ? 3.98 - close * 0.82 : 3.03 - close * 1.04)
  const sh = aspect < 0.8 ? 0.31 + close * 0.52 : 0.35 + close * 0.71
  let back = range + (clamp(1.95 - distance, 0.26, 0.81) - range) * blend
  // Stop before the wall or high shelving behind the player. The entrance
  // folds away only while looking in from the doorway.
  const sx = clamp(p.x + sh * c, -4.54, 4.54),
    sz = clamp(p.z - sh * s, -3.46, 3.56)
  const rear = c > 0.36 && sz + c * range > 3.62
  if (Math.abs(s) > 0.01) back = Math.min(back, (Math.sign(s) * 4.47 - sx) / s)
  if (c < -0.01) back = Math.min(back, (-3.46 - sz) / c)
  if (!rear && c > 0.01) back = Math.min(back, (3.66 - sz) / c)
  for (const o of room.objects) {
    if (o.w > 2 || ['货架', '书架', '档案柜', '药柜', '暖炉', '柜台', '长椅', '工具墙'].includes(o.kind)) {
      for (let d = 0.2; d < back; d += 0.12)
        if (
          Math.abs(sx + d * s - o.x) < o.w + 0.16 &&
          Math.abs(sz + d * c - o.z) < Math.min(o.l, 0.5) + 0.19
        ) {
          back = d
          break
        }
    }
  }
  back = Math.max(0.07, back)
  const high = clamp(1 - back / 1.75, 0, 1)
  const normalFov = (aspect < 0.86 ? 68 : 56) + high * 10
  camera.fov =
    normalFov +
    (clamp((aspect < 0.86 ? 62 : 50) / Math.max(1.12, distance + back), 25, 42) - normalFov) * blend
  camera.aspect = aspect
  camera.position.set(sx + back * s, 1.97 - 0.217 * close + (p.pitch || 0) + 0.51 * high, sz + back * c)
  if (seated && blend > 0) {
    // Stay on the open side of the bench even when a tap routes the
    // visitor behind a chair. An orbit around the player can hit a wall.
    const yawToVisitor = Math.atan2(p.x - other.x, p.z - other.z)
    const angle = clamp(yawToVisitor * 0.52, -0.91, 0.91)
    const span = clamp(distance + back, 1.58, 2.19)
    camera.position.x += (clamp(other.x + Math.sin(angle) * span, -4.43, 4.43) - camera.position.x) * blend
    camera.position.z += (other.z + Math.cos(angle) * span - camera.position.z) * blend
  }
  const speakerHeight = seated ? 1.21 : 1.59
  const offset = aspect < 0.8 ? 0.112 : 0.155
  camera.position.y += (speakerHeight + 0.079 - camera.position.y) * blend
  const subject = new T.Vector3(sx - 0.84 * s, 1.11 + 0.22 * high, sz - 0.84 * c)
  if (other) subject.lerp(new T.Vector3(other.x, speakerHeight - offset, other.z), blend)
  camera.lookAt(subject)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  return {
    rear,
    hide: (back < 0.69 && close < 0.5) || (seated && close > 0.42),
    focus: blend > 0.03 ? camera.position.distanceTo(subject) + 8 * (1 - blend) ** 2 : 0,
  }
}
export function roomLabels(cam, b, room, player) {
  const pins = []
  for (const [key, pos] of Object.entries(liveFixtures(b, room, player))) {
    const from = cam.position
    const target = new T.Vector3(pos.x, pos.y, pos.z)
    if (cam.isPerspectiveCamera) {
      if (target.clone().sub(from).dot(cam.getWorldDirection(new T.Vector3())) < 0.24) continue
      // Don't offer a click through the back of a bookcase.
      if (
        room.objects.some((o) => {
          if (!['货架', '书架', '档案柜', '药柜'].includes(o.kind) || Math.abs(pos.z - o.z) < 0.65)
            return false
          const q = (o.z - from.z) / (pos.z - from.z)
          return (
            q > 0 &&
            q < 1 &&
            Math.abs(from.x + q * (pos.x - from.x) - o.x) < o.w &&
            from.y + q * (pos.y - from.y) < (o.w > 2 ? 3.1 : 1.94)
          )
        })
      )
        continue
    }
    const screen = (h) => new T.Vector3(pos.x, h, pos.z).project(cam)
    const mark = screen(pos.y),
      base = screen(pos.item ? 0.78 : 0.14)
    const x = ((mark.x + 1) * innerWidth) / 2,
      y = ((1 - mark.y) * innerHeight) / 2
    if (mark.z > 1 || mark.z < -1 || Math.abs(mark.x) > 1 || Math.abs(mark.y) > 1) continue
    pins.push({
      key,
      x,
      y,
      end: ((1 - base.y) * innerHeight) / 2,
      label: pos.label,
      kind: pos.item ? '¥' : key === 'focus' ? '◆' : '•••',
      distance: Math.hypot(player.x - pos.x, player.z - pos.z),
    })
  }
  return pins
}
export function pickMark(pins, x, y) {
  let best,
    score = Infinity
  for (const pin of pins) {
    const badge = pin.badge
    if (badge && Math.abs(x - badge.x) < badge.w / 2 + 4 && Math.abs(y - badge.y) < 14) return pin.key
    const width = clamp((pin.end - pin.y) * 0.24, 24, 62)
    const dx = Math.abs(x - pin.x),
      dy = Math.abs(y - pin.y)
    if ((dx < Math.max(33, width) && dy < 25) || (dx < width && y > pin.y && y < pin.end)) {
      const weight = dx + dy * 0.23
      if (weight < score) {
        score = weight
        best = pin.key
      }
    }
  }
  return best
}
export function paintMarks(ctx, pins) {
  ctx.save()
  ctx.font = 'bold 12px sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const used = []
  for (const item of pins.sort((a, b) => a.distance - b.distance)) {
    const { kind, label } = item
    let { x, y } = item
    if (y < 54 || y > innerHeight - 45) continue
    const wide = item.distance < (innerWidth > 650 ? 2.7 : 2.2) || pins.length <= 4
    if (!wide && item.distance > 3.6) {
      ctx.beginPath()
      ctx.arc(x, y, 5, 0, 2 * Math.PI)
      ctx.fillStyle = '#1d302cdc'
      ctx.fill()
      ctx.lineWidth = 1.5
      ctx.strokeStyle = '#ffdb8f'
      ctx.stroke()
      ctx.fillStyle = '#fff3c2'
      ctx.fillRect(x - 1.5, y - 1.5, 3, 3)
      continue
    }
    const text = wide ? kind + '  ' + label : kind
    const w = ctx.measureText(text).width + 16
    x = clamp(x, w / 2 + 6, innerWidth - w / 2 - 6)
    if (x < 225 && y < 216) y = 216
    if (x > innerWidth - 180 && y < 155) y = 155
    if (innerWidth < 650 && x > innerWidth - 62 && Math.abs(y - innerHeight / 2) < 68) x = innerWidth - 64
    const conflict = () => used.some((u) => Math.abs(u.y - y) < 25 && Math.abs(u.x - x) < (u.w + w) / 2 + 4)
    const start = y
    for (let step = 1; step <= 10 && conflict(); step++) {
      const height = start + (step % 2 ? 1 : -1) * Math.ceil(step * 0.5) * 26
      if (height > 68 && height < innerHeight - 60) y = height
    }
    if (conflict()) continue
    if (Math.hypot(x - item.x, y - item.y) > 12) {
      ctx.beginPath()
      ctx.moveTo(item.x, item.y)
      ctx.lineTo(x, y)
      ctx.strokeStyle = '#fadd96d9'
      ctx.stroke()
    }
    item.badge = { x, y, w }
    used.push({ x, y, w })
    ctx.beginPath()
    ctx.roundRect(x - w / 2, y - 11, w, 22, 9)
    ctx.fillStyle = '#16252bdb'
    ctx.fill()
    ctx.lineWidth = 1
    ctx.strokeStyle = '#ffd680ac'
    ctx.stroke()
    ctx.fillStyle = '#ffdfa4'
    ctx.fillText(text, x, y + 1)
  }
  ctx.restore()
}
