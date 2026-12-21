// Each entry follows Part I. Keys and site order are persistent save identifiers.
// [key, x, north, speaker or object, costume, line, player responses]
export const tales = [
  {
    key: 'turn',
    title: '两行脚印',
    c: 0,
    after: 1,
    echo: 2,
    stops: [
      [
        'obstinate',
        -2.1,
        15.5,
        '固执',
        'fur',
        '你要扔下亲友，去追一本书里的产业？易迁，跟我回去！',
        ['展开书卷', '再劝他同行'],
      ],
      [
        'prints',
        5,
        36,
        '沼边足迹',
        'prints',
        '一行脚印折回了城。易迁从近岸爬了出去，另一行仍朝着沼泽深处。',
        ['望向对岸'],
      ],
    ],
    record: [
      '固执不肯听书上的话。易迁爱慕应许，却在泥里转了身。',
      '易迁沿原路回城，我却在泥里越陷越深。连一步也得求助。',
    ],
  },
  {
    key: 'dust',
    title: '扬尘的屋子',
    c: 1,
    after: 3,
    echo: 3,
    stops: [
      [
        'broom',
        -4,
        59,
        '扫屋人',
        'broom',
        '解经者吩咐我扫这间客厅。你先退一步，别叫灰尘呛着了。',
        ['看他扫地'],
      ],
      [
        'pitcher',
        -10,
        62,
        '洒水的使女',
        'jug',
        '干扫只叫人喘不过气。请看，水落在地上以后呢？',
        ['请她洒水'],
      ],
    ],
    record: ['律法叫我看清心里的尘土。福音如水，使尘土安静下来。'],
  },
  {
    key: 'wall',
    title: '墙外来客',
    c: 2,
    after: 3,
    echo: 3,
    stops: [
      [
        'formalist',
        -5,
        71,
        '形式',
        'seal',
        '我们家乡的人翻墙上路，已有一千年。谁还绕远去敲门？',
        ['问他的来处', '问他的凭据'],
      ],
      [
        'hypocrite',
        4,
        79,
        '假善',
        'mask',
        '你我如今在同一条路上。除了这件外衣，你比我们多了什么？',
        ['给他看盖印的书卷'],
      ],
    ],
    record: [
      '他们从虚荣地翻墙而来。到了山脚，一个走向危险，一个走向毁灭。',
      '他们笑我的外衣。我却记得，换衣以前，我只有一身破布。',
    ],
  },
  {
    key: 'lion',
    title: '山顶的逃客',
    c: 3,
    after: 1,
    echo: 3,
    stops: [
      [
        'mistrust',
        4,
        55,
        '疑惧',
        'hood',
        '胆怯跑得快。我亲眼看见山路上的狮子，黑夜里谁敢过去？',
        ['问他离狮子多近', '察看路的中央'],
      ],
      [
        'tether',
        -4,
        73,
        '锁链的尽头',
        'chain',
        '地上的爪痕到这里就断了。两侧石头都被铁链磨出一道弧。',
        ['量出两链之间的路'],
      ],
    ],
    record: [
      '疑惧见了狮子就跑，没看见链子。路的正中还留着一步的宽度。',
      '两道弧并不相交。狮子吼叫的时候，记得脚下的窄路。',
    ],
  },
  {
    key: 'words',
    title: '舌头与脚步',
    c: 6,
    after: 0,
    echo: 0,
    stops: [
      [
        'talkative',
        -4,
        -8,
        '健谈',
        'scroll',
        '家中、路上、饭桌旁，我都爱谈天上的事。忠信弟兄，你想谈什么？',
        ['请忠信问他的生活', '听他讲恩典'],
      ],
      [
        'farewell',
        4,
        3,
        '健谈',
        'scroll',
        '你们竟问我的家人和邻舍怎样看我？这样的谈话，恕我不能奉陪。',
        ['让他离去'],
      ],
    ],
    record: [
      '忠信问起他的生活，健谈便离开了。舌头能说的，脚步未必走过。',
      '他说起恩典头头是道，忠信问恩典怎样改变他，他就不肯再谈了。',
    ],
  },
  {
    key: 'court',
    title: '三份证词',
    c: 6,
    after: 2,
    echo: 2,
    parallel: true,
    stops: [
      [
        'envy',
        -4,
        45,
        '嫉妒',
        'fur',
        '他把自己的主张叫作信仰，还说我们的规矩与那书相抵触！',
        ['记下他控告的规矩'],
      ],
      [
        'superstition',
        4,
        50,
        '迷信',
        'mitre',
        '他说，没有从天上启示的信，就不能敬拜。难道我们一直都错了？',
        ['记下他控告的敬拜'],
      ],
      [
        'pickthank',
        -4,
        56,
        '献媚',
        'quill',
        '大人，他议论过贪欲爵爷，还说过您！这些名字，我一个也没忘。',
        ['记下他讨好的权贵'],
      ],
    ],
    record: ['嫉妒曲解律法，迷信维护习俗，献媚迎合法官。忠信仍逐条作答。'],
  },
  {
    key: 'silver',
    title: '顺风的信仰',
    c: 7,
    after: 0,
    echo: 1,
    stops: [
      [
        'byends',
        4,
        7,
        '私图',
        'purse',
        '我只在顺风顺潮时扬帆。信仰穿上银拖鞋出门，我自然同去。',
        ['问逆风时怎么办', '问他为何爱银子'],
      ],
      ['lot', -4, 32, '盐柱', 'salt', '柱上的字几乎磨平了。盼望凑近看，认出了罗得之妻。', ['辨读碑文']],
    ],
    record: [
      '顺风时许下的同行，到逆风时才见分晓。盼望想起自己也曾想去看矿坑。',
      '底马只招了一次手，私图一行就转向银矿。盐柱也在他们眼前。',
    ],
  },
  {
    key: 'night',
    title: '石墙那一边',
    c: 8,
    after: 0,
    echo: 1,
    stops: [
      [
        'whisper',
        -4,
        12,
        '绝望巨人之妻',
        'grate',
        '让他们看看院里的枯骨，再问他们，谁能逃得出你的手？',
        ['隔墙听她的计谋'],
      ],
      [
        'bones',
        5,
        16,
        '庭院枯骨',
        'bones',
        '透过铁窗，我看见阳光落在白骨上。盼望在黑暗里叫我的名字。',
        ['听盼望的话', '与盼望一同守夜'],
      ],
    ],
    record: [
      '盼望说，亚玻伦没能压垮你。巨人也会发病，门也可能忘记上锁。',
      '我们一同等到午夜。墙后的人算尽了折磨，却没算到我们会祷告。',
    ],
  },
  {
    key: 'watch',
    title: '警戒山的眺望',
    c: 9,
    after: 2,
    echo: 2,
    stops: [
      [
        'experience',
        -4,
        51,
        '牧人经验',
        'crook',
        '看墓地里那些摸索的人。你还记得通向草场的那架梯子吗？',
        ['想起疑惑堡'],
      ],
      [
        'sincere',
        5,
        59,
        '牧人诚实',
        'reed',
        '他们被巨人弄瞎了眼。你们曾走过同一条岔路，离开这里以后当心谁？',
        ['记住谄媚者', '记住迷魂地'],
      ],
    ],
    record: [
      '披着亮衣的引路人，也可能张下一面网。先取出路引。',
      '牧人嘱咐我，在迷魂地不可睡觉。困倦时要彼此交谈。',
    ],
  },
  {
    key: 'ignorance',
    title: '近路来的少年',
    c: 10,
    after: 0,
    echo: 5,
    stops: [
      [
        'ignorance',
        -4,
        4,
        '无知',
        'cap',
        '我生在自满地，从小路过来。我奉献也禁食，何必回去过窄门？',
        ['问他进城凭什么', '请他翻看书卷'],
      ],
      [
        'heart',
        -5,
        90,
        '无知',
        'cap',
        '我的心告诉我，我行得正。你们走得太快，还是让我独自走吧。',
        ['让他走在后面'],
      ],
    ],
    record: [
      '他把自己的善行当作凭据。到了河边，他会找谁来渡他呢？',
      '他信得过自己的心，却不愿让书上的话衡量这颗心。',
    ],
  },
]
export const allStops = tales.flatMap((t) =>
  t.stops.map(([key, x, d, name, costume, text, answers], order) => ({
    key,
    x,
    d,
    name,
    costume,
    text,
    answers,
    order,
    tale: t,
    c: t.c,
    kind: 'tale',
  })),
)
export const reached = (s, p) =>
  s.c > p.c || (s.c === p.c && s.i >= ({ prints: 2, lot: 1, heart: 4 }[p.key] ?? p.tale.after))
