import { wheelContact } from './wheelContact.js'
import { integrateAxles } from './chassis.js'
import { footStep, absorbContact } from './footPhysics.js'
import { plant } from './sole.js'
import { stepDistance } from './stance.js'
import { spec } from './vehicles.js'
import { roadDistance } from './outskirts.js'
// Transient pose, wheel slip and suspension. Loading a save restores the vehicle's
// forward speed from the game state but never a half-latched button or a body lean.
const states = new WeakMap()
export function resetMotion(actor) {
  states.delete(actor)
}
export function getMotion(actor) {
  if (!states.has(actor))
    states.set(actor, {
      vx: 0,
      vz: 0,
      run: 0,
      pace: 0,
      advance: 0,
      lateral: 0,
      driveLean: 0,
      sideLean: 0,
      strafe: 0,
      phase: 0,
      height: 0,
      vertical: 0,
      landing: 0,
      hold: false,
      steer: 0,
      rack: 0,
      throttle: 0,
      handbrake: false,
      shifting: 0,
      direction: 0,
      shift: 0,
      yawRate: 0,
      spin: 0,
      slip: 0,
      roll: 0,
      pitch: 0,
      rollRate: 0,
      pitchRate: 0,
      impact: 0,
      rpm: 850,
      gear: 1,
      braking: false,
      footsteps: 0,
      touchdown: 0,
      takeoff: 0,
    })
  return states.get(actor)
}
const approach = (a, b, k) => a + Math.max(-k, Math.min(k, b - a))
const follow = (a, b, speed, h) => a + (b - a) * (1 - Math.exp(-speed * h))
const clamp = (n, max) => Math.max(-max, Math.min(n, max))

// Street dimensions are metres. Input length controls walking speed on touch.
// Once airborne, preserve momentum and give a little control to correct a landing.
export function stride(g, x, z, h, input, ice) {
  const m = getMotion(g)
  const active = Math.min(1, Math.hypot(x, z))
  const sprint = !!input.run && active > 0.1 && !g.arms?.drawn
  const speed =
    g.hp < 40
      ? 4
      : g.hp < 70
        ? 6
        : ice
          ? 11.6
          : 7.6 * (g.gear?.wear.coat === 'wind' ? 1.22 : 1) * (g.gear?.rush > g.time ? 1.32 : 1)
  const target =
    (speed *
      (ice
        ? 1
        : sprint
          ? 0.815
          : g.arms?.sheltered || (m.focus && g.arms?.drawn)
            ? 0.125
            : g.arms?.drawn
              ? 0.202
              : 0.25)) /
    Math.max(1, Math.hypot(x, z))
  const reversing = x * m.vx + z * m.vz < -0.5
  // Carry momentum through a landing. Dig the leading foot in to pivot on
  // pavement, but coast farther on the river's ice.
  const grip = 1 - 0.34 * m.landing
  const accel = m.height ? 6 : ice ? (active ? 14 : 9) :
    (reversing ? 24 : active ? (sprint ? 17 : 14) : 23) * grip
  const ax = x * target - m.vx,
    az = z * target - m.vz
  const fraction = Math.min(1, (accel * h) / Math.max(0.0001, Math.hypot(ax, az)))
  m.brace = Math.max(0, (m.brace || 0) - h * 2.8)
  m.landing = Math.max(0, m.landing - h * 5)
  const jump = input.jump && !m.hold && !m.height && !m.vertical && m.landing < 0.6
  if (jump) m.takeoff++
  m.hold = !!input.jump
  if (!footStep(m, ax * fraction, az * fraction, jump, h)) {
    m.vx += ax * fraction
    m.vz += az * fraction
    m.travelX = m.vx
    m.travelZ = m.vz
    if (jump) m.vertical = 5.94
    if (m.vertical || m.height) {
      m.height += h * (m.vertical - 9.7 * h)
      m.vertical -= 19.4 * h
      if (m.height <= 0) {
        m.landing = 1
        m.height = m.vertical = 0
        m.touchdown++
      }
    }
  }
  const blend = Math.min(1, Math.max(0, (Math.hypot(m.vx, m.vz) - 1.95) / 3.48))
  m.run = follow(m.run, ice ? 0 : blend, 19, h)
  return { dx: m.travelX, dz: m.travelZ }
}

