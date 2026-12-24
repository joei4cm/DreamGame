import { person } from './models.js'
import { van } from './noir.js'
import { local } from './geometry.js'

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
  const behind = phase === 'fight' && s.cover
  const h = behind ? 1.49 : 1.72
  const x = narrow ? Math.max(32.2, g.x) : g.x - 0.74
  camera.position.set(
    x + shake * 0.22,
    h + 0.131 * sin(t * 1.72) + shake * 0.3,
    behind ? g.z + 0.48 : narrow ? -40 : g.z + 1.34,
  )
  camera.lookAt(22, 1.183 + shake * sin(t * 87) * 0.43, -40)
  for (const [i, a] of s.actors.entries()) {
    const armed = fighting && !!a.hp
    const yaw = atan2(g.x - a.x, g.z - a.z)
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
