import { day, gathering, hurt, note, residents } from './residents.js'
import { remember } from './living.js'
import { weather, frozen } from './seasons.js'
import { buildings } from './addresses.js'

const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const visit = (g, n) => g.block?.friends?.[n.id]
const buddy = (g, n) => !!g.block?.stroll && g.block.stroll.id === n.id
const upset = (g, n) => g.block?.history?.[n.id]?.upset
const finish = 28

// A direct threat leaves a grievance. Bystanders only remember witnessing it.
// A second hit during the same pursuit shouldn't erase older history entries.
export function scare(g, n) {
  if (!n || n.hidden) return
  if (!(n.threatUntil > g.time)) {
    hurt(g, n.id, '你把枪口对准了我。我现在看见你还发怵。')
    n.threatUntil = g.time + 65
  }
  n.alertUntil = g.time + 65
  n.fleeUntil = g.time + 5
  n.fleeX = g.x
  n.fleeZ = g.z
  n.running = true
  n.rest = 0
  n.at = n.path = null
  delete n.emote
  if (buddy(g, n)) stopWalk(g, n)
}

function emote(g, n, gesture, text, duration = 3) {
  n.emote = { gesture, text, start: g.time, until: g.time + duration }
}
function stopWalk(g, n) {
  delete g.block.stroll
  n.path = null
  n.checkAt = 0
  n.rest = 0
}
function available(g, n) {
  return (
    !g.drive &&
    !g.inside &&
    !g.block.boat &&
    !g.heat &&
    !g.arms?.drawn &&
    !n.hidden &&
    !(n.hurtUntil > g.minutes) &&
    !(n.fleeUntil > g.time) &&
    !upset(g, n) &&
    distance(g, n) < 3.51
  )
}

function startWalk(g, n) {
  if (!available(g, n) || g.block.stroll || visit(g, n)?.walkDay === day(g)) return '改天再走吧。'
  g.block.stroll = {
    id: n.id,
    day: day(g),
    until: g.minutes + 180,
    meters: 0,
    trail: [],
    last: { x: g.x, z: g.z },
  }
  n.at = n.path = null
  n.wait = n.rest = 0
  emote(g, n, 'wave', '走，陪你溜达一圈。')
  return '一起步行 28 米，等我跟上。上车或走散就先告别。'
}

// Follow the player's actual breadcrumb trail around corners. Never teleport or
// count the distance to the player as progress. The regular walker handles crowds.
export function walkAlong(g, n) {
  if (!buddy(g, n)) return
  const trip = g.block.stroll
  const apart = distance(n, g)
  if (
    apart > 14 ||
    g.drive ||
    g.block.boat ||
    g.heat ||
    g.arms?.drawn ||
    n.hidden ||
    n.hurtUntil > g.minutes ||
    n.fleeUntil > g.time ||
    g.minutes > trip.until ||
    day(g) !== trip.day ||
    g.meeting?.person === n.id ||
    upset(g, n)
  ) {
    stopWalk(g, n)
    emote(g, n, 'wave', '改天再走吧。')
    return
  }

  const stride = distance(trip.last, g)
  if (stride >= 0.46) {
    if (stride < 1 && apart < 6) trip.meters += stride
    trip.last = { x: g.x, z: g.z }
    trip.trail.push(trip.last)
    if (trip.trail.length > 26) trip.trail.shift()
  }
  if (trip.meters >= 10 && !trip.story) {
    trip.story = true
    emote(g, n, 'talk', residents[n.id].question, 5)
  }
  if (trip.meters >= finish && apart < 3.6) {
    stopWalk(g, n)
    remember(g, n.id, 1)
    visit(g, n).walkDay = day(g)
    note(g, n.id, '散步', '那天咱俩压马路，我把心事说出来，心里就亮堂了。')
    g.rep++
    n.angle = Math.atan2(g.x - n.x, g.z - n.z)
    n.rest = 3.4
    emote(g, n, 'wave', '到啦！人缘 +1', 4)
    return
  }
  if (apart < 1.85) {
    n.angle = Math.atan2(g.x - n.x, g.z - n.z)
    trip.trail.length = 0
    n.path = null
    return { wait: true }
  }
  while (trip.trail.length && distance(trip.trail[0], n) < 0.58) trip.trail.shift()
  return { door: trip.trail[0] || trip.last, speed: Math.min(6.5, 1 + apart) }
}

const professions = [
  'read',
  'work',
  'eat',
  'wave',
  'work',
  'carry',
  'work',
  'carry',
  'read',
  'talk',
  'work',
  'read',
]
function service(g, n) {
  const kind = professions[n.id % 12]
  if (kind === 'work' && g.condition < 100 && distance(g, g.car) < 5)
    return [
      '请师傅调车 · 3 元',
      'work',
      '老车打火听着费劲，我帮你紧了紧线。车况 +15',
      3,
      () => {
        g.condition = Math.min(100, g.condition + 15)
      },
    ]
  if (g.hp < 100 && (kind === 'eat' || n.id % 12 === 7 || buildings[n.at]?.kind === '饭馆'))
    return [
      '分一碗热汤 · 1 元',
      'eat',
      '喝口热乎的，身上就有劲儿了。健康 +18',
      1,
      () => {
        g.hp = Math.min(100, g.hp + 18)
      },
    ]
  if (kind === 'read' && g.block.paper?.length)
    return ['一起翻晚报', 'read', g.block.paper[0].text, 0, () => {}]
}

