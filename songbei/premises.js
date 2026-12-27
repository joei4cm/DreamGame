// Shop interaction anchors in floor coordinates. Used by collision, navigation,
// visible markers, aiming, sales and the indoor cast.
import { buildings } from './addresses.js'
import { stock, purchase, owned, spendItem } from './garage.js'
import { business } from './clock.js'
import lines from './shopLines.json' with { type: 'json' }
const meal = { dumplings: ['酸菜馅饺子', 3, 22], noodles: ['手擀面', 2, 14] }
const memo = new WeakMap()
export function fixtures(b, room) {
  if (memo.has(room)) return memo.get(room)
  const food = b.kind === '饭馆',
    shop = b.kind === '商店',
    garage = b.kind === '车间',
    books = b.kind === '书店'
  const anchors = {
    host: { ...room.host, label: b.host, y: 1.97 },
    focus: { ...room.focus, label: room.focus.kind, y: 1.79 },
  }
  if (food || shop || garage || books) {
    const seat = food ? room.objects[2] : null
    anchors.patron = seat
      ? {
          x: seat.x + 0.66,
          z: seat.z - 0.91,
          r: 0.27,
          y: 1.55,
          label: '冰场姑娘',
          request: 'skater',
          need: 'brew',
        }
      : {
          x: room.host.x < 0 ? 0.78 : -1.41,
          z: room.host.x < 0 ? 0.17 : -0.71,
          r: 0.34,
          y: 1.98,
          label: garage ? '老钳工' : books ? '读者' : '冰场姑娘',
          request: garage ? 'fitter' : books ? 'reader' : 'skater',
          need: garage ? 'parts' : books ? null : 'brew',
        }
    anchors.driver = {
      x: food ? -1.32 : 1.76,
      z: food ? 2.98 : 2.61,
      angle: food ? 2.14 : -2.21,
      y: 2.03,
      r: 0.35,
      label: '夜班司机',
      request: 'driver',
      need: 'cell',
    }
    const shelf = room.objects[1],
      desk = room.objects[2]
    const ticket = (item, x, z, y) => ({ x, z, y, label: meal[item]?.[0] || stock[item][0], item })
    if (food) {
      anchors.diner = {
        x: shelf.x - 0.737,
        z: shelf.z - 0.874,
        y: 1.6,
        label: '老食客',
        request: 'shared',
        r: 0.27,
      }
      anchors.plate = ticket(b.key === 39 ? 'dumplings' : 'noodles', shelf.x + 0.37, shelf.z + 0.22, 1.18)
      anchors.goods = ticket('brew', desk.x - 0.66, desk.z + 0.25, 1.29)
    } else {
      anchors.plate = ticket(
        garage ? 'wrench' : books ? 'cell' : 'brew',
        shelf.x + 0.56,
        shelf.z + 0.37,
        1.36,
      )
      anchors.goods = ticket(
        garage ? 'parts' : books ? 'brew' : 'cell',
        desk.x - (garage ? 0.66 : 0.156),
        desk.z + 0.3,
        1.26,
      )
    }
  }
  memo.set(room, anchors)
  return anchors
}
export function nearestFixture(p, targets) {
  let result = null,
    best = Infinity
  for (const [key, o] of Object.entries(targets)) {
    const dx = o.x - p.x,
      dz = o.z - p.z,
      d = Math.hypot(dx, dz)
    if (d > (key === 'focus' || key === 'host' ? 2.62 : 2.06)) continue
    const alignment = (dx * Math.sin(p.angle) + dz * Math.cos(p.angle)) / Math.max(0.01, d)
    const cost = d - 0.76 * alignment
    if (cost < best) {
      best = cost
      result = key
    }
  }
  return result
}
export function shopIntro(b) {
  if (b.key === 39) return 'dumpling'
  if (b.kind === '饭馆') return 'noodles'
  if (b.kind === '书店' && b.id !== 10) return 'books'
  if (b.kind === '车间' && b.id !== 7) return 'parts'
  if (b.kind === '商店' && /姐|姨/.test(b.host)) return 'shelf'
}
function allowed(g, b) {
  return g.inside?.key === b.key && !g.heat && !(g.tills?.[b.key] > g.minutes) && business(g, b).open
}
export function shopOffer(g, b, target) {
  const { item, need, request } = target
  if (item) {
    const dish = meal[item]
    const price = dish ? dish[1] : stock[item][2]
    return {
      text: dish ? '现点现做 · 健康 +' + dish[2] : stock[item][3] + ' · 已有 ' + owned(g, item),
      button: (dish ? '趁热吃' : '放进背包') + ' · ¥' + price,
      run: () => {
        if (!allowed(g, b)) return { text: '暂时不能交易' }
        if (g.cash < price) return { text: '钱不够' }
        if (dish) {
          if (g.hp >= 100 && g.lastMeal === g.minutes) return { text: '已经吃饱了' }
          g.lastMeal = g.minutes
          g.cash -= price
          g.hp = Math.min(100, g.hp + dish[2])
          return {
            text: '健康 ' + Math.round(g.hp) + ' · 身上 ¥' + g.cash,
            line: b.key === 39 ? 'tea' : null,
          }
        }
        return {
          text: purchase(g, item) ? target.label + ' × ' + owned(g, item) + ' · 身上 ¥' + g.cash : '背包已满',
        }
      },
    }
  }
  if (request === 'shared') return { line: request }
  const id = b.key + '-' + request
  const served = () => g.shopHelp?.[id] === Math.floor(g.minutes / 1440)
  if (served()) return { line: request === 'skater' || request === 'reader' ? 'still' : request + 'Thanks' }
  const price = need ? stock[need][2] + 2 : 0
  return {
    line: request,
    button: need ? '递上' + stock[need][0] + ' · +¥' + price : '告诉她旧书社的位置',
    text: need ? '背包 · ' + stock[need][0] + ' × ' + owned(g, need) : '',
    run: () => {
      if (!allowed(g, b) || served()) return { text: '暂时不能交易' }
      if (need && !spendItem(g, need)) return { text: '还缺' + stock[need][0] + '，可以去柜台看看。' }
      g.shopHelp ??= {}
      g.shopHelp[id] = Math.floor(g.minutes / 1440)
      g.rep++
      g.cash += price
      return { line: request + 'Thanks', text: '人缘 +1' + (price ? ' · +¥' + price : '') }
    },
  }
}
export function lineText(id) {
  return lines[id]?.[1]
}
export const shopAt = (g) => buildings[g.inside.key]

// Rotate lines only on an actual conversation, never on tooltip refresh.
export function nextLine(g, b, id) {
  if (id === 'driverThanks' || id === 'fitterThanks') return id.replace('Thanks', 'Done')
  if (!lines[id + 'Again']) return id
  const key = b.key + '-' + id
  g.shopChats ??= {}
  const previous = g.shopChats[key]
  g.shopChats[key] = !previous
  if (previous) return id + 'Again'
  return id === 'dumpling' && g.minutes % 1440 < 17 * 60 ? 'dumplingDay' : id
}
