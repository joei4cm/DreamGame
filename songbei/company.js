import { residents, history, day, tension, ties, gathering, exchange } from './residents.js'
import { trade } from './life.js'
import { photo, face } from './portraits.js'
import { bond, level, homeRoom, at, food, preference } from './living.js'
import { pins, buildings } from './addresses.js'
import { routine } from './clock.js'
import {
  joinTalk,
  apologize,
  listen,
  introduce,
  confess,
  part,
  barrier,
  couple,
  places,
  dateTogether,
  ready,
  wedding,
  married,
  ceremonies,
  childNames,
  adopt,
  familyTime,
  evenings,
} from './family.js'

export function company(g, { show, dialog, friend, hub, travel, go, services }) {
  const b = g.block
  const back = ['返回生活簿', hub]
  const figure = (html) => {
    const pic = document.createElement('figure')
    pic.className = 'replay print'
    pic.innerHTML = html
    dialog.querySelector('p').before(pic)
  }
  function view(title, words, ops, id, pair = false) {
    show(title, words, ops, 'people')
    if (id != null) figure(photo(g, id, pair))
  }
  function card(id) {
    const p = residents[id],
      f = bond(g, id),
      h = history(g, id),
      plan = routine({ id }, g)
    const partner = couple(g, id),
      points = f.points
    const text = h.upset || h.log[0]?.text || trade({ id })[1]
    const name = partner ? (married(g) ? '爱人' : '恋人') : level(points)
    const where =
      g.inside?.guest === id ? '在你家做客' : plan.verb + ' · ' + buildings[plan.key].name
    const ops = []
    if (h.upset)
      ops.push([
        '认真道歉 · 承担责任',
        () => {
          apologize(g, id)
          card(id)
        },
      ])
    else {
      if (points >= 2 && f.choice == null)
        ops.push([
          '听听心里话',
          () =>
            view(
              p.name + '的心事',
              p.home + '\n「' + p.question + '」',
              p.choices
                .map((a, j) => [
                  a,
                  () => {
                    listen(g, id, j)
                    card(id)
                  },
                ])
                .concat([['先想想', () => card(id)]]),
              id,
            ),
        ])
      if (partner) ops.push(['我们俩 · ' + (married(g) ? '家庭相册' : '去约会'), family])
      else if (!b.family) {
        const reason = barrier(g, id)
        if (!reason)
          ops.push([
            '说出心意',
            () =>
              view(
                '把话说给你听',
                '「跟你在一起的日子，我总舍不得翻日历。」\n要和' + p.name + '开始恋爱吗？',
                [
                  [
                    '我想和你在一起',
                    () => {
                      if (confess(g, id)) return family()
                      card(id)
                    },
                  ],
                  ['继续做朋友', () => card(id)],
                ],
                id,
              ),
          ])
      }
      ops.push(...services(id))
    }
    const hint =
      points < 2
        ? '打电话或赴约，让对方愿意说说心事。'
        : !b.family && !h.upset
          ? barrier(g, id)
          : ''
    const place = gathering(g, id)
    if (place) ops.push(['听听他们在聊什么', () => pairTalk(place)])
    ops.push(['亲友与记忆 · ' + h.log.length + ' 件事', () => memories(id)], ['通讯录', contacts])
    view(
      p.name + ' · ' + name + ' ' + points,
      trade({ id })[0] +
        ' · ' +
        p.age +
        ' 岁　' +
        p.trait +
        '\n' +
        where +
        '\n「' +
        text +
        '」' +
        (points >= 3
          ? '\n喜欢' + food[preference(id)] + '，想和你去' + places[p.taste][1] + '。'
          : '') +
        (hint ? '\n' + hint : ''),
      ops,
      id,
    )
  }
  function connections(id, via) {
    if (g.met.includes(id)) return friend(id)
    const p = residents[id]
    view(
      p.name + ' · ' + trade({ id })[0],
      p.trait + '。' + p.home,
      [
        [
          via != null ? '请' + residents[via].name + '引荐' : '在街坊联欢会上认识',
          () => {
            if (introduce(g, id, via)) friend(id)
            else contacts()
          },
        ],
        ['返回通讯录', contacts],
      ],
      id,
    )
  }
  function memories(id) {
    const p = residents[id],
      f = bond(g, id),
      h = history(g, id)
    const links = [p.kin, p.pal].map((k, i) => [
      (i ? '老朋友' : '表亲') + ' · ' + residents[k].name + '　往来 ' + ties(g, id, k) + ' 次',
      () => connections(k, id),
    ])
    const lines = h.log.map((m) => '第 ' + (m.day + 1) + ' 天　' + m.text)
    view(
      p.name + '的记事本',
      p.home +
        (f.ending ? '\n那年心愿 · ' + f.ending : '') +
        '\n\n' +
        (lines.join('\n') || '下次见面再多聊几句吧。'),
      [...links, ['回去聊聊', () => friend(id)]],
    )
  }
  function pairTalk(m) {
    const a = residents[m.a],
      c = residents[m.b],
      lines = exchange(g, m)
    view(
      a.name + '和' + c.name,
      m.what + '\n' + a.name + '「' + lines[0] + '」\n' + c.name + '「' + lines[1] + '」',
      [
        ...(g.block.joined === Math.floor(g.minutes / 60)
          ? []
          : [
              [
                at(g, m.place) ? '一起加入他们' : '去' + pins[m.place].name + '加入他们',
                () => {
                  if (!at(g, m.place))
                    return travel({
                      ...pins[m.place],
                      id: m.place,
                      activity: 'join',
                      personId: m.a,
                      slotHour: Math.floor(g.minutes / 60),
                    })
                  if (joinTalk(g, m))
                    view('三个人的回忆', '你们仨' + m.what + '。两位街坊交情各加一点。', [
                      ['翻翻街坊小报', paper],
                      ['通讯录', contacts],
                    ])
                  else view('先等一等', '有心结还没解开，先找对方聊一聊。', [['通讯录', contacts]])
                },
              ],
            ]),
        ...[a, c].map((p) => [
          (g.met.includes(p.id) ? '聊聊 · ' : '认识一下 · ') + p.name,
          () => connections(p.id),
        ]),
        ['接着读', paper],
      ],
    )
    figure(
      '<svg viewBox="0 0 240 96"><rect width="240" height="96" fill="#356362"/>' +
        face(a.id, 25, 2) +
        face(c.id, 135, 2) +
        '</svg>',
    )
  }
  function paper() {
    const latest = b.paper.map((p) => '第 ' + (p.day + 1) + ' 天　' + p.text).join('\n')
    const seen = new Set()
    const live = residents
      .map((p) => gathering(g, p.id))
      .filter((m) => m && !seen.has(m.a) && seen.add(m.a))
    view('街坊小报', latest || '街坊们每天十点、十五点、二十点相约见面。', [
      ...live.map((m) => [
        '听听 · ' + residents[m.a].name + '和' + residents[m.b].name,
        () => pairTalk(m),
      ]),
      ['通讯录', contacts],
      back,
    ])
  }
  function contacts(page = 0) {
    const ids = [...g.met, ...residents.map((p) => p.id).filter((i) => !g.met.includes(i))]
    const list = ids.slice(page * 8, page * 8 + 8)
    const ops = list.map((id) => [
      residents[id].name +
        ' · ' +
        (g.met.includes(id) ? level(bond(g, id).points) : trade({ id })[0]),
      () => connections(id),
    ])
    show(
      '街坊通讯录',
      '认识 ' +
        g.met.length +
        ' / 36　　联欢会 · 第 ' +
        (page + 1) +
        ' 页\n选名字结识新街坊，点亲友与记忆查阅往事。',
      [
        ...ops,
        ['上一页', () => contacts((page + 4) % 5)],
        ['下一页', () => contacts((page + 1) % 5)],
        ['街坊小报', paper],
        [b.family ? '我们一家' : '生活簿', b.family ? family : hub],
      ],
      'directory',
    )
    list.forEach((id, j) => {
      const svg = '<svg viewBox="0 0 80 94" aria-hidden="true">' + face(id) + '</svg>'
      dialog.querySelectorAll('div button')[j].insertAdjacentHTML('afterbegin', svg)
    })
  }
  function dates() {
    const f = b.family,
      p = residents[f.id]
    const order = places
      .map((_, i) => i)
      .sort((a, b) => Number(b === p.taste) - Number(a === p.taste))
    view('今天去哪儿', '每天可以约会一次。走到目的地后，一起决定怎么度过这段时间。', [
      ...order.map((i) => [
        (i === p.taste ? '♥ ' : '') +
          places[i][1] +
          ' · ' +
          pins[places[i][0]].name +
          (f.dates.includes(i) ? '　✓' : ''),
        () => {
          const id = places[i][0]
          if (at(g, id)) return arrive(i)
          travel({ ...pins[id], id, activity: 'date', outing: i, withId: f.id })
        },
      ]),
      ['返回', family],
    ])
  }
  function arrive(i) {
    const f = b.family,
      q = places[i]
    if (!f || !q || !at(g, q[0]) || f.last === day(g)) return hub()
    view(
      q[1],
      q[2],
      q
        .slice(3, 5)
        .map((v, j) => [
          v,
          () => {
            const line = dateTogether(g, i, j)
            if (!line) return family()
            view(
              residents[f.id].name + '说',
              '「' + line + '」',
              [['记住这一天', family]],
              f.id,
              true,
            )
          },
        ])
        .concat([['下次再来', family]]),
      f.id,
      true,
    )
  }
  function propose() {
    const f = b.family
    view(
      '家里的喜事',
      '「想在回家的路上，天天有人跟我分一半烤地瓜。你愿意吗？」\n选择婚礼后将永久成家，保留各自的工作。',
      [
        ...ceremonies.map((v, i) => [
          v,
          () =>
            view(
              '与' + residents[f.id].name + '成家？',
              v + ' · 亲友们已经剪好了一对红双喜。',
              [
                [
                  '确认结婚',
                  () => {
                    const answer = wedding(g, i)
                    if (!answer) return family()
                    view(
                      '新婚志喜',
                      answer +
                        '\n' +
                        f.album[0] +
                        '\n' +
                        residents[residents[f.id].kin].name +
                        '把红双喜贴在了窗上。',
                      [['翻开家庭相册', family]],
                      f.id,
                      true,
                    )
                  },
                ],
                ['再想想', family],
              ],
              f.id,
              true,
            ),
        ]),
        ['先不着急', family],
      ],
      f.id,
      true,
    )
  }
  function adoption() {
    view('一起迎接新家人', '两个人商量好了，愿意长久照顾一个孩子。给孩子挑个小名吧。', [
      ...childNames.map((name, i) => [
        '小名 · ' + name,
        () =>
          view('欢迎' + name + '回家？', '收养后，孩子会跟你们一起生活，搬家也一起走。', [
            [
              '确认收养',
              () => {
                adopt(g, i)
                family()
              },
            ],
            ['再商量商量', family],
          ]),
      ]),
      ['先过二人世界', family],
    ])
  }
  function family() {
    const f = b.family
    if (!f) return contacts()
    const p = residents[f.id],
      c = f.child,
      home = homeRoom(g),
      mar = married(g)
    const ops = [],
      today = day(g)
    const info = [
      p.name + '与你相伴 ' + (today - f.since + 1) + ' 天　交情 ' + bond(g, f.id).points,
    ]
    if (tension(g, f.id) || history(g, f.id).cool >= today)
      info.push(tension(g, f.id) ? '心里还有疙瘩，先聊聊吧。' : '今天先缓一缓，明天再约。')
    else {
      if (mar) {
        info.push(
          c
            ? c.name + ' · 一起读书 ' + c.books + ' 次，唱歌 ' + c.music + ' 次'
            : ceremonies[f.ceremony] + ' · 两人之家',
        )
        if (home && f.evening !== today)
          ops.push([
            '一家人过日子',
            () =>
              view(
                '围坐在灯下',
                '一天一件小事，记进家庭相册。',
                [
                  ...evenings.map((v, i) => [
                    v + (i === 0 ? ' · 回满健康' : ''),
                    () => {
                      familyTime(g, i)
                      family()
                    },
                  ]),
                  ['改天', family],
                ],
                f.id,
                true,
              ),
          ])
        if (!c && home && today > f.married) ops.push(['商量收养孩子', adoption])
        if (!home) ops.push(['回家团聚', () => go(b.home)])
        if (!c && today === f.married) info.push('明天回家可以商量收养孩子。')
        if (f.evening === today) info.push('今天的家常已记下，明天再聚。')
      } else if (ready(g)) {
        ops.push(home ? ['向' + p.name + '求婚', propose] : ['回家准备求婚', () => go(b.home)])
      } else info.push('一起去过 ' + f.dates.length + ' / 2 个地方，交情满 9 点后回家求婚。')
      if (f.last !== today) ops.push(['两个人去约会', dates])
      else info.push('今日已经约会，明天再出发。')
    }
    if (home) ops.push(['回家菜单 · 睡觉与装修', () => go(b.home)])
    ops.push(['和' + p.name + '聊聊', () => friend(f.id)])
    if (!mar)
      ops.push([
        '谈谈分开',
        () =>
          view('要分开吗？', '保留过去的回忆和交情。', [
            [
              '决定分手',
              () => {
                part(g)
                contacts()
              },
            ],
            ['继续在一起', family],
          ]),
      ])
    const log = mar ? f.album : history(g, f.id).log.map((m) => m.text)
    view(
      mar ? '家庭相册' : '恋爱手记',
      info.join('\n') + '\n\n' + log.slice(0, 2).join('\n'),
      [
        ...ops,
        ...(log.length > 2
          ? [
              [
                '翻看往事',
                () => view('一起走过的日子', log.join('\n'), [['返回', family]], f.id, true),
              ],
            ]
          : []),
        back,
      ],
      f.id,
      true,
    )
  }
  function greetFamily(kin) {
    const f = b.family,
      c = f.child
    const words = kin.child
      ? c.books > c.music
        ? '咱们给小人书画个新结尾吧，我想让小船开回家。'
        : c.music
          ? '我会唱第一句了！你唱第二句，咱们轮着来。'
          : '我们今天做什么？我把小板凳搬好了。'
      : history(g, f.id).upset ||
        (f.evening === day(g) ? '今天这件事得记下来。' + f.album[0] : bond(g, f.id).ending)
    view(
      kin.name + '在家',
      '「' + words + '」',
      [
        ['一起坐坐 · 家庭相册', family],
        ['看看家里', () => go(b.home)],
        ...(!kin.child ? [['聊聊近况', () => friend(f.id)]] : []),
      ],
      f.id,
      true,
    )
  }
  return { card, contacts, paper, arrive, family, pairTalk, greetFamily }
}
