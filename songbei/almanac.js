import { pins, doorway } from './addresses.js'
import { changeSeat, waitUntil, restoreStreet } from './town.js'
import { clock } from './clock.js'
import { at, homeRoom } from './living.js'
import { identity } from './life.js'
import {
  days,
  page,
  invite,
  seasons,
  dayTitle,
  nextWeather,
  frozen,
  festival,
  board,
  moor,
  openWater,
  dateOf,
} from './seasons.js'
import { titles, letters, events, meet, outing, celebrate } from './outings.js'
import { playRound } from './riversports.js'

export function almanac(
  g,
  { popup, dialog, stop, navigate, enterDoor, leaveDoor, message, persist, life, face },
) {
  const b = g.block
  const show = (title, line, ops, extra) => {
    stop()
    popup(title, line, ops)
    dialog.classList.add('living', 'year')
    if (extra) dialog.classList.add(extra)
  }
  const back = ['返回节气簿', open]
  const status = () => dayTitle(g) + '　' + clock(g) + '　下段天气 · ' + nextWeather(g)
  const safe = () => !g.heat && !['act', 'chase'].includes(g.duty?.phase)
  function open() {
    if (!safe()) return message('先处理眼前的警情。')
    invite(g)
    const ops = [],
      i = b.invite
    if (i && i.day === dateOf(g))
      ops.push([
        (i.accepted ? '赴约' : '来电') + ' · ' + identity(i) + '约你' + titles[i.kind],
        invitation,
      ])
    if (festival(g))
      ops.push([
        events[page(g)][1] + (b.celebrated === dateOf(g) ? '　✓' : '　↗'),
        () => go(events[page(g)][0], 'festival'),
      ])
    if (b.boat) ops.push(['停船钓鱼', () => game('fish')], ['靠岸 · 回松花江码头', land])
    else if (frozen(g))
      ops.push(['去冰场滑冰', () => life().go(19)], ['打雪仗', () => go(19, 'snow')])
    else ops.push(['去码头坐船', () => go(21, 'boat')], ['江边钓鱼', () => go(21, 'fish')])
    ops.push(
      ['翻日历 · 换季与过节', calendar],
      [
        '往事 · 最近十条',
        () => show('四季剪贴簿', b.notes?.join('\n') || '赴一次约，或去江边玩一局吧。', [back]),
      ],
    )
    show(
      '松北节气簿',
      status() +
        '\n' +
        (i
          ? identity(i) + '「' + letters[i.kind] + '」'
          : frozen(g)
            ? '江封了。冰场借冰鞋，码头能看火车。'
            : openWater(g)
              ? '松花江已开航。雨天鱼更容易咬钩。'
              : '雷雨停航，请等到天气转好。'),
      ops,
    )
  }
  function calendar() {
    const ops = days.map((label, j) => {
      const gap = (j - page(g) + 16) % 16
      return [
        seasons[Math.floor(j / 4)] + ' · ' + label + (gap ? '' : '　今'),
        () => {
          if (!gap) return open()
          const hour = events[j] && j !== 8 ? 19 : 9
          show(
            '翻到' + label + '？',
            '向前 ' +
              gap +
              ' 天，到' +
              (hour === 9 ? '上午九点' : '晚上七点') +
              '。店铺会结账，今天的邀约和冰场计时将结束。',
            [
              [
                '确定等到' + label,
                () => {
                  if (g.inside) leaveDoor()
                  delete b.race
                  delete b.invite
                  waitUntil(g, hour, gap)
                  restoreStreet(g)
                  open()
                },
              ],
              ['再想想', calendar],
            ],
          )
        },
      ]
    })
    show('松北挂历', '一年 16 天，每季四天。选日子可以向前等候。', [...ops, back], 'pages')
  }
  function invitation() {
    const i = b.invite
    if (!i || i.day !== dateOf(g)) return open()
    const place = i.kind === 'visit' ? b.home : i.place
    i.place = place
    show(identity(i) + '的来电', letters[i.kind] + '\n今天午夜前 · ' + pins[place].name, [
      [
        i.accepted ? '继续赴约' : '答应并带路',
        () => {
          i.accepted = true
          go(place, i.kind, true)
        },
      ],
      [
        '稍后再去',
        () => {
          i.accepted = true
          message('约好了，点节气簿继续。')
        },
      ],
      [
        '今天不方便',
        () => {
          delete b.invite
          message('没事，咱改天再约。')
        },
      ],
    ])
  }
  function go(id, activity, date = false) {
    if (at(g, id)) return arrive({ id, activity, date })
    if (g.inside) leaveDoor()
    navigate({ ...pins[id], id, activity, date })
  }
  function arrive({ id, activity, date }) {
    if (!safe() || !at(g, id)) return message('走近约定地点再试。')
    if (date && (!b.invite || b.invite.day !== dateOf(g))) return open()
    if (activity === 'festival') {
      const e = events[page(g)]
      if (!e || e[0] !== id) return open()
      if (b.celebrated === dateOf(g)) return show(e[1], '今天的纪念已收入剪贴簿。', [back])
      return show(
        e[1],
        e[2],
        e[3].map((v, j) => [
          v,
          () => {
            if (!celebrate(g, j))
              return show('差一点', '换个答案再想想。', [
                ['再试一次', () => arrive({ id, activity })],
                back,
              ])
            message(v + ' · 人缘 ＋2，红包 12 元')
          },
        ]),
      )
    }
    if (activity === 'snow' || activity === 'fish') return game(activity)
    if (activity === 'boat') {
      if (g.inside) leaveDoor()
      if (!openWater(g)) return storm()
      if (g.drive && !changeSeat(g)) return message('找个能下车的地方。')
      if (!board(g)) return message('请靠近码头。')
      face()
      message('沿江行船 · 方向键或摇杆驾驶，按互动钓鱼')
      return
    }
    const i = b.invite
    if (!i) return open()
    const meal = activity === 'meal'
    show(
      identity(i) + '在等你',
      meal
        ? '热气腾腾的饺子端上来了。想吃什么馅的？'
        : '门外传来敲门声。糖饼还热着，给客人沏壶茶吧。',
      [
        ...(meal ? ['酸菜猪肉', '韭菜鸡蛋'] : ['开门迎客']).map((v) => [
          v,
          () => {
            if (!meal && !homeRoom(g)) {
              if (g.drive && !changeSeat(g)) return message('先靠边下车。')
              if (doorway(g)?.id !== id) return navigate({ ...pins[id], id, activity, date: true })
              enterDoor()
            }
            if (!meet(g, activity)) return message('今天的客人还在家里，稍后再约。')
            message(
              identity(i) + (meal ? '请你吃了' + v + '饺子' : '来串门了') + ' · 健康回满，交情 ＋2',
            )
          },
        ]),
        back,
      ],
    )
  }
  function storm() {
    show(
      '今日江况',
      frozen(g)
        ? '江面已经结冰，等开江再来。'
        : '雷雨停航，钓竿也要收起来。下段天气 · ' + nextWeather(g),
      [
        ...(frozen(g)
          ? []
          : [
              [
                '等到下一段天气',
                () => {
                  if (g.inside) leaveDoor()
                  waitUntil(g, ((Math.floor(g.minutes / 360) + 1) * 6) % 24)
                  open()
                },
              ],
            ]),
        back,
      ],
    )
  }
  function land() {
    stop()
    moor(g)
    restoreStreet(g)
    persist()
    message('船已靠岸。')
  }
  function game(kind) {
    const fish = kind === 'fish'
    if (!safe()) return
    if (fish && !openWater(g)) return storm()
    if (!fish && !frozen(g)) return open()
    if (!b.boat && !at(g, fish ? 21 : 19)) return go(fish ? 21 : 19, kind)
    const ops = (fish ? ['提竿'] : ['扔左边', '扔中间', '扔右边']).map((v) => [v, () => {}])
    show(
      b.invite?.accepted && b.invite.kind === kind
        ? '和' + identity(b.invite) + (fish ? '一起钓鱼' : '打雪仗')
        : fish
          ? '松花江 · 垂钓'
          : '冰场 · 雪仗',
      fish
        ? '指针进绿区时点提竿。越靠近中心，鱼越大。'
        : '看准露头的位置，点画面或按钮。八球中三球获胜。',
      ops,
      'sports',
    )
    playRound(g, dialog, kind, (score) => {
      const result = outing(g, kind, score)
      persist()
      show(result ? '满载而归' : '差一点', result || (fish ? '鱼溜回江里了。' : '再瞄准一点。'), [
        ['再来一局', () => game(kind)],
        back,
      ])
    })
  }
  return { open, game, arrive, land, invitation, go }
}
