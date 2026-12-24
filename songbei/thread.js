// Every chapter retains its own save. Only the new projection and testimony
// choices live here, so old games can bring their original consequences.
import { platformCase, newRun, deposit } from './platform.js'
import { pins } from './addresses.js'
import { news, note } from './residents.js'
import lines from './voices.json' with { type: 'json' }

const chapters = ['noir', 'series', 'echo']
const names = ['静音的夜班', '底片上的第九人', '空号来电']
const records = ['shift', 'film', 'wire']
const outcomes = [
  '更正启事刊登了扳道工的名字。小周第一次用本名领了工资。',
  '晚报隐去了证人的脸。扳道工恢复了名誉。',
  '站里收到一份匿名底账。案子重开，证人席还是空的。',
]
const cues = ['夜班带 · 断电后的两声铃', '底片 · 00:15 回头的人', '转接单 · 00:17 的电话']
export const title = '两声短铃'
export const solved = (g) => chapters.filter((k) => g[k]?.end != null).length
export const canTestify = (g) => g.noir.end !== 3 && !g.series.sold && g.series.end !== 1
export function threadTarget(g) {
  if (
    (!g.thread?.atStation && (!g.thread?.travel || g.thread.end != null)) ||
    g.heat ||
    g.inside ||
    g.block.boat ||
    g.block.race ||
    g.circuit ||
    g.streetJobs?.active ||
    ['act', 'chase'].includes(g.duty?.phase)
  )
    return null
  const { x, z, frontX, name } = pins[g.thread.atStation ? 5 : 0]
  const point = g.thread.atStation && (g.thread.retake || g.thread.station)?.resume
  return {
    x: point?.x ?? x,
    z: point?.z ?? z,
    frontX: point?.x ?? frontX,
    name,
    task: g.thread.atStation ? '搜查' : '放映室',
    story: true,
    thread: true,
  }
}
export function threadNear(g) {
  const p = threadTarget(g)
  return !!p && Math.hypot(g.x - p.x, g.z - p.z) < 6.2
}
export function threadBoard(
  g,
  {
    stop,
    popup,
    navigate,
    message,
    interview,
    open,
    evidence,
    desk,
    trail,
    onStreet,
    raid,
    exhibits,
    shelve,
    illustrate = () => {},
  },
) {
  if (g.inside) return message('请先出门。')
  if (g.heat || g.block.boat || g.block.race || g.circuit || ['act', 'chase'].includes(g.duty?.phase))
    return message('先结束竞速或警情再接活。')
  if (g.streetJobs?.active) return message('先在传呼台搁置城外委托。')
  stop()
  const t = (g.thread ??= { errors: 0, step: 0 })
  const count = solved(g)
  const ended = (i) => g[chapters[i]]?.end != null
  const scene = (id, heading, body, choices = [], mood = 5) => {
    const [actor, line] = lines[id]
    popup(heading, [line, body].filter(Boolean).join('\n'), choices)
    interview(actor, mood, id)
  }
  const recap = () =>
    scene(
      ['public', 'sealed', 'denied'][t.end],
      title,
      outcomes[t.end] + '\n' + t.reward,
      visits(),
      t.end === 2 ? 4 : 3,
    )
  function visits() {
    const entries = [[stationTitle(), visit]]
    if (raid) entries.push([t.second ? '重演 · 第二辆车' : '套牌疑云 · 第二辆车', raid])
    if (onStreet && t.station?.phase === 'done')
      entries.push([t.retake ? '继续重演' : '街头重演 · 保留原结局', () => visit(true)])
    return entries
  }
  function stationTitle() {
    return t.station?.phase === 'done'
      ? '回看 · 两枚手印'
      : t.station
        ? '继续 · 站台追踪'
        : '查胶片的来路 · 站台追踪'
  }
  function leave() {
    t.atStation = false
    if (t.retake?.phase === 'done') delete t.retake
    if (t.end != null) return recap()
    ledger()
  }
  function visit(replay = false) {
    if (!replay && t.station?.phase === 'done') return investigate()
    if (chapters.some((k) => g[k] && g[k].end == null && !g[k].paused)) {
      return popup(title, '请先搁置正在调查的案件。', [['拼合案卷', leave]])
    }

    if (replay) t.retake ??= newRun()
    t.travel = false
    t.opened = true
    t.atStation = true
    if (threadNear(g)) return investigate()
    scene('station', '胶片的来路', '沿任务标记前往松北站。', [
      ['去车站搜查', () => navigate(threadTarget(g))],
      ['稍后调查', leave],
    ])
  }
  function investigate() {
    if (g.arms?.drawn) return message('有话好好说，先把家伙收起来。')
    const station = (t.atStation && t.retake) || (t.station ??= newRun())
    if (onStreet && (station.phase !== 'done' || station.inStreet)) return onStreet(leave, station)
    platformCase(station, { popup, scene, desk, trail, exhibits, exit: leave, shelve })
  }
  if (t.atStation) {
    if (onStreet && (t.retake || t.station)?.inStreet && !g.drive) return investigate()
    if (threadNear(g)) return investigate()
    return visit(!!t.retake)
  }
  if (t.end != null) return recap()
  function ledger() {
    const list = chapters.map((k, i) => [
      ended(i) ? '✓ ' + cues[i] : names[i] + ' ↗',
      ended(i) ? () => clue(i) : () => open[i](),
    ])
    if (!t.travel) list.unshift(...visits())
    if (count === 3) list.unshift(['去文化宫放映室', travel])
    const active = chapters.findIndex((k) => g[k] && !g[k].paused && g[k].end == null)
    if (active >= 0) list.unshift(['继续调查', () => open[active]()])
    popup(
      title + '　' + count + ' / 3',
      '三份案卷，一段无声的胶片。查完三案，带它去工人文化宫。' +
        (t.second?.proven && t.second.protect ? '\n司机辨认出了账本。放映会人缘 +3。' : ''),
      list,
    )
    illustrate(chapters.map((_, i) => ended(i)))
  }
  function clue(i) {
    const suffix = i === 2 && g.echo.end === 2 ? '铁盒已经丢了。小乔留了一张复写件。' : cues[i]
    scene(records[i], names[i], suffix, [['拼合案卷', ledger]])
  }
  function travel() {
    t.travel = true
    if (threadNear(g)) return project()
    navigate(threadTarget(g))
  }
  function finish(end) {
    if (t.end != null) return
    t.end = end
    t.travel = false
    const pay = [108, 84, 36][end],
      rep = [9, 7, 1][end] + (t.ticketRecorded ? 2 : 0) + (t.second?.proven && t.second.protect ? 3 : 0)
    g.cash += pay
    g.rep += rep
    t.reward = '¥' + pay + ' · 人缘 +' + rep
    news(g, outcomes[end])
    note(g, 1, title, outcomes[end])
    recap()
  }
  function project() {
    if (g.arms?.drawn) return message('有话好好说，先把家伙收起来。')
    if (t.station?.trust && !t.ticketRecorded)
      return scene('coda', '放映前 · 两枚手印', '卢师傅带来一张废票，和一份自愿签下的证词。', [
        [
          '接过证词',
          () => {
            deposit(g, t)
            project()
          },
        ],
      ])
    if (t.step === 0)
      return scene('stage', '工人文化宫 · 末场', '胶片最后一格，窗上的反光遮住了钟面。', [['放大反光', next]])
    if (t.step === 1)
      return scene('clock', '两块表', '一厂 00:15　·　车站 00:17\n两声短铃响起时，车站的分针该往哪边拨？', [
        ['拨慢两分钟', next],
        ['拨快两分钟', () => error('快表再拨快，误差会变成四分钟。')],
        ['保留原样', () => error('不校表，两声铃就对不上画面。')],
      ])
    if (t.step === 2)
      return scene('prologue', '无声的第九格', '倒放后，玻璃上映出小周的手正拽着一根绳子。', [
        ['他在操作报警开关', () => error('厂里的电闸已经拉了。')],
        ['他拉的是手动铃绳', next],
      ])
    if (t.step === 3)
      return scene(
        'reveal',
        '卢师傅 · 柜子的另一面',
        g.echo.end === 2
          ? '小周拿走了铁盒，段长只拿到空柜子的钥匙。'
          : g.echo.end === 0
            ? '民警守住了取件门。卢师傅没敢喊出小周的名字。'
            : '证词已经补签。卢师傅今天才肯说出接头人的名字。',
        [['请小周上台', next]],
        2,
      )
    if (t.step === 4)
      return scene(
        'truth',
        '小周 · 两声是平安',
        '两声短铃是父子约好的平安信号。那晚，小周用它叫醒了八个工友。',
        [['打开话筒', next]],
        2,
      )
    const trust = canTestify(g)
    scene(
      trust ? 'trust' : 'cold',
      '宋晓梅 · 最后一排',
      trust ? '小周同意出面。' : '旧案里泄露过证据，小周拒绝公开身份。',
      [
        ...(trust ? [['让小周自己署名', () => finish(0)]] : []),
        ['隐去证人，刊登更正', () => finish(1)],
        ['匿名寄回底账', () => finish(2)],
      ],
      trust ? 3 : 4,
    )
  }
  function next() {
    t.step++
    project()
  }
  function error(reason) {
    t.errors++
    popup('疑点未解', reason, [['重新核对', project]])
  }
  if (t.travel && threadNear(g)) return project()
  if (chapters.includes(evidence) && g[evidence]?.end != null) {
    t.opened = true
    return clue(chapters.indexOf(evidence))
  }
  if (!t.opened)
    return scene('opening', '序章 · 雪夜打车', '小乔把一卷没有声音的胶片搁在后座上。', [
      [stationTitle(), visit],
      ...(raid ? [['套牌疑云 · 第二辆车', raid]] : []),
      [
        '接过胶片',
        () => {
          t.opened = true
          ledger()
        },
      ],
    ])
  ledger()
}
