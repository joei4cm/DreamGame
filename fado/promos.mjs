// House of Fado — Promo Musician Tiles. Base rules supply actual hire prices,
// the four notation symbols, fame changes, and legal closing steps.
export const artists = Object.freeze({
  joao: Object.freeze({ name: 'João', start: 2 }),
  vital: Object.freeze({ name: 'Vital', start: 3 }),
  marina: Object.freeze({ name: 'Marina', start: 2 }),
})

function check(condition, message) {
  if (!condition) throw new Error(message)
}

// Enumerating at most 6³ triples avoids an unbounded reroll loop.
// Return the original tiles so the caller can retain printed base-game data.
export function selectReplacements(tiles, random = Math.random) {
  const groups = new Map()
  for (const tile of tiles) {
    check(tile.type != null && tile.notation != null, '缺少乐手类型或记谱符号')
    if (!groups.has(tile.type)) groups.set(tile.type, [])
    groups.get(tile.type).push(tile)
  }
  const types = [...groups.values()]
  check(types.length === 3 && types.every((group) => group.length === 6), '需要三类各六位基础乐手')
  const options = []
  for (const a of types[0])
    for (const b of types[1])
      for (const c of types[2]) {
        if (new Set([a.notation, b.notation, c.notation]).size === 3) options.push([a, b, c])
      }
  check(options.length, '没有记谱符号互不重复的组合')
  const removed = options[Math.floor(random() * options.length)]
  return { removed, kept: tiles.filter((tile) => !removed.includes(tile)) }
}

export function promo(id) {
  check(Object.hasOwn(artists, id), '未知乐手')
  return { id, fame: null, spent: false }
}

// A restaurant only needs one promotional slot. The caller passes its
// state after any departing musician has left. No notation is awarded.
export function recruit({ slot, money }, musician, price) {
  check(!slot, '餐厅最多同时拥有一位特邀乐手')
  check(
    Number.isInteger(price) && price >= 0 && Number.isInteger(money) && money >= price,
    '须先付清费用',
  )
  const instant = musician.id === 'marina' && !musician.spent
  const fame = musician.fame ?? artists[musician.id].start
  return {
    money: money - price + (instant ? 2 : 0),
    slot: { ...musician, fame, spent: musician.spent || instant },
  }
}

// Resolve before returning the outgoing tile, even for João's dismissal turn.
// Tokens are deliberately not real customers and cannot pay other rewards.
export function closingBonus(musician, { critic = false, prestigeCubes = 0, colors = [] } = {}) {
  check(musician && !musician.spent, '本次聘用的奖励已用完')
  if (musician.id === 'joao') {
    check(critic && prestigeCubes > 0, '需要评论家在场且有可移除的声望方块')
    return { slot: { ...musician, spent: true }, extraCubes: 1 }
  }
  check(
    musician.id === 'vital' && colors.length === 2 && colors.every((c) => c != null),
    '须指定两个掌声的颜色',
  )
  return { slot: { ...musician, spent: true }, fameOnlyApplause: [...colors] }
}

export function release(musician) {
  // Dismissal and billboard promotion both reset the ability, not its fame.
  return { ...musician, spent: false }
}
