import { surface } from './materials.js'
import * as T from 'three'
const fleck = new Uint8Array(128 * 128 * 4)
for (let n = 0; n < fleck.length; n += 4) {
  const v = 176 + Math.floor(79 * Math.abs(Math.sin(n * n * 512.15 + 1.3)))
  fleck.set([v, v, v, 255], n)
}
const grain = new T.DataTexture(fleck, 128, 128)
grain.wrapS = grain.wrapT = T.RepeatWrapping
grain.generateMipmaps = true
grain.magFilter = T.LinearFilter
grain.minFilter = T.LinearMipmapLinearFilter
grain.needsUpdate = true
const meshes = new Map(),
  mats = new Map()
export function group(parent, x = 0, y = 0, z = 0) {
  const o = new T.Group()
  parent?.add(o)
  o.position.set(x, y, z)
  return o
}
function shape(k) {
  if (!meshes.has(k)) {
    const g = {
      box: () => new T.BoxGeometry(),
      sphere: () => new T.SphereGeometry(1, 14, 10),
      rock: () => new T.DodecahedronGeometry(),
      cone: () => new T.ConeGeometry(1, 1, 9),
      pole: () => new T.CylinderGeometry(1, 1, 1, 12),
      ring: () => new T.TorusGeometry(1, 0.06, 6, 24),
      gem: () => new T.OctahedronGeometry(),
    }[k]()
    g.userData.keep = true
    meshes.set(k, g)
  }
  return meshes.get(k)
}
export function mesh(p, k, c, x, y, z, w = 1, h = w, d = w) {
  if (!mats.has(c)) mats.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.77 }))
  const o = new T.Mesh(typeof k === 'string' ? shape(k) : k, mats.get(c))
  o.position.set(x, y, z)
  o.scale.set(w, h, d)
  p.add(o)
  o.castShadow = o.receiveShadow = true
  return o
}
export const box = (p, ...a) => mesh(p, 'box', ...a),
  ball = (p, ...a) => mesh(p, 'sphere', ...a),
  rod = (p, ...a) => mesh(p, 'pole', ...a)
export function line(p, c, a, b, r, r2 = r, n = 8) {
  const v = new T.Vector3(...a),
    z = new T.Vector3(...b),
    m = v.clone().lerp(z, 0.5)
  const o = mesh(
    p,
    r === r2 ? 'pole' : new T.CylinderGeometry(r2 / r, 1, 1, n),
    c,
    ...m.toArray(),
    r,
    v.distanceTo(z),
    r,
  )
  o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), z.sub(v).normalize())
  return o
}
// Bake rigid details at the joint level, retaining articulate animation without hundreds of draw calls.
export function bake(root, metal = 0) {
  if (!root.children.length) return
  root.updateWorldMatrix(true, true)
  const inverse = root.matrixWorld.clone().invert(),
    a = [],
    n = [],
    uv = [],
    patterns = [],
    colors = [],
    index = []
  const p = new T.Vector3(),
    m = new T.Matrix4(),
    nm = new T.Matrix3()
  root.traverse((o) => {
    if (!o.isMesh) return
    m.multiplyMatrices(inverse, o.matrixWorld)
    nm.getNormalMatrix(m)
    const g = o.geometry,
      l = a.length / 3,
      col = o.material.color
    const pos = g.attributes.position,
      nor = g.attributes.normal
    const [id, size, gain] = o.userData.finish || [-1, 1, 1]
    for (let i = 0; i < pos.count; i++) {
      p.fromBufferAttribute(pos, i).applyMatrix4(m)
      a.push(p.x, p.y, p.z)
      const { x, y, z } = p
      patterns.push(id, gain)
      if (id < 0) uv.push((x + z * 0.69) * 1.83, (y + 0.24 * z) * 1.98)
      p.fromBufferAttribute(nor, i).applyNormalMatrix(nm)
      n.push(p.x, p.y, p.z)
      if (id >= 0) {
        if (g.type === 'LatheGeometry' || g.userData.wrap) {
          uv.push((g.attributes.uv.getX(i) * 1.12) / size, (g.attributes.uv.getY(i) * 0.73) / size)
        } else if (g.type === 'CylinderGeometry' && Math.abs(nor.getY(i)) < 0.95) {
          uv.push((g.attributes.uv.getX(i) * Math.PI * 2 * o.scale.x) / size, y / size)
        } else {
          const side = Math.abs(p.x) > Math.abs(p.z)
          const top = Math.abs(p.y) > 0.87
          uv.push((top || !side ? x : z) / size, (top ? z : y) / size)
        }
      }
      const shade = 1.02 + 0.14 * p.y + 0.05 * p.x
      colors.push(col.r * shade, col.g * shade, col.b * shade)
    }
    // Negative scaling (for example the opposite hand) reverses the winding.
    if (m.determinant() < 0) {
      const idx = g.index?.array
      for (let j = 0; j < (idx?.length ?? pos.count); j += 3)
        index.push(l + (idx?.[j] ?? j), l + (idx?.[j + 2] ?? j + 2), l + (idx?.[j + 1] ?? j + 1))
    } else if (g.index) for (const v of g.index.array) index.push(l + v)
    else for (let i = 0; i < pos.count; i++) index.push(l + i)
  })
  root.clear()
  if (!a.length) return
  const g = new T.BufferGeometry()
  for (const [k, v] of Object.entries({ position: a, normal: n, color: colors }))
    g.setAttribute(k, new T.Float32BufferAttribute(v, 3))
  g.setIndex(index)
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  const o = new T.Mesh(
    g,
    new T.MeshStandardMaterial({
      vertexColors: true,
      map: grain,
      side: T.DoubleSide,
      metalness: metal,
      roughness: 0.83 - metal * 0.7,
    }),
  )
  if (patterns.some((v, i) => !(i % 2) && v >= 0)) {
    g.setAttribute('pattern', new T.Float32BufferAttribute(patterns, 2))
    surface(o.material)
  }
  o.castShadow = o.receiveShadow = true
  root.add(o)
  return o
}
export function clear(root) {
  root.traverse((o) => {
    if (!o.geometry) return
    if (!o.geometry.userData.keep) o.geometry.dispose()
    if (o.material && !o.material.userData.keep && ![...mats.values()].includes(o.material)) {
      if (o.material.map !== grain && !o.material.map?.userData.keep) o.material.map?.dispose()
      o.material.dispose()
    }
  })
  root.clear()
}
export function cloth(p, c, profile, fold = 0.025, n = 28) {
  const g = new T.LatheGeometry(
    profile.map(([y, r]) => new T.Vector2(r, y)),
    n,
  )
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const j = i % profile.length,
      a = (Math.floor(i / profile.length) * Math.PI * 2) / n
    const r = 1 + fold * Math.cos(a * 9 + j * 0.3)
    pos.setXYZ(
      i,
      pos.getX(i) * r,
      pos.getY(i),
      pos.getZ(i) * r * (profile[j][2] || 0.76) + (profile[j][3] || 0),
    )
  }
  g.computeVertexNormals()
  return mesh(p, g, c, 0, 0, 0)
}
