// Campaign objectives are separate from ordinary annihilation and camp victory.
import { chapters } from './chapters.js'

export function initCampaign(g) {
  const mission = chapters[g.chapter].mission
  if (!mission) return
  if (mission.hunger && g.stores) g.stores[0].food -= mission.hunger
  const zones = mission.points.map(([x, z]) => ({ x, z, r: 5.6, owner: -1 }))
  g.mission = { zones, status: '', score: [0, 0], phase: 0 }
}

export function stepCampaign(g, dt, { event, effect, hurt }) {
  const m = g.mission
  if (!m) return
  const { mode, target, name, beats } = chapters[g.chapter].mission
  const living = g.units.filter((u) => u.hp > 0)
  for (const zone of m.zones) {
    let mask = 0
    for (const u of living) if (Math.hypot(u.x - zone.x, u.z - zone.z) < zone.r) mask |= 1 << u.s
    zone.owner = mask === 1 ? 0 : mask === 2 ? 1 : -1
  }
  if (m.phase < 2 && g.time >= beats[m.phase].at) {
    const beat = beats[m.phase++]
    g.signal = true
    event(g, m.phase)
    for (const u of living) {
      if (!beat.affects(u, g)) continue
      if (beat.effect === 'rally') {
        u.sprint = Math.max(u.sprint || 0, g.time + beat.duration)
        u.retreat = 0
        u.stun = 0
      } else if (beat.effect === 'fall') {
        u.retreat = Math.max(u.retreat, beat.duration)
      } else {
        u.stun = Math.max(u.stun, beat.duration)
      }
      if (beat.damage) hurt(g, u, beat.damage, beat.effect)
      else effect(g, beat.effect, u)
    }
  }
  const win = (side, result) => {
    g.winner = side
    g.result = result
  }
  const [a, b] = m.zones,
    score = m.score
  const remaining = '　余 ' + Math.max(0, Math.ceil(target - g.time)) + '秒'
  if (mode === 'crossing') {
    if (m.phase) {
      score[1] = a.owner === 1 ? score[1] + dt : 0
      // Each party needs twelve seconds of safe passage. Partial escorts still help.
      score[0] = Math.min(36, score[0] + dt * (a.owner === 0 ? 1 : a.owner === 1 ? 0 : 0.35))
    }
    m.status =
      '过海 ' +
      Math.floor(score[0] / 12) +
      '/3 · ' +
      Math.floor(score[0] % 12) +
      's　封锁 ' +
      Math.floor(score[1]) +
      '/12' +
      remaining
    if (score[0] >= 36) win(0, '百姓平安过海')
    else if (score[1] >= 12 || g.time >= target) win(1, '退路被截断')
  } else if (mode === 'build') {
    for (const [i, zone] of m.zones.entries()) {
      if (zone.owner !== 0) continue
      const tower = g.sites?.some(
        (p) =>
          p.kind === 'tower' &&
          !p.s &&
          p.hp > 0 &&
          p.progress >= 1 &&
          Math.hypot(p.x - zone.x, p.z - zone.z) < zone.r,
      )
      score[i] = Math.min(40, score[i] + dt * (tower ? 2 : 1))
    }
    m.status = '两段城墙 ' + score.map((v) => Math.floor(v) + '/40').join(' · ') + remaining
    if (score.every((v) => v === 40)) win(0, '城墙连合')
    else if (g.time >= target) win(1, '城墙未能及时修复')
  } else if (mode === 'choir' || mode === 'parley') {
    const singing = mode === 'choir'
    const needed = singing ? 40 : 30
    const ready = singing
      ? living.some((u) => !u.s && u.order?.type === 'hold' && Math.hypot(u.x - a.x, u.z - a.z) < a.r)
      : b.owner === 0
    if (a.owner === 0 && ready) score[0] += dt
    m.status = (singing ? '圈内坚守 ' : '双圈会合 ') + Math.floor(score[0]) + '/' + needed + remaining
    if (score[0] >= needed) win(0, singing ? '赞美之声' : '敌军获释，平安离去')
    else if (g.time >= target) win(1, '包围难解')
  } else if (mode === 'defend') {
    // The attacker must hold the objective continuously. The defender can contest it.
    score[1] = a.owner === 1 ? score[1] + dt : 0
    m.status = name + ' · 守 ' + Math.ceil(target - g.time) + '秒　敌占 ' + Math.floor(score[1]) + '/26'
    if (score[1] >= 26) win(1, name + '失守')
    else if (g.time >= target) win(0, '守住' + name)
  } else if (mode === 'relief') {
    if (m.phase === 2 && score[0] < 14 && a.owner === 0) score[0] += dt
    if (score[0] >= 14) {
      score[1] = b.owner === 0 ? score[1] + dt : Math.max(0, score[1] - dt * 0.5)
      m.status =
        name + ' · 回守后圈 ' + Math.floor(score[1]) + '/14　余 ' + Math.ceil(target - g.time) + '秒'
      if (score[1] >= 14) win(0, name + '接应成功')
    } else {
      m.status =
        name +
        ' · ' +
        (m.phase < 2 ? '先遣准备' : '前圈 ' + Math.floor(score[0]) + '/14') +
        '　余 ' +
        Math.ceil(target - g.time) +
        '秒'
    }
    if (g.winner === null && g.time >= target) win(1, name + '救援超时')
  } else {
    for (const s of [0, 1]) {
      const n = m.zones.filter((z) => z.owner === s).length
      if (n) score[s] += dt * (n === 2 ? 3 : 1)
      if (score[s] >= target) win(s, '控制' + name)
    }
    m.status = name + ' · 蓝 ' + Math.floor(score[0]) + '　红 ' + Math.floor(score[1]) + ' / ' + target
  }
}
