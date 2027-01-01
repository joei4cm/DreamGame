import { wardrobe } from './wardrobe.js'
import { props } from './joinery.js'
import { refine } from './surface.js'
import { bindJoints, jointGeometry, kneeDepth, trousers, sleeves, elbowDepth } from './legSkin.js'
import { vehicleShapes } from './coachwork.js'
import { skinMaterial } from './humanSkin.js'
import { humanShapes, humanCloth } from './humanSculpt.js'
import { profiles } from './profiles.js'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export function randomSequence(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

// All models face +Z. Attach parts in model coordinates, including the wheels and decals.
export function local(put, x, z, yaw = 0) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  return (type, u, y, v, w, h, d, color, a = 0, roll = 0, pitch = 0) =>
    put(type, x + c * u + s * v, y, z + c * v - s * u, w, h, d, color, yaw + a, roll, pitch)
}

function cab() {
  const geo = new T.BoxGeometry(),
    pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++)
    if (pos.getY(i) > 0) {
      pos.setX(i, pos.getX(i) * 0.84)
      pos.setZ(i, pos.getZ(i) * 0.62 - 0.04)
    }
  geo.computeVertexNormals()
  return geo
}
const star = new T.Shape()
for (let i = 0; i < 10; i++) {
  const r = i % 2 ? 0.21 : 0.5,
    a = (Math.PI * i) / 5
  star[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r)
}
star.closePath()
const box = new T.BoxGeometry()
// Quantised EZ Tree wood, shared by every street section. No textures
// fetched from the generator and no tree growth work in the render loop.
function poplarGeometry() {
  if (typeof __POPLAR__ === 'undefined') return null
  const [v, i] = __POPLAR__.map(decodeBytes)
  const mesh = new T.BufferGeometry()
  mesh.setAttribute(
    'position',
    new T.BufferAttribute(
      Float32Array.from(new Int16Array(v.buffer), (n) => n / 2000),
      3,
    ),
  )
  mesh.setIndex(new T.BufferAttribute(new Uint16Array(i.buffer), 1))
  mesh.computeVertexNormals()
  return mesh
}
import { decodeBytes } from './bytes.js'
const shapes = {
  poplar: poplarGeometry(),
  ...props,
  branches: branchFans(),
  ...profiles,
  ...vehicleShapes,
  ...humanShapes,
  box,
  glow: box,
  star: new T.ExtrudeGeometry(star, { depth: 1, bevelEnabled: false }),
  cab: cab(),
  round: new RoundedBoxGeometry(1, 1, 1, 1, 0.19),
  ball: new T.SphereGeometry(0.5, 12, 9),
  rock: new T.DodecahedronGeometry(0.5),
  pole: new T.CylinderGeometry(0.5, 0.5, 1, 10),
  tyre: new T.CylinderGeometry(0.5, 0.5, 1, 24),
  tip: new T.ConeGeometry(0.5, 1, 9),
  wheel: new T.TorusGeometry(0.45, 0.05, 6, 22),
  pane: new T.PlaneGeometry(),
}
const matte = new T.MeshLambertMaterial()
const light = new T.MeshBasicMaterial()

