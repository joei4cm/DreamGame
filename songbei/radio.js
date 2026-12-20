import { frozen } from './seasons.js'
import { pins } from './addresses.js'
import { hour, clock } from './clock.js'

// Each broadcast remains available until the next bulletin. Taking it pins
// its scene until the player resolves it or hands it back to the duty desk.
export const episodes = [
  {
    title: '停电的楼道',
    shift: 'night',
    effect: 'dark',
    lead: '一厂家属院突然停电。楼上有腿脚不便的老人，楼道里全靠手电照着。',
    stops: [
      [11, '循着手电光找到张大爷', '查配电箱'],
      [7, '熔断器烧坏了。库房还有最后一只备件。', '领备用瓷芯'],
      [11, '屋里传来孩子练琴的声音，只差合上电闸。', '推闸送电'],
    ],
    ending: '整条街的窗子又亮了。张大爷把手电收进了棉袄。',
  },
  {
    title: '雪夜末班车',
    shift: 'night',
    effect: 'snow',
    lead: '雪越下越大，末班电车没等到一列晚点的火车。调度室想加开一趟车。',
    stops: [
      [12, '调度员指着空着的发车格。', '接过加班车牌'],
      [5, '检票员说还有六个乘客，其中两人住厂区。', '清点滞留旅客'],
      [12, '跨过道口，车站的信号灯已经亮了。', '通知加开一班'],
    ],
    fork: [
      '开出租车分批送人 · 需驾车',
      [11, '最后两位乘客住在家属院。', '送到楼下'],
      '乘客给了你车费，还把热乎的茶叶蛋塞进了你手里。',
      26,
      3,
      'taxi',
    ],
    ending: '一声长铃，末班车重新出站。最后两位乘客坐到了暖风口旁。',
  },
  {
    title: '找回的声音',
    shift: 'night',
    lead: '文化宫临时加映，片子有画无声。放映员急得满手是油。',
    stops: [
      [0, '磁头坏了，老周还记得录像厅有同款机器。', '记下机型'],
      [1, '小孟翻出一台老机器，磁头还能用。', '拆下磁头'],
      [0, '前排的人已经开始自己配台词了。', '接线试音'],
    ],
    ending: '银幕里的火车拉响汽笛，第一排笑成一片。',
  },
  {
    title: '清晨的冻梨',
    winter: true,
    shift: 'day',
    lead: '一筐冻梨从棚车上滚了下来，纸签上只剩一个王字。',
    stops: [
      [5, '麻绳上夹着一张小票。', '捡起小票'],
      [2, '兰姨认出是王大娘订的年货。', '核对进货本'],
      [8, '王大娘正举着空筐找人。', '物归原主'],
    ],
    ending: '冻梨泡在大搪瓷盆里，王大娘多盛了碗热汤给你。',
    heal: 25,
  },
  {
    title: '被雪埋住的站牌',
    shift: 'day',
    effect: 'snow',
    lead: '风雪封住了站牌，早班工人排错了队。有人差点滑到车道上。',
    stops: [
      [12, '铁铲都冻在墙根了。', '把人领到候车室'],
      [3, '大勇从炉子旁取下两把铁铲。', '借铲子和沙袋'],
      [12, '先把踏步上的冰碴铲掉。', '铺防滑沙'],
    ],
    ending: '路面露了出来，排队的人让出一条道给老人。',
  },
  {
    title: '没有署名的奖状',
    shift: 'day',
    lead: '厂报要刊一张三十年前的合影，照片里的女焊工还没找到。',
    stops: [
      [10, '亮亮递来一张带有厂徽的照片。', '辨认厂徽'],
      [7, '老班长认出了当年的徒弟。', '查阅花名册'],
      [11, '门开了，照片里的姑娘已经当了奶奶。', '征求刊登同意'],
    ],
    fork: [
      '保护她的隐私，改登集体照',
      [10, '记者在等你确认新的标题。', '把名字留在背面'],
      '报社登了集体照。照片背面，是全班工友的签名。',
      12,
      7,
    ],
    ending: '晚报头版上终于印出了她的名字。',
  },
  {
    title: '雪地里的车辙',
    effect: 'crash',
    lead: '一辆车在医院附近打滑，司机扭伤了脚。急诊室正在找人帮忙。',
    stops: [
      [6, '先把伤者送进急诊。', '协助包扎'],
      [4, '值班民警铺开街区图。', '标出结冰路口'],
      [3, '大勇听说你帮了忙，顺手检修了你的出租车。', '安排拖车清障'],
    ],
    fork: [
      '自己带工具清障 · 需机修工',
      [6, '伤者正担心自己的车。', '归还车钥匙'],
      '车主收回钥匙，给你介绍了一笔维修生意。',
      28,
      5,
      'mechanic',
    ],
    ending: '事故车拖走了，出租车的车况也已恢复。',
    repair: true,
  },
  {
    title: '急诊室的红围巾',
    lead: '护士捡到一条红围巾，夹层里缝着半张长途电话单。',
    stops: [
      [6, '电话单上还剩四位号码。', '抄下号码'],
      [9, '话务员查到是车站打来的。', '请话务员转接'],
      [5, '一位母亲正在候车室翻行李。', '归还围巾'],
    ],
    fork: [
      '请电台播寻人启事',
      [0, '文化宫广播室让你留下孩子的姓名。', '播报失物'],
      '散场铃响，一家人循着广播在门口团聚。',
      10,
      8,
    ],
    ending: '母亲把围巾绕在孩子脖子上。护士送了你一卷新纱布。',
    kit: true,
  },
  {
    title: '锅炉房的白汽',
    effect: 'steam',
    lead: '澡堂外白汽直冒，值班师傅怀疑是旧管道裂了。',
    stops: [
      [13, '漏水的声音从地板下传来。', '关掉进水阀'],
      [3, '旧型号的管箍只剩两只。', '领管箍'],
      [13, '师傅已经把裂口清理干净。', '拧紧管箍试水'],
    ],
    ending: '老澡堂又开了。师傅往你的暖壶里灌满了热水。',
    heal: 20,
  },
  {
    title: '两张不同的月票',
    lead: '有人拿着同号月票坐车，售票员不敢让两个老人中途下车。',
    stops: [
      [12, '月票背面都有编号，再仔细看看。', '比对钢印'],
      [10, '报刊亭留着去年和今年的两份样票。', '核对年份'],
      [12, '旧票是老两口保留的结婚纪念。', '解释误会'],
    ],
    ending: '两人用新票上了车，旧票又夹回相册。',
  },
]
export const story = (g) => episodes[g.bulletin.id]
export const stopAt = (g) =>
  g.bulletin.alternate ? story(g).fork[1] : story(g).stops[g.bulletin.step]
