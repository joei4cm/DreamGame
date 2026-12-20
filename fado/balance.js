// Values read from the supplied restaurant and city boards. The illustrated
// three-player side is also used to infer two-player billboard values.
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
  marketSize: [0, 0, 4, 5, 6],
  promoByType: ['joao', 'vital', 'marina'],
  starTotals: [0, 10, 15, 21, 28, 36],
  sheetTotals: [0, 3, 6, 10, 15],
}
export const instruments = ['葡萄牙吉他', '歌手', '古典吉他']
export const shades = ['灰', '黑', '棕']
export const notes = ['谱号', '♩', '♫', '三连音']
// Examples on the board plus a supplementary deck, since no complete
// inventory or tile backs are shown. 0 is the clef printed on each score.
export const scores = [
  ['Menor', 7, 1, 2, 2],
  ['Mouraria', 3, 1, 3],
  ['Lopes', 3, 1, 2],
  ['Cravo', 5, 2, 3],
  ['Corrida', 5, 1, 1, 2],
  ['远航', 3, 2, 2],
  ['蓝瓷', 5, 1, 1, 3],
  ['旧码头', 7, 2, 3, 3],
  ['阿尔法玛', 3, 1, 1],
  ['白帆', 7, 1, 2, 3],
  ['离歌', 5, 3, 3],
  ['晚祷', 5, 1, 1, 1],
  ['橘园', 7, 2, 2, 3],
  ['信笺', 3, 1, 3],
  ['摇篮', 5, 2, 3],
  ['波浪', 7, 1, 2, 2],
  ['归途', 3, 1, 2],
  ['烛光', 5, 1, 1, 2],
  ['晨露', 3, 2, 2],
  ['街角', 7, 1, 3, 3],
  ['海盐', 5, 1, 1, 3],
  ['月桂', 7, 1, 2, 3],
  ['石阶', 5, 3, 3],
  ['河口', 3, 1, 1],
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
  [2, 0, 1, 3, 0, 2],
  [1, 0, 2, 3, 1, 0],
  [0, 1, 2, 1, 3, 0],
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
