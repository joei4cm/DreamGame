import { addOuterBlocks } from './doorplates.js'
export const pins = [
  { x: 14, z: -9, frontX: 16, name: '工人文化宫', sign: '工 人 文 化 宫' },
  { x: -15, z: -9, frontX: -16, name: '红星录像厅', sign: '红 星 录 像 厅' },
  { x: -26, z: 9, frontX: -24, name: '小卖部', sign: '友 谊 食 杂 店' },
  { x: 14, z: 31, frontX: 16, name: '修车铺', sign: '顺 发 修 理 部' },
  { x: 26, z: -9, frontX: 24, name: '派出所', sign: '松 北 派 出 所' },
  { x: 54, z: -9, frontX: 60, name: '火车站', sign: '松 北 站' },
  { x: -14, z: 31, frontX: -16, name: '职工医院', sign: '市 二 院 门 诊' },
  { x: -14, z: -49, frontX: -20, name: '铸造车间', sign: '第 一 铸 造 厂' },
  { x: 14, z: 9, frontX: 16, name: '饺子馆', sign: '老 王 家 饺 子' },
  { x: -14, z: 9, frontX: -16, name: '电话亭', sign: '公 用 电 话' },
  { x: 26, z: 9, frontX: 24, name: '报刊亭', sign: '晚 报 零 售' },
  { x: 13, z: -31, frontX: 16, name: '家属院', sign: '一 厂 家 属 院' },
  { x: -54, z: -8, frontX: -56, name: '公交总站', sign: '一 路 电 车' },
  { x: 54, z: 31, frontX: 56, name: '老澡堂', sign: '人 民 浴 池' },
]

// Outer faces of each block, ordered as south-west, south-east, north-west, north-east.
const landmarks = {
  '20,-20': [0, 4, 11, -1],
  '-20,-20': [-1, 1, -1, -1],
  '-20,20': [-1, 6, 2, 9],
  '20,20': [3, -1, 8, 10],
  '-60,-20': [-1, 12, -1, -1],
  '60,20': [13, -1, -1, -1],
}
const venues = [
  ['剧场', '放映员老周', '检查放映机', '空座上搭着一条围巾，银幕上又亮起了黑白的松北。', '幕布'],
  ['影厅', '小孟', '倒带试播', '录像带咔哒一响，雪花里传来武打片的锣鼓。', '磁带'],
  ['商店', '兰姨', '清点汽水', '柜台底下藏着一箱橘子汽水，瓶盖上都结了霜。', '汽水'],
  ['车间', '大勇', '试转电机', '换过轴承的电机转起来，不再有刺耳的杂音。', '齿轮'],
  ['值班室', '陈所长', '翻阅值班簿', '最后一栏记着一辆借出的独轮车。', '警徽'],
  ['候车室', '检票员小刘', '核对时刻', '开往北边的小慢车今晚晚点，候车室里有人泡上了面。', '车票'],
  ['诊室', '王大夫', '整理药箱', '搪瓷缸里还泡着温度计，窗台上晾着洗好的纱布。', '药箱'],
  ['车间', '马师傅', '给机床送电', '厂里的第一台机床是工人们用爬犁拉进来的。', '钢锭'],
  ['饭馆', '王大娘', '下锅煮饺子', '三开水，饺子浮了上来。大娘在盘边多搁了一瓣蒜。', '水饺'],
  ['电话局', '话务员小乔', '接通长途', '电话那头传来一句，妈，年三十我准能到家。', '听筒'],
  ['书店', '报童亮亮', '翻看晚报', '副刊上印着厂里的征文，题目叫《我家窗外的烟囱》。', '晚报'],
  ['民居', '张大爷', '打开收音机', '评书刚讲到紧要处，屋里屋外的人都安静下来。', '暖壶'],
  ['候车室', '调度员胡姐', '拨动发车牌', '一张月票，能坐一整月从家属院到厂子的早班车。', '月票'],
  ['浴池', '搓澡师傅', '拧开热水', '池子边上热气腾腾，木牌上刻着一个褪了色的号码。', '手牌'],
]
const neighbours = [
  ['民居', '家属楼', '孙奶奶', '打开收音机', '窗台上搁着刚冻好的梨，炉台上温着一锅酸菜。', '冻梨'],
  ['书店', '旧书社', '杜老师', '翻开旧书', '书页里夹着一张毕业照，背面写着常回松北看看。', '书签'],
  ['饭馆', '面馆', '于师傅', '端碗热面', '碗底卧着个荷包蛋，师傅说今天算他请。', '面碗'],
  ['车间', '钟表修理', '老贺', '给座钟上弦', '滴答声重新响起，店里的钟又走到了一起。', '发条'],
  ['商店', '供销社', '田姐', '整理年货', '柜台上摆着成捆的红纸和刚拆封的大白兔糖。', '糖纸'],
  ['影厅', '小放映室', '小姜', '放映老胶片', '银幕上是老厂第一次开炉的影像。', '胶片'],
  ['民居', '职工宿舍', '许师傅', '收听夜话', '宿舍墙上贴着夜班表，暖气片烘着棉手套。', '手套'],
  ['诊室', '卫生所', '白护士', '盘点纱布', '小药箱里压着好几封手写的感谢信。', '红十字'],
  ['值班室', '居委会', '林主任', '查看通知', '年夜饭凑桌的名单上又多了两个名字。', '红纸'],
  ['电话局', '邮电所', '李师傅', '分拣家书', '邮戳从天南海北来，信封上贴的都是一枚小小的虎。', '邮票'],
  ['商店', '副食店', '梅姐', '称半斤瓜子', '铁皮桶刚揭开，炒瓜子的香味就飘到了街上。', '秤砣'],
]
const streets = ['北岗', '工农', '东风', '红旗', '新安', '南岗', '厂前', '建设']
export const buildings = []
for (const bx of [-60, -20, 20, 60])
  for (const bz of [-60, -20, 20, 60]) {
    const big = bx === -20 && bz === -60 ? 7 : bx === 60 && bz === -20 ? 5 : -1
    for (let k = 0; k < (big >= 0 ? 1 : 4); k++) {
      const id = big >= 0 ? big : (landmarks[[bx, bz]]?.[k] ?? -1)
      const face = k < 2 ? 1 : -1,
        key = buildings.length
      const x = big >= 0 ? bx : bx + (k % 2 ? 4.18 : -4.18),
        z = bz + face * (big >= 0 ? 7.96 : 7.94)
      const [kind, title, host, task, line, stamp] =
        id < 0
          ? neighbours[key % neighbours.length]
          : [venues[id][0], pins[id].name, ...venues[id].slice(1)]
      const address = streets[(bz + 60) / 20 + (face > 0 ? 1 : 0)] + '街 ' + (Math.round(x) + 70) + ' 号'
      const name = id < 0 ? address.slice(0, 2) + title : title
      buildings.push({
        key,
        bx,
        bz,
        id,
        face,
        x,
        z,
        big: big >= 0,
        kind,
        name,
        host,
        task,
        line,
        stamp,
        address,
        approach: { x: Math.round(x), z: Math.round(z + face * 3), frontX: x, name, key },
      })
    }
  }

