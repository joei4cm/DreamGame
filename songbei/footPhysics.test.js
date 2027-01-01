import test from 'node:test'
import assert from 'node:assert/strict'
import { loadPhysics } from './physics.js'
import { begin, update } from './town.js'
import { getMotion, stride } from './motion.js'
import { initGear } from './garage.js'
import { initArms } from './standoff.js'

await loadPhysics()
function player() {
  const g = begin(0)
  initGear(g)
  initArms(g)
  g.traffic = []
  g.people = []
  return g
}

test('胶囊起跳与落地在不同帧率下高度一致，连续按住只起跳一次', () => {
  for (const hz of [20, 60, 120]) {
    const g = player()
    const m = getMotion(g)
    let peak = 0
    for (let i = 0; i < hz; i++) {
      update(g, 0, 0, 1/hz, false, { jump: true })
      peak = Math.max(peak, m.height)
    }
    assert.ok(peak > .87 && peak < .94)
    assert.equal(m.takeoff, 1)
    assert.equal(m.touchdown, 1)
    assert.equal(m.height, 0)
    assert.ok(m.strike > .9 && m.footfall.time > .56 && m.footfall.time < .68)
  }
})

test('冲刺撞到停放车辆做缓冲动作，后退后能恢复', () => {
  const g = player()
  Object.assign(g.car,{x:0,z:6,angle:0})
  const m = getMotion(g)
  let max = 0
  for (let i=0;i<45;i++) {
    update(g,0,1,.025,false,{run:true})
    max=Math.max(max,m.brace)
  }
  assert.ok(max>.8 && g.z < 3.31)
  const stopped = g.z
  g.car.z += 3
  update(g,0,0,.08,false,{})
  assert.equal(g.z, stopped)
  update(g,0,-1,.45,false,{})
  assert.equal(m.brace,0)
  assert.ok(g.z<2.8)
})

test('冰面滑行有制动距离，角色之间不继承上次跳跃速度', () => {
  const g = player(), other = player()
  stride(g,0,1,.025,{jump:true},false)
  const m = getMotion(other)
  m.vx=4
  stride(other,0,0,.025,{},true)
  assert.equal(m.height,0)
  assert.ok(m.vx>3.7)
  assert.equal(m.vz,0)
})
