import * as T from 'three'
import { atlas, oak, place, depth, count, paper, valid } from './terrain.js'
import { canvasMap, print, standee } from './pieces.js'
import { clamp, ease, gestures, marker, route, stars, gridLabels, flag } from './effects.js'

const normalCamps = [1, 3, 10, 14, 21, 23]
const W = 5.32,
  H = depth * 5 + 0.4
const base = ['#ffd344', '#99d85c', '#fc6958', '#54bff5', '#b298e2']

function tabletop(canvas) {
  let renderer
  try {
    renderer = new T.WebGLRenderer({
      alpha: true,
      antialias: true,
      canvas,
      powerPreference: 'low-power',
    })
  } catch {
    return {}
  }
  const gl = renderer.getContext()
  const ext = gl.getExtension('WEBGL_debug_renderer_info')
  const slow = /swiftshader|llvmpipe/i.test(gl.getParameter(ext?.UNMASKED_RENDERER_WEBGL || gl.RENDERER))
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 48)
  const sun = new T.DirectionalLight('#fff5db', 2.11)
  sun.position.set(-2, 8, 4)
  if (!slow) {
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = T.PCFShadowMap
    sun.castShadow = true
    sun.shadow.mapSize.set(1024, 1024)
    sun.shadow.normalBias = 0.006
    sun.shadow.bias = -0.0002
    Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, far: 20 })
    sun.shadow.camera.updateProjectionMatrix()
  }
  scene.add(sun, new T.HemisphereLight('#fffffa', '#c0b2a7', 1.46))
  function mesh(geo, mat, y = 0) {
    const o = new T.Mesh(geo, mat)
    o.position.y = y
    o.receiveShadow = true
    scene.add(o)
    return o
  }
  const shadow = mesh(new T.PlaneGeometry(42, 42), new T.ShadowMaterial({ opacity: 0.42 }), -0.18)
  shadow.rotation.x = -Math.PI / 2
  function slab(w, h, d, y, color) {
    const slab = mesh(new T.BoxGeometry(w, d, h), new T.MeshLambertMaterial({ color }), y)
    slab.castShadow = true
    return slab
  }
  slab(W, H, 0.145, -0.092, '#482b1b')
  slab(W - 0.022, H - 0.022, 0.026, -0.028, '#cf9342')
  slab(W - 0.053, H - 0.053, 0.016, -0.011, '#3f2519')
  const page = mesh(new T.PlaneGeometry(5, depth * 5), new T.MeshLambertMaterial())
  page.rotation.x = -Math.PI / 2
  const tackGeo = new T.SphereGeometry(0.034, 8, 6),
    tackMat = new T.MeshPhongMaterial({ color: '#edb560', shininess: 12 })
  for (const x of [-1, 1])
    for (const z of [-1, 1]) {
      const stud = mesh(tackGeo, tackMat)
      stud.position.set(x * 2.566, 0, z * (2.5 * depth + 0.09))
    }
  const path = new T.Shape()
  const w = 0.481,
    h = 0.483 * depth,
    rad = 0.043
  path.moveTo(-w + rad, -h)
  path.lineTo(w - rad, -h)
  path.quadraticCurveTo(w, -h, w, -h + rad)
  path.lineTo(w, h - rad)
  path.quadraticCurveTo(w, h, w - rad, h)
  path.lineTo(-w + rad, h)
  path.quadraticCurveTo(-w, h, -w, h - rad)
  path.lineTo(-w, -h + rad)
  path.quadraticCurveTo(-w, -h, -w + rad, -h)
  const cardGeo = new T.ExtrudeGeometry(path, {
    depth: 0.033,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 1,
    curveSegments: 4,
  })
  const pos = cardGeo.attributes.position,
    uv = cardGeo.attributes.uv
  for (let i = 0; i < pos.count; i++)
    uv.setXY(i, pos.getX(i) / (w * 2) + 0.5, pos.getY(i) / (h * 2) + 0.5)
  const edge = new T.MeshLambertMaterial({ color: '#dfc490' })
  // Let the outside cards pick up a little less of the light. Their faces
  // respond to the shadows cast by real wooden figures and adjacent cards.
  const cards = Array.from({ length: count }, (_, i) => {
    const [x, z] = place(i),
      shade = 1 - 0.007 * (x + 1) ** 2 - 0.005 * (z - 0.65) ** 2,
      o = mesh(cardGeo, [
        new T.MeshLambertMaterial({ color: new T.Color(shade, shade, shade), alphaTest: 0.36 }),
        edge,
      ])
    o.position.set(x, 0.01, z)
    o.rotation.order = 'YXZ'
    o.rotation.x = -Math.PI / 2
    o.rotation.y = 0.009 * Math.cos(i * 17)
    o.castShadow = true
    o.visible = false
    return o
  })
  return { scene, camera, renderer, slow, cards, page }
}

