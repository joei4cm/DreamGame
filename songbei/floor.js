import { homeRoom } from './living.js'
import { identity } from './life.js'
import { roomOf } from './rooms.js'
import { buildings } from './addresses.js'
export function floor(ctx, g) {
  const player = g.inside,
    home = homeRoom(g),
    host =
      home && player.guest != null ? identity({ id: player.guest }) : buildings[player.key].host
  const b = buildings[player.key],
    room = roomOf[player.key]
  const s = Math.min((innerWidth - 25) / 10, (innerHeight - 165) / 8)
  ctx.save()
  ctx.translate(innerWidth / 2, innerHeight * 0.507)
  ctx.fillStyle = '#c0996d'
  ctx.fillRect(-5 * s, -4 * s, s * 10, s * 8)
  ctx.fillStyle = home ? ['#853b24', '#185858', '#224979'][g.block.decor[b.id] || 0] : '#853b24'
  ctx.fillRect(-1.2 * s, -2.9 * s, s * 2.4, s * 6.7)
  ctx.font = 'bold ' + Math.min(16, s * 0.42) + 'px sans-serif'
  ctx.textAlign = 'center'
  for (const o of room.objects) {
    ctx.fillStyle = o === room.focus ? '#852d28' : '#453638'
    ctx.fillRect((o.x - o.w) * s, (o.z - o.l) * s, o.w * 2 * s, o.l * 2 * s)
    ctx.fillStyle = o === room.focus ? '#ffe488' : '#ffeec4'
    ctx.fillText(o.kind, o.x * s, (o.z + 0.149) * s, o.w * 1.9 * s)
  }
  for (const p of home && player.guest == null ? [player] : [room.host, player]) {
    ctx.fillStyle = p === player ? '#fff' : '#ffc047'
    ctx.strokeStyle = '#362931'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(p.x * s, p.z * s, s * 0.397, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    const x = p.x * s,
      y = (p.z - 0.639) * s
    ctx.strokeText(p === player ? '你' : host, x, y)
    ctx.fillText(p === player ? '你' : host, x, y)
  }
  ctx.restore()
}
