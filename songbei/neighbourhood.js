import { frozen, dayTitle } from './seasons.js'
import { pins, buildings, doorway } from './addresses.js'
import { clock, hour, routine } from './clock.js'
import { identity, trade } from './life.js'
import { waitUntil, changeSeat, restoreStreet } from './town.js'
import {
  at,
  homeRoom,
  houses,
  themes,
  decorate,
  buyHouse,
  moveHome,
  cars,
  switchCar,
  vehicle,
  level,
  connect,
  bond,
  food,
  preference,
  lot,
  restock,
  goods,
  prices,
  demand,
  openShop,
  reserve,
  handOver,
  collectSales,
  shopNames,
  friends,
  upgrade,
  shift,
  today,
  startRace,
  gates,
} from './living.js'

const description = [
  '工厂家属楼 · 安家',
  '帮忙上课 · 32 元',
  '进货与摆摊 · 28 元',
  '买车与换车',
  '临江住宅 · 置业',
  '绕旗计时 · 最高 35 元',
  '开店 · 查账',
  '码头短工 · 20 元',
]
const messages = [
  [
    '要是能坐上早班车去看江面结冰就好了。',
    '今天替我留了座？我给你带了份热乎的晚报。',
    '等我退休，咱俩把江边每个季节都拍一遍。',
  ],
  [
    '家里暖气不太热，夜里得抱着热水袋。',
    '你上回送来的那点心，我跟同事分着吃了。',
    '你铺子忙不过来就招呼我，自家人别客气。',
  ],
  [
    '食堂这个月又换了菜谱，没几个人吃得惯。',
    '我给你留了点酸菜，炖粉条别忘了放。',
    '今年年夜饭给你留个座。来晚了也给你热着。',
  ],
  [
    '我小时候是在江面上学会滑冰的。',
    '改天去江边看火车？上桥那会儿最有意思。',
    '我还留着咱头一回见面的日历页呢。',
  ],
]
export function neighbourhood(
  g,
  { year, popup, stop, navigate, dialog, enterDoor, leaveDoor, message },
) {
  const b = g.block
  const show = (title, body, ops, kind) => {
    stop()
    popup(title, body, ops)
    dialog.classList.add('living')
    if (kind) dialog.classList.add(kind)
  }
  const wallet = () => '第 ' + (today(g) + 1) + ' 天　' + clock(g) + '　　 现金 ' + g.cash + ' 元'
  const back = ['返回生活簿', hub]
  function notice(text, fn = hub) {
    show('松北生活簿', text + '\n\n' + wallet(), [['继续', fn], back])
  }
  function confirm(title, price, desc, commit, fn) {
    if (g.cash < price)
      return notice('还差 ' + (price - g.cash) + ' 元。码头全天有短工，清晨可以去早市摆摊。')
    show(title, desc + '\n\n付 ' + price + ' 元后剩 ' + (g.cash - price) + ' 元。', [
      ['确认付款', () => (commit() ? fn() : notice('交易未完成，钱还在你的口袋里。'))],
      ['再想想', fn],
    ])
  }
  function hub() {
    if (g.heat || ['act', 'chase'].includes(g.duty?.phase)) return message('先处理眼前的警情。')
    const house = pins[b.home].name + (b.owned.includes(b.home) ? ' · 自有' : ' · 借住')
    const stock = b.shop ? '货款 ' + b.shop.receipts + ' 元待收' : '开间自己的小铺'
    const ops = [
      ['我的家', () => go(b.home)],
      ['通讯录', contacts],
      ...pins.slice(14).map((p, i) => [p.name, () => go(i + 14)]),
      [
        g.drive ? '我的座驾 · ' + vehicle(g) : '找车 · ' + vehicle(g),
        () => (g.drive ? garage() : travel({ ...g.car, name: vehicle(g), frontX: g.car.x })),
      ],
      [dayTitle(g) + ' · 翻日历与赴约', () => year().open()],
      ...(b.race
        ? [
            [
              '退出冰场计时',
              () => {
                delete b.race
                hub()
              },
            ],
          ]
        : []),
      ...(g.inside ? [['出门', leaveDoor]] : []),
    ]
    show('松北生活簿', wallet(), ops, 'townbook')
    const sub = [house, g.met.length + ' 位街坊 · ' + friends(g) + ' 位好友', ...description]
    if (!frozen(g)) sub[7] = '冰场休整 · 江边散步'
    sub[9] = frozen(g) ? '码头短工 · 20 元' : '坐船 · 钓鱼 · 短工'
    sub[8] = stock
    ;[...dialog.querySelectorAll('div button')].slice(0, 10).forEach((el, i) => {
      const tip = document.createElement('small')
      tip.textContent = sub[i]
      el.append(tip)
    })
  }
  function travel(pin) {
    if (g.inside) leaveDoor()
    navigate(pin)
  }
  function go(id) {
    if (!at(g, id)) return travel({ ...pins[id], life: id })
    visit(id)
  }
  function front(id) {
    if (g.drive && !changeSeat(g)) return notice('车门被挡，挪车后再试。')
    if (doorway(g)?.id === id) return enterDoor()
    travel({ ...pins[id], life: id, enterHome: true })
  }
  function visit(id) {
    if (!at(g, id)) return message('到了门口再试试。')
    const p = pins[id]
    if (houses[id]) return housing(id)
    if (id === 17) return garage()
    if (id === 20) return shop()
    if (id === 19) return skating()
    if (id === 15 || id === 16 || id === 21) {
      const open =
        id === 21 || (id === 15 ? hour(g) >= 8 && hour(g) < 17 : hour(g) >= 5 && hour(g) < 11)
      const paid = b.shifts[id] === today(g)
      const line =
        id === 15
          ? '顾老师嗓子哑了，帮她给孩子们讲一道应用题吧。'
          : id === 16
            ? '田婶正忙着招呼人。早市进货比店内补货便宜一半。'
            : !frozen(g)
              ? '开江了，船家正等着你。'
              : '江面封冻，韩叔要换一批码头的缆绳。沿江往西就是冰场。'
      const ops = []
      if (!open && !g.inside)
        ops.push([
          '等到开门',
          () => {
            waitUntil(g, id === 15 ? 8 : 5)
            visit(id)
          },
        ])
      if (open && !paid)
        ops.push([
          { 15: '代一节课 · 32 元', 16: '帮忙算账 · 28 元', 21: '接码头短工 · 20 元' }[id],
          () => work(id),
        ])
      if (id === 16 && b.shop && open) ops.push(['批发进货', () => supply(16)])
      if (id === 21 && !frozen(g))
        ops.push(['坐船游江', () => year().go(21, 'boat')], ['江边钓鱼', () => year().game('fish')])
      if (id === 21 && !g.inside && frozen(g))
        ops.push([
          '去江上看大桥',
          () => {
            if (g.drive && !changeSeat(g)) return message('请先下车')
            travel({ x: 48, z: 141, frontX: 48, name: '松花江 · 观桥', river: true })
          },
        ])
      if (!g.inside) ops.push(['进屋看看', () => front(id)])
      show(
        p.name,
        description[id - 14] +
          '\n' +
          line +
          '\n\n' +
          (!open
            ? id === 15
              ? '上课时间 08–17 时'
              : '早市 05–11 时'
            : paid
              ? '今天的工钱已结，明天再来。'
              : wallet()),
        [...ops, back],
      )
    }
  }
  function work(id) {
    const n = 3 + ((today(g) * 3 + id) % 7)
    const [question, answer] =
      id === 15
        ? ['每行站 ' + n + ' 名学生，排了 4 行。今天两名同学请假，来了多少人？', n * 4 - 2]
        : id === 16
          ? ['每袋冻梨 3 元，客人买了 ' + n + ' 袋，给了 50 元。找多少元？', 50 - n * 3]
          : ['每段缆绳 ' + n + ' 米。要换 3 段，每段还要多留 1 米打结。共要几米？', (n + 1) * 3]
    show(pins[id].name, question, [
      ...[-1, 0, 1].map((_, i) => {
        const choice = answer + (((i + n) % 3) - 1) * 2
        return [
          choice + [' 人', ' 元', ' 米'][[15, 16, 21].indexOf(id)],
          () => {
            if (choice !== answer) return notice('再算一遍，别着急。', () => work(id))
            const reward = shift(g, id, true)
            notice(reward ? '工钱到账 ' + reward + ' 元，人缘 ＋1。' : '今天的活儿已经收工。', () =>
              visit(id),
            )
          },
        ]
      }),
      back,
    ])
  }
  function housing(id) {
    const name = pins[id].name,
      owned = b.owned.includes(id)
    const ops = []
    if (!g.inside) ops.push([b.home === id ? '进家门' : '看房', () => front(id)])
    if (!g.inside && b.home === id && Object.keys(b.garage).length)
      ops.push(['车库 · 换车', garage])
    if (!owned)
      ops.push([
        '买下这套房 · ' + houses[id] + ' 元',
        () =>
          confirm(
            name,
            houses[id],
            '买下后搬进新家，可换软装、招待朋友。原有房产保留。',
            () => buyHouse(g, id),
            () => housing(id),
          ),
      ])
    if (b.home !== id && (owned || id === 14))
      ops.push([
        '搬回这里',
        () => {
          moveHome(g, id)
          housing(id)
        },
      ])
    if (homeRoom(g)) {
      ops.push([
        '睡到明早六点 · 回满健康',
        () => {
          const room = g.inside
          g.inside = null
          waitUntil(g, 6)
          g.hp = 100
          delete room.guest
          g.inside = room
          notice('炉火还温着。今天小铺的热门货是' + goods[demand(g)] + '。', () => housing(id))
        },
      ])
      if (owned)
        ops.push([
          '布置房间 · ' + themes[b.decor[id] || 0],
          () =>
            show('换一套软装', '墙面和地毯一起换，每套房分别保留。', [
              ...themes.map((theme, i) => [
                theme,
                () => {
                  decorate(g, i)
                  message('换好了 · ' + theme)
                },
              ]),
              back,
            ]),
        ])
      ops.push(['邀好友来串门', contacts])
      if (g.inside.guest != null)
        ops.push(['与' + identity({ id: g.inside.guest }) + '聊天', () => friend(g.inside.guest)])
    }
    show(
      name + ' · ' + (owned ? '自有住房' : id === 14 ? '单位借住' : '待售'),
      (id === 14 ? '窗台上养着蒜苗，出门就是小学和早市。' : '坐在沙发上也能听见火车过桥。') +
        '\n' +
        wallet() +
        '\n' +
        (homeRoom(g) ? '在家可过夜、招待好友。' : '当前住址 · ' + pins[b.home].name),
      [...ops, back],
    )
  }
  function garage() {
    const options = []
    if (!g.inside) {
      for (const [i, c] of cars.entries()) {
        if (i === b.car) continue
        const own = i === 0 || b.garage[i] != null
        const title = i === 0 ? (g.role === 0 ? '警车' : '出租车') : c.name
        const choose = () => {
          if (!switchCar(g, i, !own)) return false
          if (!g.drive && Math.hypot(g.x - g.car.x, g.z - g.car.z) > 4) {
            Object.assign(g.car, { x: g.x, z: g.z < 100 ? 85 : 115, angle: Math.PI / 2 })
            restoreStreet(g)
          }
          return true
        }
        const hint = i === 1 ? '每次进货多装四件' : '车速更快'
        if (own)
          options.push([
            '换回' + title + ' · 车况 ' + b.garage[i],
            () => {
              if (choose()) message('已换车 · ' + title)
              else go(17)
            },
          ])
        else if (at(g, 17))
          options.push([
            '买' + title + ' · ' + c.price + ' 元',
            () =>
              confirm(title, c.price, hint + '。在车行或家门口可切换已购车辆。', choose, garage),
          ])
      }
    }
    if (!at(g, 17)) options.push(['去汽车行', () => go(17)])
    if (g.inside) options.push(['出门选车', leaveDoor])
    if (!g.drive && !g.inside)
      options.push([
        '找车 · ' + vehicle(g),
        () => travel({ ...g.car, name: vehicle(g), frontX: g.car.x }),
      ])
    show(
      '松北汽车行',
      vehicle(g) +
        '　车况 ' +
        g.condition +
        '\n' +
        wallet() +
        '\n枣红旅行车多装 4 件货，松蓝轿车速度更快。车辆各自保留车况。',
      [...options, back],
    )
  }
  function supply(id) {
    const s = b.shop
    show(
      '批发进货',
      wallet() +
        '\n每批 ' +
        lot(g) +
        ' 件　单价 ' +
        (id === 16 ? 1 : 2) +
        ' 元　每类上限 ' +
        s.level * 24,
      [
        ...goods.map((x, i) => [
          x + ' · 库存 ' + s.stock[i],
          () =>
            restock(g, i) ? supply(id) : notice('现金不足或货架放不下这一批。', () => supply(id)),
        ]),
        ['回店里', () => go(20)],
        back,
      ],
    )
  }
  function shop() {
    const s = b.shop
    if (!s)
      return show(
        '滨江小铺 · 招租',
        '接手价 38 元，带三样货各四份。每天 6–22 时店员看店，半小时来一拨顾客。你定主打、价格，补货、结账和扩店。\n' +
          wallet(),
        [
          [
            '接手小铺 · 38 元',
            () =>
              confirm(
                '滨江小铺',
                38,
                '买下经营权和首批货。早市可以低价补货。',
                () => openShop(g),
                shop,
              ),
          ],
          back,
        ],
      )
    const ops = []
    if (s.order) {
      const { id, item } = s.order
      ops.push([
        '交货给' + identity({ id }) + ' · ' + goods[item] + ' × 2',
        () => {
          const who = identity({ id })
          if (handOver(g))
            notice(
              who +
                '接过纸包。\n「' +
                [
                  '冻梨用凉水缓，冰壳一敲就掉。给你也留一个。',
                  '我家那两个小的放学了，正好一人一串！',
                  '往怀里一揣，走到车站还能喝上热乎的。',
                ][item] +
                '」\n' +
                s.last +
                '\n交情 ＋1。回店铺账本收款。',
              shop,
            )
        },
      ])
    } else if (friends(g) && s.orderDay !== today(g)) {
      ops.push([
        '街坊留货 · 选一位熟客',
        () =>
          show(
            '柜台下的纸包',
            '每天可交一单。留货时扣两件库存，送到柜台交货后收款。普通好友付 16 元，知己付 20 元。',
            [
              ...g.met
                .filter((id) => bond(g, id).points >= 5)
                .map((id) => [
                  identity({ id }) + ' · ' + goods[preference(id)] + ' × 2',
                  () => (reserve(g, id) ? shop() : notice('这份货不够了，补货后再试。', shop)),
                ]),
              ['返回小铺', shop],
            ],
          ),
      ])
    }
    if (s.receipts)
      ops.push([
        '收款 · ' + s.receipts + ' 元',
        () => {
          collectSales(g)
          shop()
        },
      ])
    ops.push(
      ['店内补货', () => supply(20)],
      ['去早市进货 · 半价', () => go(16)],
      [
        '定价 · 每件 ' + prices[s.price] + ' 元',
        () =>
          show('调整价格', '越便宜走量越快。好友、主打商品和当天热销品会提高成交机会。', [
            ...prices.map((p, i) => [
              '每件 ' + p + ' 元',
              () => {
                s.price = i
                shop()
              },
            ]),
            back,
          ]),
      ],
      [
        '换招牌 · ' + goods[s.brand],
        () =>
          show('主打商品', '主打品会影响客流和门口招牌。', [
            ...shopNames.map((v, i) => [
              v,
              () => {
                s.brand = i
                shop()
              },
            ]),
            back,
          ]),
      ],
    )
    if (s.level === 1)
      ops.push([
        '扩店 · 55 元',
        () => confirm('扩大店面', 55, '库存上限翻倍，每次多卖一件。', () => upgrade(g), shop),
      ])
    if (!g.inside)
      ops.push([
        '看店两小时',
        () => {
          const h = (hour(g) + 2) % 24
          waitUntil(g, h)
          shop()
        },
      ])
    show(
      shopNames[s.brand] + '　·　' + (s.level === 1 ? '小店' : '大店'),
      wallet() +
        '\n今日热销 · ' +
        goods[demand(g)] +
        '　营业 06–22 时\n' +
        goods.map((v, i) => v + ' ' + s.stock[i]).join('　') +
        '\n销售 ' +
        s.sales +
        ' 件 · 营业额 ' +
        s.total +
        ' 元 · 进货 ' +
        s.cost +
        ' 元\n' +
        (s.last ? '最近售出 ' + s.last : '还没有成交，试试降低价格。'),
      [...ops, back],
    )
  }
  function contacts() {
    show(
      '街坊通讯录',
      g.met.length
        ? '每天可打一次电话，送一份小礼物。熟人会透露口味，5 点成为好友能登门，9 点成为知己。'
        : '走到街坊身边按 Q 打招呼，记下第一位朋友。',
      [
        ...g.met.map((id) => [
          identity({ id }) +
            '　' +
            trade({ id })[0] +
            '　' +
            level(bond(g, id).points) +
            ' ' +
            bond(g, id).points,
          () => friend(id),
        ]),
        back,
      ],
    )
  }
  function friend(id) {
    const f = bond(g, id),
      name = identity({ id }),
      now = today(g)
    const plan = routine({ id }, g)
    const ops = []
    if (f.call !== now)
      ops.push([
        '打个电话',
        () => {
          connect(g, id, 'call')
          friend(id)
        },
      ])
    if (f.gift !== now)
      ops.push([
        '捎一份礼物 · 4 元',
        () =>
          show('给' + name + '捎点什么？', '喜欢的东西能多加一点交情。', [
            ...food.map((v, i) => [
              v,
              () =>
                connect(g, id, 'gift', i)
                  ? friend(id)
                  : notice('还差点钱，下回再送吧。', () => friend(id)),
            ]),
            back,
          ]),
      ])
    if (f.points >= 5 && homeRoom(g) && b.visitDay !== now)
      ops.push([
        '请到家里吃饭',
        () => {
          if (connect(g, id, 'invite')) message(name + ' 来串门了，走近聊聊吧。')
        },
      ])
    const s = b.shop,
      item = preference(id)
    if (s && f.points >= 5 && !s.order && s.orderDay !== now && s.stock[item] >= 2)
      ops.push([
        '给我留两份' + goods[item] + ' · 去店里交货',
        () => {
          if (reserve(g, id)) go(20)
        },
      ])
    const reply =
      f.gift === now
        ? f.present === item
          ? '还记得我爱吃' + food[item] + '，真有心！'
          : '礼物我收到了，下次别破费了。'
        : s?.order?.id === id
          ? '那两份' + goods[item] + '可得帮我留好。'
          : ''
    const words = reply || messages[id % 4][f.points >= 9 ? 2 : f.points >= 5 ? 1 : 0]
    show(
      name + ' · ' + level(f.points) + ' ' + f.points,
      '「' +
        words +
        '」\n' +
        (g.inside?.guest === id ? '正在你家做客' : plan.verb + ' · ' + buildings[plan.key].name) +
        '\n' +
        (f.points >= 3 ? '喜欢' + food[preference(id)] + '。' : '') +
        (f.points >= 9
          ? '知己礼已收到，绷带 ＋1，人缘 ＋2。'
          : f.points >= 5
            ? '每天在家可以招待一位好友，好友也会帮忙招揽生意。'
            : '交情满 5 点可以邀到家里。'),
      [...ops, ['通讯录', contacts], back],
    )
  }
  function skating() {
    if (!frozen(g))
      return show('江畔冰场', '开江了，冰场冬季再开放。', [
        ['去码头坐船', () => year().go(21, 'boat')],
        ['去钓鱼', () => year().go(21, 'fish')],
        back,
      ])
    if (g.inside) return notice('先出门，到江面上试试。')
    show(
      '松花江 · 冰上绕旗',
      '依次滑过七面冰旗。穿过第一面开始计时，14 秒内奖 35 元，完赛奖 24 元，每天领一次。用摇杆、方向键或点上方提示逐旗滑行。\n个人纪录　' +
        (b.best ? b.best + ' 秒' : '暂无'),
      [
        [
          '穿冰鞋 · 去起点',
          () => {
            if (g.drive && !changeSeat(g)) return message('靠边下车再试试')
            if (startRace(g)) travel({ ...gates[0], gate: true })
          },
        ],
        ['打雪仗', () => year().game('snow')],
        back,
      ],
    )
  }
  return { hub, go, visit, contacts, friend, garage, front }
}
