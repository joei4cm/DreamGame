import test from 'node:test'
import assert from 'node:assert/strict'
import { roomOf } from './rooms.js'
import { layoutShelf, stockBay } from './stockroom.js'
import { kitchenAir, dumplingPot, lidLift } from './kitchen.js'

test('门牌决定货物组合，成箱占两格，瓶罐不搁在顶层，通道及交互位不变', () => {
  const distinct = new Set()
  let count = 0
  for (const [key, room] of roomOf.entries()) {
    for (const o of room.objects) {
      const width = 1.92 * o.w,
        cols = Math.floor(width / 0.331),
        rows = o.w > 2 ? 4 : 2
      const seed = 5 * key + Math.sign(o.x)
      const plan = layoutShelf(o.kind, seed, cols, rows)
      if (!plan) continue
      count++
      assert.equal(plan, layoutShelf(o.kind, seed, cols, rows))
      assert.equal(plan.length, cols * rows)
      distinct.add(plan.join(':'))
      assert.ok(plan.slice(0, cols).includes('crateL'))
      for (const [i, item] of plan.entries()) {
        const col = i % cols
        if (i >= cols) assert.notEqual(plan[i - cols], item)
        if (i >= cols * (rows - 1)) assert.ok(!['jar', 'bottle', 'crateL', 'crateR'].includes(item))
        if (col) assert.notEqual(plan[i - 1], item)
        if (item === 'crateL') assert.ok(col < cols - 1 && plan[i + 1] === 'crateR')
        if (item === 'crateR') assert.ok(col > 0 && plan[i - 1] === 'crateL')
        stockBay(
          (k, x, y, z, w, h, l) => {
            assert.ok(Math.abs(x) + w / 2 <= o.w && Math.abs(z) + l / 2 <= o.l)
            assert.ok(y - h / 2 >= -0.001 && y + h / 2 <= 0.63)
          },
          item,
          width * ((col + 0.5) / cols - 0.5),
          0,
          width / cols,
          0xff9944,
          i,
          o.kind === '药柜',
        )
      }
    }
  }
  assert.ok(count >= 103)
  assert.equal(distinct.size, count)
})

test('玩家增购的窄书架也能放下书箱', () => {
  for (let key = 0; key < 118; key++)
    assert.deepEqual(layoutShelf('书架', key, 3, 2).slice(0, 3), ['crateL', 'crateR', 'books'])
})

test('下锅开盖，热气升起，硬件降档保留蒸汽且减少气泡，快速关盖不跳帧', () => {
  const room = { active: false }
  assert.equal(lidLift(room, 1), 0)
  room.active = true
  room.started = 1
  const half = lidLift(room, 1.4)
  assert.ok(half > 0 && half < 1)
  room.active = false
  assert.equal(lidLift(room, 1.4), half)
  assert.equal(lidLift(room, 2), 0)
  function draw(t, simple = false) {
    const shapes = []
    dumplingPot(
      (type, ...args) => {
        assert.ok(args.every(Number.isFinite))
        shapes.push([type, ...args])
      },
      t,
      room,
      simple,
    )
    return shapes
  }
  const idle = draw(2)
  room.active = true
  room.started = 2
  const active = draw(3),
    lite = draw(3, true)
  const plume = (shapes) => shapes.find((s) => s[0] === 'brothSteam')
  assert.ok(plume(active)[5] > plume(idle)[5])
  assert.deepEqual(plume(active), plume(lite))
  assert.ok(lite.length < active.length)
  assert.equal(active.filter((s) => s[0] === 'jiaozi').length, 9)
  const mats = {}
  kitchenAir(mats, 1, false, false)
  const material = mats.brothSteam[1]
  kitchenAir(mats, 2, true, true)
  assert.equal(mats.brothSteam[1], material)
  assert.equal(material.uniforms.heat.value, 1)
  assert.equal(material.uniforms.detail.value, 0)
  material.dispose()
})