export function curbActions(g, n, message) {
  if (!available(g, n)) return []
  if (buddy(g, n))
    return [
      [
        '散步 · 先告别',
        () => {
          if (buddy(g, n)) stopWalk(g, n)
          message('改天再走吧。')
        },
      ],
    ]
  const result = []
  const visible = service(g, n)
  if (visible)
    result.push([
      visible[0],
      () => {
        const deal = service(g, n)
        if (!available(g, n) || !deal || deal[0] !== visible[0]) return
        const [, gesture, line, price, apply] = deal
        if (g.cash < price) return message('零钱不够，改天再说。')
        g.cash -= price
        apply()
        n.rest = 4
        emote(g, n, gesture, '', 4)
        if (price) note(g, n.id, '街头', line)
        message(line)
      },
    ])
  if (
    !g.block.stroll &&
    visit(g, n)?.points > 0 &&
    visit(g, n).walkDay !== day(g) &&
    !gathering(g, n.id) &&
    g.meeting?.person !== n.id
  )
    result.push(['一起压马路 · 28 米', () => message(startWalk(g, n))])
  return result
}

export const greetings = [
  '今儿有空唠唠？',
  '哎，可算碰着了！',
  '路滑，慢点走！',
  '上回多亏你了！',
  '吃了没？',
  '来，瞅瞅晚报！',
]
export function curbCaption(g, n) {
  if (n.hidden || n.hurtUntil > g.minutes) return ''
  if (n.fleeUntil > g.time) return n.running ? '快躲开！' : '快把枪收起来！'
  if (n.emote?.until > g.time) return n.emote.text
  if (buddy(g, n)) return '散步 ' + Math.min(finish, Math.floor(g.block.stroll.meters)) + '/28 米'
  return ''
}

// One pose per frame for the character rig. Gestures never cancel a commute.
export function streetPoses(g) {
  const cold = frozen(g)
  const storm = weather(g) === '雷雨'
  for (const n of g.people) {
    if (n.hidden) continue
    const pose = (n.pose ??= {})
    const fear = n.fleeUntil > g.time
    pose.run = n.moving ? (n.running || buddy(g, n) ? 1 : 0.56) : 0
    pose.gesture = ''
    if (n.hurtUntil > g.minutes) continue
    if (fear) {
      pose.gesture = 'fear'
      continue
    }
    if (n.emote?.until > g.time) {
      pose.gesture = n.emote.gesture
      continue
    }
    const d = distance(g, n)
    if (
      !g.drive &&
      !g.heat &&
      !buddy(g, n) &&
      d < 5.6 &&
      !(n.greetedUntil > g.time) &&
      !(g.block?.lastHello > g.time) &&
      g.block &&
      g.meeting?.person !== n.id &&
      !gathering(g, n.id) &&
      !g.arms?.drawn &&
      (visit(g, n) || !n.moving)
    ) {
      n.greetedUntil = g.time + 55
      g.block.lastHello = g.time + 5
      const wary = upset(g, n)
      const welcome = g.sent?.includes(n.id) ? 3 : residents[n.id].taste
      const line = wary
        ? '让我静一静。'
        : visit(g, n)?.walkDay === day(g)
          ? '改天再走吧。'
          : welcome === 2 && !cold
            ? greetings[4]
            : greetings[welcome]
      emote(g, n, wary ? 'shiver' : 'wave', line, 2.25)
      if (!n.moving) n.angle = Math.atan2(g.x - n.x, g.z - n.z) + (wary ? Math.PI : 0)
      pose.gesture = n.emote.gesture
      continue
    }
    if (n.moving) {
      if (storm) pose.run = 0.9
      if ([0, 2, 5, 7].includes(n.id % 12)) pose.gesture = 'carry'
      continue
    }
    const place = buildings[n.at]
    if (n.at != null && gathering(g, n.id)) {
      pose.gesture = (Math.floor(g.time / 3) + n.id) % 2 ? 'talk' : 'wave'
    } else if (place?.kind === '饭馆') pose.gesture = 'eat'
    else if (place?.id === 16) pose.gesture = 'carry'
    else if (place?.kind === '车间') pose.gesture = 'work'
    else if (place?.kind === '书店' || place?.id === 15) pose.gesture = 'read'
    else if (cold && (g.time + n.id) % 10 < 3) pose.gesture = 'shiver'
    else pose.gesture = professions[n.id % 12]
  }
}
