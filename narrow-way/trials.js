import { atBridge, region } from './world.js'
// Traversal is physical. Entering a refuge advances the trial without opening a dialogue.
export const crossings = {
  0.3: {
    hint: '踩稳沼中的石阶，伸手求助',
    points: [
      [-1, 50],
      [1.77, 54],
      [-0.87, 58],
      [1, 61.75],
    ],
  },
  1.3: {
    hint: '绕过火墙，找出火焰不灭的原因',
    points: [
      [4, 71.6],
      [-0.65, 73],
      [-0.65, 77.38],
      [4, 77.2],
    ],
  },
  3.4: {
    hint: '两头狮子都拴着链子，走路中央',
    points: [
      [0, 81.4],
      [0, 85.4],
      [0, 89.7],
    ],
  },
  11.2: {
    hint: '逆流渡河，握住盼望的手',
    points: [
      [1.5, 39],
      [-1.8, 43],
      [0.66, 47.52],
    ],
  },
  11.3: {
    hint: '与盼望同行，踏上对岸',
    points: [
      [-1.7, 55],
      [1.5, 59],
      [0, 63],
    ],
  },
}
export function trial(s) {
  return (s.detour ? detours : crossings)[s.c + '.' + s.i]
}
export function refuge(s) {
  const entry = trial(s),
    coords = entry?.points[s.footing || 0]
  if (coords) return { x: coords[0], d: coords[1] }
}
export function safe(s) {
  const last = trial(s)?.points[(s.footing || 0) - 1]
  return last && Math.hypot(last[0] - s.x, last[1] - s.d) < 1.51
}
export function traverse(s, dt, emit, canWalk) {
  const next = refuge(s)
  if (!next) return
  if (s.c === 0 && s.i === 3 && atBridge(s) && s.d >= 64) {
    s.footing = trial(s).points.length
    emit('step')
    emit('checkpoint')
    return
  }
  if (s.c === 11 && s.d > 37 && s.d < 69 && !safe(s)) {
    const x = s.x + dt * (1.02 + Math.sin(s.elapsed * 2) * 0.57)
    if (x < 22 && canWalk(x, s.d)) s.x = x
  }
  if (Math.hypot(next.x - s.x, next.d - s.d) > 1.35) return
  s.footing = (s.footing || 0) + 1
  s.sp = 100
  if (s.c === 0 || s.c === 11) s.hp = Math.min(s.hp + 6, Math.max(100, s.hp))
  if (s.detour && s.footing === 2) emit('rumble')
  emit('step')
  emit('checkpoint')
}

// Choosing a seemingly easy exit exposes the hazard before the return trail lights up.
export const detours = {
  0.4: {
    hint: '西奈山压顶，循微光折返',
    points: [
      [-8, 88],
      [-9, 91],
      [-5, 89],
    ],
  },
  2.3: {
    hint: '宽路通向悬崖，折返清泉',
    points: [
      [3, 88],
      [6, 92],
      [1, 90],
    ],
  },
  '7.0': {
    hint: '银矿边缘正在崩塌，退回河岸',
    points: [
      [-8, 22],
      [-5, 25],
      [-2, 21],
    ],
  },
}
export function stray(s) {
  if (!detours[s.c + '.' + s.i] || s.detour) return false
  s.detour = true
  s.footing = 0
  return true
}

// The arrows and their hit test use the same clock, so a save halfway through a
// volley resumes with the same time to react. There is a safe gap between rows.
export function barrage(s) {
  if (s.c !== 1 || s.i !== 0 || region(s) !== 1) return
  const wave = Math.floor(s.weatherTime / 2.4)
  return { d: wave % 2 ? 10.5 : 6.1, until: 1.61 - (s.weatherTime - wave * 2.4) }
}
