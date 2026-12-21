// Fictional four-stroke powertrains. Each waveform is one 720° cycle;
// RPM/120 Hz drives the shared crank and every cylinder contributes one pulse.
// Different runner lengths and pulse strengths give imperfect cylinder balance.
const voices = {
  sedan: { pulses: [1, 0.83, 0.93, 0.78], damping: 0.32, throat: 380 },
  wagon: { pulses: [1, 0.66, 0.81, 0.69], damping: 0.44, throat: 290 },
  van: { pulses: [1, 0.79, 0.87], damping: 0.26, throat: 540 },
  coupe: { pulses: [1, 0.7, 0.94, 0.75, 0.97, 0.71], damping: 0.24, throat: 650 },
  pickup: { pulses: [1, 0.47, 0.9, 0.64], damping: 0.21, throat: 255 },
}

export function voiceFor(g) {
  return voices[g?.car?.style] || (g?.block?.car === 1 ? voices.wagon : voices.sedan)
}

// Fourier coefficients of the pulse train. The induction layer emphasises
// harmonics higher up the audible range so it also translates on a phone.
export function harmonics(voice, intake) {
  const { pulses, damping } = voice
  const count = pulses.length
  const real = new Float32Array(12 * count + 1)
  const imag = new Float32Array(real.length)
  for (let n = 1; n < real.length; n++) {
    const order = n / count
    const envelope = intake ? order * Math.exp(-0.46 * order) : Math.exp(-damping * order)
    const weight = (envelope * Math.min(1, order * 1.8)) / count
    for (let j = 0; j < count; j++) {
      const phase = 2 * Math.PI * order * (j + 0.16 * (1 - pulses[j])) + (intake ? 0.84 * order : 0)
      real[n] += weight * pulses[j] * Math.cos(phase)
      imag[n] -= weight * pulses[j] * Math.sin(phase)
    }
  }
  return { real, imag }
}

const unit = (n) => Math.max(0, Math.min(1, n))

// The route follower advances the odometer, but resets manual wheel state
// before every step. Estimate cruise RPM without modifying the simulation.
export function guidedSpeed(g, motion, previous) {
  if (!previous?.driving || previous.motion === motion || !(g.time > previous.time)) return 0
  const v = (g.walk - previous.walk) / (g.time - previous.time)
  return v > 0.5 && v < 40 ? v : 0
}

export function engineMix(g, m, speed, gas, sky, t) {
  const v = Math.abs(speed)
  const rpm = m?.rpm || 850
  const rev = unit((rpm - 850) / 5350)
  const speedRatio = unit(v / 26)
  const lift = m?.braking || m?.shifting ? 0 : 1 - 0.85 * unit((m?.shift || 0) / 0.095)
  const throttle = unit(m?.throttle ?? Number(gas)) * lift
  const tuned = g?.gear?.wear?.motor === 'race'
  const wear = unit(1 - (g?.condition ?? 100) / 65)
  const wet = sky.endsWith('雨')
  const snow = sky === '雪'
  const slip = unit(Math.abs(m?.slip || 0) / 4.6)
  const scrub = unit(slip + (m?.handbrake ? 0.67 : m?.braking ? 0.18 : 0)) * unit(v / 4)
  const idle = 1 - unit(rev * 5)
  const wobble = Math.sin(12.8 * t) * 0.55 + Math.sin(20.4 * t) * 0.27 + Math.sin(7.1 * t) * 0.18
  const rough = (0.012 * idle + 0.027 * wear) * wobble
  return {
    crank: (rpm / 120) * (1 + rough),
    body: (0.038 + 0.021 * rev + 0.046 * throttle) * (1 + 4 * rough),
    intake: (0.005 + 0.014 * rev + 0.062 * throttle) * (tuned ? 1.37 : 1),
    cutoff: voiceFor(g).throat + 435 * rev + 690 * throttle + (tuned ? 260 : 0),
    rasp: (0.009 + wear * 0.049 + throttle * 0.024) * (0.75 + 0.25 * rev),
    road: (0.056 + (wet ? 0.024 : 0)) * Math.sqrt(speedRatio),
    tread: (snow ? 245 : wet ? 860 : 380) + v * (wet ? 48 : 23),
    wind: 0.075 * speedRatio ** 2,
    grind: scrub * (wet || snow ? 0.086 : 0.139),
    friction: (snow ? 470 : wet ? 645 : 870) + v * 21 - 135 * scrub + 37 * wobble,
    reverse: speed < 0 ? 0.004 * unit(v / 2) : 0,
  }
}

// One voice tracks the loudest pass-by. No allocation per NPC, and stopped
// traffic doesn't sound like moving traffic. Camera right is (cos yaw, -sin yaw).
export function passBy(g, yaw, speed) {
  let gain = 0,
    pan = 0,
    hz = 70
  const vx = g.drive ? Math.sin(g.angle) * speed : 0
  const vz = g.drive ? Math.cos(g.angle) * speed : 0
  for (const car of g.traffic || []) {
    if (!car.speed || car.braking || car.crashed > g.time) continue
    const x = car.x - g.x,
      z = car.z - g.z
    const r2 = x * x + z * z
    if (r2 >= 24 * 24) continue
    const r = Math.sqrt(r2 + 1)
    const level = (1 - r / 25) ** 2 * (g.drive ? 0.025 : 0.051)
    if (level <= gain) continue
    const closing = (vx * x + vz * z - car.speed * car.dir * (car.horizontal ? x : z)) / r
    gain = level
    pan = ((x * Math.cos(yaw) - z * Math.sin(yaw)) / r) * 0.9
    hz = ((48 + car.speed * 6) * 343) / (343 - closing)
  }
  return { gain, pan, hz }
}
