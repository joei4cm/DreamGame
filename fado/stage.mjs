import { tabletop } from './tabletop.js'
import { tempo } from './audio.js'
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
import { tile } from './lisboa.js'
function setPiece(p) {
  box(p, tile(), 0, 2.53, -2.3, 11.6, 5.2, 0.08)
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
    const t = group(p, 2.26 * side, 0, 1.36)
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
function portrait(parent, id) {
  const singer = id === 'vital',
    lady = id === 'marina'
  const skin = lady ? 0xcb8059 : singer ? 0xc17d58 : 0xe19b6e
  const coat = lady ? 0x107275 : singer ? 0x891d34 : 0x273c61,
    hair = lady ? 0x301415 : singer ? 0x21181f : 0x523220
  const root = group(parent)
  const body = group(root, 0, 1.06, 0),
    head = group(body, 0, 1.08, 0)
  for (const s of [-1, 1]) {
    const x = s * 0.178
    bar(root, black, x, 0.594, 0, 0.146, 0.955)
    oval(root, 0x201827, x, 0.15, 0.076, 0.165, 0.107, 0.257)
  }
  if (lady) object(root, new T.CylinderGeometry(0.264, 0.5, 1.08, 28), coat, 0, 0.686, 0, 1, 1, 0.84)
  oval(body, coat, 0, 0.297, 0, 0.401, 0.576, 0.301)
  bar(body, skin, 0, 0.77, 0.014, 0.131, 0.27)
  box(body, ivory, 0, 0.542, 0.286, 0.193, 0.445, 0.041)
  for (const s of [-1, 1]) {
    oval(body, black, s * 0.134, 0.556, 0.29, 0.069, 0.254, 0.042, -s * 0.39)
    oval(head, skin, s * 0.386, -0.008, 0.012, 0.075, 0.106, 0.063)
    if (lady) oval(head, brass, s * 0.396, -0.135, 0.052, 0.044, 0.076, 0.045)
  }
  if (lady) {
    oval(head, hair, 0.015, 0.218, -0.19, 0.458, 0.42, 0.362)
    oval(head, hair, 0.25, 0.321, -0.276, 0.253, 0.266, 0.257)
    oval(body, brass, 0, 0.485, 0.325, 0.043, 0.065, 0.04)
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
  oval(head, 0x62252b, 0, -0.167, 0.33, 0.079, singer ? 0.047 : 0.016, 0.024)
  if (!lady) {
    for (const s of [-1, 1]) oval(head, hair, 0.061 * s, -0.116, 0.365, 0.081, 0.032, 0.026, -s * 0.21)
    if (!singer) oval(head, hair, 0, -0.266, 0.108, 0.307, 0.142, 0.215)
    else {
      bar(head, black, 0, 0.401, 0, 0.52, 0.042)
      bar(head, black, 0, 0.505, 0, 0.39, 0.223)
      bar(head, brass, 0, 0.446, 0, 0.395, 0.049)
    }
  }
  const arm = group(body, -0.325, 0.524, 0.005)
  if (singer) {
    tube(arm, coat, 0.105, [0, 0, 0], [-0.26, -0.219, 0.126], [-0.47, 0.049, 0.29])
    oval(arm, skin, -0.48, 0.124, 0.321, 0.09, 0.135, 0.092, -0.34)
    tube(body, coat, 0.108, [0.335, 0.521, 0.011], [0.5, 0.267, 0.181], [0.187, 0.461, 0.42])
    oval(body, skin, 0.124, 0.494, 0.43, 0.126, 0.082, 0.074, 0.29)
    bar(root, black, 0, 0.912, 0.657, 0.022, 1.74)
    bar(root, black, 0, 0.066, 0.657, 0.19, 0.034)
    oval(root, brass, 0, 1.825, 0.657, 0.092, 0.141, 0.092)
    for (let i = -2; i <= 2; i++) bar(root, black, 0, 1.835 + i * 0.026, 0.657, 0.091, 0.01)
  } else {
    const lute = group(body, -0.2, 0.237, 0.393)
    lute.rotation.z = 0.276
    for (const [x, r] of [
      [-0.173, 0.308],
      [0.131, lady ? 0.222 : 0.246],
    ]) {
      oval(lute, 0x682a13, x, 0, 0, r * 1.14, r, 0.133)
      oval(lute, brass, x, 0, 0.068, r * 1.145, r, 0.101)
      oval(lute, lady ? 0xc96b2b : 0xf0bb63, x, 0, 0.094, r * 1.1, r * 0.946, 0.089)
    }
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
      for (const offset of lady ? [0] : [-0.003, 0.003])
        box(lute, ivory, 0.306, (i - 2.5) * 0.017 + offset, 0.204, 1.264, 0.0025, 0.0035)
    }
    if (lady) {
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
    oval(body, skin, 0.475, 0.391, 0.54, 0.092, 0.109, 0.089)
    tube(arm, coat, 0.111, [0, 0, 0], [-0.246, -0.109, 0.266], [-0.072, -0.35, 0.647])
    oval(arm, skin, -0.011, -0.364, 0.663, 0.136, 0.087, 0.051)
  }
  return { root, body, arm, head, singer }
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
  const reduced = slow || matchMedia('(prefers-reduced-motion: reduce)').matches
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.11
  renderer.shadowMap.enabled = true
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
  const people = ['joao', 'vital', 'marina'].map((id) => portrait(scene, id))
  const crowd = []
  for (const side of [-1, 1])
    for (let i = 0; i < 2; i++) {
      const guest = group(scene, side * (1.66 + i * 1.27), 0, 1.7)
      const top = oval(guest, 0x364560, 0, 0.91, 0, 0.29, 0.49, 0.26)
      oval(guest, i ? 0x93513a : 0xe8ac81, 0, 1.54, 0, 0.267, 0.31, 0.25)
      oval(guest, i ? 0x391628 : 0x613629, 0, 1.624, 0.08, 0.29, 0.27, 0.235)
      bar(guest, wood, 0, 0.45, 0, 0.265, 0.85)
      top.material = top.material.clone()
      crowd.push({ guest, top })
    }
  crowd.forEach(({ guest }) => (guest.visible = false))
  let menu = true,
    band = [],
    drag = 0,
    origin = null,
    last = -1000,
    playing = false,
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
    if (!dirty && (table.active() || reduced || ms - last < 32)) return
    last = ms
    dirty = false
    const t = reduced ? 0 : ms / 1000,
      a = drag + 0.064 * Math.sin(t * 0.42)
    if (table.render(renderer, ms)) return
    if (models.render(renderer, cam.aspect, t, drag, ms, reduced)) return
    const offset = menu && cam.aspect > 1.3
    const dist = Math.max(5.85, (offset ? 14.1 : 9.1) / cam.aspect)
    if (offset) cam.setViewOffset(1000, 1000 / cam.aspect, -174, 0, 1000, 1000 / cam.aspect)
    else cam.clearViewOffset()
    cam.position.set(Math.sin(a) * dist, 2.023, Math.cos(a) * dist)
    cam.lookAt(0, 1.42, 0)
    people.forEach(({ root, body, arm, head, singer }, i) => {
      root.position.x = (i - 1) * 1.56
      root.position.z = i === 1 ? 0.29 : 0
      root.rotation.y = (1 - i) * 0.22
      const scale = menu || band[i] ? 1 : 0.89
      root.scale.setScalar(scale)
      const beat = playing && (menu || band[i]) ? Math.sin(t * tempo()) : 0
      body.rotation.z = 0.025 * Math.sin(2 * t) + beat * 0.012
      head.rotation.y = Math.sin(t * 1.1) * 0.135
      head.rotation.x = 0.035 * Math.sin(t * 2.6) + 0.05 * beat
      arm.rotation.z = singer ? 0.08 * Math.cos(2 * t) + beat * 0.034 : beat * 0.21
    })
    renderer.render(scene, cam)
  }
  tick(0)
  return {
    show(p, active, mode, g, ready, night, canPlay) {
      table.show(mode === 'board' ? g : null, canPlay)
      if (mode === 'board') {
        dirty = true
        return
      }
      canvas.style.cursor = ''
      models.show(mode, g, p, ready, night)
      menu = !p
      band = p?.band || []
      playing = active
      const guests = p ? [...p.tables.flatMap((t) => t.people), ...p.bar, ...(p.critic ? [3] : [])] : []
      crowd.forEach(({ guest, top }, i) => {
        guest.visible = i < guests.length
        if (guest.visible) top.material.color.setHex([0x273c61, black, wood, ivory][guests[i]])
      })
      dirty = true
    },
  }
}
