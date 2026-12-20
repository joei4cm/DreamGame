// Keep the current battle separate from campaign honours. Snapshot arrows store stable indices.
import { chapters } from './chapters.js'
const key = 'dreamgame.kishon.'
function load(name) {
  try {
    return JSON.parse(localStorage.getItem(key + name))
  } catch {
    return null
  }
}
function write(name, data) {
  try {
    if (data === null) localStorage.removeItem(key + name)
    else localStorage.setItem(key + name, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}
export const honours = load('wins') || {}
export function finishBattle(g) {
  if (!g.skirmish && g.winner === g.side) {
    const name = chapters[g.chapter].title + g.side
    honours[name] = Math.max(honours[name] || 0, g.difficulty + 1)
    write('wins', honours)
  }
  write('battle', null)
}
export function checkpoint(g) {
  const arrows = g.arrows.map(({ v, ...a }) => ({ ...a, structure: !!v.structure, target: v.id }))
  return write('battle', { ...g, title: chapters[g.chapter].title, arrows })
}
export function restore() {
  const g = load('battle')
  if (
    !g ||
    g.winner !== null ||
    g.title !== chapters[g.chapter]?.title ||
    !Array.isArray(g.units) ||
    !g.stores
  )
    return null
  g.storm ??= Infinity
  g.arrows = g.arrows
    .map(({ target, structure, ...a }) => ({ ...a, v: (structure ? g.sites : g.units)[target] }))
    .filter((a) => a.v)
  return g
}
