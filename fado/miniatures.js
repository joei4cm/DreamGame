import { localized } from '../languages/display.js'
import { loja, wavePaving, setting, tile } from './lisboa.js'
import { casting } from './performance.js'
import { phrase } from './audio.js'
import { coats as colors, visitors as guestColors } from './board-art.js'
import { terrace, auditorium } from './festival.js'
import * as T from 'three'
import { group, box, oval, bar, batch, brass, ivory, wood, black, pi } from './models.js'
import { house, areas, tuning, shades, instruments } from './balance.js'
import { results, dinner } from './rules.js'

const glow = new T.MeshBasicMaterial({ color: 0xffda89 })
function plaque(parent, x, y, z, w, h) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = Math.round((512 * h) / w)
  const ink = c.getContext('2d')
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  const mesh = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map, toneMapped: false }))
  mesh.position.set(x, y, z)
  parent.add(mesh)
  let previous
  return (msg, lit = false) => {
    const key = msg + lit
    if (previous === key) return
    previous = key
    ink.fillStyle = lit ? '#ffcb75' : '#14253b'
    ink.fillRect(0, 0, c.width, c.height)
    ink.strokeStyle = '#d09b50'
    ink.lineWidth = 10
    ink.strokeRect(4, 4, c.width - 8, c.height - 8)
    ink.fillStyle = lit ? '#471922' : '#ffedc8'
    ink.textAlign = 'center'
    ink.textBaseline = 'middle'
    const lines = msg.split('|'),
      size = Math.round((c.height / (lines.length + 0.33)) * 0.83)
    ink.font = 'bold ' + size + 'px system-ui,sans-serif'
    lines.forEach((s, i) => ink.fillText(localized(s), 256, (c.height * (i + 0.5)) / lines.length, 475))
    map.needsUpdate = true
  }
}
function figure(p, x, z, c) {
  const f = group(p, x, 0, z)
  const shirt = oval(f, c, 0, 0.26, 0, 0.149, 0.21, 0.129)
  oval(f, 0xe49b65, 0, 0.55, 0, 0.145, 0.153, 0.14)
  oval(f, black, 0, 0.63, -0.014, 0.153, 0.102, 0.151)
  for (const side of [-1, 1]) {
    bar(f, black, 0.07 * side, 0.1, 0, 0.047, 0.19)
    oval(f, black, side * 0.061, 0.55, 0.129, 0.017, 0.019, 0.014)
  }
  return {
    f,
    paint(c) {
      if (shirt.material.color.getHex() !== c) {
        if (!shirt.userData.own) {
          shirt.material = shirt.material.clone()
          shirt.userData.own = true
        }
        shirt.material.color.setHex(c)
      }
    },
  }
}
function pavement(p) {
  box(p, 0x373c56, 0, -0.23, 0, 11.48, 0.41, 7.38)
  box(p, brass, 0, -0.38, 0, 11.57, 0.085, 7.46)
  for (let i = 0; i < 22; i++)
    for (let j = 0; j < 14; j++) {
      const shade = [0x78635b, 0x6e6063, 0x948072][(i + j * 2) % 3]
      box(p, shade, (i - 10.5) * 0.52, -0.039, (j - 6.5) * 0.522, 0.5, 0.081, 0.503)
    }
}
function buildTown() {
  const world = new T.Group(),
    land = group(world),
    houses = [],
    targets = []
  box(land, 0x46445c, 0, -0.23, 0, 11.48, 0.38, 7.38)
  box(land, wavePaving(), 0, -0.024, 0, 11.48, 0.049, 7.38)
  for (let n = 0; n < 8; n++) {
    const i = [0, 1, 4, 7, 2, 3, 5, 6][n],
      x = ((n % 4) - 1.5) * 2.68,
      z = n < 4 ? -2.41 : 0.96,
      y = n < 4 ? 1.24 : 0
    const p = group(land, x, y, z)
    if (y) box(p, 0x7b5141, 0, -0.63, 0, 2.67, 1.26, 2.29)
    loja(p, i, glow)
    if (i >= 5 && i < 7) {
      box(p, brass, 0, 1.575, 0.86, 2.28, 0.76, 0.17)
    }
    if (i === 4)
      for (let a = -4; a <= 4; a++) box(p, a % 2 ? black : ivory, a * 0.19, 2.01, 0.58, 0.17, 0.12, 0.32)
    if (i === 2 || i === 3)
      for (const s of [-1, 1]) {
        bar(p, 0x60311b, 0.83 * s, 0.35, 1.45, 0.062, 0.72)
        oval(p, 0x28805d, 0.83 * s, 0.823, 1.45, 0.26, 0.381, 0.26)
      }
    const target = new T.Mesh(new T.BoxGeometry(2.57, 2.94, 2.25))
    target.position.set(x, y + 1.46, z + 0.14)
    target.updateMatrixWorld()
    target.userData.id = i
    targets.push(target)
    const label = plaque(world, x, y + 1.56, z + 1.004, 2.1, 0.66)
    const workers = Array.from({ length: 4 }, (_, j) => {
      const man = figure(world, x - 0.54 + j * 0.36, z + 1.43, colors[0])
      man.f.position.y = y
      return man
    })
    houses[i] = { label, workers }
  }
  for (const z of [2.91, 3.33]) box(land, brass, 0, 0.036, z, 11.45, 0.028, 0.036)
  for (const x of [-5.31, 5.31]) {
    bar(land, black, x, 0.89, 2.68, 0.052, 1.78)
    bar(land, brass, x, 0.22, 2.68, 0.119, 0.42)
    oval(land, glow, x, 1.86, 2.68, 0.19, 0.226, 0.19)
    bar(land, black, x, 2.09, 2.68, 0.213, 0.09)
  }
  const upper = terrace(world, land, plaque, figure, targets)
  batch(land)
  const tram = group(world, 0, 0, 3.12)
  box(tram, 0xffaf0b, 0, 0.375, 0, 1.61, 0.52, 0.53)
  box(tram, ivory, 0, 0.66, 0, 1.68, 0.39, 0.58)
  for (let j = -2; j <= 2; j++) box(tram, 0x203757, j * 0.308, 0.678, 0, 0.24, 0.28, 0.615)
  box(tram, 0x46242a, 0, 0.92, 0, 1.77, 0.117, 0.65)
  box(tram, ivory, 0, 1.002, 0, 1.368, 0.104, 0.55)
  box(tram, black, -0.356, 1.136, 0, 0.923, 0.026, 0.029, -0.224)
  box(tram, brass, 0, 0.399, 0.291, 1.61, 0.061, 0.051)
  for (const side of [-1, 1]) {
    oval(tram, glow, side * 0.82, 0.31, 0, 0.049, 0.087, 0.08)
    for (const z of [-0.24, 0.24]) oval(tram, black, side * 0.53, 0.14, z, 0.126, 0.126, 0.079)
  }
  return {
    world,
    animate(t, elapsed, ms, reduced) {
      upper.animate(t)
      tram.position.x = Math.sin(t * 0.25) * 4.16
      for (const h of houses)
        for (const { f } of h.workers)
          if (f.visible) {
            const u = reduced ? 1 : Math.min(1, Math.max(0, (ms - (f.userData.enter ?? 0)) / 500))
            f.rotation.z = 0.085 * Math.sin(t * 2.2 + f.position.x)
            f.position.z = (f.position.y > 1 ? -2.41 : 0.96) + 1.43 + (1 - u) * 0.77
          }
    },
    update(g, p, ready, night) {
      upper.set(night)
      houses.forEach(({ label, workers }, i) => {
        const r = i === 7 ? 7 + p.id : i
        label(i === 7 ? house(g, p.id) + '餐厅' : areas[i], ready.includes(r))
        workers.forEach(({ f, paint }, j) => {
          const worker = g.board[r][j]
          if (worker && !f.visible) f.userData.enter = performance.now()
          f.visible = !!worker
          if (worker) {
            paint(colors[g.ps[worker.owner].color ?? worker.owner])
            f.scale.setScalar(worker.role === 'assistant' ? 0.63 : 1)
          }
        })
      })
    },
    hit(ray, p) {
      const i = ray.intersectObjects(targets, false)[0]?.object.userData.id
      return i === 7 ? 7 + p.id : i
    },
  }
}
function dining() {
  const world = new T.Group(),
    land = group(world)
  pavement(land)
  box(land, tile(26, 5), 0, 1, -3.49, 11.44, 2, 0.25)
  for (const x of [-4.5, -1.5, 1.5, 4.5]) {
    box(land, wood, x, 0.86, -3.31, 2.76, 1.54, 0.15)
    for (let j = -3; j <= 3; j++) {
      const pos = x + j * 0.35
      bar(land, j % 2 ? 0x184335 : 0x883242, pos, 1.28, -3.12, 0.135, 0.52)
      bar(land, brass, pos, 1.61, -3.12, 0.055, 0.18)
      bar(land, ivory, pos, 1.28, -3.12, 0.138, 0.17)
    }
  }
  const tables = []
  for (let i = 0; i < 4; i++) {
    const x = (i % 2 ? 1 : -1) * 2.63,
      z = i < 2 ? -1.49 : 1.92,
      t = group(land, x, 0, z)
    const n = tuning.tables[i] || 2
    if (i < 3) {
      bar(t, wood, 0, 0.37, 0, 0.18, 0.74)
      bar(t, brass, 0, 0.72, 0, 1.16, 0.12)
      bar(t, 0x923044, 0, 0.8, 0, 1.12, 0.088)
      bar(t, ivory, 0, 1, 0, 0.083, 0.34)
      oval(t, glow, 0, 1.24, 0, 0.072, 0.12, 0.072)
    } else {
      box(t, wood, 0, 0.46, 0, 3.3, 0.9, 0.84)
      box(t, brass, 0, 0.92, 0, 3.4, 0.084, 0.93)
    }
    const patrons = Array.from({ length: n }, (_, j) => {
      const a = (j / n + 0.25) * pi * 2,
        dx = Math.sin(a),
        dz = Math.cos(a)
      const sx = i < 3 ? dx * 1.37 : dx * 0.79,
        sz = i < 3 ? dz * 1.37 : 0.74
      bar(t, wood, sx, 0.22, sz, 0.32, 0.445)
      bar(t, 0x246459, sx, 0.46, sz, 0.32, 0.05)
      setting(t, dx * 0.719, i < 3 ? 0.865 : 0.99, dz * 0.719, j)
      const guest = figure(world, x + sx, z + sz, black)
      guest.f.scale.setScalar(1.65)
      guest.f.position.y = 0.43
      guest.f.rotation.y = Math.atan2(-sx, -sz)
      return guest
    })
    const sign = plaque(world, x, 1.69, z, 2.77, 0.61)
    world.children.at(-1).rotation.x = -0.55
    // A stack per paying seat. The coins leave the table as soon as the
    // restaurant collects, even while the audience is still applauding.
    const coins =
      i === 3
        ? []
        : Array.from({ length: n }, (_, j) => {
            const pile = group(world, x + (j - (n - 1) / 2) * 0.37, 0.87, z + 0.38)
            return Array.from({ length: 3 }, (_, level) => {
              const coin = group(pile, 0, 0.074 * level, 0)
              bar(coin, 0xb26614, 0, 0, 0, 0.185, 0.067)
              bar(coin, 0xffdb54, 0, 0.038, 0, 0.183, 0.026)
              bar(coin, 0xf5a421, 0, 0.056, 0, 0.126, 0.022)
              box(coin, 0xffec89, 0, 0.073, 0, 0.045, 0.025, 0.167)
              return coin
            })
          })
    tables.push({ patrons, sign, coins })
  }
  batch(land)
  return {
    world,
    hit(ray) {
      const pt = ray.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), -0.92), new T.Vector3())
      if (pt && Math.abs(pt.x) < 5.2 && Math.abs(pt.z) < 3.75)
        return 'table:' + ((pt.z > 0.2 ? 2 : 0) + (pt.x > 0 ? 1 : 0))
    },
    animate(t) {
      for (const { patrons } of tables)
        for (const { f } of patrons)
          if (f.visible) f.rotation.z = 0.07 * Math.sin(2.81 * t + f.position.x)
    },
    update(g, p) {
      const { paid, rate } = dinner(g, p)
      tables.forEach(({ patrons, sign, coins }, i) => {
        const a =
          i === 3 ? p.bar : p.criticAt === i ? [3] : p.tables.find((s) => s.table === i)?.people || []
        const amount = i === 3 || p.criticAt === i ? 0 : a.length * rate
        coins.forEach((stack, j) =>
          stack.forEach((coin, k) => (coin.visible = !!amount && !paid && j < a.length && k < rate)),
        )
        sign(
          (i === 3 ? '吧台' : tuning.tables[i] + '人桌') +
            ' · ' +
            (i === 2 && p.track < 5
              ? '待解锁'
              : amount
                ? (paid ? '已收' : '待收') + amount + '元'
                : a.map((c) => shades[c] || '评').join('') || '空'),
          !!a.length,
        )
        patrons.forEach(({ f, paint }, j) => {
          f.visible = j < a.length
          if (f.visible) paint(guestColors[a[j]])
        })
      })
    },
  }
}
function podium() {
  const world = new T.Group(),
    base = group(world)
  pavement(base)
  for (let i = -10; i <= 10; i++) {
    bar(base, i % 2 ? 0x59172d : 0x98223a, i * 0.52, 2, -3, 0.36, 4.5)
    oval(base, glow, i * 0.52, 4, -2.64, 0.105, 0.102, 0.1)
  }
  batch(base)
  const blocks = colors.map((c) => {
    const part = group(world)
    box(part, c, 0, 1, 0, 2.42, 2, 2.15)
    for (const y of [0.1, 2]) box(part, brass, 0, y, 0, 2.49, 0.117, 2.2)
    const label = plaque(part, 0, 1.09, 1.101, 2.29, 1.65)
    const face = part.children.at(-1)
    const trophy = group(world)
    bar(trophy, brass, 0, 0.3, 0, 0.105, 0.6)
    bar(trophy, brass, 0, 0.065, 0, 0.39, 0.13)
    oval(trophy, brass, 0, 0.76, 0, 0.42, 0.421, 0.42)
    bar(trophy, brass, 0, 0.966, 0, 0.455, 0.094)
    for (const s of [-1, 1]) {
      const ring = new T.Mesh(new T.TorusGeometry(0.217, 0.045, 8, 20), trophy.children[0].material)
      ring.position.set(s * 0.396, 0.766, 0)
      trophy.add(ring)
    }
    return { part, label, face, trophy, height: 0 }
  })
  return {
    world,
    update(g) {
      blocks.forEach((b) => (b.part.visible = b.trophy.visible = false))
      const rows = results(g)
      rows.forEach(({ id, total, win }, i) => {
        const b = blocks[g.ps[id].color ?? id],
          x =
            ([
              [1, 0],
              [1, 0, 2],
              [1, 2, 0, 3],
            ][rows.length - 2][i] -
              (rows.length - 1) / 2) *
            2.68
        b.height = win ? 3.52 : 3.1 - i * 0.415
        b.part.visible = b.trophy.visible = true
        b.part.position.x = b.trophy.position.x = x
        b.trophy.scale.setScalar(win ? 1.12 : 0.78)
        b.face.scale.y = 1.98 / b.height
        b.label(
          (win ? '首位 ' : i + 1 + ' · ') +
            house(g, id) +
            '|' +
            total +
            ' 分 · ' +
            g.ps[id].stars.length +
            '★',
          win,
        )
      })
    },
    animate(t, elapsed) {
      for (const b of blocks)
        if (b.part.visible) {
          const h = b.height * (1 - (1 - Math.min(1, elapsed * 1.55)) ** 3)
          b.part.scale.y = h / 2
          b.trophy.position.y = h + 0.08
          b.trophy.rotation.y = Math.sin(t * 1.4) * 0.34
        }
    },
  }
}
function billboards(portrait) {
  const world = new T.Group(),
    base = group(world)
  pavement(base)
  const { book, trio } = casting(world, portrait)
  const signs = colors.slice(0, 3).map((c, i) => {
    const x = (i - 1) * 3.75
    const p = group(base, x, 0, -0.56)
    box(p, c, 0, 3, 0, 3.56, 6, 0.57)
    for (const side of [-1, 1]) {
      box(p, brass, side * 1.716, 3, 0.32, 0.104, 6, 0.08)
      for (let y = 0.24; y < 6; y += 0.3) oval(p, glow, 1.55 * side, y, 0.41, 0.075, 0.075, 0.062)
    }
    for (const y of [0.09, 4.92, 5.93]) box(p, brass, 0, y, 0.39, 3.52, 0.088, 0.08)
    const who = plaque(world, x, 5.45, -0.1, 3.05, 0.79)
    const awards = plaque(world, x, 1.45, 0.02, 2.96, 0.6)
    const name = plaque(world, x, 0.76, 0.02, 3.14, 0.55)
    const chips = colors.map((color, j) => {
      const blocks = []
      for (let k = 0; k < 8; k++)
        blocks.push(box(world, color, x + (j - 1.5) * 0.76, 0.12 + k * 0.195, 1.52, 0.571, 0.18, 0.46))
      return blocks
    })
    return { who, awards, name, x, chips }
  })
  batch(base)
  return {
    world,
    update(g) {
      book(g.bill)
      signs.forEach(({ who, awards, name, x, chips }, i) => {
        const m = g.bill[i],
          artist = trio[i]
        who(instruments[i], !!m)
        name(m ? m.name + ' · ' + m.fame + '级' : '等待登榜')
        awards(g.awards[i].join(' / ') + ' 分', true)
        artist.root.scale.setScalar(m ? 1 : 0.8)
        artist.root.position.set(x, 2.06, m ? 0.55 : 0.3)
        chips.forEach((stack, j) =>
          stack.forEach(
            (b, k) => (b.visible = k < (g.ads[i][g.ps.findIndex((q) => (q.color ?? q.id) === j)] ?? 0)),
          ),
        )
      })
    },
    animate(t) {
      trio.forEach((artist, i) => {
        artist.root.rotation.y = Math.sin(t + i) * 0.21
        artist.arm.rotation.z = Math.sin(phrase(t).count * Math.PI) * 0.15
      })
    },
  }
}
// Use scissored viewports with one WebGL context so a single touch
// coordinate system and the same model state serve all screen sizes.
export function miniatures(canvas, onPick, portrait) {
  const cache = {},
    views = {
      street: buildTown,
      dining,
      rank: podium,
      bill: () => billboards(portrait),
      theatre: () => auditorium(new T.Group(), portrait, figure),
    }
  const scene = new T.Scene()
  const sun = new T.DirectionalLight(0xffe3ae, 2.25)
  sun.position.set(-5, 12, 6)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.bias = -0.0005
  scene.background = new T.Color(0x0b1728)
  scene.add(new T.HemisphereLight(0xffdfbf, 0x9287cd, 1.65), sun)
  let panes = [],
    mode,
    started,
    player,
    start
  canvas.addEventListener('pointerdown', (e) => (start = [e.clientX, e.clientY]))
  canvas.addEventListener('pointerup', (e) => {
    if (!start || Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 9) return
    const rect = canvas.getBoundingClientRect(),
      x = e.clientX - rect.left,
      y = rect.bottom - e.clientY
    const pane = panes.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h)
    if (!pane) return
    if (pane.id === 'rank' && mode === 'district') {
      onPick('rank')
      return
    }
    if (!pane.model.hit) return
    const ray = new T.Raycaster()
    ray.setFromCamera(
      new T.Vector2(((x - pane.x) * 2) / pane.w - 1, ((y - pane.y) * 2) / pane.h - 1),
      pane.camera,
    )
    onPick(pane.model.hit(ray, player))
  })
  return {
    show(id, g, p, ready, night) {
      if (mode !== id) {
        mode = id
        panes = (mode === 'district' ? ['street', 'dining', 'rank'] : id ? [id] : []).map((k) => ({
          id: k,
          model: (cache[k] ??= views[k]()),
          camera: new T.OrthographicCamera(-6, 6, 4, -4, 0.1, 100),
        }))
        started = performance.now()
      }
      player = p
      for (const pane of panes) pane.model.update(g, p, ready, night)
    },
    render(renderer, aspect, t, drag, ms, reduced, active) {
      if (!panes.length) return false
      const w = canvas.clientWidth,
        h = canvas.clientHeight,
        cut = Math.round(w * 0.626),
        split = Math.round(h * 0.475)
      renderer.setScissorTest(true)
      for (const [i, pane] of panes.entries()) {
        const { id, model, camera } = pane
        const [x, y, width, height] =
          mode !== 'district'
            ? [0, 0, w, h]
            : [
                [0, 0, cut, h],
                [cut, split, w - cut, h - split],
                [cut, 0, w - cut, split],
              ][i]
        Object.assign(pane, { x, y, w: width, h: height })
        renderer.setScissor(x, y, width, height)
        renderer.setViewport(x, y, width, height)
        const [angle, target, extent, span] = {
          street: [0.54, 3.29, 11.56, 12.34],
          dining: [1.02, 0.6, 7.87, 11.94],
          rank: [0.34, 2.19, 7.32, 11.82],
          bill: [0.24, 2.93, 7.35, 11.9],
          theatre: [0.255, 2.14, 6.3, 11.7],
        }[id]
        const ratio = width / height
        const a = drag * 0.52 + 0.061 * Math.sin(t * 0.41)
        const half = (Math.max(extent, span / ratio) / 2) * (1 + Math.abs(a) * 0.28)
        camera.left = -half * ratio
        camera.right = half * ratio
        camera.top = half
        camera.bottom = -half
        const r = 18 * Math.cos(angle)
        camera.position.set(Math.sin(a) * r, target + 18 * Math.sin(angle), Math.cos(a) * r)
        camera.lookAt(0, target, 0)
        camera.updateProjectionMatrix()
        model.animate?.(t, reduced ? 1 : Math.max(0, (ms - started) / 1000), ms, reduced, active)
        scene.add(model.world)
        renderer.render(scene, camera)
        scene.remove(model.world)
      }
      renderer.setScissorTest(false)
      renderer.setViewport(0, 0, w, h)
      return true
    },
  }
}
