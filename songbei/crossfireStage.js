import { person } from './models.js'
import { van } from './noir.js'
import { local } from './geometry.js'

function barricades(put, walls) {
  for (const b of walls) {
    const p = local(put, b.x, b.z)
    if (b.type === 'car') continue
    p('shade', 0, 0.034, 0, 1.55, 3.1, 1, 0x171b23, 0, 0, -Math.PI / 2)
    if (b.type === 'drums') {
      for (const z of [-0.79, 0, 0.79]) {
        p('pole', 0, 0.59, z, 0.78, 1.12, 0.78, 0x39617a)
        p('pole', 0, 0.602, z, 0.79, 0.21, 0.79, 0xebc379)
        for (const h of [0.08, 0.406, 0.77, 1.13]) p('pole', 0, h, z, 0.803, 0.037, 0.803, 0x495054)
        p('pole', -0.16, 1.16, z, 0.14, 0.04, 0.14, 0x37373c)
      }
    } else {
      p('round', 0, 0.26, 0, 0.84, 0.46, 2.24, 0x655e54)
      p('round', 0, 0.71, 0, 0.62, 0.88, 2.21, 0x999a96)
      p('box', 0.316, 0.82, 0, 0.021, 0.41, 2.11, 0x27282c)
      for (let z = -0.83; z < 0.97; z += 0.35)
        p('box', 0.333, 0.82, z, 0.02, 0.43, 0.186, 0xfba24f, 0, 0, 0.38)
      for (const z of [-0.9, 0.9]) p('glow', 0.32, 1.068, z, 0.04, 0.068, 0.256, 0xffe0cc)
    }
  }
}
export function chaseStage(put, camera, g, s, t, fx, sign) {
  const { car, phase } = s
  const narrow = camera.aspect < 0.84
  const shake = fx ? Math.max(0, 0.23 - (g.time - s.shot)) : 0
  const { sin, cos, atan2, PI } = Math
  const p = local(put, car.x, car.z, car.angle)
  camera.up.set(0, 1, 0)
  // Message traced in the condensation on the rear windscreen.
  const glass = (type, u, y, v, ...args) => p(type, -u, 1.46 + y, -2.183 - v, ...args)
  sign(glass, '救 我', 0, 0, 0, 0.93, 0.333, '#374755', '#ecf7ee', PI)
  for (const i of [-1, 1]) p('ball', i * 0.48, 1.46, -2.172, 0.023, 0.345, 0.012, 0x1a2027)

  for (const side of [-1, 1]) {
    p('glow', side * 0.68, 0.81, -2.314, 0.236, 0.14, 0.08, 0xff5134)
    p('halo', side * 0.68, 0.84, -2.39, 1.65, 1.45, 1, 0xff3324)
    p('pool', side * 0.68, 0.05, -2.61, 1.83, 2.6, 1, 0xee3617, 0, 0, -PI / 2)
  }
  if (['brief', 'road', 'lost'].includes(phase)) {
    const a = van(s.us - 4),
      b = van(s.us + 6)
    const yaw = s.us < 0 ? PI / 2 : atan2(b.x - a.x, b.z - a.z)
    const slide = fx && !narrow && s.us < 14 ? Math.min(3.3, (14 - s.us) * 0.21) : 0
    const r = narrow ? 7.7 : 5.92
    if (s.manual) {
      // Follow the chassis, never pull steering towards the van. A raised
      // chase boom keeps the next pavement visible on narrow screens.
      const q = s.camYaw
      camera.position.set(g.x - r * sin(q), 3.57 + shake * 0.46, g.z - r * cos(q))
      camera.lookAt(g.x + 5 * sin(q), 0.55 + shake * sin(74 * t), g.z + 5 * cos(q))
    } else {
      camera.position.set(
        g.x - r * sin(yaw) + slide * cos(yaw),
        3.35 - 0.29 * slide + shake * 0.39,
        g.z - r * cos(yaw) - slide * sin(yaw),
      )
      camera.lookAt(g.x * 0.45 + car.x * 0.55, 1.02 + shake * sin(74 * t), g.z * 0.45 + car.z * 0.55)
      if (s.film && fx && phase === 'road' && g.time - s.flash < 0.83) {
        const rear = car.angle + PI
        camera.position.set(car.x + sin(rear) * 5.6, 1.632, car.z + cos(rear) * 5.6)
        camera.lookAt(car.x, 1.31, car.z)
      }
      if (fx) camera.rotateZ((s.offset - s.lane * 1.55) * 0.018 + 0.005 * sin(4 * t))
    }
    if (s.manual && phase === 'road') {
      for (const [x, z] of [
        [76, 0],
        [78, -39],
      ]) {
        if (Math.hypot(x - g.x, z - g.z) > 29) continue
        for (const d of [-1, 1]) put('glow', x + d * 0.46, 0.061, z, 0.25, 0.024, 1.47, 0xf4ce62, -d * 0.7)
      }
    }
    if (s.alert && phase === 'road') {
      p('glow', s.aim * 0.71, 1.51, -2.41, 0.22, 0.18, 0.076, 0xff712e)
      p('halo', s.aim * 0.71, 1.51, -2.49, 2.42, 2.42, 1, 0xff4723)
    }
    for (let i = 0; i < 5; i++) {
      const k = (t * 1.6 + i * 0.2) % 1
      p('mist', 0.62 + k * 0.25, 0.26 + k * 0.43, -2.38 - k * 1.81, 0.56 + k, 0.33 + k, 1, 0xafb4b7)
    }
    return
  }
  const fighting = phase === 'fight' || phase === 'stand' || phase === 'hurt'
  if (fighting) {
    const r = s.runner,
      a = s.actors[r.aim]
    const yaw = s.dash ? r.heading : atan2(a.x - r.x, a.z - r.z)
    const heroArms = {
      drawn: phase === 'fight' && !s.dash,
      long: false,
      kick: s.lock / 0.29,
      reload: s.reload ? 1 - s.reload / 1.1 : 0,
    }
    barricades(put, s.walls)
    person(
      put,
      r.x,
      r.z,
      yaw,
      g.role,
      r.stride,
      t,
      true,
      { run: s.dash ? 1 : 0, crouch: r.duck },
      phase === 'hurt',
      0,
      g.gear?.wear?.coat,
      false,
      { arms: heroArms },
    )
    const az = atan2(r.z + 40, r.x - 22)
    const boom = narrow ? 4.78 : 2.91
    const sway = narrow ? 0.72 : 1.12
    const cx = r.x + boom * cos(az) - sway * sin(az)
    const cz = r.z + boom * sin(az) + sway * cos(az)
    camera.position.set(cx + shake * 0.43, 2.6 - 0.35 * r.duck + 0.43 * shake + 0.031 * sin(t * 1.72), cz)
    camera.lookAt(22, 0.99 + shake * sin(t * 87) * 0.32, -40)
  }
  for (const [i, a] of s.actors.entries()) {
    const armed = fighting && !!a.hp
    const yaw = atan2(s.runner.x - a.x, s.runner.z - a.z)
    const arms = { drawn: armed, kick: a.kick / 0.35, long: !!i }
    person(
      put,
      a.x,
      a.z,
      yaw,
      6,
      0,
      t,
      true,
      { run: 0, gesture: armed ? '' : 'fear' },
      false,
      13 + i * 2,
      null,
      false,
      { arms },
    )
    put('shade', a.x, 0.046, a.z, 1.3, 1.5, 1, 0x171b23, 0, 0, -PI / 2)
  }
  if (!fighting) {
    const npc = { x: 24.9, z: -40 }
    person(
      put,
      npc.x,
      npc.z,
      PI / 2,
      2,
      0,
      t,
      true,
      {
        run: 0,
        gesture: 'evidence',
        acting: { mood: 6, turn: 0.065 * sin(2 * t), nod: 0.065 + 0.09 * sin(1.65 * t - 1) },
      },
      false,
      4,
    )
    camera.position.set(26.43, 1.655, -39.67)
    camera.lookAt(npc.x, 1.37, npc.z)
  }
}
