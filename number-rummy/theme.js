// A local setting. Changing scenery never rebuilds the game or sends a move.
const pref = 'jaffa.scenery.1'
export const names = {
  coast: '地中海', israel: '以色列', sakura: '富士樱', fjord: '北极光', nile: '尼罗河',
}
const titles = {
  coast: '雅法落日', israel: '耶路撒冷之夜', sakura: '河口湖花见', fjord: '峡湾星夜', nile: '吉萨暮航',
}
const meta = {
  coast: ['JAFFA', '#0b333d', 'coast'],
  israel: ['<span lang="he" dir="rtl">ירושלים</span>', '#101936', 'jerusalem'],
  sakura: ['KAWAGUCHIKO', '#4a1f37', 'sakura'],
  fjord: ['LOFOTEN', '#092c40', 'fjord'],
  nile: ['GIZA', '#432124', 'nile'],
}
const marks = {
  coast: '<path d="M5 16 14 3V16ZM16 16V6L23 16ZM3 18H25L21 22H8Z"/><path d="M3 25q4-3 8-1t8 0q3-1 6 0" fill="none" stroke="currentColor" stroke-width="2"/>',
  israel: '<path d="M14 2 25 20H3ZM14 26 3 8H25Z" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linejoin="round"/>',
  sakura: '<path d="M14 12Q7 6 12 1L14 3 16 1Q21 6 14 12M12 14Q4 18 1 11L4 10 3 7Q11 6 12 14M16 14Q17 6 25 7L24 10 27 11Q24 18 16 14M13 16Q16 24 8 26L8 23 5 23Q6 16 13 16M15 16Q22 16 23 23H20V26Q12 24 15 16"/>',
  fjord: '<path d="M14 2V26M3.6 8L24.4 20M3.6 20L24.4 8M11 4L14 7 17 4M11 24L14 21 17 24M4 12L8 10 7 6M24 12L20 10 21 6M4 16L8 18 7 22M24 16L20 18 21 22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
  nile: '<circle cx="8" cy="8" r="4"/><path d="M2 23L14 6L26 23H19L14 10 16 23Z"/>',
}
const symbols = Object.fromEntries(Object.entries(marks).map(([key, path]) => [
  key, '<svg aria-hidden="true" viewBox="0 0 28 28">' + path + '</svg>',
]))
export let theme = 'coast'
try {
  const saved = localStorage.getItem(pref)
  if (Object.hasOwn(names, saved)) theme = saved
} catch {}
const current = () => symbols[theme] + '<span>' + names[theme] + '</span>'
export function switcher() {
  return '<button class="quiet scenery" data-act="themes" aria-haspopup="dialog" aria-label="选择牌桌风格" title="选择牌桌风格">' +
    current() + '</button>'
}
export function gallery() {
  return '<h2>选择牌桌风格</h2><div class="gallery">' +
    Object.keys(names).map((key) =>
      '<button class="swatch" data-act="scenery:' + key + '" aria-pressed="' + (key === theme) +
      '" style="--preview:url(' + meta[key][2] + '.svg);--swatch:' + meta[key][1] + '">' +
      '<span>' + symbols[key] + names[key] + '</span><small>' + titles[key] + '</small></button>',
    ).join('') + '</div>'
}
const variants = (render) => Object.keys(names).map((key) =>
  '<span data-scenery="' + key + '">' + render(key) + '</span>',
).join('')
export const stamp = variants((key) => '✦　' + meta[key][0] + '　·　' + titles[key] + '　✦')
export const emblem = variants((key) => symbols[key])
export function sceneTo(next) {
  if (!Object.hasOwn(names, next)) return
  theme = next
  document.documentElement.dataset.theme = theme
  document.title = '海风拉密 · ' + titles[theme]
  document.querySelector('meta[name="theme-color"]').content = meta[theme][1]
  for (const b of document.querySelectorAll('.scenery')) b.innerHTML = current()
  try {
    localStorage.setItem(pref, theme)
  } catch {}
}
sceneTo(theme)
