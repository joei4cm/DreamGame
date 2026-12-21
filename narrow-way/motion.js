// Normalised phases shared by the two cameras and the combat clock.
export const duration = { strike: 0.46, heavy: 0.85, skill: 0.92 }
export const contact = { strike: 0.17, heavy: 0.36, skill: 0.39 }
export function smooth(a, b, x) {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return u * u * (3 - 2 * u)
}
export function stroke(kind, age, side) {
  const peak = contact[kind],
    end = duration[kind]
  const wind = smooth(0, peak * 0.6, age)
  const cut = smooth(peak * 0.56, peak * 1.44, age)
  const ease = 1 - smooth(peak * 1.4, end, age)
  const power = wind * ease,
    swing = side * (1 - 2 * cut) * power
  return {
    age,
    kind,
    power,
    swing,
    wind: power * (1 - cut),
    follow: power * cut,
    reach: smooth(peak * 0.54, peak, age) * (1 - smooth(peak, end, age)),
    side,
    heavy: kind === 'heavy',
    skill: kind === 'skill',
  }
}
