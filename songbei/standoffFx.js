// Batch-friendly world-space effects. No per-shot geometry, timers, or material allocation.
function ribbon(put, from, to, width, color) {
  const x = to.x - from.x,
    z = to.z - from.z,
    y = to.y - from.y
  const length = Math.hypot(x, z, y)
  if (length < 0.01) return
  put(
    'glow',
    from.x + x / 2,
    from.y + y / 2,
    from.z + z / 2,
    width,
    width,
    length,
    color,
    Math.atan2(x, z),
    0,
    -Math.asin(y / length),
  )
}
function pulse(put, x, z, r, color) {
  put('wheel', x, 0.069, z, r, r, 0.36, color, 0, 0, -Math.PI / 2)
}
export function drawFire(g, put, sign, t) {
  if (!g.arms || g.inside) return
  if (g.patrol) {
    for (const [i, p] of [g.patrol, ...(g.patrol.backup || [])].entries()) {
      if (g.time < p.arrival) continue
      const locked = g.arms.drawn && i === g.arms.target
      const yaw = Math.atan2(g.x - p.x, g.z - p.z)
      if (locked) {
        pulse(put, p.x, p.z, (p.cruiser ? 5 : 2.1) + 0.09 * Math.sin(t * 8), 0xffcb61)
        const length = (p.health ?? 100) / 100
        put('box', p.x, 2.11, p.z, 1.52, 0.115, 0.045, 0x26283a, yaw)
        put(
          'glow',
          p.x + (length - 1) * 0.72 * Math.cos(yaw),
          2.11,
          p.z - (length - 1) * 0.72 * Math.sin(yaw),
          Math.max(0.01, 1.44 * length),
          0.075,
          0.052,
          0xf84b26,
          yaw,
        )
        for (const side of [-1, 1])
          put(
            'glow',
            p.x + side * 0.85 * Math.cos(yaw),
            1.25,
            p.z - side * 0.85 * Math.sin(yaw),
            0.074,
            0.47,
            0.05,
            0xffc457,
            yaw,
          )
      }
      if (p.aim) {
        const step = Math.max(0, (p.aim.fire - g.time) / (p.aim.fire - p.aim.start))
        pulse(put, p.aim.x, p.aim.z, 2.05, 0xff4d2a)
        pulse(put, p.aim.x, p.aim.z, 0.24 + step * 1.84, 0xfea739)
        put('pool', p.aim.x, 0.059, p.aim.z, 3.5, 3.5, 1, 0xff5708, 0, 0, -Math.PI / 2)
        if (step < 0.28) put('halo', p.x, 1.4, p.z, 1.7, 1.7, 1, 0xff733a, yaw)
      } else if (p.arms?.down) {
        sign(put, '+', p.x, 1.48 + 0.055 * Math.sin(t * 4), p.z, 0.41, 0.41, '#a53827', '#ffeed4', yaw)
      }
    }
  }
  for (const r of g.traces || []) {
    const age = g.time - r.time
    if (age < 0 || age > 0.53) continue
    const a = r.src,
      hue = r.enemy ? 0xff7739 : 0xffecaf
    const yaw = Math.atan2(r.x - a.x, r.z - a.z)
    if (age < 0.31) {
      const life = 1 - age / 0.31,
        size = life * (r.long ? 0.95 : 0.62)
      ribbon(put, a, r, 0.033 * life, hue)
      put('glow', a.x, a.y, a.z, size * 0.39, size * 0.44, size, 0xffe1a1, yaw)
      put('halo', a.x, a.y, a.z, size * 4, size * 4, 1, 0xff9336, yaw)
      put('pool', a.x, 0.064, a.z, size * 9, size * 9, 1, 0xff9029, 0, 0, -Math.PI / 2)
      for (let k = 0; k < 5; k++) put('glow', a.x, a.y, a.z, 0.048, size, 0.048, hue, yaw, k * 0.64)
    }
    const size = 0.1 + age * 0.83
    for (const direction of [yaw, yaw + Math.PI / 2]) {
      put(
        'mist',
        a.x + 0.36 * age,
        a.y + 0.69 * age,
        a.z - 0.26 * age,
        size * 2,
        size,
        1,
        0xd1cbbc,
        direction,
      )
    }
    const drift = age * 1.87
    put(
      'pole',
      a.x + drift * Math.cos(yaw),
      a.y + age * 1.3 - age * age * 6.6,
      a.z - drift * Math.sin(yaw),
      0.045,
      0.119,
      0.045,
      0xffbd52,
      yaw,
      age * 20,
    )
    if (r.hit && (r.kind === 'wall' || r.kind === 'ground' || r.kind === 'car')) {
      const swell = 0.18 + age * 1.6
      const dust = r.kind === 'car' ? 0x8891a3 : 0xbfac90
      for (const orientation of [yaw, yaw + Math.PI / 2]) {
        put(
          'mist',
          r.x - Math.sin(yaw) * age * 0.93,
          r.y + age * 0.88,
          r.z - Math.cos(yaw) * age * 0.93,
          swell,
          swell,
          1,
          dust,
          orientation,
        )
      }
    }
    if (r.hit && r.kind !== 'bystander' && age < 0.35) {
      for (let k = 0; k < 9; k++) {
        const speed = 2 + (k % 3)
        put(
          'glow',
          r.x + Math.cos(k * 2.389) * age * speed,
          r.y + age * (1 + (k % 4) - 8 * age),
          r.z + Math.sin(k * 2.389) * age * speed,
          0.027,
          0.17 * (1 - age / 0.35),
          0.027,
          k % 2 ? hue : 0xff8f22,
          k + age * 7,
          k + age * 8,
        )
      }
    }
  }
}
