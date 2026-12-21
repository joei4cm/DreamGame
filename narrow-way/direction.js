import { smooth } from './motion.js'
// Cut on the eye line. Keep the listener on the same side of the screen
// in both angles. A narrow passage can veto the wide two-shot.
export function coverage() {
  let subject = null,
    age = 0
  return function (cam, hero, subjectNow, dt, s, heading, land, foe, voice) {
    if (subject !== subjectNow) {
      age = 0
      subject = subjectNow
    }
    if (!subject) return false
    age += dt
    const p = subject.position,
      v = hero.position
    const h = heading,
      dx = Math.cos(h),
      dz = Math.sin(h),
      fx = Math.sin(h),
      fz = -Math.cos(h)
    const tall = cam.aspect < 1
    if (foe) {
      const push = smooth(0, 3.2, age)
      const distance = (tall ? 6.2 : 5.61) - 1.27 * push
      const side = 0.94 * (1 - push * 0.83)
      const x = p.x - fx * distance + dx * side,
        z = p.z - fz * distance + dz * side
      if (!land.canWalk(x, -z)) return false
      cam.position.set(x, p.y + 0.88 + 0.56 * push, z)
      cam.lookAt(p.x, p.y + 1.34, p.z)
      cam.fov = tall ? 67 : 50
      hero.visible = !tall && age < 1.4 && Math.hypot(p.x - v.x, p.z - v.z) > 1.8
      return true
    }
    const r = Math.hypot(p.x - v.x, p.z - v.z)
    if (!tall && r > 1.7 && age < 1.16) {
      const x = v.x + dx * 0.91 - fx * 0.44,
        z = v.z + dz * 0.91 - fz * 0.44
      if (land.canWalk(x, -z)) {
        hero.visible = true
        cam.position.set(x, v.y + 1.63 - age * 0.041, z)
        cam.lookAt(p.x - dx * 0.44, p.y + 1.19, p.z - dz * 0.44)
        cam.fov = 49 - age * 3
        return true
      }
    }
    const reverse =
      r > 1.74 &&
      (voice
        ? voice.narrator
          ? age > 1.16 && voice.time < voice.duration
          : voice.time > voice.cue - 0.08 && voice.time < voice.cue + Math.min(0.92, voice.duration * 0.16)
        : age > 4.68 && age < 6.54)
    const point = reverse ? v : p
    const drift = smooth(1.16, 4.68, age)
    const distance = (tall ? 1.32 : 1.235) - 0.22 * drift + (reverse ? 0.13 : 0)
    const side = reverse ? 0.252 : 0.314 - 0.187 * drift
    const sign = reverse ? 1 : -1
    const x = point.x + sign * fx * distance + dx * side,
      z = point.z + sign * fz * distance + dz * side
    if (!land.canWalk(x, -z)) return false
    hero.visible = reverse
    cam.position.set(x, point.y + 1.65 + (reverse ? -0.035 : 0.028 * drift), z)
    const shift = tall ? 0 : sign * (0.092 + 0.027 * drift)
    cam.lookAt(
      point.x + dx * shift,
      point.y + (tall ? 1.435 : 1.543) - (reverse ? 0.044 : 0),
      point.z + dz * shift,
    )
    cam.fov = tall ? 45 : 37
    return false
  }
}