// Keep 0–57 stable for old deliveries, interior saves and stamp collections.
export const oldTownCount = buildings.length
const waterfront = [
  ['松林小区', '民居', '门卫刘叔', '收听评书', '红窗花映在搪瓷茶盘上。', '窗花'],
  ['松北小学', '学校', '顾老师', '翻开练习册', '最后一页画着江边的冰滑梯。', '粉笔'],
  ['红旗早市', '商店', '田婶', '打开果箱', '冻梨在冷水里结出一层薄冰。', '冻梨'],
  ['汽车行', '车间', '齐师傅', '试车床', '老师傅听发动机的声音就知道该换哪根皮带了。', '车钥匙'],
  ['江景花园', '民居', '管理员何姐', '调好广播', '隔着双层窗也能听见桥上的列车。', '江景'],
  ['江畔冰场', '候车室', '曲教练', '看圈速表', '木牌上密密麻麻地写满了孩子们的名字。', '冰刀'],
  ['滨江小铺', '商店', '店员杨姐', '整理货架', '柜台里留着第一笔生意的手写小票。', '账本'],
  ['松花江', '候车室', '船工韩叔', '翻看轮渡表', '封江了，售票员把明年第一班船圈了起来。', '船票'],
]
for (const [i, [name, kind, host, task, line, stamp]] of waterfront.entries()) {
  const x = (i % 4) * 40 - 60,
    face = i < 4 ? -1 : 1,
    z = 100 + face * 7.94
  const key = buildings.length,
    id = pins.length
  const approach = { x, z: 100 + face * 11, frontX: x, name, key }
  pins.push({
    x,
    z: approach.z,
    frontX: x,
    name,
    sign: id === 21 ? '松 花 江 码 头' : Array.from(name).join(' '),
  })
  buildings.push({
    key,
    id,
    bx: x,
    bz: 100,
    x,
    z,
    face,
    kind,
    host,
    task,
    line,
    stamp,
    approach,
    name,
    big: true,
    address: (face < 0 ? '红旗街 ' : '滨江路 ') + (x + 72) + ' 号',
  })
}
export const centralCount = buildings.length
addOuterBlocks(buildings)
export function doorway(g) {
  if (g.drive || g.inside) return null
  return buildings.find((b) =>
    b.outer
      ? Math.hypot(g.x - b.approach.x, g.z - b.approach.z) < 3.4 || Math.hypot(g.x - b.x, g.z - b.z) < 2.6
      : Math.abs(g.x - b.x) < (b.big ? 8 : 4.15) && (g.z - b.z) * b.face > 0 && (g.z - b.z) * b.face < 5.61,
  )
}

export function streetLamp(x, z, i) {
  return x === 20 && z === -20 && i === 0 ? -1.126 : -9.782
}
export const busStop = { x: -73.67, z: -17.4, angle: 0, w: 1.31, l: 4.78 }
