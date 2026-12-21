import { entrances, landmarks } from './outskirts.js'

// Each shop's floor plan, character and tools are chosen together. Public
// infrastructure stays staffed day and night, unlike downtown retailers.
const workplaces = [
  [
    '绞车房',
    '绞车工老曲',
    '试开绞车',
    '先给井下打两声铃，再动手柄。',
    '钢索绷紧了，空斗从井口慢慢升起。',
    '绞车',
    'work',
    ['工具墙', '油桶', '长椅'],
  ],
  [
    '发射台',
    '播音员小彭',
    '校对频率',
    '调到九十六兆赫，山下就能听见。',
    '指针停在红线上，耳机里响起了松北台的报时声。',
    '调频台',
    'talk',
    ['窗户', '档案柜', '沙发'],
  ],
  [
    '理货所',
    '理货员叶姐',
    '校验台秤',
    '空秤先归零，货主才放心。',
    '砝码沿铜尺滑动，秤杆终于平了。',
    '台秤',
    'read',
    ['档案柜', '长椅', '货架'],
  ],
  [
    '船台',
    '船匠马叔',
    '转动舵轮',
    '这只舵轮是从第一艘拖轮上拆下来的。',
    '舵轮带动连杆，模型船尾转向了右舷。',
    '舵轮',
    'work',
    ['工具墙', '轮胎', '油桶'],
  ],
  [
    '灯塔',
    '守灯人方姨',
    '点亮航灯',
    '有雾的时候，过江全靠这盏灯。',
    '光束绕过舷窗，照亮了墙上的旧航线。',
    '航灯',
    'wave',
    ['窗户', '长椅', '书架'],
  ],
  [
    '职工宿舍',
    '夜班工人',
    '收听夜话',
    '师傅们下夜班，爱听一段评书。',
    '收音机里说到武松上山，宿舍里没人困了。',
    '收音机',
    'eat',
    ['窗户', '床铺', '沙发'],
  ],
  [
    '卫生所',
    '值班护士',
    '整理药箱',
    '蓝瓶装的是碘酒，记得放高些。',
    '纱布和药棉分开装好，出诊箱扣上了。',
    '药箱',
    'work',
    ['药柜', '病床', '长椅'],
  ],
  [
    '邮电所',
    '邮递员',
    '接通长途',
    '听见长音再拨号。',
    '听筒里传来外地亲人报平安的声音。',
    '电话',
    'talk',
    ['档案柜', '书架', '长椅'],
  ],
  [
    '钟表修理',
    '修表匠',
    '给座钟上弦',
    '慢慢转，发条有劲了就停。',
    '钟摆动了，分针走过十二点。',
    '时钟',
    'work',
    ['工具墙', '长椅', '档案柜'],
  ],
  [
    '阅览室',
    '图书管理员',
    '打开台灯',
    '窗边留着一摞旧报纸。',
    '暖光下的报纸记着松花江第一次通航的日期。',
    '台灯',
    'read',
    ['书架', '沙发', '书架'],
  ],
  [
    '供热站',
    '司炉工',
    '拧开热水',
    '先放气，暖气才能热起来。',
    '阀门排出一团白汽，整排暖气片都热了。',
    '水管',
    'work',
    ['工具墙', '油桶', '工具墙'],
  ],
]
export function addOuterBlocks(buildings) {
  for (const [i, entry] of entrances.entries()) {
    const { x, z, angle, bx, bz, gate, porch } = entry
    const index = gate ? i : 5 + ((i * 5 + Math.floor(i / 7)) % 6)
    const [kind, host, task, hint, line, item, gesture, arrangement] = workplaces[index]
    const key = buildings.length
    const district =
      z < -100 ? '白桦岭' : x < 0 ? (z > 65 ? '西江渡口' : '西山煤场') : z > 60 ? '老船坞' : '东郊货站'
    const name = gate ? landmarks[i].name : kind
    buildings.push({
      key,
      id: -1,
      x,
      z,
      bx,
      bz,
      angle,
      gate,
      outer: true,
      face: Math.cos(angle) >= 0 ? 1 : -1,
      big: gate,
      kind,
      name,
      host,
      task,
      hint,
      line,
      gesture,
      stamp: item,
      address: district + ' ' + (i + 1) + ' 号',
      approach: { ...porch, frontX: x, arrivalYaw: angle, name, key },
      furniture: [...arrangement, item],
    })
  }
}
