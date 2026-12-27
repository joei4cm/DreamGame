// Build the local Mandarin bank from the same lines the player reads.
import { buildings } from '../addresses.js'
import { residents } from '../residents.js'
import { trade } from '../life.js'
import { meetings } from '../encounters.js'
import { writeFileSync } from 'node:fs'
const bank = {}
const add = (id, voice, text) => {
  bank[id] = [voice, text]
}
for (const p of residents) {
  const voice = [1, 5, 8, 9, 13, 16, 17, 19, 21, 25, 28, 29, 33].includes(p.id)
    ? p.age > 33
      ? 3
      : 0
    : p.age > 44
      ? 2
      : p.id % 2
        ? 1
        : 4
  add('street' + p.id, voice, trade(p)[1])
  add('family' + p.id, voice, p.question)
  p.endings.forEach((line, i) => add('outcome' + p.id + '_' + i, voice, line))
}
const seen = new Set()
for (const b of buildings) {
  if (seen.has(b.line)) continue
  const voice = /姐|姨|婶|奶奶|护士|大娘|小乔|顾老师/.test(b.host)
    ? /奶奶|大娘|婶|姨/.test(b.host)
      ? 3
      : 0
    : /老|叔|师傅|爷/.test(b.host)
      ? 2
      : b.key % 2
        ? 1
        : 4
  add('house' + b.key, voice, b.line)
  if (b.hint) add('guide' + b.key, voice, b.hint)
  seen.add(b.line)
}
meetings.forEach(([, text], i) => add('chance' + i, 4, text))
for (let i = 0; i < 5; i++) {
  add('help' + i, i, '上回那趟，多亏你帮忙！')
  add('wait' + i, i, '路上可别急，东西送到就好。')
  add('parcel' + i, i, '有捎给我的东西？辛苦你跑一趟！')
  add('warm' + i, i, '外边冷，进来暖和暖和。')
}
writeFileSync(new URL('../daily.json', import.meta.url), JSON.stringify(bank, null, 1) + '\n')
import { greetings } from '../curb.js'
const onStreet = [
  ...greetings,
  '让我静一静。',
  '改天再走吧。',
  '走，陪你溜达一圈。',
  '快躲开！',
  '快把枪收起来！',
  '到啦！',
]
const calls = {}
onStreet.forEach((text, i) => {
  calls['hello' + i + 'm'] = [1, text]
  calls['hello' + i + 'f'] = [0, text]
})
writeFileSync(new URL('../calls.json', import.meta.url), JSON.stringify(calls, null, 1) + '\n')
