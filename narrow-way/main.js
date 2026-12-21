import { warning as threat, tactics, family, colors } from './adversary.js'
import {
  tales,
  opened,
  done,
  unfinished,
  availableStop,
  memory,
  echo,
  countTales,
  recollection,
  charge,
  challenge,
  confession,
  confessionHint,
  response,
} from './tales.js'
import { dyes, answer, locate } from './world.js'
import { craft, missing, station, recipes, ingredients, defaults } from './craft.js'
import { ground } from './land.js'
import { survey, vistas } from './survey.js'
import { atlas, supplies } from './atlas.js'
import { waypoint, region, offset, local, used, lit, nearest, interact, sites, tracked } from './world.js'
import { trial, refuge } from './trials.js'
import { createView } from './scene.js'
import { road, foeTypes, weapons, relics } from './story.js'
import {
  available,
  improve,
  wrap,
  heading,
  face,
  clamp,
  current,
  shrine,
  distance,
  resolve,
  act,
  beginAction,
  skills,
  skillHints,
  focus,
  tick,
  weather,
  start,
  encounters,
  rehearse,
  decode,
  maxHp,
  takeSeal,
} from './journey.js'
import { route } from './routing.js'
import { icon } from './icons.js'
import { enable, mute, score, sound, say, hush, speaking } from './sound.js'
const $ = (id) => document.getElementById(id)
const label = (id, t) => {
  if ($(id).dataset.text !== String(t)) {
    $(id).textContent = t
    $(id).dataset.text = t
  }
}
const html = (id, t) => {
  if ($(id).dataset.html !== t) {
    $(id).innerHTML = t
    $(id).dataset.html = t
  }
}
const btn = (id, txt, cls = 'outline', ic = '') =>
  '<button class="' + cls + '" data-a="' + id + '">' + (ic ? icon(ic) : '') + txt + '</button>'
const round = (id, ic, t, k = '', count = '') =>
  '<button data-a="' +
  id +
  '" title="' +
  t +
  '" aria-label="' +
  t +
  '">' +
  icon(ic) +
  (count !== '' ? '<strong>' + count + '</strong>' : '') +
  (k ? '<kbd>' + k + '</kbd>' : '') +
  '<span hidden>' +
  t +
  '</span></button>'
const roman = 'I II III IV V VI VII VIII IX X XI XII'.split(' ')
const title = (s) => roman[s.c] + ' · ' + road[s.c].name
let s,
  view,
  modal = '',
  noticeTime = 0,
  hitTime = 0,
  victory = 0,
  impact = 0,
  damageTime = 0,
  muted = false,
  auto = false,
  cache = '',
  checkpoint,
  oldWeather = ''
const prefix = 'dreamgame.narrow-way.v1.'
const locks = [
  [1, 2],
  [2, 0, 1],
  [3, 1, 0, 2],
]
let waypoints = [],
  combo = []
const keys = new Set(),
  joy = { f: 0, r: 0 }
const load = (n) => {
  try {
    return decode(localStorage.getItem(prefix + n))
  } catch {
    return null
  }
}
function save(n) {
  if (s.dead || s.practice) return
  if (n === 0) checkpoint = structuredClone(s)
  try {
    localStorage.setItem(prefix + n, JSON.stringify(s))
    if (n) toast('存档已保存')
    return true
  } catch {
    toast('无法写入本地存档')
    return false
  }
}
function toast(text) {
  noticeTime = 2.4
  label('notice', text)
}
function nav() {
  const music = round('music', muted ? 'mute' : 'sound', muted ? '开启声音' : '静音')
  html(
    'nav',
    (s
      ? round('view', 'eye', '切换视角') +
        round('bag', 'bag', '行囊') +
        round('mode', 'turn', s.turn ? '回合制' : '实时制')
      : '') +
      music +
      round('pause', 'menu', '菜单'),
  )
}
let replay
function perform(line, follow) {
  replay = () => say(line, follow)
  const footer = $('panel').querySelector('footer')
  if (footer) footer.insertAdjacentHTML('afterbegin', btn('replay', '重听', 'replay', 'sound'))
  replay()
}
function home() {
  hush()
  s = null
  auto = false
  modal = ''
  $('screen').hidden = $('hud').hidden = true
  $('home').hidden = false
  $('chapter').className = ''
  $('blood').style.opacity = 0
  const old = load(0)
  html(
    'playMenu',
    btn(
      old && !old.finished ? 'continue' : 'new',
      old && !old.finished ? '继续旅程' : '开始旅程',
      'primary',
      'sword',
    ),
  )
  nav()
}
function clearControls() {
  if (document.pointerLockElement) document.exitPointerLock()
  keys.clear()
  joy.f = joy.r = 0
  $('stick').firstChild.style.transform = ''
  auto = false
  drag = null
}
function close() {
  hush()
  modal = ''
  $('hud').hidden = !s
  $('screen').hidden = true
  clearControls()
  cache = ''
}
function show(id, name, body, noClose = false) {
  hush()
  $('chapter').className = ''
  clearControls()
  modal = id
  $('screen').className = id
  $('screen').hidden = false
  $('panel').innerHTML =
    (noClose ? '' : btn('close', '', 'close', 'close')) + '<h2>' + name + '</h2>' + body
  $('panel').scrollTop = 0
}
function select(slot) {
  const state = load(slot)
  if (!state) {
    toast('没有存档')
    return
  }
  if (s && !s.finished)
    show(
      'confirm',
      '读取存档',
      '<p>当前未保存的进度将丢失。</p>' + btn('load' + slot, '读取存档', 'primary wide'),
    )
  else enter(state)
}
function enter(state) {
  orbit = null
  try {
    view ??= createView($('land'))
    view.stage(state)
  } catch (e) {
    console.error(e)
    show('error', '无法开启三维场景', '<p>请使用支持 WebGL 2 的浏览器，并启用硬件加速。</p>')
    return
  }
  s = state
  close()
  $('home').hidden = true
  $('hud').hidden = false
  victory = impact = hitTime = damageTime = noticeTime = 0
  nav()
  save(0)
  if (!s.practice) introTitle()
  else {
    checkpoint = structuredClone(s)
    sound(s.c === 4 ? 'roar' : 'fight')
  }
  if (!s.elapsed && s.c === 0) {
    say('我背着重担，手里拿着一本书。我当怎样行才可以得救？')
    sound('toll')
    noticeTime = 6.7
    label('notice', '我背着重担，手里拿着一本书。我当怎样行才可以得救？')
  }
  if (s.finished) ending()
}
function introTitle() {
  label('chapter', title(s))
  $('chapter').className = ''
  void $('chapter').offsetWidth
  $('chapter').className = 'show'
}
function ending() {
  save(0)
  show(
    'finish',
    '天城之门',
    '<p>门内的街道铺着黄金，众人手持琴和冠冕。我看见那道光，恨不得自己也在那里。</p><p>基督徒与盼望已抵天城。梦醒时，窄路仍在眼前。</p><div class="tags"><span>章节 12 / 12</span><span>战胜仇敌 ' +
      s.wins +
      '</span><span>星印 ' +
      s.seals.length +
      ' / 12</span><span>' +
      Math.floor(s.elapsed / 60) +
      ' min</span></div>' +
      '<p>路旁见闻　' +
      countTales(s) +
      ' / ' +
      tales.length +
      '</p><p>' +
      recollection(s) +
      '</p>' +
      btn('home', '返回标题', 'primary wide'),
    true,
  )
}
function practiceMenu() {
  show(
    'rehearsal',
    '战斗演练',
    '<p>不写入旅程存档。每场开始时勇气已满，可直接施展武器技能。</p>' +
      encounters
        .map(
          ({ c, name }, index) =>
            '<div class="row"><div><b>' +
            name +
            '</b><small>' +
            tactics[index] +
            '</small></div>' +
            btn('spar' + index, '实时制') +
            btn('plan' + index, '回合制') +
            '</div>',
        )
        .join('') +
      (s ? btn('home', '返回标题', 'outline wide') : ''),
    !!s,
  )
}
function practiceResult() {
  show(
    'result',
    s.dead ? '跌倒之后' : '演练获胜',
    '<p>' +
      current(s).name +
      ' · ' +
      (s.turn ? '回合制' : '实时制') +
      '</p>' +
      btn('retry', '再战一次', 'primary wide') +
      '<div class="grid">' +
      btn('practice', '战斗演练') +
      btn('home', '返回标题') +
      '</div>',
    true,
  )
}
function menu() {
  if (s?.practice)
    return show(
      'menu',
      '战斗演练',
      '<div class="grid">' +
        btn('close', '继续旅程', 'primary') +
        btn('bag', '行囊') +
        btn('retry', '再战一次') +
        btn('home', '返回标题') +
        '</div>',
    )
  show(
    'menu',
    s ? '旅途暂停' : '天路历程',
    (s ? '<small>' + title(local(s)) + ' · ' + current(s).name + '</small>' : '') +
      '<div class="grid">' +
      (s
        ? btn('close', '继续旅程', 'primary', 'arrow') +
          btn('bag', '行囊', 'outline', 'bag') +
          btn('journal', '旅途手记', 'outline', 'book')
        : '') +
      btn('new', '新的旅程', 'outline', 'compass') +
      btn('slots', '本地存档', 'outline', 'save') +
      btn('help', '操作指南', 'outline', 'book') +
      (s ? btn('mode', s.turn ? '回合制' : '实时制', 'outline', 'turn') + btn('home', '返回标题') : '') +
      '</div>',
  )
}
function slots() {
  let list = ''
  for (let i = 0; i < 4; i++) {
    const file = load(i)
    list +=
      '<div class="slot">' +
      icon('save') +
      '<div><b>' +
      (i ? '手动存档 ' + i : '自动存档') +
      '</b><small>' +
      (file ? title(local(file)) + ' · ' + (file.finished ? '抵达天城' : current(file).name) : '空位') +
      '</small></div>' +
      (s && i ? btn('write' + i, '保存') : '') +
      (file ? btn('select' + i, '读取') : '') +
      '</div>'
  }
  show('slots', '本地存档', list + '<small>进度仅保存在本机浏览器。完成目标后自动记录。</small>')
}
function virtues() {
  show(
    'virtues',
    '旅途成长',
    '<small>可用点数 ' +
      available(s) +
      '</small>' +
      ['坚忍', '警醒', '勇毅']
        .map(
          (name, i) =>
            '<div class="row">' +
            icon(['cross', 'shield', 'sword'][i]) +
            '<div><b>' +
            name +
            '　' +
            s.gifts[i] +
            '</b><small>' +
            ['生命上限 +8', '延长格挡，恢复体力', '攻击 +2'][i] +
            '</small></div>' +
            (available(s) > 0 ? btn('boost' + i, '提升') : '') +
            '</div>',
        )
        .join('') +
      btn('bag', '行囊', 'outline wide', 'back'),
  )
}
let orbit = null,
  draft,
  stride = 0
