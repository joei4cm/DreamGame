import { turntable } from './turntable.js'
import { selectTune, tuneIndex, encores, skipRecord, vocalsOnly, isVocalsOnly } from './audio.js'
import { records } from './recordings.js'
import { currentRecord, skipIntro } from './audio.js'
import { note, notation, printed, patrons } from './pieces.js'
import { banner, order, timeline } from './turns.js'
import { cashMotion } from './coins.js'
import { tray, statement, invoice, optionFace, budgetHelp } from './cashier.js'
import { stage } from './stage.mjs'
import {
  dinner,
  quote,
  create,
  choices,
  act,
  active,
  bot,
  title,
  fame,
  price,
  results,
} from './rules.js'
import { instruments, house, notes, shades, tuning } from './balance.js'
import { connect, resume, invited } from './network.js'
import { nights, festivalFor } from './festival.js'
import { restaurant } from './illumination.js'
import { phrase, music, cue, setNight, levels, adjust, record, recordName } from './audio.js'
const $ = (s) => document.querySelector(s),
  main = $('main'),
  modal = $('dialog'),
  canvas = $('canvas')
let mode = null,
  lastResources,
  listOpen = false,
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
const motion = cashMotion()
let pending = null,
  fast = false,
  origin = null,
  account = 0,
  previousGame = false
try {
  fast = localStorage.getItem('fado.fast') === 'yes'
} catch {}
const key = 'fado.table.v1'
const btn = (doit, label, cls = '') =>
  '<button data-do="' + doit + '" class="' + cls + '">' + label + '</button>'
const row = (a, b) => '<div class="row"><span>' + a + '</span><b>' + b + '</b></div>'
const group = patrons
const localSeat = (id) => !net && id < (g?.humans || 1)
const name = (id) =>
  g?.alfama && id === 1
    ? 'Alfama · 对手'
    : house(g, id) +
      ' · ' +
      (room
        ? id === me
          ? '你'
          : room.seats[id].ai
            ? 'AI'
            : room.seats[id].name
        : localSeat(id)
          ? g.humans
            ? '玩家' + (id + 1)
            : '你'
          : 'AI')
