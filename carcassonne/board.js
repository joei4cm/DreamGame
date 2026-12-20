import * as T from 'three'
import { shape } from './rules.js'
import { anchor, colors, figure, land, paint, seatHeight } from './landscape.js'
import { awards, border, followers, landing, marker, riverLights, spaces } from './tablefx.js'
import { gestures } from './gestures.js'

const clamp = (v, m, n) => Math.min(n, Math.max(m, v))
const ease = (v) => 1 - (1 - clamp(v, 0, 1)) ** 3
const key = (t) => t.x + ':' + t.z
const same = (a, b) => a && b && a.x === b.x && a.z === b.z
const rect = (id) => document.querySelector(id)?.getBoundingClientRect()

// Reserve the actual UI bounds. Score cards can wrap and the hand tray can
// grow when many branches of a crossroads are free for a follower.
function area() {
  const w = innerWidth,
    h = innerHeight
  const tools = rect('#tools'),
    scores = rect('#scores'),
    tray = rect('footer'),
    header = rect('header')
  const thin = w <= 730 && h > 550
  const row = tools && tools.width > tools.height
  let top = Math.max(header?.bottom || 0, scores?.bottom || 0, thin ? 134 : 44) + 11
  if (row) top = Math.max(top, tools.bottom + 8)
  const right = tools?.width && !row ? tools.left - 9 : w - 14
  const bottom = Math.max(
    top + 96,
    Math.min(tray?.height ? tray.top - 10 : h - 92, h - (thin ? 150 : 0)),
  )
  return {
    left: 14,
    right,
    top,
    bottom,
    x: (14 + right) / 2,
    y: (top + bottom) / 2,
    w: right - 14,
    h: bottom - top,
  }
}

