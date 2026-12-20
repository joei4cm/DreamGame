import {
  create,
  active,
  moves,
  act,
  bot,
  finish,
  results,
  types,
  cells,
  title,
  detail,
  total,
} from './rules.js'
import { steps, practiceGame, practiceOptions, practiceNextRound } from './tutorial.js'
import { scene } from './scene.js'
const ui = document.querySelector('#ui'),
  tip = document.querySelector('#tip'),
  dialog = document.querySelector('dialog')
import { multiplayer } from './multiplayer.js'
const party = multiplayer(receive)
let me = 0,
  follow = true,
  lastEvent
let names = ['你', '阿黛尔', '路易', '伊莎贝尔']
const icons = {
  people:
    '<circle cx="9" cy="8" r="4"/><path d="M2 20v-2q0-5 7-5t7 5v2M16 5a4 4 0 0 1 0 7m2 2q4 1 4 6"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3v.2"/>',
  sound: '<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  book: '<path d="M3 4q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1zM12 5v15"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  minus: '<path d="M4 12h16"/>',
  reset: '<path d="M4 11a8 8 0 1 1 2 7M4 5v6h6"/>',
  ship: '<path d="M2 15h20l-4 5H6zM12 3v12M9 5l-5 7h5zm6 0 5 7h-5z"/>',
  worker:
    '<path fill="#bb7735" stroke="#664225" d="M9 8a4 4 0 1 1 6 0l6 3v3l-5-1 3 8h-5l-2-4-2 4H5l3-8-5 1v-3Z"/>',
  arrow: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
  anchor: '<circle cx="12" cy="5" r="3"/><path d="M12 8v13M7 10h10M3 15q9 12 18 0"/>',
}
function icon(key) {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    icons[key] +
    '</svg>'
  )
}
function shield(i) {
  const color = ['#942c40', '#294e76', '#36704c', '#744472'][i]
  return `<svg class="shield" viewBox="0 0 60 72"><path fill="${color}" stroke="#63361f" stroke-width="3" d="M3 7L30 2l27 5v31Q56 56 30 69 4 56 3 38Z"/><path fill="none" stroke="#ffd37c" stroke-width="3" d="M6 9L30 5l24 4v29Q52 55 30 66 8 55 6 38Z"/><g fill="#ffdf90">${
    [
      '<path d="M30 13Q20 24 30 38C19 12 6 36 22 39Q17 31 26 39L21 47H28L30 54L33 47H40L34 39Q43 31 38 39C54 36 41 12 30 38Q40 24 30 13M21 40H39V43H21Z"/>',
      '<path d="M11 23l12 9 7-15 7 15 12-9-6 21H17ZM18 46h24v4H18Z"/>',
      '<path d="M30 13l6 14 15 1-12 10 4 15-13-9-13 9 4-15-12-10 15-1Z"/>',
      '<path d="M30 12l17 22-17 22-17-22Z"/>',
    ][i]
  }</g></svg>`
}
const logo = `<svg viewBox="0 0 64 76"><path d="M3 29L32 20l29 9v21Q53 65 32 74 9 64 3 50Z" fill="#802339" stroke="#66371f" stroke-width="2"/><g stroke="#66371f" stroke-width="2" fill="#ffe2a0" stroke-linejoin="round"><path d="M22 45V21h20v24"/><path fill="#315078" d="M18 22L32 4l14 18Z"/><path d="M32 8V1l13 3-13 4" fill="#96213a"/><path d="M8 48V29h14v11h20V29h14v19L32 63Z"/><path fill="#b13f31" d="M5 29l10-15 10 15zm34 0 10-15 10 15Z"/><path d="M26 58V47q6-10 12 0v11l-6 4Z" fill="#55252b"/><path d="M30 27h4v8h-4zm-16 9h2v6h-2zm34 0h2v6h-2z" fill="#382528"/></g></svg>`
let lastRound = -1,
  g,
  all,
  sel = -1,
  die = -1,
  watch = 0,
  timer,
  sound = true,
  audio
