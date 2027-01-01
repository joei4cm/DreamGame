// One reusable local frame. Rebase to the vehicle at each road substep so
// WASM single precision can't quantise slow parking at the edge of town.
// The town still decides whether the candidate pose fits the navigable map.
import { physicsEngine } from './physics.js'

const masses = { coupe: 1090, sedan: 1280, wagon: 1480, van: 1690, pickup: 2050, police: 1490 }
export const mass = (style) => masses[style] ?? 1280
export const driverMass = (g) =>
  mass(g.car?.style || (g.block?.car === 1 ? 'wagon' : g.role === 0 ? 'police' : 'sedan'))
const clamp = (x, k) => Math.max(-k, Math.min(k, x))
const xyz = (x, z) => ({ x, y: 0, z })
const spin = (y) => ({ x: 0, y, z: 0 })
const rotation = (a) => ({ x: 0, y: Math.sin(a * 0.5), z: 0, w: Math.cos(a * 0.5) })
function carBody(R, world, kg, w = 1.02, l = 2.31) {
  const body = world.createRigidBody(
    R.RigidBodyDesc.dynamic()
      .enabledRotations(false, true, false)
      .enabledTranslations(true, false, true)
      .setCanSleep(false),
  )
  const shape = world.createCollider(R.ColliderDesc.cuboid(w, 0.56, l).setMass(kg), body)
  body.recomputeMassPropertiesFromColliders()
  return { body, shape, kg }
}
let rig, contactWorld
export function integrateAxles(g, m, car, h, before, forward, da, grip, traction) {
  const R = physicsEngine()
  if (!R || h <= 1e-7) return
  const kg = driverMass(g)
  if (!rig) {
    const world = new R.World(xyz(0, 0))
    rig = { world, ...carBody(R, world, kg) }
  }
  const { world, body, shape } = rig
  if (rig.kg !== kg) {
    shape.setMass(kg)
    body.recomputeMassPropertiesFromColliders()
    rig.kg = kg
  }
  world.timestep = h
  body.setTranslation(xyz(0, 0), true)
  body.setRotation(rotation(0), true)
  body.setLinvel(xyz(m.slip, before), true)
  body.setAngvel(spin(m.roadYaw || 0), true)
  body.applyImpulse(xyz(0, kg * (forward - before)), true)

  // Split the available lateral impulse across the two axles. With a
  // locked rear axle, a sharper turn saturates the front first. Restoring
  // grip on release damps the slide instead of instantly cancelling it.
  const sine = Math.sin(da),
    cosine = Math.cos(da)
  const lateral = m.slip * cosine - forward * sine
  // Turn into the slide to let the front tyres regain their grip sooner.
  // Taper the recovery help off smoothly as slip approaches zero.
  const counter = Math.max(0, Math.min(1, (m.steer * lateral) / 0.42))
  const recovery = m.handbrake ? 1 : 1 - (0.32 - 0.45 * counter) * m.slideRecovery
  const correction = clamp(-lateral, grip * recovery * h)
  const yawChange = da / h - body.angvel().y
  const couple = (body.principalInertia().y * yawChange) / (car.wheelbase * kg)
  const budget = h * traction * car.grip
  const load = clamp(((before - forward) * Math.sign(before)) / h, 24) * 0.31
  const front = clamp(correction * 0.5 + couple, budget * ((m.handbrake ? 35 : 43) + load))
  const back = clamp(correction * 0.5 - couple, budget * ((m.handbrake ? 25 : 43) - load))
  body.applyImpulseAtPoint(xyz(kg * front * cosine, -kg * front * sine), xyz(0, car.wheelbase * 0.5), true)
  body.applyImpulseAtPoint(xyz(kg * back * cosine, -kg * back * sine), xyz(0, -car.wheelbase * 0.5), true)
  world.step()
  m.roadYaw = body.angvel().y
  const rot = body.rotation(),
    delta = 2 * Math.atan2(rot.y, rot.w)
  const travel = body.translation(),
    velocity = body.linvel()
  const s = Math.sin(g.angle),
    c = Math.cos(g.angle)
  const along = velocity.z * Math.cos(delta) + velocity.x * Math.sin(delta)
  const slip = velocity.x * Math.cos(delta) - velocity.z * Math.sin(delta)
  return {
    forward: Math.abs(along) < 1e-5 ? 0 : along,
    slip: Math.abs(slip) < 1e-5 ? 0 : slip,
    dx: (travel.z * s + travel.x * c) / h,
    dz: (travel.z * c - travel.x * s) / h,
    yaw: g.angle + delta,
  }
}

