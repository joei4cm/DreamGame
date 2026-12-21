// Keep the actual combat transform. In particular the shade often isn't
// standing on its original story marker when the last blow lands.
export function retreat(actor, dragon, burst) {
  const origin = actor.position.clone(),
    size = actor.scale.clone(),
    yaw = actor.rotation.y
  const color = dragon ? 0xffb153 : 0xa8ceff
  let beat = -1
  return (time, t) => {
    const u = Math.min(1, time / 0.85)
    const turn = u * u * (3 - 2 * u)
    const beatIndex = Math.floor(time / 0.48)
    const lift = Math.sin((Math.PI * time) / 0.48) ** 2
    const run = time * time * (dragon ? 4.5 : 1.92)
    const height = dragon ? run * 0.44 + lift * 0.16 : time * 1.2
    actor.position.copy(origin)
    actor.position.x -= Math.sin(yaw) * run
    actor.position.z -= Math.cos(yaw) * run
    actor.position.y += height
    actor.rotation.y = yaw + Math.PI * turn
    actor.rotation.z = dragon ? -0.32 * Math.sin(u * Math.PI) : -0.1 * Math.sin(t * 6)
    if (!dragon) {
      const fade = Math.max(0.001, 1 - time / 1.42)
      actor.scale.copy(size).multiplyScalar(fade)
      actor.scale.y *= 1 + time * 1.55
    }
    actor.userData.pose(t, 0, 0, 0, 1 - u, false, { intent: 2, buildup: lift })
    if (beatIndex !== beat && beatIndex < 4) {
      beat = beatIndex
      const at = actor.position.clone()
      if (!beat) burst('slam', at, color, 1.68)
      at.y += dragon ? 1.6 : 1
      burst(dragon ? 'hit' : 'prayer', at, color, dragon ? 0.91 : 0.57)
    }
    return time > (dragon ? 3.1 : 1.43)
  }
}
