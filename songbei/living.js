import { spec, rideName } from './vehicles.js'
import { initHistory, note, tension, calls, residents } from './residents.js'
import { frozen, dateOf } from './seasons.js'
// All transactions use the same wallet as street jobs. Absolute minutes survive midnight.
import { pins, buildings } from './addresses.js'
export const today = dateOf
export const at = (g, id) =>
  !g.heat &&
  !['act', 'chase'].includes(g.duty?.phase) &&
  (g.inside
    ? buildings[g.inside.key].id === id
    : Math.hypot(g.x - pins[id].x, g.z - pins[id].z) < (g.drive ? 6 : 5.4))
export const cars = [
  { name: '工作用车', speed: 16 },
  { name: '枣红旅行车', speed: 18, color: 0x962826, price: 68, load: 4 },
  { name: '松蓝轿车', speed: 22, color: 0x205576, price: 112 },
]
export const houses = { 14: 54, 18: 138 }
export const themes = ['暖炕红', '松柏绿', '靛蓝花布']
export const food = ['冻梨', '糖葫芦', '热豆浆']
export function initLiving(g) {
  g.block ??= {
    owned: [],
    home: 14,
    decor: {},
    car: 0,
    garage: {},
    friends: {},
    shifts: {},
    shop: null,
    best: 0,
  }
  initHistory(g)
  for (const id of g.met || [])
    if (!g.block.friends[id]) g.block.friends[id] = { points: g.sent?.includes(id) ? 3 : 1 }
}
export const homeRoom = (g) => g.inside && buildings[g.inside.key].id === g.block?.home
export const canAfford = (g, cost) => Number.isFinite(cost) && cost >= 0 && g.cash >= cost
export function buyHouse(g, id) {
  const b = g.block
  if (!at(g, id) || !houses[id] || b.owned.includes(id) || !canAfford(g, houses[id])) return false
  g.cash -= houses[id]
  b.owned.push(id)
  b.home = id
  return true
}
export function moveHome(g, id) {
  if (!at(g, id) || !(id === 14 || g.block.owned.includes(id))) return false
  g.block.home = id
  return true
}
export function decorate(g, i) {
  const b = g.block
  if (!homeRoom(g) || !b.owned.includes(b.home) || !themes[i]) return false
  b.decor[b.home] = i
  return true
}
export function vehicle(g) {
  return rideName(g)
}
// Exchanging cars at the dealership returns unowned vehicles to their
// owners. Never overwrite a stored car's condition with that of a stolen car.
export function switchCar(g, index, buy = false) {
  const b = g.block,
    c = cars[index]
  if (
    !c ||
    g.heat ||
    g.inside ||
    ['chase', 'act'].includes(g.duty?.phase) ||
    (b.car === index && !g.car.stolen)
  )
    return false
  if (index !== 0 && !at(g, 17) && !at(g, b.home)) return false
  if (index !== 0 && b.garage[index] == null) {
    if (!buy || !at(g, 17) || !canAfford(g, c.price)) return false
    g.cash -= c.price
    b.garage[index] = 100
  }
  if (g.car.stolen) {
    const i = g.parked.findIndex((p) => p.own === b.car)
    if (i >= 0) b.garage[b.car] = g.parked.splice(i, 1)[0].condition
    g.car = { x: g.car.x, z: g.car.z, angle: g.car.angle }
  } else b.garage[b.car] = g.condition
  b.car = index
  g.condition = b.garage[index] ?? 100
  return true
}
export function shift(g, id, correct) {
  const b = g.block
  const h = (g.minutes % 1440) / 60
  const rate = { 16: [5, 11, 28], 15: [8, 17, 32], 21: [0, 24, 20] }[id]
  if (!rate || !at(g, id) || h < rate[0] || h >= rate[1] || !correct || b.shifts[id] === today(g)) return 0
  b.shifts[id] = today(g)
  g.cash += rate[2]
  g.rep++
  return rate[2]
}
export const preference = (id) => id % 3
export function bond(g, id) {
  return g.block.friends[id] ?? { points: 0 }
}
export function level(points) {
  return points >= 9
    ? '知己'
    : points >= 5
      ? '好友'
      : points >= 3
        ? '熟人'
        : points >= 1
          ? '点头之交'
          : '初见'
}
export function remember(g, id, amount) {
  if (!g.block || !Number.isInteger(id) || id < 0 || id >= 36) return
  if (!g.met.includes(id)) g.met.push(id)
  const link = (g.block.friends[id] ??= { points: 0 })
  if (link.points < 9 && link.points + amount >= 9) {
    g.kits++
    g.rep += 2
  }
  link.points += amount
}
export function connect(g, id, kind, item) {
  const f = bond(g, id)
  if (!f.points || tension(g, id) || g.heat || g.duty?.phase === 'chase' || f[kind] === today(g))
    return false
  let points = 1
  if (kind === 'gift') {
    if (!food[item] || !canAfford(g, 4)) return false
    points = preference(id) === item ? 2 : 1
    g.cash -= 4
    f.present = item
  } else if (kind === 'invite') {
    if (
      !homeRoom(g) ||
      g.inside.guest != null ||
      (g.block.family?.id === id && g.block.family.married != null) ||
      f.points < 5 ||
      g.block.visitDay === today(g)
    )
      return false
    g.block.visitDay = today(g)
    g.inside.guest = id
    points = 2
    g.rep++
  } else if (kind !== 'call') return false
  remember(g, id, points)
  note(
    g,
    id,
    kind,
    kind === 'gift'
      ? '你送来的' + food[item] + (item === preference(id) ? '，正合我的口味！' : '，我带回家了。')
      : kind === 'invite'
        ? '上回到你家吃饭，那碗汤可真鲜。'
        : calls[residents[id].taste],
  )
  f[kind] = today(g)
  return true
}

