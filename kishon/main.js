import { assign, isCarrier, hq, scouting } from './frontier.js'
import { create, tick, flag, command, rally, blowHorn, dodge, clamp, troop } from './battle.js'
import { chooseForces } from './skirmish.js'
import { chapters, campaignOrder } from './chapters.js'
import { honours, finishBattle, restore, checkpoint } from './session.js'
import { atlas } from './atlas.js'
import { quarter } from './quarter.js'
import { structures, isResource } from './strategy.js'
import { height, metres, wet, width } from './terrain.js'
import { recorder } from './replay.js'
import { field } from './field.js'
import { call, soundscape, unlockAudio } from './sound.js'
import { weatherAt } from './weather.js'
window.addEventListener('pointerdown', unlockAudio)
import { overlay, icon, color } from './effects.js'
const $ = (s) => document.querySelector(s),
  el = (id) => $('#' + id)
const canvas = el('field'),
  view = field(canvas),
  fx = overlay(el('map'), view)
const roman = chapters.map((_, i) => ('0' + (campaignOrder.indexOf(i) + 1)).slice(-2))
const difficultyNames = ['初阵', '久战', '劲敌']
const shapes = { line: '横阵', wedge: '楔阵', column: '纵列' }
let difficulty = 0,
  roster = '',
  groups = {},
  sweep = false,
  boxing = false,
  lastSave = 0,
  visible,
  hover,
  lastChoice,
  lastGroup
const panKeys = new Set()
const mini = atlas(
  el('atlas'),
  (x, z) => {
    mapMode()
    cx = clamp(x, -36, 36)
    cz = clamp(z, -21, 21)
    zoom = Math.max(zoom, 1.8)
  },
  (x, z) => {
    mapMode()
    if (logistics.placing) logistics.build({ x, z })
    else if (focus()) march({ x, z }, false)
  },
)
const logistics = quarter(
  say,
  () => {
    changed = true
  },
  () => selected,
)
let c,
  g,
  side = 0,
  mode,
  chapter = 0,
  selected = [],
  paused,
  speed,
  muted = false,
  camera,
  cx,
  cz,
  zoom,
  changed = true,
  age = 0
let tape, clips, elapsed, clipIndex, burst
let message = '',
  until = 0,
  seen = 0,
  down,
  autoDuel = true
const play = (s) => {
  if (!muted) call(s)
}
const now = () => performance.now() / 1000
const duration = (t) => [Math.floor(t / 60), Math.floor(t % 60)].map((n) => ('0' + n).slice(-2)).join(':')
const ours = () => g.units.filter((u) => u.hp && u.s === side)
const focus = () => ours().find((u) => selected.includes(u.id)) || ours()[0]
function say(s, n = 3) {
  message = s
  until = now() + n
  changed = true
}
function show(name) {
  last = now()
  mode = name
  age = 0
  changed = true
  document.body.dataset.mode = mode
  for (const m of ['menu', 'film', 'play', 'memory']) el(m).hidden = m !== mode
  el('lobby').hidden = name !== 'menu'
  el('return').hidden = name === 'menu'
  el('pause').hidden = name !== 'play'
  el('clock').textContent = ''
  el('clock').title = ''
  delete el('clock').dataset.detail
}
function choose(s) {
  side = s
  for (const [i, id] of ['blue', 'red'].entries()) {
    el(id).classList.toggle('on', side === i)
    el(id).setAttribute('aria-pressed', i === side)
  }
}
function catalogue() {
  const dlg = $('dialog')
  const wins = (v) =>
    [0, 1]
      .map((s) =>
        honours[v.title + s]
          ? (s ? v.army : v.blue || '以色列') + ' ' + difficultyNames[honours[v.title + s] - 1]
          : '',
      )
      .filter(Boolean)
      .join(' · ')
  $('article').innerHTML =
    '<h2>战役卷册</h2><p>按卷次展开战役，或直接选择任一章。胜利后在本机记录双方通过的最高难度。</p><div id="catalog">' +
    campaignOrder
      .map((i) => {
        const v = chapters[i]
        return (
          '<button data-entry="' +
          i +
          '" class="' +
          (i === chapter ? 'on' : '') +
          '"><small>' +
          v.era +
          '　' +
          roman[i] +
          '</small>' +
          v.title +
          '<small>' +
          v.verse +
          '</small><em>' +
          wins(v) +
          '</em></button>'
        )
      })
      .join('') +
    '</div>'
  for (const b of el('catalog').children)
    b.onclick = () => {
      dlg.close()
      menu(+b.dataset.entry)
    }
  dlg.showModal()
  dlg.scrollTop = 0
}
el('index').onclick = catalogue
el('skirmish').onclick = () =>
  chooseForces(c, side, (ranks) => {
    play('start')
    start(null, ranks)
  })
el('level').onclick = () => {
  difficulty = (difficulty + 1) % 3
  el('level').textContent = '难度 · ' + difficultyNames[difficulty]
}
el('chapters').innerHTML = campaignOrder
  .map((i) => '<button data-chapter="' + i + '"><i>' + roman[i] + '</i>' + chapters[i].title + '</button>')
  .join('')
