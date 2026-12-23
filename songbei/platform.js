// The platform investigation belongs to the current identity. Never serialize a
// pointer, renderer or held key. A resumed pursuit waits for deliberate input.
import { news } from './residents.js'
export function newRun() {
  return { phase: 'desk', finds: 0, suspicion: 0, questions: [], trust: false }
}
export const objects = [
  [238, 304, 119, 76, '废票 · 317 号，已注销'],
  [764, 159, 111, 73, '存根 · 317 号，领取人空白'],
  [538, 358, 98, 61, '钥匙 · 二站台寄存柜'],
]
export function inspectDesk(s, x, y) {
  const index = objects.findIndex(([a, b, w, h]) => ((x - a) / w) ** 2 + ((y - b) / h) ** 2 <= 1)
  if (index < 0) return '没发现异常。试试票据、账本和钥匙。'
  s.finds |= 1 << index
  return objects[index][4]
}
export function resetTrail(s) {
  Object.assign(s, { phase: 'trail', metres: 0, gap: 6, clock: 0, risk: 0 })
}
export function signal(s) {
  const cycle = s.clock % 5.6
  if (s.metres >= 17) return s.gap < 3.4 ? 'close' : s.gap > 7.8 ? 'approach' : 'photo'
  return cycle < 3.25 ? 'walk' : cycle < 4.06 ? 'warn' : cycle < 5.16 ? 'turn' : 'wait'
}
export function shadow(s, held, dt) {
  if (s.phase !== 'trail') return
  const cue = signal(s)
  const before = s.metres
  if (cue === 'walk') s.metres = Math.min(17, s.metres + 1.46 * dt)
  s.clock += dt
  s.gap = Math.max(0, s.gap + s.metres - before - (held ? 1.32 * dt : 0))
  const seen = held && cue === 'turn'
  s.risk = Math.max(0, s.risk + dt * (seen ? 1.26 : s.gap < 3.4 ? 1 : s.gap > 9.6 ? 0.56 : -0.42))
  if (s.risk >= 1 || s.gap < 1.6 || s.gap > 12) s.phase = s.gap > 9.6 ? 'lost' : 'caught'
}
export function photograph(s) {
  if (s.phase !== 'trail' || signal(s) !== 'photo') return false
  s.phase = 'swear'
  return true
}
// The photo contradicts the alibi. Only the *cancelled* ticket contradicts
// his second claim. Pushing for a name closes off the voluntary deposition.
export function question(s, id) {
  const alibi = s.phase === 'swear'
  if (!alibi && s.phase !== 'snap') return
  if (!['photo', 'ticket', 'stub', 'promise', 'press'].includes(id)) return
  if (!s.questions.includes(id)) s.questions.push(id)
  if (id === 'press') {
    s.suspicion++
    return 'push'
  }
  if (id === 'promise') {
    s.suspicion = 0
    return 'promise'
  }
  if (id === (alibi ? 'photo' : 'ticket')) {
    s.phase = alibi ? 'snap' : 'stamp'
    return s.phase
  }
  s.suspicion++
  return 'dodge'
}
export function platformCase(s, { popup, scene, desk, trail, exhibits, exit, shelve }) {
  function begin() {
    if (s.phase === 'desk') {
      popup('松北站 · 失物招领处', '拖动手电，点取三件物证。', [
        [
          '循着脚印去站台',
          () => {
            if (s.finds === 7) s.phase = 'brief'
            begin()
          },
        ],
      ])
      desk(s)
    } else if (s.phase === 'brief') {
      scene('chase', '小乔 · 二站台', '按住跟踪，松开停步。他回头时别动。', [['开始跟踪', retry]])
    } else if (s.phase === 'trail') {
      popup('二站台 · 暗中跟随', '按住跟踪，松开停步。他回头时别动。', [])
      trail(s, begin)
    } else if (s.phase === 'caught') {
      scene('caught', '暴露了', '戒备太高。看见回头预警就松手。', [['再跟一次', retry]], 1)
    } else if (s.phase === 'lost') {
      popup('跟丢了', '他混进了人群。趁他背对你时跟紧。', [['再跟一次', retry]])
    } else if (s.phase === 'stamp') {
      scene(
        'stamp',
        '卢师傅 · 票的背面',
        '一枚指印旁，还有一枚没干透。',
        [
          [s.suspicion ? '先收起相机，承诺保密' : '收起相机，替他保密', () => finish(true)],
          ['逼他说出名字', () => finish(false)],
        ],
        2,
      )
    } else if (s.phase === 'done') {
      scene(
        s.trust ? 'tender' : 'refuse',
        '两枚手印',
        s.trust ? '卢师傅同意在放映之夜出面。' : '证人拒绝出面。两枚手印仍收入案卷。',
        [['拼合案卷', exit]],
        s.trust ? 5 : 4,
      )
    } else ask()
    if (s.phase !== 'done') shelve?.(exit)
  }
  function retry() {
    resetTrail(s)
    begin()
  }
  function finish(quiet) {
    s.trust = quiet && s.suspicion < 2
    s.phase = 'done'
    begin()
  }
  function ask(response = s.phase) {
    const pair = s.phase === 'swear'
    const doubted = s.suspicion > 0
    const challenge = pair
      ? '他否认去过站台。出示物证，反驳这句话。'
      : '他说送的是车票。哪件物证能推翻他的说法？'
    const choose = (id) => () => {
      const reply = question(s, id)
      if (reply === 'stamp') return begin()
      ask(reply)
      shelve?.(exit)
    }
    const options = [
      ['出示领取存根', choose('stub')],
      ['出示注销车票', choose('ticket')],
      ['出示站台照片', choose('photo')],
    ]
    if (doubted) options.push(['放缓语气，保证不点名', choose('promise')])
    else options.push(['追问收件人', choose('press')])
    scene(
      response === 'promise' ? s.phase : response,
      '行李房 · 卢师傅',
      challenge +
        '\n' +
        (s.suspicion > 1 ? '他快要拒绝作证了。' : doubted ? '他开始戒备。' : '他愿意聊下去。'),
      options,
      doubted ? 1 : 2,
    )
    exhibits?.(s)
  }
  begin()
}

export function deposit(g, t) {
  if (t.ticketRecorded || !t.station?.trust) return false
  t.ticketRecorded = true
  news(g, '卢师傅带来一张废票，和一份自愿签下的证词。')
  return true
}