export const goods = food
export const prices = [4, 6, 8]
export const shopNames = ['老街果铺', '冰糖小屋', '江畔豆坊']
export const demand = (g) => (today(g) + 1) % 3
export const friends = (g) => Object.values(g.block.friends).filter((f) => f.points >= 5).length
export function openShop(g) {
  if (!at(g, 20) || g.block.shop || !canAfford(g, 38)) return false
  g.cash -= 38
  g.block.shop = {
    stock: [4, 4, 4],
    price: 1,
    receipts: 0,
    total: 0,
    sales: 0,
    cost: 0,
    next: Math.floor(g.minutes / 30) + 1,
    brand: 0,
    level: 1,
  }
  return true
}
export function lot(g) {
  return 6 + spec(g).load
}
export function restock(g, i) {
  const s = g.block.shop
  const market = at(g, 16) && g.minutes % 1440 >= 300 && g.minutes % 1440 < 660
  if (!s || !goods[i] || (!at(g, 20) && !market)) return false
  const cost = lot(g) * (market ? 1 : 2)
  if (!canAfford(g, cost) || s.stock[i] + lot(g) > 24 * s.level) return false
  g.cash -= cost
  s.cost += cost
  s.stock[i] += lot(g)
  return true
}
export function upgrade(g) {
  const s = g.block.shop
  if (!s || !at(g, 20) || s.level !== 1 || !canAfford(g, 55)) return false
  g.cash -= 55
  s.level = 2
  return true
}
export function collectSales(g) {
  const s = g.block.shop
  if (!s || !at(g, 20) || !s.receipts) return 0
  const n = s.receipts
  s.receipts = 0
  g.cash += n
  return n
}
// Two pieces are set aside immediately. A named order survives closing time,
// sleep and reload until the player hands it over at the shop.
export function reserve(g, id) {
  const shop = g.block.shop
  const item = preference(id)
  if (
    !shop ||
    !g.met.includes(id) ||
    bond(g, id).points < 5 ||
    shop.order ||
    shop.orderDay === today(g) ||
    shop.stock[item] < 2
  )
    return false
  shop.stock[item] -= 2
  shop.order = { id, item }
  return true
}
export function handOver(g) {
  const shop = g.block.shop
  if (!shop?.order || !at(g, 20)) return false
  const { id, item } = shop.order
  const amount = bond(g, id).points >= 9 ? 20 : 16
  shop.total += amount
  shop.sales += 2
  shop.receipts += amount
  shop.last = '街坊预订 · ' + goods[item] + ' × 2　＋' + amount + ' 元'
  shop.orderDay = today(g)
  delete shop.order
  remember(g, id, 1)
  note(g, id, '留货', '你特意给我留了两份' + goods[preference(id)] + '。')
  return true
}
// Replay every crossed half hour on sleep/wait. The same trading day is never booked twice.
export function tradeTick(g) {
  const s = g.block?.shop
  if (!s || g.minutes < s.next * 30) return
  const regulars = Math.min(2, friends(g))
  while (s.next * 30 <= g.minutes) {
    const tick = s.next++,
      h = (tick % 48) / 2
    if (h < 6 || h >= 22) continue
    const pick = (Math.floor(tick / 48) + 1) % 3
    const item = tick % 2 ? pick : (tick / 2) % 3
    const visitors = (tick * 7 + Math.floor(tick / 48)) % 5
    if (visitors + regulars + (item === pick ? 1 : 0) + (item === s.brand ? 1 : 0) < s.price * 2) continue
    const qty = Math.min(s.stock[item], s.level + (s.price === 0 ? 1 : 0) + (regulars === 2 ? 1 : 0))
    if (!qty) continue
    s.stock[item] -= qty
    const sale = prices[s.price] * qty
    s.total += sale
    s.receipts += sale
    s.sales += qty
    s.last = goods[item] + ' × ' + qty + '　＋' + sale + ' 元'
  }
}
export const gates = [
  [-20, 132],
  [-31, 140],
  [-20, 149],
  [-5, 148],
  [4, 140],
  [-6, 132],
  [-20, 132],
].map(([x, z], i) => ({ x, z, name: '冰旗 ' + (i + 1) }))
export function startRace(g) {
  if (!frozen(g) || g.drive || g.inside || !at(g, 19) || g.block.race) return false
  g.block.race = { next: 0, time: 0 }
  return true
}
export function skateTick(g, dt) {
  const b = g.block,
    r = b?.race
  if (!r) return
  if (g.drive || g.heat || g.inside || g.z < 100) {
    delete b.race
    return
  }
  if (r.next) r.time += dt
  const p = gates[r.next]
  if (Math.hypot(g.x - p.x, g.z - p.z) > 2.4) return
  if (++r.next < gates.length) return
  const time = Math.round(r.time * 10) / 10
  const cash = b.shifts[19] !== today(g) ? (time < 14 ? 35 : 24) : 0
  b.shifts[19] = today(g)
  g.cash += cash
  b.best = b.best ? Math.min(b.best, time) : time
  delete b.race
  return '滑完一圈！' + time + ' 秒　最佳 ' + b.best + ' 秒' + (cash ? '　奖金 ' + cash + ' 元' : '')
}
