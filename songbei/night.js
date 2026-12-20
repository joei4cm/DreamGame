import { pins } from './addresses.js'

// The array order is printed on the cassette. Keys and branch IDs belong to the save.
export const tracks = [
  {
    id: 'song',
    name: '没有唱完的 B 面',
    icon: 'tape',
    start: 9,
    voice: '话务员小乔',
    pitch: '公用电话无人接听，听筒里却有一架手风琴。',
    intro:
      '「你听，曲子到这儿就断了。十八年前，五个夜班工人把歌录在一盘带子上，约好散伙那天谁也不许哭。」\n\n小乔翻过磁带。背面只写了四个字，留给后来。',
    paths: [
      [
        '找小孟听旧声轨',
        1,
        '小孟把录像机搬到窗口。雪花屏里，一个姑娘站在台侧比手势。每比一次，手风琴就响一声。最后她朝镜头招了招手。',
      ],
      [
        '去家属院找吹琴的人',
        11,
        '张大爷的小手指已经伸不直了。他用勺子敲着搪瓷缸，停在最后一拍。「轮到你接了。我闺女也是打这儿学的。」',
      ],
    ],
    task: 'tape',
    ends: [
      [
        '留下原声和你的尾奏',
        '合奏带',
        '小乔按下免提。张大爷轻轻接上最后一拍，把电话那头的女儿逗笑了。',
        '电话亭挂起听歌牌，可以随时改录尾奏。',
        6,
        4,
        '合奏点播',
        '琴声是老张的，最后那一小段是你弹的吧？',
      ],
      [
        '剪成新曲，交给夜班广播',
        '点歌带',
        '下一班车进站，司机跟着新曲敲了两下方向盘。后来每趟夜车开门，都会先响起这八个音。',
        '点歌台上线，收到第一笔稿费。',
        25,
        1,
        '夜班点歌',
        '刚才车上那曲子，孩子一路哼到了家。',
      ],
    ],
  },
  {
    id: 'lamp',
    name: '厂门口的北极星',
    icon: 'star',
    start: 3,
    voice: '机修工大勇',
    pitch: '老厂的星灯拆了。有人还靠它认回家的路。',
    intro:
      '大勇抱着一颗铁皮星。灯背后刻着五个名字。\n\n「以前我妈下夜班，隔着半个城看见这颗星，就知道还有车。如今厂牌要换，车站也挪了。咱把灯挂哪儿？」',
    paths: [
      [
        '去铸造车间找旧灯座',
        7,
        '马师傅拿出一个搪瓷盒。里面五个小灯泡，每个都用一张旧谱子包着。他把接线图贴在工具箱上。',
      ],
      [
        '向公交总站借一块电瓶',
        12,
        '胡姐指了指车库里最后一辆电车。「来，试试这块电瓶。第一趟夜班就是它跑的。别把正负接反喽。」',
      ],
    ],
    task: 'grid',
    ends: [
      [
        '让它照着修车铺的夜班',
        '长明灯',
        '第一位进门的客人是推车的老太太。大勇给车轴点了油，没收钱。「我妈以前也这么推着我走。」',
        '修车铺通宵营业，本角色检修免费。',
        0,
        5,
        '通宵检修',
        '半夜断链子也不怕了，看见星星就能修车。',
      ],
      [
        '给总站做一盏等车灯',
        '候车灯',
        '胡姐把站牌往灯下挪了两步。末班车已经开走，有人却在光底下给孩子读完了一整本连环画。',
        '总站点亮星灯，领到一笔安装费。',
        22,
        2,
        '星光候车',
        '那颗星一亮，车站看着就像个家。',
      ],
    ],
  },
  {
    id: 'table',
    name: '第六把椅子',
    icon: 'bowl',
    start: 8,
    voice: '王大娘',
    pitch: '五个人散伙，为什么每年都摆六双筷子？',
    intro:
      '王大娘从围裙里掏出一张赊账条。十八年前的年夜饭，六盘饺子，五个人签了名。第六行画了个小小的十字。\n\n「那位每回都来不及吃，大伙儿说，今年咋也得把她留下。」',
    paths: [
      [
        '拿着赊账条去医院',
        6,
        '王大夫解开棉袄，露出白大褂。「那会儿有个孩子发高烧。我背他走时，只听见那群人还在唱。」她把手伸进兜里，掏出一双没拆封的筷子。',
      ],
      [
        '问小卖部谁买走了醋',
        2,
        '兰姨翻出那年的流水账。「每年这个点儿，医院都来拿六瓶醋。等不到她，大伙儿就端着饺子往急诊室跑呗。」',
      ],
    ],
    ends: [
      [
        '留一锅给晚归的人',
        '暖夜饭票',
        '王大夫到店已经过了零点。炉子上还坐着一锅水，老朋友们还在等她。今年，终于是六双筷子一起动了。',
        '饺子馆通宵留饭，免费恢复健康。',
        2,
        5,
        '夜班留饭',
        '我说不要蒜，大娘还记得。十八年啦。',
      ],
      [
        '和大娘合伙支起夜摊',
        '搪瓷钱匣',
        '大娘把第六把椅子搬到摊外，给值夜的人歇脚。第一碗是王大夫买的，她掏了钱，偏说以后得管分红。',
        '饺子馆门前开摊，每个游戏日可领 8 元。',
        8,
        2,
        '夜市水饺',
        '你们摊儿的酸菜馅，我排两遍队都乐意。',
      ],
      [
        '把摊车接到长明灯下',
        '流动灶台',
        '大勇把灯线引到车棚。刚出急诊的王大夫攥着热碗，手终于不抖了。「下回别等我了，带上锅来找我。」',
        '夜摊和留饭同时开放。',
        0,
        6,
        '流动饺子铺',
        '现在一到交班，大家伙儿都出来找那口锅。',
      ],
    ],
    extra: ['lamp', 0, '修车铺的长明灯'],
  },
  {
    id: 'print',
    name: '被裁掉的半张脸',
    icon: 'paper',
    start: 10,
    voice: '报童亮亮',
    pitch: '合影里多出一只手，照片背后少了一个名字。',
    intro:
      '「叔，啊不，同志，你看。」亮亮举起一张发黄的厂报。夜班乐队获奖的合影上，五个人，十一只手。\n\n编辑催他写一篇怀旧稿。报纸明早印，谁来讲这件事？',
    paths: [
      [
        '看文化宫留下的底片',
        0,
        '老周把负片对准门灯。边上有个挎药箱的姑娘，她只露了半张脸，在替乐队打拍子。「她不想让家里人看见她熬夜，让我把她裁了。」',
      ],
      [
        '找派出所查失物登记',
        4,
        '陈所长翻到一九七八年的冬天。「拾到药箱一只，内装乐谱及退烧针。认领人要求不要登报表扬。」纸角上夹着一张签名照，右边折进去了。',
      ],
    ],
    ends: [
      [
        '只登那只打拍子的手',
        '无名副刊',
        '报纸卖光了。很多人写信来，说那只手像自己的母亲。亮亮把来信贴在报亭上，给每一封都留出了位置。',
        '报亭出现街坊留言，收到稿费。',
        18,
        2,
        '无名副刊',
        '报上那只手，多像我妈给我掖被角的手。',
      ],
      [
        '撤下稿子，办一面开放照墙',
        '街坊影集',
        '第一张贴上去的是老周自己。后来有人贴了一张空凳子，底下写着「在外地的，也算合影了」。',
        '报亭变成露天影展。',
        0,
        5,
        '街坊影展',
        '我也去贴了一张。那时我还有一脑袋头发。',
      ],
      [
        '请第六位自己写下名字',
        '署名特刊',
        '王大夫提笔只写了两行。「我叫王素琴。那天我没上台，散场后他们把整首歌又给我唱了一遍。」',
        '特刊发行，王素琴亲笔署名。',
        16,
        5,
        '六人特刊',
        '王大夫那篇文章，我剪下来夹病历本里了。',
      ],
    ],
    extra: ['table', null, '第六把椅子的结局'],
  },
  {
    id: 'train',
    name: '零点零七分',
    icon: 'ticket',
    start: 5,
    voice: '检票员小刘',
    pitch: '有人每年寄来同一张站台票，从没下过车。',
    intro:
      '小刘递过来一封信。里面一张旧站台票，一把小钥匙。\n\n「寄信人叫燕子，是乐队里年纪最小的。她说只要还有人记得散场的时间，就去开寄存箱。」',
    paths: [
      [
        '去老澡堂看墙上的老钟',
        13,
        '搓澡师傅说那天水管冻裂，钟停在了午夜过七分。钥匙背后写着「按二十四小时制，时分各两位，缺位补零」。',
      ],
      [
        '向公交总站查加班车票根',
        12,
        '末班车的票根上有个铅笔印。「零点整又等七分钟，等弹琴那家的小闺女。」钥匙背后刻着「先时后分，各占两位」。',
      ],
    ],
    task: 'dial',
    ends: [
      [
        '把箱里的车票寄给燕子',
        '回程票',
        '燕子没来。第二天一早，车站却收到一张新的票根。背面是个孩子歪歪扭扭的字。「姥爷，下次我陪妈妈回来。」',
        '站前挂起家书，收获一张回程票。',
        4,
        4,
        '家书代寄',
        '今年没等着人，倒等来了外孙写的第一封信。',
      ],
      [
        '把旧票留下办交换摊',
        '票根册',
        '换票的人排到出站口。一双小手把刚下车的票根递给你。「我妈说，这就算签到了。」票背上画着一只燕子。',
        '车站开出换票摊，每个游戏日可领 6 元。',
        6,
        3,
        '旧票交换',
        '一张小小的车票，把我换回了十八岁。',
      ],
      [
        '用修好的磁带呼叫站台',
        '返场录音',
        '广播里刚响起尾奏，一个女声就接上了和声。张大爷举起手里的搪瓷缸，远远地朝出站口敲了最后一下。',
        '可在车站点播你的录音。',
        10,
        6,
        '站台点歌',
        '她和她爸那两声合奏，听得我直起鸡皮疙瘩。',
      ],
    ],
    extra: ['song', null, '补完的磁带'],
  },
]
export const byKey = Object.fromEntries(tracks.map((t) => [t.id, t]))
export function initNight(g) {
  g.night ??= { pages: {}, focus: null, tune: [], show: null }
}
export const page = (g, id) => g.night?.pages[id]
export const ending = (g, id) => page(g, id)?.end
export const done = (g) => tracks.filter((t) => ending(g, t.id) != null)
export const perk = (g, id, n) => ending(g, id) === n
export const meals = (g) => perk(g, 'table', 0) || perk(g, 'table', 2)
export const garage = (g) => perk(g, 'lamp', 0)
export const available = (g) => !g.heat && !g.inside && !['act', 'chase'].includes(g.duty?.phase)
export function venueFor(g, id) {
  if (id === 'show') return 0
  const t = byKey[id],
    p = page(g, id)
  if (p?.end != null) return id === 'lamp' && p.end === 1 ? 12 : t.start
  return p ? t.paths[p.path][1] : t.start
}
export function extra(g, t) {
  if (!t.extra) return false
  const [id, n] = t.extra
  return n == null ? ending(g, id) != null : perk(g, id, n)
}
export function closeTo(g, id) {
  const pin = pins[venueFor(g, id)]
  return available(g) && Math.hypot(g.x - pin.x, g.z - pin.z) < (g.drive ? 6.7 : 5.4)
}
export function selectPath(g, id, n) {
  const t = byKey[id]
  if (!t?.paths[n] || page(g, id) || !closeTo(g, id)) return false
  g.night.pages[id] = { path: n, solved: !t.task }
  g.night.focus = id
  return true
}
export const gridStart = 0b01010
export function toggle(state, i) {
  return state ^ [3, 7, 14, 28, 24][i]
}
export const score = [0, 2, 3, 2]
export function solve(g, id, input) {
  const p = page(g, id)
  if (!p || p.solved || !closeTo(g, id)) return false
  const task = byKey[id].task
  if (task === 'tape') {
    if (
      !Array.isArray(input) ||
      input.length !== 8 ||
      !input.every((i) => Number.isInteger(i) && i >= 0 && i <= 4) ||
      !score.every((n, i) => n === input[i])
    )
      return false
    g.night.tune = [...input]
  } else if (task === 'grid') {
    if (input !== 31) return false
  } else if (task === 'dial') {
    if (input !== '0007') return false
  } else return false
  p.solved = true
  return true
}
export function settleNight(g, id, n) {
  const p = page(g, id),
    t = byKey[id]
  if (!p?.solved || p.end != null || !t.ends[n] || !closeTo(g, id) || (n === 2 && !extra(g, t)))
    return false
  p.end = n
  const e = t.ends[n]
  g.cash += e[4]
  g.rep += e[5]
  g.night.focus = null
  return true
}
export function wages(g, id) {
  if (id === 'table' && [1, 2].includes(ending(g, id))) return 8
  if (id === 'train' && perk(g, id, 1)) return 6
  return 0
}
export function collect(g, id) {
  const p = page(g, id),
    day = Math.floor(g.minutes / 1440),
    amount = wages(g, id)
  if (!amount || !closeTo(g, id) || p.paid === day) return 0
  p.paid = day
  g.cash += amount
  return amount
}
export function programme(g, mode) {
  if (![0, 1].includes(mode) || done(g).length < 3 || !closeTo(g, 'show')) return false
  g.night.show = mode
  g.night.focus = null
  return true
}
export function postcard(g) {
  const lines = done(g).map((t) => t.ends[ending(g, t.id)][1])
  const full = lines.length === 5
  return [
    full ? '第六个人也在场' : g.night.show ? '一张雪夜合影' : '松北夜班返场',
    (g.night.show ? '快门响了。' : '老周推起了音量。') +
      (perk(g, 'train', 2) ? '燕子和父亲又合了一回声。' : lines.length + '件纪念物排在旧琴上。'),
    full
      ? '翻过磁带盒，背面多了一行字。「第六个位置，一直留给愿意听完的人。」'
      : '空着的谱架还在等人。把剩下的往事也带来吧。',
    lines.join(' · '),
  ]
}
