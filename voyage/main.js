import { localized } from '../languages/display.js'
import { screen, library } from './cinema.js'
import { itinerary as movieFor, films, archive, decodeFilm } from './journey.js'
import { prepare } from './viewfinder.js'
import { arrival, keep, negative, scrapbook, restorePhotos } from './photos.js'
import { diceTray, tableChange, playTable } from './tabletop.js'
import { soundEffect, impact } from './effects.js'
import { pickup, pocket, contents, unfold, celebrate } from './collection.js'
import { arrangeTable } from './desk.js'
import { guide } from './postcards.js'
import { coupon, postcard, tint } from './paper.js'
import { soundtrack } from './music.js'
import { travelPlans, breakdown, alternatives, payable, journey, nextLeg } from './itinerary.js'
import { cities, place, regions, tickets, regionColor, dye } from './cities.js'
import {
  create,
  drill,
  goals,
  quota,
  active,
  act,
  bot,
  choices,
  phase,
  roads,
  total,
  events,
} from './rules.js'
import { atlas, colors, model, mascot, spin } from './atlas.js'
import { names as sights } from './landmarks.js'
import { vehicles, transport } from './transport.js'
import { summary, dispatch, journal, sign, roadNote, dangerAt } from './incidents.js'
import { icon } from './art.js'
import { connect, invited, resume } from './network.js'
import { guides, nickname } from './room.js'

arrangeTable()
const $ = (s) => document.querySelector(s),
  dialog = $('dialog'),
  map = atlas(select)
const key = 'voyage.journal.2'
const book = scrapbook(show, sound)
let finishPickup, finishTable, finishPhoto, closeMovie
let riding = false,
  inspectCity,
  showArrival = false,
  fast = matchMedia('(prefers-reduced-motion: reduce)').matches
let game,
  seats,
  online,
  state,
  target,
  aiTimer,
  view = '',
  offline = false,
  pending = false,
  muted = false,
  audio
const radio = soundtrack()
let listening,
  musicOff = false
try {
  musicOff = localStorage.getItem('voyage.music') === 'off'
} catch {}
function syncMusic() {
  if (view === 'movie') return radio.stop()
  const selected = view === 'landmark' ? listening : inspectCity
  const silence = muted || musicOff || document.hidden
  if (!selected) return
  if (silence) radio.stop()
  else
    radio.tune(selected).then((ok) => {
      if (ok === false) tell('配乐加载失败，请检查网络后重试')
    })
  const action = musicOff || muted ? '播放' : '暂停'
  for (const el of document.querySelectorAll('[data-do="music"]')) {
    el.innerHTML =
      (musicOff || muted ? icon('mute') : icon('sound')) +
      (el.id === 'radio' ? '' : '《' + guide[selected].track + '》')
    el.title = action + ' · ' + place(selected) + '《' + guide[selected].track + '》'
    el.setAttribute('aria-label', el.title)
  }
}
const save = () => {
  if (online || game?.practice) return
  try {
    localStorage.setItem(key, JSON.stringify({ game, seats }))
  } catch {}
}
function read() {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}
function sound(kind) {
  if (muted || document.hidden || !window.AudioContext) return
  audio ??= new AudioContext()
  if (audio.state === 'suspended') audio.resume().catch(() => {})
  if (kind) soundEffect(audio, kind)
}
function chime(landing = false) {
  if (muted || !window.AudioContext) return
  audio ??= new AudioContext()
  if (audio.state === 'suspended') audio.resume().catch(() => {})
  ;(landing ? [659, 880, 988] : [440, 659]).forEach((n, i) => {
    const o = audio.createOscillator(),
      v = audio.createGain(),
      t = audio.currentTime + i * 0.086
    o.frequency.value = n
    o.type = 'sine'
    o.connect(v).connect(audio.destination)
    v.gain.setValueAtTime(0.0001, t)
    v.gain.exponentialRampToValueAtTime(0.08, t + 0.019)
    v.gain.exponentialRampToValueAtTime(0.0001, t + 0.52)
    o.start(t)
    o.stop(t + 0.55)
  })
}
const button = (op, label, cls = '') => `<button class="${cls}" data-do="${op}">${label}</button>`
const seat = (i) => `<b class="badge" style="background:${colors[i]}">${i + 1}</b>`
const name = (i) => nickname(seats[i].name, i) + (seats[i].ai ? ' · AI' : '')
function show(id, title, html, sticky = false) {
  closeMovie?.()
  closeMovie = undefined
  book.stop()
  const wasCard = view === 'landmark' || view === 'movie'
  view = id
  if ((wasCard && id !== 'landmark') || id === 'movie') syncMusic()
  $('#sheet').innerHTML =
    `<div class="topline">VOYAGE　 /　 环球旅行家</div>${sticky ? '' : button('close', icon('close'), 'x')}<h2>${title}</h2>${html}`
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
}
function close() {
  closeMovie?.()
  closeMovie = undefined
  book.stop()
  view = ''
  dialog.close()
  syncMusic()
  queueBot()
}
function fixed() {
  return (
    ['lobby', 'connection', 'lost', 'exit', 'replace'].includes(view) || (view === 'room' && invited())
  )
}
dialog.oncancel = (e) => {
  e.preventDefault()
  if (!fixed()) close()
}
function options(start = 2) {
  return (
    '<label>总人数<select id="count">' +
    Array.from(
      { length: 5 },
      (_, i) => `<option value="${i + 2}" ${i + 2 === start ? 'selected' : ''}>${i + 2} 人</option>`,
    ).join('') +
    '</select></label>'
  )
}
let toast
function tell(text, ms = 1750) {
  clearTimeout(toast)
  $('#notice').textContent = text
  $('#notice').hidden = false
  toast = setTimeout(() => ($('#notice').hidden = true), ms)
}
function help() {
  show(
    'help',
    '怎样抢先回家',
    `
<p>每人随机获得一个家，起点牌单独放置。让年龄最小的玩家先掷骰，随后按座位轮流行动。独自挑战时，试着用尽量少的回合回家。</p>
<h3>① 掷两颗色骰</h3><p>按颜色各领一张车票。掷出彩色面可任选一张。手里的票会一直保留，可以攒够了再走。</p>
<h3>② 沿同色线路走</h3><p>每段花一张对应色的票。载具随路段变化，不影响票价。单指拖动、双指缩放，地球键看全图，定位键回到身边。每到一站自动拍照，点相机翻看旅行相册，星标收藏或保存图片。相册留在这台设备上，换乘也能拍照。点当前位置旁的皮质卡包翻看本局收藏。点城市听当地主题，城市卡上能读简介。点开卡片可旋转地标，从「地点册」按曲名查找名曲和老唱片。扬声器可开关音乐。点地图或公开地点牌预览路线，点路线可选换乘方案，点「自动走」连续旅行，可随时在下一站停。抵达后仍由你决定是否收牌。「邻站」可查当前所有出口。</p>
<h3>③ 停在星标处，收牌再回家</h3><p>经过不算。结束回合时，若所在地点是四张公开牌之一，就收下这张牌并补牌。先收集目标张数（开局可选 6–12 张，默认 6 张）再回到自己起点的人立即获胜。点头像查看各自的手牌和家。</p>
<h3>可选进阶规则</h3><p>自由市场允许掷骰后、移动前用三张同色票换另一色票，或向一名旅客提议交易，双方都必须付票。交通拥堵禁止进入或经过别人所在的地点。特殊事件混入牌堆，补牌翻出后立即结算。</p>
<details><summary>展开十类事件说明</summary>${Object.values(events)
      .map(([title, t]) => `<p><b>${title}</b>　${t}</p>`)
      .join('')}</details>
<small>根据上传的 YaoFish《Globetrotter》规则书改编。地图局部线路、事件张数分配为推定值。单人计回合是本版附加玩法。<a href="MUSIC.md" target="_blank" rel="noopener">配乐来源与许可 ↗</a></small>
${button('close', '知道了', 'main')}`,
  )
}
const modes = { market: '自由市场', traffic: '交通拥堵', events: '特殊事件' }
const modeText = (o) =>
  Object.keys(modes)
    .filter((k) => o?.[k])
    .map((k) => modes[k])
    .join(' · ') || '标准玩法'
