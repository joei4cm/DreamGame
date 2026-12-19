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
function good(i) {
  return `<span class="good" style="--c:${['', '#307451', '#71487d', '#ac4351', '#cb683b', '#876442', '#bc892e'][i]}">${i}</span>`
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
  if (g.setup) return '<b>选择起始城堡</b>　点击棋盘上的任一城堡，建立庄园'
  if (!yours()) return names[active(g).id] + ' 正在行动…'
  const b = g.bonus
  const hint = {
    wild: '城堡 · 任选点数行动一次',
    ship: '船 · 点击右侧港口取货',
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
function render(drop) {
  tip.hidden = true
  clearTimeout(timer)
  try {
    if (!party.online) localStorage.setItem(key, JSON.stringify(g))
  } catch {}
  all = yours() ? moves(g) : []
  const options = available(),
    p = g.players[watch],
    round = Math.min(g.round, 24)
  const choice = (h, i) => (options.some((m) => m.h === h && m.i === i) ? 'valid' : '')
  const supply = (h) => join(g.supply[h].map((t, i) => tile(t, 't' + h + '-' + i, choice(h, i))))
  const ready = yours() && !g.setup && !g.bonus && !p.dice.some(Boolean)
  ui.innerHTML = `
 <header class="flex">${logo}<div><h1>勃艮第城堡</h1><small>THE CASTLES OF BURGUNDY</small></div></header>
 <div class="phase paper"><div class="flex">${join([...'ABCDE'].map((v, i) => '<i class="' + (i === Math.floor(round / 5) ? 'on' : '') + '">' + v + '</i>'))}</div><b>第 <strong>${(round % 5) + 1}</strong> / 5 轮</b></div>
 <div class="controls"><button data-id="party" class="primary online">${icon('people')}${party.label}</button>${control('history', 'book', '对局记录') + control('help', 'help', '玩法说明') + control('audio', sound ? 'sound' : 'mute', '音效') + control('menu', 'menu', '对局菜单')}</div>
 <div class="left">
 ${join(
   g.order.map((id) => {
     const a = g.players[id]
     return `<button class="paper player ${active(g) === a ? 'current' : ''}" data-id="player${id}" data-tip="查看庄园 · 第 ${g.order.indexOf(id) + 1} 位行动">${shield(id)}<span><strong>${names[id]}</strong>${isBot(id) ? ' · AI' : ''}<small>${icon('ship')} ${a.board.filter((t) => t?.k === 2).length}　${isBot(id) ? '电脑' : party.online ? (party.seats[id].online ? (id === 0 ? '房主' : '在线') : '离线') : '领主'}</small></span><b>${a.score}</b>分</button>`
   }),
 )}
 <div class="stats paper"><div class="resource"><span data-tip="工人 · 可调整骰点">${icon('worker')} ${p.workers}</span><span data-tip="银币 · 两枚可购买一块黑市板块"><i class="coin">✦</i> ${p.coins}</span></div>
 <div class="rule">${watch !== me ? names[watch] : '我的'}货物</div>
 <div class="flex cargo">${join(p.cargo.map((n, i) => (n ? `<button data-id="sell${i}" data-tip="卖出全部 ${i} 号货物" class="${options.some((m) => m.op === 'sell' && m.i === i) ? 'valid' : ''}">${good(i)} ×${n}</button>` : ''))) || '暂无货物'}</div></div>
 </div>
 <div class="right paper"><h2>公共仓库</h2>
 ${join(g.ports.map((row, h) => `<section class="supply">${roll(h + 1)}<div>${supply(h)}</div><button class="port ${all.some((m) => m.h === h && m.op === 'load') ? 'open' : ''}" data-id="port${h}" data-tip="${h + 1} 号港 · ${total(row)} 件货物">${join(row.map((n, i) => (n ? good(i) + (n > 1 ? '×' + n : '') : ''))) || icon('anchor')}</button></section>`))}
 <div class="market"><div class="flex label">黑市　<i class="coin">✦</i> 2　${p.bought ? '已购买' : '每回合一次'}</div><div class="flex">${supply(6)}</div></div>
 <div class="delivery flex" data-tip="白骰决定本轮货物送往几号港口">${roll(g.white)} ${icon('arrow')} ${good(g.delivery)}　待投放 ${join(g.queue.map(good)) || '—'}</div></div>
 <div class="camera flex">${control('minus', 'minus', '缩小') + control('reset', 'reset', '重置视角') + control('plus', 'plus', '放大')}</div>
 <div class="hint">${instruction()}</div>
 <div class="bottom paper"><div class="dice">${join(p.dice.map((d, j) => roll(d, (d ? '' : 'used') + (die === j ? ' chosen' : ''), 'die' + j)))}</div>
 <div class="hand flex">${join([0, 1, 2].map((s) => `<div class="slot ${p.hand[s] ? '' : 'empty'}" data-tip="暂存区 · 最多三块">${p.hand[s] ? tile(p.hand[s], 'slot' + s, sel === s ? 'selected' : '') : ''}</div>`))}</div>
 <button class="work" data-id="work">${icon('worker')}领工人 +${p.board.some((t) => t?.k === 5 && t.v === 8) ? 4 : 2}</button>
 <button class="primary" data-id="end" ${ready ? '' : 'disabled'}>结束回合 ${icon('arrow')}</button></div>`
  if (watch !== me) ui.querySelector('[data-id="player' + watch + '"]')?.classList.add('viewing')
  if (lastRound !== g.round) {
    ui.querySelector('.dice').classList.add('rolling')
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
  if (lastEvent) {
    const event = lastEvent
    lastEvent = null
    if (event.id !== me || event.text.includes('分')) notify(names[event.id] + ' · ' + event.text)
    if (event.warehouse != null) {
      const row =
        event.warehouse === 6
          ? ui.querySelector('.market')
          : ui.querySelectorAll('.supply')[event.warehouse]
      row.classList.add('taken')
      const tile = event.id === watch && ui.querySelectorAll('.slot')[event.slot]?.querySelector('img')
      if (tile && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const from = row.getBoundingClientRect(),
          to = tile.parentElement.getBoundingClientRect()
        const copy = tile.cloneNode()
        copy.className = 'flying'
        Object.assign(copy.style, { width: to.width + 'px', left: to.x + 'px', top: to.y + 'px' })
        document.body.append(copy)
        const dx = from.x + from.width / 2 - to.x,
          dy = from.y - to.y
        const fly = copy.animate(
          [
            { transform: 'translate(' + dx + 'px,' + dy + 'px)' },
            {
              transform: 'translate(' + dx / 2 + 'px,' + (dy / 2 - 70) + 'px) scale(1.7) rotate(-16deg)',
            },
            { transform: 'none' },
          ],
          { duration: 690, easing: 'ease-in-out' },
        )
        fly.onfinish = () => copy.remove()
        tile.animate([{ opacity: 0 }, { opacity: 0, offset: 0.85 }, { opacity: 1 }], 690)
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
function modal(heading, body = '', opts = []) {
  tip.hidden = true
  actions = opts
  dialog.innerHTML = `<button class="close" aria-label="关闭">×</button><h2>${heading}</h2>${body}<div class="options">${join(opts.map(([s], i) => btn(i, s)))}</div>`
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
  render(['place', 'start'].includes(m.op) ? m.i : null)
}
function choose(label, desc, options) {
  const labels = {
    work: '领工人',
    sell: '出售',
    buy: '购买 · 2 银币',
    get: '拿取',
    place: '放置',
    load: '取货',
  }
  modal(
    label,
    '<p>' + desc + '</p>' + (options.length ? '' : '<p>当前无法执行，请检查骰点、工人或本轮奖励。</p>'),
    options.map((m) => [
      labels[m.op] +
        (m.j != null
          ? ' · ' + g.players[me].dice[m.j] + ' 点' + (m.cost ? ' / ' + m.cost + ' 工人' : '')
          : '') +
        (m.take ? ' ' + m.take.map((i) => i + ' 号 ×' + g.ports[m.h][i]).join('、') : ''),
      () => commit(m),
    ]),
  )
}
function pick(i) {
  if (i < 0 || !yours()) return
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
  modal(
    '对局菜单',
    '<p>所有领主使用 1 号庄园。选择人数将替换当前自动存档。</p>' + home,
    [2, 3, 4].map((n) => [
      n + ' 人 · ' + (n - 1) + ' AI',
      () => {
        g = create(n)
        watch = 0
        clear()
        game.change(0)
        render()
      },
    ]),
  )
}
function help() {
  modal(
    '领主手册',
    `<p>在四座城堡中点选一座作为起点。每轮两颗骰，先后顺序自定。点击目标后选用骰子，工人差额自动计算，1 与 6 相邻。</p>
 <p>① 点右侧仓库模型，按仓库编号拿取到暂存区。两枚银币可在黑市额外购买一次。</p>
 <p>② 点下方暂存板块，再点金边相邻格，用对应点数放置。城镇建筑不可重复。点已建板块查看效果。</p>
 <p>③ 点左侧货物，同号一次卖光，每件得人数等值分，另得一银币。船从港口取货，下轮船多者先手，同数后来者优先。</p>
 <p>④ 任意骰可领两名工人。用完两骰并结清奖励后结束回合。</p>
 <p>区域完工得格数的三角数，另加阶段分 10 / 8 / 6 / 4 / 2。单色铺满前两名各得人数加三、人数等值分。每阶段五轮，E 阶段结束后结算余货、银币、工人和修道院。</p>
 <p>拖动棋盘旋转，滚轮缩放。点击领主查看庄园。点击在线联机创建房间，右上菜单可重开单机对局。书本中可查看颜色奖励与行动历史。单机进度保存在本机。对手行动时自动切换庄园，金边标示最近一次落子，点击回到我的庄园可暂停跟随。</p><p>本版共用 1 号庄园，仓库与黑市统一随机发牌，修道院 1–14 号使用暂定效果。</p>`,
  )
}
ui.onclick = (e) => {
  const id = e.target.closest('[data-id]')?.dataset.id
  if (!id) return
  const j = Number(id.at(-1))
  if (['plus', 'minus', 'reset'].includes(id))
    return game.change(id === 'plus' ? 0.1 : id === 'minus' ? -0.1 : 0)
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
  if (!yours()) return
  if (g.setup) return modal('选择起始城堡', '点击棋盘上的四座城堡之一开始。可在右上菜单调整人数。')
  const list = available(),
    p = g.players[me]
  if (id === 'end') {
    clear()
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
      '卖出 ' + p.cargo[j] + ' 件，得到 ' + p.cargo[j] * g.players.length + ' 分。',
      list.filter((m) => m.op === 'sell' && m.i === j),
    )
  else if (id.startsWith('slot')) {
    const t = p.hand[j]
    if (!list.some((m) => m.op === 'place' && m.s === j))
      modal(title(t), detail(t) + '。暂无可放置的位置，请检查相邻地块、骰点与工人。')
    else {
      sel = sel === j ? -1 : j
      render()
    }
  } else if (id.startsWith('port'))
    choose(
      j + 1 + ' 号港口',
      '放置船后可取货。货仓最多容纳三种货物。',
      list.filter((m) => m.op === 'load' && m.h === j),
    )
  else if (id.startsWith('t')) {
    const h = +id[1],
      t = g.supply[h][j]
    choose(
      title(t),
      detail(t) + (h === 6 ? ' · 黑市需两枚银币，每回合限一次。' : ''),
      list.filter((m) => m.t === t && m.h === h),
    )
  }
}
render()
if (g.over && !location.hash.startsWith('#room=')) showResults()
party.init()
