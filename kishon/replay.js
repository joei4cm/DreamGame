// Keep a bounded clip around each story beat. Never resimulate orders or change the result.
import { clamp } from './terrain.js'

export function recorder() {
  const frames = []
  let cursor = 0
  function record(g) {
    if (g.skirmish || g.time > 30 || g.time < (frames.at(-1)?.time ?? -1) + 0.075) return
    const units = g.units.map((u) => ({ ...u })),
      sites = g.sites?.map((p) => ({ ...p }))
    frames.push({
      chapter: g.chapter,
      side: g.side,
      sites,
      mission: g.mission && structuredClone(g.mission),
      horn: g.horn,
      units,
      signal: g.signal,
      time: g.time,
      flood: g.flood,
      arrows: g.arrows.map((a) => ({ ...a, v: a.v.structure ? sites[a.v.id] : units[a.v.id] })),
      effects: g.effects.slice(),
    })
  }
  function clips(g) {
    if (g.skirmish) return []
    const spans =
      g.chapter >= 3
        ? g.events.slice(1).map((e) => [Math.max(0, e.time - 2.5), e.time + 3, e.id])
        : g.chapter === 0
          ? [
              [3, 8, 0],
              [g.storm + 2, g.storm + 7.5, 2],
            ]
          : g.chapter === 1
            ? [
                [g.horn - 2.7, g.horn + 1.7, 1],
                [g.horn + 2, g.horn + 6, 2],
              ]
            : [
                [2.8, Math.min(g.events[2]?.time ?? 7, 7) + 0.75, 1],
                [g.events[2]?.time ?? 18, (g.events[2]?.time ?? 18) + 4, 2],
              ]
    return spans
      .filter(
        ([start, , i]) =>
          g.events[i] && frames.length > 1 && start >= frames[0].time && start < frames.at(-1).time,
      )
      .map(([start, end, i]) => ({
        start,
        end: Math.min(end, frames.at(-1).time),
        event: g.events[i],
        rate: g.chapter === 2 && i === 1 ? 0.42 : 0.8,
      }))
  }
  function sample(t) {
    while (cursor > 0 && frames[cursor].time > t) cursor--
    while (cursor + 1 < frames.length && frames[cursor + 1].time <= t) cursor++
    const a = frames[cursor],
      b = frames[cursor + 1]
    if (!b) return a
    const f = clamp((t - a.time) / (b.time - a.time), 0, 1)
    const units = a.units.map((u, i) => {
      const v = b.units[i]
      return {
        ...u,
        x: u.x + (v.x - u.x) * f,
        z: u.z + (v.z - u.z) * f,
        walk: u.walk + (v.walk - u.walk) * f,
      }
    })
    return {
      ...a,
      time: t,
      units,
      arrows: a.arrows
        .filter((o) => t < o.time + o.duration)
        .map((o) => ({ ...o, v: o.v.structure ? a.sites[o.v.id] : units[o.v.id] })),
    }
  }
  return { record, clips, sample }
}
