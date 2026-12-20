import { tabletop } from './tabletop.js'
import { levels } from './audio.js'
import { ensemble } from './performance.js'
import { windowMural } from './illumination.js'
import * as T from 'three'
import {
  group,
  box,
  oval,
  bar,
  light,
  batch,
  tube,
  object,
  brass,
  ivory,
  wood,
  black,
  pi,
} from './models.js'
import { miniatures } from './miniatures.js'

function setPiece(p) {
  const panel = document.createElement('canvas')
  panel.width = 1600
  panel.height = 800
  windowMural(panel)
  const paint = new T.CanvasTexture(panel)
  paint.colorSpace = T.SRGBColorSpace
  box(p, new T.MeshBasicMaterial({ map: paint, toneMapped: false }), 0, 2.5, -2.3, 10.4, 5.2, 0.08)
  for (let j = 0; j < 19; j++)
    box(p, [0x995131, 0x6b311e, 0x884530][j % 3], 0, -0.11, -2.25 + j * 0.335, 14, 0.2, 0.327)
  for (const x of [-1, 1]) {
    for (let j = 0; j < 10; j++) {
      const panel = bar(p, j % 2 ? 0x830e26 : 0xb62234, x * (1.49 + 0.206 * j), 2.33, -1.62, 0.24, 5.6)
      panel.rotation.z = x * (0.031 + 0.017 * j)
    }
    bar(p, brass, 1.78 * x, 1.4, -1.36, 0.05, 2.8)
    box(p, wood, 4.35 * x, 1.25, -0.65, 2.32, 2.52, 1.18)
    for (let k = 0; k < 4; k++) {
      box(p, brass, 4.3 * x, 0.71 * k + 0.29, 0.022, 2.5, 0.054, 0.1)
      for (let j = 0; j < 9; j++) {
        const jar = group(p, x * (3.4 + 0.219 * j), 0.71 * k + 0.33, 0.02)
        const h = 0.2 + (0.125 * ((k + j) % 3)) / 2
        bar(jar, [0x842d25, 0x2e624f, 0x314360][(j + 2 * k) % 3], 0, h / 2, 0, 0.079, h)
        bar(jar, ivory, 0, h * 0.48, 0, 0.082, h * 0.32)
        bar(jar, 0x406344, 0, h * 1.23, 0, 0.03, h * 0.46)
        bar(jar, brass, 0, h * 1.46, 0, 0.033, 0.04)
      }
    }
  }
  const lamp = new T.MeshBasicMaterial({ color: 0xffe49b })
  for (let i = -4; i <= 4; i++) {
    const x = i * 1.025,
      y = 3.43 + Math.abs(i) * 0.13
    bar(p, black, x, y + 0.7, -0.4, 0.015, 1.5)
    object(p, new T.CylinderGeometry(0.062, 0.203, 0.231, 20), brass, x, y, -0.4, 1, 1, 1)
    oval(p, lamp, x, y - 0.112, -0.4, 0.116, 0.138, 0.116)
  }
  for (const side of [-1, 1]) {
    const t = group(p, 2.45 * side, -0.18, 1.36)
    bar(t, wood, 0, 0.55, 0, 0.09, 1.1)
    bar(t, 0x431725, 0, 1.06, 0, 0.78, 0.08)
    bar(t, ivory, 0, 1.1, 0, 0.741, 0.032)
    bar(t, brass, 0, 1.112, 0, 0.726, 0.004)
    bar(t, 0x732334, 0, 1.121, 0, 0.692, 0.014)
    for (const s of [-1, 1]) {
      bar(t, ivory, 0.22 * s, 1.146, 0.17 * s, 0.179, 0.026)
      bar(t, brass, 0.22 * s, 1.17, 0.17 * s, 0.109, 0.027)
      bar(t, wood, 0.22 * s, 1.19, 0.17 * s, 0.079, 0.018)
    }
    const x = 0.36 * side
    bar(t, brass, x, 1.2, -0.27, 0.086, 0.19)
    bar(t, ivory, x, 1.38, -0.27, 0.05, 0.3)
    oval(t, lamp, x, 1.59, -0.27, 0.043, 0.095, 0.043)
    light(t, 0xff9032, 2.5, 2, x, 1.6, -0.27)
  }
  for (let i = 0; i < 3; i++)
    bar(p, [0xc48243, 0x6c1220, 0xe09746][i], 0, 0.004 + i * 0.012, 0, 1.49 - 0.07 * i, 0.018)
  bar(p, 0x922639, 0, 0.041, 0, 1.31, 0.01)
}
function portrait(parent, id, variant = 0) {
  const singer = id === 'vital',
    classical = id === 'marina'
  const jacket = singer && (variant === 1 || variant === 3)
  const skin = [0xf4ad77, 0xcb8059, 0xe59162, 0xeab283, 0xb56541, 0xf5bd92][variant]
  const coat = [singer ? 0x240f22 : 0x181725, 0x183a32, 0x632334, 0x172038, 0x381428, 0x453029][variant]
  const hair = [singer ? 0x683321 : 0x2f1c1b, 0x211221, 0x864622, 0x2c1821, 0x542327, 0x66514b][variant]
  const root = group(parent)
  const body = group(root, 0, singer ? 1.08 : 0.852, 0),
    head = group(body, 0, 1.08, 0)
  let braid, gesture, hand
  if (jacket) {
    for (const side of [-1, 1]) {
      tube(root, coat, 0.151, [side * 0.149, 1.19, 0], [side * 0.203, 0.12, 0.055])
      oval(root, black, side * 0.203, 0.119, 0.128, 0.17, 0.108, 0.27)
    }
  } else if (singer) {
    object(root, new T.CylinderGeometry(0.257, 0.526, 1.22, 32), coat, 0, 0.673, 0, 1, 1, 0.9)
    for (let j = -4; j < 5; j++) {
      const a = j * 0.34
      tube(
        root,
        j % 2 ? 0x421c30 : 0x281123,
        0.022,
        [Math.sin(a) * 0.249, 1.18, Math.cos(a) * 0.21],
        [Math.sin(a) * 0.505, 0.094, Math.cos(a) * 0.465],
      )
    }
    bar(root, 0x7b322c, 0, 0.077, 0, 0.525, 0.036)
  } else {
    bar(root, wood, 0, 0.742, -0.083, 0.41, 0.12)
    for (const s of [-1, 1]) {
      for (const z of [-0.31, 0.13]) bar(root, wood, s * 0.253, 0.37, z, 0.048, 0.74)
      tube(root, coat, 0.147, [s * 0.145, 0.85, 0], [s * 0.235, 0.76, 0.375], [s * 0.255, 0.188, 0.46])
      oval(root, black, s * 0.255, 0.139, 0.54, 0.164, 0.109, 0.259)
    }
  }
  oval(body, coat, 0, 0.297, 0, 0.401, 0.576, 0.301)
  bar(body, skin, 0, 0.77, 0.014, 0.131, 0.27)
  box(body, ivory, 0, 0.542, 0.286, 0.193, 0.445, 0.041)
  for (const s of [-1, 1]) {
    oval(body, black, s * 0.134, 0.556, 0.29, 0.069, 0.254, 0.042, -s * 0.39)
    oval(head, skin, s * 0.386, -0.008, 0.012, 0.075, 0.106, 0.063)
    if (singer && !jacket) oval(head, brass, s * 0.396, -0.135, 0.052, 0.044, 0.076, 0.045)
  }
  if (singer && !jacket) {
    oval(head, hair, -0.18, 0.23, -0.185, 0.36, 0.424, 0.313)
    braid = group(head, -0.36, 0, -0.11)
    for (let i = 0; i < 6; i++)
      oval(braid, hair, i % 2 ? -0.022 : 0.02, -0.09 * i, 0, 0.114 - 0.01 * i, 0.089, 0.083)
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 7; i++) {
        const a = i * 0.898
        oval(
          head,
          j ? 0xe4443b : 0x9d0826,
          -0.36 + (0.116 - 0.053 * j) * Math.sin(a),
          0.187 + (0.116 - 0.053 * j) * Math.cos(a),
          0.238 + 0.05 * j,
          0.073,
          0.087,
          0.043,
          -a,
        )
      }
    oval(head, brass, -0.36, 0.187, 0.34, 0.029, 0.036, 0.024)
    for (let i = -5; i <= 5; i++) {
      oval(body, brass, i * 0.045, 0.491 + i * i * 0.004, 0.348, 0.022, 0.024, 0.025)
      const x = 0.065 * i
      tube(
        body,
        0x140f1a,
        0.013,
        [x, 0.37, 0.332],
        [x - 0.055, 0.13 - 0.014 * i, 0.334],
        [x - 0.037, -0.21 - 0.02 * i, 0.317],
      )
    }
    oval(body, brass, 0, 0.443, 0.35, 0.048, 0.063, 0.028)
  } else {
    for (const s of [-1, 1]) oval(body, black, s * 0.075, 0.667, 0.34, 0.089, 0.071, 0.046, s * 0.24)
  }
  oval(head, skin, 0, 0.054, 0, 0.405, 0.46, 0.374)
  oval(head, hair, 0, 0.25, -0.044, 0.431, 0.334, 0.397)
  for (const s of [-1, 1]) {
    oval(head, hair, s * 0.34, 0.16, 0.06, 0.071, 0.166, 0.158)
    oval(head, 0x271819, s * 0.155, 0.025, 0.344, 0.032, 0.061, 0.023)
    oval(head, ivory, s * 0.148, 0.047, 0.364, 0.009, 0.011, 0.009)
    oval(head, hair, s * 0.165, 0.142, 0.334, 0.093, 0.022, 0.027, s * 0.099)
  }
  oval(head, skin, 0, -0.059, 0.377, 0.05, 0.057, 0.048)
  const mouth = oval(head, singer ? 0x901129 : 0x4b1e16, 0, -0.167, 0.338, 0.083, 0.037, 0.027)
  if (classical || variant === 3) {
    for (const side of [-1, 1])
      object(
        head,
        new T.TorusGeometry(0.114, 0.019, 6, 24),
        black,
        0.147 * side,
        0.027,
        0.371,
        1,
        0.81,
        1,
      )
    box(head, black, 0, 0.046, 0.386, 0.074, 0.021, 0.028)
  } else if (!singer || jacket) {
    for (const s of [-1, 1]) oval(head, hair, 0.061 * s, -0.116, 0.365, 0.081, 0.032, 0.026, -s * 0.21)
    oval(head, hair, 0, -0.266, 0.127, 0.309, 0.145, 0.219)
  } else {
    for (const side of [-1, 1]) oval(head, 0xb75f45, 0.222 * side, -0.076, 0.309, 0.059, 0.026, 0.017)
  }
  const arm = group(body, -0.325, 0.524, 0.005)
  if (singer) {
    for (let i = 0; i < 4; i++)
      oval(
        arm,
        skin,
        -0.531 + i * 0.03,
        0.22 + 0.02 * Math.sin(i),
        0.34,
        0.016,
        0.077,
        0.021,
        0.15 + i * 0.08,
      )
    tube(arm, coat, 0.105, [0, 0, 0], [-0.26, -0.219, 0.126], [-0.47, 0.049, 0.29])
    oval(arm, skin, -0.48, 0.124, 0.321, 0.09, 0.135, 0.092, -0.34)
    gesture = group(body, 0.314, 0.493, 0.02)
    tube(gesture, coat, 0.101, [0, 0, 0], [0.218, -0.187, 0.184], [0.396, 0.105, 0.281])
    oval(gesture, skin, 0.425, 0.198, 0.307, 0.084, 0.14, 0.068, -0.276)
    for (let i = 0; i < 4; i++)
      oval(
        gesture,
        skin,
        0.38 + i * 0.038,
        0.315 + 0.024 * Math.sin(i),
        0.334,
        0.019,
        0.087,
        0.022,
        -i * 0.143,
      )
    bar(root, black, 0, 0.912, 0.657, 0.022, 1.74)
    bar(root, black, 0, 0.066, 0.657, 0.19, 0.034)
    oval(root, brass, 0, 1.825, 0.657, 0.092, 0.141, 0.092)
    for (let i = -2; i <= 2; i++) bar(root, black, 0, 1.835 + i * 0.026, 0.657, 0.091, 0.01)
  } else {
    const lute = group(body, -0.2, 0.237, 0.393)
    lute.rotation.z = classical ? 0.376 : 0.34
    // Different soundboards: a rounded pear for the Lisbon guitarra,
    // a narrow waist and broad lower bout for the classical instrument.
    const outline = new T.Shape()
    outline.moveTo(0.34, -0.054)
    if (classical) {
      outline.bezierCurveTo(0.31, -0.38, 0.03, -0.156, -0.099, -0.228)
      outline.bezierCurveTo(-0.35, -0.393, -0.516, -0.202, -0.516, 0)
      outline.bezierCurveTo(-0.516, 0.202, -0.35, 0.393, -0.099, 0.228)
      outline.bezierCurveTo(0.03, 0.156, 0.31, 0.38, 0.34, 0.054)
    } else {
      outline.bezierCurveTo(-0.12, -0.532, -0.518, -0.294, -0.518, 0)
      outline.bezierCurveTo(-0.518, 0.294, -0.12, 0.532, 0.34, 0.054)
    }
    outline.closePath()
    const edge = new T.ExtrudeGeometry(outline, {
      depth: 0.209,
      bevelSegments: 2,
      bevelSize: 0.017,
      bevelThickness: 0.014,
    })
    const soundboard = new T.ShapeGeometry(outline)
    object(lute, edge, 0x63211a, 0, 0, -0.067, 1, 1, 1)
    object(lute, soundboard, ivory, 0, 0, 0.16, 1, 1, 1)
    object(lute, soundboard, classical ? 0xba501d : 0xf7b83c, 0, 0, 0.164, 0.97, 0.96, 1)
    for (const [z, r, c] of [
      [0.173, 0.118, wood],
      [0.179, 0.103, ivory],
      [0.182, 0.092, black],
    ])
      oval(lute, c, 0.052, 0, z, r, r, 0.019)
    box(lute, black, 0.578, 0, 0.134, 0.786, 0.115, 0.066)
    for (let i = 0; i < 11; i++) box(lute, brass, 0.244 + i * 0.057, 0, 0.172, 0.008, 0.112, 0.009)
    box(lute, wood, -0.331, 0, 0.172, 0.061, 0.18, 0.041)
    for (let i = 0; i < 6; i++) {
      for (const offset of classical ? [0] : [-0.003, 0.003])
        box(lute, ivory, 0.306, (i - 2.5) * 0.017 + offset, 0.204, 1.264, 0.0025, 0.0035)
    }
    if (classical) {
      box(lute, wood, 1.033, 0, 0.144, 0.235, 0.139, 0.052)
      for (let i = 0; i < 3; i++)
        for (const side of [-1, 1])
          oval(lute, ivory, 0.953 + i * 0.073, side * 0.091, 0.143, 0.023, 0.034, 0.022)
    } else {
      // Lisbon guitarra: twelve steel strings, fan-shaped tuning machine and scroll.
      oval(lute, brass, 1.069, 0, 0.144, 0.148, 0.122, 0.035)
      for (let i = -5.5; i <= 5.5; i++) {
        box(lute, ivory, 1.034, i * 0.014, 0.183, 0.177, 0.005, 0.009, i * 0.115)
        oval(lute, brass, 1.169 - 0.016 * Math.abs(i), i * 0.024, 0.176, 0.018, 0.016, 0.011)
      }
      oval(lute, wood, 1.235, 0.012, 0.157, 0.061, 0.059, 0.032)
      oval(lute, brass, 1.241, 0.015, 0.184, 0.031, 0.033, 0.014)
    }
    tube(body, coat, 0.099, [0.319, 0.55, 0.019], [0.551, 0.138, 0.142], [0.495, 0.344, 0.472])
    hand = oval(body, skin, 0.44, 0.455, 0.54, 0.092, 0.109, 0.089)
    tube(arm, coat, 0.111, [0, 0, 0], [-0.246, -0.109, 0.266], [-0.072, -0.35, 0.647])
    oval(arm, skin, 0.028, -0.346, 0.663, 0.133, 0.087, 0.051)
    for (let i = 0; i < 4; i++)
      oval(arm, skin, 0.131, -0.3 - i * 0.035, 0.651, 0.083, 0.021, 0.028, -0.14 * i)
  }
  return { root, body, arm, head, singer, braid, gesture, hand, mouth }
}
export function stage(canvas, onPick, onCommit, notify) {
  const gl = canvas.getContext('webgl2', { antialias: true })
  if (!gl) return null
  const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true })
  const models = miniatures(canvas, onPick, portrait)
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(35, 1, 0.1, 50)
  const software = gl.getExtension('WEBGL_debug_renderer_info')
  const slow = software && /SwiftShader|llvmpipe/.test(gl.getParameter(software.UNMASKED_RENDERER_WEBGL))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.11
  renderer.shadowMap.enabled = !slow
  renderer.shadowMap.type = T.PCFSoftShadowMap
  scene.background = new T.Color(0x171123)
  const hall = group(scene)
  setPiece(hall)
  batch(hall)
  const key = new T.SpotLight(0xffdda3, 46, 12, 0.52, 0.41)
  key.position.set(-1.7, 4.86, 3.1)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.bias = -0.0003
  key.target.position.set(0, 1.31, 0)
  scene.add(key, key.target, new T.HemisphereLight(0xffd6bd, 0xb879c8, 0.82))
  light(scene, 0xff882f, 13, 6, 1.35, 3, -1.12)
  light(scene, 0x719dff, 6, 6, 2.22, 2, 1)
  const { trio: people, book, perform } = ensemble(scene, portrait)
  const crowd = []
  for (const side of [-1, 1])
    for (let i = 0; i < 2; i++) {
      const guest = group(scene, side * (2.03 + i * 0.86), -0.29, 1.74)
      const top = oval(guest, 0x364560, 0, 0.91, 0, 0.29, 0.49, 0.26)
      oval(guest, i ? 0x93513a : 0xe8ac81, 0, 1.54, 0, 0.267, 0.31, 0.25)
      oval(guest, i ? 0x391628 : 0x613629, 0, 1.624, 0.08, 0.29, 0.27, 0.235)
      bar(guest, wood, 0, 0.45, 0, 0.265, 0.85)
      top.material = top.material.clone()
      crowd[i * 2 + (side > 0 ? 1 : 0)] = { guest, top }
    }
  crowd.forEach(({ guest }) => (guest.visible = false))
  let menu = true,
    band = [],
    drag = 0,
    origin = null,
    last = -1000,
    playing = false,
    concert = false,
    dirty = true
  const table = tabletop(canvas, portrait, onCommit, notify, () => (dirty = true), slow)
  for (const [type, handler] of Object.entries({
    pointerdown: table.down,
    pointermove: table.move,
    pointerup: table.release,
    pointercancel: (e) => table.release(e, true),
    lostpointercapture: (e) => table.release(e, true),
  }))
    canvas.addEventListener(
      type,
      (e) => {
        if (table.active()) {
          handler(e)
          e.stopImmediatePropagation()
        }
      },
      true,
    )
  function resize() {
    const w = canvas.clientWidth || 1,
      h = canvas.clientHeight || 1
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8, (slow ? 1350 : 1920) / w))
    renderer.setSize(w, h, false)
    cam.aspect = w / h
    cam.updateProjectionMatrix()
    dirty = true
  }
  canvas.onpointerdown = (e) => {
    origin = e.clientX - drag * 360
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (origin != null) {
      drag = T.MathUtils.clamp((e.clientX - origin) / 360, -0.59, 0.59)
      dirty = true
    }
  }
  canvas.onlostpointercapture = () => (origin = null)
  new ResizeObserver(resize).observe(canvas)
  resize()
  function tick(ms) {
    requestAnimationFrame(tick)
    if (!dirty && (table.active() || reduced || (slow && !concert) || ms - last < (slow ? 125 : 32)))
      return
    last = ms
    dirty = false
    const t = reduced ? 0 : ms / 1000,
      a = drag + 0.064 * Math.sin(t * 0.42)
    if (table.render(renderer, ms)) return
    if (models.render(renderer, cam.aspect, t, drag, ms, reduced, playing)) return
    const offset = menu && cam.aspect > 1.3
    const dist = Math.max(5.85, (offset ? 14.1 : 9.1) / cam.aspect)
    if (offset) cam.setViewOffset(1000, 1000 / cam.aspect, -174, 0, 1000, 1000 / cam.aspect)
    else cam.clearViewOffset()
    cam.position.set(Math.sin(a) * dist, 2.023, Math.cos(a) * dist)
    cam.lookAt(0, 1.42, 0)
    people.forEach(({ root }, i) => {
      root.position.x = (i - 1) * 1.56
      root.position.z = i === 1 ? 0.29 : 0
      root.rotation.y = (1 - i) * 0.22
      const scale = menu || band[i] ? 1 : 0.89
      root.scale.setScalar(scale)
    })
    perform(t, playing, reduced)
    renderer.render(scene, cam)
  }
  tick(0)
  return {
    show(p, active, mode, g, ready, night, canPlay) {
      table.show(mode === 'board' ? g : null, canPlay, night, active && levels.music > 0)
      if (mode === 'board') {
        // Clear hit targets from the previous district or dining viewport.
        models.show(null)
        dirty = true
        return
      }
      canvas.style.cursor = ''
      models.show(mode, g, p, ready, night)
      menu = !p
      band = p?.band || []
      if (!mode) book(band)
      concert = !!p && (!mode || mode === 'theatre')
      playing = active && levels.music > 0
      const guests = p ? [...p.tables.flatMap((t) => t.people), ...p.bar, ...(p.critic ? [3] : [])] : []
      crowd.forEach(({ guest, top }, i) => {
        guest.visible = i < guests.length
        if (guest.visible) top.material.color.setHex([0xb5bfca, black, wood, 0xff9584][guests[i]])
      })
      dirty = true
    },
  }
}
