import { pins } from './addresses.js'
import { news } from './residents.js'

export const echoTitle = '空号来电'
const stops = [9, 1, 5, 9]
const tasks = ['查拆线单', '比对母带', '核对分机', '重建来电']
const ends = [
  '铁盒里是当年的事故底账。卢师傅伸手取盒时，民警把那张转接单摊在他面前。小乔第一次听完父亲留给她的整句话，才按下停止键。',
  '小乔把原件送到派出所，自己留下那盘带子。卢师傅补签了事故证词。晚报上，当年的扳道工终于有了姓名。',
  '你独自把铁盒放进了柜子。背面的取件门轻轻一响，盒子没了。天亮后，小乔从家里的旧大衣里翻出了复写件。',
]
export const echoActive = (g) => !!g.echo && !g.echo.paused && g.echo.end == null
export function echoTarget(g) {
  if (
    !echoActive(g) ||
    g.heat ||
    g.inside ||
    g.circuit ||
    g.block.boat ||
    g.block.race ||
    ['act', 'chase'].includes(g.duty?.phase)
  )
    return null
  const s = g.echo
  const { x, z, frontX, name } = pins[stops[s.site]]
  return { x, z, frontX, name, story: true, echo: true, task: tasks[s.site] }
}
export function echoNear(g) {
  const p = echoTarget(g)
  return !!p && Math.hypot(p.x - g.x, p.z - g.z) < 6.2
}
// Both strips come from one noise pattern. Rotation is a displacement of the
// recording, never a random answer generated after the player's choice.
export function strips(s) {
  const master = [2, 7, 1, 4, 8, 3, 1, 5]
  const copy = master.map((_, i) => master[(i + s.offset) % 8])
  return [master, copy]
}
const facts = [
  '拆线单　17 号亭昨晚 22:00 已断线。总机的“17”只代表转接入口。',
  '母带　两段咳嗽连杂音都重合。原话是“小乔，一个人来，爸在站台等你”。',
  '值班簿　00:17 转接源是 317。317 归行李房，只有卢师傅领了钥匙。录像厅是 371。',
]
export function echoBoard(g, { popup, stop, message, navigate, stage = () => {} }) {
  let s = g.echo
  if (g.heat || g.circuit || g.block.boat || g.block.race || ['act', 'chase'].includes(g.duty?.phase))
    return message('先结束竞速或警情再接活。')
  if (g.inside) return message('请先出门。')
  if (
    g.streetJobs?.active ||
    (g.noir && !g.noir.paused && g.noir.end == null) ||
    (g.series && !g.series.paused && g.series.end == null)
  )
    return message('请先搁置当前调查或城外委托。')
  stop()
  function show(title, text, options = [], scene) {
    if (echoActive(g))
      options.push([
        '搁置来电调查',
        () => {
          s.paused = true
          message('线索已保存。')
        },
      ])
    popup(title, text, options)
    stage(scene, s)
  }
  const notes = () => facts.filter((_, i) => s.found.includes(i)).join('\n')
  const recap = () => show(echoTitle, ends[s.end] + '\n' + s.reward, [], [0, s.end === 2 ? 2 : 3])
  function finish(end) {
    if (s.end != null) return
    s.end = end
    const pay = [96, 68, 0][end],
      rep = [7, 5, -2][end]
    g.cash += pay
    g.rep += rep
    s.reward = '¥' + pay + ' · 人缘 ' + (rep > 0 ? '+' : '') + rep
    news(g, ends[end])
    recap()
  }
  function go(site) {
    s.site = site
    if (echoNear(g)) visit()
    else navigate(echoTarget(g))
  }
  function book() {
    const more = [1, 2].filter((n) => !s.found.includes(n))
    show(
      '来电案卷',
      notes(),
      more.length
        ? more.map((n) => [n === 1 ? '去红星录像厅' : '去火车站', () => go(n)])
        : [['回电话亭复盘', () => go(3)]],
      'file',
    )
  }
  function file(id) {
    if (!s.found.includes(id)) s.found.push(id)
    book()
  }
  if (s?.end != null) return recap()
  if (!s)
    return show(
      echoTitle,
      '昨夜 00:17，小乔接到一通电话。\n“把红铁盒放进车站十七号柜。一个人来。”\n“那是我爸的声音。他去年冬天就没了。”',
      [
        [
          '陪小乔查来电',
          () => {
            s = g.echo = { site: 0, found: [], offset: 2 + (Math.floor(g.minutes + g.role) % 5), errors: 0 }
            go(0)
          },
        ],
      ],
      [0, 2],
    )
  if (s.paused)
    return show(echoTitle, notes() || '线索已保存。', [
      [
        '继续调查',
        () => {
          s.paused = false
          go(s.site)
        },
      ],
    ])
  if (!echoNear(g))
    return show(
      echoTitle,
      notes() || '来电显示是 17 号公用电话。',
      [['继续带路', () => go(s.site)]],
      'file',
    )
  function tape() {
    const [a, b] = strips(s)
    const match = a.every((v, i) => v === b[i])
    const shift = (step) => {
      s.offset = (s.offset + step + 8) % 8
      tape()
    }
    show(
      '红星录像厅 · 双轨校音',
      match
        ? '两条声纹已对齐。连那声咳嗽后的断音都一样。'
        : '上轨是去年春晚的母带，下轨是来电。移动下轨，让两排峰谷重合。',
      [
        ...(match ? [['封存录音', () => file(1)]] : []),
        ['◀ 移一格', () => shift(1)],
        ['移一格 ▶', () => shift(-1)],
        ['试听双轨', tape],
      ],
      'tape',
    )
  }
  function station() {
    show(
      '火车站 · 卢师傅',
      '“电话线都剪了。你听见的肯定是录像厅放的带子。昨晚我在行李房，连门都没出。”',
      [
        [
          '翻看转接单',
          () =>
            show(
              '车站小总机',
              '00:17　317 → 17\n00:41　371 → 12\n行李房 317 · 卢师傅独自值夜\n录像厅 371 · 小孟留守',
              [
                [
                  '追问 317',
                  () =>
                    show(
                      '火车站 · 卢师傅',
                      '“317？那是我的分机。可要是胶带都能剪，单子上这几个字就不能改？”',
                      [['记下证词', () => file(2)]],
                      [2, 2],
                    ),
                ],
                ['追问 371', () => mistake('再看时间。第二通电话晚了二十四分钟。', station)],
              ],
              'file',
            ),
        ],
      ],
      [2, 4],
    )
  }
  function mistake(text, retry) {
    s.errors++
    show('疑点未解', text, [
      ['重新核对', retry],
      ['翻阅案卷', book],
    ])
  }
  function deduction() {
    show(
      '谁拨了电话？',
      notes(),
      [
        ['小孟', () => mistake('有母带不等于打了电话。看清分机号码。', deduction)],
        [
          '卢师傅',
          () =>
            show(
              '怎样证明声音来自旧录音？',
              '小乔握住听筒，等你把最后一处疑点讲清楚。',
              [
                ['电话亭已经拆线', () => mistake('拆线只能排除来电地点，不能证明声音是假的。', deduction)],
                ['两次咳嗽的底噪完全一致', reveal],
              ],
              [0, 5],
            ),
        ],
        ['有人在 17 号亭里', () => mistake('拆线后，来电只能经总机转接。', deduction)],
      ],
      'file',
    )
  }
  function reveal() {
    show(
      '铁盒背面',
      '“爸说过，那个扳道工没睡着。出事那天，是信号灯坏了。签了假证词的，正是卢师傅。”\n听筒里又传来两声短铃。',
      [
        ['请民警守住取件门', () => finish(0)],
        ['陪小乔递交原件', () => finish(1)],
        ['独自照做', () => finish(2)],
      ],
      [0, 5, true],
    )
  }
  function visit() {
    if (g.arms?.drawn) return message('有话好好说，先把家伙收起来。')
    if (s.found.includes(s.site)) return book()
    if (s.site === 0)
      return show(
        '17 号电话亭 · 小乔',
        '“听，两声短铃。我把电话接进录音机时，他咳了两下。爸生前在站里报幕，只有小孟给他录过像。”',
        [['掀开机盖查线路', () => show('剪断的铜线', facts[0], [['收好拆线单', () => file(0)]], 'file')]],
        [0, 2],
      )
    if (s.site === 1)
      return show(
        '红星录像厅 · 小孟',
        '“借带子的人说，想再听一回老爷子报幕。你看，原来那段的咳嗽声还在。”',
        [['比对两段录音', tape]],
        [1, 4],
      )
    if (s.site === 2) return station()
    deduction()
  }
  visit()
}
