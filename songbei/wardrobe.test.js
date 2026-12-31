import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as T from 'three'
import { portraits } from './cast.js'
import { person } from './models.js'
import { unpack, driveRig, wardrobe } from './wardrobe.js'

const parts = [['eric'], ['dennis', 'hide'], ['nathan', 'work'], ['sophia']]
const read = (path) => readFileSync(new URL(path, import.meta.url))
function pose(id, frame, fit, detail = true, outfit) {
  const [variant, role] = portraits[id]
  const put = (name) => names.add(name)
  const names = new Set()
  put.fit = fit
  person(
    put,
    0,
    0,
    0,
    role,
    frame * 0.62,
    1,
    detail,
    { run: frame === 0 ? 0 : 1, sprint: frame > 10 ? 1 : 0 },
    false,
    variant,
    outfit,
  )
  return names
}

for (const [id, keys] of parts.entries())
  for (const key of keys) {
    test('扫描衣装 ' + key + ' 的权重、关节对齐和走跑变形', () => {
      const raw = read('wardrobe/' + key + '.bin')
      const { mesh, rest } = unpack(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length))
      const { position, skinIndex, skinWeight } = mesh.attributes
      const tri = mesh.index.array
      const bones = Array.from({ length: 11 }, () => new T.Bone())
      const original = Array.from({ length: position.count }, (_, i) =>
        new T.Vector3().fromBufferAttribute(position, i),
      )
      const points = original.map(() => new T.Vector3())
      const tmp = new T.Vector3()
      assert.ok(tri.length > 12000 && tri.every((i) => i < position.count))
      assert.ok(skinIndex.array.every((i) => i < bones.length))
      for (let i = 0; i < position.count; i++) {
        const w = skinWeight.array.subarray(4 * i, 4 * i + 4)
        assert.ok(Math.abs(w[0] + w[1] + w[2] + w[3] - 1) < 1e-5)
      }
      for (const f of [0, 5, 11, 16, 19]) {
        let motion
        const names = pose(id, f, (who) => {
          assert.equal(who, id)
          return (p) => {
            motion = p
          }
        })
        assert.ok(!names.has('denimThigh_' + id))
        driveRig(rest, bones, motion)
        for (const [i, side] of motion.sides.entries()) {
          const check = (b, src, dest) => {
            const point = src.clone().applyMatrix4(bones[b + 5 * i].matrix)
            assert.ok(point.distanceTo(tmp.fromArray(dest)) < 1e-5)
          }
          const [hip, knee, ankle, shoulder, elbow, wrist] = rest.slice(6 * i)
          check(1, hip, side.hip)
          check(1, knee, side.knee)
          check(2, ankle, side.foot.ankle)
          check(3, ankle.clone().setY(0), side.foot.heel)
          check(4, shoulder, side.shoulder)
          check(4, elbow, side.elbow)
          check(5, wrist, side.wrist)
        }
        for (let i = 0; i < points.length; i++) {
          points[i].set(0, 0, 0)
          for (let j = 4 * i; j < 4 * i + 4; j++) {
            points[i].addScaledVector(
              tmp.copy(original[i]).applyMatrix4(bones[skinIndex.array[j]].matrix),
              skinWeight.array[j],
            )
          }
        }
        // Catch single stretched triangles along the crotch or between the two boots.
        for (let i = 0; i < tri.length; i++) {
          const a = tri[i],
            b = tri[i % 3 === 2 ? i - 2 : i + 1]
          assert.ok(points[a].distanceTo(points[b]) <= original[a].distanceTo(original[b]) + 0.075)
        }
      }
    })
  }
test('远景、风衣、未加载或无对应衣装时仍有完整人物', () => {
  const { fit } = wardrobe(new T.Scene())
  for (let id = 0; id < portraits.length; id++) assert.ok(pose(id, 0, fit).has('denimThigh_' + id))
  const noRig = () => assert.fail('unexpected scan request')
  assert.ok(pose(0, 0, noRig, false).size > 0)
  assert.ok(pose(2, 0, noRig, true, 'wind').size > 0)
  assert.throws(() => unpack(new ArrayBuffer(152)), /Invalid actor/)
})
test('夜班司机网格保留高密度面部并满足 16 位索引限制', () => {
  const raw = read('visitor.bin')
  const n = raw.readUInt16LE(0)
  const start = 2 + 10 * n
  assert.ok(n > 50000 && (raw.length - start) / 6 >= 53000)
  for (let i = start; i < raw.length; i += 2) assert.ok(raw.readUInt16LE(i) < n)
})
