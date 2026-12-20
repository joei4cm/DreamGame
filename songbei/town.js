export const roles = ['民警', '出租车司机', '机修工']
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
  { x: -54, z: -9, frontX: -56, name: '公交总站', sign: '一 路 电 车' },
  { x: 54, z: 31, frontX: 56, name: '老澡堂', sign: '人 民 浴 池' },
]
// Each clue is earned in the world. A wrong deduction leaves the case open.
export const stories = [
  [
    [
      0,
      '雪地里的失物',
      '文化宫散场，放映员老周说装着全班工钱的蓝布包没了。台阶上只有一道拖痕，通向录像厅。',
      '登记报案',
    ],
    [
      1,
      '借来的推车',
      '老板递来一本磁带租借簿。八点十分，穿棉大衣的送货员借走了独轮车，说是要给食杂店送汽水。',
      '记下口供',
    ],
    [
      2,
      '汽水箱底',
      '木箱卡着一块蓝布，车把上系着顺发修理部的牌子。店主说送货员一路都在找失主。',
      '封存物证',
    ],
    [
      3,
      '蓝布包的去向',
      '修车师傅打开寄存柜。包里的钱一分没少，布角破口与箱底的碎布吻合。有人报过失物吗？',
      '核对登记',
    ],
    [
      4,
      '写下结案意见',
      '值班簿上八点十五分有送货员的报失电话。结合现在的证据，应该如何处理？',
      '核实身份，归还失物',
      '以盗窃罪拘留送货员',
    ],
  ],
  [
    [5, '末班车以后', '南边来的旅客提着一兜冻梨，想去职工医院陪护。路滑，师傅慢点开。', '让乘客上车'],
    [6, '一碗热汤', '到医院了。护士说夜班的同事都没顾上吃饭，能再跑一趟吗？', '接下夜班订单'],
    [8, '韭菜鸡蛋馅', '老王把饭盒摞成一摞，用棉被仔细裹好。', '装车送往医院'],
    [6, '雪夜的灯', '白大褂们站在雪里等你。有人掏出两张十块钱，塞进了副驾驶的手套箱。', '交付热饭'],
  ],
  [
    [7, '车间停电', '老师傅拍了拍一台老电机。家属院锅炉的水泵停了，去顺发领一套轴承。', '接下检修单'],
    [3, '旧件换新', '师傅从油纸里找出轴承，又借你一把扳手。', '领走工具'],
    [11, '暖气回来了', '地下室的灯亮了，铁管里又有了水声。快回厂报平安。', '装好水泵'],
    [7, '交班', '夜班师傅往你手里塞了杯热茶。再过五分钟，交班的汽笛就响了。', '签字交班'],
  ],
]
export const sideJobs = [
  [10, 12, '最后一捆晚报', '给公交总站捎一捆晚报。', '报纸分到了末班车司机手里。'],
  [9, 4, '电话亭里的钱包', '把遗失的钱包送到派出所。', '失主赶了回来，连声道谢。'],
  [13, 8, '澡堂子的饭票', '替退休工人捎回一叠饭票。', '老王给工友们留了热菜。'],
]
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
export function begin(role) {
  return {
    role,
    x: 0,
    z: 0,
    angle: 0,
    cash: 18,
    rep: 0,
    heat: 0,
    step: 0,
    time: 0,
    walk: 0,
    drive: role === 1,
    car: role === 1 ? { x: 0, z: 0, angle: 0 } : { x: 3.46, z: -1.23, angle: -0.94 },
    used: [],
    jobs: [],
    job: null,
    patrol: null,
    crime: 0,
  }
}
export const current = (g) => stories[g.role][g.step]
export const target = (g) =>
  g.job !== null
    ? sideJobs[g.job][1]
    : (current(g)?.[0] ?? sideJobs.find((_, i) => !g.jobs.includes(i))?.[0])