const key = 'burgundy.v1'
try {
  g = JSON.parse(localStorage.getItem(key))
} catch {}
g ??= create()
const game = scene(document.querySelector('#board'), pick, (i, e) => {
  if (i < 0) {
    tip.hidden = true
    return
  }
  const c = cells[i],
    t = g.players[watch].board[i]
  tooltip(
    t ? title(t) + ' · ' + detail(t) : types[c.k] + ' · ' + c.d + ' 点 · ' + c.group.length + ' 格区域',
    e,
  )
})
function chime(notes = [396, 594]) {
  if (!sound || !window.AudioContext) return
  audio ??= new AudioContext()
  notes.forEach((n, i) => {
    const at = audio.currentTime + 0.08 * i,
      o = audio.createOscillator(),
      a = audio.createGain()
    o.frequency.value = n
    a.gain.setValueAtTime(0.065, at)
    a.gain.exponentialRampToValueAtTime(0.001, at + 0.33)
    o.connect(a).connect(audio.destination)
    o.start(at)
    o.stop(at + 0.35)
  })
}
function tooltip(s, e) {
  tip.textContent = s
  tip.hidden = false
  tip.style.left = Math.max(6, Math.min(innerWidth - tip.offsetWidth - 8, e.clientX + 14)) + 'px'
  tip.style.top = Math.max(6, e.clientY - tip.offsetHeight - 15) + 'px'
}
ui.onpointermove = (e) => {
  let s = e.target.closest('[data-tip]')?.dataset.tip
  if (s) tooltip(s, e)
  else tip.hidden = true
}
ui.onpointerout = () => (tip.hidden = true)
function pips(n) {
  return [[], [5], [1, 9], [1, 5, 9], [1, 3, 7, 9], [1, 3, 5, 7, 9], [1, 3, 4, 6, 7, 9]][n]
    .map((i) => '<i style="grid-area:' + Math.ceil(i / 3) + '/' + (((i - 1) % 3) + 1) + '"></i>')
    .join('')
}
function roll(n, cl = '', id = '') {
  if (!id) return '<span class="roll" aria-label="' + n + ' 点">' + pips(n) + '</span>'
  const side = n < 3 ? 3 : n < 5 ? 1 : 4
  const top = [1, 2, 3].find((i) => ![n, side, 7 - n, 7 - side].includes(i))
  const faces = [n, 7 - n, side, 7 - side, top, 7 - top]
    .map((x) => '<span class="roll">' + pips(n ? x : 0) + '</span>')
    .join('')
  return (
    '<button data-id="' +
    id +
    '" class="cube ' +
    cl +
    '" aria-label="' +
    (n || '已使用') +
    ' 点"><span class="faces">' +
    faces +
    '</span></button>'
  )
}
const colors = ['', '#307451', '#71487d', '#ac4351', '#b95526', '#876442', '#a27119']
function good(i) {
  return `<svg class="good" viewBox="0 0 40 40" role="img" aria-label="${i} 号货物">
  <path d="M2 8L11 2H38V31L30 38H2Z" fill="#633816" stroke="#4b2e17" stroke-linejoin="round" stroke-width="2"/>
  <path fill="#ffd586" d="M3 8L11 2H37L29 8Z"/><path fill="#b17439" d="M30 9L38 3V30L30 37Z"/>
  <path stroke="#6c3c1f" d="M30 17L38 11M30 27L38 21M7 6H31"/>
  <path d="M5 9L14 2H19L11 9M22 9L30 2H34L27 9" fill="${colors[i]}"/>
  <rect x="2" y="8" width="28" height="29" rx="2" fill="#fcce89"/>
  <rect x="4" y="10" width="24" height="25" rx="3" fill="${colors[i]}"/>
  <path d="M6 14V12H26V14" stroke="#fff6" fill="none"/>
  <text x="16" y="31" font-size="23" font-family="Georgia,serif" font-weight="bold" text-anchor="middle" fill="white">${i}</text></svg>`
}
const kinds = (row) => row.flatMap((n, i) => (n ? [i] : []))
function stack(i, n) {
  return `${good(i)}<b class="amount">×${n}</b>`
}
function cargo(row, options) {
  const ids = kinds(row)
  return join(
    [0, 1, 2].map((slot) => {
      const i = ids[slot]
      if (!i) return '<span class="vacant" aria-label="空货位"></span>'
      const label = i + ' 号货物 · ' + row[i] + ' 件'
      const valid = options.some((m) => m.op === 'sell' && m.i === i)
      return `<button data-id="sell${i}" aria-label="${label}" data-tip="${label}${valid ? ' · 点击全部出售' : ''}" class="${valid ? 'valid' : ''}">${stack(i, row[i])}</button>`
    }),
  )
}
function port(row, h) {
  const ids = kinds(row)
  const label = h + 1 + ' 号港 · ' + (ids.map((i) => i + ' 号 ×' + row[i]).join('、') || '暂无货物')
  const content =
    ids.length > 1
      ? `<span class="bundle">${icon('anchor')}<span>${join(ids.map((i) => `<i style="background:${colors[i]}"></i>`))}</span></span>`
      : ids.length
        ? good(ids[0])
        : icon('anchor')
  return `<button class="port ${all.some((m) => m.h === h && m.op === 'load') ? 'open' : ''}" data-id="port${h}" aria-label="${label}" data-tip="${label}">${content}${ids.length ? '<b class="amount">×' + total(row) + '</b>' : ''}</button>`
}
function manifest(h, selected = []) {
  const row = g.ports[h],
    ids = kinds(row)
  const options = all.filter((m) => m.op === 'load' && m.h === h)
  const fixed = ids.filter((i) => options.length && options.every((m) => m.take.includes(i)))
  const count = options.length ? options[0].take.length - fixed.length : 0
  const chosen = options.find(
    (m) => m.take.length === fixed.length + selected.length && selected.every((i) => m.take.includes(i)),
  )
  const items = ids.map((i) => {
    const marked = fixed.includes(i) || selected.includes(i)
    const canSelect = count && options.some((m) => m.take.includes(i)) && !fixed.includes(i)
    const label = i + ' 号货物 共 ' + row[i] + ' 件'
    return canSelect
      ? `<button data-good="${i}" aria-pressed="${marked}" aria-label="${label}">${stack(i, row[i])}</button>`
      : `<span class="${marked ? 'included' : ''}" aria-label="${label}">${stack(i, row[i])}</span>`
  })
  const hint = !ids.length
    ? '港口暂无货物。'
    : count
      ? `已持有的货种会自动装船。请选择 ${count} 种新货物（已选 ${selected.length} 种）。`
      : chosen
        ? '货物将装入你的货仓，不消耗骰子。'
        : g.bonus === 'ship' && yours()
          ? '货仓已满，请选择有同种货物的港口。'
          : '放置船后可从一个港口取货，货仓最多容纳三种货物。'
  modal(
    h + 1 + ' 号港口 · ' + total(row) + ' 件',
    `<div class="manifest">${join(items)}</div><p>${hint}</p>`,
    chosen ? [[`取货 · ${chosen.amount} 件`, () => commit(chosen)]] : [],
  )
  for (const item of dialog.querySelectorAll('[data-good]')) {
    item.onclick = (e) => {
      e.stopPropagation()
      const i = +item.dataset.good
      manifest(
        h,
        selected.includes(i) ? selected.filter((x) => x !== i) : [...selected, i].slice(-count),
      )
    }
  }
}
const join = (a) => a.join('')
function tile(t, id, cl) {
  return `<button class="tile ${cl}" data-id="${id}" data-tip="${title(t)} · ${detail(t)}" aria-label="${title(t)}"><img draggable="false" src="${game.icon(t)}">${t.k === 5 || t.k === 3 ? '<small>' + (t.k === 5 ? t.v : '×' + t.n) + '</small>' : ''}</button>`
}
const control = (id, name, label) =>
  `<button class="round" data-id="${id}" aria-label="${label}" data-tip="${label}">${icon(name)}</button>`
