const icons = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  heart:
    '<path d="M20.8 5.6a5.6 5.6 0 0 0-8 0L12 6.5l-.9-.9a5.6 5.6 0 0 0-8 8L12 22l8.8-8.4a5.6 5.6 0 0 0 0-8Z"/>',
  code: '<path fill="currentColor" stroke="none" d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.06c-3.06.67-3.71-1.3-3.71-1.3-.5-1.28-1.22-1.62-1.22-1.62-1-.69.08-.68.08-.68 1.1.08 1.69 1.14 1.69 1.14.98 1.69 2.58 1.2 3.21.92.1-.71.38-1.2.7-1.47-2.44-.28-5.02-1.22-5.02-5.45 0-1.2.43-2.19 1.14-2.96-.12-.28-.49-1.41.11-2.93 0 0 .93-.3 3.03 1.13a10.55 10.55 0 0 1 5.5 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.52.23 2.65.11 2.93.71.77 1.14 1.76 1.14 2.96 0 4.24-2.58 5.17-5.04 5.45.4.34.75 1.01.75 2.04v3.03c0 .29.2.64.76.53A11 11 0 0 0 12 1Z"/>',
  out: '<path d="M6 18 18 6H7m11 0v11"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  moon: '<path d="M21 14A10 10 0 0 1 10 3 9.5 9.5 0 1 0 21 14Z"/>',
  play: '<path fill="currentColor" d="M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z"/>',
  book: '<path d="M3 4q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1zM12 5v15"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  save: '<path d="M3 3h14l4 4v14H3zM7 3v6h9V3M7 21v-7h10v7"/>',
}
const $ = (s) => document.querySelector(s)
const icon = (key) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
  icons[key] +
  '</svg>'
document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)))
const catalog = JSON.parse($('#catalog').textContent)
const list = $('#games'),
  dialog = $('dialog'),
  search = $('input')
let saved = new Set(),
  favoritesOnly = false
function persist(key, value) {
  try {
    localStorage.setItem('dreamgame.' + key, value)
  } catch {}
}
function theme(light) {
  document.documentElement.classList.toggle('light', light)
  $('#theme').innerHTML = icon(light ? 'moon' : 'sun')
  $('#theme').title = light ? '切换深色模式' : '切换浅色模式'
}
theme(false)
try {
  theme(localStorage.getItem('dreamgame.theme') === 'light')
  saved = new Set(JSON.parse(localStorage.getItem('dreamgame.saved') || '[]'))
} catch {}
$('#theme').onclick = () => {
  const light = !document.documentElement.classList.contains('light')
  theme(light)
  persist('theme', light ? 'light' : 'dark')
}
function details(game) {
  $('#game-name').textContent = game.title + ' · 玩法介绍'
  $('dialog ol').replaceChildren(
    ...game.instructions.map((text) => {
      const item = document.createElement('li')
      item.textContent = text
      return item
    }),
  )
  $('dialog a').href = './' + game.id + '/'
  dialog.showModal()
}
$('dialog button').onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target === dialog && !dialog.matches(':hover')) dialog.close()
}

function card(game, index) {
  const el = document.createElement('article')
  el.innerHTML = `<img alt=""><div class="content">
  <small></small><h2></h2><div class="tags"></div><p></p>
  <div class="actions"><a class="play">${icon('play')}开始游戏</a>
  <button class="info">${icon('book')}玩法介绍</button></div></div>
  <button class="circle">${icon('heart')}</button>`
  const img = el.querySelector('img')
  if (index > 0) img.loading = 'lazy'
  img.src = './covers/' + encodeURIComponent(game.picture)
  el.querySelector('small').textContent = game.subtitle || 'DreamGame'
  el.querySelector('h2').textContent = game.title
  el.querySelector('p').textContent = game.description
  for (const text of game.tags) {
    const tag = document.createElement('span')
    tag.textContent = text
    el.querySelector('.tags').append(tag)
  }
  const play = el.querySelector('a')
  play.href = './' + game.id + '/'
  play.setAttribute('aria-label', '开始游戏 · ' + game.title)
  el.querySelector('.info').onclick = () => details(game)
  const heart = el.querySelector('.circle')
  function toggle() {
    const on = saved.has(game.id)
    heart.setAttribute('aria-pressed', on)
    heart.title = (on ? '取消收藏' : '收藏') + ' · ' + game.title
    heart.setAttribute('aria-label', heart.title)
  }
  toggle()
  heart.onclick = () => {
    if (saved.has(game.id)) saved.delete(game.id)
    else saved.add(game.id)
    persist('saved', JSON.stringify([...saved]))
    toggle()
    if (favoritesOnly) filter()
  }
  return el
}
list.append(...catalog.map(card))
function filter() {
  const term = search.value.trim().toLowerCase()
  let count = 0
  catalog.forEach((game, i) => {
    const visible =
      (!favoritesOnly || saved.has(game.id)) &&
      [game.title, game.subtitle, ...game.tags].join(' ').toLowerCase().includes(term)
    list.children[i].hidden = !visible
    if (visible) count++
  })
  $('#empty').hidden = count > 0
  $('#empty h2').textContent = term ? '没有找到匹配的游戏' : '还没有收藏游戏'
}
function page(only) {
  favoritesOnly = only
  search.value = ''
  $('#favorites').setAttribute('aria-pressed', only)
  $('#all').setAttribute('aria-pressed', !only)
  $('h1 span').textContent = only ? '我的收藏' : '游戏大厅'
  filter()
}
$('#empty button').onclick = $('#all').onclick = () => page(false)
$('#favorites').onclick = () => page(true)
search.oninput = filter
filter()
