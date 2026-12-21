import { foeTypes } from './story.js'
// The same footprint is used for prediction, VFX and the eventual hit test.
export const family = (s) => (s.c === 4 ? 0 : s.c === 10 ? 3 : s.i === 1 ? 1 : 2)
export const colors = [0xff5414, 0x2cecff, 0x9a6dff, 0xff68b7]
const names = [
  ['裂甲爪', '烈焰火箭', '振翼震地', '俯冲'],
  ['夺志低语', '寒焰', '噤声', '暗袭'],
  ['蚀力', '幽矢', '三重裂隙', '群影突袭'],
  ['缚足丝', '惑心', '收网', '牵丝扑击'],
]
export const warning = (s) => {
  const b = s.battle
  if (s.c === 4 && b.fallen && b.intent === 1) return '三连火箭'
  return names[family(s)][b.intent]
}
export function footprint(s) {
  const b = s.battle,
    k = b.intent
  const centre = b.aim || (k === 0 || (k === 2 && family(s) !== 2) ? b : s)
  const radius = [4.6, 1.35, 6.6, 1.9][k]
  const triple = (family(s) === 2 && k === 2) || (family(s) === 0 && b.fallen && k === 1)
  if (!triple) return [{ x: centre.x, d: centre.d, radius }]
  const a = Math.atan2(centre.x - b.x, centre.d - b.d)
  return [-1, 0, 1].map((i) => ({
    x: centre.x + i * 2.88 * Math.cos(a),
    d: centre.d - i * 2.88 * Math.sin(a),
    radius: k === 2 ? 1.15 : 1.02,
  }))
}
export function afflict(s) {
  const b = s.battle
  if (family(s) === 1) {
    b.hushed = true
    b.focus = Math.max(0, (b.focus ?? 3) - 1)
  }
  if (family(s) === 2) {
    s.sp = Math.max(0, s.sp - 16)
    b.hp = Math.min(foeTypes.wraith.hp, b.hp + 8)
  }
  if (family(s) === 3) b.bound = true
}
export function counter(s, a) {
  const b = s.battle
  if (b.bound && (a === 'heavy' || a === 'skill')) {
    delete b.bound
    return 1.35
  }
  if (b.hushed && s.weapon === 2) {
    delete b.hushed
    return a === 'heavy' || a === 'skill' ? 1.25 : 0.75
  }
  return b.bound ? 0.56 : 1
}

export const tactics = [
  '夺回圣剑后，留心三道火线。',
  '低语会削弱勇气，以祷告重击驱散。',
  '裂隙会吸取体力，闪避或走出紫圈。',
  '丝网使人迟缓，用重击或技能斩断。',
]
