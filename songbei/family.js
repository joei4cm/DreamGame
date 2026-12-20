import { residents, history, note, news, day, tension, linkKey, gathering } from './residents.js'
import { remember, bond, homeRoom, at } from './living.js'

export const safe = (g) => !g.heat && !['act', 'chase'].includes(g.duty?.phase)
const knows = (g, id) => safe(g) && residents[id] && bond(g, id).points > 0 && !tension(g, id)
export const couple = (g, id) => (g.block.family?.id === id ? g.block.family : null)
export const married = (g) => g.block.family?.married != null
const add = (g, id, what, text, n = 1) => {
  remember(g, id, n)
  note(g, id, what, text)
  return text
}
export function introduce(g, id, via) {
  if (!safe(g) || !residents[id] || g.met.includes(id)) return false
  const source = residents[via]
  if (source && (!knows(g, via) || ![source.kin, source.pal].includes(id))) return false
  return add(
    g,
    id,
    '相识',
    source ? source.name + '常提起你，今天总算认识了。' : '还记得咱俩在街坊联欢会上第一次说话吗？',
  )
}
export function apologize(g, id) {
  if (!safe(g) || !tension(g, id)) return false
  const h = history(g, id)
  delete h.upset
  h.cool = day(g)
  return add(
    g,
    id,
    '道歉',
    '你的道歉我听到了。咱先缓一天，再提感情的事。',
    g.met.includes(id) ? 0 : 1,
  )
}
export function listen(g, id, choice) {
  const f = bond(g, id),
    p = residents[id]
  if (!knows(g, id) || f.points < 2 || f.choice != null || ![0, 1].includes(choice)) return false
  f.choice = choice
  f.resolve = day(g) + 1
  return add(g, id, '心愿', '说好了，咱们一起' + p.choices[choice] + '。明天等我消息。', 2)
}
export function followUp(g) {
  const b = g.block
  if (b.lastPost === day(g)) return
  b.lastPost = day(g)
  for (const k of Object.keys(b.friends)) {
    const id = Number(k),
      f = b.friends[id],
      p = residents[id]
    if (f.resolve == null || day(g) < f.resolve || !p) continue
    delete f.resolve
    f.ending = p.endings[f.choice]
    add(g, id, '回信', f.ending)
    news(g, p.name + '托人给你捎了回信。' + f.ending)
    const kin = residents[p.kin]
    note(
      g,
      p.kin,
      '家书',
      p.name + '说，是你出的主意，' + p.choices[f.choice] + '。谢谢你惦记我们家。',
    )
    const key = linkKey(id, kin.id)
    b.ties[key] = (b.ties[key] || 0) + 1
  }
}
export const places = [
  [
    0,
    '看老电影',
    '散场了，还有一段没放完的片尾曲。',
    '一起坐到灯亮',
    '哼着曲子走回家',
    '灯亮的时候，我才发现你也没走。',
    '那段调子，我一路哼到了家。',
  ],
  [
    16,
    '逛早市',
    '摊主刚揭开锅盖，两只豆包顶着白汽。',
    '趁热一人一只',
    '分一只，留一只给家人',
    '下次还来，还是这口锅！',
    '另一只，回家又分成了两半。',
  ],
  [
    11,
    '种一株丁香',
    '树坑挖好了，旁边留着一块小木牌。',
    '写上两个人的名字',
    '只记下今天的日子',
    '后来路过，总有人念咱俩的名字。',
    '日子在那儿，只有我俩知道是什么意思。',
  ],
  [
    8,
    '包饺子',
    '案板上剩了最后一块面，揉个什么好？',
    '一只大元宝',
    '一对小兔子',
    '大元宝露了馅，咱俩笑了半宿。',
    '兔耳朵一浮起来，我都不舍得捞了。',
  ],
  [
    21,
    '江边听火车',
    '江风把话吹散了，桥上亮起第一盏灯。',
    '默默并肩坐下',
    '对着车窗挥挥手',
    '咱俩什么也没说，却好像说了好多话。',
    '最后那节车厢真有人冲咱俩招手。',
  ],
  [
    5,
    '看站台时刻表',
    '站台广播响了。要是能坐上这趟车呢？',
    '闭眼挑个地名',
    '先拍张出发前的照片',
    '等攒够了钱，就去咱俩挑的那一站。',
    '那张相片我夹在了时刻表里。',
  ],
]
export function barrier(g, id) {
  const f = bond(g, id)
  if (!safe(g)) return '先处理眼前的警情'
  if (tension(g, id)) return '先把心结解开'
  if (history(g, id).cool >= day(g)) return '给彼此一天时间'
  if (g.block.family) return '已有伴侣'
  if (!f.ending) return f.resolve != null ? '明天等回信' : '先听听心里话'
  if (f.points < 5) return '再多来往，交情满 5 点'
  return ''
}
export function confess(g, id) {
  if (!residents[id] || barrier(g, id)) return false
  g.block.family = { id, since: day(g), dates: [], album: [] }
  return add(
    g,
    id,
    '相恋',
    '从你愿意陪我' + residents[id].choices[bond(g, id).choice] + '那天起，我就盼着你说这句话。',
  )
}
export function part(g) {
  const f = g.block.family
  if (!safe(g) || !f || married(g)) return false
  delete g.block.family
  const h = note(g, f.id, '告别', '好好道过别了。再碰见，咱们还是朋友。')
  h.cool = day(g)
  return true
}
export function dateTogether(g, i, answer) {
  const f = g.block.family,
    p = places[i]
  if (
    !f ||
    !p ||
    !knows(g, f.id) ||
    history(g, f.id).cool >= day(g) ||
    !at(g, p[0]) ||
    f.last === day(g) ||
    ![0, 1].includes(answer)
  )
    return false
  f.last = day(g)
  if (!f.dates.includes(i)) f.dates.push(i)
  const fav = residents[f.id].taste === i
  return add(
    g,
    f.id,
    '约会',
    p[5 + answer] + (fav ? '你真懂我，这可是我最喜欢的去处。' : ''),
    fav ? 3 : 2,
  )
}
export const ready = (g) => {
  const f = g.block.family
  return (
    f &&
    !married(g) &&
    knows(g, f.id) &&
    !(history(g, f.id).cool >= day(g)) &&
    f.dates.length >= 2 &&
    bond(g, f.id).points >= 9
  )
}
export const ceremonies = ['院里的流水席', '江桥下的合影', '两个人的家宴']
export function wedding(g, i) {
  if (!ready(g) || !homeRoom(g) || !ceremonies[i]) return false
  const f = g.block.family,
    p = residents[f.id]
  f.married = day(g)
  f.ceremony = i
  if (g.inside.guest === f.id) delete g.inside.guest
  if (g.block.invite?.id === f.id) delete g.block.invite
  f.album.push(
    '第 ' +
      (day(g) + 1) +
      ' 天 · ' +
      ceremonies[i] +
      '。' +
      [
        residents[p.pal].name + '把每家的折叠桌拼成了一长溜。',
        '绿皮车经过时，快门恰好按下。',
        '两只碗，两双筷，锅里滚着热汤。',
      ][i],
  )
  news(g, p.name + '和你结婚了。' + residents[p.kin].name + '送来了红双喜剪纸。')
  return add(g, f.id, '成家', '我愿意。往后不管谁下夜班，家里都给对方留一盏灯。', 2)
}
export const childNames = ['小满', '冬冬', '小禾', '星星']
export function adopt(g, i) {
  const f = g.block.family
  if (
    !married(g) ||
    !homeRoom(g) ||
    !knows(g, f.id) ||
    f.child ||
    !childNames[i] ||
    f.married >= day(g)
  )
    return false
  f.child = { name: childNames[i], since: day(g), books: 0, music: 0 }
  f.album.unshift('第 ' + (day(g) + 1) + ' 天 · ' + f.child.name + '第一次喊我们回家。')
  return add(g, f.id, '团圆', '从今天起，咱家多了一双小筷子。')
}
export const evenings = ['合做一桌饭', '翻一册小人书', '唱一首老歌']
export function familyTime(g, i) {
  const f = g.block.family
  if (!married(g) || !homeRoom(g) || !knows(g, f.id) || f.evening === day(g) || !evenings[i])
    return false
  f.evening = day(g)
  const child = f.child
  if (i === 0) g.hp = 100
  if (child && i) child[i === 1 ? 'books' : 'music']++
  const lines = [
    '碗筷还没收，锅里已给明早留了粥。',
    '翻到折角那一页，窗外的车声慢慢小了。',
    '一只筷子敲玻璃杯，一只敲瓷碗，刚好合拍。',
  ]
  const voice = child
    ? [
        child.name + '踮着脚把小碗端上桌。',
        child.books >= 2
          ? child.name + '给大家讲起了自己编的故事。'
          : child.name + '听完故事还不肯睡。',
        child.music >= 2 ? child.name + '已经能独自唱完第一段了。' : child.name + '跟着打拍子。',
      ][i]
    : ''
  const text = lines[i] + voice
  f.album.unshift('第 ' + (day(g) + 1) + ' 天 · ' + text)
  if (f.album.length > 15) f.album.splice(14, 1)
  return add(g, f.id, '家常', text)
}

export function joinTalk(g, m) {
  if (!safe(g) || !at(g, m.place) || g.block.joined === Math.floor(g.minutes / 60)) return false
  const live = gathering(g, m.a)
  if (!live || live.b !== m.b || live.place !== m.place || tension(g, m.a) || tension(g, m.b))
    return false
  g.block.joined = Math.floor(g.minutes / 60)
  const key = linkKey(m.a, m.b)
  g.block.ties[key] = (g.block.ties[key] || 0) + 1
  for (const id of [m.a, m.b])
    add(g, id, '街坊聚会', '那天咱们仨' + m.what + '，连回家的点都忘了。')
  news(g, '你和' + residents[m.a].name + '、' + residents[m.b].name + m.what + '，三个人都熟络了。')
  return true
}