export const effect = (g) => story(g).effect
export function broadcast(g, random = Math.random) {
  const shift = hour(g) >= 6 && hour(g) < 18 ? 'day' : 'night'
  const pool = episodes
    .map((_, i) => i)
    .filter((i) => (!episodes[i].shift || episodes[i].shift === shift) && i !== g.bulletin?.id)
    .filter(
      (i) => frozen(g) || (!['snow', 'crash'].includes(episodes[i].effect) && !episodes[i].winter),
    )
  const fresh = pool.filter((i) => !g.completed.includes(i))
  const bag = fresh.length ? fresh : pool
  g.bulletin = {
    id: bag[Math.floor(random() * bag.length)],
    step: 0,
    taken: false,
    until: g.minutes + 150,
  }
}
export function initCity(g) {
  if (g.patrol) g.patrol.reason ??= '顺走零钱'
  g.minutes ??= 20 * 60 + 30
  g.hp ??= 100
  g.condition ??= 100
  g.kits ??= 1
  g.completed ??= []
  g.clippings ??= []
  if (!g.bulletin) broadcast(g)
}
export function news(g) {
  const b = g.bulletin,
    scene = story(g)
  return (
    scene.lead +
    '\n\n' +
    (b.taken
      ? '第 ' + (b.step + 1) + ' 站　' + stopAt(g)[1]
      : '尚未接手，约 ' + Math.ceil((b.until - g.minutes) / 2) + ' 秒后换台') +
    '\n' +
    pins[stopAt(g)[0]].name +
    ' · ' +
    stopAt(g)[2] +
    '　报酬 ' +
    (b.alternate ? scene.fork[3] : 18) +
    ' 元'
  )
}
export function report(g, id, alternate = false) {
  const b = g.bulletin
  if (g.heat || !b.taken || stopAt(g)[0] !== id) return '暂时无法处理。'
  const scene = story(g)
  if (alternate) {
    if (!scene.fork || b.step !== 1) return '这里没有其他线索。'
    if (scene.fork[5] === 'taxi' && !g.drive) return '请先上车，再安排接送。'
    if (scene.fork[5] === 'mechanic' && g.role !== 2) return '需要机修工的工具，请选择标记路口。'
    b.alternate = true
  }
  b.step++
  if (b.step < scene.stops.length) return stopAt(g)[1] + ' 去' + pins[stopAt(g)[0]].name
  const [ending, cash, rep] = b.alternate ? scene.fork.slice(2) : [scene.ending, 18, 4]
  g.cash += cash
  g.rep += rep
  if (scene.heal) g.hp = Math.min(100, g.hp + scene.heal)
  if (scene.kit && !b.alternate) g.kits++
  if (scene.repair && !b.alternate) g.condition = 100
  if (!g.completed.includes(b.id)) g.completed.push(b.id)
  g.clippings.unshift(
    '第' +
      (Math.floor(g.minutes / 1440) + 1) +
      '天 ' +
      clock(g) +
      '　' +
      scene.title +
      '\n' +
      ending,
  )
  g.clippings.length = Math.min(10, g.clippings.length)
  broadcast(g)
  return ending + ' +' + cash + ' 元，人缘 +' + rep
}
