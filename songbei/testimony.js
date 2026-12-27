import { ticketInsert } from './platformArt.js'
// One small interview stage shared by all witnesses. Reuse the character meshes,
// clothing and expression channels from the street. No second animation loop.
import { setDressing } from './soundstage.js'
import { performanceAt, speak } from './speech.js'
import * as T from 'three'
import { batch } from './geometry.js'
import { person, statureOf, operators, proprietor } from './models.js'

// Qiao, Meng and Lu. Colour temperature and eye line change with the location.
const cast = [
  [...operators[9], 0.24, 0xffce98, 0x65e6ed],
  [...operators[1], -0.28, 0x95cbff, 0xff693e],
  [11, 3, 0.31, 0xffd4ac, 0x7ba8ff],
  [2, 4, -0.21, 0xffd2ac, 0xe55f34],
  [7, 3, 0.15, 0xffbb85, 0x82cdee],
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
  const { put, flush } = batch(scene, { shade: ['pane', new T.MeshBasicMaterial({ visible: false })] }, true)
  const sideCam = new T.OrthographicCamera(-4.5, 4.5, 3.12, -0.795, 0.1, 16)
  sideCam.position.set(0, 0, 7)
  return {
    canvas,
    track(s, turn, held, walking, role, gear) {
      const t = s.clock
      key.position.set(3, 3, 4)
      key.color.setHex(0xffce88)
      rim.position.set(-2, 2, -2)
      rim.color.setHex(0x91caff)
      const handoff = s.metres >= 17
      person(
        put,
        1.683,
        0,
        1.36 - turn * 2.78,
        3,
        s.metres * 4.14,
        t,
        true,
        { run: walking ? 1 : 0, acting: { turn: -turn * 0.4 }, gesture: handoff ? 'talk' : '' },
        false,
        11,
      )
      const photographing = s.metres >= 17 && s.gap <= 7.8
      person(
        put,
        1.683 - s.gap * 0.441,
        0.45,
        1.38,
        role,
        (s.metres + 6 - s.gap) * 4.14,
        t,
        true,
        { run: held ? 1 : 0, gesture: held ? '' : photographing ? 'camera' : 'shiver' },
        false,
        0,
        gear,
      )
      if (handoff) {
        person(put, 2.56, 0, -1.5, 3, 0, t, true, { run: 0, gesture: 'talk' }, false, 7)
        put('box', 2.13, 1.2 + 0.053 * Math.cos(t * 3), 0.13, 0.27, 0.15, 0.026, 0xe2ac57, 0, -0.12)
      }
      flush()
      renderer.render(scene, sideCam)
    },
    render(id, mood, time, voice, line, progress, shop) {
      const [v, role, angle, warm, cool] = shop
        ? [...proprietor(shop), -0.24, 0xffd69b, 0xf58a3b]
        : (cast[id] ?? [id - 4, 3 + ((id - 5) % 3), id % 2 ? -0.23 : 0.22, 0xffd4ac, 0x7ba8ff])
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
      if (voice) {
        Object.assign(acting, voice)
        acting.nod += 0.03 * voice.emphasis
        acting.mood = mood >= 4 || (progress > 0.22 && progress < 0.75) ? mood : mood ? mood + 3 : 0
      }
      if (line && id < 5) {
        const beat = Math.sin(Math.min(1, progress) * Math.PI)
        acting.gesture = (id === 2 ? 0.94 : 0.69) * beat
        acting.turn += sign * (mood === 1 ? -0.3 : 0.15) * Math.sin(progress * 6.28)
        acting.lean = (mood === 1 ? 0.125 : 0.048) * beat
        setDressing(put, line, time, sign)
      }
      const cap = v % 3 === 2 && v !== 8 && v !== 11
      const y = (cap ? 1.639 : 1.61) * statureOf(v)
      const focus = sign * 0.084
      camera.position.set(focus, y + 0.034, (cap ? 1.102 : 1.011) - 0.045 * response)
      camera.lookAt(focus, y, 0.056)
      if (shop) {
        // Chest-up, warm practicals and the same coat and face as the shop floor.
        camera.position.set(-0.13, y - 0.044, 1.64 - 0.063 * response)
        camera.lookAt(-0.125, y - 0.102, 0.05)
        acting.turn += 0.04 * Math.sin(time * 1.2)
        acting.lean = 0.057 * Math.sin(progress * Math.PI)
      }
      if (line && id < 5) {
        const near = line !== 'stamp' && progress > 0.38 && progress < 0.9
        const push = Math.min(1, progress / 0.38)
        const drift = progress > 0.88 ? (progress - 0.88) / 0.12 : push
        const a = near ? 0.088 : 0.224
        camera.position.set(
          sign * (near ? -0.08 : 0.47 - 0.18 * drift),
          y + (near ? 0.05 : -0.064),
          near ? 1.28 - 0.07 * progress : 2.21 - 0.22 * drift,
        )
        camera.lookAt(sign * a, y - (near ? 0.012 : 0.152), 0.049)
      }
      person(put, 0, 0, angle, role, 0, time, true, { run: 0, acting }, false, v)
      flush()
      renderer.render(scene, camera)
    },
  }
}
let stage, active
function prepare() {
  if (stage === undefined) {
    try {
      stage = booth()
    } catch {
      stage = null
    }
  }
  return stage
}
export function trailActors() {
  active = null
  return prepare() && { canvas: stage.canvas, render: stage.track }
}
export function witness(dlg, id, mood, line, gl = true, shop = null) {
  const clip = line ? speak(dlg, line) : null
  if (line && id < 5) dlg.classList.add('cinema')
  if (!gl || !prepare()) return
  if (id > 4) dlg.classList.add('wire', 'streetChat')
  const strip = document.createElement('figure')
  strip.className = 'replay witness seat' + (id % 3)
  if (line && id < 5) strip.classList.add('shot')
  if (shop) strip.classList.add('shopTalk')
  strip.append(stage.canvas)
  dlg.querySelector('p').before(strip)
  active = {
    id,
    mood,
    clip,
    line,
    shop,
    insert: line === 'stamp' ? ticketInsert(strip) : null,
    start: performance.now(),
    last: -Infinity,
  }
}
export function testimonyFrame(dlg, now, still) {
  if (!active) return
  if (!dlg.open || !dlg.contains(stage.canvas)) {
    active = null
    return
  }
  if (now - active.last < (still ? Infinity : active.clip ? 33 : 67) && active.last !== -Infinity) return
  const time = (now - active.start) / 1000
  const progress = still ? 0.52 : active.clip?.duration ? active.clip.currentTime / active.clip.duration : 0
  active.insert?.(progress, still)
  stage.render(
    active.id,
    active.mood,
    still ? 5 : Math.max(0, time),
    active.clip
      ? still || active.clip.ended || active.clip.paused
        ? { jaw: 0, emphasis: 0 }
        : performanceAt(active.line, active.clip.currentTime)
      : null,
    active.line,
    progress,
    active.shop,
  )
  active.last = now
}
