import { chapters } from './chapters.js'

// Field orders are gameplay specializations, not claims about historical people.
const talents = {
  screen: ['掩护', '全军减伤四成，持续八秒'],
  ambush: ['突袭', '近战增伤四成，持续九秒'],
  volley: ['齐射', '射程加三，远射增伤两成，持续十秒'],
  march: ['疾行', '解除迟滞，全军加速五成，持续八秒'],
  muster: ['动员', '训练和工坊产速翻倍，持续十二秒'],
  mend: ['整备', '全军恢复两成兵力并修复建筑'],
}
export function leader(g, s) {
  const c = chapters[g.chapter]
  const name = s ? c.enemy : c.leader
  const key =
    {
      摩西: 'screen',
      约书亚: 'march',
      基甸: 'ambush',
      大卫: 'volley',
      巴拉: 'march',
      尼希米: 'mend',
      法老: 'march',
      西西拉: 'march',
      歌利亚: 'ambush',
      以利沙: 'screen',
      扫罗: 'muster',
      约拿单: 'ambush',
      亚伯兰: 'march',
      希西家: 'mend',
      西拿基立: 'muster',
      射手: 'volley',
      守军: 'screen',
    }[name] || Object.keys(talents)[(g.chapter + 3 * s) % 6]
  return { key, name, title: talents[key][0], tip: talents[key][1] }
}
export const kits = {
  balm: ['药囊', 26, 4, 6, '选中部队各恢复最多三十点兵力'],
  shield: ['藤盾', 8, 18, 8, '选中部队减伤三成，持续十二秒'],
  arrows: ['箭囊', 12, 15, 7, '选中远程部队射速提高五成，持续十四秒'],
}
export function depot(a) {
  return (a.depot ??= {
    stock: { balm: 0, shield: 0, arrows: 0 },
    job: null,
    focus: 0,
    ready: 0,
    until: 0,
  })
}
export const active = (g, s, skill) => {
  const state = g.stores?.[s]?.depot
  return state?.skill === skill && state.until > g.time
}
function flash(g, u) {
  g.effects.push({ kind: 'rally', x: u.x, z: u.z, id: u.id, time: g.time })
}
export function invoke(g, s) {
  const a = depot(g.stores[s])
  if (g.winner !== null || g.duel || a.ready > g.time) return false
  const { key } = leader(g, s)
  a.skill = key
  a.until = g.time + { screen: 8, ambush: 9, volley: 10, march: 8, muster: 12, mend: 0 }[key]
  a.ready = g.time + 36
  for (const u of g.units) {
    if (!u.hp || u.s !== s) continue
    if (key === 'march') u.stun = u.retreat = 0
    if (key === 'mend') u.hp = Math.min(u.max, u.hp + u.max * 0.2)
    flash(g, u)
  }
  if (key === 'mend')
    for (const p of g.sites) if (p.structure && p.hp && p.s === s) p.hp = Math.min(p.max, p.hp + 50)
  return true
}
export function manufacture(g, s, k) {
  const a = g.stores[s],
    d = depot(a)
  if (g.winner !== null || g.duel || !Object.hasOwn(kits, k)) return '不可用'
  if (d.job) return '工坊忙碌'
  if (d.stock[k] >= 3) return '库存已满'
  const [, food, wood, time] = kits[k]
  if (a.food < food) return '粮草不足'
  if (a.wood < wood) return '木材不足'
  a.food -= food
  a.wood -= wood
  d.job = { k, left: time }
  return ''
}
export function equip(g, s, k, ids) {
  const d = depot(g.stores[s])
  if (g.winner !== null || g.duel || !d.stock[k]) return '不可用'
  const targets = g.units.filter(
    (u) =>
      u.hp &&
      u.s === s &&
      ids.includes(u.id) &&
      (k === 'arrows'
        ? u.shot && !u.hero && !(u.quiver > g.time)
        : k === 'balm'
          ? u.hp < u.max
          : !(u.shield > g.time)),
  )
  if (!targets.length) return '请先选择适用部队'
  d.stock[k]--
  for (const u of targets) {
    if (k === 'balm') u.hp = Math.min(u.max, u.hp + 30)
    if (k === 'shield') u.shield = g.time + 12
    if (k === 'arrows') u.quiver = g.time + 14
    flash(g, u)
  }
  return ''
}
export function supplyStep(g, s, dt) {
  const a = g.stores[s],
    d = depot(a)
  const elapsed = dt * (active(g, s, 'muster') ? 2 : 1)
  if (d.job && (d.job.left -= elapsed) <= 0) {
    const k = d.job.k
    d.stock[k]++
    d.job = null
    a.report = kits[k][0] + '已入库'
    a.revision++
  }
  return elapsed
}
export function warCouncil(g, s, troops, foes) {
  const a = g.stores[s],
    d = depot(a)
  const contact = troops.some((u) => foes.some((v) => Math.hypot(u.x - v.x, u.z - v.z) < 10))
  const hurt = troops.some((u) => u.hp < u.max * 0.7)
  const skill = leader(g, s).key
  if (skill === 'muster' ? a.queue.length : skill === 'mend' ? hurt : contact) invoke(g, s)
  const ids = troops.map((u) => u.id)
  if (hurt) equip(g, s, 'balm', ids)
  if (contact) for (const k of ['shield', 'arrows']) equip(g, s, k, ids)
  if (a.food > 37 && a.wood >= 18 && !d.job) {
    const k = hurt ? 'balm' : troops.some((u) => u.shot) && g.round % 2 ? 'arrows' : 'shield'
    if (!d.stock[k]) manufacture(g, s, k)
  }
}