for (const b of el('chapters').children) b.onclick = () => menu(+b.dataset.chapter)
const relative = (delta) =>
  campaignOrder[(campaignOrder.indexOf(chapter) + delta + campaignOrder.length) % campaignOrder.length]
el('previous').onclick = () => menu(relative(-1))
el('next').onclick = () => menu(relative(1))
function menu(i) {
  chapter = i
  c = chapters[i]
  g = create(side, Math.random, i)
  camera = 'menu'
  show('menu')
  const resume = restore()
  el('resume').hidden = !resume
  if (resume) {
    el('resume').textContent = '继续上次战局　' + resume.title + '　' + duration(resume.time)
    el('resume').onclick = () => {
      chapter = resume.chapter
      c = chapters[chapter]
      side = resume.side
      difficulty = resume.difficulty
      start(resume)
    }
  }
  let cleared = 0
  for (const b of el('chapters').children) {
    const j = +b.dataset.chapter
    b.classList.toggle('on', i === j)
    const won = !!(honours[chapters[j].title + 0] || honours[chapters[j].title + 1])
    b.classList.toggle('won', won)
    if (won) cleared++
    if (j === i) {
      const rail = el('chapters')
      const slots = Math.round(rail.clientWidth / b.offsetWidth)
      rail.scrollLeft = b.offsetLeft - b.offsetWidth * Math.floor((slots - 1) / 2)
    }
  }
  el('level').textContent = '难度 · ' + difficultyNames[difficulty]
  el('index').textContent = '战役卷册　' + cleared + ' / ' + chapters.length
  el('chapter').textContent = c.era + '　 /　 ' + roman[i]
  $('h1').textContent = c.title
  el('verse').textContent = c.verse + '　·　' + c.weather
  el('intro').textContent = c.intro
  el('place').innerHTML = c.place + '<br><small>' + (c.mapCredit || '地形采样　 NASA SRTM') + '</small>'
  el('blue').textContent = (c.blue || '以色列') + ' · ' + c.leader
  el('red').textContent = c.army + ' · ' + c.enemy
  choose(side)
}
function objective() {
  if (g?.frontier) return '拓营争霸 · 攻破敌军大营'
  if (g?.skirmish) return '自由遭遇战 · 击溃敌军或独占敌旗 8 秒'
  if (chapter === 26) return c.objective[side]
  return (c.objective?.[side] ? c.objective[side] + '　亦可' : '') + '击溃敌军或独占敌旗 8 秒'
}
el('blue').onclick = () => choose(0)
el('red').onclick = () => choose(1)
el('sound').onclick = () => {
  muted = !muted
  el('sound').textContent = muted ? '音效关' : '音效开'
  play('step')
}
el('return').onclick = () => {
  if (mode === 'play') {
    historyPanel(true)
    return
  }
  menu(chapter)
}
function film(end = false) {
  show('film')
  camera = end ? 'end' : 'fly'
  if (end) {
    // Let the camera linger on the survivors without replaying the last impact.
    g.arrows = []
    g.effects = []
    for (const u of g.units) {
      u.moving = false
      u.attackTime = -9
      if (!u.hp) u.death = g.time - 1
    }
  }
  const [quote, ref] = end ? c.after : c.before
  const title = end ? (g.winner === side ? '战役胜利' : '战役失利') : c.title
  const outcome =
    (g.winner ? c.army : c.blue || '以色列') +
    (g.result || (g.capture[g.winner] >= 8 ? '夺下战旗' : '击溃敌军')) +
    '　·　' +
    duration(g.time) +
    '　·　我方余 ' +
    ours().length +
    ' 队'
  el('filmhead').innerHTML =
    '<small>' +
    (end ? '战局推演　/　' + roman[chapter] : c.place + '　·　' + c.verse) +
    '</small><h2>' +
    title +
    '</h2>' +
    (end ? outcome : '')
  $('blockquote').textContent = '「' + quote + '」'
  el('ref').textContent = ref
  el('narrative').textContent = end ? '经文后记　' + c.end : c.story
  el('mission').textContent = end
    ? g.winner === 1
      ? '此结局为架空推演，下文按经文记述。'
      : ''
    : '指挥' + (side ? c.army : c.blue || '以色列') + '　·　' + objective()
  if (end && g.skirmish) {
    $('blockquote').textContent = ''
    el('ref').textContent = ''
    el('mission').textContent = (g.frontier ? '拓营争霸' : '自由遭遇战') + ' · ' + c.place
    el('narrative').textContent =
      '我军累计出阵 ' +
      g.units.filter((u) => u.s === side).length +
      ' 队　｜　击溃敌军 ' +
      g.units.filter((u) => !u.hp && u.s !== side).length +
      ' 队'
  }
  el('again').hidden = !end
  el('replay').hidden = !end || !tape.clips(g).length
  el('begin').textContent = end
    ? relative(1) === campaignOrder[0]
      ? '返回卷首'
      : '下一战　⟶'
    : '率军出战　⟶'
  el('begin').onclick = end ? () => menu(relative(1)) : () => start()
  play(end ? 'end' : 'start')
}
el('frontier').onclick = () => {
  play('start')
  start(null, null, true)
}
el('enter').onclick = () => film()
el('again').onclick = () => start(null, g.skirmish, g.frontier)
function nextClip() {
  const clip = clips[++clipIndex]
  if (!clip) {
    film(true)
    return
  }
  elapsed = clip.start
  burst = false
  el('moment').innerHTML = '<small>战况回放　·　' + c.title + '</small><h2>' + clip.event.title + '</h2>'
  el('excerpt').innerHTML = '「' + clip.event.quote + '」 <small>' + clip.event.ref + '</small>'
}
el('finish').onclick = () => film(true)
el('replay').onclick = () => {
  clips = tape.clips(g)
  clipIndex = -1
  show('memory')
  nextClip()
}
function replayFrame(dt) {
  const { end, start, event, rate } = clips[clipIndex]
  elapsed += dt * rate
  const sample = tape.sample(elapsed)
  if (!burst && elapsed >= event.time) {
    burst = true
    play(chapter === 0 && event.id ? 'thunder' : 'signal')
  }
  const progress = (elapsed - start) / (end - start)
  let shot = 'track'
  let focus = sample.units.find((u) => u.s && u.kind === 'cart')
  if (chapter === 0 && event.id === 2) shot = 'torrent'
  if (chapter === 1) focus = sample.units[event.id === 1 ? 1 : 2]
  if (chapter === 2) {
    if (event.id === 1) shot = 'duel'
    else focus = sample.units.find((u) => u.hero && u.hp) || sample.units[1]
  }
  if (chapter >= 3) focus = sample.units.find((u) => u.hp && u.moving) || sample.units.find((u) => u.hp)
  view.draw(sample, { time: animTime, shot, progress, focus })
  fx.draw(sample, animTime, [], false, 1)
  if (elapsed >= end) nextClip()
}
function resetCamera() {
  camera = null
  cx = 0
  cz = 0
  zoom = 1
  changed = true
}
function start(saved, skirmish, frontier) {
  resetCamera()
  g = saved || create(side, Math.random, chapter, { difficulty, skirmish, frontier })
  hover = null
  lastGroup = lastChoice = null
  panKeys.clear()
  document.body.classList.toggle('frontier', !!g.frontier)
  if (g.frontier) homeBase()
  groups = g.groups || {}
  g.groups = groups
  lastSave = g.time
  checkpoint(g)
  el('objective').classList.remove('alert')
  roster = null
  sweep = false
  boxing = false
  el('box').hidden = true
  logistics.reset(g)
  tape = recorder()
  tape.record(g)
  show('play')
  paused = !!saved
  speed = 1
  seen = 0
  until = 0
  autoDuel = true
  down = null
  selected = g.duel ? [ours()[0].id] : ours().map((u) => u.id)
  if (g.frontier)
    selected = ours()
      .filter((u) => u.kind === 'scout')
      .map((u) => u.id)
  el('speed').textContent = '1×'
  el('balance').innerHTML = '<div><span></span><b></b></div>'.repeat(2)
  update()
}
function renderArmy() {
  const key = ours()
    .map((u) => u.id)
    .join(',')
  if (roster === key) return
  roster = key
  el('units').innerHTML = ours()
    .map(
      (u, i) =>
        '<button style="--team:' +
        color[side] +
        '" title="' +
        u.tip +
        '" data-unit="' +
        u.id +
        '"><em>' +
        (i < 9 ? i + 1 : '') +
        '</em>' +
        icon(u.kind) +
        u.name +
        '<b></b></button>',
    )
    .join('')
  for (const b of el('units').children) b.onclick = (e) => select(+b.dataset.unit, e.shiftKey)
}
function historyPanel(exit = false) {
  const dlg = $('dialog')
  $('article').innerHTML =
    (exit
      ? '<h3>战局自动保存在本机，新开战役将覆盖</h3><p><button id="leave">保存并返回</button>　<button id="retry">重新开战</button></p>'
      : '') +
    '<small>' +
    c.verse +
    '　·　' +
    c.place +
    '</small><h2>' +
    c.title +
    '</h2><p>' +
    c.intro +
    c.story +
    '</p>' +
    '<h3>作战目标</h3><p>' +
    objective() +
    '。' +
    (g.skirmish ? '' : c.tip) +
    '</p>' +
    (g.frontier
      ? '<p>攻破敌军大营。两队辎重已出发，送达才结算。粮仓缩短运输路线，兵营解锁军队，马厩解锁战车。斥候能发现远处的敌军。</p>'
      : '') +
    '<p>点兵牌选队，按住 Shift 可加选。点地面行军，点敌军集火。坚守原地迎敌，出击自动寻敌，夺旗直奔敌营。振军让全军加速、增强攻击 7 秒并重整阵形，冷却 27 秒。坡度影响行军，高地增加远程射程。</p>' +
    '<p>左拖框选，右拖移动镜头。触屏拖动平移，点「框选」后拖动选兵。滚轮缩放，随军跟拍选中部队，点战场返回俯视。Shift 或 Ctrl 加数字绑定编队，数字召回，A 全选，空格暂停，暂停中仍可下令。</p>' +
    '<h3>调兵与后勤</h3><p>点「横阵」切换楔阵、纵列。「推进」再点地面，部队会沿途接战。按住 Shift 连点地面排队行军。高处增加伤害和射程，近战绕后提高 38% 伤害。普通部队在己方营旗附近休整，脱战 6 秒后恢复生命。</p>' +
    (g.frontier
      ? '<p>点营务管理工坊、集结点与队列。长按编队键保存，轻点召回，双击定位。小地图右键行军。</p>'
      : '<p>派一队在田庄或林场独占 4 秒，额外生产粮草或木材。敌军可夺回。按 B 或点「营务」征募新兵，在本营或己方部队附近点地建兵营和箭塔。建成兵营可招募高级兵种，加快征募速度。集结点指定新兵去向。全军上限 11 队。点敌方建筑可摧毁它。</p>') +
    '<h3>双方兵种</h3><p>' +
    [...new Set(g.units.map((u) => u.kind))]
      .map((k) => '<b>' + troop[k].name + '</b>　' + troop[k].tip)
      .join('<br>') +
    '</p>' +
    '<h3>经文与战局</h3>' +
    g.events
      .map(
        (e) =>
          '<p><b>' +
          duration(e.time) +
          '　' +
          e.title +
          '</b>　' +
          e.desc +
          '<br>' +
          e.quote +
          ' <small>' +
          e.ref +
          '</small></p>',
      )
      .join('') +
    '<p>节选自《和合本》。战局可偏离记载，胜负不代表神的评判。地图取自现代 SRTM 高程，每单位约 ' +
    c.unit +
    ' 米。古水道、营地、武备、天气时序与兵力比例为推演。</p>'
  if (exit) {
    const saved = checkpoint(g)
    if (!saved) {
      $('article h3').textContent = '本机存储不可用，离开会失去进度'
      el('leave').textContent = '放弃并返回'
    }
    el('leave').onclick = () => {
      dlg.close()
      menu(chapter)
    }
    el('retry').onclick = () => {
      dlg.close()
      start(null, g.skirmish, g.frontier)
    }
  }
  dlg.showModal()
  dlg.scrollTop = 0
}
el('info').onclick = () => historyPanel()
el('close').onclick = () => $('dialog').close()
function select(id, add = false) {
  const u = g.units[id]
  if (!u.hp || u.s !== side || (g.duel && !u.hero)) return
  selected = add ? (selected.includes(id) ? selected.filter((v) => v !== id) : [...selected, id]) : [id]
  if (!add && lastChoice?.id === id && now() - lastChoice.time < 0.42) {
    selected = ours()
      .filter((v) => v.kind === u.kind && (!g.duel || v.hero))
      .map((v) => v.id)
    center(u)
  }
  lastChoice = { id, time: now() }
  say(u.name + ' · ' + u.tip + (u.bonus > 1 ? '　高处射程 +' + u.bonus.toFixed(1) : ''))
  play('step')
}
function center(p) {
  if (!p) return
  mapMode()
  cx = p.x
  cz = p.z
  zoom = Math.max(zoom, 1.74)
}
function homeBase() {
  mapMode()
  zoom = innerWidth < innerHeight ? 1.58 : 1.86
  cx = (side ? 1 : -1) * (innerWidth < innerHeight ? 20 : 17)
  cz = 0
}
function assignWork(kind) {
  const teams = ours().filter(isCarrier)
  const pick = teams.filter((u) => selected.includes(u.id))
  const idle = teams.find((u) => u.resource == null)
  const chosen = pick.length
    ? pick
    : [idle || teams.find((u) => g.sites[u.resource].kind !== kind) || teams[0]].filter(Boolean)
  if (!chosen.length) {
    say('请先征调辎重')
    return
  }
  for (const u of chosen) assign(g, u, kind)
  selected = chosen.map((u) => u.id)
  center(chosen[0])
  say(kind === 'farm' ? '运粮' : '伐木')
}
el('harvestFood').onclick = () => assignWork('farm')
el('harvestWood').onclick = () => assignWork('timber')
el('scout').onclick = () => {
  const scout = ours().find((u) => u.kind === 'scout')
  if (!scout) {
    el('plans').querySelector('[data-key="scout"]').click()
    return
  }
  select(scout.id)
  center(scout)
}
function group(key, save) {
  if (save) {
    groups[key] = selected.slice()
    say('编队 ' + key + ' · 已编入 ' + selected.length + ' 队')
  } else if (groups[key]?.some((id) => g.units[id]?.hp)) {
    selected = groups[key].filter((id) => g.units[id]?.hp)
    if (lastGroup?.key === key && now() - lastGroup.time < 0.5) center(focus())
    say('编队 ' + key + ' · 剩余 ' + selected.length + ' 队')
  } else if (g.frontier && selected.length && +key <= 4) group(key, true)
  else el('units').children[+key - 1]?.click()
  lastGroup = { key, time: now() }
}
for (const key of ['1', '2', '3', '4']) {
  const b = document.createElement('button')
  b.title = '长按编队，轻点召回'
  b.textContent = key
  let since
  b.onpointerdown = () => (since = now())
  b.onclick = (e) => group(key, e.shiftKey || e.ctrlKey || now() - since > 0.46)
  el('groups').appendChild(b)
}
function issue(order, label) {
  if (!selected.length) {
    say('请先选择部队')
    return
  }
  command(g, selected, order)
  say(label, 1.7)
  play('step')
}
el('shape').onclick = () => {
  g.formation = { line: 'wedge', wedge: 'column', column: 'line' }[g.formation]
  say('下次行军采用' + shapes[g.formation])
}
el('sweep').onclick = () => {
  mapMode()
  logistics.cancel()
  sweep = !sweep
  say(sweep ? '点地面目标 · 沿途迎敌' : '取消推进')
}
el('boxmode').onclick = () => {
  boxing = !boxing
  mapMode()
  say(boxing ? '拖动选取部队' : '退出框选')
}
el('mini').onclick = () => {
  el('atlas').hidden = !el('atlas').hidden
  logistics.open(false)
  mapMode()
}
el('all').onclick = () => {
  selected = ours()
    .filter((u) => !isCarrier(u) && (!g.duel || u.hero))
    .map((u) => u.id)
  say('已选中 ' + selected.length + ' 支部队')
}
el('hold').onclick = () => issue({ type: 'hold' }, '坚守阵地')
el('advance').onclick = () => issue(null, '自主迎敌')
el('raid').onclick = () =>
  g.frontier
    ? issue({ type: 'siege', id: hq(g, 1 - side).id }, '攻破大营')
    : chapter === 26 && !g.skirmish
      ? issue({ type: 'move', x: -6, z: 0 }, '岸口')
      : issue({ type: 'move', ...flag(1 - side), raid: true }, '直取敌营 · 独占战旗 8 秒')
