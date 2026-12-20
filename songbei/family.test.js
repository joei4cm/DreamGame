import test from 'node:test'
import assert from 'node:assert/strict'
import { begin, waitUntil, restoreStreet, pins } from './town.js'
import { enter, leave, roomOf, moveRoom } from './rooms.js'
import { connect, bond, buyHouse, moveHome } from './living.js'
import { history, hurt, day, residents, appointments, ties, cityTalk } from './residents.js'
import {
  joinTalk,
  introduce,
  apologize,
  listen,
  confess,
  part,
  dateTogether,
  wedding,
  adopt,
  familyTime,
  places,
} from './family.js'
import { layout, occupants, arrange } from './decor.js'
import { routine } from './clock.js'

function visit(g, id) {
  leave(g)
  g.x = pins[id].x
  g.z = pins[id].z
  g.drive = false
}
function story(g, id, choice = 0) {
  assert.ok(introduce(g, id))
  assert.ok(connect(g, id, 'call'))
  assert.ok(listen(g, id, choice))
  assert.ok(!listen(g, id, 1 - choice))
  assert.ok(!confess(g, id))
}
function reload(g) {
  const copy = structuredClone(g)
  restoreStreet(copy)
  return copy
}
function marry(g, id) {
  story(g, id)
  waitUntil(g, 9, 1)
  assert.ok(confess(g, id))
  assert.ok(!confess(g, id))
  visit(g, 0)
  assert.ok(!dateTogether(g, 3, 0))
  assert.ok(dateTogether(g, 0, 0))
  assert.ok(!dateTogether(g, 0, 1))
  waitUntil(g, 11, 1)
  visit(g, 8)
  assert.ok(dateTogether(g, 3, 1))
  assert.ok(!wedding(g, 0))
  visit(g, 14)
  assert.ok(enter(g))
  assert.ok(wedding(g, 1))
  assert.ok(!wedding(g, 2))
  assert.ok(!part(g))
}
test('36 人的名字、心事、回信不重复，亲友双向关联，四天内都会相约', () => {
  assert.equal(residents.length, 36)
  for (const key of ['name', 'home', 'question', 'trait'])
    assert.equal(new Set(residents.map((p) => p[key])).size, 36)
  assert.equal(new Set(residents.flatMap((p) => p.endings)).size, 72)
  const meetings = Array.from({ length: 96 }, (_, i) => appointments(i)).flat()
  for (const p of residents) {
    assert.ok(p.age >= 18)
    assert.equal(residents[p.kin].kin, p.id)
    assert.equal(residents[p.pal].pal, p.id)
    assert.deepEqual(
      new Set(meetings.filter((m) => [m.a, m.b].includes(p.id)).flatMap((m) => [m.a, m.b])),
      new Set([p.id, p.kin, p.pal]),
    )
  }
})
test('街坊互访使用同一个地点，等候与读档不重复记账', () => {
  const g = begin(2)
  const { a, b } = appointments(20)[0]
  assert.equal(routine({ id: a }, g).key, routine({ id: b }, g).key)
  const before = ties(g, a, b)
  cityTalk(g)
  assert.equal(ties(g, b, a), before)
  waitUntil(g, 21, 4)
  assert.equal(ties(reload(g), a, b), before + 1)
})
test('跨天回信只结算一次，表亲记得选择，老存档可补记事本', () => {
  for (const choice of [0, 1]) {
    const g = begin(2)
    delete g.block.history
    delete g.block.rooms
    restoreStreet(g)
    story(g, 0, choice)
    waitUntil(g, 12, 1)
    const copy = reload(g)
    assert.equal(bond(copy, 0).points, 5)
    assert.equal(bond(copy, 0).ending, residents[0].endings[choice])
    assert.ok(history(copy, 1).log[0].text.includes(residents[0].choices[choice]))
    assert.ok(introduce(copy, 1, 0))
    assert.ok(!introduce(copy, 7, 0))
  }
})
test('受伤后拒绝礼物，和好需要时间，分手后保留记忆', () => {
  const g = begin(0)
  story(g, 1)
  waitUntil(g, 12, 1)
  hurt(g, 1, '车祸')
  assert.ok(!connect(g, 1, 'gift', 0))
  assert.equal(g.cash, 18)
  assert.ok(!confess(g, 1))
  assert.ok(apologize(g, 1))
  assert.ok(!confess(g, 1))
  waitUntil(g, 9, 1)
  assert.ok(confess(g, 1))
  assert.ok(part(g))
  assert.ok(!confess(g, 1))
  assert.equal(history(reload(g), 1).log[0].kind, '告别')
})
test('成家和收养有确认门槛，孩子记得共读次数，家人一起搬家', () => {
  const g = begin(0)
  marry(g, 0)
  assert.ok(!adopt(g, 1))
  leave(g)
  waitUntil(g, 10, 1)
  assert.ok(enter(g))
  assert.ok(adopt(g, 1))
  assert.ok(!adopt(g, 3))
  assert.ok(familyTime(g, 1))
  assert.ok(!familyTime(g, 1))
  visit(g, 18)
  g.cash = 150
  assert.ok(buyHouse(g, 18))
  assert.ok(enter(g))
  const copy = reload(g)
  assert.equal(occupants(copy).length, 2)
  assert.equal(copy.block.family.child.books, 1)
  assert.equal(copy.block.family.album.length, 3)
  assert.equal(copy.block.family.married, day(copy) - 1)
})
test('摆放与收起、重复利用、位置碰撞、两套房分开保存', () => {
  const g = begin(0)
  assert.ok(!arrange(g, 0, 0))
  visit(g, 14)
  assert.ok(enter(g))
  assert.ok(arrange(g, 0, 0))
  assert.ok(arrange(g, 1, 0))
  assert.equal(g.cash, 15)
  const room = () => layout(g, roomOf[g.inside.key])
  assert.equal(room().objects.length, 6)
  assert.equal(room().objects.at(-1).kind, '君子兰')
  moveRoom(g, -1, 0, 1)
  assert.ok(g.inside.x > -2.6)
  assert.ok(arrange(g, 1, null))
  assert.equal(room().objects.length, 5)
  assert.ok(arrange(g, 0, 0))
  visit(g, 18)
  g.cash = 138
  assert.ok(buyHouse(g, 18))
  assert.ok(enter(g))
  assert.equal(room().objects.length, 5)
  assert.ok(!arrange(g, 2, 4))
  visit(g, 14)
  assert.ok(moveHome(g, 14))
  assert.ok(enter(g))
  assert.equal(room().objects.length, 6)
})
test('同场聚会只结算一次，离场或换时段不能远程加入', () => {
  const g = begin(2),
    m = appointments(20)[1]
  assert.ok(!joinTalk(g, m))
  visit(g, m.place)
  assert.ok(joinTalk(g, m))
  assert.ok(!joinTalk(g, m))
  assert.equal(bond(g, m.a).points, 1)
  assert.equal(history(g, m.b).log[0].kind, '街坊聚会')
  waitUntil(g, 21)
  assert.ok(!joinTalk(g, m))
})
