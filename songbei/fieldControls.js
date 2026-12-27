import { pressTrigger, takePress, cancelPress } from './weaponInput.js'
import { quickWheel, selectTool } from './quickWheel.js'
import { streetShelter } from './freeAim.js'
import { box, boxingHUD, leaveBout } from './brawl.js'
import { fight, statusArms, setSight } from './standoff.js'
import { getMotion } from './motion.js'
import { chasing } from './police.js'
import { walkable } from './town.js'
import { atlas } from './atlas.js'

const moves = [
  [
    'run',
    '奔跑',
    'Shift',
    'M15 5a2 2 0 1 0 0-4 2 2 0 1 0 0 4M4 11l4-4 5 1 3 4h5M13 8l-4 7 6 2 1 5M9 15l-2 4H2',
  ],
  ['jump', '跳跃', 'Space', 'M12 17V3m-6 6 6-6 6 6M4 16v5h16v-5'],
  ['spar', '对练', '6', 'M5 4l5 3-2 6-5-2zM19 4l-5 3 2 6 5-2zM3 11l-1 4 5 2 1-4M21 11l1 4-5 2-1-4M9 20h6'],
  ['block', '格挡', 'U', 'M12 3L4 6v5c0 5 4 8 8 10 4-2 8-5 8-10V6zM8 12l3 3 5-6'],
  [
    'punch',
    '出拳',
    'K',
    'M5 10V6a2 2 0 014 0V5a2 2 0 014 0v1a2 2 0 014 0v2a2 2 0 014 0v6l-4 6H9l-6-6v-3zM5 10h7v3H9m0-7v4m4-5v5m4-4v5',
  ],
  ['draw', '拔枪', 'Z', 'M3 6h18v5h-8l-2 3H9l-1 6H3l2-9H3zM5 11h8m3-5v5'],
  ['duck', '蹲下', '⇧', 'M3 13h18v8H3zM10 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6M5 12q5-5 10 0'],
  ['aim', '自由瞄准', 'L', 'M4 12h4m8 0h4M12 4v4m0 8v4M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M11 12h2'],
  [
    'cycle',
    '切换目标',
    'N',
    'M3 10a9 9 0 0 1 15-5l3 3m0-5v5h-5M21 14a9 9 0 0 1-15 5l-3-3m0 5v-5h5M9 12h6m-3-3v6',
  ],
  ['reload', '换弹', 'U', 'M4 19V8l2-5 2 5v11zM12 19V8l2-5 2 5v11zM3 22h14M4 10h4m4 0h4'],
  ['fire', '开火', 'K', 'M12 4a8 8 0 1 0 .01 0M2 12h6m8 0h6M12 2v6m0 8v6'],
]
const el = (id) => document.getElementById(id)
export function fieldControls(player, message, persist, manual) {
  const tray = el('field'),
    meter = el('loadout')
  let lastYaw = 0
  let sprint = false,
    jump = false,
    flash = -1
  let cursor = null,
    drag = null,
    trigger = null
  let heldAim = null
  function releaseAim() {
    const held = heldAim
    if (!held) return
    heldAim = null
    const { g, arms, drawn, free } = held
    getMotion(g).focus = false
    trigger = drag = null
    cancelPress(g)
    if (player() !== g || g.arms !== arms || !arms.drawn) return
    if (!!arms.free !== free) fight(g, 'aim', walkable)
    if (!drawn) fight(g, 'draw', walkable)
    cursor = null
    persist()
  }
  function holdAim() {
    const g = player()
    if (heldAim || tray.hidden || document.querySelector('dialog').open || !g?.arms) return false
    const arms = g.arms,
      drawn = !!arms.drawn,
      free = !!arms.free
    if (!drawn) fight(g, 'draw', walkable)
    if (!arms.drawn) return false
    if (!free) fight(g, 'aim', walkable)
    heldAim = { g, arms, drawn, free }
    getMotion(g).focus = true
    manual()
    sprint = false
    return true
  }
  const endPointer = () => {
    releaseAim()
    cancelPress(player())
    trigger = drag = null
  }
  function sight(g, flat, world) {
    if (!g.arms?.free || !g.arms.drawn) return
    const map = flat ? atlas() : null
    if (!cursor || cursor.flat !== flat) {
      cursor = {
        x: flat ? map.X(g.x + 12 * Math.sin(g.angle)) : innerWidth * 0.5,
        y: flat ? map.Y(g.z + 12 * Math.cos(g.angle)) : innerHeight * 0.425,
        flat,
      }
    }
    if (flat) {
      const point = { x: (cursor.x - map.X(0)) / map.sx, z: (cursor.y - map.Y(0)) / map.k }
      return setSight(g, { point }, walkable)
    }
    return setSight(g, world.ray(cursor.x, cursor.y), walkable)
  }
  function pointer(e, flat, world) {
    if (wheel.active()) return true
    const g = player()
    if (!g?.arms?.free || !g.arms.drawn || tray.hidden || document.querySelector('dialog').open) return false
    const mouse = e.pointerType === 'mouse'
    const down = e.type === 'pointerdown'
    if (mouse && (e.buttons & 2 || (down && e.button !== 0))) return false
    if (drag !== null && drag !== e.pointerId) return true
    if (!down && (!mouse || flat) && drag === null) return true
    if (down) {
      e.currentTarget.setPointerCapture(e.pointerId)
      e.currentTarget.addEventListener(
        'lostpointercapture',
        (e) => {
          if (trigger === e.pointerId) trigger = null
          drag = null
        },
        { once: true },
      )
      drag = e.pointerId
      manual()
    }
    // In map view keep the reticle pinned as the mouse moves to the fire button.
    cursor = { x: e.clientX, y: e.clientY, flat }
    sight(g, flat, world)
    if (down && mouse && !flat) {
      trigger = e.pointerId
      operate('fire')
    }
    return true
  }
  function edge() {
    if (!cursor || cursor.flat || (drag === null && !heldAim)) return 0
    const band = Math.min(85, innerWidth * 0.17)
    if (cursor.x < band) return Math.min(2.6, ((band - cursor.x) / band) * 2.6)
    if (cursor.x > innerWidth - band) return -Math.min(2.6, ((cursor.x - innerWidth + band) / band) * 2.6)
    return 0
  }
  const operate = (id, shortcut = false) => {
    const g = player()
    const cycleFree = id === 'cycle' && g.arms?.free && g.arms.drawn && g.heat
    if (
      document.querySelector('dialog').open ||
      tray.hidden ||
      (el(id)?.hidden && !cycleFree && !(shortcut && id === 'aim') && !(heldAim && id === 'fire'))
    )
      return
    if (['spar', 'punch', 'block'].includes(id)) {
      manual()
      sprint = false
      const hint = box(g, id, walkable, lastYaw)
      if (hint) message(hint)
      persist()
      return
    }
    if (id === 'run') {
      sprint = !sprint
      return
    }
    if (id === 'jump') {
      cancelPress(g)
      jump = true
      return
    }
    if (['draw', 'aim', 'cycle', 'swap'].includes(id)) {
      endPointer()
      cursor = null
    }
    if (['duck', 'reload'].includes(id)) cancelPress(g)
    if (id === 'fire' && pressTrigger(g)) {
      manual()
      return
    }
    const before = statusArms(g, walkable).ammo
    const hint = fight(g, id, walkable)
    if (id === 'aim' && g.arms?.free) {
      message(
        document.body.classList.contains('flat')
          ? '点地图瞄准 · 按开火射击'
          : matchMedia('(pointer: coarse)').matches
            ? '拖动瞄准 · 滑至边缘转身 · 按住开火'
            : '左键开火 · 按住右键精瞄 · 右拖转身',
      )
    } else if (hint) message(hint)
    if (id === 'fire' && statusArms(g, walkable).ammo < before) flash = g.time
    if (g.arms.drawn) {
      sprint = false
      manual()
    }
    persist()
  }
  for (const [id, label, key, icon] of moves) {
    const btn = document.createElement('button')
    btn.id = id
    btn.title = label + ' · ' + key
    btn.setAttribute('aria-label', label)
    btn.innerHTML =
      '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
      icon +
      '"/></svg><span>' +
      label +
      '</span><kbd>' +
      key +
      '</kbd>'
    if (id === 'fire') {
      let finger
      btn.onpointerdown = (e) => {
        if (e.button !== 0) return
        btn.setPointerCapture(e.pointerId)
        if (e.pointerType === 'touch' && cursor && !cursor.flat) finger = { x: e.clientX, y: e.clientY }
        trigger = e.pointerId
        operate('fire')
      }
      btn.onpointermove = (e) => {
        if (!finger || trigger !== e.pointerId || !cursor) return
        cursor.x = Math.max(0, Math.min(innerWidth, cursor.x + (e.clientX - finger.x) * 1.6))
        cursor.y = Math.max(0, Math.min(innerHeight, cursor.y + (e.clientY - finger.y) * 1.6))
        finger = { x: e.clientX, y: e.clientY }
      }
      btn.onlostpointercapture = () => {
        finger = null
        trigger = null
      }
      btn.onclick = (e) => {
        if (!e.detail) operate(id)
      }
    } else btn.onclick = () => operate(id)
    tray.append(btn)
  }
  el('swap').onclick = () => operate('swap')
  const wheel = quickWheel(
    el('draw'),
    () =>
      !tray.hidden &&
      !el('draw').hidden &&
      !document.querySelector('dialog').open &&
      !heldAim &&
      !player().spar &&
      !!player().arms,
    player,
    () => {
      endPointer()
      sprint = false
      manual()
    },
    (id) => {
      const hint = selectTool(player(), id, walkable)
      if (hint) message(hint)
      cursor = null
      manual()
      persist()
    },
  )
  const reset = () => {
    wheel.close()
    sprint = jump = false
    flash = -1
    endPointer()
    cursor = null
    document.body.classList.remove('freeAim')
  }
  function draw(ctx, g, flat, world, yaw, shift) {
    lastYaw = yaw
    const m = getMotion(g)
    if (g.drive) {
      el('dash').style.setProperty('--rpm', Math.min(100, m.rpm / 70) + '%')
      el('dash').classList.toggle('skid', Math.abs(m.slip) > 3)
    }
    tray.hidden = !!(g.drive || g.inside || g.block.boat)
    if (tray.hidden) wheel.close()
    const path = tray.hidden ? null : sight(g, flat, world)
    if (!tray.hidden && !wheel.active() && g.arms?.drawn && !document.querySelector('dialog').open) {
      if (takePress(g)) operate('fire')
      else if (trigger !== null && !m.pendingShot && !(g.arms.next > g.time || g.arms.loadUntil > g.time)) {
        if (g.arms.clips[g.gear.wear.weapon]) operate('fire')
        else trigger = null
      }
    }
    const a = statusArms(g, walkable)
    const armed = !tray.hidden && a.drawn
    const battle = !!g.heat && !tray.hidden
    document.body.classList.toggle('freeAim', !!path && !flat)

    if (!armed) endPointer()
    document.body.classList.toggle('hot', !!g.heat)
    const boxing = !armed && !tray.hidden && !!(g.spar || battle)
    const round = boxingHUD(g)
    const score = !armed && !tray.hidden && !battle && !!round.cue
    document.body.classList.toggle('armed', armed || !!g.spar || score)
    meter.hidden = !(armed || battle || boxing || score)
    if (tray.hidden) {
      leaveBout(g)
      reset()
      return
    }
    el('spar').hidden = armed || battle || chasing(g)
    const title = g.spar ? '收拳' : '对练'
    if (el('spar').dataset.mode !== title) {
      el('spar').dataset.mode = title
      el('spar').querySelector('span').textContent = title
      el('spar').title = title + ' · 6'
      el('spar').setAttribute('aria-label', title)
    }
    el('block').hidden = el('punch').hidden = !boxing
    el('block').classList.toggle('warn', !!round.telegraph)
    el('block').setAttribute('aria-pressed', String(g.brawl?.move === 'block'))
    el('run').hidden = armed || !!g.spar
    const duck = el('duck')
    duck.hidden = !armed || !streetShelter(g)
    const lower = g.arms?.sheltered ? 'true' : 'false'
    if (!duck.hidden && duck.getAttribute('aria-pressed') !== lower) {
      const label = g.arms?.sheltered ? '探身' : '蹲下'
      duck.setAttribute('aria-pressed', lower)
      duck.setAttribute('aria-label', label)
      duck.title = label + ' · Shift'
      duck.querySelector('span').textContent = label
    }
    el('jump').hidden = !duck.hidden || !!g.spar || (!armed && battle && innerWidth <= 378)
    el('run').setAttribute('aria-pressed', String(sprint || shift))
    el('jump').classList.toggle('held', m.height > 0)
    el('draw').hidden = chasing(g) && !g.heat
    el('draw').setAttribute('aria-pressed', String(armed))
    const drawText = armed ? '收枪' : '拔枪'
    const caption = el('draw').querySelector('span')
    if (caption.dataset.label !== drawText) {
      caption.dataset.label = drawText
      caption.textContent = drawText
      el('draw').title = drawText + ' · Z / Tab'
      el('draw').setAttribute('aria-label', drawText)
    }
    el('reload').hidden = el('cycle').hidden = el('fire').hidden = !armed
    el('cycle').hidden = !armed || !g.heat || !!path
    const aim = el('aim')
    aim.hidden = !armed
    const mode = path ? '辅助瞄准' : '自由瞄准'
    if (aim.dataset.mode !== mode) {
      aim.dataset.mode = mode
      aim.querySelector('span').textContent = mode
      aim.title = mode + ' · L'
      aim.setAttribute('aria-label', mode)
      aim.setAttribute('aria-pressed', String(!!path))
    }
    el('swap').hidden = !armed || !g.gear.items.coach
    meter.classList.toggle('swappable', !el('swap').hidden)
    el('rounds').classList.toggle('loading', a.reloading)
    if (meter.hidden) return
    if (boxing || score) {
      const { p, stamina, cue } = round
      el('armsInfo').textContent = g.spar ? '陪练 ' + p.health + ' / 100' : '徒手'
      el('vest').textContent = g.spar ? '我 ' + p.guard : '◈ ' + a.armor
      el('rounds').style.setProperty('--loaded', stamina + '%')
      el('combatCue').textContent = cue || (g.spar ? '保持一步距离' : '靠近对手')
      ring(ctx, g, flat, world, round)
      return
    }
    el('armsInfo').textContent = a.weapon + '  ' + a.ammo + ' / ' + a.reserve
    el('vest').textContent = '◈ ' + a.armor
    el('rounds').style.setProperty(
      '--loaded',
      100 * (a.reloading ? g.arms.reload : a.ammo / Math.max(1, a.capacity)) + '%',
    )
    el('combatCue').textContent = a.reloading
      ? a.label + ' ' + Math.round(100 * g.arms.reload) + '%'
      : a.label === '放下武器' || g.arms?.messageUntil > g.time
        ? a.label
        : m.peekUntil > g.time
          ? '探身射击'
          : m.focus
            ? '精确瞄准'
            : g.arms?.sheltered
              ? '掩体内 · 按开火探身'
              : a.label || ''
    el('fire').classList.toggle('held', g.time - flash < 0.14)
    el('reload').classList.toggle('warn', !a.ammo || a.reloading)
    if (!armed) return
    hitMarker(ctx, g, flat, world)
    if (path) return crosshair(ctx, g, cursor, path)
    if (!a.target) return
    const q = a.target
    const [x, y, d] = flat ? [atlas().X(q.x), atlas().Y(q.z), 0.5] : world.project(q, q.cruiser ? 1.05 : 1.42)
    const range = Math.hypot(q.x - g.x, q.z - g.z)
    const hit = g.time - flash < 0.15
    ctx.save()
    ctx.strokeStyle = hit ? '#fff' : a.threat ? '#ff7964' : '#ffcd72'
    ctx.fillStyle = ctx.strokeStyle
    ctx.shadowColor = '#111'
    ctx.shadowBlur = 4
    ctx.lineWidth = 2.3
    if (d > 0 && d < 1 && x > 24 && x < innerWidth - 24 && y > 64 && y < innerHeight - 34) {
      ctx.translate(x, y)
      const r = hit ? 11 : flat ? 13 : Math.max(14, Math.min(30, 177 / range))
      for (let j = 0; j < 4; j++) {
        ctx.beginPath()
        ctx.arc(0, 0, r, -0.48, 0.48)
        ctx.stroke()
        ctx.rotate(Math.PI / 2)
      }
      ctx.fillRect(-2, -2, 4, 4)
      ctx.font = 'bold 12px monospace'
      ctx.textAlign = 'center'
      ctx.fillText(Math.round(range) + ' m', 0, r + 16)
    } else {
      const bearing = Math.atan2(q.x - g.x, g.z - q.z) + (flat ? 0 : yaw)
      ctx.translate(innerWidth * 0.5, innerHeight * 0.5)
      ctx.rotate(bearing)
      ctx.translate(0, -Math.min(94, innerHeight * 0.18))
      ctx.beginPath()
      ctx.moveTo(0, -10)
      ctx.lineTo(-9, 6)
      ctx.lineTo(0, 3)
      ctx.lineTo(9, 6)
      ctx.fill()
    }
    ctx.restore()
  }
  return {
    wheel,
    operate,
    holdAim,
    releaseAim,
    chord(down) {
      if (!heldAim) return
      trigger = down ? 'chord' : null
      if (down) operate('fire')
    },
    pointer,
    pointAt(x, y, world) {
      cursor = { x, y, flat: false }
      sight(player(), false, world)
    },
    edge,
    reset,
    draw,
    consumeJump() {
      const value = jump
      jump = false
      return value
    },
    sprinting: () => sprint,
  }
}

