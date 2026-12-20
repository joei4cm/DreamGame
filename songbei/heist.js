// Store tills and the cash carried during a chase are separate from the player's wallet.
import { buildings, pins, doorway } from './addresses.js'
import { business } from './clock.js'
import { leave } from './rooms.js'
import { hurt, note, residents } from './residents.js'
import { alarm } from './safety.js'

const tills = {
  商店: 23,
  饭馆: 18,
  书店: 14,
  影厅: 25,
  浴池: 20,
  车间: 29,
}
export const isStore = (b) => !!b && b.id !== 7 && Object.hasOwn(tills, b.kind)

export function offer(g, b) {
  if (!isStore(b)) return { available: false, why: '这里没有收银处。' }
  const busy = g.minutes - (g.lastRaid ?? -Infinity) < 90
  const level = b.kind === '车间' || b.id === 16 || busy ? 2 : 1
  const day = Math.floor(g.minutes / 1440)
  const small = tills[b.kind] + ((b.key * 5 + day * 3) % 8)
  const large = small * 2 + (level === 2 ? 12 : 4)
  const rest = g.tills?.[b.key] - g.minutes
  const status = business(g, b)
  let why = ''
  if (g.heat || ['act', 'chase'].includes(g.duty?.phase)) why = '请先处理眼前的警情。'
  else if (b.id === 20 && g.block?.shop) why = '这是你自己经营的店。'
  else if (rest > 0) why = '店家刚报了警，钱箱已清空。再过 ' + Math.ceil(rest / 60) + ' 小时补款。'
  else if (!status.open) why = b.name + '已打烊。' + status.text
  return { available: !why, why, level, small, large }
}

function atStore(g, b) {
  if (g.block?.boat || g.drive) return false
  if (g.inside) return g.inside.key === b.key
  const pin = pins[b.id]
  return doorway(g) === b || (pin && Math.hypot(pin.x - g.x, pin.z - g.z) < 5.4)
}

export function rob(g, store, big = false) {
  const b = buildings[store?.key]
  const deal = offer(g, b)
  if (!deal.available) return deal.why
  if (!atStore(g, b)) return '下车走到' + b.name + '门口，或进店找' + b.host + '。'
  const loot = big ? deal.large : deal.small
  const level = deal.level + Number(!!big)
  const penalty = 2 * level + (g.role === 0 ? 3 : 1)
  const witness = g.people
    .filter((n) => !n.hidden && residents[n.id])
    .map((n) => ({ id: n.id, d: Math.hypot(n.x - g.x, n.z - g.z) }))
    .filter((n) => n.d < 8)
    .sort((a, b) => a.d - b.d)[0]
  if (witness) {
    hurt(g, witness.id, '上回在' + b.name + '，我亲眼看见你拿着钱跑出来。')
    const who = residents[witness.id]
    note(g, who.kin, '家信', who.name + '说在' + b.name + '看见了你，那天街上全是警笛声。')
  }
  leave(g)
  g.lastRaid = g.minutes
  ;(g.tills ??= {})[b.key] = g.minutes + 1440
  g.rep -= penalty
  alarm(g, level, b.name + '抢劫案')
  Object.assign(g.patrol, { loot, store: b.key, witness: witness?.id })
  return (
    b.host +
    '报警了！赃款 ¥' +
    loot +
    ' · 人缘 −' +
    penalty +
    (witness ? ' · ' + residents[witness.id].name + '目击' : '') +
    ' · 脱逃后入账'
  )
}

export function dropLoot(g) {
  if (!g.patrol?.loot) return '没有携带赃款。'
  g.patrol.loot = 0
  g.heat = Math.max(1, g.heat - 1)
  g.patrol.backup.length = g.heat - 1
  g.rep++
  return '追回全部赃款，人缘 +1。仍有' + g.heat + '星警情。'
}
