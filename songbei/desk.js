import { files } from './cases.js'
import {
  chasing,
  file,
  scene,
  range,
  points,
  examine,
  exhibitName,
  note,
  missing,
  resolve,
  retry,
  lose,
  openCase,
  onSite,
} from './police.js'

const numbers = ['①', '②', '③', '甲', '乙', '车']
const drawings = {
  tape: '<rect x="8" y="8" width="94" height="56" rx="4"/><rect x="14" y="15" width="82" height="33" rx="2"/><circle cx="33" cy="31" r="12"/><circle cx="76" cy="31" r="12"/><path d="M33 22v18M24 31h18M76 22v18M67 31h18M19 56h71"/>',
  key: '<circle cx="28" cy="31" r="19"/><circle cx="24" cy="31" r="6"/><path d="M47 26h51v20h-9v-7h-7v9h-8V36H47M58 30h33"/>',
  wire: '<ellipse cx="46" cy="35" rx="34" ry="22"/><ellipse cx="46" cy="35" rx="28" ry="17"/><ellipse cx="46" cy="35" rx="22" ry="12"/><path d="M46 57h43l13-15M46 23l35-9h18"/>',
  case: '<rect x="9" y="20" width="91" height="42" rx="4"/><path d="M41 20V10h28v10M9 37h91M24 21v40M85 21v40"/><rect x="48" y="33" width="13" height="12"/>',
  watch:
    '<circle cx="55" cy="35" r="29"/><circle cx="55" cy="35" r="24"/><path d="M55 17v18l16 7M55 11v4M31 35h6M75 35h4M55 55v4"/>',
  paper:
    '<path d="M18 6h59l14 14v43H18zM77 6v14h14M28 19h35M28 28h51M28 37h32M28 46h30M28 54h20"/><circle cx="74" cy="47" r="11"/><path d="M66 46h16M73 39v16"/>',
  person:
    '<circle cx="55" cy="30" r="17"/><path d="M36 22q2-23 19-20q18-1 20 20zM21 66q4-20 24-20l10 11 10-11q19 0 24 20M48 29v2M62 29v2M50 38h10"/>',
}
export function desk(g, { popup, stop, navigate, seat, go, dialog }) {
  const d = g.duty,
    f = file(g)
  const show = (title, body, options, graphic) => {
    popup(title, body, options)
    dialog.classList.add('dossier')
    if (graphic)
      dialog
        .querySelector('p')
        .insertAdjacentHTML(
          'afterbegin',
          '<svg aria-hidden="true" viewBox="0 0 110 70">' + drawings[graphic] + '</svg>',
        )
  }
  const back = ['返回案卷', board]
  const numbered = (i) => numbers[i] + '　' + exhibitName(g, i)
  function list() {
    show(
      '松北分局 · 值班簿',
      '换案时保留各案的调查进度。已结案的卷宗可随时回看。',
      files.map((item, i) => [
        (i === d.id
          ? '当前'
          : g.records[i]?.closed
            ? '已结'
            : g.records[i]
              ? '在查'
              : item.car
                ? '追车'
                : '勘查') +
          '　0' +
          (i + 1) +
          '　' +
          item.title,
        () => {
          openCase(g, i)
          go()
        },
      ]),
    )
  }
  function board() {
    stop()
    const options = []
    if (d.closed) {
      return show(
        '结案 · ' + f.title,
        f.truth + '\n\n奖励 ' + d.reward + ' 元，人缘 +5。补查 ' + d.errors + ' 次。',
        [
          ['查看其他案件', list],
          ['翻阅证据', records],
        ],
      )
    }
    const urgent = chasing(g) || d.phase === 'act'
    let hint = missing(g) || '证据齐全，可以提交推断。'
    if (!g.heat && !g.inside) {
      if (d.phase === 'call') {
        options.push([
          f.car && !g.drive ? '驾驶警车出警' : '前往现场 · ' + scene(g).name,
          () => {
            d.pinned = true
            if (f.car && !g.drive && !seat())
              return navigate({ ...g.car, name: '警车', frontX: g.car.x })
            navigate({ ...scene(g), dispatch: true })
          },
        ])
      } else {
        if (d.phase === 'lost') {
          hint = '车辆跟丢了。追问一位现场证人后，可根据车牌重新布控。'
          if (d.asked.length)
            options.push([
              g.drive
                ? '按车牌重新布控'
                : range(g, g.car) <= 4
                  ? '上警车重新布控'
                  : '找到警车再布控',
              () => {
                if (!g.drive && !seat())
                  return navigate({ ...g.car, name: '警车', frontX: g.car.x })
                if (retry(g)) navigate({ ...scene(g), dispatch: true })
              },
            ])
        }
        if (chasing(g))
          hint =
            '驾驶警车靠近目标。点「鸣笛」并保持在 13 米内 1.8 秒。可手动驾驶或点「跟车」辅助追踪。'
        if (chasing(g))
          options.push([
            '中止追车，回现场查线索',
            () => {
              lose(g)
              navigate({ ...scene(g), field: true })
            },
          ])
        if (!urgent && g.drive && range(g, scene(g)) < 8.5)
          options.push([
            '停车下车勘查',
            () => {
              if (seat()) board()
            },
          ])
        if (!urgent && !onSite(g))
          options.push([
            '返回案发地 · ' + scene(g).name,
            () => navigate({ ...scene(g), field: true }),
          ])
        if (!urgent && onSite(g)) options.push(['勘查与问询', survey])
        if (!urgent && d.phase !== 'lost' && !missing(g)) options.push(['提交推断', () => deduce()])
      }
    } else hint = g.heat ? '先处理自己的警情。' : '出门后可继续调查。'
    if (d.seen.length) options.push(['翻阅证据 · ' + d.seen.length, records])
    if (!urgent && !g.heat) options.push(['切换案件 · 值班簿', list])
    show(
      '卷宗 0' + (d.id + 1) + '　' + f.title,
      scene(g).name + (f.car ? '　' + f.car : '') + '\n' + f.brief + '\n\n' + hint,
      options,
    )
  }
  function survey() {
    if (!onSite(g)) return board()
    const items = points(g).map((p, i) => {
      const mark = i < 3 ? d.seen.includes(i) : d.asked.includes(i)
      return [
        (mark ? '✓ ' : '　') + numbered(i) + ' · ' + (i < 3 ? '检验' : '询问'),
        () => {
          if (range(p, g) > 3.25) navigate(p)
          else visit(i)
        },
      ]
    })
    show('现场 · ' + scene(g).name, '可自由选择调查顺序。走近证人，追问后试着用物证核对说法。', [
      ...items,
      back,
    ])
  }
  function visit(i) {
    if (!onSite(g) || range(g, points(g)[i]) > 3.25) return board()
    if (i < 3) {
      const [art, name, method] = f.items[i]
      const options = d.seen.includes(i)
        ? []
        : [
            [
              method,
              () => {
                examine(g, i, 'collect')
                visit(i)
              },
            ],
          ]
      return show(
        numbered(i),
        note(g, i) || '现场提取 · ' + name + '\n尚未检验。',
        [...options, ['继续勘查', survey], back],
        art,
      )
    }
    const witness = f.people[i - 3]
    examine(g, i, 'collect')
    const opts = []
    if (!d.asked.includes(i))
      opts.push([
        '追问 · ' + witness[2],
        () => {
          examine(g, i, 'ask')
          visit(i)
        },
      ])
    else if (!d.revised)
      opts.push([
        '出示物证',
        () => {
          const objects = d.seen.filter((k) => k < 3)
          show('核对口供', objects.length ? note(g, i) : '先检验一件现场物证。', [
            ...objects.map((k) => [
              numbered(k),
              () =>
                show(
                  witness[0] + ' · 回应',
                  examine(g, i, 'show', k),
                  [['继续问询', () => visit(i)], ['继续勘查', survey], back],
                  'person',
                ),
            ]),
            ['继续勘查', survey],
            back,
          ])
        },
      ])
    show(numbered(i), note(g, i), [...opts, ['继续勘查', survey], back], 'person')
  }
  function records() {
    show(
      '证物与笔录',
      d.seen
        .slice()
        .sort()
        .map((i) => numbered(i) + '\n' + note(g, i))
        .join('\n\n'),
      [...(!d.closed && !missing(g) ? [['提交推断', () => deduce()]] : []), back],
    )
  }
  function deduce(who, a) {
    if (who == null)
      return show('谁该为这件事负责？', '选定推断后，需指出两份能相互印证的材料。', [
        ...f.suspects.map((s, i) => [s, () => deduce(i)]),
        ['复核材料', records],
        back,
      ])
    show(
      a == null ? '选择第一份证据' : '选择第二份证据',
      f.suspects[who] + '\n' + f.question + (a != null ? '\n已选　' + numbered(a) : ''),
      [
        ...d.seen
          .filter((i) => i !== a)
          .sort()
          .map((i) => [
            numbered(i),
            () => {
              if (a == null) return deduce(who, i)
              if (resolve(g, who, a, i)) return board()
              show('退回补查', '现有推断和所选材料不能形成完整的证据链。\n\n' + f.hint, [
                ['重读证据', records],
                back,
              ])
            },
          ]),
        back,
      ],
    )
  }
  return { board, visit, survey }
}