// The reticle marks the sight line, the short-lived X marks the actual
// intersection. They can differ if the barrel is behind a wall.
function crosshair(ctx, g, cursor, path) {
  const { x, y, flat } = cursor
  const color = path.kind === 'patrol' ? '#ff7565' : path.kind === 'bystander' ? '#ffbf4f' : '#f8fcf8'
  ctx.save()
  if (flat) {
    const map = atlas()
    ctx.strokeStyle = '#ffd693'
    ctx.lineWidth = 2
    ctx.setLineDash([4, 3])
    ctx.beginPath()
    ctx.moveTo(map.X(g.x), map.Y(g.z))
    ctx.lineTo(map.X(path.x), map.Y(path.z))
    ctx.stroke()
    ctx.setLineDash([])
  }
  ctx.translate(x, y)
  ctx.shadowBlur = 3
  ctx.shadowColor = '#111'
  ctx.fillStyle = color
  ctx.fillRect(-1.5, -1.5, 3, 3)
  const gap = (getMotion(g).focus ? 3 : 5) + g.arms.kick * (g.arms.long ? 19 : 11) + getMotion(g).pace * 3
  ctx.beginPath()
  for (let i = 0; i < 4; i++) {
    ctx.moveTo(gap, 0)
    ctx.lineTo(gap + 7, 0)
    ctx.rotate(Math.PI * 0.5)
  }
  ctx.lineWidth = 4
  ctx.strokeStyle = '#0a111daf'
  ctx.stroke()
  ctx.lineWidth = 2
  ctx.strokeStyle = color
  ctx.stroke()
  if (path.kind !== 'air') {
    ctx.textAlign = 'center'
    ctx.font = 'bold 12px monospace'
    ctx.fillText(Math.round(path.distance) + ' m', 0, gap + 22)
  }
  ctx.restore()
}
function hitMarker(ctx, g, flat, world) {
  for (const r of g.traces || []) {
    if (r.enemy || !r.hit) continue
    const t = g.time - r.time
    if (t > 0.49) continue
    const [x, y, d] = flat ? [atlas().X(r.x), atlas().Y(r.z), 0.5] : world.project(r, r.y)
    if (d <= 0 || d >= 1) continue
    ctx.save()
    ctx.translate(x, y)
    ctx.globalAlpha = Math.min(1, (0.5 - t) * 4)
    ctx.shadowColor = '#250e0b'
    ctx.shadowBlur = 4
    ctx.strokeStyle = ctx.fillStyle = r.damage ? '#ffbd75' : '#ffe9ce'
    ctx.lineWidth = 2.5
    if (r.damage) {
      ctx.font = 'bold 16px monospace'
      ctx.fillText('−' + r.damage, 13, -12 - t * 64)
    }
    ctx.rotate(Math.PI / 4)
    ctx.beginPath()
    for (let i = 0; i < 4; i++) {
      ctx.moveTo(5 + 10 * t, 0)
      ctx.lineTo((r.damage ? 15 : 8) + 10 * t, 0)
      ctx.rotate(Math.PI / 2)
    }
    ctx.stroke()
    ctx.restore()
  }
}

