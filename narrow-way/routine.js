// Time is campaign time so loading a checkpoint restores each resident's destination.
const tasks = ['craft', 'beckon', 'speak', 'brace']
export function errand(c, i, station, elapsed, weather, trial) {
  const market = c === 6,
    side = i % 2 ? 1 : -1
  const lane = market ? 6.1 : station < 0 ? 5 : 2.53,
    step = market ? 6.6 : 2.13
  const time = (elapsed + i * 7.17) % (34 + (i % 3) * 3)
  const dark = weather === '夜雾'
  const hurry = weather === '风暴' || weather === '雨幕'
  const home = { x: side * (market ? 7.34 : 3.49), d: station }
  if (trial && market && station > 32 && station < 83)
    return { x: side * 4.9, d: 53 + i * 2, face: 0, watch: true }
  if (dark || hurry) return { ...home, shelter: true, pace: hurry ? 2.32 : 1.26 }
  if (time < 6) return { ...home, activity: tasks[i % 4], face: side * 1.02 }
  if (time < 12) return { x: side * lane, d: station + step, pace: 1.47 }
  if (time < 19)
    return { x: side * lane, d: station + step, face: -side * 1.54, activity: i % 2 ? 'beckon' : 'speak' }
  if (time < 26) return { x: side * (lane - 0.47), d: station - step * 0.47, pace: 1.56 }
  return { ...home, face: side * 1.31, activity: i % 2 ? 'craft' : 'speak' }
}
export function routine(o, i, s, t, dt, w, land, ground) {
  const u = o.position,
    job = errand(s.c, i, o.userData.station, s.elapsed, w, s.i === 2 || s.i === 3)
  const near = Math.hypot(u.x - s.x, u.z + s.d) < 1.94
  const dx = job.x - u.x,
    dz = -job.d - u.z,
    len = Math.hypot(dx, dz)
  const halt = (near && !job.shelter) || len < 0.18
  const k = halt ? 0 : Math.min(1, (dt * (job.pace || 1.37)) / len)
  let walk = 0
  if (k) {
    const x = u.x + k * dx,
      d = -u.z - k * dz
    if (land.canWalk(x, d)) {
      u.x = x
      u.z = -d
      walk = 1
    } else if (land.canWalk(u.x, d) && Math.abs(dz) > 0.18) {
      u.z = -d
      walk = 1
    } else if (land.canWalk(x, -u.z) && Math.abs(dx) > 0.18) {
      u.x = x
      walk = 1
    }
  }
  u.y = ground(s.c, u.x, -u.z)
  const gaze = near
    ? Math.atan2(s.x - u.x, -s.d - u.z)
    : walk
      ? Math.atan2(dx, dz)
      : job.watch
        ? Math.atan2(3 - u.x, -56 - u.z)
        : (job.face ?? Math.PI)
  const angle = gaze - o.rotation.y
  o.rotation.y += Math.atan2(Math.sin(angle), Math.cos(angle)) * Math.min(1, dt * 6)
  const activity = walk ? null : near ? 'beckon' : job.activity
  o.userData.pose(t + i, walk, 0, 0, 0, false, {
    activity,
    run: job.pace > 2 ? 0.53 : 0,
    glance: job.watch ? 0.13 * Math.sin(t * 1.7) : 0,
  })
}
