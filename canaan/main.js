import { nodes, edges, tiles, ports, goods, lands } from './board.js'
import {
  cards,
  effects,
  costs,
  tribes,
  moves,
  task,
  active,
  sum,
  act,
  create,
  bot,
  wallAccess,
} from './rules.js'
import { scene } from './scene.js'
import { colors, soils } from './model.js'
import { icons, crest, dice } from './art.js'
import { sound, fx } from './audio.js'
import { invited, connect, resume } from './network.js'

const $ = (s) => document.querySelector(s)
const dlg = $('dialog'),
  map = $('#map'),
  hud = $('#hud'),
  menu = $('main')
const items = goods.map((_, i) => i)
const saveKey = 'dream.canaan.v1'
function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}
function write(key, x) {
  try {
    localStorage.setItem(key, JSON.stringify(x))
  } catch {}
}
let lastHand,
  harvest = [],
  count = 3,
  g,
  me = 0,
  net,
  room,
  enabled = read(saveKey + '.music') ?? true,
  engaged = false,
  timer,
  toastTimer,
  mode = '',
  selected,
  version = -1,
  choices = [],
  fresh = false
const btn = (label, cmd, cls = '', disabled = false) =>
  '<button data-do="' +
  cmd +
  '" class="' +
  cls +
  '" ' +
  (disabled ? 'disabled' : '') +
  '>' +
  label +
  '</button>'
const row = (content) => '<div class="row">' + content + '</div>'
const line = (a, b) => '<div class="line">' + a + b + '</div>'
const badge = (i) => '<div class="badge" style="--c:' + colors[i] + '">' + tribes[i][0] + '</div>'
const name = (i) => room?.seats[i]?.name || (i === me ? '你' : '电脑')
const cost = (a) =>
  a
    .map((n, i) => (n ? goods[i] + (n > 1 ? '×' + n : '') : ''))
    .filter(Boolean)
    .join('、')
