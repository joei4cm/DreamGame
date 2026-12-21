// Silent dialogue. Interpolate resting, open, rounded and spread mouth
// shapes on a finite reading timeline. No fabricated speech audio.
const rest = [0, 0, 0, 0]
export function phrase(line) {
  const keys = [{ at: 0, value: rest }]
  let at = 0.14,
    accent = true
  const push = (duration, value = rest) => keys.push({ at: (at += duration), value })
  for (const ch of line.toLowerCase().normalize('NFD')) {
    if (/[，、：；,:;。！？…!?\.]/u.test(ch)) {
      push(0.1)
      push(/[。！？…!?\.]/u.test(ch) ? 0.38 : 0.21)
      accent = true
      continue
    }
    if (/[\s]/u.test(ch)) {
      push(0.06)
      continue
    }
    if (/[mbp]/.test(ch)) {
      push(0.078)
      continue
    }
    const syllable = /[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}]/u.test(ch)
    if (!syllable && !/[aeiouy]/.test(ch)) continue
    const n = ch.codePointAt(0)
    const round = /[ou我不如无说路主出过ことう]/u.test(ch)
    const wide = !round && /[ie你的是里以见心行いえ]/u.test(ch)
    const amp = round ? 0.51 : wide ? 0.38 : 0.57 + (n % 6) * 0.056
    const dt = (syllable ? 0.175 : 0.125) + (n % 7) * 0.011
    push(dt * 0.49, [amp, round ? 0.88 : 0.04, wide ? 0.84 : 0.09, accent ? 1 : 0.21])
    push(dt * 0.51, [0.13, round ? 0.26 : 0.03, wide ? 0.19 : 0.02, accent ? 0.63 : 0.18])
    accent = false
  }
  push(0.16)
  return keys
}
export function expression(keys, elapsed) {
  if (elapsed <= 0 || elapsed >= keys.at(-1).at) return rest
  const i = keys.findIndex((k) => k.at > elapsed),
    a = keys[i - 1],
    b = keys[i]
  const mix = 0.5 - 0.5 * Math.cos((Math.PI * (elapsed - a.at)) / (b.at - a.at))
  return a.value.map((v, j) => v + (b.value[j] - v) * mix)
}
