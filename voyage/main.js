import { cities, regions, themes, ink } from './cities.js'
import { create, active, act, bot, preview, rank, winners, collection, geography } from './rules.js'
import { atlas, colors, journey } from './atlas.js'
import { icon, postcard } from './art.js'
import { connect, invited, resume } from './network.js'
import { guides, nickname } from './room.js'

const $ = (s) => document.querySelector(s),
  dialog = $('dialog'),
  map = atlas(select)
const key = 'voyage.journal.1'
let game,
  seats,
  online,
  state,
  target,
  animation,
  aiTimer,
  view = '',
  locked = false,
  offline = false,
  pending = false,
  muted = false,
  audio
const save = () => {
  if (online) return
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
const money = (n) => '<b class="pts">+' + n + ' 分</b>'
function show(id, title, html, sticky = false) {
  view = id
  $('#sheet').innerHTML =
    `<div class="topline">VOYAGE　 /　 飞行手札</div>${sticky ? '' : button('close', icon('close'), 'x')}<h2>${title}</h2>${html}`
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
}
function close() {
  view = ''
  dialog.close()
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
function help() {
  show(
    'help',
    '怎样赢得旅程',
    `
 <p>每人从同一座城市出发，飞行 <b>12 天</b>。每天每人一次航班，次日先手顺延一位。最后总分最高者获胜。</p>
 <h3>01　选择目的地</h3>
 <p>拖动地图或打开「选航班」。沿高亮线路飞一段免费，两段用 1 张机票，跨越更远距离用 2 张。中转不停留。每人自带 1 张，上限 3 张。</p>
 <h3>02　抢先抵达</h3>
 <p>第一次到某城得 2 分，全场第一个到再加 1 分。符合当天主题加 2 分，抢到星标加 4 分。星标被抢后立即消失，次日从无人到访的城市补充。回到旧城市只补 1 张机票，不得分。</p>
 <h3>03　明信片留还是寄？</h3>
 <p>两种选择都有落地分。收藏四种不同主题凑一套加 5 分，可以集多套。寄出则换 1 张机票，无法再收藏该城。踏遍六大洲加 6 分，起点也算一洲。</p>
 <h3>04　比拼旅行手札</h3>
 <p>平分时依次比较星标数、到访城市数，仍相同则共享冠军。单人挑战达到 55、70、85 分依次获得铜、银、金章。点旅客头像查看手札。</p>
 ${button('close', '知道了', 'main')}`,
  )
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
function setup(mode) {
  const solo = mode === 'solo'
  show(
    mode,
    solo ? '单人旅行' : '同屏对战',
    `
 <p>${solo ? '独自挑战 85 分金章，或与电脑争夺环球冠军。' : '在一台设备上轮流操作。完成航班后，请将设备交给画面提示的下一位。'}</p>
 ${solo ? button('solo-start', icon('plane') + ' 单人挑战', 'main') + '<h3>与电脑对战</h3>' : ''}
 ${options(solo ? 3 : 2)}
 ${button(solo ? 'ai-start' : 'local-start', solo ? '挑战电脑' : '一起出发', 'main')}
 <small>12 天 · 24 座城市 · 新开局会覆盖本机旅程</small>`,
  )
}
function local(n, ai) {
  seats = Array.from({ length: n }, (_, i) => ({
    name: ai && i ? guides[i] : ai || n === 1 ? '我' : '旅客' + (i + 1),
    ai: !!i && ai,
  }))
  game = create(n)
  save()
  enter()
}
function enter() {
  clearTimeout(animation)
  clearTimeout(aiTimer)
  locked = pending = false
  $('#intro').hidden = true
  $('#table').hidden = false
  $('#room').hidden = !online
  close()
  target = suggest()
  paint(true)
  if (game.over) results()
  else tell('点击城市或选航班，预览得分后起飞', 3900)
}
function suggest() {
  if (game.over) return null
  const available = cities.map((c) => preview(game, c.id)).filter((a) => a?.legal && a.cost === 0)
  return available.sort((a, b) => b.points - a.points)[0]?.to
}
function canMove() {
  return (
    game &&
    !game.over &&
    !locked &&
    !pending &&
    !offline &&
    !seats[active(game).id].ai &&
    (!online || state?.id === active(game).id)
  )
}
function paint(reset = false) {
  const p = active(game),
    t = game.sky[game.day - 1]
  $('#seats').innerHTML = seats
    .map((s, i) =>
      button(
        'pass-' + i,
        seat(i) + '<span>' + name(i) + '</span><strong>' + game.players[i].score + '</strong>',
        i === p.id ? 'active' : '',
      ),
    )
    .join('')
  $('#commissions').innerHTML = `
 <div class="date">DAY <b>${String(game.day).padStart(2, '0')}</b> / 12</div>
 <div class="today" style="color:${ink[t]}">${icon(t)}${themes[t]} +2</div>
 <div class="stars"><b>★ <span>星标城市</span> +4</b> ${game.stars.map((i) => button('city-' + i, cities[i].name)).join('') || '<span>今日已领完</span>'}</div>`
  map.paint(game, target, reset)
  ticket()
  queueBot()
}
function ticket() {
  const p = active(game),
    a = preview(game, target),
    cur = cities[p.at]
  const info = `<div class="origin">
 <strong>${seat(p.id)}${game.over ? '旅程结束' : name(p.id) + ' 的回合'}</strong>
 <div class="where"><span>${cur.name}</span> ${icon('ticket', 16)} × ${p.tickets}</div>
 ${button('flights', '选航班　↗', 'browse')}</div>`
  if (!a) {
    $('#ticket').innerHTML = info + button('result', '查看结算', 'main')
    return
  }
  const c = cities[a.to],
    mail = preview(game, target, true)
  const cost = [
    '沿线直飞 · 免费',
    '经 ' + cities[a.path[1]]?.name + ' · 1 张机票',
    '包机直达 · 2 张机票',
  ][a.cost]
  const waiting = offline
    ? '正在重连…'
    : locked || pending
      ? '飞行中…'
      : seats[p.id].ai
        ? '电脑正在选航班…'
        : '等待 ' + name(p.id) + ' 行动'
  const details = a.details
    .filter(([k]) => k !== '四主题')
    .map(([k, n]) => k + ' +' + n)
    .join('　')
  const cmd = (id, kind, title, desc, disabled = false) =>
    `<button class="act ${id}" data-do="${id}" ${disabled ? 'disabled' : ''}>${icon(kind, 21)}<span>${title}<small>${desc}</small></span></button>`
  let options
  if (!canMove()) options = '<div class="wait">' + waiting + '</div>'
  else if (!a.legal) options = button('flights', '机票不足 · 查看可飞城市', 'main')
  else if (!a.fresh)
    options = cmd('keep', 'plane', '重访 ' + c.name, '不计分 · 补票至 ' + a.tickets + ' 张')
  else
    options =
      cmd(
        'keep',
        'photo',
        '收藏 +' + a.points + ' 分',
        a.set ? '成套已加 5 分' : themes[c.theme] + '卡 · 已有 ' + collection(p.kept)[c.theme] + ' 张',
      ) +
      cmd(
        'send',
        'mail',
        '寄出 +' + mail.points + ' 分',
        mail.legal ? '换 1 张机票' : '机票已满',
        !mail.legal,
      )
  $('#ticket').innerHTML =
    info +
    `
 <div class="destination">${postcard(c.id)}<div>
 <small>${regions[c.region]}　 /　${cost}</small>
 <h2>${c.name}<i style="color:${ink[c.theme]}">${icon(c.theme, 15)} ${themes[c.theme]}</i></h2>
 <p>${details || '曾经到访，重访可以补票'}</p>
 </div></div><div class="acts">${options}</div>`
}
function select(id) {
  if (!game || game.over || locked || pending) return
  if (id === active(game).at) {
    passport(active(game).id)
    return
  }
  target = id
  map.paint(game, target)
  ticket()
  map.center(id)
}
function flights() {
  const list = cities
    .map((c) => preview(game, c.id))
    .filter(Boolean)
    .sort((a, b) => b.legal - a.legal || b.points - a.points || a.cost - b.cost)
  show(
    'flights',
    '选择航班',
    `<p>从 ${cities[active(game).at].name} 出发 · 持有 ${active(game).tickets} 张机票。右侧显示收藏得分。</p>
 <div class="list">${list
   .map((a) => {
     const c = cities[a.to]
     return button(
       'city-' + a.to,
       `<b style="color:${ink[c.theme]}">${icon(c.theme, 16)} ${c.name}${a.starred ? ' ★' : ''}</b><span>${a.cost ? a.cost + ' 张票' : '免费'}</span>${money(a.points)}`,
       a.legal ? '' : 'dim',
     )
   })
   .join('')}</div>`,
  )
}
function passport(i) {
  const p = game.players[i],
    counts = collection(p.kept)
  show(
    'pass',
    seat(i) + name(i) + ' 的手札',
    `<p>${p.score} 分　·　${p.tickets} 张机票　·　★ ${p.stars}　·　${geography(p)} / 6 洲</p>
 <div class="themes">${themes.map((s, t) => `<div style="color:${ink[t]}">${icon(t)} ${s} × ${counts[t]}</div>`).join('')}</div>
 <p>已收齐 ${p.sets} 套 · 寄出 ${p.sent.length} 张</p>
 <h3>旅行足迹</h3>
 ${journey(game, i)}
 <p>${[game.start, ...game.log.filter((a) => a.id === i).map((a) => a.to)].map((j) => cities[j].name).join(' → ')}</p>
 ${p.kept.map((id) => `<div class="memory">${postcard(id)}<div><b>${cities[id].name}</b><p>${cities[id].note}</p></div></div>`).join('') || '<p>抵达新城市时选择「收藏」，在这里翻阅明信片。</p>'}
 ${button('scores', '所有人行程', 'main')}`,
  )
}
function standings() {
  return (
    '<div class="list">' +
    rank(game)
      .map((p) =>
        button(
          'pass-' + p.id,
          `<b>${seat(p.id)}${name(p.id)}</b><span>★ ${p.stars} · ${p.visited.length} 城</span><strong>${p.score} 分</strong>`,
        ),
      )
      .join('') +
    '</div>'
  )
}
function scores() {
  show(
    'scores',
    '旅行记录',
    standings() +
      '<h3>航班日志</h3>' +
      game.log
        .slice()
        .reverse()
        .map(
          (a) =>
            `<p>第 ${a.day} 天　${name(a.id)}　${cities[a.from].name} → ${cities[a.to].name}　${!a.fresh ? '重访' : a.send ? '寄出' : '收藏'} ${money(a.points)}</p>`,
        )
        .join('') +
      '<p>出发地　' +
      cities[game.start].name +
      '</p>',
  )
}
function results() {
  const solo = game.players.length === 1,
    p = game.players[0]
  const title = solo
    ? (p.score >= 85 ? '金章' : p.score >= 70 ? '银章' : p.score >= 55 ? '铜章' : '旅行完成') +
      ' · ' +
      p.score +
      ' 分'
    : winners(game)
        .map((p) => name(p.id))
        .join('、') + ' 获胜'
  show(
    'results',
    title,
    `${journey(game, rank(game)[0].id)}<p>${solo ? '你的' : name(rank(game)[0].id) + ' 的'}环球航线 · 点击名字翻阅手札。</p>${standings()}
 ${solo ? '<p>铜章 55　银章 70　金章 85</p>' : ''}
 <div class="pair">${button('scores', '航班日志')}${online ? button('room', '好友房间', 'main') : button('home', '返回首页', 'main')}</div>`,
  )
}
let toast
function tell(text, ms = 1750) {
  clearTimeout(toast)
  $('#notice').textContent = text
  $('#notice').hidden = false
  toast = setTimeout(() => ($('#notice').hidden = true), ms)
}
function queueBot() {
  clearTimeout(aiTimer)
  if (online || locked || dialog.open || !game || game.over || !seats[active(game).id].ai) return
  aiTimer = setTimeout(() => {
    const a = bot(game)
    act(game, a.to, a.send)
    save()
    travel()
  }, 950)
}
function travel() {
  const a = game.log.at(-1)
  if (view === 'flights') close()
  clearTimeout(animation)
  clearTimeout(aiTimer)
  locked = true
  chime()
  $('#ticket .acts').innerHTML = '<div class="wait">飞往 ' + cities[a.to].name + ' …</div>'
  map.fly(a)
  tell(
    name(a.id) +
      ' → ' +
      cities[a.to].name +
      '　' +
      (a.send ? '寄出' : a.fresh ? '收藏' : '重访') +
      ' +' +
      a.points +
      ' 分',
  )
  animation = setTimeout(() => {
    locked = false
    target = suggest()
    paint(true)
    chime(true)
    if (game.over) results()
  }, 840)
}
function move(send) {
  if (!canMove() || !preview(game, target, send)?.legal) return
  if (online) {
    pending = true
    ticket()
    online.move({ version: state.version, to: target, send })
  } else if (act(game, target, send)) {
    save()
    travel()
  }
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
 ${guest ? '' : options(4)}
 <p>${guest ? '使用邀请链接加入朋友的旅程。' : '开局前可复制链接邀请朋友。开始后，空位由电脑补齐。'}</p>
 <small>使用 PeerJS 和 WebRTC 直连，玩家可能看到彼此的 IP。仅邀请信任的朋友，房主需保持页面在线。</small>
 <div class="pair">${button(guest ? 'home' : 'close', '取消')}${button('connect', guest ? '加入房间' : '创建房间', 'main')}</div>`,
    guest,
  )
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
    `<ul>${rows}</ul>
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
      pending = offline = false
      if (!game) {
        lobby()
        return
      }
      if (!last?.game) {
        enter()
        return
      }
      if (view === 'connection' || view === 'lost') close()
      if (view === 'lobby') lobby()
      if (last.version + 1 === state.version) travel()
      else if (!locked) {
        target = suggest()
        paint(true)
        if (game.over && !dialog.open) results()
      }
    },
    (message, failed) => {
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
    `<p>${online ? '联机进度暂存在当前标签页。' : '本机旅程会自动保存。'}</p>
 <div class="stack">
 ${button('close', '返回旅程', 'main')}${button('scores', '查看记录')}${button('sound', muted ? '开启音效' : '关闭音效')}
 ${online ? button('room', '好友房间') : button('home', '返回首页')}</div>`,
  )
}
function handle(op) {
  const [id, n] = op.split('-')
  if (id === 'city') {
    close()
    select(+n)
    return
  }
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
    help,
    close,
    menu,
    flights,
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
      launch({ name: nickname($('#nick').value), limit: invited() ? null : +$('#count').value }),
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
      if (view === 'menu') menu()
      chime()
    },
    keep: () => move(false),
    send: () => move(true),
    plus: () => map.zoom(1.23),
    minus: () => map.zoom(0.81),
    center: () => map.fit(),
  }
  functions[op]?.()
}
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
  $('#resume').innerHTML = icon('plane') + ' 继续旅行　·　第 ' + saved.game.day + ' 天'
  $('#solo').innerHTML = '新的单人旅行'
  $('#solo').classList.remove('main')
}
if (invited()) {
  const cache = resume()
  if (cache) launch({ name: cache.name, restore: cache })
  else roomSetup()
}