function ring(ctx, g, flat, world, round) {
  const { p, telegraph } = round
  const project = (q, h) => (flat ? [atlas().X(q.x), atlas().Y(q.z), 0.5] : world.project(q, h))
  ctx.save()
  if (p) {
    const [x, y, depth] = project(p, 2.08)
    if (depth > 0 && depth < 1) {
      ctx.translate(x, y)
      const phase = p.brawl?.phase || 0
      ctx.strokeStyle = telegraph ? '#ff764f' : '#f6cc75'
      ctx.lineWidth = 2.5
      ctx.shadowBlur = 4
      ctx.shadowColor = '#120d18'
      if (flat || telegraph) {
        ctx.beginPath()
        ctx.arc(0, 0, telegraph ? 10 + (1 - phase) * 19 : 9, 0, Math.PI * 2)
        ctx.stroke()
      }
      if (telegraph) {
        ctx.fillStyle = '#fff2bb'
        ctx.textAlign = 'center'
        ctx.font = 'bold 18px monospace'
        ctx.fillText('!', 0, 6)
      } else if (g.spar) {
        ctx.fillStyle = '#fdf4d9'
        ctx.fillRect(-22, -3, 44, 5)
        ctx.fillStyle = '#9e3523'
        ctx.fillRect(-21, -2, (42 * p.health) / 100, 3)
      }
    }
  }
  ctx.restore()
  const e = g.boxing?.event
  if (!e || g.time - e.time > 0.43) return
  const t = (g.time - e.time) / 0.43
  const [x, y, d] = project(e, 1.55)
  if (d <= 0 || d >= 1) return
  ctx.save()
  ctx.translate(x, y)
  ctx.globalAlpha = 1 - t
  ctx.lineWidth = 2
  ctx.shadowColor = '#191217'
  ctx.shadowBlur = 4
  ctx.strokeStyle = ctx.fillStyle = e.kind === 'parry' ? '#73eeee' : '#ffe2a5'
  ctx.font = 'bold 18px monospace'
  ctx.fillText(e.loss ? '−' + e.loss : '◆', 13, -12 - 26 * t)
  ctx.beginPath()
  for (let i = 0; i < 7; i++) {
    ctx.moveTo(6 + t * 13, 0)
    ctx.lineTo(16 + t * 20, 0)
    ctx.rotate((Math.PI * 2) / 7)
  }
  ctx.stroke()
  ctx.restore()
}
