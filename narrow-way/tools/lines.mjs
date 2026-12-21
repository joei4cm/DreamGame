// One actor per character, independent of repeated costume or chapter.
import { road } from '../story.js'
import { tales, charge, response, confession } from '../tales.js'
const lines = {}
const narrator = '基督徒'
const actors = {
  '0.0': '传道者',
  0.1: '易迁',
  0.3: '帮助',
  1.1: '善意',
  1.2: '解经者',
  2.1: '光明使者',
  3.3: '警醒',
  4.1: '亚玻伦',
  5.3: '忠信',
  '6.0': '传道者',
  6.1: '浮华商人',
  6.4: '盼望',
  '7.0': '底马',
  7.3: '绝望巨人',
  '8.0': '盼望',
  '9.0': '牧人知识',
  10.4: '盼望',
  11.1: '光明使者',
  11.2: '盼望',
}
for (const [c, chapter] of road.entries())
  for (const [i, q] of chapter.steps.entries()) {
    const key = c + '.' + i
    lines[q.text] = actors[key] || narrator
  }
lines[charge] = '亚玻伦'
lines[confession] = narrator
for (const tale of tales) {
  for (const [key, , , name, , text] of tale.stops) {
    lines[text] = ['prints', 'tether', 'lot', 'bones'].includes(key) ? narrator : name
    for (const choice of [0, 1]) lines[response({ key }, { memories: { [key]: choice } })] = narrator
  }
  for (const line of tale.record) lines[line] = narrator
}
lines['我背着重担，手里拿着一本书。我当怎样行才可以得救？'] = narrator
console.log(JSON.stringify(lines))