let exhibit = 'Hero',
  angle = 0
function displayGear(id) {
  exhibit = id
  angle = 0
  label(
    'modelLabel',
    id === 'Hero'
      ? '基督徒'
      : (id[0] === 'W' ? weapons : id[0] === 'S' ? ['面包', '生命树叶'] : relics)[+id[1]],
  )
  for (const el of document.querySelectorAll('.inventory [data-a^="inspect"]'))
    el.classList.toggle('sel', el.dataset.a === 'inspect' + id)
}
function bag() {
  const items = [0, ...(s.bag.includes(4) ? [1] : []), ...(s.c >= 5 ? [2] : [])]
  show(
    'bag',
    '行囊',
    '<div id="model"><div id="subject"></div><b id="modelLabel"></b><small>拖动旋转</small></div><div class="inventory"><div class="relics">' +
      btn('inspectHero', '基督徒') +
      btn('faceEdit', '塑造面容') +
      btn('forge', '行旅工坊') +
      s.bag.map((n) => btn('inspectR' + n, relics[n])).join('') +
      '</div><h3>武器</h3>' +
      items
        .map(
          (n) =>
            '<div class="row">' +
            '<button class="look" data-a="inspectW' +
            n +
            '">' +
            icon(['staff', 'sword', 'book'][n]) +
            '<span><b>' +
            (n === 0 && s.kit.staff ? '铁箍行路杖' + (s.kit.socket === 1 ? ' ◆' : '') : weapons[n]) +
            '</b><small>' +
            skills[n] +
            ' · ' +
            skillHints[n] +
            '</small></span></button>' +
            btn(
              'weapon' + n,
              s.weapon === n ? '已装备' : '装备',
              s.weapon === n ? 'outline sel' : 'outline',
            ) +
            '</div>',
        )
        .join('') +
      (s.kit.armor
        ? '<div class="row">' +
          icon('shield') +
          '<div><b>护臂' +
          (s.kit.socket === 2 ? ' ◆' : '') +
          '</b><small>受击伤害 −3' +
          (s.kit.socket === 2 ? ' · 额外减伤 2' : '') +
          '</small></div></div>'
        : '') +
      '<h3>补给</h3>' +
      ['bread', 'leaves']
        .map(
          (k, i) =>
            '<div class="row">' +
            '<button class="look" data-a="inspectS' +
            i +
            '">' +
            icon(i ? 'leaf' : 'bread') +
            '<span>' +
            ['面包', '生命树叶'][i] +
            ' × ' +
            s[k] +
            '<small>生命 +' +
            [38, 75][i] +
            '</small></span></button>' +
            (s[k] && s.hp < maxHp(s) ? btn(k, '使用') : '') +
            '</div>',
        )
        .join('') +
      '<div class="row">' +
      icon('bread') +
      '<div>麦粥 × ' +
      s.kit.soup +
      '<small>生命 +45 · 体力全满</small></div>' +
      (s.kit.soup && (s.hp < maxHp(s) || s.sp < 100) ? btn('soup', '使用') : '') +
      '</div>' +
      '<small>星印 ' +
      s.seals.length +
      ' / 12 · 每两枚提升生命与攻击。</small>' +
      btn('virtues', '旅途成长 · ' + available(s), 'outline wide', 'heavy') +
      '</div>',
  )
  displayGear('Hero')
  dragModel()
}
function dragModel() {
  const model = $('model')
  let start = 0
  model.onpointerdown = (e) => {
    model.setPointerCapture(e.pointerId)
    start = e.clientX
  }
  model.onpointermove = (e) => {
    if (!model.hasPointerCapture(e.pointerId)) return
    angle += (e.clientX - start) * 0.016
    start = e.clientX
  }
}
let swatch = 0
function dyer() {
  swatch = s.pack.dye || 0
  show(
    'bag',
    '染制披风',
    '<div id="model"><div id="subject"></div><b id="modelLabel">基督徒</b><small>拖动旋转</small></div><div class="inventory workshop"><p>挑一块布，看看披风穿在身上的样子。</p><div class="cloth-picks">' +
      dyes
        .map(([name, tint], i) =>
          btn(
            'pigment' + i,
            '<i style="--silk:#' + (tint || 0x927963).toString(16) + '"></i><span>' + name + '</span>',
            'outline' + (swatch === i ? ' sel' : ''),
          ),
        )
        .join('') +
      '</div><div class="grid">' +
      btn('close', '取消') +
      btn('dyeSave', '染制披风', 'primary') +
      '</div></div>',
  )
  exhibit = 'Dye'
  angle = -0.18
  dragModel()
}
function faceEdit(look = s.look) {
  draft = [...look]
  show(
    'bag',
    '塑造面容',
    '<div id="model"><div id="subject"></div><b id="modelLabel">基督徒</b><small>拖动旋转</small></div><div class="inventory sculpt">' +
      '<div class="relics">' +
      Array.from({ length: 6 }, (_, i) =>
        btn('skin' + i, '0' + (i + 1), i === draft[0] ? 'outline sel' : 'outline'),
      ).join('') +
      '</div>' +
      ['下颌宽度', '鼻翼宽度', '眼睛大小', '眉骨角度', '肤色深浅']
        .map(
          (name, i) =>
            '<label><span>' +
            name +
            '</span><output>' +
            draft[i + 1] +
            '</output><input type="range" min="-100" max="100" value="' +
            draft[i + 1] +
            '"></label>',
        )
        .join('') +
      '<div class="grid">' +
      btn('faceReset', '恢复默认') +
      btn('faceSave', '确认面容', 'primary') +
      '</div></div>',
  )
  exhibit = 'Face'
  angle = 0.2
  dragModel()
  document.querySelectorAll('.sculpt input').forEach(
    (slider, i) =>
      (slider.oninput = () => {
        draft[i + 1] = +slider.value
        slider.previousElementSibling.value = slider.value
      }),
  )
}
function workshop(done = '') {
  const p = station(s),
    k = s.kit
  const nearby = sites
    .filter(
      (v) =>
        v.c === region(s) &&
        (['oven', 'camp'].includes(v.kind) || (['wood', 'grain', 'ore'].includes(v.kind) && !used(s, v))),
    )
    .sort((a, b) => Math.hypot(s.x - a.x, local(s).d - a.d) - Math.hypot(s.x - b.x, local(s).d - b.d))
  const routeLinks =
    !p && !s.battle
      ? '<div class="relics">' +
        [...new Set(nearby.map((v) => v.kind))]
          .map((kind) => {
            const target = nearby.find((v) => v.kind === kind)
            return btn('pin' + target.id, target.name, 'outline', 'compass')
          })
          .join('') +
        '</div>'
      : ''
  const available = Object.entries(ingredients)
    .map(([key, label]) => '<span>' + label + ' × ' + (s.pack[key] ?? k[key]) + '</span>')
    .join('')
  show(
    'forge',
    '行旅工坊',
    '<div class="tags">' +
      available +
      '</div><small>露矿出产铁料和原石。宝石可在两件装备之间转移。</small>' +
      '<p>' +
      (done || p?.name || '请靠近面包炉或点燃的营火') +
      '</p>' +
      routeLinks +
      recipes
        .map(([name, desc, cost], i) => {
          const why = missing(s, i)
          const list = Object.entries(cost)
            .map(([key, n]) => ingredients[key] + ' × ' + n)
            .join(' · ')
          const title = name + ((i === 1 || i === 2) && i === k.socket ? ' ◆' : '')
          return (
            '<div class="row">' +
            icon(['bread', 'staff', 'shield', 'heavy', 'staff', 'shield', 'bag'][i]) +
            '<div><b>' +
            title +
            '</b><small>' +
            desc +
            '</small><small>' +
            list +
            '</small></div>' +
            (!p
              ? ''
              : why
                ? '<small>' + why + '</small>'
                : btn(
                    'craft' + i,
                    ['烹煮', '制作', '制作', '切磨', '镶嵌', '镶嵌', '取回'][i],
                    'outline',
                  )) +
            '</div>'
          )
        })
        .join('') +
      btn('bag', '行囊', 'outline wide', 'bag'),
  )
}
function openAtlas(c = region(s)) {
  if (!s.battle) show('atlas', '旅途地图', atlas(s, c))
}
function fireMenu(p) {
  show(
    'camp',
    '营火',
    supplies(s) +
      btn('forge', '行旅工坊', 'outline wide', 'heavy') +
      btn('rest', '休息至黎明', 'primary wide') +
      btn('brew', '药草换生命树叶', 'outline wide', 'leaf') +
      lit(s)
        .filter((v) => v !== p)
        .map((v) => btn('warp' + v.id, '前往 · ' + road[v.c].name, 'outline wide', 'arrow'))
        .join(''),
  )
}
function gather(p, action) {
  if (!p) return
  if (p.kind === 'tale') {
    face(s, locate(s, p))
    return encounter(p)
  }
  if (p.kind === 'dye' && action === undefined) return dyer()
  if (p.kind === 'oven' && !action)
    return show(
      'oven',
      '面包炉',
      supplies(s) +
        btn('bake', '烘烤面包', 'primary wide', 'bread') +
        btn('forge', '行旅工坊', 'outline wide', 'heavy'),
    )
  if (p.kind === 'camp' && used(s, p) && !action) return fireMenu(p)
  const msg = interact(s, p, action)
  if (!msg) return
  close()
  if (p.kind === 'spring' && p.c === 0) view.trigger('drawWater')
  if (p.kind === 'dye') view.stage(s)
  toast(msg)
  sound(
    msg.startsWith('需要') || msg.startsWith('先')
      ? 'ui'
      : {
          bell: 'toll',
          bridge: 'timber',
          chest: 'unlock',
          ore: 'armor',
          wood: 'timber',
          mill: 'mill',
          spring: 'water',
          herb: 'step',
          grain: 'step',
        }[p.kind] || 'heal',
  )
  save(0)
}
function destination() {
  return auto === 'find' ? shrine(s.c) : tracked(s) || refuge(s) || current(s)
}
let navRegion = -1,
  stationary = 0
