import {
  alfamaSVG,
  districts,
  artistSlot,
  sheet,
  boardPoint,
  townProjection,
  printPoint,
} from './district-vector.js'
import * as T from 'three'
import { atelier, coats, visitors } from './board-art.js'
import { layout, drop, party, motionPath } from './gestures.js'
import { phrase } from './audio.js'
import { printBoard, liveStreet, stations } from './illumination.js'
import { note, destination } from './pieces.js'
import { price, fame } from './rules.js'
import { instruments, shades } from './balance.js'
import { tuning } from './balance.js'
import { group, bar, brass } from './models.js'

const sine = 0.64,
  cosine = Math.sqrt(1 - sine * sine)
const rows = [-2.93, -0.026, 2.94]
const slot = (i, n) => 11.54 * ((i + 0.5) / n - 0.5)
const at = (obj, x, d, s = 1, y = 0) => {
  obj.position.set(x, y, (d + cosine * y) / sine)
  obj.scale.setScalar(s)
  return obj
}
export function tabletop(canvas, portrait, commit, notify, wake, slow) {
  const art = atelier(portrait),
    world = new T.Scene(),
    camera = new T.OrthographicCamera(-6, 6, 5, -5, 0.1, 100)
  const key = new T.DirectionalLight(0xffd9a6, 2.45)
  key.position.set(-4, 10, 4)
  key.castShadow = !slow
  Object.assign(key.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 })
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.bias = -0.00038
  world.add(key, new T.HemisphereLight(0xfff2df, 0xcd9693, 1.55))
  world.background = new T.Color(0x101e29)
  camera.position.set(0, 22 * sine, 22 * cosine)
  camera.lookAt(0, 0, 0)
  const surface = group(world),
    hud = document.createElement('div')
  hud.id = 'table-labels'
  document.body.append(hud)
  const ink = document.createElement('canvas')
  ink.className = 'street-ink'
  ink.setAttribute('aria-hidden', 'true')
  let inkRequest,
    lastInk = -Infinity,
    night = 0,
    music = false
  function animateInk(ms) {
    if (!ink.isConnected || document.hidden || !plan || plan.kind !== 'town') return
    if (ms - lastInk < (slow ? 110 : 65)) return
    lastInk = ms
    const t = reduced.matches ? 0 : ms / 1000
    const frame = music && !reduced.matches ? phrase(t) : { count: 0, voice: 0 }
    liveStreet(ink, plan.g, t, frame, night)
  }
  function inkClock(ms) {
    if (!ink.isConnected) return
    animateInk(ms)
    if (!reduced.matches) inkRequest = requestAnimationFrame(inkClock)
  }
  const paper = document.createElement('canvas')
  paper.width = sheet.width * 2
  paper.height = sheet.height * 2
  const map = new T.CanvasTexture(paper)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const board = new T.Mesh(
    new T.PlaneGeometry(sheet.span, sheet.rise / sine),
    new T.MeshBasicMaterial({ map, toneMapped: false }),
  )
  board.rotation.x = -Math.PI / 2
  board.position.set(0, 0.118, (-1.1 + 0.118 * cosine) / sine)
  const plate = new Image()
  function printTown() {
    if (!plate.naturalWidth || plan?.kind !== 'town') return
    printBoard(paper, plan.g, plate)
    map.needsUpdate = true
    wake()
  }
  plate.onload = printTown
  plate.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(alfamaSVG())
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let landing,
    plan,
    enabled,
    selected = [],
    hand,
    flight,
    unit = 1,
    horizontal = 1,
    revision = -1
  function resize() {
    const { left, top, width: w, height: h } = canvas.getBoundingClientRect()
    if (!w || !h) return
    const town = plan?.kind === 'town'
    const view = town ? townProjection(w, h) : null
    unit = view?.unit ?? Math.min(w / 12.52, h / 9.78)
    horizontal = view?.horizontal ?? Math.min(w / 12.52, unit * 1.6)
    const cx = view?.cx ?? 0,
      cy = view?.cy ?? 0
    if (town && plan.side !== view.side && plan.pieces[0]?.model) {
      plan.side = view.side
      plan.base.visible = !view.side
      plan.rack.visible = view.side
      for (const p of plan.pieces) {
        p.x = view.side ? 7.59 : slot(p.id, 3)
        p.d = view.side ? -3.53 + p.id * 2.43 : 3.48
        p.width = view.side ? 2.5 : 11.54 / 3
        p.badge.style.left = 'calc(' + p.x + 'em * var(--spread))'
        p.badge.style.top = p.d + p.caption + 'em'
      }
      paint()
    }
    Object.assign(camera, {
      left: cx - w / (2 * horizontal),
      right: cx + w / (2 * horizontal),
      top: -cy + h / (2 * unit),
      bottom: -cy - h / (2 * unit),
    })
    camera.updateProjectionMatrix()
    hud.style.setProperty('--spread', horizontal / unit)
    if (ink.isConnected) {
      const dpi = Math.min(2, devicePixelRatio * 1.22, (sheet.height * 2) / (unit * sheet.rise))
      const w = Math.round(horizontal * sheet.span * dpi)
      const h = Math.round(unit * sheet.rise * dpi)
      if (ink.width !== w || ink.height !== h) {
        ink.width = w
        ink.height = h
        lastInk = -Infinity
        animateInk(performance.now())
      }
    }
    Object.assign(hud.style, {
      left: left + w / 2 - cx * horizontal + 'px',
      top: top + h / 2 - cy * unit + 'px',
      fontSize: unit + 'px',
    })
  }
  function badge(item, html, style = '') {
    const e = document.createElement('span')
    e.className = 'engraved ' + style
    e.dataset.key = item.key || 'target' + item.id
    e.style.left = 'calc(' + item.x + 'em * var(--spread))'
    e.style.top = item.d + (item.caption ?? 1.025) + 'em'
    e.innerHTML = '<strong>' + html + '</strong>'
    hud.append(e)
    item.badge = e
  }
  function paint() {
    if (!plan) return
    for (const p of plan.pieces) {
      const chosen = selected.includes(p)
      p.badge.classList.toggle('chosen', chosen)
      if (!hand?.moved) p.model.rotation.z = 0
      p.badge.classList.toggle('locked', !p.enabled)
      if (!hand?.moved)
        at(
          p.model,
          p.x,
          p.d + 0.464 - (chosen ? 0.18 : 0),
          p.scale * (chosen ? 1.08 : 1),
          chosen ? 0.28 : 0.128,
        )
    }
    for (const t of plan.targets) {
      const valid =
        !!drop(plan, selected, t.id) ||
        (!selected.length && plan.pieces.some((p) => p.enabled && drop(plan, [p], t.id)))
      t.badge.classList.toggle('ready', valid)
      t.badge.classList.toggle('aim', valid && hand?.over === t)
      t.badge.classList.toggle('locked', !valid && selected.length > 0)
      t.ring.visible = valid
      t.ring.scale.setScalar(hand?.over === t ? 1.12 : 1)
    }
    wake()
  }
  function chair(t, i) {
    const angle = (i * 2 * Math.PI) / (t.id + 2) + 0.16
    return {
      x: t.x + (1.208 * Math.cos(angle) * unit) / horizontal,
      d: t.d + 0.075 + 0.77 * Math.sin(angle),
    }
  }
  function construct(next) {
    plan = next
    selected = []
    hand = null
    surface.clear()
    cancelAnimationFrame(inkRequest)
    hud.replaceChildren()
    if (!plan) return
    const { kind, pieces, targets, g, p } = plan
    plan.base = art.room(surface, kind)
    const town = kind === 'town',
      market = kind === 'market'
    if (town) {
      plan.rack = art.room(surface, 'rack')
      hud.append(ink)
      ink.style.opacity = ''
      resize()
      lastInk = -Infinity
      inkClock(performance.now())
      printTown()
      surface.add(board)
    }
    for (const [index, t] of targets.entries()) {
      t.x = slot(index, 3)
      t.d = rows[2]
      t.width = 3.75
      if (town) {
        const [x, y] = stations[Math.min(t.id, 7)]
        Object.assign(t, boardPoint(x, y))
        t.width = t.id >= 4 ? 1.85 : 2.44
        t.height = t.id >= 4 ? 0.835 : 0.9
        t.caption = 0.54
        const present = g.board[t.id].filter(Boolean)
        present.forEach((worker, j) => {
          const x = t.x + (j - (present.length - 1) / 2) * 0.53
          const obj = at(
            art.person(surface, coats[g.ps[worker.owner].color ?? worker.owner], 'worker'),
            x,
            t.d + 0.341,
            worker.role === 'assistant' ? 0.37 : 0.54,
            0.19,
          )
          if (worker.owner === p.id && worker.role === 'worker') {
            const source = pieces.find((s) => s.id === worker.id)
            source.shop = { x, d: t.d, obj }
          }
        })
      } else if (market) {
        if (t.occupied) at(art.artist(surface, t.id, t.label), t.x, t.d + 0.543, 1.01, 0.13)
        else {
          const spot = group(surface, t.x, 0, t.d / sine)
          spot.userData.round = true
          bar(spot, 0x34142b, 0, 0.119, 0, 0.985, 0.114)
          bar(spot, brass, 0, 0.183, 0, 0.79, 0.042)
          bar(spot, 0x7e2130, 0, 0.209, 0, 0.745, 0.037)
        }
      } else {
        at(art.table(surface, t.id + 2), t.x, t.d + 0.329, 0.917)
        t.occupied?.forEach((color, j) => {
          const guest = art.person(surface, visitors[color], color === 3 ? 'critic' : 'guest')
          guest.userData.seat = { table: t, index: j }
        })
      }
      const ring = (t.ring = group(surface, t.x, 0.247, (t.d + 0.32) / sine))
      for (const sign of [-1, 1]) {
        const peg = bar(ring, 0xffd36b, sign * (town ? 0.498 : 1.48), 0, 0, 0.083, 0.087)
        peg.castShadow = false
      }
      const icon = town ? '<i class="shop-sign">' + destination(t.id) + '</i>' : ''
      const ending = market && t.occupied && g.hired ? ' · 结束' : ''
      badge(t, icon + t.label + ending, town ? 'receiver city' : 'receiver')
    }
    for (const piece of pieces) {
      const { id, color, critic, type } = piece
      const row = town ? 2 : market ? type - g.destination : piece.group - (g.destination - 2)
      const count = town ? 3 : market ? g.market[type].length : 5
      piece.x = slot(id, count)
      piece.d = town ? 3.48 : rows[row]
      if (town) {
        piece.caption = 0.71
        piece.height = 0.982
      }
      piece.width = 11.54 / count
      let text = piece.label
      if (town) {
        piece.model = art.person(surface, coats[p.color ?? p.id], 'worker')
        piece.scale = 0.825
        if (!piece.enabled && piece.from >= 0 && g.phase === 'place') text += ' · 在岗'
      } else if (market) {
        piece.model = art.artist(surface, type, piece.label)
        piece.scale = 0.985
        text +=
          '<small>' +
          (piece.promo ? '★' : note(piece.symbol)) +
          ' <i class="mini"></i>' +
          piece.cost +
          ' · ' +
          piece.fame +
          '级</small>'
      } else {
        piece.model = art.person(surface, visitors[color], critic ? 'critic' : 'guest')
        piece.scale = 1.04
        text = critic
          ? '评论家 · ' + tuning.critic[p.track] + '元'
          : ['西', '中', '东'][piece.group] + ' · ' + text
      }
      badge(piece, text, market ? 'artist' : '')
    }
    paint()
  }
  function eventStart(next, event) {
    const path = motionPath(plan, event)
    if (!path?.pieces.length) {
      if (plan.kind !== 'town' || ['undo', 'place', 'skip', 'end', 'source'].includes(event.k))
        return false
      const location = plan.g.benefit?.area ?? plan.g.destination
      const target = plan.targets.find((t) => t.id === location)
      if (!target) return false
      const reward = art.reward(surface, event)
      target.badge.classList.add('aim')
      flight = { time: performance.now(), target, next, reward }
      hud.dataset.flying = event.k
      wake()
      return true
    }
    const target = plan.targets.find((t) => t.id === path.to)
    if (!target) return false
    const landed = landing && landing.revision === plan.g.seq && landing.to === path.to
    if (landed) path.pieces = landing.items
    selected = path.pieces
    paint()
    target.badge.classList.add('aim')
    flight = {
      time: performance.now(),
      next,
      target,
      items: path.pieces,
      origin: landed ? landing.q : null,
    }
    hud.dataset.flying = event.k
    wake()
    return true
  }
  function finish() {
    if (!flight) return
    const { next } = flight
    flight = null
    delete hud.dataset.flying
    construct(next)
  }
  function show(g, canPlay, festival, sounding) {
    night = festival
    music = sounding
    if (ink.isConnected) {
      lastInk = -Infinity
      animateInk(performance.now())
    }
    hud.hidden = !g
    if (!g) {
      landing = flight = null
      revision = -1
      delete hud.dataset.flying
      construct(null)
      return
    }
    const fresh = revision !== g.seq
    if (!fresh && enabled === canPlay) return
    finish()
    const next = layout(structuredClone(g))
    enabled = canPlay
    // Only animate a continuous, acknowledged transition. Never replay on restore.
    const animate = plan && revision + 1 === g.seq && g.event && !reduced.matches
    revision = g.seq
    if (!animate || !eventStart(next, g.event)) construct(next)
    landing = null
    resize()
  }
  function point(e) {
    const b = hud.getBoundingClientRect()
    return {
      x: (e.clientX - b.left - b.width / 2) / horizontal,
      d: (e.clientY - b.top - b.height / 2) / unit,
    }
  }
  const near = (q, t) => Math.abs(q.x - t.x) < t.width / 2 && Math.abs(q.d - t.d) < (t.height ?? 1.436)
  const targetAt = (q) => plan.targets.find((t) => near(q, t))
  const sourceAt = (q) =>
    plan.pieces.find((p) => near(q, p)) ||
    plan.pieces
      .filter((p) => p.shop && Math.abs(q.x - p.shop.x) < 0.8 && Math.abs(q.d - p.shop.d) < 0.84)
      .sort((a, b) => Math.abs(q.x - a.shop.x) - Math.abs(q.x - b.shop.x))[0]
  // Browse the actual supply directly on the mat without committing a move.
  function inspectAt(q) {
    if (plan.kind !== 'town') return
    const [x, y] = printPoint(q)
    const g = plan.g
    for (const [type, mid] of districts.entries()) {
      const left = ['西', '中', '东'][type]
      const street = g.street[type]
      const guests = [...street.people, ...(street.critic ? [3] : [])]
      for (const [i, col] of guests.entries()) {
        const px = mid + (i - (guests.length - 1) / 2) * 49
        if (Math.abs(x - px) < 24 && Math.abs(y - 375) < 49)
          return (
            left +
            '侧街头 · ' +
            (col === 3 ? '评论家' : shades[col] + '客人') +
            '　' +
            street.people.length +
            ' 位客人' +
            (street.critic ? '和 1 位评论家' : '')
          )
      }
      for (const [i, m] of g.market[type].slice(0, 6).entries()) {
        const [a, b] = artistSlot(mid, i)
        if (Math.abs(x - a) < 41 && Math.abs(y - b) < 61)
          return (
            m.name +
            ' · ' +
            instruments[type] +
            '　名气 ' +
            fame(m) +
            '　' +
            (fame(m) >= 6 ? '已成名' : price(m) + ' 元 · ' + ['西市', '东西两市', '东市'][type])
          )
      }
    }
  }
  function down(e) {
    if (!plan) return false
    if (flight || !e.isPrimary || e.button !== 0) return true
    resize()
    const q = point(e)
    const info = inspectAt(q)
    if (info && !sourceAt(q) && !targetAt(q)) {
      notify(info)
      return true
    }
    if (!enabled) return true
    const piece = sourceAt(q)
    hand = { id: e.pointerId, q, piece, target: targetAt(q), previous: selected }
    canvas.setPointerCapture(e.pointerId)
    return true
  }
  function move(e) {
    if (!plan) return false
    const q = point(e)
    if (!hand || e.pointerId !== hand.id) {
      canvas.style.cursor =
        enabled && sourceAt(q)?.enabled
          ? 'grab'
          : (enabled && targetAt(q)) || inspectAt(q)
            ? 'pointer'
            : 'default'
      return true
    }
    if (!hand.piece?.enabled) return true
    if (!hand.moved && Math.hypot(q.x - hand.q.x, q.d - hand.q.d) * unit < 6) return true
    hand.moved = true
    ink.style.opacity = 0.55
    canvas.style.cursor = 'grabbing'
    selected = party(plan, hand.previous, hand.piece)
    hand.over = targetAt(q)
    selected.forEach((p, i) => {
      if (p.shop) p.shop.obj.visible = false
      at(p.model, q.x + (i - (selected.length - 1) / 2) * 0.61, q.d + 0.21, p.scale * 1.13, 3.5)
      p.model.rotation.z = -0.1
    })
    paint()
    return true
  }
  function release(e, abort = false) {
    if (!plan) return false
    if (!hand || hand.id !== e.pointerId) return true
    const { piece, moved, previous, target } = hand
    const to = targetAt(point(e))
    hand = null
    ink.style.opacity = ''
    canvas.style.cursor = ''
    for (const p of plan.pieces) {
      p.model.rotation.z = 0
      if (p.shop) p.shop.obj.visible = true
    }
    let packet
    if (abort) selected = previous
    else if (moved) {
      if (to) packet = drop(plan, selected, to.id)
      if (packet) landing = { revision, to: to.id, items: selected, q: point(e) }
      if (!packet) {
        selected = previous
        if (to) notify('这里不能放，请选金色标记的位置')
      }
    } else if (piece) {
      if (!piece.enabled)
        notify(plan.kind === 'market' ? '此乐手已满额或费用不足' : '这枚棋子当前不可用')
      else if (plan.g.phase === 'source') packet = drop(plan, [piece], plan.g.destination)
      else if (previous.includes(piece)) selected = previous.filter((p) => p !== piece)
      else {
        const group = party(plan, previous, piece)
        if (plan.targets.some((t) => drop(plan, group, t.id))) selected = group
        else notify('人数超过空桌容量，可点选棋子取消')
      }
    } else if (to && to === target) {
      packet = drop(plan, selected, to.id)
      if (!packet) notify(selected.length ? '这里不能放，请选金色标记的位置' : '先选上方的棋子')
    } else selected = []
    paint()
    if (packet) commit(packet, revision, { x: e.clientX, y: e.clientY })
    return true
  }
  function render(renderer, ms) {
    if (!plan) return false
    resize()
    if (flight) {
      const seating = plan.kind === 'guests'
      const duration = flight.origin ? (seating ? 470 : 230) : seating ? 810 : 700
      const u = Math.max(0, Math.min(1, (ms - flight.time) / duration))
      if (u >= 1) finish()
      else if (flight.reward) {
        const { reward, target } = flight
        const ease = Math.sin(u * Math.PI)
        at(reward, target.x, target.d + 0.38 - 0.75 * u, ease * 1.11, 3.2)
        reward.rotation.y = 0.56 * Math.sin(2 * u * Math.PI)
        wake()
      } else {
        const { target, items, origin } = flight
        items.forEach((p, i) => {
          const progress = seating ? Math.min(1, u / 0.75) : u
          const v = Math.max(0, (progress - 0.055 * i) / (1 - 0.055 * i))
          const a = v * v * (3 - 2 * v),
            jump = Math.sin(Math.PI * v)
          if (p.shop) p.shop.obj.visible = false
          const start = origin || p.shop || p
          const offset = i - (items.length - 1) / 2
          const dest = seating ? chair(target, i) : { x: target.x, d: target.d + 0.45 }
          const x = (start.x + (origin ? offset * 0.61 : 0)) * (1 - a) + dest.x * a
          const d = (start.d + 0.45) * (1 - a) + dest.d * a - (origin ? 0.21 : 0.81) * jump
          const scale = p.scale * (1 - a + 0.19 * jump) + (seating ? 0.528 : p.scale * 0.82) * a
          at(p.model, x, d, scale, seating && v === 1 ? 0.49 : 3.33)
          p.model.rotation.z = -0.14 * Math.sin(v * Math.PI * 2)
        })
        wake()
      }
    }
    for (const child of surface.children) {
      if (child.userData.seat) {
        const { table, index } = child.userData.seat
        const seat = chair(table, index)
        at(child, seat.x, seat.d, 0.528, 0.49)
      }

      if (child.userData.round) child.scale.x = (child.scale.y * unit) / horizontal
    }
    renderer.render(world, camera)
    return true
  }
  return { show, render, down, move, release, active: () => !!plan }
}
