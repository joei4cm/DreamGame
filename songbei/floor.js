import { localized } from '../languages/display.js'
import { layout, occupants } from './decor.js'
import { homeRoom } from './living.js'
import { identity } from './life.js'
import { liveFixtures } from './shopRoutine.js'
import { roomOf } from './rooms.js'
import { buildings } from './addresses.js'

// Render the furnished plan in the same metre units used for indoor collisions.
export function floor(ctx, g) {
  const player = g.inside,
    home = homeRoom(g),
    host = home && player.guest != null ? identity({ id: player.guest }) : buildings[player.key].host
  const b = buildings[player.key],
    room = layout(g, roomOf[player.key])
  const s = Math.min((innerWidth - 25) / 10, (innerHeight - 165) / 8)
  ctx.save()
  ctx.translate(innerWidth / 2, innerHeight * 0.507)
  ctx.scale(s, s)
  const box = (x, y, w, h, r, fill) => {
    ctx.fillStyle = fill
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, r)
    ctx.fill()
  }
  const dot = (x, y, r, fill) => {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, 2 * Math.PI)
    ctx.fillStyle = fill
    ctx.fill()
  }
  const board = ctx.createRadialGradient(0, 0.5, 1, 0, 0.5, 9)
  board.addColorStop(0, '#bb9269')
  board.addColorStop(1, '#17232c')
  box(-12, -12, 24, 24, 0, board)
  box(-5.15, -4.1, 10.3, 8.35, 0.1, '#16202b')
  box(-5.09, -4.06, 10.18, 8.13, 0.05, '#a2825f')
  for (let i = 0; i < 20; i++) {
    const dark = (i * 5 + 3) % 7
    box(
      -5,
      -4 + i * 0.4,
      10,
      0.382,
      0,
      ['#906440', '#986e4c', '#966b4d', '#a0744f', '#9a7152', '#ae815e', '#946944'][dark],
    )
    for (let j = 0; j < 3; j++)
      box(-4 + ((i * 7 + j * 10) % 30) / 3, -4 + i * 0.4, 0.025, 0.39, 0, '#70442a66')
  }
  const rug = home ? ['#853b24', '#185858', '#224979'][g.block.decor[b.id] || 0] : '#87362d'
  box(-1.25, -2.9, 2.5, 6.7, 0.04, '#452122')
  box(-1.21, -2.85, 2.42, 6.6, 0.03, '#edc080')
  box(-1.17, -2.8, 2.34, 6.5, 0.03, rug)
  for (let i = 0; i < 18; i++) {
    for (const side of [-1, 1]) dot(side * 1.04, -2.61 + i * 0.35, 0.048, '#f4ce96')
    if (i % 3 === 0) {
      ctx.save()
      ctx.translate(0, -2.35 + (i * 1.03) / 3)
      ctx.rotate(Math.PI / 4)
      box(-0.29, -0.29, 0.58, 0.58, 0.018, '#f7c67755')
      box(-0.23, -0.23, 0.46, 0.46, 0.01, rug)
      ctx.restore()
    }
  }
  box(-0.92, 3.84, 1.84, 0.18, 0.04, '#ffdc8d')
  ctx.font = 'bold ' + Math.min(16 / s, 0.4) + 'px sans-serif'
  ctx.textAlign = 'center'
  const label = (text, x, y, max, ink = '#fff1c7') => {
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#111c2ad9'
    ctx.lineWidth = 0.076
    ctx.strokeText(localized(text), x, y, max)
    ctx.fillStyle = ink
    ctx.fillText(localized(text), x, y, max)
  }
  for (const o of room.objects) {
    const { x, z, w, l } = o,
      active = o === room.focus
    box(x - w + 0.06, z - l + 0.12, w * 2, l * 2, 0.075, '#3023218c')
    box(x - w, z - l, w * 2, l * 2, 0.075, active ? '#ffda83' : '#392927')
    box(x - w + 0.046, z - l + 0.04, w * 2 - 0.092, l * 2 - 0.16, 0.075, active ? '#94452e' : '#634438')
    if (active && b.gate) {
      // The active circuit and moving indicator share the 3D equipment switch.
      const color = player.active ? '#7cedc1' : '#ffcd72'
      box(x - w + 0.06, z - l + 0.06, w * 2 - 0.12, l * 2 - 0.12, 0.07, '#284959')
      for (let i = 0; i < 5; i++) {
        const h = player.active ? 0.14 + 0.061 * Math.sin(i + player.clock * 6) : 0.073
        box(x - 0.47 + 0.21 * i, z - 0.42 - h * 0.5, 0.108, h, 0.014, color)
      }
      dot(x + 0.86, z - 0.35, 0.084, color)
      box(x - 0.88, z + 0.346, 1.76, 0.042, 0, '#dfb880')
      dot(x + (player.active ? 0.73 * Math.sin(player.clock * 2) : -0.72), z + 0.36, 0.081, color)
    } else if (o.kind === '餐桌') {
      box(x - w + 0.16, z - l + 0.16, w * 2 - 0.32, l * 2 - 0.39, 0.06, '#9d5645')
      for (const j of [-1, 1])
        for (const k of [-1, 1]) {
          const u = x + j * 0.73,
            v = z + k * 0.52 - 0.06
          dot(u, v, 0.215, '#efe4ce')
          dot(u, v, 0.157, '#7b95a7')
          dot(u, v, 0.126, '#eadac5')
          box(u + 0.26, v - 0.19, 0.044, 0.37, 0.02, '#402b26')
        }
    } else {
      box(x - w + 0.1, z - l + 0.1, w * 2 - 0.2, 0.032, 0.01, '#dfbb85')
      if (l > 0.7)
        for (let j = 0; j < 4; j++)
          box(
            x - w + 0.14 + ((w * 2 - 0.24) * j) / 4,
            z + l - 0.45,
            (w * 2 - 0.37) * 0.24,
            0.19,
            0.02,
            '#bf906580',
          )
    }
    label(o.kind, x, z + 0.095, w * 1.86, active ? '#ffe488' : '#ffeec4')
  }
  const family = occupants(g)
  const people = liveFixtures(b, room, player)
  for (const p of [
    ...family,
    ...(home && player.guest == null
      ? [player]
      : [people.host, ...[people.driver, people.patron, people.diner].filter(Boolean), player]),
  ]) {
    const ink = p === player ? '#bcedfa' : p.child ? '#97eab7' : p.name ? '#ff887e' : '#ffc047'
    ctx.save()
    ctx.translate(p.x, p.z)
    ctx.rotate(-(p.angle || 0))
    dot(0, 0.075, 0.43, '#271b22aa')
    dot(0, 0, 0.4, ink)
    dot(0, 0, 0.355, '#16222b')
    box(-0.32, -0.14, 0.64, 0.32, 0.13, p === player ? '#387994' : '#aa4434')
    dot(0, 0.05, 0.23, '#e8b58b')
    dot(0, -0.057, 0.232, '#342b2c')
    if (p === player) {
      ctx.beginPath()
      ctx.moveTo(0, 0.59)
      ctx.lineTo(-0.125, 0.434)
      ctx.lineTo(0.125, 0.434)
      ctx.fillStyle = ink
      ctx.fill()
    }
    ctx.restore()
    label(p === player ? '你' : p.name || (p !== people.host && p.label) || host, p.x, p.z - 0.62, 2.3, ink)
  }
  ctx.restore()
}
