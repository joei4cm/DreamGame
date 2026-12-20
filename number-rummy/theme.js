// A local setting. Changing scenery never rebuilds the game or sends a move.
const pref = 'jaffa.scenery.1'
export let theme = 'coast'
try {
  if (localStorage.getItem(pref) === 'israel') theme = 'israel'
} catch {}
export const names = { coast: '地中海', israel: '以色列' }
const titles = { coast: '雅法落日', israel: '耶路撒冷之夜' }
const symbols = {
  coast:
    '<svg aria-hidden="true" viewBox="0 0 28 28"><path d="M5 16 14 3V16ZM16 16V6L23 16ZM3 18H25L21 22H8Z"/><path d="M3 25q4-3 8-1t8 0q3-1 6 0" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  israel:
    '<svg aria-hidden="true" viewBox="0 0 28 28"><path d="M14 2 25 20H3ZM14 26 3 8H25Z" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linejoin="round"/></svg>',
}
export function switcher(compact = false) {
  if (compact) return '<button class="quiet scenery" data-act="scenery">' + current() + '</button>'
  return (
    '<span class="scenes" role="group" aria-label="选择牌桌风格">' +
    Object.keys(names)
      .map(
        (key) =>
          '<button data-act="scenery:' +
          key +
          '" title="' +
          titles[key] +
          '" aria-pressed="' +
          (theme === key) +
          '">' +
          symbols[key] +
          names[key] +
          '</button>',
      )
      .join('') +
    '</span>'
  )
}
export const stamp =
  '<span class="port">✦　JAFFA　·　雅法落日　✦</span><span class="stone">✧　<span lang="he" dir="rtl">ירושלים</span>　·　耶路撒冷之夜　✧</span>'
export const emblem =
  '<span class="port">' + symbols.coast + '</span><span class="stone">' + symbols.israel + '</span>'
function current() {
  return symbols[theme] + names[theme]
}
export function sceneTo(next) {
  theme = next === 'israel' ? 'israel' : 'coast'
  document.documentElement.dataset.theme = theme
  document.title = '海风拉密 · ' + titles[theme]
  document.querySelector('meta[name="theme-color"]').content = theme === 'coast' ? '#0b333d' : '#101936'
  for (const b of document.querySelectorAll('.scenes button'))
    b.setAttribute('aria-pressed', b.dataset.act.endsWith(':' + theme))
  for (const b of document.querySelectorAll('.scenery')) {
    b.innerHTML = current()
    b.title = '切换到' + names[opposite()]
  }
  try {
    localStorage.setItem(pref, theme)
  } catch {}
}
export function opposite() {
  return theme === 'coast' ? 'israel' : 'coast'
}
sceneTo(theme)