export function stepPose(g, travel, h, manual) {
  const m = getMotion(g)
  if (manual) {
    absorbContact(g, m, h, travel)
    if (m.landing === 1) m.footfall = { time: g.time, x: g.x, z: g.z }
  } else {
    m.brace = 0
    m.vx = m.vz = m.height = m.vertical = m.landing = 0
    m.hold = false
    m.run = follow(m.run, travel / h > 5 ? 1 : 0, 13, h)
  }
  m.pace = follow(m.pace, Math.min(1, travel / h / (g.arms?.drawn ? 1.48 : 1.84)), 17, h)
  if ((travel || (m.heading != null && m.pace > 0.001)) && !g.brawl && !g.arms?.drawn) {
    const facing = g.angle ?? Math.atan2(m.vx, m.vz)
    const delta = facing - (m.heading ?? facing)
    const turn = Math.atan2(Math.sin(delta), Math.cos(delta))
    m.heading = facing - turn * Math.exp(-16 * h)
    m.bank = follow(m.bank || 0, clamp(turn * 0.16, 0.115), 13, h)
  } else {
    m.heading = undefined
    m.bank = follow(m.bank || 0, 0, 15, h)
  }
  if (m.pace < 0.0001) m.pace = 0
  const aiming = g.arms?.drawn || g.brawl
  if (!aiming || !manual) m.strafe = 0
  else if (travel) {
    const facing = g.arms?.drawn ? (g.arms.angle ?? g.angle) : g.angle
    const angle = Math.atan2(m.vx, m.vz) - (facing ?? 0)
    m.strafe = Math.atan2(Math.sin(angle), Math.cos(angle))
  }
  // Wind up over the supporting leg on push-off, then absorb braking.
  // Use the measured travel so leaning into an obstacle always settles.
  const speed = manual && h ? travel / h : 0
  const advance = speed * Math.cos(m.strafe),
    lateral = speed * Math.sin(m.strafe)
  const impulse = m.height || !manual ? 0 : 0.003 / Math.max(0.001, h)
  m.driveLean = follow(m.driveLean, clamp((advance - m.advance) * impulse, 0.122), 11, h)
  m.sideLean = follow(m.sideLean, clamp((lateral - m.lateral) * impulse, 0.095), 12, h)
  m.advance = advance
  m.lateral = lateral
  if (m.height) {
    m.sole = null
    return
  }
  const old = m.phase
  const step = stepDistance(aiming ? 0 : m.run, m.strafe)
  // A partly tilted stick shortens both stride and distance between contacts.
  // Keep the first fraction of a step long enough to settle into a slow walk.
  m.phase += (travel * Math.PI) / (g.z >= 128 ? 2.35 : step * Math.max(0.17, m.pace))
  plant(g, m, old, travel)
  if (Math.floor(m.phase / Math.PI + 0.5) !== Math.floor(old / Math.PI + 0.5)) m.footsteps++
}
export function bump(g) {
  const m = getMotion(g)
  m.impact = Math.max(m.impact, Math.min(1, Math.hypot(g.speed, m.slip) / 14))
  if (Math.abs(g.speed) > 1) m.pitch = Math.sign(g.speed) * m.impact * 0.057
  m.roadYaw = m.slideRecovery = m.slip = m.spin = m.yawRate = m.rollRate = m.pitchRate = m.throttle = 0
  g.speed = 0
}

// Speeds in m/s, speeds squared / corner radius in m/s², time in seconds.
// Tuned against the 40 m old-town intersections in handling.test.js.
const normalGrip = 20.5
const cornerRadius = 6.2
const shiftDwell = 0.14
const ratios = [0, 527, 316, 216, 158, 122]

// Axis input is symmetric for keyboards and touch. Re-map the remaining span
// after the deadband so the entire useful travel can still be reached.
function axis(raw, dead) {
  const value = clamp(raw || 0, 1)
  return (Math.sign(value) * Math.max(0, Math.abs(value) - dead)) / (1 - dead)
}