export function nearest(g) {
  const id = pins.findIndex((p) => dist(g, p) < 5.4)
  return id
}
export function walkable(x, z, driving = false) {
  const axis = (v) => Math.abs(v - Math.round(v / 40) * 40)
  const limit = driving ? 8.48 : 11.5
  return Math.abs(x) < 56 && Math.abs(z) < 56 && (axis(x) < limit || axis(z) < limit)
}
// Older saves can place the centre of a car on the doorstep. Project it back to the curb.
export function parkAtCurb(point) {
  const dx = point.x - Math.round(point.x / 40) * 40,
    dz = point.z - Math.round(point.z / 40) * 40
  const { x, z } = point
  if (Math.abs(dx) < Math.abs(dz)) return { x: x - dx + clamp(dx, -8, 8), z }
  return { x, z: z - dz + clamp(dz, -8, 8) }
}
// Preserve the direction of the parked car, and step out onto the open side.
export function changeSeat(g) {
  if (!g.drive) {
    if (dist(g, g.car) > 4) return false
    Object.assign(g, { x: g.car.x, z: g.car.z, angle: g.car.angle ?? 0, drive: true })
    return true
  }
  for (const side of [-1, 1]) {
    const x = g.x + Math.cos(g.angle) * side * 1.76,
      z = g.z - Math.sin(g.angle) * side * 1.76
    if (walkable(x, z)) {
      Object.assign(g, { x, z, drive: false })
      return true
    }
  }
  return false
}
export function update(g, dx, dz, dt) {
  g.time += dt
  const n = Math.hypot(dx, dz)
  if (n > 0.01) {
    const startX = g.x,
      startZ = g.z
    const len = dt * (g.drive ? 16 : 7.6)
    const x = g.x + (dx / n) * len,
      z = g.z + (dz / n) * len
    g.angle = Math.atan2(dx, dz)
    if (walkable(x, g.z, g.drive)) g.x = x
    if (walkable(g.x, z, g.drive)) g.z = z
    g.walk += Math.hypot(g.x - startX, g.z - startZ)
  }
  if (g.drive) Object.assign(g.car, { x: g.x, z: g.z, angle: g.angle })
  if (g.patrol) {
    const p = g.patrol,
      d = dist(p, g)
    if (d < 1.9 || g.time - g.crime >= 31) {
      const caught = d < 1.9
      if (caught) {
        g.cash = Math.max(0, g.cash - 36)
        g.x = 26
        g.z = -6
        g.drive = false
      }
      g.heat = 0
      g.patrol = null
      return caught ? '被巡警带回，罚款 36 元。' : '追捕结束，街坊还记得这件事。'
    }
    // Patrol follows the thief’s footprints along the same open streets.
    const last = p.path.at(-1) || p
    if (dist(last, g) > 0.65) p.path.push({ x: g.x, z: g.z })
    const next = p.path[0] || g,
      l = dist(next, p),
      a = Math.min(1, (dt * (7.8 + g.heat)) / Math.max(l, 0.001))
    p.x += (next.x - p.x) * a
    p.z += (next.z - p.z) * a
    if (a === 1) p.path.shift()
  }
}
export function choices(g, id) {
  const out = [],
    task = current(g),
    side = sideJobs.findIndex((q) => q[0] === id)
  if (task && task[0] === id) {
    out.push([task[3], 'solve'])
    if (task[4]) out.push([task[4], 'wrong'])
  }
  if (g.job !== null && sideJobs[g.job][1] === id) out.push(['交付 · ' + sideJobs[g.job][2], 'deliver'])
  if (side >= 0 && !g.jobs.includes(side) && g.job === null) out.push([sideJobs[side][3], 'accept'])
  if (!g.used.includes(id))
    out.push(['帮忙扫雪 · +3 元', 'help'], ['顺走零钱 · +15 元 / 触发追捕', 'steal'])
  return out
}
export function action(g, id, op) {
  if (nearest(g) !== id || !choices(g, id).some((a) => a[1] === op)) return '请在地点旁选择可用行动'
  if (op === 'wrong') {
    g.rep--
    return '证据不足。箱底的碎布和报失时间都支持意外，重新核对案卷。'
  }
  if (op === 'solve') {
    if (g.role === 1 && !g.drive) return '先回到黄色出租车旁上车。'
    if (g.heat) return '先处理追捕，再继续任务。'
    g.step++
    g.rep += 2
    if (current(g)) return '下一站 · ' + pins[current(g)[0]].name
    g.cash += g.role === 1 ? 30 : 24
    return [
      '失物已归还，送货员洗清嫌疑。案件办结。',
      '夜班跑完了。车里还留着饺子香。',
      '暖气恢复，家属院亮起了一盏盏灯。',
    ][g.role]
  }
  if (op === 'accept') {
    g.job = sideJobs.findIndex((q) => q[0] === id)
    return '请去' + pins[target(g)].name
  }
  if (op === 'deliver') {
    const msg = sideJobs[g.job][4]
    g.cash += 9
    g.rep += 3
    g.jobs.push(g.job)
    g.job = null
    return msg
  }
  g.used.push(id)
  if (op === 'steal') {
    g.cash += 15
    g.rep -= 5
    g.heat = Math.min(3, g.heat + 1)
    g.crime = g.time
    const z = Math.round(g.z / 40) * 40,
      x = Math.round(g.x / 40) * 40
    const along = Math.abs(z - g.z) < 11.5
    g.patrol = {
      x: along ? g.x + (g.x > 0 ? -17 : 17) : g.x,
      z: along ? g.z : g.z + (g.z > 0 ? -17 : 17),
      path: [],
    }
    return '有人报了警，巡警正在追你！'
  }
  g.cash += 3
  g.rep += 1
  return '门口的雪扫干净了，街坊记下了你的人情。'
}
// One-metre street grid. Return only the turns so a route also works at driving speed.
export function route(from, to) {
  const encode = (x, z) => (x + 56) * 113 + z + 56
  const decode = (id) => ({ x: Math.floor(id / 113) - 56, z: (id % 113) - 56 })
  const start = encode(clamp(Math.round(from.x), -55, 55), clamp(Math.round(from.z), -55, 55))
  if (from.drive) to = parkAtCurb(to)
  const end = encode(to.x, to.z)
  const prev = new Map([[start, null]]),
    queue = [start]
  for (let i = 0; i < queue.length; i++) {
    const a = queue[i]
    if (a === end) break
    for (const d of [1, -1, 113, -113]) {
      const b = a + d,
        p = decode(b)
      if (!prev.has(b) && walkable(p.x, p.z, from.drive)) {
        prev.set(b, a)
        queue.push(b)
      }
    }
  }
  if (!prev.has(end)) return []
  let path = [],
    delta = 0
  for (let a = end; a !== start; a = prev.get(a)) {
    if (a - prev.get(a) !== delta) path.unshift(decode(a))
    delta = a - prev.get(a)
  }
  return path
}