export const done = (s, t) => t.stops.every(([key]) => Object.hasOwn(s.memories, key))
export const opened = (s, t) => !s.practice && (s.c > t.c || (s.c === t.c && s.i >= t.after))
export const availableStop = (s, p) =>
  opened(s, p.tale) &&
  reached(s, p) &&
  (p.tale.parallel || p.order === 0 || Object.hasOwn(s.memories, p.tale.stops[p.order - 1][0]))
export const unfinished = (s, t) =>
  allStops.filter((p) => p.tale === t && availableStop(s, p) && !Object.hasOwn(s.memories, p.key))
export function memory(s, t) {
  if (!done(s, t)) return ''
  return t.record[s.memories[t.stops.find((r) => r[6].length > 1)?.[0]]] || t.record[0]
}
export function validMemories(s) {
  const m = s.memories
  return (
    !!m &&
    typeof m === 'object' &&
    !Array.isArray(m) &&
    Object.entries(m).every(([key, n]) => {
      const p = allStops.find((v) => v.key === key)
      return p && availableStop(s, p) && Number.isInteger(n) && n >= 0 && n < p.answers.length
    })
  )
}
export function echo(s) {
  const t = tales.find((t) => t.c === s.c && t.echo === s.i)
  if (s.c === 10 && s.i === 0)
    return memory(
      s,
      tales.find((t) => t.key === 'watch'),
    )
  return t ? memory(s, t) : ''
}
export const countTales = (s) => tales.filter((t) => done(s, t)).length
export function recollection(s) {
  const t = tales.find((t) => t.key === 'ignorance')
  return done(s, t)
    ? '无知坐着虚望的渡船轻易过河。城门口，他伸手探进怀里，却找不到凭据。两位使者把他从门前带走了。'
    : ''
}
export const charge = '你在沼中灰心，曾听世故智者的话，又在凉亭睡丢了书卷。你还敢说自己忠心？'
export const confession = '你说的还不止这些。但我所服事的王肯赦免我。'
export const challenge = '承认过犯，举盾迎战'
export const confessionHint = '火箭起手 · 拾回圣剑后立即反击'
export function response(p, s) {
  switch (p.key) {
    case 'obstinate':
      return s.memories.obstinate
        ? '他转身回城，易迁却要跟我去。'
        : '他叫我把书收起来。易迁却想听听书里应许的事。'
    case 'broom':
      return '灰尘重新腾起，连呼吸都难。窗边有人提着一壶水。'
    case 'formalist':
      return s.memories.formalist
        ? '他用千年旧例作凭据。他的旅伴又怎么说？'
        : '他指着墙外的虚荣地，叫我问他的旅伴。'
    case 'mistrust':
      return '他没等我问完就跑了。去看看铁链能伸到哪里。'
    case 'talkative':
      return s.memories.talkative
        ? '说得真好。忠信又问起他的邻舍。'
        : '忠信问他，家中的人可看得出他所说的恩典？'
    case 'byends':
      return '他停下来等几个朋友。盼望指着矿坑另一头的一根柱子。'
    case 'whisper':
      return '她在教巨人怎样叫人绝望。我得看看那座院子。'
    case 'experience':
      return '我也翻过那道篱笆。另一位牧人正在等我们。'
    case 'ignorance':
      return '他落在我们后面。到了迷魂地，再问问他。'
    default:
      return '我记下证词。还要听听其他人的话。'
  }
}
