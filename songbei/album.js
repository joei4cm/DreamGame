import { pins } from './addresses.js'
import {
  tracks,
  byKey,
  done,
  available,
  closeTo,
  venueFor,
  extra,
  selectPath,
  page,
  ending,
  settleNight,
  collect,
  wages,
  programme,
  gridStart,
  toggle,
  score,
  solve,
  postcard,
} from './night.js'
import { play, showCard } from './concert.js'

const art = {
  tape: '<rect x="5" y="14" width="54" height="37" rx="4"/><path d="M13 51l4-9h30l4 9M21 28h22"/><circle cx="19" cy="28" r="6"/><circle cx="45" cy="28" r="6"/>',
  star: '<path d="M32 4l8 18 20 2-15 14 4 20-17-10-17 10 4-20L4 24l20-2Z"/><circle cx="32" cy="32" r="4"/>',
  bowl: '<path d="M5 30h54Q55 51 32 51T5 30ZM21 55h22M18 20c8-8-6-9 2-15M31 22c9-9-7-8 1-19M44 20c8-8-6-9 2-15M10 37h44"/>',
  paper:
    '<path d="M6 13h44v37q0 6 6 6H11q-5 0-5-6zM50 21h8v29q0 6-4 6M14 22h26M14 29h12v13H14zM33 30h9m-9 6h9m-9 6h9M14 48h28"/>',
  ticket:
    '<path d="M5 14h54v12a6 6 0 0 0 0 12v12H5V38a6 6 0 0 0 0-12zM42 14v5m0 7v4m0 5v4m0 6v5M14 25h18m-18 8h11m-11 7h18"/>',
}
const icon = (t) => '<svg aria-hidden="true" viewBox="0 0 64 64">' + art[t.icon] + '</svg>'
const roleHint = [
  {
    song: '值班簿里记过这通无声电话。',
    lamp: '巡夜时你见过总站的长队。',
    table: '你想起一张老出警单，送医人没留姓名。',
    print: '陈所长一直留着当年的失物簿。',
    train: '钥匙上的编号和火车站寄存箱一致。',
  },
  {
    song: '你的出租车上也有一台双卡录音机。',
    lamp: '你常在修车铺打烊后才收车。',
    table: '你送过那位没赶上饭的客人，她付完钱就往急诊跑。',
    print: '后座的旧报纸上，能看见那只手的袖口。',
    train: '胡姐开过那年最后一班车。',
  },
  {
    song: '轴还转得动，断掉的只有录音。',
    lamp: '看接头就知道，拨一次开关，左右也会跟着变。',
    table: '你见过那种十字，就刻在厂里的急救箱上。',
    print: '那只手没有茧。她没上过车床。',
    train: '四个铜轮都磨出了印，前两位磨得一样深。',
  },
]
const names = ['1', '2', '3', '5', '6']
export function album(g, { popup, stop, navigate, dialog, persist, shoot }) {
  const n = g.night

  function screen(title, body, options, type = '') {
    stop()
    popup(title, body, options)
    dialog.classList.add('album')
    if (type) dialog.classList.add(type)
    return [...dialog.querySelectorAll('div button')]
  }
  const home = ['返回磁带盒', () => open()]
  function blocked() {
    if (available(g)) return false
    screen(
      '稍后再听',
      g.inside ? '先回到街上，再去找故事里的人。' : '先处理眼前的警情，磁带会替你留着。',
      [home],
    )
    return true
  }
  function go(id) {
    if (blocked()) return
    n.focus = id
    if (closeTo(g, id)) return visit(id)
    navigate({ ...pins[venueFor(g, id)], nightId: id })
  }
  function open() {
    const count = done(g).length
    const buttons = screen(
      '最后一盘磁带',
      '松 北 夜 话　 /　珍藏 ' + count + ' · 5',
      [
        ...tracks.map((t) => [t.name, () => visit(t.id)]),
        [
          count >= 3
            ? '工人文化宫　·　' + (n.show != null ? '再演一场' : '解锁返场')
            : '集齐三件纪念物　·　解锁返场',
          () => visit('show'),
        ],
        ...(shoot ? [['街头相机　·　冲印与投稿', shoot]] : []),
        ...(n.tune.length ? [['随身听　·　即兴录音', () => consoleFor(byKey.song, true)]] : []),
        ...(n.show != null ? [['我的雪夜明信片', () => showCard(g, dialog, popup, open)]] : []),
        ...(n.focus
          ? [
              [
                '取消带路，保留所有进度',
                () => {
                  n.focus = null
                },
              ],
            ]
          : []),
      ],
      'album-home',
    )
    tracks.forEach((t, i) => {
      const b = buttons[i],
        p = page(g, t.id),
        end = t.ends[p?.end]
      const status = end ? '已收录' : n.focus === t.id ? '带路中' : p ? '待续' : '未听'
      b.innerHTML = icon(t) + '<span>' + t.name + '<em></em></span><small>' + status + '</small>'
      b.querySelector('em').textContent = end
        ? end[1] + '　·　' + pins[venueFor(g, t.id)].name
        : p
          ? pins[venueFor(g, t.id)].name + '　·　' + t.paths[p.path][0]
          : t.pitch
      if (end) b.classList.add('recorded')
    })
    buttons[tracks.length].disabled = count < 3
  }
  function visit(id) {
    if (id === 'show') return stage()
    const t = byKey[id],
      p = page(g, id),
      end = t.ends[p?.end],
      site = pins[venueFor(g, id)].name
    const near = closeTo(g, id)
    const travel = ['去' + site + '　↗', () => go(id)]
    const intro = site + '　·　' + t.voice + '\n\n' + t.intro
    if (end) {
      if (near && n.focus === id) n.focus = null
      const paid = p.paid === Math.floor(g.minutes / 1440)
      const amount = wages(g, id)
      const actions = []
      if (!near) actions.push(travel)
      if (amount && near)
        actions.push([
          paid ? '今天已结账' : '收摊结账　＋' + amount + ' 元',
          () => {
            collect(g, id)
            visit(id)
          },
        ])
      if (near && (id === 'song' || (id === 'train' && p.end === 2)))
        actions.push([
          '点播　·　最后一盘磁带',
          () => {
            play(n.tune, true)
            visit(id)
          },
        ])
      if (id === 'song') actions.push(['换一段自己的旋律', () => consoleFor(t, true)])
      const buttons = screen(
        end[1],
        t.name + '　 /　' + end[0] + '\n\n' + end[2] + '\n\n' + end[3],
        [...actions, home],
      )
      if (amount && near && paid) buttons[0].disabled = true
      return
    }
    if (!near)
      return screen(
        t.name,
        p
          ? t.paths[p.path][0] + '\n\n' + t.pitch + '\n线索在' + site + '，随时可以回来继续。'
          : t.pitch + '\n\n' + site + '门口　·　' + t.voice,
        [travel, home],
      )
    if (!p)
      return screen(t.name, intro + '\n\n' + roleHint[g.role][t.id], [
        ...t.paths.map(([label], i) => [
          label,
          () => {
            if (selectPath(g, id, i)) go(id)
          },
        ]),
        home,
      ])
    const text = t.paths[p.path][2]
    if (!p.solved)
      return screen(site, text, [
        [
          { tape: '接上断掉的曲子', grid: '试接旧灯板', dial: '试开四位密码锁' }[t.task],
          () => consoleFor(t),
        ],
        home,
      ])
    const lock =
      t.extra && !extra(g, t) && ending(g, t.extra[0]) == null
        ? '\n\n还有一种可能，需要「' + t.extra[2] + '」。可以先留着。'
        : ''
    const body =
      {
        tape: '转轴沙沙地转了起来。现在，谁来听这首歌？',
        grid: '灯丝亮了，五个名字在雪上投出细长的影子。',
        dial: '箱子里是一叠寄不出去的车票。最上头的一张，日期是今天。',
      }[t.task] || text
    screen(t.name, body + lock + '\n\n选定后将写进这位角色的结局。', [
      ...t.ends
        .filter((e, i) => i !== 2 || extra(g, t))
        .map((e, i) => [
          e[0] + '　↗',
          () => {
            screen(e[1], e[3] + '\n收入 ＋' + e[4] + ' 元　人缘 ＋' + e[5], [
              [
                '就这么办',
                () => {
                  if (!settleNight(g, id, i)) return open()
                  play([0, 2, 3, 4])
                  screen(e[1], e[2] + '\n\n' + e[3], [
                    ...(done(g).length >= 3 ? [['去文化宫返场', () => go('show')]] : []),
                    ['看看街上的变化', () => go(id)],
                    home,
                  ])
                },
              ],
              ['再想想', () => visit(id)],
              home,
            ])
          },
        ]),
      home,
    ])
  }
  function stage() {
    if (done(g).length < 3) return open()
    if (!closeTo(g, 'show'))
      return screen(
        '夜班返场',
        '老周把三角架摆在文化宫门口。三件纪念物，就是一张入场券。\n\n' +
          done(g)
            .map((t) => t.ends[ending(g, t.id)][1])
            .join('　·　'),
        [['去工人文化宫　↗', () => go('show')], home],
      )
    function start(mode) {
      if (!programme(g, mode)) return
      showCard(g, dialog, popup, open)
    }
    screen(
      postcard(g)[0],
      '老周问，今晚你想留下一段声音，还是一张照片？\n\n' +
        (done(g).length === 5 ? '所有人都到了。' : '随时可以带更多纪念物回来。'),
      [
        ['开一场雪地音乐会', () => start(0)],
        ['拍一张街坊大合影', () => start(1)],
        ...(n.show != null ? [['看明信片', () => showCard(g, dialog, popup, open)]] : []),
        home,
      ],
    )
  }
  function consoleFor(t, free = false) {
    const task = t.task
    const labels = { tape: '双卡录音机', grid: '旧厂灯板', dial: '寄存箱 · 先时后分' }
    const info = {
      tape: free ? '选八个音，录成自己的磁带。' : '照着 1 3 5 3 弹前四拍，后四拍你来写。',
      grid: '按下开关会反转自己和相邻的灯。把五盏全点亮。',
      dial: t.paths[page(g, t.id).path][2],
    }
    screen(labels[task], info[task], [
      [free ? '回到磁带盒' : '回到故事', () => (free ? open() : visit(t.id))],
    ])
    const panel = document.createElement('fieldset')
    panel.className = 'machine ' + task
    dialog.querySelector('p').after(panel)
    const panelButton = (str, fn) => {
      const b = document.createElement('button')
      b.textContent = str
      b.onclick = fn
      panel.append(b)
      return b
    }
    const out = document.createElement('strong')
    out.setAttribute('aria-live', 'polite')
    panel.append(out)
    function finish(input) {
      if (free) n.tune = [...input]
      else if (!solve(g, t.id, input)) return
      persist()
      dialog.close()
      if (free) open()
      else visit(t.id)
    }
    if (task === 'grid') {
      let state = gridStart
      function render() {
        keys.forEach((b, i) => b.setAttribute('aria-pressed', !!(state & (1 << i))))
        out.textContent = keys.map((_, i) => (state & (1 << i) ? '●' : '○')).join('   ')
        submit.disabled = state !== 31
      }
      const keys = names.map((_, i) =>
        panelButton(i + 1, () => {
          state = toggle(state, i)
          play([i])
          render()
        }),
      )
      const submit = panelButton('合闸送电', () => finish(state))
      panelButton('复位', () => {
        state = gridStart
        render()
      })
      render()
    } else if (task === 'dial') {
      let value = ''
      const draw = () => (out.textContent = value.padEnd(4, '–').split('').join(' '))
      for (let i = 1; i <= 10; i++)
        panelButton(i % 10, () => {
          play([i % 5])
          if (value.length === 4) value = ''
          value += i % 10
          draw()
          if (value === '0007') finish(value)
          else if (value.length === 4) out.textContent = value + ' · 再试一次'
        })
      panelButton('清空', () => {
        value = ''
        draw()
      })
      draw()
    } else {
      let seq = []
      const draw = () => {
        out.textContent = Array.from({ length: 8 }, (_, i) => names[seq[i]] || '·').join(' ')
        submit.disabled = seq.length !== 8
      }
      names.forEach((v, i) =>
        panelButton(v, () => {
          if (seq.length >= 8) return
          if (!free && seq.length < 4 && i !== score[seq.length]) {
            out.textContent = '这一拍应当弹 ' + names[score[seq.length]]
            return
          }
          play([i])
          seq.push(i)
          draw()
        }),
      )
      const submit = panelButton('录下这八拍', () => {
        play(seq)
        finish(seq)
      })
      panelButton('退一拍', () => {
        seq.pop()
        draw()
      })
      panelButton('试听', () => play(seq.length ? seq : free ? n.tune : score))
      draw()
    }
  }
  return { open, visit, go }
}