const btn = (id, label) => `<button class="primary" data-id="${id}">${label}</button>`
const yours = () => watch === me && !g.over && (party.online ? party.canPlay() : active(g).id === 0)
function isBot(id) {
  return party.online ? party.seats[id].ai : id !== 0
}
function receive(state, previous) {
  const old = previous?.game
  me = state.id
  g = state.game
  names = state.seats.map((s, i) => (i === me ? '你' : s.name))
  if (!old || g.over || g.setup) watch = me
  if (!g.setup && !g.over && (!old || old.setup || active(old).id !== active(g).id))
    watch = follow ? active(g).id : me
  if (!old || previous.version !== state.version) {
    dialog.close()
    clear()
  }
  let drop
  if (old) {
    const placed = g.players[watch].board.findIndex((t, i) => t && !old.players[watch].board[i])
    if (placed >= 0) drop = placed
    if (old.log.length !== g.log.length) {
      const event = g.log[0]
      if (!old.setup) lastEvent = event
      if (drop != null) chime([330, 494, 660])
    }
    if (!g.over && active(g).id === me && (active(old).id !== me || (old.setup && !g.setup))) {
      notify('轮到你行动')
      chime([523, 659, 784])
    }
  }
  render(drop)
  if (g.over && !old?.over) showResults()
}
function notify(text) {
  const msg = document.createElement('div')
  msg.className = 'notice'
  msg.textContent = text
  document.querySelector('.notice')?.remove()
  document.body.append(msg)
  setTimeout(() => msg.remove(), 2050)
}
const available = () => all.filter((m) => die < 0 || m.j == null || m.j === die)
let bazaar = false
let lesson
function startLesson() {
  if (party.online) return
  lesson ??= { saved: g, watch, sel, die }
  lesson.index = 0
  g = practiceGame()
  watch = 0
  lastRound = -1
  clear()
  game.change(0)
  render()
}
function leaveLesson() {
  ;({ saved: g, watch, sel, die } = lesson)
  lesson = null
  const url = new URL(location.href)
  if (url.searchParams.has('tutorial')) {
    url.searchParams.delete('tutorial')
    history.replaceState(null, '', url)
  }
  game.change(0)
  render()
  if (g.over) showResults()
}
function lessonSummary() {
  modal(
    '教学完成 · ' + g.players[0].score + ' 分',
    `<p>你用船运回 1 件货物，和原有的 2 件一起卖了 6 分。卖货所得的银币帮你买到了瞭望塔。</p>
  <p>建塔再得 15 分，其中瞭望塔 4 分，单格城镇 1 分，A 阶段奖励 10 分。越早完成区域，奖励越高。</p>
  <p>正式对局共 25 轮，总分最高者获胜。你的原对局已保留。</p>`,
    [
      ['返回正式对局', leaveLesson],
      ['再练一次', startLesson],
    ],
  )
}
function advanceLesson(drop) {
  lesson.index++
  render(drop)
  if (!steps[lesson.index]) lessonSummary()
}
function guide() {
  const step = steps[lesson.index]
  if (!step)
    return '<b>教学完成</b><button data-id="summary">查看得分</button><button data-id="exit">返回对局</button>'
  return `<b>教学 ${lesson.index + 1}/${steps.length} · ${step.name}</b><span>${step.tip}</span><button data-id="exit">退出教学</button>`
}
function showTarget() {
  const step = steps[lesson.index]
  if (!step) return
  const target = step.target
    ? ui.querySelector('[data-id="' + step.target + '"]')
    : document.querySelector('#board')
  if (step.target) target.classList.add('objective')
}
function remind() {
  const step = steps[lesson.index]
  if (!step) return lessonSummary()
  showTarget()
  notify(step.tip)
}
function instruction() {
  if (party.online && !g.setup && !g.over && !party.seats[active(g).id].online && !isBot(active(g).id))
    return '等待离线玩家重连 · 房主可在好友房间安排 AI 接管'
  if (watch !== me) {
    const recent = g.log.find((x) => x.id === watch && x.text !== '奠基')
    const label = active(g).id === watch && !g.over ? '正在行动' : '查看中'
    const action = recent?.r === g.round ? recent.text : label
    return (
      '<b>' + names[watch] + ' 的庄园</b>　' + action + '<button data-id="mine">回到我的庄园</button>'
    )
  }
  if (!follow && !g.setup && !g.over && active(g).id !== me)
    return names[active(g).id] + ' 正在行动 <button data-id="follow">跟随对手</button>'
  if (party.online && g.setup && party.seats[me].ready) return '已选定城堡 · 等待其他领主选址'
  if (g.over) return btn('result', '查看结算')
  if (g.setup)
    return (
      '<b>选择起始城堡</b>　点击棋盘上的任一城堡' +
      (party.online ? '' : '<button data-id="learn">教学关卡</button>')
    )
  if (!yours()) return names[active(g).id] + ' 正在行动…'
  const b = g.bonus
  const hint = {
    wild: '城堡 · 任选点数行动一次',
    ship: '船 · 点击亮起的港口取货',
    extra: '船 · 可从相邻港口取货',
    sell: '仓库 · 免费出售一种货物',
    take2: '木工作坊 · 免费拿建筑',
    take3: '教堂 · 免费拿城堡、矿山或修道院',
    take4: '市场 · 免费拿船或动物',
    place: '市政厅 · 免费放置暂存板块',
  }
  if (sel >= 0)
    return '点击高亮格放置' + title(g.players[me].hand[sel]) + '<button data-id="cancel">取消</button>'
  if (b)
    return hint[b] + (all.some((m) => m.op === 'skip') ? '<button data-id="skip">跳过</button>' : '')
  if (!g.players[me].dice.some(Boolean))
    return '骰子已用完，可以结束回合' + (all.some((m) => m.op === 'buy') ? '或购买板块' : '')
  return (
    '<b>你的回合</b>　' +
    (die >= 0
      ? '已选 ' + g.players[me].dice[die] + ' 点 · 再点取消'
      : '点击仓库拿取、暂存区放置或货物出售')
  )
}
// Compare the previous seat's score by id, since ship movement can reorder the row.
function reward(id, before) {
  const player = ui.querySelector('[data-id="player' + id + '"]')
  const delta = Number(player?.dataset.score) - before
  if (!(delta > 0)) return
  const score = player.querySelector('b'),
    rect = score.getBoundingClientRect()
  if (!rect.width) return
  score.animate([{ color: '#a83616', transform: 'scale(1.45)' }, { transform: 'scale(1)' }], {
    duration: 520,
    easing: 'ease-out',
  })
  const badge = document.createElement('div')
  badge.className = 'reward'
  badge.textContent = '+' + delta + ' 分'
  badge.style.left = Math.max(38, Math.min(innerWidth - 38, rect.left + rect.width * 0.5)) + 'px'
  badge.style.top = rect.bottom + 5 + 'px'
  document.body.append(badge)
  const flight = badge.animate(
    [
      { opacity: 0, translate: '0 -9px' },
      { opacity: 1, translate: '0 2px', offset: 0.15 },
      { opacity: 1, translate: '0 0', offset: 0.67 },
      { opacity: 0, translate: '0 -13px' },
    ],
    { duration: 1230 },
  )
  flight.oncancel = flight.onfinish = () => badge.remove()
}
function deliver() {
  const source = ui.querySelector('.delivery .good')
  const port = ui.querySelector('[data-id="port' + (g.white - 1) + '"]')
  const from = source.getBoundingClientRect(),
    to = port.getBoundingClientRect()
  if (!from.width || !to.width) return
  const box = source.cloneNode(true)
  box.classList.add('arrival')
  const size = Math.min(32, Math.max(from.width, to.width * 0.75))
  const x = from.x + from.width / 2 - size / 2,
    y = from.y + from.height / 2 - size / 2
  Object.assign(box.style, { width: size + 'px', height: size + 'px', left: x + 'px', top: y + 'px' })
  document.body.append(box)
  const dx = to.x + to.width / 2 - x - size / 2,
    dy = to.y + to.height / 2 - y - size / 2
  const flight = box.animate(
    [
      { transform: 'translate(0,0) scale(.78)' },
      {
        transform: `translate(${dx * 0.5}px,${dy * 0.5 - 16}px) scale(1.14) rotate(8deg)`,
        offset: 0.48,
      },
      { transform: `translate(${dx}px,${dy}px) scale(.84)`, opacity: 1, offset: 0.9 },
      { transform: `translate(${dx}px,${dy}px) scale(.8)`, opacity: 0 },
    ],
    { duration: 550, easing: 'ease-in-out' },
  )
  flight.oncancel = flight.onfinish = () => box.remove()
  port.animate(
    [
      { backgroundColor: '#ffdd82', boxShadow: '0 0 0 2px #982c11' },
      { boxShadow: '0 0 0 5px transparent' },
    ],
    { duration: 640, delay: 440 },
  )
}
function render(drop) {
  tip.hidden = true
  clearTimeout(timer)
  try {
    if (!party.online && !lesson) localStorage.setItem(key, JSON.stringify(g))
  } catch {}
  all = lesson ? practiceOptions(g, lesson.index) : yours() ? moves(g) : []
  const options = available(),
    p = g.players[watch],
    round = Math.min(g.round, 24)
  const choice = (h, i) => (options.some((m) => m.h === h && m.i === i) ? 'valid' : '')
  const supply = (h) => join(g.supply[h].map((t, i) => tile(t, 't' + h + '-' + i, choice(h, i))))
  const ready =
    (!lesson || steps[lesson.index]?.target === 'end') &&
    yours() &&
    !g.setup &&
    !g.bonus &&
    !p.dice.some(Boolean)
  if (lesson) bazaar = steps[lesson.index]?.target === 't6-0'
  else if (g.bonus || lastRound !== g.round) bazaar = false
  const origin = lastEvent?.warehouse
  const previous =
    origin != null
      ? ui
          .querySelector(
            `[data-id^="t${origin}-"][aria-label="${title(p.hand[lastEvent.slot] || { k: 0 })}"]`,
          )
          ?.getBoundingClientRect()
      : null
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
  const previousScore = lastEvent
    ? Number(ui.querySelector('[data-id="player' + lastEvent.id + '"]')?.dataset.score)
    : 0
  const beforeCargo = new Map(
    Array.from(ui.querySelectorAll('.cargo button'), (b) => [b.dataset.id, b.textContent]),
  )
  ui.innerHTML = `
 <header class="flex">${logo}<div><h1>勃艮第城堡</h1><small>THE CASTLES OF BURGUNDY</small></div></header>
 <div class="phase paper"><div class="flex">${join([...'ABCDE'].map((v, i) => '<i class="' + (i === Math.floor(round / 5) ? 'on' : '') + '">' + v + '</i>'))}</div><b>第 <strong>${(round % 5) + 1}</strong> / 5 轮</b></div>
 <div class="controls">${lesson ? '' : `<button data-id="party" class="primary online">${icon('people')}${party.label}</button>`}${control('history', 'book', '对局记录') + control('help', 'help', '玩法说明') + control('audio', sound ? 'sound' : 'mute', '音效') + control('menu', 'menu', '对局菜单')}</div>
 <div class="left"><div class="players">
 ${join(
   g.order.map((id) => {
     const a = g.players[id]
     return `<button class="paper player ${active(g) === a ? 'current' : ''}" data-id="player${id}" data-score="${a.score}" data-tip="查看庄园 · 第 ${g.order.indexOf(id) + 1} 位行动">${shield(id)}<span><strong>${names[id]}</strong>${isBot(id) ? ' · AI' : ''}<small>${icon('ship')} ${a.board.filter((t) => t?.k === 2).length}　${isBot(id) ? '电脑' : party.online ? (party.seats[id].online ? (id === 0 ? '房主' : '在线') : '离线') : '领主'}</small></span><b>${a.score}</b>分</button>`
   }),
 )}
 </div><div class="stats paper"><div class="resource"><span data-tip="工人 · 可调整骰点">${icon('worker')} ${p.workers}</span><span data-tip="银币 · 两枚可购买一块黑市板块"><i class="coin">✦</i> ${p.coins}</span></div>
 <div class="rule">${watch !== me ? names[watch] : '我的'}货物</div>
 <div class="cargo">${cargo(p.cargo, options)}</div></div>
 </div>
 <div class="right paper ${bazaar ? 'bazaar' : ''}"><h2>公共仓库</h2>
 <div class="tabs"><button data-id="depot" aria-pressed="${!bazaar}">仓库</button><button data-id="bazaar" aria-pressed="${bazaar}">黑市</button></div>
 ${join(g.ports.map((row, h) => `<section class="supply"><button class="expand" data-id="rack${h}" data-tip="放大查看 ${h + 1} 号仓库" aria-label="放大查看 ${h + 1} 号仓库">${roll(h + 1)}</button><div>${supply(h)}</div>${port(row, h)}</section>`))}
 <div class="market"><div class="flex label">黑市　<i class="coin">✦</i> 2　${p.bought ? '已购买' : '每回合一次'}</div><div class="flex">${supply(6)}</div></div>
 <div class="delivery flex" data-tip="白骰决定本轮货物送往几号港口">${roll(g.white)} ${icon('arrow')} ${good(g.delivery)}<span class="queue-label">待投放</span>${join(g.queue.map(good)) || '—'}</div></div>
 <div class="camera flex">${control('minus', 'minus', '缩小') + control('reset', 'reset', '重置视角') + control('plus', 'plus', '放大')}</div>
 <div class="hint ${lesson ? 'guide' : ''}" aria-live="polite">${lesson ? guide() : instruction()}</div>
 <div class="bottom paper"><div class="dice">${join(p.dice.map((d, j) => roll(d, (d ? '' : 'used') + (die === j ? ' chosen' : ''), 'die' + j)))}</div>
 <div class="hand flex">${join([0, 1, 2].map((s) => `<div class="slot ${p.hand[s] ? '' : 'empty'}" data-tip="暂存区 · 最多三块">${p.hand[s] ? tile(p.hand[s], 'slot' + s, sel === s ? 'selected' : '') : ''}</div>`))}</div>
 <button class="work" data-id="work">${icon('worker')}领工人 +${p.board.some((t) => t?.k === 5 && t.v === 8) ? 4 : 2}</button>
 <button class="primary" data-id="end" ${ready ? '' : 'disabled'}>结束回合 ${icon('arrow')}</button></div>`

  if (watch !== me) ui.querySelector('[data-id="player' + watch + '"]')?.classList.add('viewing')
  if (lastRound !== g.round) {
    ui.querySelector('.dice').classList.add('rolling')
    if (motion && lastRound >= 0 && g.round === lastRound + 1 && !g.over && !g.setup) deliver()
    lastRound = g.round
  }
  game.update(
    g.setup && party.online && party.seats[me].ready
      ? p.board.map((t, i) => (i === party.chosen ? { k: 0 } : t))
      : p.board,
    g.setup && (!party.online || !party.seats[me].ready || party.chosen == null),
    watch === me
      ? options.filter((m) => m.op === 'place' && m.s === sel).map((m) => m.i)
      : [g.log.find((event) => event.id === watch && event.cell != null)?.cell],
    drop,
  )
  game.mark(lesson ? steps[lesson.index]?.cell : null)
  if (lesson) showTarget()
  if (beforeCargo.size && motion)
    for (const box of ui.querySelectorAll('.cargo button')) {
      if (beforeCargo.get(box.dataset.id) !== box.textContent)
        box.animate(
          [
            { transform: 'translateY(-8px)', opacity: 0.35 },
            { transform: 'translateY(2px)', offset: 0.68 },
            { transform: 'none' },
          ],
          { duration: 360, easing: 'ease-out' },
        )
    }
  if (lastEvent) {
    const event = lastEvent
    if (motion) reward(event.id, previousScore)
    lastEvent = null
    if (event.id !== me || event.text.includes('分')) notify(names[event.id] + ' · ' + event.text)
    if (event.warehouse != null) {
      const row =
        event.warehouse === 6
          ? ui.querySelector('.market')
          : ui.querySelectorAll('.supply')[event.warehouse]
      row.classList.add('taken')
      const tile = event.id === watch && ui.querySelectorAll('.slot')[event.slot]?.querySelector('img')
      if (tile && motion) {
        const from = previous?.width
            ? previous
            : row.offsetWidth
              ? row.getBoundingClientRect()
              : ui.querySelector('.tabs').getBoundingClientRect(),
          to = tile.getBoundingClientRect()
        const copy = tile.cloneNode()
        copy.className = 'flying'
        Object.assign(copy.style, { width: to.width + 'px', left: to.x + 'px', top: to.y + 'px' })
        document.body.append(copy)
        const dx = from.x + (from.width - to.width) / 2 - to.x,
          dy = from.y + (from.height - to.height) / 2 - to.y
        const fly = copy.animate(
          [
            { transform: 'translate(' + dx + 'px,' + dy + 'px)' },
            {
              transform:
                'translate(' +
                dx / 2 +
                'px,' +
                (dy / 2 - Math.min(40, innerHeight * 0.055)) +
                'px) scale(1.12) rotate(-5deg)',
            },
            { transform: 'none' },
          ],
          { duration: 490, easing: 'ease-in-out' },
        )
        fly.onfinish = () => copy.remove()
        tile.animate([{ opacity: 0 }, { opacity: 0, offset: 0.85 }, { opacity: 1 }], 490)
      }
    }
  }
  if (!party.online && !g.over && active(g).id !== 0)
    timer = setTimeout(() => {
      if (party.online) return
      const before = g.log.length,
        old = g.players[watch].board.slice(),
        actor = active(g).id
      bot(g)
      if (g.log.length !== before) lastEvent = g.log[0]
      if (active(g).id !== actor || g.over) watch = follow && !g.over ? active(g).id : me
      const drop = g.players[watch].board.findIndex((t, i) => t && !old[i])
      render(drop >= 0 && actor === watch ? drop : null)
      if (g.over) showResults()
    }, 1250)
}
let actions = []
function modal(heading, body = '', opts = [], optionsFirst = false) {
  tip.hidden = true
  actions = opts
  const buttons = opts.length
    ? `<div class="options">${join(opts.map(([s], i) => btn(i, s)))}</div>`
    : ''
  dialog.innerHTML = `<button class="close" aria-label="关闭">×</button><h2>${heading}</h2>${optionsFirst ? buttons + body : body + buttons}`
  if (!dialog.open) dialog.showModal()
}
dialog.onclick = (e) => {
  const el = e.target.closest('button')
  if (!el) return
  dialog.close()
  actions[el.dataset.id]?.[1]()
}
function clear() {
  sel = -1
  die = -1
}
function commit(m, index) {
  if (!m) return
  if (index == null && ['get', 'buy'].includes(m.op) && g.players[me].hand.length === 3) {
    modal(
      '暂存区已满',
      '请先选择弃掉的板块',
      g.players[me].hand.map((t, i) => ['弃掉' + title(t), () => commit(m, i)]),
    )
    return
  }
  if (party.online) {
    const moveIndex = all.findIndex((option) => JSON.stringify(option) === JSON.stringify(m))
    if (moveIndex >= 0) party.submit(moveIndex, index, m.i)
    return
  }
  act(g, m, index)
  if (m.op !== 'start') lastEvent = g.log[0]
  clear()
  chime(m.op === 'place' || m.op === 'start' ? [330, 494, 660] : [390, 520])
  const drop = ['place', 'start'].includes(m.op) ? m.i : null
  if (lesson) return advanceLesson(drop)
  render(drop)
}
function choose(label, desc, options) {
  const labels = {
    work: '领工人',
    sell: '出售',
    buy: '购买 · 2 银币',
    get: '拿取',
    place: '放置',
  }
  modal(
    label,
    '<p>' + desc + '</p>' + (options.length ? '' : '<p>当前无法执行，请检查骰点、工人或本轮奖励。</p>'),
    options.map((m) => [
      labels[m.op] +
        (m.j != null
          ? ' · ' + g.players[me].dice[m.j] + ' 点' + (m.cost ? ' / ' + m.cost + ' 工人' : '')
          : ''),
      () => commit(m),
    ]),
  )
}
function pick(i) {
  if (i < 0 || !yours()) return
  if (lesson && steps[lesson.index]?.cell !== i) return remind()
  if (g.setup) {
    const m = all.find((x) => x.i === i)
    if (m) commit(m)
    return
  }
  const c = cells[i],
    t = g.players[me].board[i]
  const list = available().filter((m) => m.op === 'place' && m.i === i && (sel < 0 || sel === m.s))
  if (list.length) {
    if (sel < 0 && new Set(list.map((m) => m.s)).size > 1)
      return modal(
        '选择板块',
        '',
        Array.from(new Set(list.map((m) => m.s)), (s) => [
          title(g.players[me].hand[s]),
          () => {
            sel = s
            pick(i)
          },
        ]),
      )
    choose('放置' + title(list[0].t), detail(list[0].t) + ' · ' + c.d + ' 点格', list)
  } else if (t) modal(title(t), detail(t))
  else
    modal(
      types[c.k] + ' · ' + c.d + ' 点',
      '本区域共 ' +
        c.group.length +
        ' 格。需要同色暂存板块、匹配点数并紧邻已放置板块。同一城镇不能重复建造同种建筑。',
    )
}
function showResults() {
  const scores = results(g)
  modal(
    names[scores[0].p.id] + ' 获胜',
    '<table><tr><th>领主</th><th>局内</th><th>货物</th><th>银币</th><th>工人</th><th>修院</th><th>总分</th></tr>' +
      join(
        scores.map(
          (r) => '<tr><td>' + [names[r.p.id], ...r.parts, r.sum].join('</td><td>') + '</td></tr>',
        ),
      ) +
      '</table>',
    [[party.online ? '好友房间' : '新对局', menu]],
  )
}
function menu() {
  if (party.online) return party.open()
  const home =
    location.protocol === 'file:' || location.pathname === '/'
      ? ''
      : '<p style="text-align:center"><a href="../" style="color:var(--wine)">← 返回游戏大厅</a></p>'
  modal('对局菜单', '<p>所有领主使用 1 号庄园。选择人数将替换当前自动存档。</p>' + home, [
    ['教学关卡', startLesson],
    ...[2, 3, 4].map((n) => [
      n + ' 人 · ' + (n - 1) + ' AI',
      () => {
        g = create(n)
        watch = 0
        clear()
        game.change(0)
        render()
      },
    ]),
  ])
}
function help() {
  modal(
    '领主手册',
    `<p>在四座城堡中点选一座作为起点。每轮两颗骰，先后顺序自定。点击目标后选用骰子，工人差额自动计算，1 与 6 相邻。</p>
 <p>① 点仓库模型，按仓库编号拿取到暂存区。点每排白骰可放大挑选。两枚银币可在黑市额外购买一次。</p>
 <p>② 点下方暂存板块，再点金边相邻格，用对应点数放置。城镇建筑不可重复。点已建板块查看效果。</p>
 <p>③ 点港口查看清单，彩条代表货物种类，× 后为件数。点个人货物，同号一次卖光，每件得人数等值分，另得一银币。船从港口取货，下轮船多者先手，同数后来者优先。</p>
 <p>④ 任意骰可领两名工人。用完两骰并结清奖励后结束回合。</p>
 <p>区域完工得格数的三角数，另加阶段分 10 / 8 / 6 / 4 / 2。单色铺满前两名各得人数加三、人数等值分。每阶段五轮，E 阶段结束后结算余货、银币、工人和修道院。</p>
 <p>拖动棋盘旋转，滚轮缩放。点击领主查看庄园。点击在线联机创建房间，小屏可点「黑市」切换货架。右上菜单可重开单机对局。书本中可查看颜色奖励与行动历史。单机进度保存在本机。对手行动时自动切换庄园，金边标示最近一次落子，点击回到我的庄园可暂停跟随。</p><p>本版共用 1 号庄园，仓库与黑市统一随机发牌，修道院 1–14 号使用暂定效果。</p>`,
    party.online || lesson ? [] : [['教学关卡 · 跟着做一遍', startLesson]],
    true,
  )
}
ui.onclick = (e) => {
  const id = e.target.closest('[data-id]')?.dataset.id
  if (!id) return
  const j = Number(id.at(-1))
  if (['plus', 'minus', 'reset'].includes(id))
    return game.change(id === 'plus' ? 0.1 : id === 'minus' ? -0.1 : 0)
  if (id === 'learn') return startLesson()
  if (lesson) {
    if (id === 'exit') return leaveLesson()
    if (id === 'summary') return lessonSummary()
    if (id === 'menu')
      return modal('教学关卡', '练习不会覆盖正式对局。', [
        ['重新练习', startLesson],
        ['退出教学', leaveLesson],
      ])
    if (!['help', 'audio', 'history'].includes(id) && steps[lesson.index]?.target !== id) return remind()
  }
  if (id === 'bazaar' || id === 'depot') {
    bazaar = id === 'bazaar'
    return render()
  }
  if (id === 'party') return party.open()
  if (id === 'menu') return menu()
  if (id === 'audio') {
    sound = !sound
    chime()
    return render()
  }
  if (id === 'help') return help()
  if (id === 'history')
    return modal(
      '对局记录',
      '<p>下一份颜色奖励</p><table><tr><th>' +
        types.join('</th><th>') +
        '</th></tr><tr><td>' +
        g.awards
          .map((n) => (n >= 2 ? '—' : '+' + (g.players.length + (n === 0 ? 3 : 0))))
          .join('</td><td>') +
        '</td></tr></table>' +
        join(
          g.log.map(
            (x) =>
              '<p>' +
              'ABCDE'[Math.floor(x.r / 5)] +
              ((x.r % 5) + 1) +
              ' · ' +
              names[x.id] +
              '　' +
              x.text +
              '</p>',
          ),
        ) || '尚未开始',
    )
  if (id === 'follow' || id === 'mine') {
    follow = id === 'follow'
    watch = follow ? active(g).id : me
    clear()
    return render()
  }
  if (id === 'result') return showResults()
  if (id.startsWith('player') && !g.setup) {
    watch = watch === j ? me : j
    follow = true
    clear()
    return render()
  }
  if (id.startsWith('rack')) {
    const row = g.supply[j]
    return modal(
      j + 1 + ' 号仓库',
      row.length ? '' : '本仓库已空。',
      row.map((t, i) => [
        `<img class="detail-icon" src="${game.icon(t)}">${title(t)}`,
        () => {
          if (yours() && !g.setup) ui.querySelector('[data-id="t' + j + '-' + i + '"]')?.click()
          else modal(title(t), detail(t))
        },
      ]),
    )
  }
  if (id.startsWith('port')) return manifest(j)
  if (!yours()) return
  if (g.setup) return modal('选择起始城堡', '点击棋盘上的四座城堡之一开始。可在右上菜单调整人数。')
  const list = available(),
    p = g.players[me]
  if (id === 'end') {
    clear()
    if (lesson) {
      practiceNextRound(g)
      return advanceLesson()
    }
    if (party.online) return party.submit(-1)
    finish(g)
    watch = follow && !g.over ? active(g).id : me
    chime([294, 392, 494])
    render()
    if (g.over) showResults()
  } else if (id === 'cancel') {
    clear()
    render()
  } else if (id === 'skip') commit(all.find((x) => x.op === 'skip'))
  else if (id.startsWith('die') && p.dice[j] && !g.bonus) {
    die = die === j ? -1 : j
    sel = -1
    render()
  } else if (id === 'work')
    choose(
      '招募工人',
      '使用任意一颗骰子。',
      list.filter((m) => m.op === 'work'),
    )
  else if (id.startsWith('sell'))
    choose(
      '出售 ' + j + ' 号货物',
      '卖出 ' +
        p.cargo[j] +
        ' 件，得到 ' +
        p.cargo[j] * g.players.length +
        ' 分和 ' +
        (p.board.some((t) => t?.k === 5 && t.v === 3) ? 2 : 1) +
        ' 枚银币。',
      list.filter((m) => m.op === 'sell' && m.i === j),
    )
  else if (id.startsWith('slot')) {
    const t = p.hand[j]
    if (!list.some((m) => m.op === 'place' && m.s === j))
      modal(title(t), detail(t) + '。暂无可放置的位置，请检查相邻地块、骰点与工人。')
    else {
      sel = sel === j ? -1 : j
      if (lesson) return advanceLesson()
      render()
    }
  } else if (id.startsWith('t')) {
    const h = +id[1],
      t = g.supply[h][j]
    choose(
      title(t),
      detail(t) + (h === 6 ? ' · 黑市需两枚银币，每回合限一次。' : ''),
      list.filter((m) => m.t === t && m.h === h),
    )
  }
}
const invited = location.hash.startsWith('#room=')
if (!invited && new URLSearchParams(location.search).get('tutorial') === '1') startLesson()
else {
  render()
  if (g.over && !invited) showResults()
}
party.init()
