import { test } from 'node:test'
import assert from 'node:assert/strict'
import { begin, route, follow } from './town.js'
import { startRoam, initGear } from './garage.js'
import { echoBoard, echoNear, echoTarget, echoActive, strips } from './echo.js'
import { loadRows } from '../languages/build.mjs'
import { phrasebook } from '../languages/core.mjs'
import { readFileSync } from 'node:fs'

function setup() {
  let g = begin(1)
  startRoam(g)
  initGear(g)
  return g
}
function play(g) {
  let options = [],
    destination,
    error
  function show() {
    options = []
    echoBoard(g, {
      popup(title, text, rows) {
        options = rows
      },
      message(text) {
        error = text
      },
      stop() {
        destination = null
      },
      navigate(p) {
        assert.deepEqual(p, echoTarget(g))
        destination = p
      },
    })
  }
  function pick(label) {
    const choice = options.find(([k]) => k.includes(label))
    assert.ok(choice, [label, error, options.map((r) => r[0])].join('/'))
    options = []
    choice[1]()
  }
  function arrive() {
    const path = route(g, destination)
    for (let i = 0; i < 1700 && !echoNear(g); i++) follow(g, path, destination, 0.025)
    assert.ok(echoNear(g), destination.name)
    show()
  }
  show()
  return { pick, arrive, show, has: (word) => options.some((r) => r[0].includes(word)) }
}
test('空号案实地往返、双线互换、校音中途读档、错证复查和三种结局只付一次', () => {
  for (const first of ['station', 'video']) {
    let g = setup()
    let a = play(g)
    a.pick('陪小乔')
    a.arrive()
    a.pick('掀开')
    a.pick('收好')
    const video = () => {
      a.pick('去红星')
      a.arrive()
      a.pick('比对')
      a.pick('◀')
      assert.ok(!a.has('封存'))
      const offset = g.echo.offset
      a.pick('搁置')
      assert.equal(echoActive(g), false)
      g = JSON.parse(JSON.stringify(g))
      a = play(g)
      a.pick('继续')
      a.pick('比对')
      assert.equal(offset, g.echo.offset)
      a.pick('试听')
      for (let j = 0; j < offset; j++) a.pick('▶')
      const [x, y] = strips(g.echo)
      assert.deepEqual(x, y)
      a.pick('封存')
    }
    const station = () => {
      a.pick('去火车')
      a.arrive()
      a.pick('翻看')
      a.pick('371')
      a.pick('重新')
      a.pick('翻看')
      a.pick('317')
      a.pick('记下')
    }
    if (first === 'station') {
      station()
      video()
    } else {
      video()
      station()
    }
    a.pick('回电话')
    a.arrive()
    a.pick('小孟')
    a.pick('重新')
    a.pick('卢师傅')
    a.pick('已经拆线')
    a.pick('重新')
    assert.equal(g.echo.errors, 3)
    for (const [i, choice] of ['请民警', '陪小乔', '独自'].entries()) {
      const h = structuredClone(g)
      const b = play(h)
      b.pick('卢师傅')
      b.pick('两次')
      b.pick(choice)
      assert.equal(h.echo.end, i)
      assert.equal(echoTarget(h), null)
      assert.equal(h.cash - g.cash, [96, 68, 0][i])
      assert.equal(h.rep - g.rep, [7, 5, -2][i])
      assert.equal(h.block.paper.length, g.block.paper.length + 1)
      const snapshot = structuredClone(h)
      b.show()
      assert.deepEqual(h, snapshot)
    }
  }
})
test('空号案尊重警情、车赛、其他主线，不能远程取证', () => {
  const g = setup()
  for (const patch of [
    { heat: 1 },
    { circuit: {} },
    { noir: {} },
    { series: {} },
    { streetJobs: { active: true } },
  ])
    assert.equal(play({ ...g, ...patch }).has('陪小乔'), false)
  play(g).pick('陪小乔')
  assert.ok(play(g).has('继续带路'))
  assert.ok(!play(g).has('掀开'))
  assert.equal(echoTarget({ ...g, heat: 1 }), null)
})
test('案卷、转接单和证词可以切到其他四种语言', () => {
  const catalog = phrasebook(loadRows('.'))
  for (const lang of ['en', 'es', 'pt', 'ja']) {
    catalog.select(lang)
    for (const m of readFileSync('echo.js', 'utf8').matchAll(/'([^'\n]+)'/g)) {
      for (const phrase of m[1].split('\\n')) {
        if (!/[\u4e00-\u9fff]/.test(phrase)) continue
        const t = catalog.t(phrase)
        if (lang !== 'ja') assert.doesNotMatch(t, /[\u4e00-\u9fff]/, phrase)
      }
    }
  }
})