// Direction changes have two phases. Braking to rest is immediate. Holding the
// opposite pedal engages the new direction only after a brief standstill.
// Releasing the pedal and tapping again intentionally bypasses this dwell.
function longitudinal(g, m, input, turn, h, max, traction, car) {
  const gas = axis(input.gas, 0.085)
  const speed = g.speed || 0
  const amount = Math.abs(speed)
  const reverse = gas * speed < 0
  const pedal = Math.sign(gas)
  m.handbrake = !!input.brake
  const brake = m.handbrake || !!input.footBrake
  if (!gas || m.direction !== pedal || brake) m.shifting = 0
  m.direction = pedal
  if (!reverse) m.shifting = Math.max(0, m.shifting - h)
  m.braking = brake || reverse || m.shifting > 0
  m.throttle = m.braking ? 0 : approach(m.throttle, Math.abs(gas), h * (gas ? 8.5 : 14))
  if (m.braking) {
    const bite = brake ? 1 : 0.38 + 0.38 * Math.abs(gas)
    const next = approach(speed, 0, h * car.brakes * traction * bite)
    if (reverse && !brake && next === 0) m.shifting = gas < 0 ? 0.21 : 0.1
    return next
  }
  // Feathering the pedal must not apply full engine torque in reverse:
  // coast down to a lower requested speed, particularly on a diagonal stick.
  // The blocks are only 40 m apart. Sustained full lock scrubs speed
  // toward a 6.2 m corner under the current tyre budget. A lane correction
  // never reaches that lock, and releasing steering releases the limit.
  const lock = Math.min(Math.abs(m.rack), Math.abs(turn))
  const corner = Math.sqrt(normalGrip * traction * car.grip * cornerRadius) / Math.max(0.1, lock)
  const target = gas < 0 ? gas * Math.min(7.6, max * 0.42) : Math.min(gas * max, corner)
  if (Math.abs(target) < amount) {
    const scrub = Math.min(10.5, Math.max(0, amount - corner) * 5)
    const drag = 2.5 + 0.011 * amount ** 2
    m.throttle = Math.min(m.throttle, 0.23)
    return approach(speed, target, (drag + scrub) * h)
  }
  const motor = car.thrust * (g.gear?.wear.motor === 'race' ? 1.15 : 1)
  const thrust = motor * m.throttle * (1 - (0.25 * amount) / max) * (gas < 0 ? 0.67 : m.shift > 0 ? 0.78 : 1)
  return approach(speed, target, thrust * h)
}

// At speed the tyres constrain yaw before the steering rack does. Compute the
// usable lock *before* applying driver input, otherwise even 1/3 stick can
// saturate the turn and the remaining 2/3 have no effect.
function steering(m, turn, car, traction, forward, h) {
  const speed = Math.abs(forward)
  const demand = -turn * (0.6 + 0.4 * Math.abs(turn))
  const release = m.rack * demand < 0 || Math.abs(demand) < Math.abs(m.rack)
  const rise = 0.155 + Math.min(1, speed / 17) * 0.076
  // Fast self-centring, including the centre crossing of a countersteer.
  const centreTime = 0.087
  if (m.rack * demand < 0 && h > Math.abs(m.rack) * centreTime) {
    const remaining = h - Math.abs(m.rack) * centreTime
    m.rack = approach(0, demand, remaining / rise)
  } else {
    m.rack = approach(m.rack, demand, h / (release ? centreTime : rise))
  }
  const slide = m.handbrake && speed > 4
  const yawLimit = Math.min(2.28, (normalGrip * traction * car.grip) / Math.max(1, speed))
  const frontLimit = Math.atan((yawLimit * car.wheelbase) / Math.max(speed, 0.1))
  const maxLock = Math.min(0.755 - Math.min(0.15, speed * 0.014), frontLimit)
  m.steer = m.rack * maxLock
  const yaw = (forward * Math.tan(m.steer)) / car.wheelbase
  const damping = release || turn === 0 ? Math.max(23, car.response) : car.response
  m.yawRate = forward === 0 ? 0 : follow(m.yawRate, slide ? yaw * 1.83 : yaw, damping, h)
  // Angular impulses from an offset impact belong to the chassis,
  // independent of wheel lock and the steering's self-centring spring.
  const spin = m.spin
  m.spin = approach(spin, 0, h * (4 + 4 * traction))
  return (m.yawRate + (spin + m.spin) * 0.5) * h
}

