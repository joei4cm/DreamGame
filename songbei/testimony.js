// One small interview stage shared by all witnesses. Reuse the character meshes,
// clothing and expression channels from the street. No second animation loop.
import * as T from 'three'
import { batch } from './geometry.js'
import { person, statureOf, operators } from './models.js'

// Qiao, Meng and Lu. Colour temperature and eye line change with the location.
const cast = [
  [...operators[9], 0.24, 0xffce98, 0x65e6ed],
  [...operators[1], -0.28, 0x95cbff, 0xff693e],
  [11, 3, 0.31, 0xffd4ac, 0x7ba8ff],
]
function booth() {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true, preserveDrawingBuffer: true })
  if (!context) return null
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true })
  renderer.setSize(800, 348, false)
  renderer.setClearColor(0, 0)
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(25, 800 / 348, 0.03, 8)
  const key = new T.DirectionalLight(0xffe0b1, 2.46),
    rim = new T.DirectionalLight(0x86e9ff, 4.5)
  scene.add(key, rim, new T.HemisphereLight(0xe6efff, 0xffc2a0, 1.13))
  const { put, flush } = batch(
    scene,
    { shade: ['pane', new T.MeshBasicMaterial({ visible: false })] },
    true,
  )
  return {
    canvas,
    render(id, mood, time) {
      const [v, role, angle, warm, cool] = cast[id] ?? [
        id - 2,
        3 + ((id - 3) % 3),
        id % 2 ? -0.23 : 0.22,
        0xffd4ac,
        0x7ba8ff,
      ]
      const sign = Math.sign(angle)
      key.color.setHex(warm)
      key.position.set(sign * 2.4, 1.66, 2.1)
      rim.color.setHex(cool)
      rim.position.set(-sign * 2, 1.25, -1.65)
      const response = Math.min(1, time * 1.8)
      const anxious = mood === 2
      const beat = anxious ? Math.max(0, Math.sin((time - 0.7) * 1.49)) : 0
      const acting = {
        mood: response < 0.23 ? 0 : response < 0.71 && mood < 4 && mood ? mood + 3 : mood,
        speaking: time > 0.27 && time < 4.1,
        nod: 0.034 * Math.sin(time * 4) + beat * 0.121,
        turn: sign * (0.045 - beat * 0.18),
        look: beat > 0.37 ? -sign * 3 : sign,
      }
      const y = 1.61 * statureOf(v)
      const focus = sign * 0.084
      camera.position.set(focus, y + 0.034, 0.982 - 0.058 * response)
      camera.lookAt(focus, y, 0.056)
      person(put, 0, 0, angle, role, 0, time, true, { run: 0, acting }, false, v)
      flush()
      renderer.render(scene, camera)
    },
  }
}
let stage, active
export function witness(dlg, id, mood) {
  if (stage === undefined) {
    try {
      stage = booth()
    } catch {
      stage = null
    }
  }
  if (!stage) return
  if (id > 2) dlg.classList.add('wire', 'streetChat')
  const strip = document.createElement('figure')
  strip.className = 'replay witness seat' + (id % 3)
  strip.append(stage.canvas)
  dlg.querySelector('p').before(strip)
  active = { id, mood, start: performance.now(), last: -Infinity }
}
export function testimonyFrame(dlg, now, still) {
  if (!active) return
  if (!dlg.open || !dlg.contains(stage.canvas)) {
    active = null
    return
  }
  if (now - active.last < (still ? Infinity : 67) && active.last !== -Infinity) return
  const time = (now - active.start) / 1000
  stage.render(active.id, active.mood, still ? 5 : Math.max(0, time))
  active.last = now
}
