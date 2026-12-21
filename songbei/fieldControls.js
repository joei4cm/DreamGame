import { fight, statusArms } from './standoff.js'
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
  ['draw', '拔枪', 'Z', 'M3 6h18v5h-8l-2 3H9l-1 6H3l2-9H3zM5 11h8m3-5v5'],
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
  let sprint = false,
    jump = false,
    flash = -1
  const operate = (id) => {
    const g = player()
    if (document.querySelector('dialog').open || tray.hidden || el(id)?.hidden) return
    if (id === 'run') {
      sprint = !sprint
      return
    }
    if (id === 'jump') {
      jump = true
      return
    }
    const before = statusArms(g, walkable).ammo
    const hint = fight(g, id, walkable)
    if (hint) message(hint)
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
    btn.onclick = () => operate(id)
    tray.append(btn)
  }
  const reset = () => {
    sprint = jump = false
    flash = -1
  }
  function draw(ctx, g, flat, world, yaw, shift) {
    const m = getMotion(g)
    if (g.drive) {
      el('dash').style.setProperty('--rpm', Math.min(100, m.rpm / 70) + '%')
      el('dash').classList.toggle('skid', Math.abs(m.slip) > 3)
    }
    tray.hidden = !!(g.drive || g.inside || g.block.boat)
    const a = statusArms(g, walkable)
    const armed = !tray.hidden && a.drawn
    const battle = !!g.heat && !tray.hidden
    document.body.classList.toggle('armed', armed)
    document.body.classList.toggle('hot', !!g.heat)
    meter.hidden = !(armed || battle)
    if (tray.hidden) {
      reset()
      return
    }
    el('run').hidden = armed
    el('run').setAttribute('aria-pressed', String(sprint || shift))
    el('jump').classList.toggle('held', m.height > 0)
    el('draw').hidden = chasing(g) && !g.heat
    el('draw').setAttribute('aria-pressed', String(armed))
    const drawText = armed ? '收枪' : '拔枪'
    const caption = el('draw').querySelector('span')
    if (caption.dataset.label !== drawText) {
      caption.dataset.label = drawText
      caption.textContent = drawText
      el('draw').title = drawText + ' · Z'
      el('draw').setAttribute('aria-label', drawText)
    }
    el('reload').hidden = el('cycle').hidden = el('fire').hidden = !armed
    el('cycle').hidden = !armed || !g.heat
    if (meter.hidden) return
    el('armsInfo').textContent = a.weapon + '  ' + a.ammo + ' / ' + a.reserve
    el('vest').textContent = '◈ ' + a.armor
    el('rounds').style.setProperty('--loaded', 100 * (a.ammo / Math.max(1, a.capacity)) + '%')
    el('combatCue').textContent = a.label || ''
    el('fire').classList.toggle('held', g.time - flash < 0.14)
    el('reload').classList.toggle('warn', !a.ammo || a.reloading)
    if (!armed || !a.target) return
    const q = a.target
    const [x, y, d] = flat
      ? [atlas().X(q.x), atlas().Y(q.z), 0.5]
      : world.project(q, q.cruiser ? 1.05 : 1.42)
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
    operate,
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