function variants() {
  return `<label>获胜所需地点牌<select id="quota">${goals.map((n) => '<option value="' + n + '">' + n + ' 张' + (n === 6 ? ' · 标准' : '') + '</option>').join('')}</select></label>
<label class="event-toggle">${sign('storm')}<span>特殊事件 <small>灾害、探险等 10 类</small></span><input type="checkbox" id="events"></label><details id="advanced"><summary>进阶规则与先手　·　可选</summary>
 ${Object.keys(modes)
   .filter((k) => k !== 'events')
   .map((k) => `<label>${modes[k]}<input type="checkbox" id="${k}"></label>`)
   .join('')}
 <label>最年幼的玩家<select id="first"></select></label></details>`
}
function firstOptions() {
  const n = +$('#count').value
  $('#first').innerHTML = Array.from(
    { length: n },
    (_, i) => `<option value="${i}">座位 ${i + 1}</option>`,
  ).join('')
  $('#count').onchange = firstOptions
}
function settings() {
  return {
    quota: Number($('#quota')?.value) || 6,
    market: !!$('#market')?.checked,
    traffic: !!$('#traffic')?.checked,
    events: !!$('#events')?.checked,
    first: Number($('#first')?.value) || 0,
  }
}
function setup(mode) {
  const solo = mode === 'solo'
  show(
    mode,
    solo ? '单人旅行' : '同屏对战',
    `
 <p>${solo ? '独自集齐目标张数再回家，挑战最少回合。也可以与 1–5 名电脑旅客竞速。' : '每位旅客依次操作。回合中有事件或交易时，按提示交给对应玩家。'}</p>
 ${options(solo ? 3 : 2)}${variants()}
 <div class="stack">${solo ? button('solo-start', '独自挑战', 'main') + button('ai-start', '与电脑对战') + button('drill', sign('fire') + ' 灾难演练 · 不覆盖存档') : button('local-start', '开始对局', 'main')}</div>
 <small>${solo ? '总人数仅用于电脑对战。' : ''}新开局会替换本机进度。</small>`,
  )
  firstOptions()
}
function local(n, ai, opt = settings()) {
  seats = Array.from({ length: n }, (_, i) => ({
    name: ai && i ? guides[i] : ai || n === 1 ? '我' : '旅客' + (i + 1),
    ai: !!i && ai,
  }))
  game = create(n, opt)
  save()
  enter()
}
function practice() {
  if (online) return
  game = drill()
  seats = [{ name: '我', ai: false }]
  enter()
}
function enter() {
  clearTimeout(aiTimer)
  cancelTrip()
  pending = false
  target = null
  $('#intro').hidden = true
  $('#table').hidden = false
  $('#room').hidden = !online
  close()
  paint(true)
  if (online) restorePhotos(game.trail, state.id)
  if (game.over) results()
}
function canMove() {
  return (
    !riding &&
    !pending &&
    !offline &&
    !game.over &&
    (online ? state.id === active(game).id : !seats[active(game).id].ai)
  )
}
const bundle = (h) =>
  h
    .map((n, i) => (n ? tickets[i] + '×' + n : ''))
    .filter(Boolean)
    .join('、') || '无'