// At a blocked step, place two bodies at first contact, not at their
// overlapping predicted positions. Resolve only their velocities. The
// street grid validates any displacement on the following substeps.
export function vehicleContact(a, b, c, ma, mb, vx, vz, spinA, v, rebound) {
  const R = physicsEngine()
  if (!R) return
  const { nx, nz } = c
  const world = (contactWorld ??= new R.World(xyz(0, 0)))
  const vehicles = []
  try {
    world.timestep = 1 / 240
    world.numSolverIterations = 8
    const make = (box, kg, x, z, dx, dz, turn) => {
      const { body, shape } = carBody(R, world, kg, box.w, box.l)
      vehicles.push(body)
      body.setTranslation(xyz(x, z), true)
      body.setRotation(rotation(box.angle), true)
      body.setLinvel(xyz(dx, dz), true)
      body.setAngvel(spin(turn || 0), true)
      shape.setFriction(0.11)
      shape.setRestitution(rebound)
      return body
    }
    const radius = (box) =>
      box.w * Math.abs(nx * Math.cos(box.angle) - nz * Math.sin(box.angle)) +
      box.l * Math.abs(nx * Math.sin(box.angle) + nz * Math.cos(box.angle))
    const retreat = radius(a) + radius(b) - ((a.x - b.x) * nx + (a.z - b.z) * nz)
    const player = make(a, ma, nx * retreat, nz * retreat, vx, vz, spinA)
    const other = make(b, mb, b.x - a.x, b.z - a.z, v.vx, v.vz, v.spin)
    world.step()
    const velocity = player.linvel()
    const jx = (velocity.x - vx) * ma,
      jz = (velocity.z - vz) * ma
    const impulse = jx * nx + jz * nz
    if (!(impulse > 1)) return
    // Finite solver iterations can favour one corner in an exactly
    // symmetric bumper-to-bumper hit. Remove only this unphysical yaw.
    if (
      Math.abs(c.lever) + Math.abs(c.other) < 1e-5 &&
      Math.abs(spinA) + Math.abs(v.spin || 0) < 1e-5 &&
      Math.abs((vx - v.vx) * nz - (vz - v.vz) * nx) < 1e-5
    )
      return { jx: impulse * nx, jz: impulse * nz, impulse, spinA: 0, spinB: 0 }
    return { jx, jz, impulse, spinA: player.angvel().y, spinB: other.angvel().y }
  } finally {
    // Evict both colliders in reverse creation order so the next pair
    // always solves the player first, without inheriting cached impulses.
    while (vehicles.length) world.removeRigidBody(vehicles.pop())
  }
}

// The town supplies an admissible surface tangent even at curved shoulders.
// Use the same sprung body to arrest the inward velocity at the leading
// bumper. Retain tangent speed and a short steering kick away from the wall.
export function glance(m, g, tangent, speed, offset, h) {
  if (!rig || !offset) return false
  const { body, kg } = rig
  const side = Math.sign(offset)
  const local = tangent - g.angle
  const nx = Math.cos(local) * side,
    nz = -Math.sin(local) * side
  const amount = speed * Math.abs(Math.sin(offset))
  const along = speed * Math.cos(offset)
  const drag = Math.min(along * 0.15, amount * 0.09)
  const ix = amount * nx - drag * Math.sin(local)
  const iz = amount * nz - drag * Math.cos(local)
  body.setTranslation(xyz(0, 0), true)
  body.setRotation(rotation(0), true)
  body.setLinvel(xyz(Math.sin(local - offset) * speed, Math.cos(local - offset) * speed), true)
  body.setAngvel(spin(0), true)
  body.applyImpulseAtPoint(xyz(ix * kg, iz * kg), xyz(-nx, Math.sign(g.speed) * 1.84), true)
  const v = body.linvel()
  g.speed = v.z
  m.slip = v.x
  m.roadYaw = 0
  m.spin = clamp(m.spin + body.angvel().y * Math.min(0.21, h * 8), 0.62)
  m.rollRate = clamp(m.rollRate + ix * 0.12, 1.35)
  return true
}
