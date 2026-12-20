import * as T from 'three'
import { likeness } from './balance.js'
import { phrase, currentRecord } from './audio.js'
import { noteFace } from './illumination.js'

// One shared pool per stage. The phrase cursor comes from Web Audio, so the
// ornaments follow the rubato and rests even if a frame was skipped.
const maps = []
function symbol(i) {
  if (!maps[i]) {
    const face = document.createElement('canvas')
    face.width = face.height = 128
    noteFace(face, i)
    const map = new T.CanvasTexture(face)
    map.colorSpace = T.SRGBColorSpace
    maps[i] = map
  }
  return maps[i]
}
export function casting(parent, portrait) {
  const trio = []
  const roles = ['joao', 'vital', 'marina'],
    cast = roles.map(() => new Map())
  function book(band = []) {
    roles.forEach((role, i) => {
      const key = likeness(i, band[i]?.name)
      if (!cast[i].has(key)) cast[i].set(key, portrait(parent, role, key))
      if (trio[i]) trio[i].root.visible = false
      trio[i] = cast[i].get(key)
      trio[i].root.visible = true
    })
  }
  return { book, trio }
}
export function ensemble(parent, portrait) {
  const { book: cast, trio } = casting(parent, portrait)
  function book(band = []) {
    const resident = currentRecord()?.resident
    cast(!band[1] && resident ? [band[0], { name: resident }, band[2]] : band)
  }
  book()
  const notes = Array.from({ length: 12 }, (_, i) => {
    const ink = new T.SpriteMaterial({
      map: symbol([1, 2, 1, 3, 2, 0][i % 6]),
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    })
    const s = new T.Sprite(ink)
    s.visible = false
    parent.add(s)
    return s
  })
  return { book, trio, perform }
  function perform(t, active, reduced) {
    const { count, accent, melody, voice, tone = 0, pick, bass } = phrase(t)
    const phase = active && !reduced ? count : 0
    const angle = phase * Math.PI
    const wave = Math.sin(angle * 0.25)
    for (const [i, m] of trio.entries()) {
      const singer = i === 1
      const attack = i === 0 ? pick : bass
      const pluck =
        attack == null ? Math.cos(angle * (i === 0 ? 1 : 0.5) + i * 0.5) : attack * 1.6 - 0.58
      const vowel = voice ?? (melody ? 1 : 0.1) * (0.65 + 0.35 * wave)
      const strength = active && !reduced ? 1 : 0
      const lean = Math.sin(angle * 0.125 + i * 1.55)
      m.body.rotation.z = strength * (0.074 * lean + 0.018 * pluck)
      m.body.rotation.x = strength * (singer ? -0.055 * wave : 0.085 + 0.055 * lean)
      m.body.rotation.y = strength * 0.102 * Math.sin(angle * 0.13 + i)
      m.head.rotation.y = strength * (singer ? 0.23 * lean : 0.12 * wave)
      m.head.rotation.x = singer
        ? -0.08 - strength * (0.1 * wave + 0.18 * vowel * tone)
        : 0.13 + strength * (0.104 * pluck + 0.03 * accent)
      m.head.rotation.z = strength * (singer ? -0.12 * wave : 0.038 * pluck)
      m.arm.rotation.z = strength * (singer ? -0.09 - 0.26 * wave - 0.48 * vowel : 0.24 * pluck)
      m.arm.rotation.x = strength * (singer ? 0.12 * lean : 0.056 * pluck)
      m.mouth.scale.y = singer ? 0.012 + strength * 0.087 * vowel : 0.014
      if (singer) {
        m.mouth.scale.x = 0.076 + strength * vowel * (0.025 - 0.057 * tone)
        if (m.braid) m.braid.rotation.z = 0.125 * wave * strength
        m.gesture.rotation.z = strength * (0.13 + 0.2 * lean + 0.24 * vowel)
      } else {
        m.hand.position.x = 0.44 + 0.072 * lean * strength
        m.hand.position.y = 0.455 + 0.032 * lean * strength
      }
    }
    notes.forEach((s, i) => {
      const u = ((phase + i * 1.37) % 6) / 6
      s.visible = active && !reduced && u > 0.02 && u < 0.99
      if (!s.visible) return
      const who = i % 3,
        artist = trio[who].root,
        pos = artist.position
      const side = who === 1 ? (i % 2 ? 1 : -1) : who - 1
      const swell = Math.sin(Math.PI * u)
      const x = side * ((who === 1 ? 0.5 : 0.77) + 0.45 * u + 0.1 * Math.sin(6 * u + i))
      const y = (who === 1 ? 2.22 : 1.36) + (who === 1 ? 1.44 : 2.02) * u
      s.position.set(pos.x + x * artist.scale.x, pos.y + y * artist.scale.x, pos.z + 0.61)
      s.scale.setScalar((0.19 + 0.23 * swell + 0.06 * accent) * artist.scale.x)
      s.material.opacity = swell * (who === 1 ? (voice ?? (melody ? 0.9 : 0.25)) : 0.6 + 0.38 * accent)
      s.material.rotation = 0.31 * Math.sin(i + u * 6)
    })
  }
}
