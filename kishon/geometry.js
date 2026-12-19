import * as T from 'three'
// Batch repeated shapes into a small number of draws, with a separate moving layer.
export function batch(scene, capacity) {
  const meshes = {},
    matrix = new T.Matrix4(),
    quat = new T.Quaternion(),
    rot = new T.Euler(),
    position = new T.Vector3(),
    scale = new T.Vector3(),
    color = new T.Color()
  const shapes = {
    box: new T.BoxGeometry(),
    rock: new T.DodecahedronGeometry(0.5),
    pole: new T.CylinderGeometry(0.5, 0.5, 1, 8),
    tip: new T.ConeGeometry(0.5, 1, 7),
    wheel: new T.TorusGeometry(0.42, 0.08, 5, 14),
  }
  function put(type, x, y, z, w, h, d, c, ry = 0, rz = 0, rx = 0) {
    let m = meshes[type]
    if (!m) {
      m = meshes[type] = new T.InstancedMesh(
        shapes[type],
        new T.MeshLambertMaterial({ flatShading: true }),
        capacity,
      )
      scene.add(m)
      m.frustumCulled = false
      m.count = 0
      m.castShadow = m.receiveShadow = true
    }
    if (m.count === capacity) throw Error('模型数量超出上限 ' + type)
    matrix.compose(
      position.set(x, y, z),
      quat.setFromEuler(rot.set(rx, ry, rz, 'YXZ')),
      scale.set(w, h, d),
    )
    m.setMatrixAt(m.count, matrix)
    m.setColorAt(m.count++, color.set(c))
  }
  return {
    put,
    reset() {
      for (const m of Object.values(meshes)) m.count = 0
    },
    flush() {
      for (const m of Object.values(meshes)) {
        m.instanceMatrix.needsUpdate = true
        m.instanceColor.needsUpdate = true
      }
    },
  }
}
export function randomSequence(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