function navigate() {
  const p = destination(),
    c = region(s)
  stationary = 0
  navRegion = c
  const target = region(s, p.d) === c ? p : { x: 0, d: offset(s, c) + (p.d > s.d ? 130 : -18) }
  const q = current(s)
  waypoints = route(s, target, (x, d) => {
    if (
      (q.kind === 'lock' || q.kind === 'arch') &&
      s.d < q.d - 0.85 &&
      Math.abs(x - q.x) < 3 &&
      Math.abs(d - q.d) < 0.88
    )
      return false
    return view.canWalk(x, d)
  })
  face(s, waypoints[0])
}

let episode = null
const warning = ['看穿谄媚 · 网中残影开局露出破绽', '守望相助 · 自动格挡残影第一击']
function nextStop(p) {
  return sites.find((v) => v.key === p?.key && v.kind === 'tale')
}
function chronicle() {
  const order = [...tales].sort((a, b) => Number(b.c === region(s)) - Number(a.c === region(s)))
  const cards = order
    .map((t) => {
      const active = opened(s, t),
        finish = done(s, t),
        at = unfinished(s, t)
      const known = t.stops.filter(([key]) => Object.hasOwn(s.memories, key))
      return (
        '<article class="' +
        (finish ? 'earned' : active ? 'active' : 'locked') +
        '">' +
        '<small>' +
        roman[t.c] +
        '　' +
        road[t.c].name +
        '　·　' +
        known.length +
        ' / ' +
        t.stops.length +
        '</small>' +
        '<h3>' +
        (finish ? '✓ ' : '✧ ') +
        t.title +
        '</h3>' +
        (finish ? '<p>' + memory(s, t) + '</p>' : at.length ? '' : '<small>推进主线后解锁</small>') +
        at.map((p) => btn('trace' + nextStop(p).id, p.name, 'outline', 'compass')).join('') +
        (known.length
          ? '<details><summary>回看记录</summary>' +
            known
              .map(
                ([key, , , name, , text, answers]) =>
                  '<p><b>' +
                  name +
                  '</b>　' +
                  text +
                  '</p><small>↳ ' +
                  answers[s.memories[key]] +
                  '</small>',
              )
              .join('') +
            '</details>'
          : '') +
        '</article>'
      )
    })
    .join('')
  show(
    'chronicle',
    '路旁见闻',
    '<div class="tags"><span>' +
      countTales(s) +
      ' / ' +
      tales.length +
      '</span><span>每篇完成 · 生命 +20 · 体力全满</span></div><div class="stories">' +
      cards +
      '</div>' +
      btn('resume', '追踪主线', 'outline wide'),
  )
}
function followStop(p) {
  if (!p || p.kind !== 'tale' || !availableStop(s, p) || s.battle) return
  doAction('pin' + p.id)
  doAction('guide')
}
function encounter(p, mode = 'meet') {
  const replay = mode === 'meet' && used(s, p)
  const t = p.tale
  const left = unfinished(s, t)
  const isDone = done(s, t)
  const back = s.c > p.c || s.i > Math.max(t.after, t.echo)
  const reply = mode === 'after'
  const examine = mode === 'riddle' || mode === 'again'
  episode = { site: p, mode }
  let line = p.text,
    review = ''
  let actions = ''
  if (examine) {
    line = mode === 'again' ? '再听一遍，谁最想讨法官的欢心？' : '谁把对法官本人的议论也列为罪证？'
    review =
      '<details><summary>回看记录</summary>' +
      t.stops.map(([, , , name, , text]) => '<p><b>' + name + '</b>　' + text + '</p>').join('') +
      '</details>'
    actions = t.stops.map(([key, , , name]) => btn('testimony' + key, name, 'outline')).join('')
  } else if (!replay && !reply) {
    actions = p.answers
      .map((a, i) =>
        btn('reply' + i, p.key === 'sincere' ? a + ' · ' + warning[i] : a, i ? 'outline' : 'primary'),
      )
      .join('')
  } else {
    if (reply) line = isDone ? memory(s, t) : response(p, s)
    if (!left.length && !isDone) line += '　推进主线后解锁'
    actions =
      left.map((v) => btn('trace' + nextStop(v).id, v.name, 'primary', 'compass')).join('') +
      btn('returnRoad', '继续前行', left.length ? 'outline' : 'primary')
  }
  const ribbon = examine
    ? '辨认证词'
    : reply
      ? isDone
        ? '见闻已收入手记'
        : '线索已记录'
      : back || replay
        ? '往事'
        : '路旁见闻'
  show(
    'episode',
    examine ? t.title : reply ? '基督徒' : p.name,
    '<small class="ribbon">✧　' +
      ribbon +
      '　·　' +
      t.title +
      '　' +
      t.stops.filter(([k]) => Object.hasOwn(s.memories, k)).length +
      ' / ' +
      t.stops.length +
      '</small><div class="testimony"><p>' +
      line +
      '</p>' +
      review +
      '</div><footer>' +
      actions +
      '</footer>',
  )
  if (!examine) perform(line.split('　')[0])
  $('screen').className = 'talk episode'
}
function recordStop(p, n, witness) {
  if (p.tale.parallel && unfinished(s, p.tale).length === 1 && !witness) return encounter(p, 'riddle')
  if (!answer(s, p, n, witness)) {
    sound('knock')
    return encounter(p, 'again')
  }
  const next = unfinished(s, p.tale)[0]
  if (next) {
    s.pack.pin = nextStop(next).id
    s.pack.point = null
  }
  sound(
    { broom: 'sweep', pitcher: 'pour', tether: 'armor', whisper: 'bars', bones: 'knock', lot: 'toll' }[
      p.key
    ] || (next ? 'unlock' : 'seal'),
  )
  save(0)
  encounter(p, 'after')
}

