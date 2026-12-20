import { stage } from './stage.mjs'
import { create, choices, act, active, bot, starCount, title, fame, price, results } from './rules.js'
import { instruments, venue, notes, shades, tuning } from './balance.js'
import { connect, resume, invited } from './network.js'
import { music, cue } from './audio.js'
const $ = (s) => document.querySelector(s),
  main = $('main'),
  modal = $('dialog'),
  canvas = $('canvas')
let mode = null,
  filter = 'all',
  scene,
  g,
  room,
  net,
  me = 0,
  n = 2,
  special = false,
  duo = false,
  sound = true,
  timer,
  noticeTimer,
  status = '',
  os = [],
  focusId = 0,
  seen = 0
const key = 'fado.table.v1'
const btn = (doit, label, cls = '') =>
  '<button data-do="' + doit + '" class="' + cls + '">' + label + '</button>'
const row = (a, b) => '<div class="row"><span>' + a + '</span><b>' + b + '</b></div>'
const group = (a) => a.map((i) => shades[i]).join(' · ') || '空'
const notation = (a) => a.map((i) => notes[i]).join(' ')
const name = (id) => venue[id] + (id === me ? ' · 你' : room ? ' · ' + room.seats[id].name : ' · AI')
const soundBtn = () => btn('music', sound ? '♫ 音乐开' : '♫ 音乐关', 'sound')
function notify(t) {
  $('#notice').textContent = t
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => ($('#notice').textContent = ''), 2500)
}
function dialog(t, html) {
  modal.innerHTML =
    '<header><h2>' + t + '</h2>' + btn('cancel', '关闭') + '</header><article>' + html + '</article>'
  if (!modal.open) modal.showModal()
}
function saved() {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}
function home() {
  mode = null
  delete document.body.dataset.view
  document.body.className = 'menu'
  main.innerHTML =
    '<div class="toolbar"><a href="../">‹ 游戏大厅</a>' +
    btn('guide', '玩法') +
    soundBtn() +
    '</div>' +
    '<section class="welcome"><div><div class="kicker">✦　LISBOA　 ·　 ALFAMA　✦</div><h1>法朵之家</h1><div class="roman">H O U S E　 O F　 F A D O</div>' +
    '<p>在里斯本的夜里，把掌声谱成歌。</p></div>' +
    '<div class="setup"><div class="counts"><b>餐厅数</b>' +
    [2, 3, 4].map((i) => btn('count:' + i, i + ' 人', i === n ? 'sel' : '')).join('') +
    '</div>' +
    '<div class="switches">' +
    btn('special', (special ? '◆' : '◇') + ' 特邀乐手', special ? 'lit' : '') +
    (n === 2 ? btn('duo', (duo ? '◆' : '◇') + ' 双人助手', duo ? 'lit' : '') : '') +
    '</div>' +
    (saved() ? btn('resume', '继续上次经营', 'wide primary') : '') +
    btn('local', '单人开店　›', 'wide ' + (saved() ? '' : 'primary')) +
    '<div class="pair">' +
    btn('lesson', '教学局') +
    btn('online', '联机房间') +
    '</div></div></section>'
  scene?.show(null, sound)
}
function rules() {
  dialog(
    '经营指南',
    `<h3>第一晚，先请一名乐手</h3>在街区点亮起的店面，或使用行动按钮。左右拖动可旋转场景。点西市或东市，雇一名吉他手和一名歌手。普通乐手会带来一个音符。下一回合去街上接客，优先选灰客，再到自己餐厅关店，把掌声分给乐手。
 <h3>三名员工，轮流调度</h3>前三次从手中派员工，此后先选目的地，再选调走的员工。自己有人驻守的区域（含挤出位）不可选。挤出其他餐厅的员工时，对方立即选空位拿奖励，然后你继续行动。所有有效地点都被自己占用时可以只调动。
 <h3>街头与关店</h3>从同一客群选客人坐同一张空桌。评论家独占一桌，不付款也不鼓掌。关店先收餐费，再用灰、棕掌声升吉他手，用灰、黑升歌手。升至 2 至 6 级依次需 1、2、2、3、3 人。吧台只给掌声。解聘可得名气分，续约则留下乐手。评论家离场使名誉前进两格，达到 5 解锁四人桌。
 <h3>排练与宣传</h3>排练室可拿一个音符或交出完整乐谱需要的音符。看板可宣传至少 2 级且超过在榜者的乐手，得名气分、推进名誉，并留下排名标记。也可付钱签回未满 6 级的在榜乐手。
 <h3>五颗星，第三颗触发终局</h3>每类乐手首位满 6 级、首位完成三首曲子、首位名誉满 8 各获一星。第三颗出现后打完本轮。合计局内分、在场名气、星级、看板排名、乐谱和余钱。平局依次比星、曲数和钱。
 <h3>可选扩展</h3>双人助手可留守离开的公共主格，被对手挤出时也有奖励。特邀乐手不给音符，每店限一位。João 可在审查时多推进一格，Vital 可补两个任意掌声，Marina 付清后返两元。每次聘期各限一次。
 <p>本版按所提供图文制作，未展示的曲目、双人看板分值和部分开局配置使用补配数据。</p>`,
  )
}
function online(restore) {
  const join = !!invited()
  if (restore) {
    startNet(restore.name, restore)
    return
  }
  dialog(
    join ? '应邀入席' : '创建联机房间',
    '<p>' +
      (join ? '输入昵称加入朋友的餐厅。' : n + ' 人局 · 开局时空位由电脑补齐。请房主保持页面打开。') +
      '</p><input id="nick" maxlength="8" placeholder="店长昵称">' +
      btn('connect', join ? '加入房间' : '创建并邀请', 'wide primary'),
  )
}
function startNet(nick, restore) {
  net = connect(
    { name: nick, limit: invited() ? null : n, restore, rules: { duo, special } },
    (s) => {
      status = ''
      room = s
      me = s.id
      if (!s.game) {
        waiting()
        return
      }
      const starting = !g
      if (starting) {
        modal.close()
        focusId = me
        seen = -1
      }
      g = s.game
      draw()
    },
    (msg, failed) => {
      status = msg
      if (failed)
        dialog('未能连接', '<p>' + msg + '</p>' + btn('retry', '重试') + btn('leave', '退出房间'))
      else if (!g) dialog('联机房间', '<p>' + msg + '</p>' + btn('leave', '返回'))
      else notify(msg)
    },
  )
}
function waiting() {
  dialog(
    '联机房间 · ' + room.limit + ' 人',
    '<p>将下方链接发给朋友。空位由电脑接手，房主请保持在线。</p><input id="url" readonly>' +
      btn('copy', '复制邀请链接', 'wide') +
      Array.from({ length: room.limit }, (_, i) =>
        row(venue[i], room.seats[i]?.online ? room.seats[i].name : '等待加入'),
      ).join('') +
      '<p>' +
      (room.options.special ? '特邀乐手　' : '') +
      (room.limit === 2 && room.options.duo ? '双人助手' : '') +
      '</p>' +
      (me === 0 ? btn('begin', '开始营业', 'wide primary') : '等待房主开局') +
      btn('leave', '退出房间', 'wide'),
  )
  $('#url').value = net.link
}
function start(state) {
  modal.close()
  g = state
  me = focusId = seen = 0
  draw()
}
function leave() {
  clearTimeout(timer)
  net?.close()
  history.replaceState(null, '', location.pathname + location.search)
  net = room = g = null
  status = ''
  seen = me = focusId = 0
  modal.close()
  home()
}
function market() {
  const song = (s) => (s ? row(s.name + '　+' + s.points, notation(s.need)) : '')
  const src = g.deck?.[0] || g.next
  dialog(
    '里斯本 · 公共图板',
    '<h3>星级里程碑</h3>' +
      g.milestones
        .map((id, i) =>
          row([...instruments, '三首曲子', '名誉满格'][i], id == null ? '◇' : venue[id] + ' ★'),
        )
        .join('') +
      '<h3>乐谱供应</h3>' +
      g.songs.map(song).join('') +
      (src ? '<h4>下一首 · 只作预告</h4>' + song(src) : '') +
      '<h3>街头</h3>' +
      g.street
        .map((s, i) => row(['西', '中', '东'][i] + (s.critic ? ' · 评论家' : ''), group(s.people)))
        .join('') +
      '<h3>乐手市集</h3>' +
      g.market
        .map(
          (list, i) =>
            '<h4>' +
            instruments[i] +
            '</h4>' +
            list
              .map((m) =>
                row(
                  m.name + ' · ' + (m.id ? '特邀' : notes[m.notation]),
                  fame(m) + ' 级 · ' + (fame(m) === 6 ? '已登顶' : price(m) + ' 元'),
                ),
              )
              .join(''),
        )
        .join('') +
      '<h3>宣传看板 · 排名奖励</h3>' +
      g.bill
        .map(
          (m, i) =>
            row(
              instruments[i] + ' · ' + (m ? m.name + ' ' + m.fame + '级' : '空'),
              g.awards[i].join(' / '),
            ) +
            '<small>' +
            g.ads[i].map((v, j) => venue[j] + ' ' + v).join('　') +
            '</small>',
        )
        .join('') +
      '<h3>员工位置 · 主格在前</h3>' +
      g.board
        .map((r, i) =>
          row(
            i < 7 ? title(i) : venue[i - 7] + '关店',
            r.map((s) => (s ? venue[s.owner] + (s.role === 'assistant' ? '助手' : '') : '—')).join('　'),
          ),
        )
        .join(''),
  )
}
function board(p) {
  const stat =
    '名誉 ' +
    p.track +
    '/8　每客 ' +
    tuning.dinner[p.track] +
    ' 元　评论家 ' +
    tuning.critic[p.track] +
    ' 元'
  return (
    '<div class="band">' +
    p.band
      .map(
        (m, i) =>
          '<div><b>' +
          (m ? m.name + ' · ' + m.fame + '级' : '驻场 · 0级') +
          '</b><small>' +
          instruments[i] +
          ' · ' +
          tuning.fans[i].map((f) => shades[f]).join('') +
          '</small></div>',
      )
      .join('') +
    '</div>' +
    '<div class="cafe"><div class="ledger"><b>' +
    venue[p.id] +
    '　' +
    p.money +
    ' 元</b><span>' +
    stat +
    '</span></div><div class="tables">' +
    tuning.tables
      .map(
        (num, i) =>
          '<div>' +
          num +
          '人桌 <b>' +
          (p.criticAt === i
            ? '评论家'
            : i === 2 && p.track < 5
              ? '未开放'
              : group(p.tables.find((t) => t.table === i)?.people || []).replaceAll(' · ', '')) +
          '</b></div>',
      )
      .join('') +
    '<div>吧台 <b>' +
    group(p.bar).replaceAll(' · ', '') +
    '</b></div></div><div class="ledger"><span>曲谱 × ' +
    p.sheets.length +
    '</span>' +
    notes.map((note, i) => '<b>' + note + ' × ' + p.notes[i] + '</b>').join('') +
    '</div></div>'
  )
}
function hint() {
  const p = active(g)
  if (g.phase === 'place') {
    if (!p.turns && !g.special) return '点西市或东市。5 元刚好够请一名普通吉他手和一名歌手。'
    if (!p.turns) return '金边推荐一名可用乐手。特邀乐手带来一次性技能，每家限一位。'
    if (!p.tables.length && !p.critic)
      return '去街上接客，灰客能给所有乐手鼓掌。也可以请评论家推进名誉。'
    if (p.tables.length || p.critic)
      return '关店收款、升级，然后决定留下谁。关店格有员工时，先把他调到别处。'
  }
  return (
    {
      source: '从原岗位调走一人。建议优先腾出关店格。',
      decision: '你的人被挤出了，选一个空位拿奖励。',
      applause: '同一位客人只能鼓掌一次。先升级接近登顶的乐手。',
      renew: '解聘立即得分，续约可以继续升级。',
      reward: '挤出奖励属于你，领取后原玩家继续行动。',
    }[g.phase] || '金边标出一种可行选择。点公共图板可查曲谱、看板奖励和员工去向。'
  )
}
function switchScene() {
  if (!scene) return ''
  return (
    '<div class="views">' +
    [
      ['live', '舞台'],
      ['dining', '餐厅'],
      ['street', '街区'],
      ['bill', '看板'],
      ['rank', '排名'],
    ]
      .map(([id, label]) => btn('view:' + id, label, (mode || 'live') === id ? 'sel' : ''))
      .join('') +
    '</div>'
  )
}
function showScene() {
  const ready =
    g && !g.over && g.actor === me && g.phase === 'place' ? choices(g).map((o) => o.action[1]) : []
  scene?.show(g?.ps[focusId], sound, mode, g, ready)
}
function pick(r) {
  if (mode !== 'street' || r == null) return
  const i = os.findIndex((o) => o.action[0] === 'place' && o.action[1] === r)
  if (i >= 0 && g.phase === 'place' && g.actor === me && !g.over)
    $('[data-do="play:' + i + '"]')?.click()
  else notify(title(r) + ' · ' + (g.phase === 'place' ? '当前不可派遣' : '请先完成当前行动'))
}
function command() {
  if (mode === 'rank')
    return (
      '<h2>' +
      (g.over
        ? '终场 · ' +
          g.results
            .filter((r) => r.win)
            .map((r) => venue[r.id])
            .join('、') +
          ' 获胜'
        : '预计声望') +
      '</h2><div class="scores">' +
      scoreList() +
      '</div>' +
      btn(g.over ? 'leave' : 'view:live', g.over ? '返回菜单' : '继续经营', 'wide primary')
    )

  const turn = g.actor === me,
    actor = active(g)
  const phase = {
    place: '派员工去哪儿？',
    source: '调动哪位员工？',
    assistant: '是否留守？',
    decision: '选择挤出位',
    reward: '领取挤出奖励',
    action: title(g.destination || 0) + ' · ' + (g.hired ? '继续雇用？' : '选择行动'),
    applause: '分配掌声',
    peak: '职业巅峰',
    renew: '决定去留',
    return: '送回评论家',
    over: '今晚的成绩',
  }[g.phase]
  if (g.over)
    return (
      '<h2>演出落幕</h2><p>' +
      g.results
        .filter((r) => r.win)
        .map((r) => name(r.id))
        .join('、') +
      ' 获胜</p>' +
      btn('results', '查看计分', 'primary wide') +
      btn('leave', '返回菜单', 'wide')
    )
  if (!turn)
    return (
      '<h2>' +
      name(actor.id) +
      '</h2><p>' +
      phase +
      '</p><div class="wait"></div><p>' +
      g.log.slice(0, 4).join('<br>') +
      '</p>'
    )
  os = choices(g).sort((a, b) => (g.phase === 'place' ? 0 : b.weight - a.weight))
  const seats = os.filter((o) => o.action[0] === 'seat')
  const filters = seats.length
    ? '<div class="filters">' +
      [
        ['all', '全部'],
        ...Array.from(new Set(seats.map((o) => o.action[2])))
          .sort()
          .map((i) => [String(i), tuning.tables[i] + '人桌']),
        ...(os.some((o) => o.action[0] === 'critic') ? [['critic', '评论家']] : []),
      ]
        .map(([k, label]) => btn('filter:' + k, label, filter === k ? 'sel' : ''))
        .join('') +
      '</div>'
    : ''
  if (filters && filter !== 'all')
    os = os.filter(
      ({ action: a }) =>
        a[0] === 'undo' ||
        (filter === 'critic' ? a[0] === 'critic' : a[0] === 'seat' && a[2] === Number(filter)),
    )
  const undo = os.findIndex((o) => o.action[0] === 'undo')
  const best = os.reduce((a, b) => (a.weight >= b.weight ? a : b))
  return (
    '<div class="row"><h2>' +
    phase +
    '</h2>' +
    (undo >= 0 ? btn('play:' + undo, '重新派遣', 'undo') : '<b>你的回合</b>') +
    '</div>' +
    filters +
    (g.lesson ? '<div class="tip">' + hint() + '</div>' : '') +
    (g.phase === 'applause'
      ? '<div class="tip">剩余　' + group(g.applause) + (g.wild ? '　任意 × ' + g.wild : '') + '</div>'
      : '') +
    '<div class="options">' +
    os
      .map(({ label, detail, action }, i) =>
        action[0] === 'undo'
          ? ''
          : btn(
              'play:' + i,
              '<b>' + label + '</b><small>' + detail + '</small>',
              (g.lesson && os[i] === best ? 'best ' : '') + 'opt ' + action[0],
            ),
      )
      .join('') +
    '</div>'
  )
}
function draw() {
  clearTimeout(timer)
  if (!net)
    try {
      if (g.over) localStorage.removeItem(key)
      else localStorage.setItem(key, JSON.stringify(g))
    } catch {}
  const fresh = seen !== g.seq
  if (fresh) {
    filter = 'all'
    if (scene && g.event && mode !== 'rank') {
      if (g.event.k === 'seat' || g.event.k === 'critic') mode = 'dining'
      if (['hire', 'sign', 'clap', 'close'].includes(g.event.k)) mode = null
      if (g.event.k === 'post') mode = 'bill'
    }
    if (g.event) cue(starCount(g) > 0 && g.over ? 'star' : g.event.k)
    seen = g.seq
    focusId = g.actor === me || g.over ? me : g.actor
  }
  document.body.className = 'playing'
  if (g.over && fresh && scene) mode = 'rank'
  if (
    scene &&
    g.phase === 'place' &&
    g.actor === me &&
    mode !== 'rank' &&
    (fresh || (!g.seq && !document.body.dataset.view))
  )
    mode = 'street'
  document.body.dataset.view = mode || 'live'
  showScene()
  main.innerHTML =
    '<nav>' +
    btn('exit', '‹ 菜单') +
    '<strong>第 ' +
    g.round +
    ' 轮　' +
    ('★'.repeat(starCount(g)) + '☆'.repeat(5 - starCount(g))) +
    (starCount(g) >= 3 ? ' 末轮' : '') +
    '</strong>' +
    soundBtn() +
    btn('guide', '玩法') +
    '</nav>' +
    '<div class="players">' +
    g.ps
      .map((p) =>
        btn(
          'focus:' + p.id,
          '<b>' + name(p.id) + '</b><span>' + p.points + ' 分　' + p.stars.length + ' ★</span>',
          (focusId === p.id ? 'viewing ' : '') + (g.actor === p.id ? 'current' : ''),
        ),
      )
      .join('') +
    '</div>' +
    '<section class="stage">' +
    switchScene() +
    '<div class="caption">' +
    (status || g.log[0]) +
    '</div>' +
    board(g.ps[focusId]) +
    '</section>' +
    '<aside>' +
    command() +
    '<footer>' +
    btn('market', '公共图板') +
    btn('log', '经营记录') +
    btn('results', '计分') +
    (net ? btn('players', '房间') : '') +
    '</footer></aside>'
  if (g.over && fresh && !scene) ranking()
  if (!net && g.actor !== me && !g.over)
    timer = setTimeout(
      () => {
        act(g, bot(g))
        draw()
      },
      g.phase === 'place' ? 680 : 345,
    )
}
function scoreList() {
  return results(g)
    .map(
      (r) =>
        '<h3>' +
        name(r.id) +
        '　' +
        r.total +
        ' 分 · ' +
        g.ps[r.id].stars.length +
        ' ★</h3>' +
        r.parts
          .map((x, i) => row(['局内', '驻场名气', '星级', '看板排名', '曲目收藏', '余款'][i], x))
          .join(''),
    )
    .join('')
}
function ranking() {
  if (scene) {
    mode = 'rank'
    draw()
    return
  }
  dialog(
    g.over
      ? '终场 · ' +
          g.results
            .filter((r) => r.win)
            .map((r) => venue[r.id])
            .join('、') +
          ' 获胜'
      : '预计声望',
    scoreList(),
  )
}
document.addEventListener('click', async (e) => {
  const button = e.target.closest('[data-do]')
  if (!button) return
  const [k, v] = button.dataset.do.split(':'),
    i = Number(v)
  if (k === 'music') {
    document.body.dataset.audio = '1'
    sound = !sound
    button.textContent = sound ? '♫ 音乐开' : '♫ 音乐关'
    music(sound)
    showScene()
    return
  }
  if (sound && !document.body.dataset.audio) {
    music(true)
    document.body.dataset.audio = '1'
  }
  switch (k) {
    case 'count':
      n = i
      home()
      break
    case 'special':
      special = !special
      home()
      break
    case 'duo':
      duo = !duo
      home()
      break
    case 'guide':
      rules()
      break
    case 'lesson':
    case 'local':
      if (saved())
        dialog('开始新局', '<p>当前单人存档将被替换。</p>' + btn('new:' + k, '开始新局', 'wide primary'))
      else start(create(n, { duo, special, lesson: k === 'lesson' }))
      break
    case 'new':
      start(create(n, { duo, special, lesson: v === 'lesson' }))
      break
    case 'resume': {
      const prior = saved()
      if (prior) start(prior)
      else home()
      break
    }
    case 'online':
      online()
      break
    case 'connect':
      startNet($('#nick').value)
      break
    case 'retry':
      location.reload()
      break
    case 'copy':
      try {
        await navigator.clipboard.writeText(net.link)
        button.textContent = '已复制'
      } catch {
        $('#url')?.select()
        button.textContent = '请手动复制'
      }
      break
    case 'begin':
      net.start()
      break
    case 'players':
      dialog(
        '房间成员',
        room.seats
          .map(
            (s, j) =>
              row(name(j), s.ai ? 'AI' : s.online ? '在线' : '离线') +
              (!me && !s.online && !s.ai ? btn('replace:' + j, '让电脑接管 ' + venue[j]) : ''),
          )
          .join('') +
          '<input readonly id="url">' +
          btn('copy', '复制房间链接', 'wide'),
      )
      $('#url').value = net.link
      break
    case 'replace':
      net.replace(i)
      modal.close()
      break
    case 'filter':
      filter = v
      draw()
      break
    case 'play':
      if (g.actor === me && !g.over) {
        const action = os[i].action
        if (scene && action[0] === 'place' && mode === 'street') {
          const dest = action[1]
          if (dest >= 7 || dest === 2 || dest === 3) mode = 'dining'
          else if (dest === 5 || dest === 6) mode = 'bill'
          else if (dest < 2) mode = null
        }
        if (net) net.move({ version: room.version, action })
        else if (act(g, action)) draw()
      }
      break
    case 'view':
      mode = v === 'live' ? null : v
      draw()
      break
    case 'focus':
      focusId = i
      if (mode === 'rank') mode = null
      draw()
      break
    case 'market':
      market()
      break
    case 'log':
      dialog('经营记录', g.log.map((t) => '<p>' + t + '</p>').join(''))
      break
    case 'results':
      ranking()
      break
    case 'exit':
      dialog(
        '离开餐厅',
        '<p>' +
          (net
            ? me
              ? '退出后可用原链接在本标签重连。'
              : '房主离开将结束联机房间。'
            : '已在此设备自动保存。') +
          '</p>' +
          btn('leave', '返回菜单', 'wide primary'),
      )
      break
    case 'leave':
      leave()
      break
    case 'cancel':
      if (!g && invited()) leave()
      else modal.close()
      break
  }
})
modal.oncancel = (e) => {
  if (!g && invited()) leave()
}
home()
try {
  scene = stage(canvas, pick)
} catch (err) {
  console.warn('3D unavailable', err)
}
if (!scene) canvas.className = 'fallback'
if (invited()) online(resume())
