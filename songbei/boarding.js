// Seat changes commit immediately in town.js. Only the visual hand-off lives
// here: a reload, another seat change, or moving away cancels it cleanly.
import { carTransfer } from './performance.js'
import { doorHandle, doorLimits, hinged } from './boardingHinge.js'
import * as T from 'three'
import { shells } from './coachwork.js'
import { cameraLimit } from './followCamera.js'

const transitions = new WeakMap()
const cameras = new WeakMap()
const { sin, cos, abs, hypot, atan2, min, max, PI } = Math
const mix = (a, b, f) => a + (b - a) * f
const turn = (a, b, f) => a + atan2(sin(b - a), cos(b - a)) * f
function ease(a, b, t) {
  const s = max(0, min(1, (t - a) / (b - a)))
  return s * s * (3 - 2 * s)
}
export function beginBoarding(g, before) {
  const car = g.car,
    a = car.angle || 0
  const foot = g.drive ? before : g
  const dx = foot.x - car.x,
    dz = foot.z - car.z
  const u = dx * cos(a) - dz * sin(a),
    v = dx * sin(a) + dz * cos(a)
  const side = u < 0 ? -1 : 1
  const style = car.style || (g.block.car === 1 ? 'wagon' : 'sedan')
  const shape = shells[style] ?? shells.sedan
  const [, hinge] = doorLimits(style)
  const seat = style === 'van' ? 1.085 : style === 'pickup' ? 0.428 : 0.247
  const [shapeHandle, , handle] = doorHandle(style, shape.base)
  const length = hypot(u - 1.45 * side, v - handle)
  const lead = max(0, length - 0.65) / 3.6
  transitions.set(g, {
    u,
    v,
    style,
    side,
    shape,
    seat,
    handle,
    hinge,
    lead,
    start: g.time,
    enter: g.drive,
    car,
    angle: foot.angle - a,
    x: g.x,
    z: g.z,
    from: cameras.get(g),
  })
  const dxLatch = side * shapeHandle * cos(a) + handle * sin(a)
  const dzLatch = handle * cos(a) - side * shapeHandle * sin(a)
  return {
    xLatch: car.x + dxLatch,
    zLatch: car.z + dzLatch,
    latch: g.drive ? lead + 0.279 : 0.103,
    close: g.drive ? lead + 1.352 : 1.17,
  }
}
export function sampleBoarding(g) {
  const state = transitions.get(g)
  if (!state) return null
  const { car, side, style, shape, seat, handle, hinge, u, v, enter, lead, angle } = state
  const duration = 1.47 + lead
  const elapsed = g.time - state.start
  if (
    elapsed < 0 ||
    elapsed >= duration ||
    g.drive !== enter ||
    g.inside ||
    g.car !== car ||
    hypot(g.x - state.x, g.z - state.z) > 0.18 ||
    abs(g.speed) > 0.65
  ) {
    transitions.delete(g)
    return null
  }
  const t = enter ? elapsed : duration - elapsed
  const phase = t < lead + 0.294 ? (0.2 * t) / (lead + 0.294) : (t - lead) / 1.47
  const toDoor = ease(0, 0.2, phase),
    open = ease(0.19, 0.45, phase) * (1 - ease(0.745, 0.93, phase))
  const reach =
    ease(0.06, 0.21, phase) * (1 - ease(0.318, 0.402, phase)) +
    ease(0.65, 0.76, phase) * (1 - ease(0.895, 0.98, phase))
  const transfer = carTransfer(enter, phase)
  const sit = 0.48 * ease(0.39, 0.79, phase) + 0.52 * transfer.weight
  // Lower the shoulder to the handle, release the latch as the door
  // swings past the elbow, then transfer body weight to the seat.
  const dip = ease(0.02, 0.2, phase) * (1 - ease(0.25, 0.4, phase))
  const bend =
    (0.17 + max(0, 1 - shape.base)) * dip +
    0.39 * ease(0.31, 0.57, phase) * (1 - ease(0.61, 0.9, phase)) +
    0.61 * transfer.fold
  const lift = ease(0.4, 0.74, phase)
  const swing = style === 'coupe' ? 0.99 : 1.12
  const door = { side, hinge, yaw: -side * swing * open, open }
  const [gx, gy, gz] = doorHandle(style, shape.base, phase > 0.59)
  const [hx, hz] = hinged(door, side * gx, gz)
  const along = mix(v, handle - 0.127, toDoor) - 0.164 * ease(0.32, 0.44, phase)
  const out = mix(u, side * 1.274, toDoor) + side * 0.315 * ease(0.21, 0.41, phase)
  const over = ease(0.422, 0.757, phase)
  const localX =
    mix(out, 0.402 * side, over) +
    (0.402 - 0.402 * side) * ease(0.865, 1, phase) +
    side * 0.144 * ease(0.6, 0.744, phase) * (1 - ease(0.825, 0.928, phase))
  const localZ = mix(along, seat, over)
  const a = car.angle || 0
  // Anchor the shortest approach to the door's angle. Multiplying an
  // unwrapped world heading by a fading weight could add a complete spin.
  const aim = turn(-1.22 * side, angle, 1 - toDoor)
  const facing = turn(aim, -0.29 * side, ease(0.2, 0.45, phase)) * (1 - ease(0.45, 0.73, phase))
  const handleX = hx - localX,
    handleZ = hz - localZ
  const height = shape.roof - 0.985
  const ride = {
    phase,
    transfer,
    side,
    height,
    sit,
    bend,
    lift,
    reach,
    handle: [
      handleX * cos(facing) - handleZ * sin(facing),
      gy,
      handleX * sin(facing) + handleZ * cos(facing),
    ],
  }
  const stride = lead > 0 ? sin(toDoor * PI) : 0
  return {
    x: car.x + localX * cos(a) + localZ * sin(a),
    z: car.z + localZ * cos(a) - localX * sin(a),
    angle: a + facing,
    door,
    ride,
    stride,
    step: 2 * PI * t * 1.42,
    starting: elapsed < 0.32,
    weight: ease(0, 0.32, elapsed) * (1 - ease(duration - 0.32, duration, elapsed)),
  }
}
export function boardPerson(put, g, entry, t, person) {
  const { x, z, angle, ride, stride, step } = entry
  person(put, x, z, angle, g.role, step, t, true, stride, false, 0, g.gear?.wear?.coat, false, { ride })
}
export function boardCamera(camera, g, entry, portrait, plots) {
  if (!entry) {
    let saved = cameras.get(g)
    if (!saved) {
      saved = { position: new T.Vector3(), rotation: new T.Quaternion() }
      cameras.set(g, saved)
    }
    saved.position.copy(camera.position)
    saved.rotation.copy(camera.quaternion)
    return
  }
  const { car } = g
  const from = transitions.get(g)?.from
  if (from && entry.starting) {
    camera.position.copy(from.position)
    camera.quaternion.copy(from.rotation)
  }
  const a = car.angle || 0
  const side = entry.door.side
  const centre = side * 1.16
  const target = new T.Vector3(car.x + centre * cos(a), 0.972, car.z - centre * sin(a))
  const facing = a + side * 2.32
  const dx = sin(facing),
    dz = cos(facing)
  const boom = portrait ? 5.3 : 3.9
  const reach = cameraLimit(target.x, target.z, dx, dz, boom, plots)
  const destination = new T.Vector3(
    target.x + reach * dx,
    1.85 + (boom - reach) * 0.77,
    target.z + reach * dz,
  )
  const old = camera.quaternion.clone()
  camera.position.lerp(destination, entry.weight)
  camera.lookAt(target)
  camera.quaternion.slerp(old, 1 - entry.weight)
}
