import { localized } from '../languages/display.js'
import * as T from 'three'
import { GOODS, DOCK, REPAIR, wind, premium } from './rules.js'
import { barge, sailor, pier, town, island } from './shipyard.js'
import { ocean } from './sea.js'

const colors = ['#bc3d35', '#2379bc', '#f6bc32', '#33835c', '#a75995']
const pi = Math.PI
const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n))
const ease = (n) => n * n * (3 - 2 * n)
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
function layout(w, h) {
  const tall = w < h * 1.053 || (w < 505 && w < h * 1.27)
  const lane = (i) => (tall ? 0.231 + i * 0.245 : 0.318 + i * 0.187)
  const route = (i, n) => (tall ? [lane(i), 0.785 - n * 0.0399] : [0.115 + n * 0.0493, lane(i)])
  const bay = (key, i) => {
    if (key === 'dock') return tall ? [lane(i), 0.139] : [0.872, lane(i)]
    if (key === 'repair') return tall ? [0.923, 0.329 + i * 0.195] : [0.303 + i * 0.212, 0.888]
    if (key === 'insurance') return tall ? [0.138, 0.908] : [0.154, 0.119]
    if (key === 'pirate') return tall ? [0.838, 0.908] : [0.724, 0.114]
    return tall ? [0.379 + i * 0.22, 0.908] : [0.388 + i * 0.141, 0.119]
  }
  function position(b, i) {
    if (b?.repair != null) {
      const [x, y] = bay('repair', b.repair)
      return tall ? [x - 0.071, y] : [x, y - 0.041]
    }
    if (b?.dock != null) {
      const [x, y] = bay('dock', b.dock)
      return tall ? [x, y + 0.047] : [x - 0.036, y]
    }
    return route(i, Math.min(13, b?.pos ?? 0))
  }
  return { tall, lane, route, bay, position }
}
function harbor3D(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false })
  const gl = renderer.getContext(),
    dbg = gl.getExtension('WEBGL_debug_renderer_info')
  const software = !!dbg && /swiftshader|llvmpipe/i.test(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
  const sun = new T.DirectionalLight(0xffedcb, 2.46)
  sun.position.set(-9, 17, 7)
  const fill = new T.HemisphereLight(0xfff4e2, 0x739caf, 1.602)
  const cool = new T.Color(0xffebca),
    amber = new T.Color(0xffa45c)
  scene.add(fill, sun)
  const sea = ocean()
  scene.add(sea)
  const sine = 0.689,
    cosine = Math.sqrt(1 - sine * sine)
  camera.position.set(0, sine * 53, cosine * 53)
  camera.lookAt(0, 0, 0)
  if (!software && innerWidth > 820) {
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = T.PCFShadowMap
    sun.castShadow = true
    sun.shadow.mapSize.set(1024, 1024)
    Object.assign(sun.shadow.camera, {
      left: -14,
      right: 14,
      top: 14,
      bottom: -14,
      near: 1,
      far: 46,
    })
    sun.shadow.normalBias = 0.009
    sun.shadow.bias = -0.00021
    sun.shadow.camera.updateProjectionMatrix()
    sea.receiveShadow = true
  }
  const board = new T.Group()
  scene.add(board)
  const pool = []
  function model(m) {
    pool.push(m)
    return m
  }
  let boats, workers, port, mooring, bank, light, second, raider, style
  function releaseModels() {
    for (const mesh of pool) {
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
    pool.length = 0
  }
  function theme(id) {
    if (style === id) return
    style = id
    releaseModels()
    sea.material.uniforms.styleId.value = id === 'lantern' ? 1 : id === 'jade' ? 2 : 0
    boats = [
      ...GOODS.map((g, i) => model(barge(g.color, false, i, style))),
      model(barge(0x9b6949, false, -1, style)),
    ]
    workers = colors.map((c) => model(sailor(c, style)))
    port = model(town(30, style))
    mooring = [model(pier(false, style)), model(pier(true, style))]
    bank = model(island(true, false, style))
    light = model(island(false, false, style))
    second = model(island(false, true, style))
    raider = model(barge(0x992917, true, -1, style))
  }
  theme('classic')
  let W = 0,
    H = 0,
    s = 1,
    active = [],
    figures = [],
    pirate,
    preview = false
  function place(obj, [u, v], scale = 1, yaw = 0, y = 0) {
    const m = obj.clone()
    m.scale.setScalar(scale)
    m.position.set((u - 0.5) * W, y, ((v - 0.5) * H) / sine)
    m.rotation.y = yaw
    board.add(m)
    return m
  }
  function resize(w, h) {
    H = 14 / Math.max(1, w / h / 1.72)
    W = (H * w) / h
    s = Math.min(W * (w < h ? 1.316 : 1.1), H * 1.44) / 20
    camera.left = -W / 2
    camera.right = W / 2
    camera.top = H / 2
    camera.bottom = -H / 2
    camera.updateProjectionMatrix()
    // Keep the route overlay at native resolution; cap water shading work on dense screens.
    const budget = software ? 640000 : 1750000
    renderer.setPixelRatio(
      Math.min(software ? 1 : 1.72, window.devicePixelRatio, Math.sqrt(budget / (w * h))),
    )
    renderer.setSize(w, h, false)
    sea.scale.set(W, H / sine, 1)
    sea.material.uniforms.ratio.value = w / h
  }
  function build(game, L, previewing) {
    board.clear()
    preview = previewing
    const { bay, tall } = L
    sea.material.uniforms.tall.value = tall
    const hour = preview ? 0.13 : [0, 0.18, 0.75, 0.345][(game.round - 1) % 4] || 0
    sea.material.uniforms.hour.value = hour
    sun.color.copy(cool).lerp(amber, hour)
    sun.intensity = 2.371 + hour * 0.21
    fill.intensity = 1.604 - hour * 0.444
    fill.color.set(0xfff4e2)
    fill.groundColor.set(0x739caf)
    if (style === 'lantern') {
      sun.color.set(0xffd195)
      sun.intensity = 1.52 + hour * 0.15
      fill.color.set(0x9daaff)
      fill.groundColor.set(0xe27053)
      fill.intensity = 1.177
    } else if (style === 'jade') {
      sun.color.set(0xfff8dc)
      sun.intensity = 2.96 - hour * 0.3
      fill.color.set(0xddf9ff)
      fill.groundColor.set(0x67d8bb)
      fill.intensity = 1.643
    }
    const townScale = tall ? Math.min(1.026, W * 0.135) : Math.min(1.161, W * 0.066)
    place(port, tall ? [0.5, 0.012] : [0.975, 0.5], townScale, tall ? 0.02 : -pi / 2 + 0.027)
    const size = tall ? Math.min(0.818, W * 0.096) : Math.min(1.047, W * 0.062, H * 0.071)
    for (const [j, key] of ['dock', 'repair'].entries())
      for (let i = 0; i < 3; i++) {
        const [x, y] = bay(key, i)
        const south = tall ? key === 'dock' : key === 'repair'
        place(
          mooring[j],
          south ? [x, y + (tall ? -0.037 : 0.048)] : [x + 0.043, y],
          size,
          south ? -0.057 : -pi / 2 + 0.011,
        )
      }
    const point = (key, i = 0) => {
      const [x, y] = bay(key, i)
      return [x, y - (tall ? 0.012 : 0.006)]
    }
    for (const [i, coords] of [
      point('insurance'),
      point('pilot'),
      point('pilot', 1),
      point('pirate'),
    ].entries()) {
      sea.material.uniforms.islands.value[i].set(
        ...coords,
        (size / H) * (i === 0 ? 0.92 : i === 3 ? 1 : 0.728),
      )
    }
    place(bank, point('insurance'), size * (tall ? 1 : 0.887))
    place(light, point('pilot'), size * (tall ? 0.85 : 0.681))
    place(second, point('pilot', 1), size * (tall ? 0.85 : 0.681))
    pirate = place(raider, point('pirate'), size * 1.07, 0.133)
    active = [0, 1, 2].map((i) => {
      const b = game.boats[i]
      const ship = place(boats[b?.good ?? 4], L.position(b, i), s, tall ? pi / 2 : 0)
      for (const [i, player] of (b?.crew || []).entries()) {
        if (player == null) continue
        const crew = workers[player].clone()
        crew.position.set(-0.426 + (i % 2) * 0.388, 0.491, 0.206 - 0.423 * Math.floor(i / 2))
        crew.scale.setScalar(1.146)
        crew.rotation.y = tall ? -pi / 2 : 0
        ship.add(crew)
      }
      return ship
    })
    figures = []
    for (const [list, key] of [
      [game.dock, 'dock'],
      [game.repair, 'repair'],
      [game.pilots, 'pilot'],
      [game.pirates, 'pirate'],
      [[game.insurer], 'insurance'],
    ]) {
      for (const [i, seat] of list.entries()) {
        if (seat == null) continue
        const [x, y] = bay(key, i)
        const onIsland = key === 'insurance' || key === 'pilot'
        const f = place(
          workers[seat],
          [x + (key === 'pirate' ? (i - 0.5) * 0.032 : 0), y + (onIsland ? 0.021 : 0)],
          (onIsland ? 1.18 : 1.52) * size,
          0,
          key === 'pirate' ? 0.5 * size : 0.242 * size,
        )
        figures.push([f, f.position.y])
      }
    }
  }
  function paint(points, t) {
    sea.material.uniforms.seconds.value = t
    for (const m of pool) m.material.userData.breeze.value = t
    pirate.position.y = 0.048 * Math.sin(t * 1.7)
    pirate.rotation.z = 0.055 * Math.sin(t * 1.375)
    for (const [i, f] of figures.entries()) f[0].position.y = f[1] + 0.043 * Math.sin(t * 3.2 + i)
    for (const [i, [x, y, v]] of points.entries()) {
      const ship = active[i]
      const docked = v === -1
      const sc = docked ? s * 0.75 : preview ? s * 1.405 : s
      ship.scale.setScalar(sc)
      ship.position.set(
        (x - 0.5) * W,
        0.041 * Math.sin(t * 2 + i * 2) + 0.03 + (docked ? 0.255 : 0),
        ((y - 0.5) * H) / sine,
      )
      ship.rotation.x = 0.042 * Math.sin(t * 1.462 + i)
      ship.rotation.z = 0.031 * Math.sin(t * 1.979 + i * 2.09)
      sea.material.uniforms.boats.value[i].set(x, y, (3 * sc) / H, Math.max(0, v))
    }
    if (preview) camera.zoom = 1.009 + 0.009 * Math.sin(t * 0.272)
    else camera.zoom = 1
    camera.updateProjectionMatrix()
    renderer.render(scene, camera)
  }
  return {
    build,
    theme,
    resize,
    paint,
    software,
    dispose() {
      for (const m of [...pool, sea]) {
        m.geometry.dispose()
        m.material.dispose()
      }
      sun.shadow.dispose()
      renderer.dispose()
    },
  }
}

export function harbor(canvas, choose) {
  const ink = document.createElement('canvas')
  ink.className = 'harbor-ink'
  ink.setAttribute('aria-hidden', 'true')
  Object.assign(ink.style, {
    pointerEvents: 'none',
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
  })
  canvas.parentElement.appendChild(ink)
  const c = ink.getContext('2d')
  let model,
    style = 'classic'
  try {
    model = harbor3D(canvas)
  } catch (e) {
    console.warn('海图使用平面模式', e)
  }
  let w,
    h,
    L,
    game,
    actions = [],
    options = {},
    start = 0,
    old = null,
    frame = 0,
    last = -999,
    force = true,
    hit = [],
    hover = null,
    revision = null
  const pixel = (pair) => [pair[0] * w, pair[1] * h]
  function size() {
    if (!game) return
    const x = canvas.clientWidth,
      y = canvas.clientHeight
    if (!x || !y || (w === x && h === y)) return
    w = x
    h = y
    L = layout(w, h)
    hit = []
    const dpr = Math.min(2, devicePixelRatio)
    ink.width = w * dpr
    ink.height = h * dpr
    c.setTransform(dpr, 0, 0, dpr, 0, 0)
    model?.resize(w, h)
    model?.build(game, L, options.preview)
    lastScene = -Infinity
    force = true
  }
  const ro = new ResizeObserver(size)
  ro.observe(canvas)
  function draw(g, legal = [], opts = {}) {
    const key = [g.round, g.seq, g.phase, opts.revision, opts.preview, g.leg].join('/')
    const changed = key !== revision
    if (changed) {
      const from = opts.previous ?? game
      old =
        from &&
        from.round === g.round &&
        from.boats.length === g.boats.length &&
        !opts.preview &&
        !options.preview
          ? from
          : null
      revision = key
      start = performance.now()
    }
    game = g
    hover = undefined
    canvas.style.cursor = ''
    actions = legal
    options = opts
    hit = []
    const prev = L
    size()
    if (prev === L && L && changed) {
      model?.build(g, L, opts.preview)
      lastScene = -Infinity
    }
    force = true
    if (!frame) frame = requestAnimationFrame(tick)
  }
  // The canvas may be scaled by its parent during an orientation change.
  function pick(clientX, clientY) {
    if (!hit.length || !Number.isFinite(clientX) || !Number.isFinite(clientY)) return
    const r = canvas.getBoundingClientRect()
    if (clientX < r.left || clientX > r.right || clientY < r.top || clientY > r.bottom) return
    const x = ((clientX - r.left) * w) / r.width,
      y = ((clientY - r.top) * h) / r.height
    let action,
      best = Infinity
    for (const target of hit) {
      const dx = Math.abs(target.x - x),
        dy = Math.abs(target.y - y)
      if (dx > target.w * 0.5 || dy > target.h * 0.5) continue
      const score = dx * dx + dy * dy - (target.priority || 0)
      if (score < best) {
        action = target.action
        best = score
      }
    }
    return action
  }
  function aim(x, y) {
    const action = pick(x, y)
    if (action !== hover) {
      hover = action
      canvas.style.cursor = action ? 'pointer' : ''
      force = true
    }
    return action
  }
  function motion(e) {
    aim(e.clientX, e.clientY)
  }
  function leave() {
    aim()
  }
  function click(e) {
    const a = pick(e.clientX, e.clientY)
    if (a && actions.includes(a)) choose(a)
  }
  canvas.addEventListener('pointerleave', leave)
  canvas.addEventListener('pointermove', motion)
  canvas.addEventListener('click', click)
  let lastScene = -Infinity
  function tick(now) {
    frame = requestAnimationFrame(tick)
    if (!game || !L || document.hidden || !canvas.getClientRects().length) return
    const quiet = reduced(),
      t = quiet ? 0 : now * 0.001,
      dt = quiet ? 10 : Math.max(0, (now - start) * 0.001)
    if (!force && (quiet || now - last < (model?.software ? 82 : 32))) return
    const points = [0, 1, 2].map((i) => {
      const b = game.boats[i],
        a = old?.boats[i]
      const [x, y] = L.position(b, i)
      const dock = b && (b.dock != null || b.repair != null)
      if (!a || dt > 1.68) return [x, y, dock ? -1 : 0]
      const [u, v] = L.position(a, i)
      if (u === x && v === y) return [x, y, dock ? -1 : 0]
      const rolling = game.event?.type === 'roll'
      const p = ease(clamp((dt - i * 0.044 - (rolling ? 0.291 : 0)) / (rolling ? 1.19 : 0.63)))
      return [
        u + (x - u) * p,
        v + (y - v) * p,
        p === 1 && dock ? -1 : Math.min(1, Math.hypot(u - x, v - y) * 14) * Math.sin(p * pi),
      ]
    })
    const moving = dt < 1.7 && points.some((p) => p[2] > 0)
    if (lastScene < 0 || (!quiet && now - lastScene > (model?.software && !moving ? 164 : 32))) {
      model?.paint(points, t)
      lastScene = now
    }
    c.clearRect(0, 0, w, h)
    if (!model) paperChart(c, w, h, L, pixel, t, style)
    hit = []
    paintChart({
      c,
      w,
      h,
      L,
      pixel,
      model,
      style,
      game,
      old,
      actions,
      options,
      hover,
      t,
      dt,
      points,
      hit,
    })
    last = now
    force = false
  }
  return {
    draw,
    theme(id) {
      if (id === undefined) return style
      const next = ['jade', 'lantern'].includes(id) ? id : 'classic'
      if (next === style) return style
      style = next
      model?.theme(style)
      if (game && L) model?.build(game, L, options.preview)
      lastScene = -Infinity
      force = true
      return style
    },
    pick,
    aim,
    dispose() {
      cancelAnimationFrame(frame)
      ro.disconnect()
      canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('pointermove', motion)
      canvas.removeEventListener('click', click)
      ink.remove()
      model?.dispose()
    },
  }
}

const cream = '#ffedc6',
  gold = '#ffc564',
  dark = '#102c34',
  seaInk = '#07343bcc'
function paintChart({
  c,
  w,
  h,
  L,
  pixel,
  model,
  style,
  game,
  old,
  actions,
  options,
  hover,
  t,
  dt,
  points,
  hit,
}) {
  const { tall, bay, route } = L,
    small = w < 690 || h < 406
  const font = clamp(Math.min(w / 58, h / 37), w < 355 || h < 280 ? 10 : small ? 11 : 12, 16)
  const compact = w < 505
  const letter = (s, x, y, color = cream, px = font, align = 'center') => {
    c.font = 'bold ' + px + 'px Georgia, "Noto Sans CJK SC",sans-serif'
    c.textAlign = align
    c.textBaseline = 'middle'
    c.fillStyle = color
    c.fillText(localized(s), x, y + 0.5)
  }
  function rect(x, y, width, height, fill, line, r = 7) {
    c.beginPath()
    c.roundRect(x - width * 0.5, y - height * 0.5, width, height, r)
    c.fillStyle = fill
    c.fill()
    if (line) {
      c.lineWidth = 1.22
      c.strokeStyle = line
      c.stroke()
    }
  }
  function dot(x, y, r, fill, line) {
    c.beginPath()
    c.arc(x, y, r, 0, pi * 2)
    c.fillStyle = fill
    c.fill()
    if (line) {
      c.lineWidth = 1.14
      c.strokeStyle = line
      c.stroke()
    }
  }
  function chip([x, y], label, id, seat, accent, details, wide = false) {
    if (options.preview) return
    const a = actions.find((item) => item.id === id)
    const active = !!a
    const on = active && (hover === a || options.focus === id)
    const price = active && a.fee != null ? (a.fee < 0 ? ' +' : ' −') + Math.abs(a.fee) : ''
    const txt = label + (price ? (compact ? ' ' : '  ') + price : '')
    c.font = 'bold ' + font + 'px Georgia, "Noto Sans CJK SC",sans-serif'
    const width = Math.max(
      39,
      Math.ceil(c.measureText(localized(txt)).width) +
        (seat != null ? (compact ? 26 : 30) : compact ? 11 : 14),
    )
    const height = font * 1.924
    x = clamp(x, width * 0.5 + 3, w - width * 0.5 - 3)
    y = clamp(y, height * 0.5 + 3, h - height * 0.5 - 3)
    if (active) {
      if (on) {
        c.beginPath()
        c.roundRect(x - width / 2 - 5, y - height / 2 - 5, width + 10, height + 10, height * 0.6)
        c.strokeStyle = '#fff8cf'
        c.lineWidth = 2.6
        c.stroke()
      }
      const pulse = 1 + Math.sin(t * 4) * 0.5
      c.shadowColor = '#ffe284'
      c.shadowBlur = on ? 19 : pulse * 6
      rect(x, y, width + 3, height + 3, '#ab6718', on ? 'white' : '#fdc36b', height * 0.49)
      c.shadowBlur = 0
      hit.push({ x, y, w: width + 3, h: height + 3, priority: 10000, action: a })
      hit.push({
        x,
        y: y - (wide ? height * 0.48 : height * 0.084),
        w: width + 3,
        h: Math.max(36, height * (wide ? 2.45 : 1.67)),
        action: a,
      })
    }
    rect(
      x,
      y,
      width,
      height,
      on ? '#fff9d8' : active ? '#ffdc89' : '#103036eb',
      active ? '#643914' : accent || '#d9bd83',
      height * 0.49,
    )
    if (seat != null) {
      dot(x - width / 2 + 12, y, 7, colors[seat], cream)
      letter(seat + 1, x - width / 2 + 12, y, seat === 2 ? dark : 'white', 10)
    }
    if (price) {
      const split = x + width / 2 - (compact ? 4 : 6) - c.measureText(localized(price)).width
      const left = x - width / 2 + (seat != null ? (compact ? 21 : 22) : compact ? 4 : 6)
      letter(label, left, y, '#421e13', font, 'left')
      letter(price, split, y, a.fee < 0 ? '#0b5833' : '#942810', font, 'left')
      c.fillStyle = '#ae7636ac'
      c.fillRect(split - 1, y - font * 0.58, 1, font * 1.16)
    } else letter(txt, x + (seat != null ? 8 : 0), y, active ? '#421e13' : cream)
    if (details && !small && y + height * 0.5 + font * 1.21 < h) {
      c.save()
      c.shadowBlur = 3
      c.shadowColor = 'black'
      letter(details, x, y + height * 0.5 + font * 0.7, cream, font * 0.85)
      c.restore()
    }
  }
  if (style === 'lantern') {
    // Fireflies at the water's edge and heat halos around the market lights.
    c.save()
    c.globalCompositeOperation = 'screen'
    for (let i = 0; i < 19; i++) {
      const along = (i + 0.5) / 19
      const reach = 0.097 + 0.014 * Math.sin(i * 2.2)
      const x = tall ? w * along : w * (1 - reach),
        y = tall ? h * reach : h * along
      const radius = Math.min(w, h) * (0.051 + 0.004 * Math.sin(3 * t + i))
      const halo = c.createRadialGradient(x, y, 0, x, y, radius)
      halo.addColorStop(0, '#ffae3378')
      halo.addColorStop(1, '#fe8a1100')
      dot(x, y, radius, halo)
      const p = (t * 0.18 + 0.64 * i) % 1
      c.globalAlpha = Math.sin(p * pi) * 0.8
      dot(x - 18 * p + 7 * Math.cos(t + i), y - 36 * p, 1.6, '#ffdf77')
      c.globalAlpha = 1
    }
    c.restore()
  }
  if (style === 'jade') {
    // Small schools swim between the shipping lanes, below the route overlay.
    c.save()
    c.fillStyle = '#00393e45'
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 6; i++) {
        const course = (0.028 * t + j * 0.349 + 0.023 * (i % 3)) % 1
        const mid = (tall ? 0.354 : 0.412) + j * (tall ? 0.245 : 0.187)
        const offset = 0.014 * Math.sin(t * 1.54 + i) + 0.018 * Math.floor(i / 3)
        const along = 0.13 + 0.572 * course
        const x = tall ? w * (mid + offset) : w * along
        const y = tall ? h * (1 - along) : h * (mid + offset)
        if (points.some(([u, v]) => Math.abs(x - w * u) < 0.11 * w && Math.abs(y - h * v) < 0.12 * h))
          continue
        c.save()
        c.globalAlpha = Math.sin(pi * course)
        c.translate(x, y)
        const scale = Math.min(w, h) * 0.002
        c.scale(scale, scale)
        c.rotate((tall ? -pi / 2 : 0) + 0.19 * Math.sin(3 * t + i))
        c.beginPath()
        c.ellipse(0, 0, 5, 1.8, 0, 0, 2 * pi)
        c.moveTo(-3.6, 0)
        c.lineTo(-8, 2.4 + Math.sin(t * 8 + i))
        c.lineTo(-8, -2.4 + Math.sin(t * 8 + i))
        c.closePath()
        c.fill()
        c.restore()
      }
    c.restore()
  }
  // Lanterns are projected from the chart anchors, independent of render resolution.
  if (model && (style === 'lantern' || (!options.preview && (game.round - 1) % 4 === 2))) {
    for (let i = 0; i < 2; i++) {
      const [x, y] = pixel(bay('pilot', i))
      const length = Math.min(h, w) * 0.257
      const top = y - Math.min(tall ? w * 0.13 : w * 0.061, h * 0.092)
      c.save()
      c.translate(x, top)
      c.rotate(((tall ? -1 : 1) * pi) / 2 + Math.sin(t * 0.457 + i * 3.23) * 1.17)
      const beam = c.createLinearGradient(0, 0, length, 0)
      beam.addColorStop(0, '#ffec97ad')
      beam.addColorStop(1, '#ffef9100')
      c.fillStyle = beam
      c.beginPath()
      c.moveTo(0, -1)
      c.lineTo(length, -length * 0.158)
      c.lineTo(length, length * 0.158)
      c.lineTo(0, 1)
      c.fill()
      c.shadowColor = '#ffab26'
      c.shadowBlur = 10
      dot(0, 0, 3, '#fffbc8')
      c.restore()
    }
  }
  if (!tall && w > 590) {
    const r = Math.min(w * 0.065, h * 0.097)
    c.save()
    c.translate(w * 0.096, h * 0.853)
    c.strokeStyle = '#e8e2c879'
    c.lineWidth = 1.18
    for (const v of [1, 0.886, 0.409]) {
      c.beginPath()
      c.arc(0, 0, r * v, 0, pi * 2)
      c.stroke()
    }
    for (let i = 0; i < 24; i++) {
      c.rotate(pi / 12)
      c.beginPath()
      c.moveTo(0, -r)
      c.lineTo(0, -r * 0.871)
      c.stroke()
      if (i % 3 !== 2) continue
      c.beginPath()
      c.moveTo(0, -r * (i % 2 ? 1.092 : 0.746))
      c.lineTo(-r * 0.201, 0)
      c.lineTo(r * 0.201, 0)
      c.closePath()
      c.fillStyle = '#fff9cb69'
      c.fill()
      c.lineTo(0, 0)
      c.lineTo(0, -r)
      c.stroke()
    }
    dot(0, 0, r * 0.107, '#f9e8b2')
    letter('N', 0, -r * 1.23, '#ffedc9', font)
    c.restore()
  }
  if (!options.preview)
    for (let i = 0; i < 3; i++) {
      const [x, y] = pixel(route(i, 0)),
        [a, b] = pixel(route(i, 13))
      c.beginPath()
      const [px, py] = pixel(points[i])
      const gap = Math.min(w * 0.069, h * 0.098)
      c.moveTo(x, y)
      if (points[i][2] === -1) c.lineTo(a, b)
      else if (tall) {
        c.lineTo(x, Math.min(y, py + gap))
        c.moveTo(x, Math.max(b, py - gap))
        c.lineTo(a, b)
      } else {
        c.lineTo(Math.max(x, px - gap), y)
        c.moveTo(Math.min(a, px + gap), y)
        c.lineTo(a, b)
      }
      c.lineWidth = 1
      c.strokeStyle = '#e8ffff70'
      c.setLineDash([4, 4])
      c.stroke()
      c.setLineDash([])
      for (let k = 0; k <= 13; k++) {
        const [u, v] = pixel(route(i, k))
        if (Math.hypot(u - px, v - py) < gap) continue
        dot(u, v, k === 13 ? 4 : 2.33, k === 13 ? '#f99b37' : '#e2f7dcbd', seaInk)
      }
      const drift = game.leg === 1 ? wind(game, i) : 0
      if (drift) {
        // Directional wakes stay on the affected lanes and out of the way of the hull.
        const progress = reduced() ? 0.5 : (t * 0.55) % 1
        const [sx, sy] = pixel(route(i, 9.5 + drift * (progress - 0.5) * 2))
        c.save()
        c.translate(sx, sy)
        if (tall) c.rotate(-pi / 2)
        if (drift < 0) c.rotate(pi)
        const accent = drift > 0 ? '#b9fff2' : '#ffca95'
        c.lineWidth = 2.5
        c.strokeStyle = accent
        c.shadowBlur = 3
        c.shadowColor = '#021822'
        for (let j = -1; j <= 1; j++) {
          c.globalAlpha = 0.82 - 0.22 * Math.abs(j)
          c.beginPath()
          c.moveTo(j * 8 - 3, -5)
          c.lineTo(j * 8 + 2, 0)
          c.lineTo(j * 8 - 3, 5)
          c.stroke()
        }
        c.restore()
        const [tx, ty] = pixel(route(i, 11.6))
        rect(tx, ty, 26, 16, seaInk, accent, 5)
        letter(drift > 0 ? '+1' : '−1', tx, ty, accent, 11)
      }
    }
  if (!options.preview)
    for (let i = 0; i <= 13; i++) {
      const pair = route(0, i)
      const [x, y] = pixel(tall ? [0.058, pair[1]] : [pair[0], 0.222])
      const radius = clamp((tall ? h * 0.0399 : w * 0.0493) * 0.37, 6, font * 0.786)
      dot(x, y, radius, i === 13 ? '#953d1e' : seaInk, i === 13 ? gold : '#c4f2d26e')
      letter(i, x, y, cream, Math.min(font, radius * 1.3))
    }
  // Sea birds are drawn in chart space to keep the wingbeat clear even on small screens.
  for (let i = 0; i < 4; i++) {
    const phase = t * 0.029 + i * 0.068
    const x = w * (1.05 - (phase % 1) * 1.14),
      y = h * (0.292 + i * 0.118) + Math.sin(t * 0.637 + i) * 13
    const wing = 4 * Math.sin(5 * t + i * 2)
    c.strokeStyle = '#fff7d5bb'
    c.lineWidth = 1.52
    c.beginPath()
    c.moveTo(x - 8, y - wing)
    c.quadraticCurveTo(x - 4, y - 3, x, y + 1)
    c.quadraticCurveTo(x + 3, y - 3, x + 8, y - wing)
    c.stroke()
  }
  if (options.preview && model) return
  for (const key of ['dock', 'repair']) {
    for (let i = 0; i < 3; i++) {
      const [x, y] = bay(key, i)
      const filled = game.boats.find((b) => b[key] === i)
      const label =
        (key === 'dock' ? '港' : '修') + 'ABC'[i] + (filled ? ' ' + GOODS[filled.good].name : '')
      const berthChoice = game.phase === 'plunder' && i === game.boats.filter((b) => b[key] != null).length
      const action = berthChoice ? (key === 'dock' ? 'send:0' : 'send:1') : key + ':' + i
      const details = (key === 'dock' ? DOCK : REPAIR)[i],
        bonus = premium(game, key)
      const at = pixel([
        x,
        y + (key === 'dock' && tall ? -0.061 : key === 'repair' && !tall ? 0.044 : 0.056),
      ])
      chip(
        at,
        label + (bonus && !filled ? ' +' + bonus : ''),
        action,
        game[key][i],
        filled ? GOODS[filled.good].color : '#e8b95c',
        filled ? '已停靠' : '收 ' + (details.pay + bonus),
      )
      const job = actions.find((a) => a.id === action)
      if (job)
        hit.push({
          x: x * w,
          y: y * h,
          w: Math.min(w * 0.133, 94),
          h: Math.min(h * 0.134, 105),
          action: job,
        })
    }
  }
  for (const id of ['insurance', 'pilot:0', 'pilot:1', 'pirate']) {
    const [key, ix] = id.split(':'),
      i = Number(ix || 0)
    const [x, y] = bay(key, i)
    const label =
      key === 'insurance' ? '保险' : key === 'pirate' ? '海盗' : (small ? '领' : '领航') + (i + 1)
    const seat = key === 'insurance' ? game.insurer : key === 'pirate' ? game.pirates[0] : game.pilots[i]
    chip(
      pixel([x, y + (tall ? 0.053 : 0.042)]),
      label,
      id,
      seat,
      key === 'pirate' ? '#ff9666' : '#fcd87c',
      null,
      true,
    )
    const act = actions.find((a) => a.id === id)
    if (act)
      hit.push({
        x: x * w,
        y: (y - 0.029) * h,
        w: Math.min((tall ? 0.19 : 0.121) * w, 148),
        h: 0.12 * h,
        action: act,
      })
    if (!options.preview && key === 'pirate' && game.pirates[1] != null) {
      const [u, v] = pixel([x + 0.043, y - 0.035])
      dot(u, v, 8, colors[game.pirates[1]], cream)
      letter(game.pirates[1] + 1, u, v, cream, 11)
    }
  }
  for (const [i, [u, v, velocity]] of points.entries()) {
    const [x, y] = pixel([u, v])
    const boat = game.boats[i],
      good = GOODS[boat?.good],
      color = good?.color || '#b0743b'
    const docked = velocity === -1
    if (!model) {
      c.save()
      c.translate(x, y)
      if (tall) c.rotate(-pi / 2)
      rect(0, 0, 64, 20, color, cream, 9)
      {
        c.shadowColor = '#0008'
        c.shadowBlur = 5
        c.shadowOffsetY = 4
        rect(0, 0, 61, 18, '#874725', '#ebbf6d')
        c.shadowBlur = 0
        c.shadowOffsetY = 0
        for (let j = -2; j < 3; j++) rect(j * 9, 0, 8, 15, j % 2 ? '#be8346' : '#da9b59', null, 1)
        rect(3, 0, 36, 13, color, null, 2)
        dot(17, 1, 5, '#925c32', '#ffe29c')
        for (const [j, seat] of (boat?.crew || []).entries()) {
          if (seat != null) dot(-8 + j * 7, 0, 3.3, colors[seat], cream)
        }
        const night = style === 'lantern'
        c.beginPath()
        c.moveTo(-15, -2)
        c.lineTo(-19, -27)
        c.lineTo(night ? -33 : 6, night ? -21 : -3)
        if (night) c.lineTo(-36, 0)
        c.closePath()
        c.fillStyle = night ? '#a12a28' : '#f7eed1'
        c.fill()
        c.lineWidth = 1.35
        c.strokeStyle = night ? '#ffc262' : style === 'jade' ? '#12665d' : '#896439'
        c.stroke()
        if (night) dot(-26, -13, 4, color, '#ffde7e')
        else if (style === 'classic') {
          c.beginPath()
          c.moveTo(-19, -27)
          c.lineTo(-7, -25)
          c.lineTo(-18, -20)
          c.closePath()
          c.fillStyle = color
          c.fill()
          c.stroke()
          for (const side of [-1, 1]) rect(7, side * 9, 28, 2, '#ffd985', null, 1)
        } else
          for (let k = 0; k < 3; k++) {
            c.fillStyle = '#198563'
            c.fillRect(-16, -18 + 5 * k, 5 + 5 * k, 2.6)
          }
      }
      if (style === 'lantern') {
        for (const i of [-1, 1]) dot(-19, i * 9, 4, '#fb6921', '#ffe168')
        rect(-19, 0, 11, 13, '#783049', '#ffbe4c')
      } else if (style === 'jade') {
        for (const i of [-1, 1]) {
          c.fillStyle = '#e2c379'
          c.fillRect(i * 16 - 1, -16, 2, 32)
          rect(0, i * 16, 48, 4, '#087864', cream, 2)
        }
      }
      c.restore()
    }
    if (options.preview) continue
    if (!boat) {
      chip([x, y + (tall ? -32 : 26)], '待装', null, null, color)
      continue
    }
    if (velocity > 0) {
      // White spray runs down both sides of the bow.
      const size = Math.min(w * (tall ? 0.184 : 0.147), h * 0.203)
      c.save()
      c.translate(x, y)
      if (tall) c.rotate(-pi / 2)
      for (let j = 0; j < 28; j++) {
        const p = (dt * 3.58 + j * 0.2373) % 1
        const side = j % 2 ? -1 : 1
        const lift = Math.sin(p * pi)
        c.globalAlpha = velocity * lift
        dot(
          size * (0.531 - p * 0.97),
          size * side * (0.054 + lift * (0.15 + j * 0.003) + p * 0.139),
          0.6 + lift * 1.37,
          '#f1fff4',
        )
      }
      c.restore()
    }
    const before = old?.boats[i]
    if (docked) {
      if (before && before.dock == null && before.repair == null) {
        const p = (dt - i * 0.044 - (game.event?.type === 'roll' ? 1.481 : 0.63)) / 0.61
        if (p >= 0 && p < 1) {
          c.save()
          c.globalAlpha = 1 - p
          for (let k = 0; k < 20; k++) {
            const angle = (pi * k) / 10,
              d = (0.48 + p) * (23 + (k % 4) * 6)
            dot(
              x + Math.cos(angle) * d,
              y + Math.sin(angle) * d * 0.641 - 17 * Math.sin(p * pi),
              2 + p,
              boat.dock != null ? gold : '#bcf6ff',
              cream,
            )
          }
          c.restore()
        }
      }
      continue
    }
    const draft = options.draft?.[i]
    const previewing = Number.isFinite(draft) && draft !== boat.pos
    if (previewing) {
      const [endX, endY] = pixel(route(i, clamp(draft, 0, 13)))
      const entering = draft >= 13
      const ring = font * 1.06
      c.save()
      c.beginPath()
      c.moveTo(x, y)
      c.lineTo(endX, endY)
      c.lineWidth = 4
      c.strokeStyle = '#1e290c99'
      c.stroke()
      c.setLineDash([5, 4])
      c.lineDashOffset = -t * 23
      c.lineWidth = 2.6
      c.strokeStyle = gold
      c.stroke()
      c.restore()
      dot(endX, endY, ring + 3 + Math.sin(t * 4), '#fcb93142', gold)
      dot(endX, endY, ring, entering ? '#ae341b' : dark, cream)
      letter(entering ? '港' : draft, endX, endY, gold, font * 1.16)
    }
    const qx = compact ? Math.min(x, w * (tall ? 0.705 : 0.668)) : x,
      qy =
        y +
        (tall
          ? (previewing && draft < boat.pos ? -1 : 1) * Math.min(h * 0.063, 50)
          : Math.min(h * 0.055, 34))
    const signing = game.phase === 'contract'
    const id = (signing ? 'contract:' : game.phase === 'board' ? 'board:' : 'boat:') + i
    const label = good.name + (boat.looted ? ' 遭劫' : (compact ? ' ' : ' · ') + boat.pos)
    chip([qx, qy], signing ? 'ABC'[i] + ' ' + good.name : label, id, null, color, null, true)
    const act = actions.find((a) => a.id === id)
    if (act) {
      hit.push({ x, y: y - h * 0.018, w: Math.min(w * 0.159, 153), h: h * 0.117, action: act })
    }
    const slots = good.fees.length
    for (let j = 0; j < slots; j++) {
      const boarding =
        game.phase === 'board' && boat.pos === 13 && game.variant && boat.crew.length === slots
      const stack = tall || small
      const cx = boarding
          ? x + (j - (slots - 1) / 2) * 22
          : stack
            ? Math.min(w - 7, x + (tall ? Math.min(w * 0.072, 37) : Math.min(h * 0.117, 64)))
            : x + (j - (slots - 1) / 2) * 12,
        cy = boarding
          ? y - Math.min(37, h * 0.058)
          : stack
            ? y - 8 + (j - (slots - 1) / 2) * 11
            : y - Math.min(h * 0.073, 56),
        seat = boat.crew[j]
      dot(cx, cy, 5.55, seat == null ? '#113337c4' : colors[seat], seat == null ? color : cream)
      if (seat != null) letter(seat + 1, cx, cy, seat === 2 ? dark : cream, 9)
      const replace = actions.find((a) => a.id === 'board:' + i + ':' + j)
      if (replace) {
        dot(cx, cy, hover === replace ? 12 : 10, colors[seat], hover === replace ? cream : gold)
        letter(seat + 1, cx, cy, seat === 2 ? dark : cream, 11)
        hit.push({ x: cx, y: cy, w: 22, h: 32, priority: 20000, action: replace })
      }
    }
    if (game.dice?.[i] && !previewing) {
      const roll = game.event?.type === 'roll' && dt < 0.658
      const face = roll ? 1 + (Math.floor(dt * 22 + i) % 6) : game.dice[i]
      const s = font * (roll ? 2.45 : 1.62)
      c.save()
      c.translate(
        x + (tall || small ? -1 : 1) * Math.min(tall ? w * 0.083 : w * 0.094, 106),
        y - (roll ? Math.sin((dt * pi) / 0.66) * 13 : 0),
      )
      c.rotate(roll ? dt * 13.25 : 0.081)
      rect(0, 2.2, s, s, '#351f17', null, s * 0.196)
      rect(0, 0, s, s, color, cream, s * 0.191)
      const p = s * 0.257,
        r = s * 0.079
      if (face % 2) dot(0, 0, r, cream)
      if (face >= 2) for (const k of [-1, 1]) dot(k * p, k * p, r, cream)
      if (face >= 4) for (const k of [-1, 1]) dot(k * p, -k * p, r, cream)
      if (face === 6) for (const k of [-1, 1]) dot(k * p, 0, r, cream)
      c.restore()
    }
  }
  if (game.event?.type === 'pay' && dt < 1.37) {
    for (const [i, n] of game.ledger.entries()) {
      if (n <= 0) continue
      const x = (w * (i + 0.5)) / game.ledger.length
      const p = clamp((dt - i * 0.053) / 1.11)
      const y = h * (0.58 - p * 0.22)
      c.save()
      c.globalAlpha = Math.min(1, Math.sin(pi * p) * 3)
      for (let k = 0; k < 10; k++) {
        const q = clamp(p * 1.31 - k * 0.033)
        const a = x + Math.sin(k * 19.13) * q * font * 2.86
        const b = y + q * 61 - Math.sin(q * pi) * (27 + 4 * (k % 5))
        c.save()
        c.translate(a, b)
        c.scale(0.21 + 0.79 * Math.abs(Math.cos(p * 8 + k)), 1)
        dot(0, 0, 6.9, gold, '#78471a')
        dot(0, 0, 5, '#dd8632', cream)
        c.restore()
      }
      rect(x, y, font * 4.72, font * 2.18, dark, gold)
      dot(x - font * 1.45, y, font * 0.67, colors[i], cream)
      letter(i + 1, x - font * 1.45, y, i === 2 ? dark : cream, font * 0.86)
      letter('+' + n, x + font * 0.45, y, gold, font * 1.19)
      c.restore()
    }
  }
  if (['place', 'board'].includes(game.event?.type) && dt < 0.62) {
    const a = game.event
    const arc = Math.sin((pi * dt) / 0.62)
    let target
    if (old) {
      for (const [i, b] of game.boats.entries())
        if (b.crew.some((v, j) => v !== old.boats[i].crew[j])) target = points[i]
      for (const [key, group] of [
        ['dock', 'dock'],
        ['repair', 'repair'],
        ['pirate', 'pirates'],
        ['pilot', 'pilots'],
      ]) {
        const i = game[group].findIndex((v, j) => v != null && old[group][j] == null)
        if (i >= 0) target = bay(key, i)
      }
      if (game.insurer !== old.insurer) target = bay('insurance')
    }
    if (!target) return
    const p = ease(dt / 0.62)
    const [ox, oy] = a.type === 'board' ? bay('pirate', 0) : [0.5, 0.52]
    const x = w * (ox + (target[0] - ox) * p),
      y = h * (oy + (target[1] - oy) * p) - arc * 69
    c.globalAlpha = Math.min(1, arc * 1.69)
    dot(x, y + arc * 69, 10, '#08171355')
    dot(x, y, 13 + 6 * arc, colors[a.seat], cream)
    letter(a.seat + 1, x, y, cream, 16)
    c.globalAlpha = 1
  }
}