export function createBoard(container, onPick) {
  const stage = document.createElement('canvas'),
    fx = paper(1, 1),
    top = fx.canvas
  Object.assign(container.style, { overflow: 'hidden', touchAction: 'none', userSelect: 'none' })
  const back = wood()
  function wood() {
    const table = oak()
    return (
      'radial-gradient(ellipse at 44% 40%, transparent 18%, #12080175 79%, #0d05039c),url(' +
      table.toDataURL('image/jpeg', 0.86) +
      ') center / cover'
    )
  }
  container.style.background = back
  container.replaceChildren(stage, top)
  for (const el of [stage, top])
    Object.assign(el.style, {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      touchAction: 'none',
    })
  const { scene, camera, renderer, slow, cards, page } = tabletop(stage)
  const occlusion = paper(128, 128)
  const fog = occlusion.createRadialGradient(64, 64, 0, 64, 64, 64)
  fog.addColorStop(0, '#25100ba8')
  fog.addColorStop(0.44, '#32190e72')
  fog.addColorStop(1, '#32190e00')
  occlusion.fillStyle = fog
  occlusion.fillRect(0, 0, 128, 128)
  const outline = renderer
    ? new T.MeshBasicMaterial({ map: canvasMap(occlusion.canvas), transparent: true, depthWrite: false })
    : null
  const patch = renderer ? new T.PlaneGeometry(1, 1) : null
  if (!renderer) stage.hidden = true
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  let view,
    plate,
    campKey,
    hot = null
  let w = 0,
    h = 0,
    ratio = 1,
    cos = 1,
    sin = 0,
    theta = 0,
    fitSize = 1,
    pitch = 0,
    zoom = 1,
    dx = 0,
    dy = 0
  let animate = 0,
    dirty = true,
    previous = 0,
    repaint = true
  const actors = new Map()
  const cardMaps = new Map()
  let routeStart = 0,
    lastAim = null
  let tiles = [],
    flights = []
  function limits() {
    dx = clamp(dx, -Math.max(0, scale() * 2.61 - w * 0.45), Math.max(0, scale() * 2.61 - w * 0.45))
    dy = clamp(
      dy,
      -Math.max(0, scale() * cos * 3.45 - h * 0.45),
      Math.max(0, scale() * cos * 3.45 - h * 0.45),
    )
  }
  function layout() {
    w = container.clientWidth
    h = container.clientHeight
    if (!w || !h) return
    ratio = Math.min(devicePixelRatio || 1, 2)
    top.width = Math.round(w * ratio)
    top.height = Math.round(h * ratio)
    fx.setTransform(ratio, 0, 0, ratio, 0, 0)
    if (renderer) {
      renderer.setPixelRatio(slow ? 1 : ratio)
      renderer.setSize(w, h, false)
    }
    theta =
      pitch === 1
        ? 0.11
        : pitch === 2
          ? 0.96
          : clamp(Math.acos(clamp((0.78 * h) / w, 0.718, 0.943)), 0.34, 0.8)
    cos = Math.cos(theta)
    sin = Math.sin(theta)
    fitSize = Math.min((w - 6) / W, (h - 6) / (H * cos + 0.25 * sin))
    limits()
    invalidate()
  }
  const scale = () => fitSize * zoom
  function project(x, z, y = 0) {
    const s = scale()
    return { x: w / 2 + dx + x * s, y: h / 2 + dy + (z * cos - y * sin) * s }
  }
  const local = (n) => project(...place(n), 0.046)
  function point(n) {
    const p = local(n),
      rect = top.getBoundingClientRect()
    return { x: p.x + rect.left, y: p.y + rect.top }
  }
  function at(x, y) {
    const u = (x - w / 2 - dx) / scale(),
      v = ((y - h / 2 - dy) / scale() + 0.046 * sin) / cos
    const a = Math.floor(u + 2.5),
      b = Math.floor(v / depth + 2.5)
    return a < 0 || a >= 5 || b < 0 || b >= 5 ? null : a + b * 5
  }
  function zoomAt(k, x = w / 2, y = h / 2) {
    const next = clamp(zoom * k, 1, 3.4)
    dx = (x - w / 2) * (1 - next / zoom) + (dx * next) / zoom
    dy = (y - h / 2) * (1 - next / zoom) + (dy * next) / zoom
    zoom = next
    if (zoom === 1) dx = dy = 0
    limits()
    invalidate()
  }
  function fit() {
    dx = dy = 0
    zoom = 1
    invalidate()
  }
  gestures(top, {
    pick: (n) => view && onPick(n),
    scale: zoomAt,
    pan: (x, y) => {
      if (zoom > 1) {
        dx += x
        dy += y
        limits()
        invalidate()
      }
    },
    hover: (n) => {
      if (hot === n) return
      hot = n
      top.style.cursor = view?.legal?.includes(n)
        ? 'pointer'
        : zoom > 1
          ? 'grab'
          : valid(n)
            ? 'help'
            : 'default'
      request()
    },
    at,
    canDrop: (n) => view.legal?.includes(n),
    canDrag: (n) => valid(n) && view?.players[view?.turn]?.pos === n && view?.legal?.length,
  })
  function assignCards(next, now, reset, last) {
    const take = []
    if (!reset && !reduce.matches) {
      tiles.forEach((a, i) => {
        if (a && a !== next[i]) take.push({ i, image: last?.to === i ? null : a, time: now })
      })
    }
    if (take.length && take.length <= 3) flights.push(...take)
    else if (reset) flights = []
    // Several spaces can carry the same item art. One texture is enough,
    // and it can be released when the last copy leaves the map.
    if (cards) {
      for (const [art, map] of cardMaps) {
        if (!next.includes(art)) {
          cardMaps.delete(art)
          map.dispose()
        }
      }
      cards.forEach((m, i) => {
        const image = next[i]
        m.visible = !!image
        if (tiles[i] === image) return
        const front = m.material[0]
        if (image && !cardMaps.has(image)) cardMaps.set(image, canvasMap(image))
        front.map = cardMaps.get(image) ?? null
        front.needsUpdate = true
      })
    }
    tiles = next.slice()
  }
  function assignFigures(next, now, reset) {
    const groups = Array.from({ length: count }, () => [])
    const old = new Set(actors.keys())
    next.players.forEach((p, player) => {
      for (const bird of [false, true]) {
        const n = bird ? p.bird : p.pos
        if (!valid(n)) continue
        const role = bird ? 5 : p.role,
          color = p.color || base[p.role],
          key = player + '-' + role + '-' + color
        old.delete(key)
        let a = actors.get(key)
        if (!a) {
          const image = print(role, color),
            model = renderer ? standee(role, color, image) : null
          let shade
          if (model) {
            shade = new T.Mesh(patch, outline)
            shade.rotation.x = -Math.PI / 2
            scene.add(model, shade)
          }
          a = { image, role, player, bird, color, model, shade }
          actors.set(key, a)
        }
        groups[n].push(a)
      }
    })
    for (const k of old) {
      const m = actors.get(k).model
      if (m) {
        scene.remove(m, actors.get(k).shade)
        m.geometry.dispose()
        m.material[0].map.dispose()
        for (const mat of m.material) mat.dispose()
      }
      actors.delete(k)
    }
    groups.forEach((group, n) =>
      group.forEach((a, j) => {
        const [xx, zz] = place(n)
        const size = [0, 0.91, 0.57, 0.49, 0.46][group.length] || 0.44
        const x =
          xx + (group.length === 1 ? 0 : group.length === 3 && j === 2 ? 0 : j % 2 ? 0.23 : -0.23)
        const z = zz + (group.length === 1 ? 0.435 : group.length === 2 ? 0.29 : j > 1 ? 0.515 : -0.07)
        if (n !== a.n || a.x !== x || a.z !== z || reset) {
          a.from = reset ? [x, z] : [a.x ?? x, a.z ?? z]
          a.time = now
          a.jump = reset || reduce.matches ? 0 : a.n === n ? 180 : 465
          a.x = x
          a.z = z
          a.n = n
          a.size = size
        }
      }),
    )
  }
  function update(next) {
    const now = performance.now()
    const camps = next.camps ?? normalCamps
    const newPlate = camps.join() !== campKey
    if (newPlate) {
      plate = atlas(camps)
      campKey = camps.join()
      if (page) {
        page.material.map?.dispose()
        page.material.map = canvasMap(plate)
        page.material.needsUpdate = true
      }
    }
    const reset =
      !view ||
      view.players.length !== next.players.length ||
      (view.players.some((p) => p.role !== 4 && valid(p.pos)) &&
        next.players.every((p) => p.role === 4 || !valid(p.pos)))
    const changedCards = reset || tiles.some((tile, i) => tile !== next.tiles[i])
    const changedPlayers =
      reset ||
      next.players.some((p, i) => {
        const old = view.players[i]
        return old.pos !== p.pos || old.bird !== p.bird || old.color !== p.color || old.role !== p.role
      })
    const redraw = newPlate || changedCards || changedPlayers || next.turn !== view.turn
    if (changedCards) assignCards(next.tiles, now, reset, next.last)
    if (changedPlayers) assignFigures(next, now, reset)
    view = { ...next, players: next.players.map((p) => ({ ...p })), camps }
    if (reset) fit()
    if (!w || !h) layout()
    // A filter change repaints the canvas marks only.
    if (redraw) invalidate()
    else request()
  }
  function request() {
    if (!animate) animate = requestAnimationFrame(frame)
  }
  function invalidate() {
    dirty = true
    request()
  }
  function flatMap(s) {
    const p = project(0, 0)
    fx.save()
    fx.translate(p.x, p.y)
    fx.scale(s, s * cos)
    fx.fillStyle = '#37200e'
    fx.fillRect(-W / 2, -H / 2, W, H + 0.12)
    fx.strokeStyle = '#c99c59'
    fx.lineWidth = 0.03
    fx.strokeRect(-W / 2 + 0.03, -H / 2 + 0.03, W - 0.06, H - 0.06)
    fx.drawImage(plate, -2.5, -2.5 * depth, 5, 5 * depth)
    for (let i = 0; i < count; i++) {
      if (!tiles[i]) continue
      const [x, z] = place(i)
      fx.fillStyle = '#3822128a'
      fx.beginPath()
      fx.roundRect(x - 0.47, z - 0.64, 0.97, 1.27, 0.042)
      fx.fill()
      fx.drawImage(tiles[i], x - 0.484, z - 0.64 - (0.045 * sin) / cos, 0.968, 1.26)
    }
    fx.restore()
  }
  function showActor(a, t, s) {
    const fraction = a.jump ? clamp((t - a.time) / a.jump, 0, 1) : 1
    const arc = Math.sin(fraction * Math.PI),
      u = ease(fraction)
    const x = a.from[0] * (1 - u) + a.x * u,
      z = a.from[1] * (1 - u) + a.z * u
    const y = 0.058 + arc * (a.bird ? 0.78 : 0.42)
    const highlight = a.player === view.turn
    const size = a.size * (highlight ? 1 : 0.96) * Math.min(1, cos / 0.81)
    const width = size * (a.bird ? 1.1 : 0.87)
    const angle = 0.58 * theta - 0.76
    const height = size * Math.sin(theta - angle)
    if (renderer) {
      const m = a.model
      const direction = Math.sign(a.x - a.from[0]) || 1
      const lean = a.bird ? -0.32 : 0.13
      m.rotation.set(angle, -0.175 + arc * 0.31 * direction, -arc * lean * direction, 'YXZ')
      m.scale.set(width, size, 0.82 * size)
      a.shade.scale.set(width * (1.63 - arc * 0.72), size * (0.93 - 0.4 * arc), 1)
      a.shade.position.set(x + width * 0.1, 0.052, z - 0.087)
      m.position.set(x, y, z)
    }
    const p = project(x, z, y)
    if (!renderer) {
      const ground = project(x, z, 0.05)
      fx.drawImage(
        occlusion.canvas,
        ground.x - s * width * 0.56,
        ground.y - s * size * 0.34,
        s * width * 1.28,
        s * size * 0.54,
      )
      fx.save()
      fx.translate(p.x, p.y)
      fx.shadowColor = '#140704aa'
      fx.shadowBlur = width * s * 0.09
      fx.shadowOffsetX = s * 0.035
      fx.shadowOffsetY = s * 0.035
      fx.rotate(-arc * (a.bird ? -0.32 : 0.13) * (Math.sign(a.x - a.from[0]) || 1))
      fx.drawImage(a.image, -0.48 * width * s, -height * s, width * s, height * s)
      fx.restore()
    }
    if (highlight && !a.bird) {
      fx.save()
      fx.translate(p.x, p.y + 0.012 * s)
      fx.beginPath()
      fx.ellipse(0, 0, s * width * 0.29, s * width * 0.09, 0, 0.12, Math.PI - 0.12)
      fx.lineWidth = Math.max(3, s * 0.049)
      fx.strokeStyle = '#562610'
      fx.stroke()
      fx.lineWidth = Math.max(2, s * 0.03)
      fx.strokeStyle = '#fff0a9'
      fx.stroke()
      fx.restore()
    }
    return fraction < 1
  }
  function frame(t) {
    animate = 0
    if (!view || !w || !h || document.hidden) return
    const s = scale(),
      th = s * cos * depth
    if (!dirty && t - previous < (slow ? 59 : 25)) {
      request()
      return
    }
    previous = t
    fx.clearRect(0, 0, w, h)
    if (!renderer) flatMap(s)
    gridLabels(fx, project, s, depth)
    const { selected, legal = [], players, turn } = view
    const aim = valid(selected) ? selected : legal.includes(hot) ? hot : null
    if (aim !== lastAim) {
      lastAim = aim
      routeStart = t
    }
    const travel = reduce.matches || slow ? 1 : clamp((t - routeStart) / 1050, 0, 1)
    const pulse = Math.sin(travel * Math.PI)
    if (valid(aim) && valid(players[turn]?.pos))
      route(fx, local(players[turn].pos), local(aim), s, ease(travel))
    const marks = new Set([...legal, selected, hot])
    for (const i of marks) {
      if (!valid(i)) continue
      const p = local(i),
        focused = i === selected
      marker(
        fx,
        p.x,
        p.y,
        s,
        th,
        focused ? '#fffccd' : legal.includes(i) ? '#ffd257' : '#fff4c798',
        focused,
        hot === i,
        pulse,
      )
    }
    for (const n of view.waypoints || []) if (valid(n)) flag(fx, local(n), s, th)
    let moving = false
    for (const a of actors.values()) moving = showActor(a, t, s) || moving
    if (renderer && (dirty || moving || repaint)) {
      const x = -dx / s,
        z = -dy / (cos * s)
      camera.position.set(x, cos * 18, z + sin * 18)
      camera.lookAt(x, 0, z)
      Object.assign(camera, {
        left: -w / (2 * s),
        right: w / (2 * s),
        top: h / (2 * s),
        bottom: -h / (2 * s),
      })
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    }
    repaint = moving
    dirty = false
    flights = flights.filter((f) => {
      const u = clamp((t - f.time) / 560, 0, 1)
      if (u === 1) return false
      const { x, y } = local(f.i)
      if (f.image) {
        fx.save()
        fx.translate(x, y - u * th * 0.65)
        fx.rotate(0.27 * u)
        fx.globalAlpha = 1 - u * u
        const v = s * (1 + 0.1 * Math.sin(Math.PI * u)) * (1 - u * u)
        fx.shadowBlur = 15
        fx.shadowColor = '#100600a0'
        const lift = ((1 - 0.38 * Math.sin(Math.PI * u)) * th * v) / s
        fx.drawImage(f.image, -0.49 * v, -0.48 * lift, 0.98 * v, 0.96 * lift)
        fx.restore()
      }
      stars(fx, x, y, s, th, u)
      return true
    })
    if (moving || flights.length || (valid(aim) && travel < 1)) request()
  }
  new ResizeObserver(layout).observe(container)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) invalidate()
  })
  layout()
  return {
    update,
    fit,
    point,
    zoom: (k) => zoomAt(k),
    tilt() {
      pitch = (pitch + 1) % 3
      zoom = 1
      dx = dy = 0
      layout()
    },
  }
}
