// Page references and component assumptions are in RULES.md.
export const tuning = {
  hire: [0, 1, 3, 6, 10, 15],
  premium: [1, 2, 1],
  applause: [0, 0, 1, 2, 2, 3, 3],
  fans: [
    [0, 2],
    [0, 1],
    [0, 2],
  ],
  tables: [2, 3, 4],
  critic: [3, 3, 2, 2, 1, 1, 0, 0, 0],
  dinner: [1, 1, 1, 2, 2, 2, 2, 3, 3],
  awards: [
    [14, 8, 5],
    [12, 7, 4],
    [10, 6, 3],
  ],
  // Only the middle two-player reverse is visible on p. 2.
  twoAwards: [
    [14, 7],
    [12, 6],
    [10, 5],
  ],
  billboardSlots: 10,
  noteCopies: [9, 8, 8, 8],
  marketSize: [0, 0, 4, 5, 6],
  promoByType: ['joao', 'vital', 'marina'],
  starTotals: [0, 10, 15, 21, 28, 28],
  sheetTotals: [0, 3, 6, 10, 15],
}
export const instruments = ['葡萄牙吉他', '歌手', '古典吉他']
export const shades = ['灰', '黑', '棕']
export const notes = ['谱号', '♩', '♫', '三连音']
// v12 pp. 2, 3 and 8 show five faces. The other thirteen are
// supplemental patterns. The first 12 form the two-seat deck.
export const scores = [
  ['Lopes', 3, 1, 2],
  ['Mouraria', 3, 1, 3],
  ['Cravo', 5, 1, 2, 3],
  ['Menor', 7, 1, 2, 2],
  ['Corrido', 7, 1, 1, 3],
  ['Sé', 3, 2, 3],
  ['Luar', 3, 2, 3],
  ['Tejo', 5, 1, 2, 3],
  ['Alfama', 7, 1, 1, 2],
  ['Madrugada', 7, 2, 3, 3],
  ['Lisboa', 7, 1, 3, 3],
  ['Noite', 7, 2, 2, 3],
  ['Rosa', 3, 1, 2],
  ['Vela', 3, 1, 3],
  ['Rua', 5, 1, 2, 3],
  ['Mar', 5, 1, 2, 3],
  ['Saudade', 7, 1, 2, 2],
  ['Baixa', 7, 1, 3, 3],
]
export const names = [
  ['Ângelo', 'Custódio', 'Vilela', 'Pedro', 'José', 'Luís'],
  ['Carmo', 'Carlos', 'Maria', 'Manuel', 'Sandra', 'Rute'],
  ['André', 'Bernardo', 'Ricardo', 'Marco', 'Lativ', 'Jorge'],
]
// Printed tiles, the market, billboards and both stages share these casts.
// Keep old local / network saves and the three promo tiles recognizable.
export function likeness(type, name) {
  const index = names[type].indexOf(name)
  if (index >= 0) return index
  if (type === 1 && name === 'Vital') return 1
  if ((type === 1 && name === 'Rui') || (type === 2 && name === 'Vítor')) return 3
  return 0
}
export const symbols = [
  [2, 0, 1, 3, 1, 0],
  [1, 0, 2, 3, 2, 0],
  [0, 1, 0, 2, 3, 3],
]
export const areas = ['西市', '东市', '西街', '东街', '排练室', '西看板', '东看板', '关店']
export const venue = ['蓝瓷', '石榴', '月桂', '落日']
export const rewards = [
  ['领 1 元', '吧台接客', '花 1 元接客'],
  ['领 1 元', '吧台接客', '花 1 元接客'],
  ['领 1 元', '花 1 元拿音符', '花 2 元拿音符'],
  ['领 1 元', '花 1 元拿音符', '花 2 元拿音符'],
  ['领 2 元', '付费升名气', '付费升名气'],
  ...Array.from({ length: 2 }, () => ['领 2 元', '拿音符', '吧台接客']),
]

export function house(g, id) {
  return g?.alfama && id === 1 ? 'Alfama' : venue[g?.ps[id]?.color ?? id]
}