// Bicycle steering with finite steering rack, separate forward/lateral speeds
// and a grip budget. Integrate in body axes so turning never creates energy.
export function tyreGrip(g, sky) {
  const wear = g.gear?.wear
  const wet = sky.includes('雨') || sky === '雪'
  return wear?.tires === 'wheels'
    ? wet
      ? 1.01
      : 0.98
    : wear?.tires === 'slick'
      ? wet
        ? 0.67
        : 1.22
      : wet
        ? sky === '雪'
          ? 0.84
          : 0.78
        : 1
}
export function drive(g, input, h, max, sky = '晴') {
  const m = getMotion(g)
  const wet = sky.includes('雨') || sky === '雪'
  const tyre = tyreGrip(g, sky)
  // Vehicles meet the broken shoulder first with their outside tyres.
  // Road ink ends at 6.7 m in the outer districts. Blend loss of grip
  // across the last two metres so clipping the line never snaps the wheel.
  const outer = Math.abs(g.x) > 80 || g.z < -80
  const verge = outer ? Math.min(1, Math.max(0, (roadDistance(g.x, g.z) - 5.65) / 1.85)) : 0
  const loose = outer ? verge * Math.min(1, (Math.max(Math.abs(g.x), -g.z) - 80) / 5) : 0
  const car = spec(g)
  const traction = tyre * (1 - loose * (wet ? 0.34 : 0.23)) * wheelContact(g, m, car, h, sky)
  m.surfaceGrip = Math.min(1, traction)
  m.verge = loose
  const before = g.speed || 0
  const turn = axis(input.turn, 0.07)
  let forward = longitudinal(g, m, input, turn, h, max, traction, car)
  const resistance = loose + 0.86 * m.grit * Math.min(1, Math.abs(before) * 0.28)
  if (resistance > 0) forward = approach(forward, 0, h * resistance * (1.2 + 0.009 * forward ** 2))
  // A tyre braking hard has less lateral grip available. A locked rear
  // axle still allows the front to pull into the turn and start a slide.
  const brakeLoad =
    m.braking && !m.handbrake
      ? Math.min(1, Math.abs(before - forward) / (h * car.brakes * traction + 1e-6))
      : 0
  const reserve = Math.sqrt(1 - 0.46 * brakeLoad ** 2)
  const da = steering(m, turn, car, traction * reserve, forward, h)
  // Inertia preserves the previous world heading. The contact patches pull it back.
  const grip = car.grip * traction * reserve * (m.handbrake ? 4.4 : 19.5)
  m.slideRecovery = m.handbrake && Math.abs(m.slip) > 1 ? 1 : Math.max(0, (m.slideRecovery || 0) - h * 4)
  const integrated = integrateAxles(g, m, car, h, before, forward, da, grip, traction)
  if (integrated) {
    forward = integrated.forward
    m.slip = integrated.slip
  } else {
    const lateral = m.slip * Math.cos(da) - forward * Math.sin(da)
    forward = forward * Math.cos(da) + m.slip * Math.sin(da)
    m.slip = approach(lateral, 0, grip * h)
  }
  g.speed = forward
  const yaw = integrated?.yaw ?? g.angle + da
  // Damped sprung mass. A tall body settles more slowly on the outside
  // suspension and dips more heavily during braking than a low coupe.
  const spring = 168 / car.roll
  const damping = 1.27 * Math.sqrt(spring)
  const lean = clamp((m.roadYaw ?? m.yawRate) * forward * 0.0033 * car.roll, 0.086)
  const dive = clamp(((before - forward) / Math.max(h, 0.001)) * 0.0021 * car.roll, 0.067)
  m.rollRate += h * ((lean + m.camber - m.roll) * spring - m.rollRate * damping)
  m.pitchRate += h * ((dive + m.grade - m.pitch) * spring - m.pitchRate * damping)
  m.roll = clamp(m.roll + h * m.rollRate, 0.097)
  m.pitch = clamp(m.pitch + h * m.pitchRate, 0.078)
  m.impact = Math.max(0, m.impact - 3.4 * h)
  const amount = Math.abs(forward)
  const targetRpm = amount * ratios[m.gear] + 820
  m.shift = Math.max(0, m.shift - h)
  if (forward <= 0) m.gear = 1
  else if (!m.shift && ((targetRpm > 4750 && m.gear < 5) || (targetRpm < 2420 && m.gear > 1))) {
    m.gear += targetRpm > 4750 ? 1 : -1
    m.shift = shiftDwell
  }
  m.rpm = follow(m.rpm, Math.min(6200, 850 + 430 * m.throttle + amount * ratios[m.gear]), 10, h)
  return {
    dx: integrated?.dx ?? Math.sin(yaw) * forward + Math.cos(yaw) * m.slip,
    dz: integrated?.dz ?? Math.cos(yaw) * forward - Math.sin(yaw) * m.slip,
    yaw,
  }
}

// Travel distance keeps planted feet in phase across slow and fast frames.
// Never count a teleport or a long absence from the visible street as a step.
export function pedestrianStride(n, time, scale = 1) {
  const m = getMotion(n)
  const dt = time - (m.at ?? time - 0.04)
  if (dt <= 0) return m
  const distance = Math.max(0, n.step - (m.lastStep ?? n.step))
  m.at = time
  m.lastStep = n.step
  const speed = distance / dt
  const run = Math.max(0, Math.min(1, (speed - 1.94) / 2.25))
  const k = 1 - Math.exp(-dt * 14)
  m.run += (run - m.run) * k
  m.pace += (Math.min(1, speed / 0.83) - m.pace) * k
  if (dt < 0.58 && speed < 10) m.phase += (distance * Math.PI) / (stepDistance(m.run, 0) * scale)
  return m
}