export function createBoard(onPick) {
  const stage = document.querySelector('#world'),
    fx = document.querySelector('#fx'),
    c = fx.getContext('2d')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let renderer, software
  try {
    renderer = new T.WebGLRenderer({
      canvas: stage,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    })
    const gl = renderer.getContext()
    software = /swiftshader|llvmpipe/i.test(
      gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL || 7937),
    )
    renderer.shadowMap.enabled = !software
    renderer.shadowMap.type = T.PCFShadowMap
    renderer.shadowMap.autoUpdate = false
  } catch {
    renderer = null
    software = true
    stage.hidden = true
  }
  // Keep the felt and vignette behind the transparent WebGL surface,
  // including browsers whose default canvas backing is opaque black.
  ;(renderer ? stage : fx).style.background =
    'repeating-linear-gradient(48deg, #fff9cc04 0 1px, transparent 1px 3px), repeating-linear-gradient(-48deg, #13251d13 0 1px, transparent 1px 3px), radial-gradient(ellipse at 52% 42%, #436b57, #214843 48%, #0d2429 94%)'
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 160)
  const sun = new T.DirectionalLight(0xffe2b4, 2.15)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.normalBias = 0.004
  sun.shadow.bias = -0.00023
  scene.add(sun, sun.target, new T.HemisphereLight(0xfffae9, 0xaab3bc, 1.74))
  const table = new T.Group()
  scene.add(table)
  if (renderer && !software) {
    const shadow = new T.Mesh(new T.PlaneGeometry(140, 140), new T.ShadowMaterial({ opacity: 0.32 }))
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = -0.141
    shadow.receiveShadow = true
    scene.add(shadow)
  }
  let scale = 139,
    cx = 0,
    cz = 0,
    pitch = 1.04,
    yaw = 0,
    hero = false,
    fresh = true,
    manual = false
  let dirty = true,
    shadowDirty = true,
    layoutDirty = true,
    stamp = 0,
    settling = false,
    painted = 0,
    start = 0,
    spawn = 0
  let data = [],
    empty = [],
    options = [],
    ghost,
    chosen = -1,
    drop,
    flash = [],
    tokens = [],
    hover,
    bounds = area(),
    priorView,
    tween
  let objects = new Map(),
    pieces = new Map(),
    flights = [],
    sails = [],
    lastCount = 0
  const invalidate = () => {
    dirty = true
    shadowDirty = true
  }
  const set = (t) => {
    scale = t.scale
    cx = t.x
    cz = t.z
    invalidate()
  }
  const snapshot = () => ({ scale, x: cx, z: cz })
  function glide(to, animated) {
    if (reduced.matches || !animated) {
      tween = null
      set(to)
      return
    }
    tween = { from: snapshot(), to, at: performance.now() }
    invalidate()
  }
  function overview() {
    if (hero) {
      const narrow = innerWidth <= 730 && innerHeight > 550
      const room = rect('#setup')?.top || innerHeight * 0.54
      return {
        x: 0,
        z: 0,
        scale: narrow
          ? Math.min(innerWidth * 0.245, Math.max(72, room / 3.8))
          : Math.min(innerHeight * 0.33, innerWidth * 0.247),
      }
    }
    const all = [...data, ...empty]
    if (!all.length) return snapshot()
    const xs = all.map((t) => t.x),
      zs = all.map((t) => t.z)
    const x0 = Math.min(...xs),
      x1 = Math.max(...xs),
      z0 = Math.min(...zs),
      z1 = Math.max(...zs)
    const w = x1 - x0 + 1.08
    // Turret roofs stick out above the far edge at the shallowest angle.
    const rise = 0.46 / Math.tan(pitch)
    const h = (z1 - z0 + 1.12 + rise) * Math.sin(pitch)
    return {
      scale: Math.max(8, Math.min(258, bounds.w / w, bounds.h / h)),
      x: (x0 + x1) * 0.5,
      z: (z0 + z1 - rise * 0.66) * 0.5,
    }
  }
  function fit() {
    bounds = area()
    manual = false
    priorView = null
    glide(overview(), false)
  }
  function focus(t, animate = true) {
    if (!t || hero) return
    // Do not re-centre the whole map every time a follower toggles.
    const view = priorView || overview()
    const w = bounds.w,
      h = bounds.h
    const zoom = Math.min(210, w * 0.72, h / (Math.sin(pitch) + 0.44))
    const target = Math.max(view.scale, zoom)
    const padX = Math.max(0, (w / target) * 0.5 - 0.68)
    const padZ = Math.max(0, (h / (target * Math.sin(pitch))) * 0.5 - 0.73)
    glide(
      {
        scale: target,
        x: clamp(view.x, t.x - padX, t.x + padX),
        z: clamp(view.z, t.z - padZ, t.z + padZ),
      },
      animate,
    )
  }
  function resize() {
    const d = Math.min(devicePixelRatio || 1, 2)
    if (renderer) {
      renderer.setPixelRatio(
        software
          ? Math.min(1, 1120 / innerWidth)
          : Math.min(d, 1.7, 2000 / Math.max(innerWidth, innerHeight)),
      )
      renderer.setSize(innerWidth, innerHeight, false)
    }
    fx.width = innerWidth * d
    fx.height = innerHeight * d
    c.setTransform(d, 0, 0, d, 0, 0)
    layoutDirty = true
    invalidate()
  }
  function frameCamera() {
    const w = innerWidth / scale,
      h = innerHeight / scale
    const compact = innerWidth <= 730 && innerHeight > 550
    const x = hero ? (compact ? 0 : -0.17 * w) : (innerWidth / 2 - bounds.x) / scale
    const y = hero ? (compact ? -0.184 * h : 0) : (bounds.y - innerHeight / 2) / scale
    Object.assign(camera, { left: x - w / 2, right: x + w / 2, top: y + h / 2, bottom: y - h / 2 })
    camera.position.set(
      cx + 56 * Math.sin(yaw) * Math.cos(pitch),
      56 * Math.sin(pitch),
      cz + 56 * Math.cos(yaw) * Math.cos(pitch),
    )
    camera.lookAt(cx, 0, cz)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }
  const vec = new T.Vector3(),
    dir = new T.Vector3()
  function project(x, z, h = 0) {
    vec.set(x, h, z).project(camera)
    return [(1 + vec.x) * innerWidth * 0.5, (1 - vec.y) * innerHeight * 0.5]
  }
  function ground(x, y) {
    frameCamera()
    vec.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2, -1).unproject(camera)
    camera.getWorldDirection(dir)
    vec.addScaledVector(dir, -vec.y / dir.y)
    return { x: vec.x, z: vec.z }
  }
  function light() {
    const range = clamp((Math.max(innerWidth, innerHeight) / scale) * 0.81, 4, 48)
    sun.position.set(cx - range * 0.7, range * 1.8, cz + range * 0.7)
    sun.target.position.set(cx, 0, cz)
    Object.assign(sun.shadow.camera, {
      left: -range,
      right: range,
      top: range,
      bottom: -range,
      far: range * 4,
    })
    sun.shadow.camera.updateProjectionMatrix()
    renderer.shadowMap.needsUpdate = true
    shadowDirty = false
  }
  function follower(tile, pawn) {
    const f = shape(tile.id, tile.r).features[pawn.index]
    const [a, b] = anchor(tile.id, tile.r, f)
    const x = tile.x + a,
      z = tile.z + b,
      y = seatHeight(tile.id, f)
    const model = renderer ? figure(pawn.player, f.type) : null
    if (model) table.add(model)
    return { tile, pawn, x, z, y, model, farmer: f.type === 'F' }
  }

  function update(
    tiles,
    spaces = [],
    selected,
    legal = [],
    index = -1,
    events = [],
    landing = false,
    menu = false,
    actor = null,
  ) {
    const reset = fresh || hero !== menu
    const incoming = !reset && !menu && (landing || tiles.length === lastCount + 1)
    const sameSite = same(ghost, selected) && ghost.id === selected.id
    const rotating = sameSite && selected.r !== ghost.r
    const preview = selected && (!sameSite || rotating)
    const placePawn = selected && (index !== chosen || preview)
    const last = tiles.at(-1)
    const origin = ghost
    const fromPreview = incoming && same(ghost, last) && ghost.id === last.id
    if (reset) {
      hero = menu
      fresh = false
      pitch = hero ? 0.57 : 1.04
      yaw = hero ? -0.46 : 0
      manual = false
      priorView = null
      cancel()
    }
    if (incoming || preview || reset) {
      start = performance.now()
      drop = menu
        ? null
        : {
            tile: selected || last,
            // Rotate in the same direction as the printed rotation control.
            angle: rotating ? ((selected.r - ghost.r + 4) % 4) * Math.PI * 0.5 : 0,
            travel: incoming && !fromPreview,
            preview: !!selected,
          }
      if (reset) drop = null
      flash = events
      flights = []
    } else if (!selected) {
      drop = null
      flash = []
      flights = []
    }
    if (incoming || placePawn) spawn = performance.now()
    if (!sameSite && selected && !origin) priorView = manual ? snapshot() : null
    ghost = selected
    chosen = index
    data = tiles
    lastCount = tiles.length
    empty = [...new Map(spaces.map((m) => [key(m), m])).values()]
    options = legal
    tokens = []
    hover = null
    table.clear()
    const previous = objects,
      oldPieces = pieces
    objects = new Map()
    pieces = new Map()
    sails = []
    const all = ghost ? [...data, ghost] : data
    for (const tile of all) {
      const id = key(tile)
      if (renderer) {
        const old = previous.get(id)
        const obj = old?.id === tile.id ? old.obj : land(tile.id, tile.r)
        obj.position.set(tile.x, 0, tile.z)
        obj.rotation.set(0, (-tile.r * Math.PI) / 2, 0)
        table.add(obj)
        objects.set(id, { obj, id: tile.id, tile })
        if (obj.children[2]?.name === 'sails') sails.push(obj.children[2])
      }
      const pawn =
        tile === ghost ? (chosen >= 0 ? { player: tile.player, index: chosen } : null) : tile.pawn
      if (pawn) pieces.set(id, follower(tile, pawn))
    }
    if (incoming && events.length && !reduced.matches) {
      for (const [id, old] of oldPieces) {
        if (pieces.has(id)) continue
        if (old.tile === origin && !fromPreview) continue
        flights.push(follower(old.tile, old.pawn))
      }
      if (actor?.index >= 0 && !last.pawn && !flights.some((p) => same(p.tile, last))) {
        flights.push(follower(last, actor))
      }
    }
    bounds = area()
    if (reset) fit()
    else if (preview && !sameSite) focus(ghost)
    else if (selected && tween) invalidate()
    else if (!selected) {
      let pose = priorView || (!manual ? overview() : snapshot())
      if (incoming && manual) {
        // Pan to an opponent's new tile if it landed outside a manually zoomed view.
        if (
          Math.abs(last.x - pose.x) + 0.58 > bounds.w / pose.scale / 2 ||
          Math.abs(last.z - pose.z) + 0.65 > bounds.h / pose.scale / Math.sin(pitch) / 2
        )
          pose = { ...pose, x: last.x, z: last.z }
      }
      priorView = null
      glide(pose, !!(incoming || origin))
    }
    invalidate()
  }

  function render(t) {
    requestAnimationFrame(render)
    if (document.hidden) return
    const age = Math.max(0, t - start),
      sincePawn = Math.max(0, t - spawn)
    const motion = !reduced.matches
    const moving =
      motion &&
      ((drop && age < 630) ||
        (flights.length && age < 1220) ||
        (pieces.size > 0 && sincePawn < 600 && !hero))
    const rolling = motion && hero && !software
    const ambient =
      motion && ((!software && sails.length && scale >= 72) || data.some((p) => p.id.length > 1))
    const active =
      motion && (moving || rolling || tween || (flash.length && age < 1740) || (drop && age < 960))
    // Even a missed animation deadline must paint the final, settled pose.
    if (settling && !active) dirty = true
    if (!dirty && !active && !ambient) return
    if (!dirty && t - stamp < (software ? (active ? 110 : 245) : active ? (hero ? 40 : 16) : 82)) return
    const force = dirty
    dirty = false
    settling = !!active
    stamp = t
    if (layoutDirty) {
      layoutDirty = false
      bounds = area()
      if (ghost) focus(ghost, false)
      else if (!manual) set(overview())
    }
    if (tween) {
      const { from, to, at } = tween
      const q = motion ? ease((t - at) / 315) : 1
      cx = from.x + (to.x - from.x) * q
      cz = from.z + (to.z - from.z) * q
      scale = from.scale + (to.scale - from.scale) * q
      if (q >= 1) {
        tween = null
        shadowDirty = true
      }
    }
    if (rolling) yaw = -0.46 + 0.105 * Math.sin(t * 0.00019)
    frameCamera()
    const lift = motion && drop ? 1 - ease(age / 395) : 0
    const height =
      (ghost ? 0.081 : 0) +
      lift * (drop?.travel ? 0.91 : drop?.angle ? 0.18 : drop?.preview ? 0.41 : 0.14)
    const falling = drop && objects.get(key(drop.tile))?.obj
    if (falling) {
      falling.position.y = height
      falling.position.x = drop.tile.x - lift * (drop.travel ? 0.48 : 0)
      falling.rotation.x = lift * (drop.travel ? 0.3 : 0.08)
      falling.rotation.y = (-drop.tile.r * Math.PI) / 2 + lift * (drop.angle || 0.067)
    }
    for (const [j, s] of sails.entries()) s.rotation.z = t * 0.00092 + j * 2.1
    const animate = (p, returning) => {
      const picked = p.tile === ghost
      const recent = drop && drop.tile === p.tile
      const lag = recent && !picked ? 110 : 0
      const jump = motion && (picked || recent) ? 1 - ease((sincePawn - lag) / 440) : 0
      const away = returning ? ease((age - 505) / 620) : 0
      const bob = jump * 0.48 + away * 0.94 + (picked ? 0.081 : 0)
      if (p.model) {
        p.model.visible = away < 0.995
        p.model.position.set(p.x, p.y + bob, p.z)
        p.model.rotation.set(
          p.farmer ? Math.PI * 0.5 * (1 - jump) : 0,
          -0.32 + jump * 1.5 + away * 3,
          0,
          'YXZ',
        )
        p.model.scale.setScalar((1 - away * 0.97) * (1 - 0.42 * jump))
      }
      p.bob = bob
    }
    for (const p of pieces.values()) animate(p, false)
    for (const p of flights) animate(p, true)
    if (
      renderer &&
      (force || active || dirty || (!software && sails.length && scale >= 72 && t - painted > 72))
    ) {
      if (shadowDirty || moving) light()
      renderer.render(scene, camera)
      painted = t
    }
    c.clearRect(0, 0, innerWidth, innerHeight)
    if (!renderer) {
      for (const tile of ghost ? [...data, ghost] : data) {
        const h = tile === drop?.tile ? height : 0
        const [x, y] = project(tile.x - 0.5, tile.z - 0.5, h)
        const [u, v] = project(tile.x + 0.5, tile.z - 0.5, h)
        const [a, b] = project(tile.x - 0.5, tile.z + 0.5, h)
        c.save()
        c.transform(u - x, v - y, a - x, b - y, x, y)
        c.drawImage(paint(tile.id, tile.r), 0, 0, 1, 1)
        c.restore()
      }
    }
    if (motion) riverLights(c, project, scale, data, t)
    for (const p of pieces.values()) {
      if (p.tile === ghost && renderer) continue
      marker(c, project, scale, p.tile, p.pawn, !!renderer, p.bob, hero && renderer)
    }
    if (hero) return
    spaces(c, project, scale, empty, hover, ghost)
    if (ghost) border(c, project, ghost, '#ffda72', '#ffdf780d', false, height)
    else if (data.length > 1) border(c, project, data.at(-1), '#ffe3ab', '#ffe1a511')
    tokens = ghost ? followers(c, project, scale, ghost, chosen, options, hover, bounds, 0.081) : []
    if (motion && drop && !ghost) {
      landing(c, project, scale, drop.tile, (age - 245) / 620, colors[drop.tile.pawn?.player] || '#fff')
      awards(c, project, scale, flash, (age - 250) / 1410)
    }
  }

  function locate({ x, y }, touch) {
    let best = null,
      dist = touch ? 25 : 19
    for (const p of tokens) {
      const d = Math.hypot(x - p.x, y - p.y)
      if (d < dist) {
        dist = d
        best = p
      }
    }
    if (best) return { i: best.i }
    const p = ground(x, y)
    const cell = { x: Math.round(p.x), z: Math.round(p.z) }
    if (same(ghost, cell)) return ghost
    const exact = empty.find((m) => same(m, cell))
    if (exact) return exact
    // At whole-map zoom a legal slot may be smaller than a fingertip.
    if (touch && scale < 58) {
      dist = 20
      for (const m of empty) {
        const [u, v] = project(m.x, m.z)
        const d = Math.hypot(u - x, v - y)
        if (d < dist) {
          dist = d
          best = m
        }
      }
    }
    return best || cell
  }
  function begin() {
    manual = true
    priorView = null
    tween = null
  }
  function zoom(v) {
    begin()
    scale = clamp(scale * v, Math.min(14, overview().scale), 380)
    invalidate()
  }
  const cancel = gestures(fx, {
    enabled: () => !hero,
    begin,
    ground,
    zoom,
    pan(dx, dz) {
      cx += dx
      cz += dz
      invalidate()
    },
    tap(p, touch) {
      const item = locate(p, touch)
      onPick(item.i != null ? ghost : item, item.i)
    },
    hover(p) {
      const target = p ? locate(p, false) : null
      const next = target?.i != null || empty.includes(target) ? target : null
      fx.style.cursor = hero ? 'default' : next || same(target, ghost) ? 'pointer' : 'grab'
      if (hover !== next) {
        hover = next
        dirty = true
      }
    },
  })
  window.addEventListener('resize', resize)
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(() => {
      layoutDirty = true
      dirty = true
    })
    for (const el of document.querySelectorAll('#tools,#scores,footer,#setup')) observer.observe(el)
  }
  resize()
  requestAnimationFrame(render)
  return {
    fit,
    focus,
    zoom,
    update,
    tilt() {
      pitch = pitch > 1.25 ? 0.8 : pitch < 0.9 ? 1.04 : 1.56
      fit()
      if (ghost) focus(ghost, false)
    },
  }
}
