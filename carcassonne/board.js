import * as T from 'three'
import { shape } from './rules.js'
import { anchor, colors, paint, figure, land } from './landscape.js'
const ease = (v) => 1 - (1 - v) ** 3
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const spot = (a, b) => a.x === b.x && a.z === b.z
const xy = (x, z) => x + ':' + z
const clamp = (v, m, n) => Math.min(n, Math.max(m, v))
export function createBoard(onPick) {
  const stage = document.querySelector('#world'),
    fx = document.querySelector('#fx'),
    c = fx.getContext('2d')
  let renderer, software
  try {
    renderer = new T.WebGLRenderer({ canvas: stage, alpha: true, antialias: true })
    software = /swiftshader|llvmpipe/i.test(
      renderer
        .getContext()
        .getParameter(
          renderer.getContext().getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL ||
            7937,
        ),
    )
    renderer.shadowMap.enabled = !software
    renderer.shadowMap.type = T.PCFSoftShadowMap
  } catch {
    stage.hidden = true
  }
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 120)
  const sun = new T.DirectionalLight(0xffe2ae, 2.22)
  sun.position.set(-3, 7, 4)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { near: 0.01, far: 25, left: -6, right: 6, top: 6, bottom: -6 })
  sun.shadow.mapSize.set(1536, 1536)
  sun.shadow.normalBias = 0.008
  scene.add(sun, new T.HemisphereLight(0xfff9e9, 0x9ca6b4, 1.86))
  const table = new T.Group()
  scene.add(table)
  const shadow = new T.Mesh(new T.PlaneGeometry(100, 100), new T.ShadowMaterial({ opacity: 0.32 }))
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -0.141
  shadow.receiveShadow = true
  scene.add(shadow)
  let scale = 139,
    cx = 0,
    cz = 0,
    pitch = 0.72,
    yaw = 0,
    hero = false,
    pinned = false,
    dirty = true,
    fresh = true
  let data = [],
    empty = [],
    ghost,
    dropTime,
    stamp = 0,
    flash = [],
    placed = [],
    choices = [],
    tokens = [],
    hand
  const ratio = () => Math.min(devicePixelRatio, 2)
  function resize() {
    const d = ratio()
    if (renderer) {
      renderer.setPixelRatio(software ? Math.min(1, 1100 / innerWidth) : Math.min(d, 1.65))
      renderer.setSize(innerWidth, innerHeight, false)
    }
    fx.width = innerWidth * d
    fx.height = innerHeight * d
    c.setTransform(d, 0, 0, d, 0, 0)
    fit()
  }
  const fit = () => {
    pinned = false
    const bounds = [...data, ...empty]
    if (bounds.length) {
      const xs = bounds.map((t) => t.x),
        zs = bounds.map((t) => t.z)
      const w = Math.max(...xs) - Math.min(...xs) + 1.63,
        h = Math.max(...zs) - Math.min(...zs) + 1.77
      scale = hero
        ? Math.min(innerHeight * 0.33, innerWidth * 0.247)
        : Math.min(
            230,
            (innerWidth - 85) / w,
            (innerHeight - (innerWidth < 700 ? 224 : 208)) / (h * Math.sin(pitch)),
          )
      scale = Math.max(12, scale)
      cx = hero ? 0 : (Math.min(...xs) + Math.max(...xs)) / 2
      cz = hero ? 0 : (Math.min(...zs) + Math.max(...zs)) / 2
    }
    dirty = true
  }
  function focus(t) {
    if (!t || hero) return
    if (pinned || scale < 52) {
      scale = Math.max(scale, Math.min(innerWidth / 4.1, 95))
      cx = t.x
      cz = t.z
      dirty = true
      pinned = true
    }
  }
  const view = () => {
    const w = innerWidth / scale,
      h = innerHeight / scale
    const x = hero ? (innerWidth > 730 || innerHeight < 550 ? -0.17 * w : 0) : 20 / scale,
      y = hero ? (innerWidth <= 730 && innerHeight > 550 ? -0.175 * h : 0) : 0
    Object.assign(camera, { left: x - w / 2, right: x + w / 2, top: y + h / 2, bottom: y - h / 2 })
    camera.position.set(
      cx + 48 * Math.sin(yaw) * Math.cos(pitch),
      48 * Math.sin(pitch),
      cz + 48 * Math.cos(yaw) * Math.cos(pitch),
    )
    camera.lookAt(cx, 0, cz)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }
  function project(x, z, h = 0) {
    const v = new T.Vector3(x, h, z).project(camera)
    return [(1 + v.x) * innerWidth * 0.5, (1 - v.y) * innerHeight * 0.5]
  }
  function plane(x, z) {
    const v = new T.Vector3((x / innerWidth) * 2 - 1, 1 - (z / innerHeight) * 2, -1).unproject(camera)
    const dir = camera.getWorldDirection(new T.Vector3())
    v.addScaledVector(dir, -v.y / dir.y)
    return { x: v.x, z: v.z }
  }
  function update(
    tiles,
    spaces = [],
    selected,
    legal = [],
    index = -1,
    events = [],
    drop = false,
    menu = false,
  ) {
    if (menu !== hero || fresh) {
      hero = menu
      pitch = hero ? 0.57 : 1.04
      yaw = hero ? -0.46 : 0
      fresh = false
      pinned = false
    }
    table.clear()
    data = tiles
    empty = spaces
    ghost = selected
    choices = legal
    placed = []
    flash = events
    tokens = []
    const all = ghost ? [...data, ghost] : data
    if (renderer)
      for (const tile of all) {
        const obj = land(tile.id, tile.r)
        obj.position.set(tile.x, tile === ghost ? 0.11 : 0, tile.z)
        table.add(obj)
        if (tile === ghost || (drop && tile === tiles.at(-1))) placed.push(obj)
        const pawn = tile === ghost ? (index >= 0 ? { player: tile.player, index } : null) : tile.pawn
        if (pawn) {
          const f = shape(tile.id, tile.r).features[pawn.index]
          const [u, v] = anchor(tile.id, tile.r, f)
          const m = figure(pawn.player)
          m.position.set(u, f.type === 'C' ? 0.28 : f.type === 'M' ? 0.23 : 0.012, v)
          m.position.applyAxisAngle(new T.Vector3(0, 1, 0), (tile.r * Math.PI) / 2)
          if (f.type === 'F') {
            m.rotation.x = Math.PI * 0.5
            m.position.y = 0.1
          }
          obj.add(m)
        }
      }
    if (!pinned) fit()
    if (ghost || drop) focus(ghost || tiles.at(-1))
    dropTime = performance.now()
    dirty = true
  }

  function render(t) {
    requestAnimationFrame(render)
    if (document.hidden) return
    const age = t - dropTime
    const dynamic = !reduce && (hero || age < 1530)
    if (!dirty && !dynamic) return
    if (!dirty && t - stamp < (software ? 155 : hero ? 38 : 16)) return
    const forceRender = dirty
    stamp = t
    dirty = false
    if (hero && !reduce) yaw = -0.46 + 0.13 * Math.sin(t * 0.00021)
    view()
    const lift = reduce ? 0 : 1 - ease(clamp(age / 420, 0, 1))
    for (const o of placed) {
      o.position.y = lift * 0.85 + (ghost ? 0.072 : 0)
      o.rotation.x = lift * 0.36
    }
    if (renderer && (hero || age < 900 || forceRender)) renderer.render(scene, camera)
    c.clearRect(0, 0, innerWidth, innerHeight)
    if (!renderer) {
      for (const tile of ghost ? [...data, ghost] : data) {
        const [x, y] = project(tile.x - 0.5, tile.z - 0.5)
        const [u, v] = project(tile.x + 0.5, tile.z - 0.5)
        const [a, b] = project(tile.x - 0.5, tile.z + 0.5)
        c.save()
        c.transform(u - x, v - y, a - x, b - y, x, y)
        c.drawImage(paint(tile.id, tile.r), 0, 0, 1, 1)
        c.restore()
      }
    }
    function square(m, color, fill, dash = false) {
      c.beginPath()
      for (const [u, v] of [
        [-1, -1],
        [-1, 1],
        [1, 1],
        [1, -1],
      ])
        c.lineTo(...project(m.x + 0.473 * u, m.z + 0.473 * v))
      c.closePath()
      c.setLineDash(dash ? [5, 5] : [])
      c.strokeStyle = color
      c.lineWidth = dash ? 1.3 : 2.5
      c.fillStyle = fill
      c.fill()
      c.stroke()
      c.setLineDash([])
    }
    if (hero) return
    const seen = new Set()
    for (const m of empty) {
      const key = xy(m.x, m.z)
      if (seen.has(key) || (ghost && spot(m, ghost))) continue
      seen.add(key)
      square(m, '#ffdc8e99', '#f9dc9417', true)
      const [x, y] = project(m.x, m.z)
      c.fillStyle = '#ffe09e'
      c.font = '600 ' + clamp(scale * 0.25, 13, 29) + 'px serif'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillText('＋', x, y)
    }
    if (ghost) square(ghost, '#ffdf78', '#ffdf7809')
    else if (data.length > 1) square(data.at(-1), '#ffefac', '#fff1a011')
    for (const tile of data) {
      if (!tile.pawn) continue
      const { player, index } = tile.pawn,
        f = shape(tile.id, tile.r).features[index]
      const [a, b] = anchor(tile.id, tile.r, f)
      const [x, y] = project(
        tile.x + a,
        tile.z + b,
        renderer ? (f.type === 'C' ? 0.58 : f.type === 'M' ? 0.53 : f.type === 'F' ? 0.18 : 0.32) : 0,
      )
      c.beginPath()
      c.arc(x, y, clamp(scale * 0.052, 4.8, 8), 0, 7)
      c.fillStyle = colors[player]
      c.fill()
      c.strokeStyle = '#fff9df'
      c.lineWidth = 1.8
      c.stroke()
    }
    tokens = []
    if (ghost) {
      const fs = shape(ghost.id, ghost.r).features
      for (const i of choices) {
        const f = fs[i],
          [a, b] = anchor(ghost.id, ghost.r, f)
        const [x, y] = project(ghost.x + a, ghost.z + b, 0.08)
        tokens.push({ x, y, i })
        c.beginPath()
        c.arc(x, y, clamp(scale * 0.105, 10, 15), 0, 7)
        c.fillStyle = hand === i ? colors[ghost.player] : '#242b32df'
        c.fill()
        c.strokeStyle = '#fff2c2'
        c.lineWidth = 2
        c.stroke()
        c.fillStyle = '#fff'
        c.font = 'bold 13px sans-serif'
        c.textAlign = 'center'
        c.textBaseline = 'middle'
        c.fillText({ C: '城', M: '院', R: '路', F: '田' }[f.type], x, y)
      }
    }
    if (age < 1500 && flash.length && !reduce) {
      const p = age / 1500
      for (const event of flash.slice(0, 7))
        for (const tile of event.tiles) {
          c.globalAlpha = Math.max(0, 1 - p)
          square(tile, '#ffbe40', '#fff3973d')
          const [x, y] = project(tile.x, tile.z, 0.12)
          c.fillStyle = '#ffec86'
          for (let i = 0; i < 12; i++) {
            const k = p * scale * 0.85,
              px = x + Math.cos(i * 13.7) * k,
              py = y + Math.sin(i * 13.7) * k - p * (1 - p) * 120
            c.fillRect(px, py, 3, 5)
          }
        }
      c.globalAlpha = 1
    }
  }
  const contacts = new Map()
  let drag
  fx.onpointerdown = (e) => {
    if (hero) return
    fx.setPointerCapture(e.pointerId)
    contacts.set(e.pointerId, e)
    drag = { x: e.clientX, y: e.clientY, cx, cz, swipe: false }
    if (contacts.size === 2) {
      const [a, b] = [...contacts.values()]
      drag.gap = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
      drag.swipe = true
      drag.scale = scale
    }
  }
  fx.onpointermove = (e) => {
    if (!drag || !contacts.has(e.pointerId)) return
    contacts.set(e.pointerId, e)
    if (drag.gap) {
      const [a, b] = [...contacts.values()]
      if (b)
        scale = clamp(
          (drag.scale * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)) /
            Math.max(1, drag.gap),
          15,
          340,
        )
      pinned = dirty = true
      return
    }
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (!drag.swipe && Math.hypot(dx, dy) < 6) return
    drag.swipe = true
    pinned = dirty = true
    cx = drag.cx - dx / scale
    cz = drag.cz - dy / scale / Math.sin(pitch)
  }
  fx.onpointerup = (e) => {
    contacts.delete(e.pointerId)
    if (!drag || drag.swipe || hero) return
    const x = e.clientX,
      y = e.clientY,
      pick = tokens.find((v) => Math.hypot(v.x - x, v.y - y) < 17)
    const p = plane(x, y)
    onPick({ x: Math.round(p.x), z: Math.round(p.z) }, pick?.i)
  }
  fx.onpointercancel = () => {
    contacts.clear()
    drag = null
  }
  const zoom = (v) => {
    scale = clamp(scale * v, 15, 340)
    pinned = dirty = true
  }
  fx.onwheel = (e) => {
    if (!hero) {
      e.preventDefault()
      const a = plane(e.clientX, e.clientY)
      zoom(Math.exp(-e.deltaY * 0.0012))
      view()
      const b = plane(e.clientX, e.clientY)
      cx += a.x - b.x
      cz += a.z - b.z
    }
  }
  window.addEventListener('resize', resize)
  resize()
  requestAnimationFrame(render)
  return {
    fit,
    focus,
    zoom,
    update(...args) {
      hand = args[4]
      update(...args)
    },
    tilt() {
      pitch = pitch > 1.25 ? 0.8 : pitch < 0.9 ? 1.04 : 1.56
      fit()
    },
  }
}