function journal() {
  const list = road
    .map(
      (q, i) =>
        '<div class="row"><div><b>' +
        roman[i] +
        ' · ' +
        q.name +
        '</b><small>' +
        q.steps
          .map((a, j) =>
            i < s.c || (i === s.c && j < s.i)
              ? '✓ ' + a.name
              : i === s.c && j === s.i
                ? '◆ ' + a.name
                : a.name,
          )
          .join(' · ') +
        '</small></div>' +
        (s.seals.includes(i) ? icon('heavy') : '') +
        '</div>',
    )
    .join('')
  show(
    'journal',
    '旅途手记',
    (!s.battle && !s.practice
      ? btn('chronicle', '路旁见闻　' + countTales(s) + ' / ' + tales.length, 'primary wide', 'book')
      : '') +
      (!s.battle ? btn('atlas', '旅途地图', 'outline wide', 'compass') : '') +
      supplies(s) +
      '<p>' +
      current(s).name +
      ' · ' +
      (s.battle ? '战斗中' : '沿金色路标前行') +
      '</p>' +
      (!s.battle && !s.seals.includes(s.c) ? btn('find', '寻找本章星印', 'primary wide', 'heavy') : '') +
      list,
  )
}
function help() {
  show(
    'help',
    '操作指南',
    '<p>你是基督徒。从毁灭城走到天城，循金色路标接近目标，按 E 互动。沿途紫金星印会强化你。</p><p>WASD 移动，拖动视野或用方向键转身。Shift 奔跑，F 自动引路，V 切换视角。触屏使用左摇杆，右侧划动视野。</p><p>鼠标轻点或 J 普攻，K 重击，Q 举盾，空格闪避，H 治疗。挡下攻击后趁隙反击，震地必须闪避。</p><p>T 切换战斗模式。回合制下敌人等你出招，格挡可恢复体力。I 行囊，M 手记，Esc 菜单。</p>' +
      '<p>按 N 或点路旁见闻，选择人物或线索即可引路。错过的见闻可以折返补记。</p>' +
      '<p>按 L 切换鼠标视角，Esc 释放。持剑时两次普攻接重击可破防。</p>' +
      '<p>战斗中按 C 施展武器技能。命中或防御积蓄勇气。</p>' +
      btn('close', '明白了', 'primary wide'),
  )
}
function toggleMode() {
  if (s.battle?.windup) return
  s.turn = !s.turn
  if (s.battle) {
    delete s.battle.aim
    s.battle.warned = false
    face(s, s.battle)
    s.battle.timer = Math.max(s.battle.timer, 1.4)
    s.dash = s.guard = 0
  }
  toast(s.turn ? '回合制' : '实时制')
  nav()
  cache = ''
  if (modal === 'menu') menu()
}
function unlock(next = false) {
  if (!next) combo = []
  const symbols = ['heavy', 'cross', 'leaf', 'book']
  const pattern = locks[s.i - 2]
  if (combo.length === pattern.length) {
    close()
    resolve(s, emit)
    return
  }
  show(
    'lock',
    current(s).name,
    '<p>依次点亮锁上的印记</p>' +
      (s.memories.bones !== undefined ? '<small>盼望与你守夜，误触会保留已点亮的印记。</small>' : '') +
      '<div class="sequence">' +
      pattern
        .map((k, i) => '<b class="' + (i < combo.length ? 'gold' : '') + '">' + icon(symbols[k]) + '</b>')
        .join('') +
      '</div><div class="keypad">' +
      symbols.map((name, k) => btn('glyph' + k, '', 'outline', name)).join('') +
      '</div>',
  )
}
function earlier() {
  if (auto || s.battle) return
  return road[s.c].steps
    .slice(0, s.i)
    .map((q) => (q.x === 0 ? { ...q, x: -1.66 } : q))
    .find(
      (q) =>
        ['friend', 'sage', 'rich', 'keeper', 'angel'].includes(q.kind) &&
        !(s.c === 0 && q.name === '易迁') &&
        distance(s, q) < 3.21 &&
        Math.abs(wrap(heading(s, q) - s.yaw)) < 0.71,
    )
}
function aim() {
  const next = refuge(s)
  face(s, next || current(s))
  if (next) s.pitch = -0.21
}
function use() {
  if (s.battle) {
    act(s, 'recover', emit)
    return
  }
  const obj = nearest(s)
  if (obj && (s.pack.pin === obj.id || distance(s, current(s)) >= 3.21 || refuge(s))) return gather(obj)
  if (takeSeal(s, emit)) {
    save(0)
    return
  }
  const q = current(s)
  if (refuge(s) || distance(s, q) > 3.21) {
    if (s.pack.quiet && !tracked(s) && !earlier()) return openAtlas()
    const past = earlier()
    if (past) {
      face(s, past)
      show(
        'recall',
        past.name,
        '<p>' + past.text + '</p><footer>' + btn('recall', '继续', 'primary') + '</footer>',
      )
      perform(past.text)
      $('screen').className = 'talk'
      return
    }
    aim()
    if (refuge(s)) return toast(trial(s).hint)
    toast('沿金色路标前行')
    return
  }
  face(s)
  if (s.c === 1 && s.i === 0) sound('knock')
  s.pitch = q.kind === 'giant' ? 0.32 : q.kind === 'cross' ? 0.39 : 0

  show(
    'talk',
    q.name,
    '<p>' +
      (echo(s) ? echo(s) + '<br>' : '') +
      q.text +
      (q.kind === 'fiend' && !s.practice
        ? '<br>' + charge + '<small class="confess">' + confessionHint + '</small>'
        : '') +
      '</p><footer>' +
      (q.kind === 'fiend' && !s.practice ? btn('confess', challenge, 'outline') : '') +
      (q.wrong && !s.detour ? btn('wrong', q.wrong) : '') +
      btn(
        'accept',
        {
          duel: '迎战',
          end: '呈上书卷',
          truth: '只买真理',
          awake: '彼此交谈',
          refuse: '远离矿坑',
          gate: '回到窄路',
          oil: '察看墙后',
          heal: '继续前行',
          key: '取出钥匙',
          unlock: '使用应许之钥',
        }[q.effect] || '继续',
        'primary',
      ) +
      '</footer>',
    q.effect === 'duel',
  )
  perform(q.text, q.kind === 'fiend' && !s.practice ? charge : null)
}
function emit(id, n) {
  view.trigger(id, n)
  if (id === 'won' && s.practice) victory = 1.56
  if (id === 'foretell' || id === 'guard') sound(id, s.weapon, s, n)
  if (id === 'enemy' && s.turn) sound('foretell', s.weapon, s, n)
  if (id === 'windup' || id === 'skill') sound(id === 'windup' ? n : id, s.weapon, s, n)
  if (id === 'invoke') {
    sound('invoke', n)
    toast(skills[n])
    impact = 0.104
  }
  if (id === 'charging') toast('命中或防御积蓄勇气')
  if (
    [
      'strike',
      'dash',
      'heavy',
      'armor',
      'enemy',
      'hurt',
      'hit',
      'won',
      'death',
      'seal',
      'end',
      'chapter',
      'heal',
      'fight',
      'free',
      'block',
      'unlock',
      'fall',
    ].includes(id)
  )
    sound(id === 'heal' ? n : id, s.weapon, s, n)
  switch (id) {
    case 'arrows':
      sound(id)
      break
    case 'perfect':
    case 'finishBlow':
      sound(id, s.weapon, s, n)
      impact = 0.16
      toast(id === 'perfect' ? '精准格挡，立即反击' : '连击破防')
      break
    case 'rumble':
      sound('thunder')
      damageTime = 0.47
      break
    case 'charge':
      sound('charge')
      break
    case 'step':
      sound('step')
      break
    case 'martyr':
      sound('free')
      break
    case 'checkpoint':
      save(0)
      break
    case 'border':
      save(0)
      toast(road[region(s)].name)
      break
    case 'chapter':
      view.stage(s)
      introTitle()
      break
    case 'end':
      ending()
      break
    case 'death':
      if (s.practice) return practiceResult()
      show(
        'dead',
        '跌倒之后',
        '<p>我虽跌倒，却要起来。</p>' +
          btn('retry', '从检查点再起', 'primary wide') +
          btn('home', '返回标题', 'outline wide'),
        true,
      )
      break
    case 'fight':
      if (s.c === 4) sound('roar')
      save(0)
      toast(
        s.c === 10 && !s.practice && s.memories.sincere !== undefined
          ? warning[s.memories.sincere]
          : s.c === 5
            ? '使用万般祷告'
            : '格挡后反击，震地时闪避',
      )
      break
    case 'danger':
      toast(n)
      break
    case 'hurt':
      impact = Math.max(impact, 0.065)
      damageTime = 0.46
      break
    case 'hit':
      impact = Math.max(impact, 0.038 + Math.min(0.089, n * 0.0011))
      hitTime = 0.61
      label('speech', '− ' + n)
      break
    default: {
      const msg = {
        rescue: '盼望扶住了你',
        miss: '靠近并面对敌人',
        prayer: '使用万般祷告',
        block: '格挡成功，趁隙反击',
        evade: '闪避成功',
        won: '仇敌退去',
        seal: '获得星印与面包',
        heal: '恢复生命',
        tired: '体力不足',
        fall: '我虽跌倒，却要起来。',
        free: '重担卸下',
      }
      if (msg[id]) toast(id === 'seal' && available(s) > 0 ? '打开行囊分配成长点' : msg[id])
    }
  }
}
function doAction(id) {
  if (!id) return
  enable()
  if (id === 'replay') return replay?.()
  if (id === 'music') {
    muted = mute()
    nav()
    return
  }
  if (!['strike', 'heavy', 'dash', 'guard', 'skill'].includes(id)) sound('ui')
  if (id === 'close') return close()
  if (id === 'pause') return menu()
  if (id === 'help') return help()
  if (id === 'slots') return slots()
  if (id === 'practice') return practiceMenu()
  if (/^(spar|plan)\d$/.test(id)) return enter(rehearse(+id.at(-1), id.startsWith('plan')))
  if (id === 'new') {
    if (load(0) && !load(0).finished)
      show(
        'confirm',
        '新的旅程',
        '<p>新的旅程会替换自动存档，手动存档将保留。</p>' + btn('begin', '开始旅程', 'primary wide'),
      )
    else doAction('begin')
    return
  }
  if (id === 'begin' || id === 'continue') {
    const state = id === 'begin' ? start() : load(0)
    if (!state) return slots()
    enter(state)
    return
  }
  if (id.startsWith('select')) return select(+id.at(-1))
  if (id.startsWith('load')) return enter(load(+id.at(-1)))
  if (!s) return
  if (id === 'retry')
    return enter(
      s.practice
        ? rehearse(
            encounters.findIndex((e) => e.c === s.c && e.i === s.i),
            s.turn,
            s.third,
          )
        : structuredClone(checkpoint),
    )
  if (id === 'home') {
    if (!s.dead) save(0)
    return home()
  }
  if (id.startsWith('write')) {
    const n = +id.at(-1)
    if (load(n)) show('confirm', '覆盖存档', btn('save' + n, '确认覆盖', 'primary wide'))
    else doAction('save' + n)
    return
  }
  if (id.startsWith('save')) {
    if (save(+id.at(-1))) close()
    else show('error', '无法写入本地存档', '<p>请检查浏览器存储权限。</p>')
    return
  }
  if (id.startsWith('vista')) {
    const v = vistas[Number(id.slice(5))]
    if (!v || modal !== 'atlas') return
    s.pack.point = { c: v.c, x: v.x, d: v.d }
    s.pack.pin = null
    close()
    save(0)
    return doAction('guide')
  }
  if (id === 'atlas') return openAtlas()
  if (id.startsWith('district')) return openAtlas(+id.slice(8))
  if (id === 'rest' || id === 'brew' || id.startsWith('warp'))
    return gather(nearest(s), id.startsWith('warp') ? sites[+id.slice(4)] : id)
  if (id === 'quiet' || id === 'resume' || id.startsWith('pin')) {
    s.pack.quiet = id === 'quiet' ? !s.pack.quiet : id === 'resume' ? false : s.pack.quiet
    s.pack.point = null
    s.pack.pin = id.startsWith('pin') ? +id.slice(3) : null
    close()
    save(0)
    if (!s.pack.quiet || tracked(s)) face(s, destination())
    return
  }
  if (id === 'virtues') return virtues()
  if (id.startsWith('boost')) {
    if (improve(s, +id.at(-1))) {
      sound('seal')
      save(0)
    }
    return virtues()
  }
  if (id === 'faceEdit') return faceEdit()
  if (id === 'faceReset') return faceEdit(defaults())
  if (id === 'faceSave') {
    s.look = [...draft]
    save(0)
    return bag()
  }
  if (id.startsWith('skin')) {
    draft[0] = +id.at(-1)
    return faceEdit(draft)
  }
  if (id === 'bake') return gather(nearest(s), 'bake')
  if (id === 'forge') return workshop()
  if (id.startsWith('craft')) {
    const i = +id.at(-1)
    if (!craft(s, i)) return workshop()
    save(0)
    sound(i === 0 ? 'water' : i >= 3 ? 'seal' : 'armor')
    return workshop('✓ ' + recipes[i][0])
  }
  if (id === 'orbit' && !s.battle) {
    s.third = true
    orbit = orbit === null ? Math.PI : null
    return
  }
  if (modal === 'bag' && exhibit === 'Dye') {
    if (id.startsWith('pigment')) {
      swatch = Number(id.slice(7))
      document
        .querySelectorAll('.cloth-picks button')
        .forEach((el, i) => el.classList.toggle('sel', i === swatch))
      return
    }
    if (id === 'dyeSave') return gather(nearest(s), swatch)
  }
  if (id.startsWith('inspect')) return displayGear(id.slice(7))
  if (id === 'bag') return bag()
  if (id === 'chronicle' && !s.practice && !s.battle) return chronicle()
  if (id.startsWith('trace')) return followStop(sites[+id.slice(5)])
  if (modal === 'episode') {
    const p = episode.site
    if (id === 'returnRoad') {
      doAction('resume')
      aim()
      return
    }
    if (id.startsWith('reply') && episode.mode === 'meet') return recordStop(p, +id.slice(5))
    if (id.startsWith('testimony') && ['riddle', 'again'].includes(episode.mode)) {
      return recordStop(p, 0, id.slice('testimony'.length))
    }
  }
  if (id === 'confess' && modal === 'talk') {
    close()
    resolve(s, emit, false, true)
    say(confession)
    toast(confession)
    return
  }
  if (id === 'journal') return journal()
  if (id === 'mode') return toggleMode()
  if (id === 'view') {
    orbit = null
    s.third = !s.third
    return
  }
  if (id === 'recall') {
    close()
    aim()
    return
  }
  if (id === 'use') return use()
  if (id.startsWith('glyph')) {
    const pattern = locks[s.i - 2]
    if (+id.at(-1) === pattern[combo.length]) {
      combo.push(+id.at(-1))
      sound('unlock')
    } else {
      if (s.memories.bones === undefined) combo = []
      sound(s.memories.bones === undefined ? 'hurt' : 'bars')
    }
    return unlock(true)
  }
  if (id === 'accept' && current(s).kind === 'lock') return unlock()
  if (id === 'accept' || id === 'wrong') {
    close()
    resolve(s, emit, id === 'wrong')
    if (refuge(s)) {
      aim()
      toast('手动走入光圈，引路可调整朝向')
    }
    if (id === 'wrong' && !s.dead) toast(s.detour ? trial(s).hint : '偏离正路，重试')
    return
  }
  if (id === 'guide' || id === 'find') {
    if (s.battle) {
      face(s, s.battle)
      return
    }
    if (id === 'find') {
      s.pack.pin = null
      s.pack.point = null
    }
    if (id === 'guide' && s.pack.quiet && !tracked(s)) {
      openAtlas()
      return
    }
    if (id === 'guide' && !tracked(s) && refuge(s)) {
      close()
      aim()
      toast(trial(s).hint)
      return
    }
    const prev = auto
    close()
    auto = prev === id ? false : id
    if (auto) {
      navigate()
    }
    return
  }
  if (s.battle?.windup) return
  if (id.startsWith('weapon')) {
    s.weapon = +id.at(-1)
    close()
    return
  }
  if (id === 'switch') {
    s.weapon = (s.weapon + 1) % (s.c >= 5 ? 3 : s.bag.includes(4) ? 2 : 1)
    toast(weapons[s.weapon])
    return
  }
  if (id === 'heal') id = s.bread ? 'bread' : 'leaves'
  if (id === 'soup') close()
  if (id === 'bread' || id === 'leaves') {
    if (!s[id] || s.hp >= maxHp(s)) {
      toast(s[id] ? '生命已满' : '补给用尽')
      return
    }
    close()
  }
  if (s.battle && id !== 'dash' && id !== 'guard') face(s, s.battle)
  beginAction(s, id, emit)
}
document.addEventListener('click', (e) => {
  const btn = e.target.closest('button')
  if (btn) doAction(btn.dataset.a)
  else if (modal === 'atlas' && e.target.closest('.parchment')) {
    const map = e.target.closest('.parchment'),
      r = map.getBoundingClientRect()
    s.pack.pin = null
    s.pack.point = waypoint(
      +map.dataset.region,
      (e.clientX - r.left) / r.width,
      (e.clientY - r.top) / r.height,
    )
    face(s, tracked(s))
    close()
    save(0)
  } else if (e.target === $('screen') && $('panel').querySelector('.close')) close()
})
const bindings = {
  KeyE: 'use',
  KeyI: 'bag',
  KeyM: 'journal',
  KeyN: 'chronicle',
  KeyG: 'atlas',
  KeyV: 'view',
  KeyT: 'mode',
  KeyH: 'heal',
  KeyJ: 'strike',
  KeyO: 'orbit',
  KeyK: 'heavy',
  KeyC: 'skill',
  KeyQ: 'guard',
  Space: 'dash',
  KeyF: 'guide',
  KeyR: 'switch',
}
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey || e.composedPath()[0]?.tagName === 'SELECT') return
  const code = e.code
  if (code === 'Space' || code.startsWith('Arrow')) e.preventDefault()
  if (e.repeat) return
  if (code === 'Escape') {
    if (!modal) menu()
    else if ($('panel').querySelector('.close')) close()
    return
  }
  if (modal) {
    if (modal === 'atlas' && code === 'KeyG') return close()
    if (modal === 'recall' && ['KeyE', 'Enter', 'Space'].includes(code)) return doAction('recall')
    if (modal === 'talk' && ['KeyE', 'Enter', 'Space'].includes(code)) {
      e.preventDefault()
      doAction('accept')
    }
    return
  }
  if (!s) return
  if (code === 'KeyL' && $('land').requestPointerLock) {
    if (document.pointerLockElement) document.exitPointerLock()
    else
      $('land')
        .requestPointerLock()
        ?.catch(() => {})
    return
  }
  if (bindings[code]) {
    e.preventDefault()
    doAction(bindings[code])
    return
  }
  if (code.startsWith('Arrow') || ['KeyW', 'KeyS', 'KeyA', 'KeyD'].includes(code)) auto = false
  keys.add(code)
})
addEventListener('keyup', (e) => keys.delete(e.code))
addEventListener('blur', () => {
  clearControls()
  if (s && !modal) menu()
})
addEventListener('pagehide', () => {
  if (s && !s.dead) save(0)
})
let drag = null
$('land').oncontextmenu = (e) => e.preventDefault()
$('land').onpointerdown = (e) => {
  if (!s || modal) return
  if (document.pointerLockElement) {
    doAction(e.button === 2 ? 'guard' : 'strike')
    return
  }
  $('land').setPointerCapture(e.pointerId)
  drag = { x: e.clientX, y: e.clientY, dist: 0, id: e.pointerId }
}
$('land').onpointermove = (e) => {
  if (document.pointerLockElement && !modal && s && !(s.turn && s.battle)) {
    if (orbit !== null) {
      orbit += e.movementX * 0.004
      return
    }
    s.yaw += e.movementX * 0.0027
    s.pitch = clamp(s.pitch - e.movementY * 0.0027, -1.08, 1.1)
    auto = false
    return
  }
  if (!drag || drag.id !== e.pointerId || modal) return
  const x = e.clientX - drag.x,
    y = e.clientY - drag.y
  drag.dist += Math.hypot(x, y)
  drag.x = e.clientX
  drag.y = e.clientY
  if (orbit !== null) {
    orbit += x * 0.009
    return
  }
  if (!s.turn || !s.battle) {
    s.yaw += x * 0.005
    s.pitch = clamp(s.pitch - y * 0.004, -1.08, 1.1)
  }
  if (drag.dist > 5) auto = false
}
$('land').onpointerup = (e) => {
  if (!drag || drag.id !== e.pointerId) return
  if (drag.dist < 7 && !modal)
    doAction(
      e.button === 2
        ? 'guard'
        : !s.battle && (nearest(s) || distance(s, current(s)) < 3.21)
          ? 'use'
          : 'strike',
    )
  drag = null
}
$('land').onpointercancel = () => (drag = null)
const stick = $('stick')
function moveStick(e) {
  const r = stick.getBoundingClientRect(),
    x = e.clientX - r.x - r.width / 2,
    y = e.clientY - r.y - r.height / 2,
    k = Math.max(r.width * 0.34, Math.hypot(x, y))
  joy.f = -y / k
  joy.r = x / k
  stick.firstChild.style.transform = 'translate(' + joy.r * 31 + 'px,' + -joy.f * 31 + 'px)'
}
stick.onpointerdown = (e) => {
  auto = false
  stick.setPointerCapture(e.pointerId)
  moveStick(e)
}
stick.onpointermove = (e) => {
  if (stick.hasPointerCapture(e.pointerId)) moveStick(e)
}
stick.onlostpointercapture = () => {
  joy.f = joy.r = 0
  stick.firstChild.style.transform = ''
}
function input(dt) {
  const k = (code) => +keys.has(code)
  s.yaw += dt * 2.4 * (k('ArrowRight') - k('ArrowLeft'))
  s.pitch = clamp(s.pitch + dt * 1.36 * (k('ArrowUp') - k('ArrowDown')), -1.07, 1.07)
  const move = {
    f: joy.f + k('KeyW') - k('KeyS'),
    r: joy.r + k('KeyD') - k('KeyA'),
    run: k('ShiftLeft') || k('ShiftRight'),
  }
  if (auto && !s.battle) {
    if (navRegion !== region(s)) navigate()
    const p = destination()
    if (distance(s, p) < (tracked(s) ? 2.64 : 2.47)) {
      auto = false
      face(s, p)
      if (tracked(s)) {
        const here = local(s)
        const height =
          { tale: 1.47, bell: 1.65, mill: 3, camp: 0.43, bridge: 0.48, oven: 1 }[p.kind] ?? 0.49
        const y = ground(here.c, p.x, p.d - offset(s, here.c)) + height - ground(here.c, s.x, here.d) - 1.62
        s.pitch = clamp(Math.atan2(y, Math.max(1, distance(s, p))), -0.87, 0.5)
      }
    } else {
      if (waypoints.length > 1 && distance(s, waypoints[0]) < 0.035) waypoints.shift()
      const next = waypoints[0] || p
      s.yaw = heading(s, next)
      s.pitch *= 0.83
      move.f = Math.min(1, distance(s, next) / Math.max(0.01, (s.freed ? 5.7 : 4.65) * dt))
    }
  }
  if (s.battle && s.turn) face(s, s.battle)
  else if (s.battle && !drag && !document.pointerLockElement && !k('ArrowRight') && !k('ArrowLeft')) {
    s.yaw += wrap(heading(s, s.battle) - s.yaw) * (1 - Math.exp(-dt * 9))
  }
  if (!auto && k('KeyC') && !move.run) {
    move.f *= 0.34
    move.r *= 0.34
  }
  return move
}
function hud() {
  const b = s.battle,
    q = current(s),
    near = !refuge(s) && distance(s, q) < 3.21,
    seal = !s.seals.includes(region(s)) && distance(local(s), shrine(region(s))) < 3,
    obj = nearest(s),
    pin = tracked(s)
  const val = [
    region(s),
    s.pack.quiet,
    s.pack.pin,
    s.c,
    s.i,
    s.footing,
    s.detour,
    s.weapon,
    s.bread,
    s.leaves,
    !!b,
    b && focus(b),
    s.turn,
    s.third,
    b?.disarmed,
  ].join(':')
  if (cache !== val) {
    nav()
    cache = val
    $('hud').className = b && s.turn ? 'turn' : ''
    $('atlas').hidden = !!b
    $('tales').hidden = !!b || !!s.practice
    label('taleCount', countTales(s) + ' / ' + tales.length)
    $('tales').classList.toggle(
      'pending',
      tales.some((t) => t.c === region(s) && unfinished(s, t).length),
    )
    $('quest').hidden = !!b || (s.pack.quiet && !pin)
    $('guide').hidden = !!b
    $('compass').hidden = $('distance').hidden = !!b || (s.pack.quiet && !pin)
    $('weather').hidden = !!b
    html(
      'quest',
      pin
        ? '<b>' + road[pin.c].name + '</b><div>' + pin.name + '</div>'
        : '<b>' +
            title(s) +
            '</b><div>◆ ' +
            q.name +
            '　' +
            (s.i + 1) +
            ' / ' +
            road[s.c].steps.length +
            '</div>' +
            (refuge(s)
              ? '<small>' +
                trial(s).hint +
                ' · ' +
                (s.footing || 0) +
                ' / ' +
                trial(s).points.length +
                '</small>'
              : s.c === 0 && s.i === 0
                ? '<small>靠近传道者，询问得救的路</small>'
                : s.c === 1 && s.i === 0
                  ? '<small>冲出箭雨，离开红色落点</small>'
                  : ''),
    )
    html(
      'quick',
      round('heal', 'bread', '治疗', 'H', s.bread + s.leaves) +
        round('switch', ['staff', 'sword', 'book'][s.weapon], weapons[s.weapon], 'R'),
    )
    html(
      'actions',
      round('dash', 'dash', '闪避', '␣') +
        (s.bag.includes(4) ? round('guard', 'shield', '格挡', 'Q') : '') +
        round('heavy', 'heavy', '重击', 'K') +
        round('strike', ['staff', 'sword', 'book'][s.weapon], '普攻', 'J'),
    )
    $('skill').hidden = !b || b.disarmed
    if (b) {
      $('skill').classList.toggle('charged', focus(b) === 3)
      $('skill').title = skillHints[s.weapon]
      html(
        'skill',
        icon(['staff', 'shield', 'book'][s.weapon]) +
          '<span>' +
          skills[s.weapon] +
          '<small>' +
          '◆'.repeat(focus(b)) +
          '◇'.repeat(3 - focus(b)) +
          '</small></span><kbd>C</kbd>',
      )
    }
    $('boss').hidden = !b
    if (!b) $('reticle').classList.remove('danger')
    if (b)
      html(
        'boss',
        '<b>' +
          q.name +
          '</b><div class="bar"><s id="enemyHp"></s></div><span id="attack"></span><small id="condition"></small>',
      )
  }
  $('notice').style.top = b ? '67%' : ''
  if (b) {
    label('condition', b.bound ? '重击破网' : b.hushed ? '祷告驱散' : '')
    $('enemyHp').style.width = (100 * b.hp) / foeTypes[q.kind].hp + '%'
    const finish = !s.turn && s.weapon === 1 && b.combo === 2 && s.elapsed - b.lastSlash < 1.08
    $('boss').classList.toggle('counter', !!b.riposte || finish)
    const windup = !s.turn && !b.disarmed && b.timer <= 1.06
    $('boss').classList.toggle('imminent', windup && b.timer <= 0.4)
    $('reticle').classList.toggle('danger', windup)
    if (windup) {
      $('reticle').style.setProperty('--tint', '#' + colors[family(s)].toString(16).padStart(6, '0'))
      $('reticle').style.setProperty('--scale', 0.65 + b.timer * 1.36)
    }
    label(
      'attack',
      (s.turn ? '回合制' : '实时制') +
        ' · ' +
        threat(s) +
        (s.turn ? '' : ' ' + b.timer.toFixed(1) + 's') +
        ' · ' +
        (finish ? '重击收招' : b.riposte ? '精准格挡，立即反击' : b.intent === 2 ? '闪避' : '格挡'),
    )
  }
  const t = destination(),
    angle = wrap(heading(s, t) - s.yaw)
  $('needle').style.left = clamp(50 + angle * 49, 1, 99) + '%'
  label(
    'distance',
    (Math.abs(angle) > 1 ? (angle > 0 ? '→ ' : '← ') : '') + Math.round(distance(s, t)) + ' m',
  )
  label('weather', weather(s) + ' · ' + (s.turn ? '回合制' : '实时制'))
  label('hpnum', s.hp + ' / ' + maxHp(s))
  $('hp').style.width = (s.hp / maxHp(s)) * 100 + '%'
  $('sp').style.width = s.sp + '%'
  const hint = b
    ? b.disarmed
      ? '拾回圣剑'
      : ''
    : obj && (s.pack.pin === obj.id || !near)
      ? obj.name
      : seal
        ? '收集星印'
        : near
          ? q.name
          : earlier()?.name || ''
  html('prompt', hint ? '<kbd>E</kbd>' + hint : '')
  $('notice').style.opacity = noticeTime > 0 ? 1 : 0
  $('blood').style.opacity = Math.min(1, damageTime * 2)
  $('speech').style.opacity = hitTime > 0 ? 1 : 0
  $('actions')
    .querySelector('[data-a=guard]')
    ?.classList.toggle('lit', s.guard > 0)
}
let prev = performance.now()
function frame(now) {
  const elapsed = clamp((now - prev) / 1000, 0, 0.092)
  const dt = !s?.turn && impact > 0 ? elapsed * 0.23 : elapsed
  impact = Math.max(0, impact - elapsed)
  prev = now
  requestAnimationFrame(frame)
  if (!s) {
    score(null, '', false)
    return
  }
  if (modal === 'bag') {
    $('hud').hidden = true
    view.inspect(
      exhibit === 'Face'
        ? { ...s, look: draft }
        : exhibit === 'Dye'
          ? { ...s, pack: { ...s.pack, dye: swatch } }
          : s,
      dt,
      exhibit,
      angle,
      $('subject').getBoundingClientRect(),
    )
    return
  }
  if (modal === 'result' && s.practice && victory > 0) {
    victory -= dt
    view.draw(s, dt, false, false)
    return
  }
  if (modal && modal !== 'episode' && modal !== 'talk' && modal !== 'recall' && modal !== 'finish') return
  if (!modal && s.practice && !s.battle) return practiceResult()
  const move = modal ? { f: 0, r: 0 } : input(dt)
  let moving = false,
    footfall = 0
  if (!modal) {
    const x = s.x,
      d = s.d
    tick(s, dt, move, emit, view.canWalk)
    if (!s.practice && !s.dead && !s.battle && !s.finished) {
      const place = survey(s)
      if (place) {
        toast(place.name)
        sound(place.kind === 'water' ? 'water' : 'step')
        save(0)
      }
    }
    // Use displacement after collision resolution, including partial stick travel.
    const speed = Math.hypot(s.x - x, s.d - d) / Math.max(0.001, dt)
    moving = !!(move.f || move.r) && speed > 0.09
    if (moving) {
      move.run = Math.max(0, Math.min(1, (speed - 2.2) / 4.6))
      const previous = Math.floor(stride / Math.PI)
      stride += dt * Math.min(speed * 3.98, 6.2 + speed * 0.92) * (move.f < 0 ? -1 : 1)
      const now = Math.floor(stride / Math.PI)
      if (previous !== now) footfall = now % 2 ? 1 : -1
    }
    if (auto && speed < 0.2) {
      stationary += dt
      if (stationary > 0.64) {
        auto = false
        toast('前方受阻，请另选落点')
      }
    } else stationary = 0
    if (s.pack.point && distance(s, tracked(s)) < 2.65) {
      const mark = s.pack.point
      const viewPoint = vistas.find((p) => p.c === mark.c && p.x === mark.x && p.d === mark.d)
      if (auto && viewPoint) {
        face(s, tracked(s))
        s.pitch = { water: -0.13, flock: -0.18, tower: 0.48, sheaves: -0.1 }[viewPoint.kind] ?? 0
      }
      s.pack.point = null
      auto = false
      cache = ''
      toast('已抵达路标')
      save(0)
    }
    noticeTime -= dt
    hitTime = Math.max(0, hitTime - dt)
    damageTime = Math.max(0, damageTime - dt)
  }
  const w = weather(s)
  if (!modal && w === '风暴' && s.weatherTime % 9.7 < dt) sound('thunder')
  if (w !== oldWeather) {
    if (w === '风暴') sound('thunder')
    oldWeather = w
  }
  move.voice = speaking()
  score(
    local(s),
    w,
    footfall,
    (move.voice && move.voice.time < move.voice.duration) ||
      modal === 'episode' ||
      modal === 'talk' ||
      modal === 'recall',
  )
  $('hud').hidden = !!modal
  if (s.battle || !s.third) orbit = null
  $('orbit').hidden = !s.third || !!s.battle
  $('orbit').classList.toggle('lit', orbit !== null)
  if (modal === 'recall') move.recall = earlier()?.text
  if (modal === 'episode')
    move.episode = { ...episode, voice: move.voice, line: $('panel').querySelector('p')?.textContent }
  move.orbit = orbit
  move.phase = stride
  view.draw(s, dt, moving, modal === 'talk' && ($('panel').querySelector('p')?.textContent || true), move)
  hud()
}
document.querySelectorAll('[data-icon]').forEach((el) => (el.outerHTML = icon(el.dataset.icon)))
for (let i = 0; i < 56; i++) {
  const b = document.createElement('b'),
    k = 1 + Math.random() * 3
  b.style.cssText =
    'left:' +
    Math.random() * 98 +
    '%;top:' +
    Math.random() * 104 +
    '%;width:' +
    k +
    'px;height:' +
    k +
    'px;animation-delay:-' +
    Math.random() * 10 +
    's'
  $('embers').append(b)
}
home()
requestAnimationFrame(frame)