// Allocate exact static instance counts for each block so out-of-view blocks can be culled.
// The smaller moving layer reuses its buffers across frames.
export function batch(scene, materials, dynamic = false) {
  const roadside = []
  const groups = new Map(),
    matrix = new T.Matrix4(),
    quat = new T.Quaternion(),
    rot = new T.Euler(),
    position = new T.Vector3(),
    scale = new T.Vector3(),
    color = new T.Color()
  function put(type, x, y, z, w, h, d, c, ry = 0, rz = 0, rx = 0) {
    // Paired upper and lower transforms are emitted in the same order.
    // Keep the upper link as a joint in the same garment mesh.
    if (type.startsWith('denimThigh_') || type.startsWith('upperArm_')) {
      const lower = groups.get(type.replace('Thigh', 'Calf').replace('upperArm', 'sleeve'))
      matrix.compose(position.set(x, y, z), quat.setFromEuler(rot.set(rx, ry, rz, 'YXZ')), scale.set(w, h, d))
      matrix.toArray(lower.joints, 16 * (lower.count - 1))
      return
    }
    let group = groups.get(type)
    if (!group) {
      group = { matrices: [], colors: [], count: 0 }
      group.arm = type.startsWith('sleeve_')
      if (type.startsWith('denimCalf_') || group.arm) group.joints = []
      groups.set(type, group)
    }
    matrix.compose(position.set(x, y, z), quat.setFromEuler(rot.set(rx, ry, rz, 'YXZ')), scale.set(w, h, d))
    matrix.toArray(group.matrices, group.count * 16)
    // Portrait instances store linear control channels rather than sRGB pigment.
    if (type.startsWith('visage')) {
      const extra = Math.floor(c / 16777216)
      color.setRGB(
        ((c >>> 16) & 255) * 256 + ((extra >>> 16) & 255) + (extra >>> 24) * 65536,
        ((c >> 8) & 255) * 256 + ((extra >> 8) & 255),
        (c & 255) * 256 + (extra & 255),
      )
    } else color.set(c)
    color.toArray(group.colors, group.count * 3)
    group.count++
  }
  const actors = dynamic ? wardrobe(scene) : null
  if (actors) put.fit = actors.fit
  function flush(camera) {
    actors?.flush()
    for (const [type, g] of groups) {
      let mesh = g.mesh
      if (!mesh || mesh.instanceMatrix.count < g.count) {
        if (mesh) {
          scene.remove(mesh)
          if (g.joints) mesh.geometry.dispose()
          mesh.dispose()
        }
        const [shape, material] = materials[type] ||
          (humanShapes[type] && [type, type.startsWith('visage') ? skinMaterial : humanCloth]) || [
            type,
            type === 'glow' || type === 'star' ? light : matte,
          ]
        const cap = dynamic ? 2 ** Math.ceil(Math.log2(Math.max(g.count, 16))) : g.count
        mesh = g.mesh = g.joints
          ? new T.InstancedMesh(jointGeometry(shapes[shape], cap, g.arm), g.arm ? sleeves : trousers, cap)
          : new T.InstancedMesh(shapes[shape], material, cap)
        // Additive headlight pools used to paint over boots' contact shadows.
        if (type === 'pool' || type === 'reflection') mesh.renderOrder = -2
        if (type === 'shade') mesh.renderOrder = -1
        if (g.joints) mesh.customDepthMaterial = g.arm ? elbowDepth : kneeDepth
        if (material.isMeshLambertMaterial || material.isMeshPhongMaterial) {
          mesh.castShadow =
            !!humanShapes[type] ||
            type.startsWith('press_') ||
            ['brick', 'box', 'round', 'pole', 'limb', 'coat', 'shell', 'head', 'roof'].includes(type)
          mesh.receiveShadow = true
        }
        mesh.setColorAt(0, color)
        mesh.frustumCulled = !dynamic
        scene.add(mesh)
      }
      mesh.count = g.count
      if (!g.count) continue
      // Promote only a batch with an actor near the lens. The neutral face
      // and close mesh share their animation inputs, even during a cut.
      const original = humanShapes[type]
      if (original && (mesh.material === skinMaterial || original.distant)) {
        let near = !camera
        // Include both native pedestrian booms (3.58 and 5.01 m).
        // Hysteresis keeps a face from flickering between meshes on a step.
        const range = 5.6 + (g.close ? 0.65 : 0)
        for (let i = 0; i < g.count && !near; i++) {
          const x = g.matrices[i * 16 + 12] - camera.position.x,
            z = g.matrices[i * 16 + 14] - camera.position.z
          near = x * x + z * z < range * range
        }
        g.close = near
        mesh.geometry = original.distant
          ? near
            ? original
            : original.distant
          : near
            ? refine(original)
            : original
      }
      if (g.joints) bindJoints(mesh, g.matrices, g.joints, g.count)
      mesh.instanceMatrix.array.set(g.matrices)
      mesh.instanceColor.array.set(g.colors)
      mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true
      if (!dynamic) mesh.computeBoundingSphere()
      g.count = g.matrices.length = g.colors.length = 0
    }
  }
  return {
    put,
    flush,
    // Track only trunks, poles and their attached notices. Occlusion never
    // changes the collision or ballistic geometry of the street.
    streetProp(type, x, y, z, w, h, d, ...rest) {
      put(type, x, y, z, w, h, d, ...rest)
      if (type === 'poplar' || (type === 'pole' && h > 1 && y < 4.3) || (type === 'box' && y > 1 && y < 2.4 && w < 0.3)) {
        const g = groups.get(type)
        roadside.push({ x, y, z, g, index: 16 * (g.count - 1) + 13, hidden: false })
      }
    },
    clearSight(camera, x, z) {
      const dx = camera.x - x,
        dz = camera.z - z
      const len2 = dx * dx + dz * dz
      for (const piece of roadside) {
        const u = piece.x - x,
          v = piece.z - z
        const along = u * dx + v * dz
        const margin = piece.hidden ? 0.64 : 0.5
        const hide = len2 > 0 && along > 0 && along < len2 && (u * dz - v * dx) ** 2 < margin * margin * len2
        if (hide === piece.hidden) continue
        piece.hidden = hide
        const a = piece.g.mesh.instanceMatrix
        a.array[piece.index] = hide ? -30 : piece.y
        a.addUpdateRange(piece.index, 1)
        a.needsUpdate = true
      }
    },
    show(visible) {
      for (const { mesh } of groups.values()) mesh.visible = visible
    },
  }
}

function branchFans() {
  const mesh = new T.BufferGeometry(),
    xyz = [],
    uv = [],
    indices = []
  for (let j = 0; j < 3; j++) {
    const a = (j * Math.PI) / 3
    for (let y = 0; y <= 3; y++)
      for (const x of [-0.5, 0.5]) {
        xyz.push(x * Math.cos(a), y / 3 - 0.5, x * Math.sin(a))
        uv.push(x + 0.5, y / 3)
        const n = xyz.length / 3 - 1
        if (y && n % 2) indices.push(n - 3, n - 2, n, n - 3, n, n - 1)
      }
  }
  mesh.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
  mesh.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  mesh.setIndex(indices)
  mesh.computeVertexNormals()
  return mesh
}