function stub(n, i) {
  return `<b class="stub ${n ? '' : 'zero'}" style="--c:${dye[i]}" data-color="${i}"><em>TICKET</em>${tickets[i]}<strong>${n}</strong></b>`
}
function handHTML(h) {
  return h.map(stub).join('')
}
const actionTitle = {
  roll: '掷骰领票',
  wild: '万能面选票',
  move: '沿线移动',
  clear: '解除一处疫情',
  spread: '选择疫情扩散地',
  lose: '弃票',
  protest: '选出游行大洲',
  ice: '南极探险',
  go: '出发吧',
  trade: '回应交易',
  over: '旅行结束',
}
const locationTask = () => ['ice', 'go', 'clear', 'spread'].includes(phase(game))
const label = (i) => [place(i), ...dangerAt(game, i).map((k) => events[k][0])].join(' · ')
let nextStep, plans, trip
let transferTimer
function cancelTrip() {
  clearTimeout(transferTimer)
  trip = null
}
function depart(plan) {
  if (!canMove() || !plan || phase(game) !== 'move') return
  if (dialog.open) close()
  const route = journey(game, plan)
  if (!nextLeg(game, route)) return tell('当前车票不足，换一条路线试试')
  target = plan.to
  trip = route
  continueTrip()
}
function continueTrip() {
  if (!trip) return
  const leg = nextLeg(game, trip)
  if (!leg || !canMove() || dialog.open || document.hidden) {
    cancelTrip()
    paint()
    return
  }
  move({ type: 'move', to: leg.to })
}
function transfers() {
  if (!trip) return
  const leg = trip.legs[trip.index]
  if (active(game).at !== leg.to) {
    cancelTrip()
    return
  }
  trip.index++
  if (!nextLeg(game, trip)) {
    const incomplete = trip.index < trip.legs.length || (target && target !== leg.to)
    cancelTrip()
    if (!game.over)
      tell(
        '抵达' +
          place(leg.to) +
          (game.board.includes(leg.to)
            ? ' · 结束回合即可收牌'
            : incomplete
              ? ' · 余票不足，已停靠'
              : ''),
        1700,
      )
    return
  }
  transferTimer = setTimeout(continueTrip, fast ? 55 : 220)
}
function fareMark(e) {
  return (
    '<i class="fare-dot" style="--ink:' +
    dye[e.color] +
    '">' +
    tickets[e.color] +
    (e.cost === 2 ? '×2' : '') +
    '</i>'
  )
}
function routeChoice(id) {
  if (!canMove() || phase(game) !== 'move' || !plans[id]?.path.length) return
  const options = alternatives(game, plans[id])
  const p = active(game)
  const rows = options
    .map((plan, j) => {
      const legs = payable(game, plan)
      const route = plan.path
        .map((e, i) => {
          const from = i ? plan.path[i - 1].to : p.at
          return (
            '<span class="transfer' +
            (i >= legs.length ? ' short' : '') +
            '">' +
            fareMark(e) +
            vehicles[transport(from, e.to)] +
            ' → ' +
            (game.board.includes(e.to) ? '★ ' : '') +
            label(e.to) +
            '</span>'
          )
        })
        .join('')
      const cost = plan.missing ? '还缺 ' + bundle(breakdown(game, plan).missing) : bundle(plan.needs)
      return (
        '<div class="option-row"><div class="waypoints">' +
        route +
        '</div><b>' +
        cost +
        '</b>' +
        (legs.length
          ? button(
              'depart-' + id + '-' + j,
              plan.missing ? '先到' + place(legs.at(-1).to) : '出发 · ' + legs.length + ' 段',
              j ? '' : 'main',
            )
          : '') +
        '</div>'
      )
    })
    .join('')
  show(
    'route',
    place(p.at) + ' → ' + place(id),
    '<div class="route-list">' +
      rows +
      '</div><small>经过 ★ 不收牌，停下后可选择收牌结束。途中可在下一站停靠。</small>',
  )
}
function paint(reset = false) {
  const g = game,
    p = active(g),
    type = phase(g)
  if (riding) return
  plans = travelPlans(g)
  const best = (p.cards.length >= quota(g) ? [p.home] : g.board)
    .map((id) => plans[id])
    .filter(Boolean)
    .sort((a, b) => a.missing - b.missing || a.weight - b.weight)[0]
  const selected = target ?? (locationTask() ? null : best?.to)
  $('#itinerary').hidden = locationTask() || g.over
  $('#itinerary').textContent = '行程单' + (best?.missing === 0 ? ' · 可达' : ' ↗')
  const plan = plans[selected]
  nextStep = plan?.path[0]
  $('#table').classList.toggle('quiet', fast)
  map.paint(g, selected, locationTask() ? null : plan, reset)
  inspectCity = showArrival ? p.at : (target ?? p.at)
  showArrival = false
  const info = guide[inspectCity]
  $('#neighbours').innerHTML = roads(g, p)
    .map((e) =>
      button(
        'city-' + e.to,
        model(e.to) +
          `<span>${place(e.to)}<small style="--c:${dye[e.color]}">${vehicles[transport(p.at, e.to)]} · ${e.blocked ? '封路' : tickets[e.color] + '票 × ' + e.cost}</small></span>`,
        (e.legal ? 'available' : '') + (target === e.to ? ' selected' : ''),
      ),
    )
    .join('')
  $('#sight').style.cssText = tint(inspectCity)
  $('#sight').innerHTML =
    model(inspectCity) +
    `<span><strong>${place(inspectCity)} · ${sights[inspectCity]}</strong><small>${info.teaser}</small><span class="long-read">${info.story}</span><em>♫ ${info.track}</em></span> ›`
  $('#sight').setAttribute('aria-label', place(inspectCity) + ' · ' + info.teaser + ' 查看地点牌')
  syncMusic()
  $('#seats').innerHTML = g.players
    .map((o) =>
      button(
        'pass-' + o.id,
        mascot(o.id) +
          seat(o.id) +
          '<span>' +
          name(o.id) +
          '</span><strong>' +
          o.cards.length +
          '</strong>',
        p === o ? 'active' : '',
      ),
    )
    .join('')
  $('#commissions').innerHTML =
    '<b>第 ' +
    g.round +
    ' 轮</b>' +
    [...g.board, p.home]
      .map((i) => {
        const home = i === p.home
        const badge = home ? '⌂' : '★'
        return button(
          'city-' + i,
          model(i) +
            '<span>' +
            place(i) +
            '<small>' +
            badge +
            ' ' +
            (home
              ? p.cards.length >= quota(g)
                ? '回家获胜'
                : '目标 ' + quota(g) + ' 张'
              : plans[i]
                ? !plans[i].path.length
                  ? '抵达'
                  : plans[i].missing
                    ? '缺 ' + plans[i].missing + ' 张'
                    : plans[i].path.length + ' 段可达'
                : '封锁') +
            '</small></span>',
          (i === selected ? 'chosen ' : '') + (i === p.at ? 'arrived ' : '') + (home ? 'house' : ''),
        )
      })
      .join('')
  let hint = actionTitle[type],
    buttons = ''
  if (g.over) {
    buttons = button('result', '查看结果', 'main')
  } else if (trip) {
    hint = '前往' + place(trip.legs.at(-1).to) + ' · ' + (trip.index + 1) + ' / ' + trip.legs.length
    buttons = button('halt', '停止连走')
  } else if (!canMove()) {
    buttons = button('scores', '旅行记录')
    hint = pending ? '同步中…' : '等待 ' + name(p.id) + ' · ' + hint
  } else if (type === 'roll') {
    buttons = button('roll', '掷两颗骰子', 'main')
    hint = p.cards.length >= quota(g) ? '已集齐，回到' + place(p.home) + '！' : '掷骰领票 · 停在 ★ 收牌'
  } else if (type === 'move') {
    const canCollect = g.board.includes(p.at)
    const legs = target && plan ? payable(g, plan) : []
    const stepLabel =
      legs.length > 1
        ? (plan.missing ? '先走 ' : '自动走 ') + legs.length + ' 段'
        : nextStep
          ? '去' + place(nextStep.to)
          : ''
    const extra = nextStep && nextStep.to !== selected ? ' → ' + place(selected) : ''
    hint = canCollect
      ? '已抵达！继续走会错过此牌'
      : !selected
        ? '选择地图上的目的地'
        : p.at === selected
          ? '当前位置'
          : !nextStep || nextStep.blocked
            ? '路线受阻，换一个目的地'
            : tickets[nextStep.color] +
              '票 × ' +
              nextStep.cost +
              ' 到 ' +
              place(nextStep.to) +
              extra +
              (plan?.missing && plan.path.length > 1 ? ' · 全程差 ' + plan.missing + ' 张' : '')
    buttons =
      (g.market && !g.moved ? button('market', '交易') : '') +
      button(
        'flights',
        '邻站',
        !canCollect && !nextStep?.legal && roads(g, p).some((e) => e.legal) ? 'main' : '',
      ) +
      (nextStep?.legal ? button('step', stepLabel, canCollect ? '' : 'main') : '') +
      button(
        'end',
        canCollect ? '收牌结束' : '结束回合',
        canCollect || !roads(g, p).some((e) => e.legal) ? 'main' : '',
      )
    const risk = roadNote(g, nextStep?.to)
    if (g.fire.includes(selected)) hint = place(selected) + ' · 野火封路，需绕行'
    else if (nextStep?.legal && risk)
      hint =
        (canCollect ? '走会错过收牌 · ' : '') +
        tickets[nextStep.color] +
        '票 × ' +
        nextStep.cost +
        ' · ' +
        risk
    else if (g.exposed && !canCollect) hint += ' · 回合末污染弃 1 张'
    else if (g.plague.includes(p.at) && canCollect) hint = '留在疫区收牌，需弃一半车票'
    if (nextStep && !nextStep.blocked && !nextStep.legal)
      hint =
        '去' +
        place(nextStep.to) +
        (nextStep.cost === 2
          ? '遇风暴 · 需 2 张' + tickets[nextStep.color] + '票'
          : '缺' + tickets[nextStep.color] + '票 · 可攒票或选邻站')
    if (target && plan?.path.length) {
      const end = legs.at(-1)?.to
      const risk = plan.pollution
        ? ' · 核污染'
        : g.plague.includes(end)
          ? ' · 停留弃半'
          : legs.slice(0, -1).some((e) => g.board.includes(e.to))
            ? ' · 途经★不收牌'
            : ''
      const prefix = canCollect ? '离开不收牌 · ' : plan.missing ? '缺 ' + plan.missing + ' 张 · ' : ''
      const cost = legs.slice(0, 4).map(fareMark).join('') + (legs.length > 4 ? '…' : '')
      hint = button(
        'routes-' + target,
        '路线 ↗ · ' + prefix + cost + (end ? ' 至' + place(end) : place(target)) + risk,
        'route-link',
      )
    }
  } else {
    if (type === 'go') hint += ' · ' + tickets[g.task.color] + '色路线'
    if (type === 'wild') hint += ' · 剩 ' + g.wild + ' 张'
    buttons = button(
      'task',
      type === 'lose'
        ? '选择车票 · 还需弃 ' + g.task.count + ' 张'
        : locationTask()
          ? '查看可选地点'
          : type === 'wild'
            ? '选择车票'
            : hint,
      'main',
    )
    if (type === 'lose')
      hint =
        g.task.reason +
        ' · ' +
        ({ 核污染: '途经或停留，每回合一次', 疫情: '停留疫区，弃一半票并向上取整' }[g.task.reason] ??
          '所在洲每人弃一张票')
    if (type === 'spread') hint = '疫情扩散 · 点相邻绿圈或查看列表'
    if (type === 'clear') hint = '万能面 · 选一处疫区解除'
    if (locationTask() && choices(g).includes(target))
      buttons = button('choose-' + target, '确认' + place(target), 'main') + button('task', '其他地点')
  }
  const opening = g.practice && !p.cards.length && type === 'move' && p.at === 34
  if (opening) {
    hint = '灾难演练 · 收下北京牌，触发四种灾害'
    buttons = button('end', '收牌并触发事件', 'main')
  }
  const news = $('#news')
  news.hidden = !g.events
  if (g.events) {
    const [kind, title] = summary(g)
    news.innerHTML = sign(kind) + '<span>' + title + '</span> ›'
    news.setAttribute('aria-label', title + ' · 查看事件与风险地点')
  }
  const dice = diceTray(g.dice)
  const stops = canMove() && type === 'move' && !opening ? roads(g, p).filter((e) => e.legal) : []
  const quick = stops.length
    ? '<div class="quick">' +
      stops
        .map((e) =>
          button(
            'quick-' + e.to,
            '<i style="background:' +
              dye[e.color] +
              '">' +
              tickets[e.color] +
              (e.cost > 1 ? '×2' : '') +
              '</i>' +
              place(e.to),
            nextStep?.to === e.to ? 'selected' : '',
          ),
        )
        .join('') +
      '</div>'
    : ''
  $('#ticket').innerHTML =
    `<div class="origin"><span>${seat(p.id)} <b>${place(p.at)}</b></span>${pocket(p, quota(game))}</div><div class="dice">${dice}</div><div class="hand">${handHTML(p.hand)}</div>
 ${quick}<div class="controls"><div class="hint" aria-live="polite">${hint}</div><div class="actions">${buttons}</div></div>`
  queueBot()
}
function select(i) {
  if (riding || trip) return
  if (target === i && !locationTask()) {
    inspect(i)
    return
  }
  target = i
  paint()
  if (locationTask() && !choices(game).includes(i)) tell('这里不能选，请查看可选地点')
  else if (phase(game) === 'move' && active(game).at !== i && !nextStep) tell('暂无可通行的路线')
}
function openPack(owner, animate = true) {
  const source =
    $('dialog[open] [data-do="pack-' + owner + '"]') ?? $('#ticket [data-do="pack-' + owner + '"]')
  const origin = source?.getBoundingClientRect()
  show(
    'pack',
    name(owner) + '的城市卡包 · 目标 ' + quota(game) + ' 张',
    contents(game.players[owner], game.over, quota(game)),
  )
  if (animate && !fast) unfold(dialog, origin)
  else dialog.querySelector('.folio-case').classList.add('still')
}
function inspect(i, owner) {
  const saved = game.players[owner]?.cards
  const nav = (delta) => {
    if (!saved) return 'view-' + (((i - 1 + delta + 84) % 84) + 1)
    return 'kept-' + owner + '-' + ((saved.indexOf(i) + delta + saved.length) % saved.length)
  }
  const arrow = (delta) =>
    saved?.length === 1 ? '<span></span>' : button(nav(delta), delta < 0 ? '←' : '→')
  listening = i
  show(
    'landmark',
    place(i),
    postcard(i) +
      `<div class="player">${button('music', '播放')}${saved ? button('returnpack-' + owner, '返回卡包') : button('album', '地点册 ↗')}</div>
  <div class="track-info"><b>${guide[i].edition}</b>${guide[i].context}</div>
  <div class="exhibit-actions">${arrow(-1)}${button('locate-' + i, active(game).at === i ? '回到当前位置' : '在地图上查看', 'main')}${arrow(1)}</div>`,
  )
  syncMusic()
  spin($('.exhibit canvas'), i, !fast)
}
function album() {
  show(
    'album',
    '环球地点册',
    `<input id="find" type="search" placeholder="地点、编号、地标或曲名" aria-label="查找地点">
 <div class="music-index"><button type="button" aria-pressed="true" data-list="all">全部地点</button><button type="button" aria-pressed="false" data-list="historic">名曲与老唱片</button><button type="button" aria-pressed="false" data-list="original">原创配乐</button></div>
 <div id="gallery"></div>`,
  )
  const filter = () => {
    const q = $('#find').value.trim().toLowerCase()
    const list = $('.music-index [aria-pressed=true]').dataset.list
    $('#gallery').innerHTML =
      guide
        .map((c, i) =>
          c &&
          (list === 'all' || (list === 'original') === (c.edition === '原创配乐')) &&
          [c.city, c.country, sights[i], c.track, c.context, String(i).padStart(2, '0')].some(
            (text) => text.toLowerCase().includes(q) || localized(text).toLowerCase().includes(q),
          )
            ? `<button data-do="view-${i}" style="${tint(i)}">${model(i)}<span>${i} · ${c.city}<small>${sights[i]}</small><em>♫ ${c.track}</em></span></button>`
            : '',
        )
        .join('') || '<p>没有匹配的地点</p>'
  }
  $('.music-index').onclick = (e) => {
    if (!e.target.dataset.list) return
    for (const b of document.querySelectorAll('.music-index button'))
      b.setAttribute('aria-pressed', String(b === e.target))
    filter()
  }
  $('#find').oninput = filter
  filter()
}
function previewRoute(id) {
  const path = plans[id]?.path
  if (!locationTask() && path?.length) map.frameRoute([active(game).at, ...path.map((e) => e.to)])
  else map.locate(id)
}
function itinerary() {
  const p = active(game)
  const goals = [...game.board, p.home]
  if (target && !goals.includes(target)) goals.push(target)
  goals.sort(
    (a, b) =>
      (plans[a]?.missing ?? Infinity) - (plans[b]?.missing ?? Infinity) ||
      (plans[a]?.weight ?? Infinity) - (plans[b]?.weight ?? Infinity),
  )
  const chosen =
    target ?? (p.cards.length >= quota(game) ? p.home : goals.find((i) => game.board.includes(i)))
  const preview = plans[chosen]
  const options = goals
    .map((i) => {
      const q = plans[i]
      const summary = !q
        ? '封锁'
        : !q.path.length
          ? '已抵达'
          : q.missing
            ? '缺 ' + bundle(breakdown(game, q).missing)
            : q.path.length + ' 段可达'
      return button(
        'detail-' + i,
        model(i) +
          '<span>' +
          (p.home === i ? '⌂ ' : game.board.includes(i) ? '★ ' : '') +
          place(i) +
          '</span><small>' +
          summary +
          '</small>',
        chosen === i ? 'picked' : '',
      )
    })
    .join('')
  let info = '当前无通路。野火和交通拥堵会让路线暂时中断。'
  if (preview) {
    const { legs, missing, remaining } = breakdown(game, preview)
    let from = p.at
    const line = legs
      .map((e) => {
        const mode = vehicles[transport(from, e.to)]
        from = e.to
        const risk = [
          game.storm.includes(e.to) ? '风暴双票' : '',
          game.nuclear.includes(e.to) ? '核污染' : '',
          game.plague.includes(e.to) ? '停留弃半' : '',
          game.board.includes(e.to) ? '★' : '',
        ]
          .filter(Boolean)
          .join(' · ')
        return (
          '<li><em style="--ink:' +
          dye[e.color] +
          '">' +
          tickets[e.color] +
          ' × ' +
          e.cost +
          '</em><div>' +
          mode +
          '　' +
          place(e.to) +
          (risk ? '<small>' + risk + '</small>' : '') +
          '</div><strong>' +
          (e.deficit ? '缺 ' + e.deficit : '✓') +
          '</strong></li>'
        )
      })
      .join('')
    info = legs.length
      ? '<div class="fare">全程 ' +
        bundle(preview.needs) +
        '<br>' +
        (total(missing) ? '还缺 ' + bundle(missing) : '付票后剩 ' + bundle(remaining)) +
        '</div><ol>' +
        line +
        '</ol>'
      : game.board.includes(p.at)
        ? '已到达，结束回合即可收牌。'
        : '你就在这里。'
    if (game.exposed || preview.pollution) info += '<small>本回合有核污染风险，另计一次弃票。</small>'
  }
  show(
    'itinerary',
    '从' + place(p.at) + '出发',
    '<div class="planner"><div class="destinations">' +
      options +
      '</div><h3>' +
      place(p.at) +
      ' → ' +
      place(chosen) +
      '</h3>' +
      info +
      '<div class="routebuttons">' +
      button('plan-' + chosen, '在地图上看路线', 'main') +
      (canMove() && phase(game) === 'move' && preview?.path.length
        ? button('routes-' + chosen, '选路线出发')
        : button('view-' + chosen, '看地标')) +
      '</div></div>',
  )
}
function flights() {
  show(
    'flights',
    '从' + place(active(game).at) + '出发',
    '<div class="stack">' +
      roads(game)
        .map(
          (e) =>
            `<button data-do="hop-${e.to}" ${e.legal ? '' : 'disabled'}>${vehicles[transport(active(game).at, e.to)]} · ${label(e.to)}${game.board.includes(e.to) ? ' ★' : ''}　${tickets[e.color]} × ${e.cost}　${e.blocked ? (game.fire.includes(e.to) ? '封路' : '拥堵') : e.legal ? '前往' : '缺票'}</button>`,
        )
        .join('') +
      `</div><p>每次移动一段，途中可继续选择下一站。${game.events ? '遇风暴需双票，途经核污染弃一张，停在疫区弃一半。' : ''}</p>`,
  )
}
function passport(i) {
  const p = game.players[i]
  show(
    'passport',
    seat(i) + name(i),
    `<p>家在${place(p.home)}，当前在${place(p.at)}。</p><div class="hand">${handHTML(p.hand)}</div>
 <div class="passport-pack">${pocket(p, quota(game))}<b>城市收藏 · ${p.cards.length} 张</b></div><div class="pair">${button('city-' + p.home, '查看起点')}${button('city-' + p.at, '定位旅客')}</div>`,
  )
}
function bulletin() {
  show('news', '旅途事件', journal(game) + button('close', '继续旅行', 'main'))
}
function scores() {
  show(
    'scores',
    '旅行记录',
    `<p>${modeText(game)} · 集齐 ${quota(game)} 张　·　第 ${game.round} 轮</p><div class="hand">${handHTML(game.bank)}</div><small>票库余量</small>
 ${game.log.map((a) => `<div class="entry">${seat(a.id)}第 ${a.round} 轮　${a.text}</div>`).join('') || '还没有人出发。'}`,
  )
}
function watch(movie, back = 'result', autoplay = true) {
  if (movie) closeMovie = screen(movie, show, muted || musicOff, back, autoplay)
}
function results() {
  archive(game, seats, online ? state.id : null)
  const owner = online ? state.id : seats.some((s) => s.ai) ? 0 : game.winner
  const movies = game.players.map((p) => movieFor(game.trail ?? [], p.id))
  const selected = movies[owner] ? owner : game.winner

  const p = game.players[game.winner]
  show(
    'result',
    seats.length === 1 ? '环球归来' : name(p.id) + ' 获胜',
    `
 <p>第 ${game.round} 轮回到${place(p.home)}，带回 ${p.cards.length} 张地点牌。</p>
 ${movies[selected] ? button('reel-' + selected, '▶　' + (selected === owner ? '旅行回忆' : '获胜者的旅行回忆') + '　·　' + movies[selected].shots.length + ' 张留影', 'cinema-link') : ''}
 <h3>★ 旅途足迹</h3><div class="pair">${button('pack-' + p.id, '打开城市卡包')}${button('photos', '旅行相册')}</div><p>${p.cards.map(place).join('　·　')}</p>
 ${game.players.map((o) => `<li>${seat(o.id)}${name(o.id)}<span>${o.cards.length} 张 · ${place(o.at)} ${movies[o.id] && o.id !== selected ? button('reel-' + o.id, '▶ 回看') : ''}</span></li>`).join('')}
 <div class="pair">${button('scores', '旅行记录')}${online ? button('room', '好友房间', 'main') : button('again', '再玩一局', 'main')}</div>${button('home', '返回首页')}`,
  )
}
function queueBot() {
  clearTimeout(aiTimer)
  if (riding || !game || online || game.over || dialog.open || !seats[active(game).id].ai) return
  aiTimer = setTimeout(() => move(bot(game), true), 580)
}
function travel(previous) {
  const g = game,
    a = g.log[0]
  const actor = active(g).id
  const prize = pickup(previous, g)
  const change = tableChange(previous, g)
  if (
    previous.turn !== g.turn ||
    active(previous).id !== actor ||
    locationTask() ||
    target === active(g).at ||
    g.round !== previous.round
  )
    target = null
  const record = negative(previous, g, seats, online ? state.id : null)
  const flew = !!record
  if (record?.mine) record.saved = keep(record.photo)
  if (flew && !fast && !document.hidden) {
    const a = g.flight,
      version = state?.version
    riding = true
    clearTimeout(aiTimer)
    $('#notice').hidden = true
    const film = prepare(record.photo).catch(() => null)
    const progress = trip ? trip.index + 1 + ' / ' + trip.legs.length + ' · ' : ''
    const label =
      progress + vehicles[transport(a.from, a.to)] + ' · ' + place(a.from) + ' → ' + place(a.to)
    $('#ticket .controls').innerHTML =
      '<div class="hint">' +
      label +
      '</div><div class="actions">' +
      (trip && trip.index + 1 < trip.legs.length ? button('halt', '下一站停') : '') +
      button('finish', '跳过动画') +
      '</div>'
    $('#ticket .quick')?.remove()
    const endPayment = change.spent.length
      ? playTable(
          change,
          sound,
          () => {
            const hand = $('#ticket .hand')
            if (hand && game === g) hand.innerHTML = handHTML(g.players[a.id].hand)
          },
          true,
        )
      : null
    map.fly(
      a,
      (skipped) => {
        endPayment?.()
        const current = () => game === g || (online && state.version === version)
        const complete = () => {
          finishPhoto = null
          riding = false
          if (current()) arrived()
        }
        if (!current() || skipped || dialog.open || document.hidden) return complete()
        const short = !record.mine || !!(trip && trip.index + 1 < trip.legs.length)
        $('#ticket .hint').textContent =
          place(a.to) + ' · ' + (record.mine ? '到站留影' : name(a.id) + ' 留影')
        inspectCity = a.to
        syncMusic()
        finishPhoto = arrival(record, film, short, sound, complete)
      },
      trip?.legs.slice(trip.index + 1).map((e) => e.to),
    )
  } else if (prize && !fast && !document.hidden && !dialog.open) {
    riding = true
    clearTimeout(aiTimer)
    $('#notice').hidden = true
    $('#ticket .controls').innerHTML =
      '<div class="hint">' +
      name(prize.owner) +
      ' · 收获' +
      place(prize.city) +
      '</div>' +
      button('finish', '跳过动画')
    const version = state?.version
    chime(true)
    finishPickup = celebrate(prize.city, () => {
      finishPickup = null
      riding = false
      if (game !== g && (!online || state.version !== version)) return
      arrived()
      const pocket =
        $('#ticket [data-do="pack-' + prize.owner + '"]') ??
        $('#seats [data-do="pass-' + prize.owner + '"]')
      pocket?.animate(
        [{ transform: 'scale(.88)' }, { transform: 'scale(1.15) rotate(4deg)' }, { transform: 'none' }],
        { duration: 350 },
      )
    })
  } else if (
    !fast &&
    !document.hidden &&
    !dialog.open &&
    (change.dice.length || change.gains.length || change.spent.length)
  ) {
    const version = state?.version
    riding = true
    clearTimeout(aiTimer)
    $('#notice').hidden = true
    $('#ticket .quick')?.remove()
    const caption = change.dice.length
      ? '掷出色骰'
      : change.spent.length
        ? change.gains.length
          ? '兑换旅行票'
          : '使用旅行票'
        : '领取旅行票'
    $('#ticket .controls').innerHTML =
      '<div class="hint">' +
      name(active(previous).id) +
      ' · ' +
      caption +
      '</div>' +
      button('finish', '跳过动画')
    finishTable = playTable(change, sound, () => {
      finishTable = null
      riding = false
      if (game === g || (online && state.version === version)) arrived()
    })
  } else arrived()
  function arrived() {
    showArrival = !!flew
    const automatic = !!trip
    if (trip) transfers()
    paint()
    if (!fast && actor === active(previous).id)
      for (const color of new Set(change.gains)) {
        $('#ticket .stub[data-color="' + color + '"]')?.animate(
          [
            { transform: 'translateY(-7px) rotate(-6deg)' },
            { transform: 'translateY(1px)' },
            { transform: 'none' },
          ],
          { duration: 330 },
        )
      }
    if (phase(g) === 'wild' && canMove() && !dialog.open) task()
    const diff = g.log.findIndex((x) => JSON.stringify(x) === JSON.stringify(previous.log[0]))
    const recent = g.log.slice(0, diff < 0 ? 1 : diff)
    const msg = recent.find((x) => x.text.includes('收集')) ?? a
    document.querySelector('.dispatch')?.remove()
    const reports = dispatch(g, previous)
    const highlight = reports.at(-1)
    if (highlight) {
      if (g.practice && g.sequence === 4 && reports.length === 4)
        map.frameSites(reports.map((a) => a.loc))
      const news = $('#news')
      if (!fast) {
        impact(reports, sound)
        news.animate(
          [
            { transform: 'translateY(-10px) scale(.9)' },
            { transform: 'scale(1.04)', offset: 0.6 },
            { transform: 'none' },
          ],
          { duration: 480 },
        )
        if (highlight.loc)
          document
            .querySelector('[data-city="' + highlight.loc + '"] .dot')
            ?.animate([{ boxShadow: '0 0 0 0 #ffe196' }, { boxShadow: '0 0 0 42px #ffe19600' }], {
              duration: 780,
              iterations: 2,
            })
      }
      if (fast && !dialog.open) tell(reports.map((a) => a.title).join(' · '), 2700)
      if (!fast && !g.over) {
        const card = document.createElement('div')
        card.className = 'dispatch'
        card.innerHTML =
          reports
            .slice(-4)
            .map((a) => sign(a.kind))
            .join('') +
          '<strong>' +
          highlight.title +
          '</strong><small>' +
          (reports.length > 1
            ? '连锁事件 × ' + reports.length
            : msg?.text.includes('收集')
              ? msg.text
              : '旅行通报') +
          '</small>'
        $('#ocean').append(card)
        setTimeout(() => card.remove(), 2000)
      }
    }
    if (prize && fast)
      tell(
        place(prize.city) +
          '已收入' +
          name(prize.owner) +
          '的卡包' +
          (highlight ? ' · ' + highlight.title : ''),
        2200,
      )
    else if (!automatic && !highlight && !prize && msg) tell(name(msg.id) + ' · ' + msg.text, 1350)
    if (g.over) {
      chime(true)
      results()
      return
    }
    if (!highlight && flew && !fast && dangerAt(g, g.flight.to).length)
      impact(
        dangerAt(g, g.flight.to).map((kind) => ({ kind, loc: g.flight.to })),
        sound,
      )
    else if (!highlight && (flew || (prize && fast))) chime(true)
    if (!online && actor !== active(previous).id && !seats.some((s) => s.ai))
      show(
        'handoff',
        '请交给 ' + name(actor),
        `<p>${actionTitle[phase(g)]}</p>${button('close', '接过设备', 'main')}`,
        true,
      )
  }
}
function move(a, ai = false) {
  if (!ai && !canMove()) return
  if (dialog.open) close()
  if (online) {
    pending = true
    paint()
    online.move({ version: state.version, ...a })
    return
  }
  const last = structuredClone(game)
  if (!act(game, a)) {
    cancelTrip()
    paint()
    tell('当前无法执行此操作')
    return
  }
  save()
  travel(last)
}
function task() {
  const g = game,
    t = phase(g),
    p = active(g)
  const title = actionTitle[t]
  if (t === 'trade') {
    show(
      'task',
      '与' + name(g.turn) + '交易',
      `<p>${name(p.id)}，你将收到 ${bundle(g.task.give)}，并支付 ${bundle(g.task.want)}。</p><div class="pair">${button('decline', '拒绝')}${button('accept', '接受', 'main')}</div>`,
    )
    return
  }
  const names = {
    go: '沿' + tickets[g.task?.color] + '色路线免费移动一格',
    ice: '选择目的地免费移动，或留在原地。',
    spread: '在疫区旁选一处扩散，停在疫区会失去一半车票。',
    clear: '万能面可清除一处疫情。',
    lose: g.task?.reason + ' · 还需弃 ' + g.task?.count + ' 张',
    wild: '任选一张票。剩余 ' + g.wild + ' 次选择。',
  }
  if (t === 'wild' || t === 'lose') {
    const take = t === 'wild'
    const stack = take ? g.bank : p.hand
    const legal = choices(g)
    show(
      'task',
      title,
      `<p>${names[t]} · ${take ? '票库余量' : '你的持票'}</p><div class="rack">${stack.map((n, i) => coupon(i, n, take ? '领取' : '弃掉', !legal.includes(i))).join('')}</div>`,
    )
    return
  }
  const list = choices(g)
    .map((i) => {
      const text = locationTask()
        ? label(i) + (i === p.home ? ' ⌂' : g.board.includes(i) ? ' ★' : '')
        : regions[i]
      return button('choose-' + i, text)
    })
    .join('')
  show(
    'task',
    title,
    `<p>${names[t] ?? '人数并列，选择游行发生的洲。'}</p>${t === 'ice' ? button('skip', '留在南极') : ''}<div class="tiles">${list}</div>`,
  )
}
function market() {
  const p = active(game)
  const options = (h, min, id) =>
    `<div class="hand barter">${h.map((n, i) => `<label><input type="radio" name="${id}" value="${i}" ${n < min ? 'disabled' : ''}>${stub(n, i)}</label>`).join('')}</div>`
  const others = game.players.filter((o) => o !== p && total(o.hand))
  show(
    'market',
    '自由市场',
    `<h3>向票库兑换</h3>${Math.max(...p.hand) < 3 ? '<p>攒够三张同色票可换一张其他颜色的票。</p>' : `<p>交出三张</p>${options(p.hand, 3, 'give')}<p>换一张</p>${options(game.bank, 1, 'get')}${button('exchange', '确认兑换', 'main')}`}
 <h3>旅客间交易</h3>${
   !total(p.hand) || !others.length
     ? '<p>双方都要有票才能交换。</p>'
     : `<label>交易对象<select id="other">${others.map((o) => `<option value="${o.id}">${name(o.id)}</option>`).join('')}</select></label>
 <div id="offerFields"></div>${button('offer', '提出交易', 'main')}`
 }<p id="error"></p>`,
  )
  if (!$('#other')) return
  const fields = (id, h) =>
    `<div class="hand">${handHTML(h)}</div><div class="counts">${h.map((n, i) => `<select id="${id + i}" aria-label="${id === 'offer' ? '付出' : '获得'}${tickets[i]}票">${Array.from({ length: n + 1 }, (_, j) => '<option>' + j + '</option>').join('')}</select>`).join('')}</div>`
  $('#other').onchange = () =>
    ($('#offerFields').innerHTML =
      '<p>我付出</p>' +
      fields('offer', p.hand) +
      '<p>我获得</p>' +
      fields('want', game.players[+$('#other').value].hand))
  $('#other').onchange()
}
function exchange() {
  const from = Number($('[name=give]:checked')?.value),
    color = Number($('[name=get]:checked')?.value)
  if (!Number.isInteger(from) || !Number.isInteger(color)) {
    $('#error').textContent = '请各选一种旅行票'
    return
  }
  if (from === color) {
    $('#error').textContent = '请选择另一种颜色'
    return
  }
  move({ type: 'exchange', from, color })
}
function offer() {
  const values = (id) => tickets.map((_, i) => +$('#' + id + i).value)
  const give = values('offer'),
    want = values('want')
  if (!total(give) || !total(want)) {
    $('#error').textContent = '双方至少各出一张票'
    return
  }
  move({ type: 'offer', give, want, to: +$('#other').value })
}
function home() {
  online?.close()
  history.replaceState(null, '', location.pathname + location.search)
  location.reload()
}
function roomSetup() {
  const guest = !!invited()
  show(
    'room',
    guest ? '加入好友房间' : '创建联机房间',
    `
 <label>旅行昵称<input maxlength="8" id="nick" placeholder="输入昵称" autocomplete="off"></label>
 ${guest ? '' : options(4) + variants()}
 <p>${guest ? '使用邀请链接加入朋友的旅程。' : '开局前可复制链接邀请朋友。开始后，空位由电脑补齐。'}</p>
 <small>使用 PeerJS 和 WebRTC 直连，玩家可能看到彼此的 IP。仅邀请信任的朋友，房主需保持页面在线。</small>
 <div class="pair">${button(guest ? 'home' : 'close', '取消')}${button('connect', guest ? '加入房间' : '创建房间', 'main')}</div>`,
    guest,
  )
  if (!guest) firstOptions()
}
function lobby() {
  if (!state || offline) return
  const { limit, id, game, seats } = state
  const rows = Array.from({ length: limit }, (_, i) => {
    const s = seats[i]
    const status = !s ? '等待加入' : s.ai ? '电脑' : !i ? '房主' : s.online ? '在线' : '已离线'
    return `<li>${seat(i)}${s ? name(i) : '空位'}${i === id ? ' · 你' : ''}<span>${status}</span>${id === 0 && game && !game.over && s && !s.online && !s.ai ? button('bot-' + i, '交给电脑') : ''}</li>`
  }).join('')
  show(
    'lobby',
    '好友房间',
    `<ul>${rows}</ul><small>${modeText(state.options)} · 集齐 ${quota(state.options)} 张 · 座位 ${(state.options.first ?? 0) + 1} 先手</small>
 <div class="invite"><input readonly id="link" aria-label="邀请链接">${button('copy', '复制链接')}</div>
 <p>${!game ? (id ? '等待房主开始对局。' : '请等朋友到齐后再开局，剩余座位由电脑补齐。') : '请保持此标签页在线。掉线时可在原标签页刷新重连。'}</p>
 <div class="pair">${button('exit', id ? '退出房间' : '解散房间')}${game ? button('close', '返回对局', 'main') : id ? '' : button('begin', '开始对局', 'main')}</div>`,
    true,
  )
  $('#link').value = online.link
  $('#link').onclick = (e) => e.target.select()
}
function launch(config) {
  online = connect(
    config,
    (next) => {
      const last = state
      state = next
      seats = state.seats
      game = state.game
      if (pending && last?.version === state.version) cancelTrip()
      pending = offline = false
      if (!game) {
        lobby()
        return
      }
      if (!last?.game) {
        enter()
        return
      }
      if (riding && last.version !== state.version) finishAnimation()
      if (view === 'connection' || view === 'lost') close()
      if (view === 'lobby') lobby()
      if (last.version !== state.version) travel(last.game)
      else paint()
    },
    (message, failed) => {
      cancelTrip()
      offline = true
      show(
        failed ? 'lost' : 'connection',
        '在线联机',
        '<p>' +
          message +
          '</p><div class="pair">' +
          button('home', '返回首页') +
          (failed ? button('retry', '重试', 'main') : '') +
          '</div>',
        true,
      )
    },
  )
}
function menu() {
  show(
    'menu',
    '旅行菜单',
    `<p>${game.practice ? '灾难演练采用预设牌序。可继续玩到终局，退出不保留演练进度。' : online ? '联机进度暂存在当前标签页。' : '本机旅程会自动保存。'}</p>
 <div class="stack">
 ${button('close', '返回旅程', 'main')}${button('fast', fast ? '开启动画' : '关闭旅行动画')}${button('photos', icon('photo') + '旅行相册')}${button('scores', '查看记录') + button('album', '环球地点册')}${button('sound', muted ? '开启声音' : '关闭所有声音')}
 ${online ? button('room', '好友房间') : button('home', '返回首页')}</div>`,
  )
}
function finishAnimation() {
  if (finishPhoto) finishPhoto()
  else if (finishTable) finishTable()
  else if (finishPickup) finishPickup()
  else map.finish(true)
}
function handle(op) {
  if (op === 'halt') {
    cancelTrip()
    if (riding) {
      $('#ticket [data-do="halt"]')?.remove()
      tell('将在下一站停靠')
    } else paint()
    return
  }
  if (riding || trip) {
    if (op === 'finish') finishAnimation()
    return
  }
  const [id, n, index] = op.split('-')
  if (id === 'reel') return watch(movieFor(game.trail, +n))
  if (id === 'watch') return watch(films()[+n], 'cinema')
  if (id === 'cinema') return library(show)
  if (id === 'print') return book.detail(+n)
  if (id === 'routes') return routeChoice(+n)
  if (id === 'depart') return depart(alternatives(game, plans[+n])[+index])
  if (id === 'pack' || id === 'returnpack') return openPack(+n, id === 'pack')
  if (id === 'kept') return inspect(game.players[+n].cards[+index], +n)
  if (id === 'quick') {
    target = +n
    paint()
    map.fit()
    return
  }
  if (id === 'detail') {
    target = +n
    paint()
    itinerary()
    return
  }
  if (id === 'plan') {
    close()
    target = +n
    paint()
    previewRoute(target)
    return
  }
  if (id === 'view') return inspect(+n)
  if (id === 'locate') {
    close()
    target = +n
    paint()
    map.locate(+n)
    return
  }
  if (id === 'city') {
    close()
    if (target === +n && !locationTask()) return inspect(+n)
    select(+n)
    previewRoute(+n)
    return
  }
  if (id === 'choose') return move({ type: 'choose', value: +n })
  if (id === 'hop') return move({ type: 'move', to: +n })
  if (['end', 'accept', 'decline', 'roll', 'skip'].includes(op)) return move({ type: op })
  if (id === 'pass') {
    passport(+n)
    return
  }
  if (id === 'bot') {
    show(
      'replace',
      '确定由电脑接管？',
      `<p>原玩家将无法回到此座位。</p><div class="pair">${button('room', '取消')}${button('replace-' + n, '确认接管', 'main')}</div>`,
      true,
    )
    return
  }
  if (id === 'replace') {
    online.replace(+n)
    lobby()
    return
  }
  const functions = {
    ...book.actions,
    album,
    music: () => {
      radio.unlock()
      musicOff = !(musicOff || muted)
      if (muted) {
        muted = false
        $('.sound').innerHTML = icon('sound')
      }
      try {
        localStorage.setItem('voyage.music', musicOff ? 'off' : 'on')
      } catch {}
      syncMusic()
    },
    help,
    close,
    menu,
    news: bulletin,
    flights,
    itinerary,
    task,
    offer,
    exchange,
    market,
    drill: practice,
    again: () =>
      game.practice
        ? practice()
        : local(
            seats.length,
            seats.some((s) => s.ai),
            game,
          ),
    step: () =>
      target && plans[target]?.path.length > 1
        ? depart(plans[target])
        : move({ type: 'move', to: nextStep.to }),
    scores,
    home,
    result: results,
    resume: () => {
      const s = read()
      if (s) {
        game = s.game
        seats = s.seats
        enter()
      }
    },
    solo: () => setup('solo'),
    local: () => setup('local'),
    'solo-start': () => local(1, false),
    'ai-start': () => local(+$('#count').value, true),
    'local-start': () => local(+$('#count').value, false),
    room: () => (online ? lobby() : roomSetup()),
    connect: () =>
      launch({
        rules: settings(),
        name: nickname($('#nick').value),
        limit: invited() ? null : +$('#count').value,
      }),
    begin: () => online.start(),
    retry: () => location.reload(),
    copy: async () => {
      const b = $('[data-do="copy"]')
      try {
        await navigator.clipboard.writeText(online.link)
        b.textContent = '已复制'
      } catch {
        $('#link')?.select()
        b.textContent = '手动复制'
      }
    },
    exit: () =>
      show(
        'exit',
        state.id ? '退出房间？' : '解散房间？',
        '<p>' +
          (state.id ? '在原标签页打开邀请链接可尝试重连。' : '所有人都将离开这场对局。') +
          '</p><div class="pair">' +
          button('room', '取消') +
          button('home', '确认退出', 'main') +
          '</div>',
        true,
      ),
    sound: () => {
      muted = !muted
      $('.sound').innerHTML = icon(muted ? 'mute' : 'sound')
      syncMusic()
      if (view === 'menu') menu()
      chime()
    },
    world: map.world,
    inspect: () => inspect(inspectCity),
    fast: () => {
      fast = !fast
      paint()
      menu()
    },
    plus: () => map.zoom(1.23),
    minus: () => map.zoom(0.81),
    center: () => map.fit(),
  }
  functions[op]?.()
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    const wasRunning = !!trip
    cancelTrip()
    if (riding) finishAnimation()
    else if (wasRunning) paint()
  }
  syncMusic()
})
document.addEventListener(
  'click',
  () => {
    radio.unlock()
    sound()
    if (game) syncMusic()
  },
  { capture: true, once: true },
)
document.onclick = (e) => {
  const b = e.target.closest('[data-do]')
  if (b && !b.disabled) handle(b.dataset.do)
}
document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)))
$('.sound').innerHTML = icon('sound')
$('#notice').hidden = true
const saved = read()
if (saved?.game && !saved.game.over) {
  $('#resume').hidden = false
  $('#resume').innerHTML = icon('plane') + ' 继续旅行　·　第 ' + saved.game.round + ' 轮'
  $('#solo').innerHTML = '新的单人旅行'
  $('#solo').classList.remove('main')
}
if (invited()) {
  const cache = resume()
  if (cache) launch({ name: cache.name, restore: cache })
  else roomSetup()
} else if (location.hash === '#drill') practice()
else if (location.hash.startsWith('#memory=')) {
  const movie = decodeFilm(location.hash.slice(8))
  if (movie) watch(movie, 'home', false)
  else
    show(
      'invalid',
      '短片链接不完整',
      '<p>请让朋友重新复制完整的旅行回忆链接。</p>' + button('home', '开始旅行', 'main'),
    )
}