el('rally').onclick = () => {
  if (!g.skirmish && blowHorn(g)) {
    say('号令已下 · 破瓶举火')
    changed = true
    return
  }
  if (g.duel && dodge(g)) {
    say('侧步躲闪 · 向大卫突进')
    play('step')
    return
  }
  if (rally(g)) {
    say('重整阵形 · 强攻 7 秒')
    play('signal')
  }
}
el('speed').onclick = () => {
  speed = speed === 1 ? 2 : speed === 2 ? 0.5 : 1
  el('speed').textContent = speed + '×'
}
el('pause').onclick = () => {
  paused = !paused
  if (paused) checkpoint(g)
  changed = true
  update()
}
el('cam').onclick = () => {
  autoDuel = false
  camera = camera ? null : g.duel ? 'duel' : 'track'
  changed = true
}
function mapMode() {
  autoDuel = false
  camera = null
  changed = true
}
function magnify(f) {
  mapMode()
  zoom = clamp(zoom * f, 0.8, 3.5)
}
el('objective').onclick = () => {
  if (g.frontier) homeBase()
}
el('plus').onclick = () => magnify(1.27)
el('minus').onclick = () => magnify(1 / 1.27)
el('home').onclick = () => {
  mapMode()
  resetCamera()
}
function zoomAt(x, y, factor) {
  const p = !camera && view.point(x, y)
  const before = zoom
  magnify(factor)
  if (p) {
    cx = clamp(cx + (p.x - cx) * (1 - before / zoom), -36, 36)
    cz = clamp(cz + (p.z - cz) * (1 - before / zoom), -21, 21)
  }
}
let span = 0
canvas.onwheel = (e) => {
  if (mode !== 'play') return
  e.preventDefault()
  zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.18 : 1 / 1.18)
}
canvas.ontouchmove = (e) => {
  if (mode !== 'play' || e.touches.length !== 2) return
  const [a, b] = e.touches
  const size = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
  canvas.onpointercancel()
  if (span && size) zoomAt((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2, size / span)
  span = size
}
canvas.ontouchend = canvas.ontouchcancel = () => (span = 0)
canvas.oncontextmenu = (e) => e.preventDefault()
canvas.onpointerdown = (e) => {
  if (mode !== 'play' || !e.isPrimary) return
  canvas.setPointerCapture(e.pointerId)
  const selectBox = boxing || (e.button === 0 && e.pointerType === 'mouse' && !e.altKey)
  down = { x: e.clientX, y: e.clientY, cx, cz, moved: false, selectBox }
}
canvas.onpointermove = (e) => {
  hover = { x: e.clientX, y: e.clientY }
  if (logistics.placing) changed = true
  if (!down || camera || mode !== 'play' || !e.isPrimary) return
  const dx = e.clientX - down.x,
    dz = e.clientY - down.y
  if (Math.hypot(dx, dz) < 6 && !down.moved) return
  down.moved = true
  changed = true
  if (down.selectBox) {
    const rect = el('box')
    rect.hidden = false
    Object.assign(rect.style, {
      left: Math.min(e.clientX, down.x) + 'px',
      top: Math.min(e.clientY, down.y) + 'px',
      width: Math.abs(dx) + 'px',
      height: Math.abs(dz) + 'px',
    })
    return
  }
  const k = (2 * view.span()) / innerHeight / zoom,
    portrait = innerWidth < innerHeight
  cx = clamp(down.cx - (portrait ? -dz * 1.414 : dx) * k, -36, 36)
  cz = clamp(down.cz - (portrait ? dx : dz * 1.414) * k, -21, 21)
}
canvas.onpointercancel = () => {
  down = null
  el('box').hidden = true
}
function march(p, add, label) {
  const high = height(chapter, p.x, p.z) - height(chapter, focus().x, focus().z)
  const ground =
    wet(chapter, p.x, p.z) < width(chapter, g.flood) + 1.4
      ? '涉水减速'
      : high > 0.8
        ? '向高处进发'
        : high < -0.8
          ? '下坡行军'
          : '行军'
  issue(
    { type: 'move', ...p, append: add, fight: sweep },
    label ||
      (add ? '追加路线 · ' : sweep ? '沿途迎敌 · ' : '') +
        ground +
        '　' +
        Math.round(metres(chapter, p.x, p.z)) +
        ' 米',
  )
  sweep = false
}
canvas.onpointerup = (e) => {
  if (!down || mode !== 'play' || !e.isPrimary) return
  const start = down
  canvas.onpointercancel()
  const x = e.clientX,
    y = e.clientY
  if (camera) {
    mapMode()
    return
  }
  if (start.moved) {
    if (!start.selectBox) return
    boxing = false
    const ids = ours()
      .filter((u) => {
        const [a, b] = view.screen(u.x, u.z, 1)
        return (a - x) * (a - start.x) <= 0 && (b - y) * (b - start.y) <= 0 && (!g.duel || u.hero)
      })
      .map((u) => u.id)
    if (!e.shiftKey && ids.some((id) => !isCarrier(g.units[id])))
      for (let i = ids.length - 1; i >= 0; i--) if (isCarrier(g.units[ids[i]])) ids.splice(i, 1)
    if (ids.length) selected = e.shiftKey ? [...new Set(selected.concat(ids))] : ids
    say(ids.length ? '已选 ' + selected.length + ' 队' : '框内没有我军')
    return
  }
  const p = view.point(x, y)
  if (logistics.placing) {
    if (e.button === 2) {
      logistics.cancel()
      return
    }
    if (p) logistics.build(p)
    return
  }
  if (!focus()) {
    logistics.open(true)
    return
  }
  if (sweep && p) {
    march(p, e.shiftKey)
    return
  }
  const sign = fx.sitePins.find((l) => Math.abs(l.a - x) < l.w * 0.5 + 4 && Math.abs(l.b - y) < 11)
  const u =
    !sign &&
    fx.pins
      .map((p) => [
        Math.abs(p.a - x) < p.w / 2 + 4 && Math.abs(p.b - y) < 13 ? 0 : Math.hypot(p.x - x, p.y - y),
        g.units[p.id],
      ])
      .filter(([d]) => d < 20)
      .sort((a, b) => a[0] - b[0])[0]?.[1]
  if (g.duel && u && !u.hero) {
    say('勇士对阵期间，主力待命')
    return
  }
  if (u && e.button !== 2 && u.s === side) {
    select(u.id, e.shiftKey)
    return
  }
  if (u && u.s !== side) {
    issue({ type: 'attack', id: u.id }, '集火 · ' + u.name)
    return
  }
  if (g.duel) {
    if (p) march(p, e.shiftKey)
    return
  }
  const target = sign
    ? g.sites[sign.id]
    : visible.sites.find((site) => {
        const [a, b] = view.screen(site.x, site.z, 2)
        return (
          site.hp && (Math.hypot(a - x, b - y) < 19 || (p && Math.hypot(p.x - site.x, p.z - site.z) < 2.7))
        )
      })
  if (target) {
    if (isResource(target)) {
      if (selected.some((id) => isCarrier(g.units[id]))) {
        issue({ type: 'gather', id: target.id }, target.kind === 'farm' ? '运粮' : '伐木')
        return
      }
      march({ x: target.x, z: target.z }, e.shiftKey, '进驻' + structures[target.kind] + ' · 独占 4 秒')
    } else if (target.s === side) logistics.open(true)
    else issue({ type: 'siege', id: target.id }, '攻打' + structures[target.kind])
    return
  }
  if (p) march(p, e.shiftKey)
}
onkeydown = (e) => {
  if (mode !== 'play' || $('dialog').open) return
  if (e.code.startsWith('Arrow')) {
    panKeys.add(e.code)
    e.preventDefault()
    mapMode()
    return
  }
  if (e.repeat) return
  if (e.code === 'KeyH') homeBase()
  if (e.code === 'KeyF') center(focus())
  if (e.code === 'KeyS') el('hold').click()
  if (e.code === 'KeyQ') el('sweep').click()
  if (e.code === 'KeyD') el('raid').click()
  if (e.code === 'KeyR') el('rally').click()
  if (e.code === 'Space') {
    e.preventDefault()
    el('pause').click()
  }
  if (e.code === 'KeyA') el('all').click()
  if (e.code === 'KeyB') el('base').click()
  if (e.code === 'Escape') {
    logistics.cancel()
    boxing = sweep = false
    mapMode()
    resetCamera()
  }
  if (+e.key) {
    e.preventDefault()
    group(e.key, e.ctrlKey || e.metaKey || e.shiftKey)
  }
}
onkeyup = (e) => panKeys.delete(e.code)
onblur = () => panKeys.clear()
document.addEventListener('visibilitychange', () => {
  if (document.hidden && mode === 'play' && !paused) el('pause').click()
})
window.addEventListener('pagehide', () => {
  if (mode === 'play') checkpoint(g)
})
function update() {
  if (g.time > lastSave + 8) {
    lastSave = g.time
    checkpoint(g)
  }
  renderArmy()
  logistics.update(ours().length)
  el('boxmode').classList.toggle('on', boxing)
  el('mini').classList.toggle('on', !el('atlas').hidden)
  el('shape').textContent = shapes[g.formation]
  el('sweep').classList.toggle('on', sweep)
  el('objective').textContent = g.mission?.status || ''
  visible = scouting(g)
  if (g.frontier) {
    for (const b of el('groups').children) {
      const ids = groups[b.textContent]?.filter((id) => g.units[id]?.hp) || []
      b.classList.toggle(
        'on',
        ids.length > 0 && ids.length === selected.length && ids.every((id) => selected.includes(id)),
      )
      b.dataset.count = ids.length || '+'
    }
    const trained = g.sites.some((p) => p.s === side && p.kind === 'barracks' && p.hp && p.progress === 1)
    const soldiers = ours().filter((u) => !isCarrier(u)).length
    const danger = g.time - hq(g, side).hit < 4
    el('objective').classList.toggle('alert', danger)
    el('objective').textContent = danger
      ? '大营遇袭'
      : !trained
        ? '建造兵营'
        : soldiers < 4
          ? '集结四队'
          : '攻破大营'
  }
  mini(visible, selected, cx, cz, zoom, view.span())
  const e = g.events.at(-1)
  if (seen !== g.events.length) {
    seen = g.events.length
    if (e.id) play('signal')
    if (chapter === 1 && e.id === 1) play('clash')
    if (g.duel && e.id === 1 && autoDuel) camera = 'duel'
    if (chapter === 2 && e.id === 2) {
      selected = ours().map((u) => u.id)
    }
    if (e.id === 2 && chapter === 2) play('clash')
    if ((!chapter && e.id === 1) || (chapter === 5 && e.id === 2) || (chapter === 7 && e.id === 1))
      play('thunder')
    if (chapter === 6 && e.id === 2) play('fire')
  }
  if (camera === 'duel' && !g.duel && g.time - e.time > 0.95) camera = null
  selected = selected.filter((id) => g.units[id].hp)
  if (!selected.length && focus()) selected = [focus().id]
  const climate = weatherAt(g)
  if (el('clock').dataset.detail !== climate.detail) {
    el('clock').dataset.detail = climate.detail
    el('clock').title = climate.detail || ''
  }
  const weather = climate.name || (chapter === 0 && g.signal ? (g.flood ? '暴雨' : '雨歇') : c.weather)
  el('clock').textContent = duration(g.time) + '　' + weather
  el('pause').textContent = paused ? '继续' : '暂停'
  el('cam').textContent = camera ? '俯视' : '随军'
  const active = g.fervor[side] - g.time,
    wait = g.ability[side] - g.time
  const evade = g.duel && side === 1
  const horn = !g.skirmish && chapter === 1 && !side && !g.signal
  el('rally').disabled = horn
    ? g.time < 2
    : g.duel
      ? !evade || !g.arrows.some((a) => a.hero && !a.dodged)
      : wait > 0
  el('rally').classList.toggle('ready', (evade || horn) && !el('rally').disabled)
  document.body.classList.toggle('cinema', !!camera)
  el('raid').disabled = g.duel
  el('raid').textContent = g.frontier ? '破营' : chapter === 26 && !g.skirmish ? '岸口' : '夺旗'
  el('rally').textContent = horn
    ? '吹角' + Math.ceil(g.horn - g.time)
    : evade
      ? '闪避'
      : active > 0
        ? '强攻' + Math.ceil(active)
        : wait > 0
          ? Math.ceil(wait) + 's'
          : '振军'
  for (const b of el('units').children) {
    const u = g.units[+b.dataset.unit]
    b.disabled = !u.hp || (g.duel && !u.hero)
    b.classList.toggle('on', selected.includes(u.id))
    b.classList.toggle('equipped', u.quiver > g.time || u.shield > g.time)
    b.classList.toggle('hit', g.time - u.hit < 0.34)
    b.classList.toggle('retreat', u.retreat > 0 || u.stun > 0)
    b.lastElementChild.style.width = (100 * u.hp) / u.max + '%'
  }
  for (const s of [0, 1]) {
    const army = g.units.filter((u) => u.s === s)
    const fort = g.frontier && hq(g, s)
    const strength = fort
      ? fort.hp / fort.max
      : army.reduce((a, u) => a + u.hp, 0) / army.reduce((a, u) => a + u.max, 0)
    const team = el('balance').children[s]
    const caption =
      (s ? c.army : c.blue || '以色列') +
      (g.frontier ? ' · 大营' : s === side ? ' · 我方' : '') +
      ' ' +
      Math.ceil(strength * 100) +
      '%'
    if (team.firstChild.textContent !== caption) team.firstChild.textContent = caption
    team.lastChild.style.width = strength * 100 + '%'
  }
  const orders = selected.map((id) => g.units[id].order)
  for (const [id, match] of [
    ['hold', (o) => o?.type === 'hold'],
    ['advance', (o) => !o],
    ['raid', (o) => o?.raid || (g.frontier && o?.type === 'siege' && o.id === hq(g, 1 - side).id)],
  ]) {
    el(id).classList.toggle('issued', !g.duel && orders.length > 0 && orders.every(match))
  }
  const prompt = horn
    ? '近营后吹角破瓶，倒计时结束自动吹角'
    : g.duel
      ? '慢镜 · 大卫余 ' +
        g.units[0].stones +
        ' 石　' +
        (side ? '石子飞来时点「闪避」' : camera ? '点战场返回俯视' : '点地面走位，进入射程自动投石')
      : logistics.placing
        ? '点地选址 · 点营务取消'
        : sweep
          ? '点地推进 · 沿途接战'
          : g.frontier
            ? isCarrier(focus() || {})
              ? '点田庄或林场，自动往返采集。'
              : '点地行军 · 点敌集火'
            : g.time < 14
              ? '派兵占田庄林场 · 点营务建造征兵'
              : selected.length +
                ' 队 · ' +
                Math.round(metres(chapter, focus()?.x || 0, focus()?.z || 0)) +
                ' 米 · ' +
                (focus()?.bonus > 1 ? '高地射程 +' + focus().bonus.toFixed(1) : '点地行军 · 点敌集火')
  const capture = g.capture.findIndex((n) => n > 0)
  el('msg').textContent = paused
    ? now() < until
      ? '暂停 · ' + message
      : '已暂停 · 可下令'
    : now() < until
      ? message
      : capture >= 0
        ? (capture === side ? '我方' : '敌方') + '夺旗中　' + Math.floor(g.capture[capture]) + ' / 8 秒'
        : g.duel
          ? prompt
          : camera
            ? '随军视角 · 点战场返回俯视'
            : prompt
  const recent = !g.frontier && g.time - e.time < (e.id === 0 && chapter === 2 ? 3 : 4.9)
  const banner = recent
    ? '<strong>' +
      e.title +
      '</strong>' +
      e.desc +
      '<div>' +
      e.quote +
      '　<span>' +
      e.ref +
      '</span>' +
      '</div>'
    : ''
  el('notice').hidden = innerWidth < 1150 && !el('quarter').hidden
  if (el('notice').dataset.banner !== banner) {
    el('notice').dataset.banner = banner
    el('notice').innerHTML = banner
  }
}
function resize() {
  if (innerWidth < 900 || innerHeight < 600) el('atlas').hidden = true
  view.resize()
  fx.resize()
  changed = true
}
onresize = resize
let last = 0,
  animTime = 0
function frame() {
  requestAnimationFrame(frame)
  soundscape(g, {
    mode,
    paused: paused || $('dialog').open || document.hidden,
    muted,
    cx,
    cz,
    zoom,
    side,
  })
  const t = now()
  if ($('dialog').open) {
    last = t
    return
  }
  if (
    !changed &&
    ((mode === 'play' && paused && !panKeys.size) ||
      (view.software && mode !== 'play' && mode !== 'memory' && (camera !== 'fly' || age > 11)))
  ) {
    last = t
    return
  }
  const diff = t - last
  if (mode === 'play' && panKeys.size && !camera) {
    const dx = +panKeys.has('ArrowRight') - panKeys.has('ArrowLeft'),
      dy = +panKeys.has('ArrowDown') - panKeys.has('ArrowUp')
    const rate = (Math.min(0.13, diff) * 32) / zoom
    cx = clamp(cx + rate * (innerWidth < innerHeight ? -dy : dx), -36, 36)
    cz = clamp(cz + rate * (innerWidth < innerHeight ? dx : dy), -21, 21)
    changed = true
  }
  if (!changed && diff < (view.software ? 0.19 : mode === 'menu' ? 0.031 : 0.015)) return
  last = t
  if (!paused || mode !== 'play') {
    age += Math.min(diff, 0.5)
    animTime += Math.min(diff, 0.5)
  }
  if (mode === 'memory') {
    changed = false
    replayFrame(Math.min(diff, 0.4))
    return
  }
  if (mode === 'play') {
    if (!paused) {
      let pending =
        Math.min(diff, 0.42) * speed * (g.duel ? (g.signal ? 0.22 : 0.54) : camera === 'duel' ? 0.46 : 1)
      while (pending > 0) {
        const step = Math.min(0.035, pending)
        tick(g, step)
        tape.record(g)
        pending -= step
      }
    }
    if (g.winner !== null) {
      finishBattle(g)
      film(true)
    } else update()
  }
  const progress = camera === 'fly' ? Math.min(1, age / 11) : Math.sin(0.24 * age)
  const display = mode === 'play' ? visible : g
  view.draw(display, { cx, cz, zoom, time: animTime, shot: camera, progress, focus: focus() })
  const bounds =
    mode === 'play' && !camera
      ? {
          top: Math.max(
            el('notice').getBoundingClientRect().bottom,
            el('resource').getBoundingClientRect().bottom,
            el('balance').getBoundingClientRect().bottom,
            $('header').getBoundingClientRect().bottom,
          ),
          bottom: el('msg').getBoundingClientRect().top,
        }
      : null
  const preview =
    !camera && mode === 'play' && hover && logistics.project
      ? { kind: logistics.project, p: view.point(hover.x, hover.y) }
      : null
  fx.draw(display, animTime, selected, !camera, zoom, bounds, preview)
  changed = false
}
menu(0)
resize()
frame()
