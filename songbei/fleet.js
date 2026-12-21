import { note } from './residents.js'
import { alarm } from './safety.js'
import { taxi } from './life.js'
import { resetMotion, getMotion } from './motion.js'
import { bodyOf, rideName } from './vehicles.js'
export { rideName }
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export function nearestRide(g) {
  if (g.drive || g.inside || g.block.boat || getMotion(g).vault) return null
  const own = distance(g, g.car)
  // Give the car just exited priority in a crowded lane. Walking to the
  // other driver's door is still enough to deliberately change vehicles.
  let best = own <= 4 ? g.car : null,
    limit = best ? own - 0.46 : Infinity
  for (const list of [g.parked || [], g.traffic]) {
    for (const b of list) {
      const d = distance(g, b)
      if (d < limit && d <= 3.53) {
        limit = d
        best = b
      }
    }
  }
  return best
}
function parkPrevious(g) {
  const prior = g.car
  if (prior.stolen) {
    g.parked.push({ ...prior, ...taxi(prior), condition: g.condition, abandoned: g.time })
    return
  }
  const own = g.block.car
  g.block.garage[own] = g.condition
  const style = own === 1 ? 'wagon' : own === 2 ? 'sedan' : g.role === 0 ? 'police' : 'taxi'
  const color = [0xffb619, 0x962826, 0x205576][own]
  g.parked.push({ ...taxi(prior), own, style, color, condition: g.condition })
}
export function enterRide(g, b) {
  if (!b || nearestRide(g) !== b) return ''
  let stolen = false,
    moving = false
  if (b !== g.car) {
    g.parked ??= []
    const index = g.traffic.indexOf(b)
    moving = index >= 0
    if (moving) {
      g.traffic.splice(index, 1)
      // Replace traffic from an off-screen entrance, never at the place
      // the old car was taken or with the same plate.
      const { horizontal, dir, lane = horizontal ? b.z : b.x, speed } = b
      ;(g.inbound ??= []).push({ horizontal, dir, lane, speed, after: g.time + 10 })
    } else g.parked.splice(g.parked.indexOf(b), 1)
    parkPrevious(g)
    if (b.own != null) {
      g.block.car = b.own
      g.car = bodyOf(b)
    } else {
      stolen = !b.stolen
      g.car = { ...bodyOf(b), style: b.style, color: b.color, plate: b.plate, stolen: true }
    }
    g.condition = b.condition ?? (b.crashed > g.time ? 45 : 100)
  }
  resetMotion(g)
  Object.assign(g, bodyOf(g.car), { drive: true, speed: 0, runup: 0, contact: '' })
  if (g.arms) {
    g.arms.drawn = false
    g.arms.lock = null
  }
  if (stolen) {
    g.rep -= g.role === 0 ? 6 : moving ? 4 : 2
    const witness = g.people.find((n) => !n.hidden && distance(g, n) < 8)
    if (witness) {
      note(g, witness.id, '目击夺车', '车是你开走的。我记得车牌。' + g.car.plate)
      witness.angle = Math.atan2(g.x - witness.x, g.z - witness.z)
      witness.rest = 2.5
    }
    alarm(g, moving ? 2 : 1, moving ? '拦车抢夺' : '盗开停放车辆')
  }
  return (stolen ? '巡警出动 · ' : '已上车 · ') + rideName(g)
}
