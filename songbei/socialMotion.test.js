import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { greeting, attention, supper } from './socialMotion.js'
import { followRoom, frameSpeaker } from './shopLens.js'
import { streetBudget } from './renderBudget.js'
import { person } from './models.js'

test('招呼有起落，望向说话人后回正，不改变行走方向', () => {
  assert.deepEqual([0, 0.65, 1.35, 2.4].map(greeting), [0, 1, 1, 0])
  const see = attention()
  const actor = { x: 1, z: 1, pose: { gesture: 'talk' } }
  let last
  for (let i = 0; i < 20; i++) last = see(1 + i / 60, 0, 0, 0, 0, [actor])
  assert.ok(last.turn > 0.3 && last.look > 0)
  assert.equal(see(1.35, 0, 0, 0, 0, [actor], false), undefined)
  for (let i = 0; i < 20; i++) assert.equal(see(2 + i / 60, 0, 0, 0, 1, [actor]), undefined)
  assert.deepEqual(actor, { x: 1, z: 1, pose: { gesture: 'talk' } })
})
test('食客夹菜、喝水交替，对话时放下杯子，两桌动作错开', () => {
  let bites = 0,
    drinks = 0
  for (let i = 0; i <= 320; i++) {
    const t = i * 0.05
    const a = supper(t, 1)
    assert.ok(a.sip >= 0 && a.sip <= 1)
    assert.ok(!a.food || a.sip === 0)
    if (a.food) bites++
    if (a.sip > 0.95) drinks++
    const b = supper(t, -1, { jaw: 0.3 })
    assert.equal(b.jaw, 0.3)
    assert.equal(b.sip, 0)
    assert.equal(b.reach, 0)
  }
  assert.ok(bites > 15 && drinks > 10)
  assert.notEqual(supper(2, 1).food, supper(2, -1).food)
})
test('食客在不同体型下均生成有限且贴手的杯筷坐标', () => {
  for (const id of [13, 14])
    for (const t of [0, 1.8, 2.62, 6.7, 9, 13, 15.95]) {
      let sticks = 0
      const acting = supper(t, id === 13 ? -1 : 1)
      person(
        (kind, ...args) => {
          assert.ok(args.slice(0, 6).every(Number.isFinite))
          if (kind === 'pole' && args[6] === 0xa15625) {
            assert.ok(args[4] > 0.12 && args[4] < 0.52)
            sticks++
          }
        },
        0,
        0,
        0,
        3,
        0,
        t,
        true,
        { run: 0, gesture: 'dine', acting },
        false,
        id,
        null,
        false,
        { dining: acting.sip },
      )
      assert.equal(sticks, 2)
    }
})
test('对话取景覆盖坐姿和站姿，竖屏和横屏都保留字幕空间，存档不写镜头对象', () => {
  for (const aspect of [0.49, 1.33, 1.85])
    for (const y of [1.6, 1.97]) {
      const room = { x: 0, z: 1, framing: 1, orbit: 0 }
      const who = { x: 0, z: 0, y }
      frameSpeaker(room, who)
      const camera = new T.PerspectiveCamera(56, aspect, 0.05, 38)
      const face = new T.Vector3(0, y > 1.7 ? 1.6 : 1.23, 0)
      const { focus } = followRoom(camera, room, { objects: [] }, aspect)
      assert.ok(Math.abs(camera.position.distanceTo(face) - focus) < 0.07)
      const v = face.project(camera)
      assert.ok(Math.abs(v.x) < 0.15 && v.y > 0 && v.y < 0.58)
      assert.equal(followRoom(camera, structuredClone(room), { objects: [] }, aspect).focus, 0)
    }
})
test('持续慢帧退出深度后处理，恢复后重新开启', () => {
  const b = streetBudget(true, false)
  for (let i = 0; i < 38; i++) b.frame(1 + i * 62)
  assert.equal(b.lowPower, true)
  for (let i = 0; i < 125; i++) b.frame(2300 + i * 27)
  assert.equal(b.lowPower, false)
})
test('从两桌后侧搭话，镜头停在桌前并避开玩家身体', () => {
  for (const side of [-1, 1]) {
    const person = { x: 3.2 * side, y: 1.6, z: -1.4 }
    const p = { x: 2.1 * side, z: -1.9, orbit: -2 * side, framing: 1 }
    frameSpeaker(p, person)
    const camera = new T.PerspectiveCamera(56, 1.72, 0.05, 38)
    const { hide, focus } = followRoom(camera, p, { objects: [] }, 1.72)
    assert.ok(hide && focus > 1 && camera.position.z > person.z + 0.65)
    frameSpeaker(p, { item: 'brew' })
    assert.equal(followRoom(camera, p, { objects: [] }, 1.72).focus, 0)
  }
})
