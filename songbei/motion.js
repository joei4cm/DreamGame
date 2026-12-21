import { spec } from './vehicles.js'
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
      phase: 0,
      height: 0,
      vertical: 0,
      landing: 0,
      hold: false,
      steer: 0,
      yawRate: 0,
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
  const target = (speed * (ice || sprint ? 1 : g.arms?.drawn ? 0.36 : 0.41)) / Math.max(1, Math.hypot(x, z))
  const accel = m.height ? 6 : ice ? 14 : active ? 35 : 47
  const ax = x * target - m.vx,
    az = z * target - m.vz
  const fraction = Math.min(1, (accel * h) / Math.max(0.0001, Math.hypot(ax, az)))
  m.vx += ax * fraction
  m.vz += az * fraction
  m.landing = Math.max(0, m.landing - h * 5)
  if (input.jump && !m.hold && !m.height && m.landing < 0.6) {
    m.vertical = 5.94
    m.takeoff++
  }
  m.hold = !!input.jump
  if (m.vertical || m.height) {
    m.height += h * (m.vertical - 9.7 * h)
    m.vertical -= 19.4 * h
    if (m.height <= 0) {
      m.landing = 1
      m.height = m.vertical = 0
      m.touchdown++
    }
  }
  m.run = follow(m.run, sprint ? 1 : 0, 12, h)
  return { dx: m.vx, dz: m.vz }
}

export function stepPose(g, travel, h, manual) {
  const m = getMotion(g)
  if (!manual) {
    m.vx = m.vz = m.height = m.vertical = m.landing = 0
    m.hold = false
    m.run = follow(m.run, travel / h > 5 ? 1 : 0, 13, h)
  }
  m.pace = follow(m.pace, Math.min(1, (travel / h) * 0.5), 17, h)
  if (m.height) return
  const old = m.phase
  m.phase += (travel * Math.PI) / (g.z >= 128 ? 2.35 : 0.94 + 0.85 * m.run)
  if (Math.floor((m.phase + 1.57) / Math.PI) !== Math.floor((old + 1.57) / Math.PI)) m.footsteps++
}
export function bump(g) {
  const m = getMotion(g)
  m.impact = Math.min(1, Math.hypot(g.speed, m.slip) / 14)
  m.pitch = Math.sign(g.speed) * m.impact * 0.057
  m.slip = m.yawRate = m.steer = m.rollRate = m.pitchRate = 0
  g.speed = 0
}

// Bicycle steering with finite steering rack, separate forward/lateral speeds
// and a grip budget. Integrate in body axes so turning never creates energy.
export function drive(g, input, h, max, sky = '晴') {
  const m = getMotion(g),
    wear = g.gear?.wear
  const gravel = sky.includes('雨') || sky === '雪'
  const traction =
    wear?.tires === 'wheels'
      ? gravel
        ? 1.01
        : 0.98
      : wear?.tires === 'slick'
        ? gravel
          ? 0.67
          : 1.22
        : gravel
          ? sky === '雪'
            ? 0.84
            : 0.78
          : 1
  const gas = clamp(input.gas || 0, 1),
    turn = clamp(input.turn || 0, 1),
    brake = !!input.brake
  const before = g.speed || 0
  const inverse = gas * before < 0
  const amount = Math.abs(before)
  const car = spec(g)
  const throttle = car.thrust * (wear?.motor === 'race' ? 1.15 : 1)
  const drag = 2.5 + 0.011 * amount ** 2
  const force = brake
    ? car.brakes * traction
    : inverse
      ? car.brakes * 0.742 * traction
      : gas
        ? throttle * (1 - (0.25 * amount) / max)
        : drag
  m.braking = brake || inverse
  let forward = approach(before, brake || inverse ? 0 : max * gas * (gas < 0 ? 0.42 : 1), force * h)
  // Slow turns need full lock. Limit steering and lateral acceleration at speed.
  m.steer = approach(m.steer, -turn * (0.73 - 0.021 * Math.min(19, amount)), h * (turn ? 3.96 : 5.4))
  const turnRate = (forward * Math.tan(m.steer)) / car.wheelbase
  const limit = Math.min(2.3, (21.6 * traction * car.grip) / Math.max(1, amount))
  const drift = brake && turn && amount > 4
  const target = clamp(turnRate, limit) * (drift ? 1.56 : 1)
  m.yawRate = forward === 0 ? 0 : follow(m.yawRate, target, car.response, h)
  const da = m.yawRate * h
  // Inertia preserves the previous world heading. The contact patches pull it back.
  const lateral = m.slip * Math.cos(da) - forward * Math.sin(da)
  forward = forward * Math.cos(da) + m.slip * Math.sin(da)
  const grip = car.grip * traction * (brake ? 4.4 : 19.5)
  m.slip = forward === 0 ? 0 : approach(lateral, 0, grip * h)
  g.speed = forward
  const yaw = g.angle + da
  // Damped sprung mass. A tall body settles more slowly on the outside
  // suspension and dips more heavily during braking than a low coupe.
  const spring = 168 / car.roll
  const damping = 1.27 * Math.sqrt(spring)
  const lean = clamp(m.yawRate * forward * 0.0033 * car.roll, 0.086)
  const dive = clamp(((before - forward) / Math.max(h, 0.001)) * 0.0021 * car.roll, 0.067)
  m.rollRate += h * ((lean - m.roll) * spring - m.rollRate * damping)
  m.pitchRate += h * ((dive - m.pitch) * spring - m.pitchRate * damping)
  m.roll = clamp(m.roll + h * m.rollRate, 0.097)
  m.pitch = clamp(m.pitch + h * m.pitchRate, 0.078)
  m.impact = Math.max(0, m.impact - 3.4 * h)
  const ratios = [0, 527, 316, 216, 158, 122]
  const targetRpm = amount * ratios[m.gear] + 820
  if (targetRpm > 4750 && m.gear < 5) m.gear++
  else if (targetRpm < 2420 && m.gear > 1) m.gear--
  m.rpm = follow(m.rpm, Math.min(6200, (gas ? 1280 : 820) + amount * ratios[m.gear]), 10, h)
  return {
    dx: Math.sin(yaw) * forward + Math.cos(yaw) * m.slip,
    dz: Math.cos(yaw) * forward - Math.sin(yaw) * m.slip,
    yaw,
  }
}