const titles = {
  road: '道路',
  village: '村庄',
  city: '城市',
  buy: '发展卡',
  wall: '城墙',
  improve: '升级',
  free: '道路',
  supply: '村庄',
  plague: '产区',
}
const taskText = {
  road: '从新村庄铺一条道路',
  village: '选择村庄路口',
  supply: '从一座村庄领取资源',
  roll: '掷骰决定全境收成',
  trade: '先交易，再建造',
  build: '建造或结束回合',
  pick: '领取任意资源',
  bless: '选定国王祝福的出口资源',
  plague: '将瘟疫移至另一产区',
  steal: '向谁随机抽一张资源？',
  discard: '弃掉一半资源',
  reply: '收到交易提案',
  demand: '索取一种资源',
  revolt: '收回对手使用过的祭司',
  spy: '拿走对手一张发展卡',
  prophet: '先知指定点数',
  caravan: '商队二换一',
  improve: '选择村庄，折价升级',
  free: '免费铺路',
}
const hints = {
  road: '继续连接空地，为下一座村庄留出空间。',
  village: '三块地交会处收成更丰富，6 和 8 最常掷出。',
  supply: '只能选一处，临近铜矿还能自选物资。',
  roll: '任一玩家掷骰，所有临近该点数的村庄都能收获。',
  trade: '缺资源可以换。建造后本回合不能再交易。',
  build: '城市双倍产出。沿路抵达金色路口，可参与筑墙。',
  pick: '建村要木材、羊毛、粮食和石头各一份。',
  plague: '避开自己的产区，那里会停止生产。',
}
const mine = () => active(g).id === me
function pop(title, content) {
  dlg.dataset.persist = ['在迦南立足', '支派纪事', '旅程菜单'].includes(title) ? '1' : ''
  dlg.innerHTML =
    '<div class="panelhead"><h2>' + title + '</h2>' + btn('×', 'close', 'close') + '</div>' + content
  if (!dlg.open) dlg.showModal()
  dlg.scrollTop = 0
}
function toast(s) {
  $('#toast').textContent = s
  $('#toast').classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2700)
}
const view = scene(position)
function position() {
  for (const el of map.children) {
    const { left, top } = view.project({ x: +el.dataset.x, z: +el.dataset.z }, +el.dataset.h)
    el.style.left = left + 'px'
    el.style.top = top + 'px'
  }
}
function home() {
  document.body.classList.remove('play')
  $('#status').innerHTML = hud.innerHTML = map.innerHTML = ''
  $('#home').textContent = '‹　游戏大厅'
  const saved = read(saveKey)
  menu.innerHTML =
    '<section class="hero"><div class="emblem">' +
    crest +
    '</div><h1>卡坦岛</h1><div class="title">迦南版</div><div class="english">THE SETTLERS OF CANAAN</div>' +
    line(
      '支派数量',
      row([2, 3, 4].map((n) => btn(n, 'count:' + n, n === count ? 'selected' : '')).join('')),
    ) +
    (saved && !saved.over ? btn('继续旅程 · 第 ' + saved.round + ' 轮', 'resume', 'gold') : '') +
    btn('单人出发', 'start', saved && !saved.over ? '' : 'gold') +
    '<div class="links">' +
    btn('引导局', 'guide') +
    btn('联机房间', 'online') +
    '</div></section>'
}
function start(lesson) {
  const go = () => {
    dlg.close()
    me = 0
    g = create(count, { lesson })
    version = -1
    update()
  }
  if (!lesson && read(saveKey)?.over === false) {
    pop(
      '开始新旅程',
      '<p>新对局将替换本机的单人进度。</p>' + btn('开始新局', 'new', 'gold') + btn('返回', 'close'),
    )
    return
  }
  go()
}
function rulebook() {
  pop(
    '在迦南立足',
    `
 <p>自己回合达到 <b>12 分</b>即获胜。耶路撒冷的 28 块城墙若先建完，比总分，再比圣石，仍相同则继续。</p>
 <h3>一 · 安营扎寨</h3><p>两人各建三村，三至四人各建两村。每建一村，接着铺一条路。村庄不能相邻，圣殿旁的 11 个金色路口开局不能建。最后自选一村获得相邻资源。</p>
 <h3>二 · 收成</h3><p>掷骰后相应地块旁的每座村庄得一份资源，城市得两份。点数字查看地形，圆点越多越常产出。铜矿任选资源。</p>
 ${items.map((i) => line('<span>' + icons[i] + ' ' + lands[i] + '</span>', goods[i])).join('')}
 <p>掷出 7，城墙加黑石，超过 7 张资源的玩家弃一半，向下取整。迁移瘟疫，从当地对手抽一张资源。瘟疫所在区域停产。</p>
 <h3>三 · 交易与建造</h3><p>用相同的四张资源换一张，也能向对手报价。港口两端建村，享三换一或专属二换一。第一次付费建造后停止交易。</p>
 ${Object.keys(costs)
   .slice(0, 5)
   .map((k) => line(titles[k], cost(costs[k])))
   .join('')}
 <p>道路接己方路网，不能穿过对手建筑。村庄 1 分，城市 2 分。圣殿旁建村后可献圣石。用任意相连道路借别人的圣殿村庄，每块额外给对方一份资源。</p>
 <h3>四 · 发展与荣誉</h3><p>每回合可打出一张旧发展卡，掷骰前也可用。分数卡例外，可立即使用且不限张数。每项荣誉值 2 分，平手收回。</p>
 <p>最长道路至少五段，大祭司至少三张已用祭司，国王的祝福归献石最多者，附带自选二换一港口。黑石只计入城墙总数。</p>
 <p>用 ＋ 或双指放大后拖动。点支派查看成绩，点回合栏查看行动记录。引导局不会覆盖单人进度。</p>
 ${btn('知道了', 'close', 'gold')}`,
  )
}
function actionsFor(k) {
  return choices.filter((a) => a[0] === k)
}
function move(a) {
  dlg.close()
  if (!g || !mine() || !a) return
  if (net) {
    net.move({ version: room.version, action: a })
    return
  }
  if (act(g, a)) update()
  else toast('当前无法这样行动')
}
function update() {
  clearTimeout(timer)
  const previous = version
  fresh = previous !== g.seq && previous !== -1
  if (previous !== g.seq) {
    if (!dlg.dataset.persist) dlg.close()
    mode = ''
    selected = null
  }
  harvest = lastHand && fresh ? g.ps[me].h.map((n, i) => n - lastHand[i]) : []
  lastHand = g.ps[me].h.slice()
  version = g.seq
  if (!net && !g.lesson) write(saveKey, g)
  menu.innerHTML = ''
  document.body.classList.add('play')
  $('#home').textContent = '‹　菜单'
  view.sync(g)
  if (fresh) fx(g.over ? 'win' : g.event[0])
  render()
  fresh = false
  if (g.over) {
    results()
    return
  }
  if (!net && !mine()) timer = setTimeout(() => moveAI(), g.event?.[0] === 'roll' ? 1040 : 540)
}
function moveAI() {
  if (g && !g.over && !mine() && act(g, bot(g))) update()
}
function results() {
  pop(
    tribes[g.winner] + '支派获胜',
    '<p>' +
      (g.wall.length === 28 ? '耶路撒冷城墙竣工' : '支派率先获得十二分') +
      ' · 第 ' +
      g.round +
      ' 轮</p>' +
      [...g.ps]
        .sort((a, b) => b.score - a.score || b.wall - a.wall)
        .map((p) =>
          line(
            row(badge(p.id) + tribes[p.id] + ' · ' + name(p.id)),
            p.wall + ' 圣石　<b>' + p.score + ' 分</b>',
          ),
        )
        .join('') +
      row(btn('回到主菜单', 'exit', 'gold') + btn('查看棋盘', 'close')),
  )
}
function render() {
  const k = task(g),
    p = g.ps[me],
    who = active(g),
    our = mine() && !g.over,
    q = g.queue[0]
  choices = our ? moves(g) : []
  $('#status').innerHTML =
    btn('第 ' + g.round + ' 轮', 'history') +
    (g.dice
      ? '<span class="dice ' +
        (fresh && ['roll', 'prophet'].includes(g.event[0]) ? 'rolling' : '') +
        '">' +
        g.dice.map(dice).join('') +
        '</span>'
      : '') +
    btn('城墙 ' + g.wall.length + '/28', 'history')
  draw(k, our)
  const roster = g.ps
    .map((o) =>
      btn(
        badge(o.id) +
          '<span>' +
          tribes[o.id] +
          (o.id === me ? ' · 我' : '') +
          '</span><i>' +
          o.score +
          '</i><small>' +
          name(o.id) +
          '　资源 ' +
          (o.total ?? sum(o.h)) +
          '　圣石 ' +
          o.wall +
          '</small>',
        'player:' + o.id,
        'player ' + (o === who ? 'active' : ''),
      ),
    )
    .join('')
  const hand = items
    .map(
      (i) =>
        '<span title="' +
        goods[i] +
        '">' +
        icons[i] +
        p.h[i] +
        '<label>' +
        goods[i] +
        '</label>' +
        (fresh && harvest[i] > 0 ? '<i class="gain">+' + harvest[i] + '</i>' : '') +
        '</span>',
    )
    .join('')
  let head = our ? taskText[k] : '等待' + tribes[who.id] + ' · ' + taskText[k],
    sub = our && g.lesson ? hints[k] : ''
  let actions = ''
  if (g.lesson && our && g.round === 1) {
    const steps = ['village', 'road', 'supply', 'roll', 'trade', 'build']
    const step = steps.indexOf(k)
    if (step >= 0) head = '引导 ' + (step + 1) + '/6 · ' + head
  }
  if (g.over) {
    head = '旅程结束'
    actions = btn('战果', 'results', 'gold') + btn('主菜单', 'exit')
  } else if (!our) {
    sub = g.log[0]
    actions =
      btn('发展卡 ' + p.hand.length, 'cards') +
      btn('行动记录', 'history') +
      (net ? btn('房间', 'room') : '')
  } else {
    const choose = (label, a, cls) =>
      btn(
        label,
        'move:' + choices.findIndex((m) => a && m[0] === a[0] && m[1] === a[1] && m[2] === a[2]),
        cls,
        !a,
      )
    const single = (key, label, cls) => choose(label, actionsFor(key)[0], cls)
    const cardsButton = btn('发展卡 ' + p.hand.length, 'cards', actionsFor('play').length ? 'selected' : '')
    const spot =
      mode ||
      {
        road: 'road',
        village: 'village',
        supply: 'supply',
        free: 'road',
        improve: 'improve',
        plague: 'plague',
      }[k]
    if (spot) {
      const targets = actionsFor(spot)
      if (mode) {
        head = '选择' + titles[mode] + '位置'
        sub = '花费 ' + cost(costs[mode])
      }
      if (selected) {
        const i = selected[1],
          n = nodes[i],
          t = tiles[i]
        head =
          spot === 'plague'
            ? t.num + ' 号' + lands[t.type] + ' · 停产'
            : spot === 'road'
              ? '沿亮起的边铺路'
              : n.ts.map((j) => tiles[j].num + ' ' + lands[tiles[j].type]).join(' · ')
        sub =
          spot === 'road' || spot === 'plague'
            ? ''
            : n.holy
              ? '可直接参与耶路撒冷筑墙'
              : n.port != null
                ? portName(n.port) + ' 港口'
                : spot === 'supply'
                  ? '领取这座村庄的资源'
                  : '位置已选定'
        actions =
          choose(
            spot === 'supply' ? '领取资源' : spot === 'plague' ? '迁移瘟疫' : '确认' + titles[spot],
            selected,
            'gold',
          ) + btn('重选', 'cancel')
      } else {
        actions =
          '<span class="hint">' +
          (spot === 'plague' ? '点选产区数字' : spot === 'road' ? '点选亮起的路段' : '点选棋盘亮点') +
          '</span>' +
          btn('推荐位置', 'suggest') +
          (mode ? btn('取消', 'cancel') : '')
        if (!sub) sub = '有 ' + targets.length + ' 处可选 · 放大可看细节'
      }
    } else if (k === 'roll') actions = single('roll', '掷骰', 'gold') + cardsButton + btn('建造表', 'cost')
    else if (['trade', 'build'].includes(k)) {
      actions =
        (k === 'trade' ? btn('交易', 'trade') : '') +
        btn('建造', 'cost', choices.some((a) => Object.hasOwn(costs, a[0])) ? 'gold' : '') +
        cardsButton +
        single('end', '结束')
      if (!sub) sub = g.log[0]
      if (k === 'trade' && g.lesson && g.round === 1) actions += single('build', '跳过交易')
    } else if (['pick', 'bless', 'discard', 'demand'].includes(k)) {
      if (q.count) head += ' · 还需 ' + q.count + ' 张'
      actions = items
        .map((i) =>
          choose(
            goods[i],
            choices.find((a) => a[1] === i),
          ),
        )
        .join('')
    } else if (k === 'reply') {
      sub = '交出 ' + cost(q.want) + '，换来 ' + cost(q.give)
      actions = single('accept', '接受', 'gold') + single('reject', '拒绝')
    } else if (k === 'steal' || k === 'revolt')
      actions = choices.map((a) => choose(tribes[a[1]], a)).join('')
    else actions = btn(taskText[k], 'effect', 'gold')
  }
  hud.innerHTML =
    '<div class="recent">' +
    g.log[0] +
    '</div><aside class="players">' +
    roster +
    '</aside><aside class="panel"><div class="line"><h3>支派纪事</h3><small>目标 12 分</small></div>' +
    g.log
      .slice(0, 4)
      .map((s) => '<p>' + s + '</p>')
      .join('') +
    btn('全部记录', 'history', 'small') +
    '</aside>' +
    '<div class="quick">' +
    btn('＋', 'plus') +
    btn('−', 'minus') +
    (view.flat ? '' : btn('视角', 'tilt')) +
    btn('复位', 'reset') +
    '</div>' +
    '<section class="dock"><div class="line"><div class="prompt"><b>' +
    head +
    '</b>' +
    (sub ? '<small>' + sub + '</small>' : '') +
    '</div><div class="stock">' +
    hand +
    '</div></div><div class="actions">' +
    actions +
    '</div></section>'
}
function portName(i) {
  return i < 0 ? '3∶1' : goods[i] + ' 2∶1'
}
function draw(k, our) {
  let html = ''
  function add(o, cls, label = '', cmd = '', h = 0, style = '') {
    const tag = cls.startsWith('mark') ? 'button' : 'span'
    html +=
      '<' +
      tag +
      ' class="' +
      cls +
      '" data-x="' +
      o.x +
      '" data-z="' +
      o.z +
      '" data-h="' +
      h +
      '" style="' +
      style +
      '" ' +
      (cmd ? 'data-do="' + cmd + '"' : '') +
      (tag === 'button' ? ' aria-label="选择位置 ' + cmd.split(':')[1] + '"' : '') +
      '>' +
      label +
      '</' +
      tag +
      '>'
  }
  if (view.flat) {
    for (const t of tiles) add(t, 'flathex', lands[t.type], '', 0, '--c:#' + soils[t.type].toString(16))
    for (const [i, id] of Object.entries(g.roads)) {
      const e = edges[i],
        a = nodes[e.a],
        b = nodes[e.b]
      add(
        e,
        'owner',
        '',
        '',
        0,
        '--c:' +
          colors[id] +
          ';width:calc(var(--unit)*.9);height:7px;transform:translate(-50%,-50%) rotate(' +
          Math.atan2(b.z - a.z, b.x - a.x) +
          'rad)',
      )
    }
    add({ x: 0, z: 3.1 }, 'port', '耶路撒冷 · ' + g.wall.length)
  }
  for (const t of tiles) {
    const dead = g.plague === t.id
    add(
      t,
      'token ' + (dead ? 'dead' : t.num === 6 || t.num === 8 ? 'hot' : ''),
      (dead ? '疫' : t.num) + '<em>' + '•'.repeat(6 - Math.abs(t.num - 7)) + '</em>',
      'tile:' + t.id,
      0.17,
    )
    if (fresh && ['roll', 'prophet'].includes(g.event[0]) && !dead && t.num === sum(g.dice))
      add(t, 'burst', goods[t.type] || '任选', '', 0.46)
  }
  for (const n of nodes)
    if (g.houses[n.id]) {
      const h = g.houses[n.id]
      add(
        n,
        'owner',
        view.flat ? h.level : '',
        '',
        view.flat ? 0 : 0.1,
        '--c:' + colors[h.id] + (view.flat ? ';width:1.4em;height:1.4em' : ''),
      )
    } else if (n.holy) add(n, 'owner holy', '', '', 0.045)
  for (const p of ports) {
    const x = p.x + Math.sign(p.x) * 0.37,
      z = p.z + (p.z < -3 ? -0.56 : 0.03)
    add({ x, z }, 'port', portName(p.kind), 'port:' + p.kind)
  }
  if (our) {
    const spot =
      mode ||
      {
        road: 'road',
        village: 'village',
        supply: 'supply',
        free: 'road',
        improve: 'improve',
        plague: 'plague',
      }[k]
    if (spot)
      for (const a of actionsFor(spot)) {
        const i = a[1],
          o = spot === 'road' ? edges[i] : spot === 'plague' ? tiles[i] : nodes[i]
        add(
          o,
          'mark ' +
            (selected?.[1] === i || (!selected && spot !== 'village' && spot !== 'plague') ? 'hot' : ''),
          '',
          'spot:' + choices.indexOf(a),
          spot === 'plague' ? 0.17 : 0.075,
          spot === 'plague' && selected?.[1] !== i ? 'opacity:0' : '',
        )
      }
  }
  map.innerHTML = html
  position()
}
function construct() {
  const p = g.ps[me]
  pop(
    '建造与捐献',
    '<p>亮起的项目当前可建。建造后，本回合不能再交易。</p>' +
      ['road', 'village', 'city', 'buy', 'wall']
        .map((k) =>
          btn(
            titles[k] + (k === 'buy' ? ' · 余 ' + g.remaining : '') + '<span>' + cost(costs[k]) + '</span>',
            'construct:' + k,
            'full',
            !actionsFor(k).length,
          ),
        )
        .join('') +
      '<p class="small">' +
      (wallAccess(g, me).length
        ? '借道他人筑墙需另付一份资源。'
        : '到圣殿旁的金色路口建村，或沿任意道路连到那里的村庄，方可筑墙。') +
      '</p>',
  )
}
function hand() {
  const p = g.ps[me]
  pop(
    '发展卡',
    p.hand.length
      ? '<p>每回合限用一张旧牌。分数卡随时可打出。</p>' +
          row(
            p.hand
              .map((c, i) => {
                const a = actionsFor('play').find((a) => a[1] === i)
                return btn(
                  cards[c.type] +
                    '<span>' +
                    (effects[c.type] || '立即获得 1 分') +
                    '</span><small>' +
                    (a ? '打出' : c.fresh ? '下一回合生效' : '当前不可用') +
                    '</small>',
                  'move:' + choices.indexOf(a),
                  'card',
                  !a,
                )
              })
              .join(''),
          )
      : '<p>付一份铁矿、羊毛和粮食，可在「建造」中购买发展卡。</p>',
  )
}
function effect() {
  const k = task(g)
  pop(
    taskText[k],
    row(
      choices
        .map((a, i) => {
          const [, x, y] = a
          if (k === 'spy') {
            const p = g.ps[x],
              c = y < p.hand.length ? p.hand[y].type : p.up[y - p.hand.length]
            return btn(
              tribes[x] + ' · ' + cards[c] + (y < p.hand.length ? '（手牌）' : '（已用）'),
              'move:' + i,
            )
          }
          return btn(k === 'prophet' ? x : '2 ' + goods[x] + ' → ' + goods[y], 'move:' + i)
        })
        .join(''),
    ),
  )
}
let offer
function trade() {
  const p = g.ps[me]
  pop(
    '港口与集市',
    '<p>出口比例已按港口和国王祝福调整。</p>' +
      items
        .map((i) =>
          line(
            '<div>' + icons[i] + ' ' + goods[i] + '　' + p.h[i] + ' 张</div>',
            btn(p.rate[i] + ' 换 1', 'bank:' + i, '', p.h[i] < p.rate[i]),
          ),
        )
        .join('') +
      '<h3>向支派报价</h3>' +
      row(
        g.ps
          .filter((o) => o !== p)
          .map((o) => btn(tribes[o.id], 'deal:' + o.id))
          .join(''),
      ),
  )
}
function deal() {
  const { id, delta } = offer
  pop(
    '与' + tribes[id] + '交易',
    '<p>负数表示付出，正数表示索取。可一次交换多种资源。</p>' +
      items
        .map((i) =>
          line(
            '<span>' + icons[i] + goods[i] + ' × ' + g.ps[me].h[i] + '</span>',
            row(
              btn('−', 'give:' + i, '', -delta[i] >= g.ps[me].h[i]) +
                '<b>' +
                (delta[i] > 0 ? '+' : '') +
                delta[i] +
                '</b>' +
                btn('＋', 'ask:' + i, '', delta[i] >= 99),
            ),
          ),
        )
        .join('') +
      btn('发送报价', 'offer', 'full gold', !delta.some((n) => n > 0) || !delta.some((n) => n < 0)),
  )
}
function player(i) {
  const p = g.ps[i]
  pop(
    tribes[i] + ' · ' + name(i),
    line('得分', p.score + ' / 12') +
      line('资源', (p.total ?? sum(p.h)) + ' 张') +
      line('手中发展卡', p.hand.length + ' 张') +
      ['最长道路', '大祭司', '国王的祝福']
        .map((l, j) =>
          line(
            l + ' · ' + [p.road + ' 段', p.up.filter((c) => !c).length + ' 张', p.wall + ' 圣石'][j],
            g.leaders[j] === i ? '<b>＋2 分</b>' : '—',
          ),
        )
        .join('') +
      '<p>已用牌　' +
      (p.up.map((c) => cards[c]).join('、') || '无') +
      '</p><p>出口　' +
      p.rate.map((v, j) => goods[j] + v + '∶1').join('　') +
      '</p>',
  )
}
function onlineForm() {
  pop(
    invited() ? '加入朋友的房间' : '创建 ' + count + ' 人房间',
    '<p>房主需保持在线。开局时空位由电脑补齐。</p><input maxlength="8" placeholder="输入你的称呼" id="nick">' +
      row(btn(invited() ? '加入房间' : '创建并邀请', 'connect', 'gold') + btn('返回', 'exit')),
  )
}
function link(restore) {
  version = -1
  mode = ''
  selected = null
  pop('在线联机', '<p>正在连接…</p>')
  net = connect(
    { name: restore?.name || $('#nick')?.value || '族长', limit: invited() ? undefined : count, restore },
    (s) => {
      room = s
      me = s.id
      if (s.game) {
        g = s.game
        update()
        if (!s.seats[active(g).id].online && !s.seats[active(g).id].ai) roomInfo()
      } else roomInfo()
    },
    (s, failed) => {
      pop('在线联机', '<p>' + s + '</p>' + row((failed ? btn('重试', 'reload') : '') + btn('离开', 'exit')))
    },
  )
}
function roomInfo() {
  pop(
    '联机房间 · ' + room.limit + ' 人',
    '<p>将链接发给朋友，请保持房主页面开启。</p><input id="url" readonly value="' +
      location.origin +
      location.pathname +
      location.search.replace(/[^a-z0-9=?]/gi, '') +
      location.hash.replace(/[^a-z0-9=#]/gi, '') +
      '">' +
      row(btn('复制邀请链接', 'copy')) +
      Array.from({ length: room.limit }, (_, i) => {
        const s = room.seats[i]
        return line(
          row(badge(i) + tribes[i] + ' ' + (s?.name || '空位')),
          s?.online
            ? i
              ? '在线'
              : '房主'
            : s?.ai
              ? '电脑'
              : me === 0 && g
                ? btn('交给电脑', 'replace:' + i)
                : g
                  ? '已离线'
                  : '待加入',
        )
      }).join('') +
      row(
        (g
          ? btn('查看棋盘', 'close')
          : me === 0
            ? btn('开始 · 空位由电脑接管', 'begin', 'gold')
            : '等待房主开始') + btn('离开', 'exit'),
      ),
  )
}
function leave() {
  net?.close()
  net = room = g = null
  clearTimeout(timer)
  dlg.close()
  history.replaceState(null, '', location.pathname + location.search)
  view.sync(null)
  home()
}
function dispatch(cmd) {
  const [key, raw] = cmd.split(':'),
    x = Number(raw)
  if (!engaged) {
    engaged = true
    if (enabled && key !== 'sound') sound(true)
  }
  switch (key) {
    case 'sound':
      enabled = !enabled
      sound(enabled)
      write(saveKey + '.music', enabled)
      $('[data-do=sound]').classList.toggle('mute', !enabled)
      toast(enabled ? '音乐已开启' : '音乐已关闭')
      break
    case 'rules':
      rulebook()
      break
    case 'count':
      count = x
      home()
      break
    case 'start':
    case 'guide':
      start(key === 'guide')
      break
    case 'new':
      write(saveKey, null)
      start(false)
      break
    case 'resume':
      g = read(saveKey)
      version = -1
      update()
      break
    case 'exit':
      leave()
      break
    case 'close':
      dlg.close()
      break
    case 'online':
      onlineForm()
      break
    case 'connect': {
      const name = $('#nick').value
      link({ name })
      break
    }
    case 'room':
      roomInfo()
      break
    case 'begin':
      net.start()
      break
    case 'copy':
      navigator.clipboard
        ?.writeText(net.link)
        .then(() => {
          $('[data-do=copy]').textContent = '链接已复制'
        })
        .catch(() => $('#url').select())
      $('#url').select()
      break
    case 'replace':
      net.replace(x)
      dlg.close()
      break
    case 'reload':
      location.reload()
      break
    case 'player':
      player(x)
      break
    case 'cards':
      hand()
      break
    case 'cost':
      construct()
      break
    case 'trade':
      trade()
      break
    case 'deal':
      offer = { id: x, delta: items.map(() => 0) }
      deal()
      break
    case 'give':
    case 'ask':
      offer.delta[x] += key === 'give' ? -1 : 1
      deal()
      break
    case 'offer':
      move([
        'offer',
        offer.id,
        offer.delta.map((i) => Math.max(0, -i)),
        offer.delta.map((i) => Math.max(0, i)),
      ])
      break
    case 'bank':
      pop(
        '出口' + goods[x],
        row(
          actionsFor('bank')
            .filter((a) => a[1] === x)
            .map((a) => btn('换' + goods[a[2]], 'move:' + choices.indexOf(a)))
            .join(''),
        ),
      )
      break
    case 'effect':
      effect()
      break
    case 'history':
      pop(
        '支派纪事',
        '<p>' +
          (g.lesson ? '引导局由你先手' : g.ps.map((p) => tribes[p.id] + ' ' + p.start + '点').join('　')) +
          '</p><p>城墙 ' +
          g.wall.length +
          ' / 28　黑石 ' +
          g.wall.filter((i) => i < 0).length +
          '</p>' +
          g.log.map((s) => '<div class="line">' + s + '</div>').join(''),
      )
      break
    case 'construct': {
      const arr = actionsFor(raw)
      if (raw === 'wall' && arr[0][1] !== me) {
        pop(
          '借道筑墙',
          '<p>石头、铁矿之外，另付一份资源。</p>' +
            row(
              arr
                .map((a) => btn('给' + tribes[a[1]] + ' ' + goods[a[2]], 'move:' + choices.indexOf(a)))
                .join(''),
            ),
        )
      } else if (raw === 'wall' || raw === 'buy') move(arr[0])
      else {
        dlg.close()
        mode = raw
        selected = null
        render()
      }
      break
    }
    case 'spot':
      selected = choices[x]
      render()
      break
    case 'suggest': {
      const options = mode ? actionsFor(mode) : choices
      const suggestion = mode ? options[0] : bot(g)
      selected = options.find((a) => a[0] === suggestion[0] && a[1] === suggestion[1]) || options[0]
      render()
      break
    }
    case 'cancel':
      if (!selected) mode = ''
      selected = null
      render()
      break
    case 'move':
      move(choices[x])
      break
    case 'results':
      results()
      break
    case 'tile': {
      const t = tiles[x]
      toast(
        lands[t.type] +
          ' · ' +
          t.num +
          ' 点 · ' +
          (x === g.plague ? '瘟疫停产' : goods[t.type] || '任选资源'),
      )
      break
    }
    case 'port':
      toast(portName(x) + ' 港 · 在码头任一端建村')
      break
    case 'plus':
      view.adjust(1.3)
      break
    case 'minus':
      view.adjust(0.77)
      break
    case 'reset':
      view.reset()
      break
    case 'tilt':
      view.tilt()
      break
  }
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-do]')
  if (b && !b.disabled) dispatch(b.dataset.do)
})
$('#home').onclick = (e) => {
  if (!g && !net) return
  e.preventDefault()
  pop(
    '旅程菜单',
    '<p>' +
      (net ? '离开房间将断开联机。' : g.lesson ? '引导局退出后不保存。' : '单人进度已自动保存。') +
      '</p>' +
      row(btn('继续', 'close', 'gold') + (room ? btn('房间', 'room') : '') + btn('返回主菜单', 'exit')),
  )
}
dlg.addEventListener('cancel', (e) => {
  if (net && !g) e.preventDefault()
})
dlg.addEventListener('close', () => {
  if (net && !g && !dlg.open) room ? roomInfo() : leave()
})
$('[data-do=sound]').classList.toggle('mute', !enabled)
home()
if (invited()) resume() ? link(resume()) : onlineForm()
