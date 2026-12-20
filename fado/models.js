import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const pi = Math.PI,
  brass = 0xe9ac50,
  ivory = 0xf7e4bd,
  wood = 0x773727,
  black = 0x171126
const cube = new T.BoxGeometry(),
  sphere = new T.SphereGeometry(1, 20, 14),
  rod = new T.CylinderGeometry(1, 1, 1, 20)
const mats = new Map()
function group(parent, x = 0, y = 0, z = 0) {
  const obj = new T.Group()
  obj.position.set(x, y, z)
  parent.add(obj)
  return obj
}
function object(parent, geo, c, x, y, z, w, h, d, angle = 0) {
  if (!mats.has(c))
    mats.set(
      c,
      c.isMaterial
        ? c
        : new T.MeshStandardMaterial({
            color: c,
            roughness: c === brass ? 0.31 : 0.75,
            metalness: c === brass ? 0.48 : 0.03,
          }),
    )
  const obj = new T.Mesh(geo, mats.get(c))
  obj.position.set(x, y, z)
  obj.scale.set(w, h, d)
  obj.rotation.z = angle
  obj.castShadow = obj.receiveShadow = true
  parent.add(obj)
  return obj
}
const box = (p, ...args) => object(p, cube, ...args)
const oval = (p, ...args) => object(p, sphere, ...args)
const bar = (p, c, x, y, z, r, h) => object(p, rod, c, x, y, z, r, h, r)
function tube(p, c, r, ...points) {
  const curve = new T.CatmullRomCurve3(points.map((point) => new T.Vector3(...point)))
  return object(p, new T.TubeGeometry(curve, 20, r, 8), c, 0, 0, 0, 1, 1, 1)
}
function light(p, color, intensity, distance, x, y, z) {
  const bulb = new T.PointLight(color, intensity, distance)
  bulb.position.set(x, y, z)
  p.add(bulb)
  return bulb
}
// Merge static scenery by material; keep moving joints independent.
function batch(parent) {
  const byMaterial = new Map()
  parent.updateMatrixWorld()
  parent.traverse((child) => {
    if (!child.isMesh) return
    if (!byMaterial.has(child.material)) byMaterial.set(child.material, [])
    byMaterial.get(child.material).push(child.geometry.clone().applyMatrix4(child.matrixWorld))
  })
  const lights = []
  parent.traverse((child) => {
    if (child.isLight) lights.push(child)
  })
  for (const l of lights) parent.attach(l)
  for (const el of [...parent.children]) if (!el.isLight) parent.remove(el)
  for (const [mat, geos] of byMaterial) {
    const mesh = new T.Mesh(mergeGeometries(geos), mat)
    mesh.castShadow = mesh.receiveShadow = true
    parent.add(mesh)
    geos.forEach((g) => g.dispose())
  }
}
export { group, box, oval, bar, light, batch, tube, object, brass, ivory, wood, black, pi }
