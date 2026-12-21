import { nearest, used, capacity } from './world.js'
export const defaults = () => [1, 0, 0, 0, 0, 0]
export const kit = () => ({ iron: 0, raw: 0, gem: 0, soup: 0, staff: false, armor: false, socket: 0 })
export function validEquipment(s) {
  const k = s.kit,
    l = s.look
  return (
    k &&
    Array.isArray(l) &&
    l.length === 6 &&
    l.every((v, i) => Number.isInteger(v) && (i ? v >= -100 && v <= 100 : v >= 0 && v < 6)) &&
    ['iron', 'raw', 'gem', 'soup', 'socket'].every(
      (n) => Number.isInteger(k[n]) && k[n] >= 0 && k[n] <= 100,
    ) &&
    k.socket <= 2 &&
    typeof k.staff === 'boolean' &&
    typeof k.armor === 'boolean' &&
    (!k.socket || (k.socket === 1 ? k.staff : k.armor))
  )
}
export const recipes = [
  ['麦粥', '生命 +45 · 体力全满', { grain: 1 }],
  ['铁箍行路杖', '杖击伤害 +5', { wood: 1, iron: 1 }, 'staff'],
  ['护臂', '受击伤害 −3', { iron: 2 }, 'armor'],
  ['切磨宝石', '原石磨成一枚宝石', { raw: 1 }],
  ['镶嵌 · 行路杖', '杖击额外 +3', { gem: 1 }, 'staff'],
  ['镶嵌 · 护臂', '额外减伤 2', { gem: 1 }, 'armor'],
  ['卸下宝石', '取回完整宝石', {}],
]
export const ingredients = { grain: '麦穗', wood: '木料', iron: '铁料', raw: '原石', gem: '宝石' }
export function station(s) {
  const p = nearest(s)
  return !s.dead &&
    !s.finished &&
    !s.battle &&
    p &&
    (p.kind === 'oven' || (p.kind === 'camp' && used(s, p)))
    ? p
    : null
}
export function missing(s, i) {
  const k = s.kit,
    recipe = recipes[i]
  if (!station(s) || !recipe) return '请靠近面包炉或点燃的营火'
  if (i === 6) return k.socket ? '' : '尚未镶嵌'
  if (i === 1 || i === 2) {
    if (k[recipe[3]]) return '已装备'
  }
  if (i === 4 || i === 5) {
    if (!k[recipe[3]]) return '请先制作装备'
    if (k.socket) return '请先卸下宝石'
  }
  for (const [name, n] of Object.entries(recipe[2])) if ((s.pack[name] ?? k[name]) < n) return '材料不足'
  return ''
}
export function craft(s, i) {
  if (!Number.isInteger(i) || missing(s, i)) return false
  const k = s.kit
  for (const [name, n] of Object.entries(recipes[i][2])) {
    const src = name in s.pack ? s.pack : k
    src[name] -= n
  }
  if (i === 0) k.soup++
  else if (i === 1) k.staff = true
  else if (i === 2) k.armor = true
  else if (i === 3) k.gem++
  else if (i === 6) {
    k.socket = 0
    k.gem++
  } else {
    k.socket = i - 3
  }
  return true
}
export function eat(s) {
  if (!s.kit.soup || (s.hp >= capacity(s) && s.sp === 100)) return false
  s.kit.soup--
  s.hp = Math.min(capacity(s), s.hp + 45)
  s.sp = 100
  return true
}
