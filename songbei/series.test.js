import test from 'node:test'
import assert from 'node:assert/strict'
import { begin, route, follow, update } from './town.js'
import { initGear, startRoam, owned } from './garage.js'
import { history } from './residents.js'
import { seriesActive, seriesBoard, seriesTick, seriesTarget, seriesHint, seriesNearby } from './series.js'

function start(shift) {
  const g = begin(1)
  startRoam(g)
  initGear(g)
  if (shift != null) g.noir = { end: shift }
  return g
}
function play(g) {
  let choices = [],
    text = '',
    target
  function open() {
    seriesBoard(g, {
      stop() {
        target = null
      },
      popup(title, body, next) {
        choices = next
        text = body
      },
      message(msg) {
        text = msg
      },
      navigate(p) {
        assert.deepEqual(p, seriesTarget(g))
        assert.ok(!p.manual)
        target = p
      },
    })
  }
  const has = (label) => choices.some(([name]) => name.includes(label))
  function pick(label) {
    const action = choices.find(([name]) => name.includes(label))
    assert.ok(action, [label, choices.map((c) => c[0])].join(' missing in '))
    choices = []
    action[1]()
  }
  function arrive() {
    const path = route(g, target)
    for (let t = 0; t < 2400 && !seriesNearby(g); t++) follow(g, path, target, 0.025)
    assert.ok(seriesNearby(g), [g.x, g.z, target.name])
    open()
  }
  function station(sold = false) {
    pick('接过')
    pick('+ 3')
    while (g.series.light < g.series.target) pick('+ 1')
    pick(sold ? '卖样片' : '替赵丹')
    arrive()
    if (has('收好证明')) pick('收好证明')
    else {
      pick('23:15')
      pick('重新核对')
      pick('00:15')
    }
  }
  function slips() {
    arrive()
    pick('6 ─')
    pick('重新核对')
    for (const n of [7, 2, 6, 4]) pick(n + ' ─')
    pick('去文化宫')
    arrive()
  }
  open()
  return { pick, arrive, has, open, station, slips, text: () => text }
}
test('第九人可零元独立起步，三章原路通达、暗房回调和断点续查，四种结局仅入账一次', () => {
  const g = start()
  g.cash = 0
  let a = play(g)
  a.pick('接过')
  a.pick('+ 1')
  a.pick('− 1')
  assert.equal(g.series.light, 0)
  a.pick('搁置')
  assert.ok(!seriesActive(g))
  const h = JSON.parse(JSON.stringify(g))
  a = play(h)
  a.pick('继续调查')
  for (let j = 0; j < h.series.target; j++) a.pick('+ 1')
  a.pick('替赵丹')
  a.arrive()
  a.pick('00:15')
  a.pick('改去家属院')
  a.slips()
  for (const [i, name] of ['只公开', '正脸', '私下', '话筒'].entries()) {
    const save = structuredClone(h)
    const b = play(save)
    b.pick(name)
    assert.equal(save.series.end, i)
    assert.equal(save.cash, [62, 84, 24, 78][i])
    const after = structuredClone(save)
    b.open()
    assert.deepEqual(after, save)
    assert.match(b.text(), /¥/)
    assert.equal(save.block.paper[0].text, history(save, 9).log[0].text)
    assert.ok(!seriesActive(save))
  }
})
test('小报样片提前给钱，但留下芥蒂且当事人不出席。早报的补版费在结算时入账', () => {
  const g = start(2),
    a = play(g)
  a.station(true)
  assert.equal(g.cash, 70)
  a.pick('改去家属院')
  a.slips()
  assert.ok(!a.has('话筒') && !a.has('只公开'))
  a.pick('正脸')
  assert.equal(g.cash, 166)
  assert.ok(history(g, 9).upset)
})
test('护送失败可转家属院存根，滥用追捕、下车、暂停均不跳过调查；曾卖磁带者凭存根仍能挽回信任', () => {
  const g = start(3),
    a = play(g)
  a.station()
  a.pick('加装')
  assert.equal(owned(g, 'parts'), 1)
  assert.ok(seriesTarget(g).manual)
  for (const patch of [{ heat: 1 }, { drive: false }, { condition: 74 }, {}]) {
    const h = Object.assign(structuredClone(g), patch)
    assert.ok(seriesTick(h, Object.keys(patch).length ? 0.1 : 31))
    assert.equal(h.series.phase, 'witness')
  }
  assert.equal(seriesTick(Object.assign(structuredClone(g), { condition: 85 }), 1), undefined)
  assert.match(seriesHint(g), /向西 · 30s/)
  const p = seriesTarget(g)
  const h = { ...g, x: p.x + 9, z: p.z + 3, speed: 18 }
  assert.match(seriesHint(h), /轻刹/)
  assert.match(seriesHint({ ...h, x: p.x - 8 }), /向东/)
  assert.match(seriesHint({ ...h, x: p.x }), /停车/)
  a.open()
  a.pick('搁置')
  a.open()
  a.pick('继续调查')
  a.slips()
  assert.ok(a.has('话筒'))
})
test('护送放映机必须手动刹停，班长签字可免对表，车损门槛有效', () => {
  const g = start(1),
    a = play(g)
  a.station()
  a.pick('运放映机')
  assert.equal(owned(g, 'parts'), 2)
  const hit = structuredClone(g)
  hit.condition -= 13
  assert.ok(seriesTick(hit, 0.1))
  assert.equal(hit.series.phase, 'witness')
  const p = seriesTarget(g)
  g.speed = 5
  g.x = p.x
  g.z = p.z
  assert.match(seriesTick(g, 0.1), /停在/)
  assert.equal(g.series.phase, 'carry')
  g.speed = 0.2
  assert.ok(seriesTick(g, 0.1))
  assert.equal(g.series.phase, 'house')
  a.open()
  a.pick('话筒')
  assert.equal(g.series.end, 3)
})
test('调查期间和夜班、城外委托互斥', () => {
  for (const patch of [{ noir: { phase: 'diner' } }, { streetJobs: { active: 'route' } }, { heat: 2 }]) {
    const g = Object.assign(start(), patch)
    const a = play(g)
    assert.ok(!a.has('接过'))
    assert.ok(!seriesTarget(g))
  }
})