// Keep the same chart geometry and hit regions when the browser cannot create a WebGL context.
function paperChart(c, w, h, { bay, tall }, pixel, t, style) {
  const water = c.createLinearGradient(0, h, w, 0)
  const stops =
    style === 'lantern'
      ? ['#080f32', '#253870', '#df743c']
      : style === 'jade'
        ? ['#046877', '#31bd94', '#ade7ab']
        : ['#185962', '#168383', '#5cbcb3']
  water.addColorStop(0, stops[0])
  water.addColorStop(0.73, stops[1])
  water.addColorStop(1, stops[2])
  c.fillStyle = water
  c.fillRect(0, 0, w, h)
  c.strokeStyle = '#c5ead736'
  for (let k = 0; k < 330; k++) {
    const x = w * ((k * 0.676131) % 1) + 7 * Math.sin(t * 0.86 + k)
    const y = h * ((k * 0.156132) % 1)
    c.beginPath()
    c.moveTo(x - 5, y)
    c.quadraticCurveTo(x, y + 2, x + 4, y - 0.53)
    c.stroke()
  }
  c.fillStyle = style === 'lantern' ? '#663549' : style === 'jade' ? '#f6d590' : '#dca864'
  if (tall) c.fillRect(0, 0, w, h * 0.085)
  else c.fillRect(w * 0.92, 0, w * 0.08, h)
  if (style !== 'classic')
    for (let j = 0; j < 16; j++) {
      const u = (j + 0.5) / 16
      c.save()
      c.translate(w * (tall ? u : 0.958), h * (tall ? 0.042 : u))
      if (style === 'lantern') {
        c.shadowBlur = 15
        c.shadowColor = '#ff8e0a'
        c.fillStyle = '#ff691b'
        c.beginPath()
        c.ellipse(0, 0, 7, 9, 0, 0, pi * 2)
        c.fill()
        c.fillStyle = '#ffde75'
        c.fillRect(-7, -2, 14, 4)
      } else {
        for (let i = 0; i < 6; i++) {
          c.rotate(pi / 3)
          c.fillStyle = i % 2 ? '#027961' : '#3da03c'
          c.beginPath()
          c.ellipse(9, 0, 13, 4, 0.21, 0, pi * 2)
          c.fill()
        }
      }
      c.restore()
    }
  for (let i = 0; i < 3; i++) {
    for (const key of ['dock', 'repair']) {
      const [x, y] = pixel(bay(key, i))
      const top = tall && key === 'dock'
      c.save()
      c.translate(x, y)
      if (!top && (tall || key === 'dock')) c.rotate(-pi / 2)
      for (let j = -3; j <= 4; j++) {
        c.fillStyle = j % 2 ? '#ac6e38' : '#cb9456'
        c.fillRect(-24, j * 7, 48, 6.4)
      }
      c.restore()
    }
  }
  for (const key of ['insurance', 'pilot', 'pilot2', 'pirate']) {
    const [x, y] = pixel(key === 'pilot2' ? bay('pilot', 1) : bay(key, 0))
    c.beginPath()
    c.ellipse(x, y - 7, 27, 16, 0, 0, 2 * pi)
    c.fillStyle = key === 'pirate' ? '#42271a' : '#e3bd74'
    c.fill()
    c.fillStyle = key === 'pirate' ? '#1c1a14' : '#a44223'
    c.fillRect(x - 9, y - 29, 18, 21)
    c.fillStyle = cream
    c.fillRect(x - 8, y - 21, 16, 5)
  }
}