const soundBtn = () => btn('mixer', sound ? '♫ 声音' : '已静音', 'sound')
function playingTitle(f) {
  return (
    currentRecord()?.title ??
    (recordName() ? '本机录音' : ([...nights.map((n) => n.song), ...encores][tuneIndex()] ?? f.song))
  )
}
function mixer() {
  dialog(
    '阿尔法玛 · 声音',
    '<h3>历史唱片 · ' +
      (currentRecord()?.title ?? '依次播放') +
      '</h3><div class="record-nav">' +
      btn('discStep:-1', '‹ 上一首') +
      btn('vocals', isVocalsOnly() ? '✓ 人声轮播' : '人声轮播', isVocalsOnly() ? 'sel' : '') +
      btn('discStep:1', '下一首 ›') +
      '</div><div class="records">' +
      records
        .map((a, i) =>
          btn(
            'vinyl:' + i,
            (a.instrumental ? '器乐　' : '演唱　') + a.title,
            currentRecord() === a ? 'sel' : '',
          ),
        )
        .join('') +
      '</div>' +
      (currentRecord()?.entry ? btn('sing', '从开唱前一秒听起　›', 'wide') : '') +
      '<p>历史录音保留了少许唱片底噪。<a class="credits" href="MUSIC.md" target="_blank" rel="noopener">曲目来源与许可</a></p><h3>吉他二重奏 · 原创</h3>' +
      '<div class="playlist">' +
      [...nights.map((n) => n.song), ...encores]
        .map(
          (song, i) =>
            (i === 6 ? '</div><h3>吉他二重奏 · 1904 年里斯本旧谱</h3><div class="playlist">' : '') +
            btn(
              'listen:' + i,
              song,
              !recordName() && (tuneIndex() ?? (g ? night() : (preview ?? 1))) === i ? 'sel' : '',
            ),
        )
        .join('') +
      '</div>' +
      '<label class="disc">播放本机录音<input type="file" accept="audio/*" id="disc"></label><small id="track"></small>' +
      btn('listen:auto', '恢复节庆配乐', 'wide') +
      btn('music', sound ? '全部静音' : '打开声音', 'wide') +
      [
        ['music', '乐队'],
        ['room', '街道与餐馆'],
        ['effects', '动作音效'],
      ]
        .map(
          ([k, label]) =>
            '<label class="level">' +
            label +
            '<input type="range" min="0" max="100" data-level="' +
            k +
            '" value="' +
            levels[k] +
            '"><output>' +
            levels[k] +
            '</output></label>',
        )
        .join('') +
      '<h3>试听音效</h3><div class="samples">' +
      [
        ['tram', '电车驶过'],
        ['cash', '硬币落桌'],
        ['dine', '餐具与进餐'],
        ['pour', '倒酒'],
        ['glass', '碰杯'],
        ['clap', '满堂掌声'],
      ]
        .map(([k, label]) => btn('sample:' + k, label))
        .join('') +
      '</div>',
  )
  turntable(modal.querySelector('article'))
  $('#track').textContent = recordName() || '仅在本机播放，不上传录音。'
}
document.addEventListener('change', async (e) => {
  if (['humanColor', 'rivalColor'].includes(e.target.id)) {
    const other = $(e.target.id === 'humanColor' ? '#rivalColor' : '#humanColor')
    if (other.value === e.target.value) other.value = String((Number(other.value) + 1) % 4)
    return
  }
  if (e.target.id !== 'disc') return
  const file = e.target.files?.[0]
  if (!file) return
  if (!sound) $('[data-do="music"]').click()
  try {
    await record(file)
    if (g) draw()
    else scene?.show(null, sound)
    mixer()
  } catch {
    if ($('#track')) $('#track').textContent = '无法播放该录音，请选择浏览器支持的音频文件。'
  }
})
modal.addEventListener('input', (e) => {
  const k = e.target.dataset.level
  if (k) {
    adjust(k, e.target.value)
    if (k === 'music' && g) showScene()
    e.target.nextElementSibling.value = e.target.value
  }
})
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
  pending = origin = null
  previousGame = listOpen = false
  lastResources = null
  $('#cash-note').className = ''
  mode = null
  preview = null
  setNight(1)
  delete document.body.dataset.view
  document.body.className = 'menu'
  main.innerHTML =
    '<div class="toolbar"><a href="../">‹ 游戏大厅</a>' +
    btn('guide', '玩法') +
    soundBtn() +
    '</div>' +
    '<section class="welcome"><div><div class="kicker">✦　LISBOA　 ·　 1955　✦</div><h1>法朵之家</h1><div class="roman">H O U S E　 O F　 F A D O</div>' +
    '<p>在里斯本的夜里，把掌声谱成歌。</p></div>' +
    '<div class="setup"><div class="counts"><b>餐厅数</b>' +
    [2, 3, 4].map((i) => btn('count:' + i, i + ' 人', i === n ? 'sel' : '')).join('') +
    '</div>' +
    '<div class="switches">' +
    btn('special', (special ? '◆' : '◇') + ' 特邀乐手', special ? 'lit' : '') +
    (n === 2 ? btn('duo', (duo ? '◆' : '◇') + ' 双人助手', duo ? 'lit' : '') : '') +
    '</div>' +
    (saved() ? btn('resume', '继续上次经营', 'wide primary') : '') +
    '<div class="pair">' +
    btn('solo', '单人 · Alfama', saved() ? '' : 'primary') +
    btn('local', '对战 ' + (n - 1) + ' 位电脑') +
    '</div>' +
    '<div class="pair modes">' +
    btn('shared', '同屏轮玩') +
    btn('lesson', '教学局') +
    btn('online', '联机房间') +
    '</div></div></section>'
  motion.refresh()
  scene?.show(null, sound)
}
function rules() {
  dialog(
    '经营指南',
    `<h3>在棋盘上玩</h3>拖动员工进店，市集里的乐手拖到舞台，街头的客人拖到餐桌。可以先点同一排的多位客人，再拖动其中一位。金色牌子指示可放的位置。也可以先点棋子再点落点，落下即按标价付款。想逐笔核对可展开行动列表。<h3>轮次和回合</h3>每轮从先手顺时针，每人行动一次。顶部显示轮次和当前座次，点它可以看整轮记录。派员工到一个地点，被挤出者先领奖，接着由原玩家完成地点行动。第三颗星出现后，其他还没行动的玩家打完本轮。<h3>乐谱图例</h3>${notation([0, 1, 2, 3])}　写谱时按图案和数量交付。每首曲子都要用掉 ${note(0)}。<h3>桌边的钱盘</h3>你有 5 元起始资金。普通顾客入座后，餐费要等关店时才收进钱盘。每人付 1 元，名誉到 3 或 7 后，每人付 2 或 3 元。被挤出也能选现金奖励。支付时把钱盘里的金币拖到小票，收款时把小票上的金币拖回钱盘，或直接点确认。点击钱盘查看流水、切换快速结算。每剩 5 元在终局值 1 分。
 <h3>第一晚，先请一名乐手</h3>在街区点大剧院看演出，点节庆名称选择夜景。点餐桌可查看餐费与掌声，接客时可直接筛选空桌。点亮起的店面，或使用行动按钮。左右拖动可旋转场景。点西市或东市，雇一名吉他手和一名歌手。普通乐手会带来一个音符。下一回合去街上接客，优先选灰客，再到自己餐厅关店，把掌声分给乐手。
 <h3>三名员工，轮流调度</h3>前三次从手中派员工，此后从原店铺拖到新地点，也可先选目的地再选员工。自己有人驻守的区域（含挤出位）不可选。挤出其他餐厅的员工时，对方立即选空位拿奖励，然后你继续行动。可以只派遣，不做行动。棋盘模式中可从行动列表结束回合。
 <h3>街头与关店</h3>从同一客群选客人坐同一张空桌。评论家独占一桌，不付款也不鼓掌。关店先收餐费，再用灰、棕掌声升吉他手，用灰、黑升歌手。升至 2 至 6 级依次需 1、2、2、3、3 人。吧台只给掌声。解聘可得名气分，续约则留下乐手。评论家离场使名誉前进两格，达到 5 解锁四人桌。
 <h3>排练与宣传</h3>排练室可拿一个音符或交出完整乐谱需要的音符。看板可宣传至少 2 级且超过在榜者的乐手，得名气分、推进名誉，并留下排名标记。也可付钱签回未满 6 级的在榜乐手。
 <h3>五颗星，第三颗触发终局</h3>每类乐手首位满 6 级、首位完成三首曲子、首位名誉满 8 各获一星。第三颗出现后打完本轮。合计局内分、在场名气、星级、看板排名、乐谱和余钱。平局依次比星、曲数和钱。
 <h3>可选扩展</h3>双人助手可留守离开的公共主格，被对手挤出时也有奖励。特邀乐手不给音符，每店限一位。João 可在审查时多推进一格，Vital 可补两个任意掌声，Marina 付清后返两元。每次聘期各限一次。
 <h3>阿尔法玛的夜晚 · 1955</h3>从特茹河边往坡上走，可以看见红陶瓦、花砖外墙和窗外的铁艺阳台。脚下的黑白石铺地叫 calçada portuguesa，墙面彩釉砖叫 azulejos。游戏把这些元素浓缩在一座虚构街区。
 <p>传统三重奏中，歌手站在中间。左边的葡萄牙吉他有六对金属弦，常用清亮的短句应答歌声。右边的古典吉他负责低音与和弦。点「声音」可切换历史唱片、原创吉他二重奏和 1904 年旧谱改编，或打开人声轮播。进餐时有杯盘和人声，进剧院后会安静下来。</p>
 <p>规则依据 v12。部分未展示的牌面、人数标记、双人看板背面和音符分堆为补配。<a class="credits" href="RULES.md" target="_blank" rel="noopener">逐页对照与约定</a>。</p>`,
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
        dialog(
          '未能连接',
          '<p>' + printed(msg) + '</p>' + btn('retry', '重试') + btn('leave', '退出房间'),
        )
      else if (!g) dialog('联机房间', '<p>' + printed(msg) + '</p>' + btn('leave', '返回'))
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
        row(house(g, i), room.seats[i]?.online ? room.seats[i].name : '等待加入'),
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
function startLocal(kind) {
  const state =
    kind === 'solo' ? create(2, { solo: true }) : create(n, { duo, special, lesson: kind === 'lesson' })
  if (kind === 'solo') {
    state.ps[0].color = Number($('#humanColor').value)
    state.ps[1].color = Number($('#rivalColor').value)
  }
  if (+kind >= 2 && +kind <= n) state.humans = +kind
  start(state)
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
          row([...instruments, '三首曲子', '名誉满格'][i], id == null ? '◇' : house(g, id) + ' ★'),
        )
        .join('') +
      (g.alfama
        ? row('Alfama · 开局骰', g.alfama.dice.join(' · ')) +
          row(
            '万能音符',
            g.ps[1].notes.reduce((a, b) => a + b, 0),
          )
        : '') +
      (g.stock
        ? '<h3>音符供应</h3>' + row('公用余量', g.stock.map((n, i) => note(i) + ' × ' + n).join('　'))
        : '') +
      '<h3>乐谱供应</h3>' +
      g.songs.map(song).join('') +
      (src ? '<h4>下一首 · 玩家不可选堆顶</h4>' + song(src) : '') +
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
                  m.name + ' · ' + (m.id ? '特邀' : note(m.notation)),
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
            g.ads[i].map((v, j) => house(g, j) + ' ' + v).join('　') +
            '　余 ' +
            (tuning.billboardSlots - g.ads[i].reduce((a, b) => a + b, 0)) +
            ' 格' +
            '</small>',
        )
        .join('') +
      '<h3>员工位置 · 主格在前</h3>' +
      g.board
        .map((r, i) =>
          row(
            i < 7 ? title(i) : house(g, i - 7) + '关店',
            r
              .map((s) => (s ? house(g, s.owner) + (s.role === 'assistant' ? '助手' : '') : '—'))
              .join('　'),
          ),
        )
        .join(''),
  )
}
function board(p) {
  const automaton = g.alfama && p.id === 1
  const stat = automaton
    ? '名誉 ' + p.track + '/8　每客 ' + tuning.dinner[p.track] + ' 分'
    : '名誉 ' +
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
          patrons(tuning.fans[i]) +
          '</small></div>',
      )
      .join('') +
    '</div>' +
    '<div class="cafe">' +
    tray(g, me, pending?.deal) +
    '<div class="ledger"><b>' +
    house(g, p.id) +
    (automaton ? '' : p.id === me ? ' · 我的店' : ' · ' + p.money + ' 元') +
    '</b><span>' +
    stat +
    '</span></div><div class="tables">' +
    tuning.tables
      .map(
        (num, i) =>
          '<button data-do="table:' +
          i +
          '">' +
          num +
          '人桌 <b>' +
          (p.criticAt === i
            ? '评论家'
            : i === 2 && p.track < 5
              ? '未开放'
              : group(p.tables.find((t) => t.table === i)?.people || []).replaceAll(' · ', '')) +
          '</b></button>',
      )
      .join('') +
    '<button data-do="table:3">吧台 <b>' +
    group(p.bar).replaceAll(' · ', '') +
    '</b></button></div><div class="ledger resources"><span>' +
    note(4) +
    ' × ' +
    p.sheets.length +
    '</span>' +
    (automaton
      ? '<b>万能音符 × ' + p.notes.reduce((a, b) => a + b, 0) + '</b>'
      : notes.map((_, i) => '<b>' + note(i) + ' × ' + p.notes[i] + '</b>').join('')) +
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
    }[g.phase] || '金边标出一种可行选择。点供应详情可查曲谱、看板奖励和员工去向。'
  )
}
const large = matchMedia('(min-width: 700px) and (min-height: 600px)')
const overview = () => (large.matches ? 'district' : 'street')
let preview = null
const night = () => preview ?? festivalFor(g.round)
function program() {
  const current = night(),
    fest = nights[current],
    songs = g.ps[focusId].sheets
  dialog(
    '里斯本 · 演出日历',
    '<h3>' +
      fest.name +
      '　《' +
      playingTitle(fest) +
      '》</h3><p>' +
      fest.desc +
      '</p><p>每三轮更换街景和节庆器乐。选用历史唱片时保留原唱。可在本机预览其他节庆，不改变对局规则。</p>' +
      nights
        .map((f, i) => btn('night:' + i, (current === i ? '◆ ' : '') + f.name + ' · ' + f.song, 'wide'))
        .join('') +
      btn('night:auto', preview === null ? '✓ 跟随轮次' : '恢复跟随轮次', 'wide') +
      (songs.length
        ? '<h3>本店已创作</h3>' + songs.map((s) => row(s.name, notation(s.need))).join('')
        : '') +
      (scene ? btn('theatre', '进入大剧院', 'wide primary') : ''),
  )
}
function table(i) {
  if (pending) return
  const p = g.ps[focusId],
    bar = i === 3,
    people = bar ? p.bar : p.tables.find((t) => t.table === i)?.people || []
  const locked = i === 2 && p.track < 5,
    critic = p.criticAt === i
  const canPick =
    focusId === me &&
    g.actor === me &&
    !g.over &&
    choices(g).some((o) => o.action[0] === 'seat' && o.action[2] === i)
  if (canPick) {
    listOpen = true
    filter = String(i)
    if (mode === 'rank') mode = overview()
    draw()
    return
  }
  const guests = people
    .map((c, j) =>
      row(
        '座位 ' + (j + 1) + ' · ' + shades[c] + '客',
        g.alfama && p.id === 1
          ? '按有客桌数升级'
          : c === 0
            ? '全体乐手'
            : c === 1
              ? '歌手'
              : '两种吉他手',
      ),
    )
    .join('')
  dialog(
    house(g, p.id) + ' · ' + (bar ? '吧台' : tuning.tables[i] + '人桌'),
    locked
      ? '<p>名誉达到 5 时开放，还需 ' + (5 - p.track) + ' 格。</p>'
      : critic
        ? '<p>评论家独占整桌。本次关店不付餐费、不鼓掌，审查使名誉前进两格。</p>'
        : row('入座人数', people.length + ' / ' + (bar ? 2 : tuning.tables[i])) +
          row(
            g.alfama && p.id === 1 ? '关店待得分' : dinner(g, p).paid ? '已收餐费' : '关店待收餐费',
            (bar ? 0 : people.length * dinner(g, p).rate) + (g.alfama && p.id === 1 ? ' 分' : ' 元'),
          ) +
          '<h3>可鼓掌的对象</h3>' +
          (guests ||
            '<p>' + (bar ? '通过挤出奖励邀请吧台客人。' : '前往街头，在同一客群中选客入座。') + '</p>') +
          (scene ? btn('inspect', '查看餐厅全景', 'wide primary') : ''),
  )
}
large.addEventListener('change', () => {
  if (g && scene && ['street', 'district'].includes(mode)) {
    mode = overview()
    draw()
  }
})
function boardPlay(packet, seq, point) {
  if (!g || g.over || seq !== g.seq || g.actor !== me || pending || mode !== 'board' || modal.open)
    return
  origin = point
  submit(packet)
}
function boardGuide() {
  if (mode !== 'board' || g.actor !== me || pending) return ''
  const market = g.phase === 'action' && g.destination < 2
  const street = g.phase === 'action' && g.destination >= 2 && g.destination < 4
  let hint
  if (g.phase === 'place')
    hint = active(g).turns < 3 ? '把待命工人拖到亮起的店铺' : '从店门或下方拖动在岗工人，调往新地点'
  if (g.phase === 'source') hint = '点选要调动的工人，或拖到' + title(g.destination)
  if (market) hint = '拖到舞台即付费' + (g.hired ? '，点已入团的乐手结束雇用' : '，请对准相应的乐器位')
  if (street) hint = '同排可多选，拖到空桌。评论家独占一桌，落座即付费'
  if (!hint) return ''
  return '<div class="board-guide">' + hint + '<small>也可先点棋子，再点落点</small></div>'
}
function scorecard(actor) {
  const hints =
    g.phase === 'place'
      ? [
          ['乐手市集', '西市有葡萄牙吉他手，东市有古典吉他手。两边都能请歌手。'],
          ['街头', '在西街或东街选同一组客人，安排到一张空桌。'],
          ['排练与宣传', '排练室取音符或写谱。名气达到 2 就可以上看板。'],
          ['关店', '本次可收 ' + dinner(g, actor).due + ' 元，再用掌声提升乐手名气。'],
        ]
      : g.destination < 2
        ? [
            [
              '市集 · 从上到下',
              instruments.slice(g.destination, g.destination + 2).join('、') + '。每行至多请一人。',
            ],
            ['乐手铭牌', '图案代表入团赠送的音符，金币是本次雇用费。星标为特邀乐手。'],
          ]
        : g.destination < 4
          ? [
              ['一桌一批', '点选同排客人，再点金色桌牌。再次点选可取消。'],
              ['掌声', '灰客支持全部乐手，棕客支持吉他手，黑客支持歌手。评论家只提升名誉。'],
            ]
          : []
  return (
    '<div class="scorecard"><div class="private-mat"><button class="performance-link" data-do="view:live" aria-label="餐厅图板，进入三重奏舞台"><canvas id="restaurant" aria-hidden="true"></canvas></button><div class="lineup">' +
    instruments
      .map((label, t) => {
        const m = actor.band[t]
        return '<span>' + label + '<b>' + (m ? m.name + ' · ' + fame(m) : '虚位以待') + '</b></span>'
      })
      .join('') +
    '</div></div>' +
    hints.map(([label, info]) => '<p><b>' + label + '</b>　' + info + '</p>').join('') +
    '<h3>街区动态</h3>' +
    g.log
      .slice(0, 3)
      .map((msg) => '<p>' + printed(msg) + '</p>')
      .join('') +
    '</div>'
  )
}
function switchScene() {
  if (!scene) return ''
  const activeView = mode === 'district' ? 'street' : mode === 'theatre' ? 'live' : mode || 'live'
  let lens = activeView === 'board' ? btn('enlarge', '放大棋盘', 'lens enlarge') : ''
  if (activeView === 'street' && large.matches)
    lens =
      mode === 'district' ? btn('view:street', '街景近看', 'lens') : btn('view:district', '全景', 'lens')
  if (activeView === 'live')
    lens =
      mode === 'theatre' ? btn('view:live', '乐手近景', 'lens') : btn('view:theatre', '进剧院', 'lens')
  return (
    '<div class="views">' +
    [
      ['board', '棋盘'],
      ['street', '街区'],
      ['dining', '餐厅'],
      ['live', '舞台'],
      ['bill', '看板'],
    ]
      .map(([id, label]) => btn('view:' + id, label, activeView === id ? 'sel' : ''))
      .join('') +
    lens +
    btn('festival', '✦ ' + nights[night()].name, 'festival') +
    '</div>'
  )
}
function showScene() {
  const ready =
    g && !g.over && g.actor === me && g.phase === 'place' ? choices(g).map((o) => o.action[1]) : []
  const index = g ? night() : (preview ?? 1)
  const p = g?.ps[focusId]
  setNight(
    index,
    mode || (!scene && g ? 'district' : 'live'),
    p ? p.tables.reduce((n, a) => n + a.people.length, p.bar.length) : 0,
  )
  scene?.show(
    g?.ps[focusId],
    sound,
    mode,
    g,
    ready,
    index,
    !pending && g?.actor === me && focusId === me && !g?.over,
  )
}
function pick(r) {
  if (pending) return
  if (r === 'theatre') {
    mode = 'theatre'
    draw()
    return
  }
  if (r === 'rank') {
    ranking()
    return
  }
  if (typeof r === 'string' && r.startsWith('table:')) {
    table(Number(r.slice(-1)))
    return
  }
  if (!['street', 'district'].includes(mode) || r == null) return
  if (focusId !== me && r >= 7) {
    focusId = me
    draw()
    return
  }
  const i = os.findIndex((o) => o.action[0] === 'place' && o.action[1] === r)
  if (i >= 0 && g.phase === 'place' && g.actor === me && !g.over)
    $('[data-do="play:' + i + '"]')?.click()
  else notify(title(r) + ' · ' + (g.phase === 'place' ? '当前不可派遣' : '请先完成当前行动'))
}
function bulletin() {
  if (pending || mode === 'rank' || g.over || g.phase !== 'place' || g.actor !== me) return ''
  const f = nights[night()]
  return (
    '<div class="bulletin">' +
    (scene
      ? btn(
          'theatre',
          '<small>TEATRO　·　' + f.name + '</small><b>今夜上演　《' + playingTitle(f) + '》</b>',
          'ticket',
        )
      : '') +
    '<div class="chronicle"><b>街区动态</b>' +
    g.log
      .slice(0, 3)
      .map((msg) => '<p>' + printed(msg) + '</p>')
      .join('') +
    '</div></div>'
  )
}
function command() {
  if (pending) return invoice(pending.deal, g.round)
  if (mode === 'rank')
    return (
      '<h2>' +
      (g.over
        ? '终场 · ' +
          g.results
            .filter((r) => r.win)
            .map((r) => house(g, r.id))
            .join('、') +
          ' 获胜'
        : '预计声望') +
      '</h2><div class="scores">' +
      scoreList() +
      '</div>' +
      (g.over ? btn('leave', '返回菜单', 'wide primary') : '')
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
      (g.alfama && g.actor === 1 ? choices(g)[0].label : phase) +
      '</p><div class="wait"></div><p>' +
      g.log.slice(0, 4).map(printed).join('<br>') +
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
  const guide = boardGuide()
  const compact = guide && !g.lesson && os.some((o) => !['undo', 'end'].includes(o.action[0]))
  const folded = compact && !listOpen
  const undo = os.findIndex((o) => o.action[0] === 'undo')
  const best = os.reduce((a, b) => (a.weight >= b.weight ? a : b))
  return (
    '<div class="row"><h2>' +
    phase +
    '</h2>' +
    (undo >= 0
      ? btn('play:' + undo, '重新派遣', 'undo')
      : '<b class="actor">' +
        (g.actor !== g.turn ? '挤出 · ' + house(g, me) : g.humans ? name(me) : '你的回合') +
        '</b>') +
    (compact ? btn('actions', folded ? '行动列表 ⌄' : '收起列表 ⌃', 'toggle-actions') : '') +
    '</div>' +
    (g.actor !== g.turn
      ? '<div class="interrupt">' +
        house(g, g.turn) +
        '回合中，' +
        house(g, g.actor) +
        '先处理挤出。</div>'
      : '') +
    guide +
    (folded
      ? scorecard(actor)
      : filters +
        (budgetHelp(g) || (g.lesson ? '<div class="tip">' + hint() + '</div>' : '')) +
        (g.phase === 'applause'
          ? '<div class="tip">剩余掌声　' +
            group(g.applause) +
            (g.wild ? '　任意 × ' + g.wild : '') +
            '</div>'
          : '') +
        '<div class="options">' +
        os
          .map(({ label, detail, action }, i) =>
            action[0] === 'undo'
              ? ''
              : btn(
                  'play:' + i,
                  optionFace(g, action, label, detail),
                  (g.lesson && os[i] === best ? 'best ' : '') + 'opt ' + action[0],
                ),
          )
          .join('') +
        '</div>')
  )
}
function magnify(on) {
  document.body.classList.toggle('enlarged', on)
  const key = $('.enlarge')
  if (key) key.textContent = on ? '缩回棋盘' : '放大棋盘'
  window.dispatchEvent(new Event('resize'))
}
function draw() {
  clearTimeout(timer)
  if (!net)
    try {
      if (g.over) localStorage.removeItem(key)
      else localStorage.setItem(key, JSON.stringify(g))
    } catch {}
  if (!net && g.humans && localSeat(g.actor) && !g.over) me = g.actor
  const firstFrame = !previousGame
  const fresh = seen !== g.seq
  const receipt = fresh && previousGame && g.event?.receipt
  previousGame = true
  if (fresh) pending = null
  if (fresh) {
    filter = 'all'
    if (scene && g.event && !['board', 'rank', 'district', 'theatre'].includes(mode)) {
      if (g.event.k === 'seat' || g.event.k === 'critic') mode = 'dining'
      if (['hire', 'sign', 'clap', 'close'].includes(g.event.k)) mode = null
      if (g.event.k === 'post') mode = 'bill'
    }
    if (
      g.event &&
      (!g.event.receipt || (!g.event.receipt.income && !g.event.receipt.spent)) &&
      g.event.k !== 'close'
    )
      cue(g.over ? 'star' : g.event.k)
    if (receipt && (receipt.income || receipt.spent)) {
      if (['bar', 'bonusNote'].includes(g.event.k)) cue(g.event.k)
      const chime = g.event.k === 'close' ? 'close' : 'cash'
      setTimeout(() => cue(chime), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 425)
      if (receipt.spent && receipt.income) setTimeout(() => cue('cash'), 990)
    }
    seen = g.seq
    focusId = g.actor === me || g.over ? me : g.actor
  }
  document.body.className = 'playing'
  if (scene && !g.over && firstFrame) mode = 'board'
  if (scene && fresh && g.phase === 'place' && g.actor === me && !['rank', 'theatre'].includes(mode))
    mode = 'board'
  if (g.over && fresh && scene) mode = 'rank'
  document.body.dataset.view = mode || 'live'
  document.body.classList.toggle('paying', !!pending)
  showScene()
  const { ids, position } = order(g)
  main.innerHTML =
    '<nav>' +
    btn('exit', '‹ 菜单') +
    banner(g) +
    soundBtn() +
    btn('guide', '玩法') +
    '</nav>' +
    '<div class="players">' +
    ids
      .map((id) => g.ps[id])
      .map((p, index) =>
        btn(
          'focus:' + p.id,
          '<b><i class="seat-mark seat' +
            (p.color ?? p.id) +
            '">' +
            (index < position ? '✓' : index + 1) +
            '</i>' +
            name(p.id) +
            '</b><span>' +
            p.points +
            ' 分　' +
            p.stars.length +
            (g.alfama && p.id === 1
              ? ' ★　♫ ' + p.notes.reduce((a, b) => a + b, 0)
              : ' ★ <i class="mini"></i>' + p.money) +
            '</span>',
          (focusId === p.id ? 'viewing ' : '') +
            (!g.over && g.turn === p.id ? 'turn-owner ' : '') +
            (!g.over && g.actor === p.id ? 'current' : ''),
        ),
      )
      .join('') +
    '</div>' +
    '<section class="stage">' +
    switchScene() +
    (mode === 'theatre'
      ? '<div class="playbill">' +
        nights[night()].name +
        '　《' +
        playingTitle(nights[night()]) +
        '》</div>'
      : '') +
    '<div class="caption">' +
    (status || printed(g.log[0])) +
    '</div>' +
    board(g.ps[focusId]) +
    '</section>' +
    '<aside>' +
    command() +
    bulletin() +
    '<footer>' +
    btn('market', '供应详情') +
    btn('log', '经营记录') +
    btn(mode === 'rank' ? 'view:board' : 'results', mode === 'rank' ? '回棋盘' : '排名计分') +
    (net ? btn('players', '房间') : '') +
    '</footer></aside>'
  const mat = $('#restaurant')
  if (mat)
    restaurant(mat, g.ps[focusId], phrase, () => sound && levels.music > 0, currentRecord()?.resident)
  const counts = g.ps.map((p) => [p.sheets.length, ...p.notes])
  if (fresh && lastResources) {
    const now = counts[focusId],
      prior = lastResources[focusId]
    document.querySelectorAll('.resources .tile-note').forEach((tile, i) => {
      if (!prior || prior[i] === now[i]) return
      tile.classList.add(now[i] > prior[i] ? 'note-gain' : 'note-spent')
    })
  }
  lastResources = counts

  if (
    !firstFrame &&
    fresh &&
    g.event &&
    !receipt &&
    mode === 'board' &&
    (g.event.id !== me || g.humans)
  ) {
    const bubble = document.createElement('div')
    bubble.className = 'board-move'
    const verb =
      {
        place: '派往',
        hire: '雇用 ',
        critic: '邀请',
        clap: '掌声 · ',
        post: '宣传 ',
        compose: '写谱 ',
        source: '调离',
      }[g.event.k] || ''
    bubble.innerHTML = house(g, g.event.id) + ' · ' + verb + printed(g.event.text)
    $('aside').append(bubble)
    setTimeout(() => bubble.remove(), 1650)
  }
  const other = receipt && g.event.id !== me
  motion.refresh(
    receipt,
    origin,
    other ? $('.players [data-do="focus:' + g.event.id + '"] .mini') : null,
  )
  if (fresh) origin = null
  if (
    receipt &&
    (localSeat(g.event.id) || g.event.id === me || !$('#cash-note').classList.contains('mine'))
  ) {
    const { title, spent, income, after } = receipt
    const owner = g.event.id
    const toast = document.querySelector('#cash-note')
    toast.textContent =
      house(g, owner) +
      ' · ' +
      title +
      '　' +
      (spent ? '−' + spent + ' ' : '') +
      (income ? '+' + income + ' ' : '') +
      '余 ' +
      after +
      ' 元'
    toast.className = owner === me ? 'mine' : 'other'
    clearTimeout(toast.hide)
    toast.hide = setTimeout(() => (toast.className = ''), owner === me ? 2450 : 1200)
  }
  if (g.over && fresh && !scene) ranking()
  if (!net && !localSeat(g.actor) && !g.over)
    timer = setTimeout(
      () => {
        act(g, bot(g))
        draw()
      },
      g.phase === 'place' ? 1320 : 870,
    )
}
function openBook(id) {
  account = id
  dialog(house(g, id) + ' · 账簿', statement(g, id, me, fast))
}
function submit(action) {
  if (net) net.move({ version: room.version, action })
  else if (act(g, action)) draw()
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.open && document.body.classList.contains('enlarged'))
    return magnify(false)
  if (e.key === 'Escape' && pending && !modal.open) {
    pending = null
    draw()
  }
})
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
  pending = null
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
            .map((r) => house(g, r.id))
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
    button.textContent = sound ? '全部静音' : '打开声音'
    $('.sound').textContent = sound ? '♫ 声音' : '已静音'
    music(sound)
    showScene()
    return
  }
  if (sound && !document.body.dataset.audio) {
    music(true)
    if (k !== 'listen' && window.AudioContext)
      record(0).catch(() => {
        if (g) draw()
      })
    document.body.dataset.audio = '1'
  }
  switch (k) {
    case 'discStep':
    case 'vocals':
    case 'vinyl':
      if (!sound) $('[data-do="music"]').click()
      try {
        if (k === 'discStep') await skipRecord(i)
        else if (k === 'vocals') await vocalsOnly(!isVocalsOnly())
        else await record(i)
        if (g) draw()
        else scene?.show(null, sound)
        if ($('#track')) mixer()
      } catch {
        if ($('#track')) $('#track').textContent = '唱片载入失败，已恢复器乐配乐。'
      }
      break
    case 'sing':
      skipIntro()
      if (!sound) $('[data-do="music"]').click()
      modal.close()
      if (g) {
        mode = null
        draw()
      } else scene?.show(null, sound)
      break
    case 'listen':
      record(null)
      selectTune(v === 'auto' ? null : i)
      if (!sound) {
        sound = true
        music(true)
        $('.sound').textContent = '♫ 声音'
      }
      if (g) draw()
      else {
        setNight(preview ?? 1)
        scene?.show(null, sound)
      }
      mixer()
      break
    case 'mixer':
      mixer()
      break
    case 'sample':
      if (!sound) $('[data-do="music"]').click()
      cue(v)
      break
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
    case 'shared':
      dialog(
        '同屏轮玩 · ' + n + ' 家餐厅',
        '<p>每人经营一家店，按座次轮流操作。轮到另一位玩家或需要对方领奖时，钱盘和操作区会自动切换到对方。</p>' +
          Array.from({ length: n - 1 }, (_, j) =>
            btn(
              'hot:' + (j + 2),
              j + 2 + ' 位玩家' + (n > j + 2 ? ' ＋ ' + (n - j - 2) + ' 位电脑' : ''),
              'wide',
            ),
          ).join(''),
      )
      break
    case 'solo':
      dialog(
        '单人挑战 · Alfama',
        '<p>按 v12 第 15–16 页的基础双人配置开局，关闭两种扩展。你先手，Alfama 掷骰派出三名员工。</p><p>它会调动你落点顺时针方向的第一名员工，去下一处可行动的地点。你关店，它也立即关店。它不收钱，按餐费得分，按有客人的桌数给全团升级。</p><p>它使用万能音符写牌堆顶的曲子。看板方块平手时它排在前面。</p>' +
          '<div class="pair">' +
          ['humanColor', 'rivalColor']
            .map(
              (id, j) =>
                '<label>' +
                (j ? 'Alfama' : '你') +
                '<select id="' +
                id +
                '">' +
                ['蓝瓷 · 蓝', '石榴 · 黄', '月桂 · 绿', '落日 · 紫']
                  .map(
                    (color, k) =>
                      '<option value="' +
                      k +
                      '" ' +
                      (j === k ? 'selected' : '') +
                      '>' +
                      color +
                      '</option>',
                  )
                  .join('') +
                '</select></label>',
            )
            .join('') +
          '</div>' +
          (saved() ? '<p>开始后会替换当前本机存档。</p>' : '') +
          btn('new:solo', '掷骰开局', 'wide primary'),
      )
      break
    case 'hot':
    case 'lesson':
    case 'local':
      if (saved())
        dialog(
          '开始新局',
          '<p>当前单人存档将被替换。</p>' +
            btn('new:' + (k === 'hot' ? v : k), '开始新局', 'wide primary'),
        )
      else startLocal(k === 'hot' ? v : k)
      break
    case 'new':
      startLocal(v)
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
              (!me && !s.online && !s.ai ? btn('replace:' + j, '让电脑接管 ' + house(g, j)) : ''),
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
    case 'book':
      openBook(i)
      break
    case 'fast':
      fast = !fast
      try {
        localStorage.setItem('fado.fast', fast ? 'yes' : 'no')
      } catch {}
      openBook(account)
      break
    case 'back':
      pending = null
      draw()
      break
    case 'settle': {
      if (!pending || pending.seq !== g.seq || g.actor !== me || g.over) break
      const { action } = pending
      origin = motion.point($('.bill-coins') || button)
      pending = null
      submit(action)
      break
    }
    case 'actions':
      listOpen = !listOpen
      draw()
      break
    case 'filter':
      filter = v
      draw()
      break
    case 'play':
      if (!pending && g.actor === me && !g.over) {
        const action = os[i].action
        const deal = quote(g, action)
        if (deal && (deal.spent || deal.income || action[0] === 'close')) {
          if (!fast) {
            pending = { action, deal, seq: g.seq }
            focusId = me
            draw()
            return
          }
          origin = motion.point(button)
        }
        if (scene && action[0] === 'place' && mode === 'street') {
          const dest = action[1]
          if (dest >= 7 || dest === 2 || dest === 3) mode = 'dining'
          else if (dest === 5 || dest === 6) mode = 'bill'
          else if (dest < 2) mode = null
        }
        if (
          scene &&
          action[0] === 'place' &&
          mode === 'district' &&
          (action[1] === 5 || action[1] === 6)
        )
          mode = 'bill'
        submit(action)
      }
      break
    case 'table':
      table(i)
      break
    case 'festival':
      program()
      break
    case 'night':
      if (recordName() && !currentRecord()) record(null)
      preview = v === 'auto' ? null : i
      mode = overview()
      modal.close()
      draw()
      cue('star')
      break
    case 'theatre':
      modal.close()
      cue('compose')
      mode = 'theatre'
      draw()
      break
    case 'inspect':
      modal.close()
      mode = 'dining'
      draw()
      break
    case 'enlarge':
      magnify(!document.body.classList.contains('enlarged'))
      break
    case 'view':
      if (v === 'board') focusId = g.actor
      pending = null
      mode = v === 'live' ? null : v
      draw()
      break
    case 'focus':
      pending = null
      focusId = i
      if (mode === 'board' && i !== g.actor) mode = overview()
      if (mode === 'rank') mode = null
      draw()
      break
    case 'market':
      market()
      break
    case 'log':
      dialog('轮次与经营记录', timeline(g, name))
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
  scene = stage(canvas, pick, boardPlay, notify)
} catch (err) {
  console.warn('3D unavailable', err)
}
if (!scene) canvas.className = 'fallback'
if (invited()) online(resume())

window.addEventListener('fado-track', () => {
  if (g) showScene()
  else scene?.show(null, sound)
  if (modal.open && $('#track')) mixer()
  if (g && $('.playbill'))
    $('.playbill').textContent = nights[night()].name + '　《' + playingTitle(nights[night()]) + '》'
})
