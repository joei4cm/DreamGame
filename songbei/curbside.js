// Transient delivery stacks. The player is a kinematic input only. Steering,
// health, inventory and collision rules stay with town.js even if WASM fails.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { getMotion } from './motion.js'
import { freightSound } from './motor.js'

const step = 1 / 60
const sites = [
  [22, 6.54],
  [-22, 6.9],
  [-16, -7.2],
  [55, -6.9],
  [19, 33.2],
  [53, 33.1],
  [-56, -7.3],
]
const goods = sites.flatMap(([x, z], i) => {
  const s = i % 2 ? -1 : 1
  return [
    { kind: 'crate', x, z, y: 0.21 },
    { kind: 'crate', x: x + 0.025, z, y: 0.63 },
    { kind: 'barrel', x: x + 0.91 * s, z: z + Math.sign(z) * 0.71, y: 0.395 },
    ...[-0.22, 0, 0.22].map((dx, j) => ({
      kind: 'bottle',
      x: x + dx,
      z: z + 0.065 * (j === 1 ? 1 : -1),
      y: 1.014,
    })),
  ]
})

let ready
export function loadPhysics() {
  return (ready ??= import('@dimforge/rapier3d-compat').then(async (R) => {
    await R.init()
    return R
  }))
}

const rotation = (angle) => ({ x: 0, y: Math.sin(angle * 0.5), z: 0, w: Math.cos(angle * 0.5) })
const mass = { crate: 5, barrel: 13, bottle: 0.51 }

export function deliveryWorld(R, onSound = freightSound) {
  const world = new R.World({ x: 0, y: -9.81, z: 0 })
  world.timestep = step
  const queue = new R.EventQueue(true)
  const fixed = (x, y, z, w, h, l) =>
    world.createCollider(R.ColliderDesc.cuboid(w, h, l).setTranslation(x, y, z))
  fixed(0, -0.2, 0, 160, 0.2, 160)
  for (const x of [-60, -20, 20, 60]) for (const z of [-60, -20, 20, 60]) fixed(x, 4, z, 8, 4, 8)
  const byHandle = new Map()
  const props = goods.map(({ kind, x, y, z }) => {
    const body = world.createRigidBody(
      R.RigidBodyDesc.dynamic()
        .setTranslation(x, y, z)
        .setCcdEnabled(true)
        .setLinearDamping(0.4)
        .setAngularDamping(0.8)
        .setSleeping(true),
    )
    const shape =
      kind === 'crate'
        ? R.ColliderDesc.cuboid(0.369, 0.21, 0.272)
        : kind === 'barrel'
          ? R.ColliderDesc.cylinder(0.395, 0.288)
          : R.ColliderDesc.cylinder(0.174, 0.059)
    const collider = world.createCollider(
      shape
        .setMass(mass[kind])
        .setFriction(0.68)
        .setRestitution(kind === 'bottle' ? 0.26 : 0.09)
        .setActiveEvents(R.ActiveEvents.CONTACT_FORCE_EVENTS)
        .setContactForceEventThreshold(mass[kind] * 35),
      body,
    )
    byHandle.set(collider.handle, kind)
    return body
  })
  const mover = world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased())
  const car = world.createCollider(R.ColliderDesc.roundCuboid(0.845, 0.225, 2.135, 0.125), mover)
  const walker = world.createCollider(R.ColliderDesc.capsule(0.56, 0.29), mover)
  let previous,
    remainder = 0,
    lastSound = -1,
    lastHit
  function update(g, yaw = 0) {
    const height = g.drive ? 0.465 : 0.86 + getMotion(g).height
    const dt = g.time - (previous?.time ?? g.time)
    if (
      !previous ||
      previous.drive !== g.drive ||
      dt < 0 ||
      dt > 0.57 ||
      Math.hypot(g.x - previous.x, g.z - previous.z) > dt * 40 + 0.12
    ) {
      car.setEnabled(!!g.drive)
      walker.setEnabled(!g.drive)
      mover.setTranslation({ x: g.x, y: height, z: g.z }, true)
      mover.setRotation(rotation(g.angle), true)
      remainder = 0
    } else {
      remainder += dt
      let loudest = 0,
        cue
      const delta = g.drive ? g.angle - previous.angle : 0
      const turn = Math.atan2(Math.sin(delta), Math.cos(delta))
      while (remainder >= step) {
        remainder -= step
        const mix = 1 - remainder / dt
        mover.setNextKinematicTranslation({
          x: previous.x + (g.x - previous.x) * mix,
          y: previous.height + (height - previous.height) * mix,
          z: previous.z + (g.z - previous.z) * mix,
        })
        mover.setNextKinematicRotation(rotation(g.drive ? previous.angle + turn * mix : 0))
        world.step(queue)
        queue.drainContactForceEvents((e) => {
          const a = byHandle.get(e.collider1()),
            b = byHandle.get(e.collider2())
          const kind = a === 'bottle' || b === 'bottle' ? 'bottle' : a || b
          if (!kind) return
          const level = (e.totalForceMagnitude() * step) / mass[kind]
          if (level <= Math.max(loudest, 1.05)) return
          const { x, z } = world.getCollider(a ? e.collider1() : e.collider2()).translation()
          const d = Math.hypot(x - g.x, z - g.z)
          if (d > 15) return
          if (level > 2 && d < 4 && (!lastHit || g.time - lastHit.time > 1)) lastHit = { x, z, time: g.time }
          loudest = level
          cue = [
            kind,
            Math.min(1, 0.2 + level * 0.14) / (1 + 0.07 * d),
            Math.max(-1, Math.min(1, ((x - g.x) * Math.cos(yaw) - (z - g.z) * Math.sin(yaw)) / 5)),
          ]
        })
      }
      if (cue && g.time - lastSound > 0.063) {
        onSound(...cue)
        lastSound = g.time
      }
    }
    previous = { x: g.x, z: g.z, drive: g.drive, time: g.time, angle: g.angle, height }
  }
  return {
    props,
    get hit() {
      return lastHit
    },
    update,
    dispose() {
      queue.free()
      world.free()
    },
  }
}

// One instanced mesh per design, including enamel badges, cap and slats.
function geometry(kind) {
  const pieces = []
  function add(shape, x, y, z, tint) {
    const color = new T.Color(tint)
    const rgb = new Float32Array(shape.attributes.position.count * 3)
    for (let i = 0; i < rgb.length; i += 3) color.toArray(rgb, i)
    shape.setAttribute('color', new T.BufferAttribute(rgb, 3))
    pieces.push(shape.translate(x, y, z))
  }
  const plank = (x, y, z, w, h, d, c) => add(new T.BoxGeometry(w, h, d), x, y, z, c)
  const lathe = (y, r, h, c, top = r) => add(new T.CylinderGeometry(top, r, h, 14), 0, y, 0, c)
  const cream = 0xffdf8f,
    iron = 0x514336
  if (kind === 'crate') {
    plank(0, 0, 0, 0.67, 0.4, 0.49, 0x472911)
    for (const s of [-1, 1]) {
      for (let i = -1; i <= 1; i++) {
        plank(0, i * 0.142, s * 0.252, 0.73, 0.127, 0.04, [0xbb6731, 0xd68b47, 0xe4a457][i + 1])
        plank(s * 0.347, i * 0.142, 0, 0.04, 0.127, 0.47, [0xac5027, 0xd88a3e, 0xc37b3b][i + 1])
      }
      for (const t of [-1, 1]) {
        plank(0.306 * t, 0, s * 0.28, 0.063, 0.42, 0.023, 0x8c4620)
        plank(0.306 * t, 0.135, s * 0.297, 0.028, 0.028, 0.01, iron)
        plank(0.306 * t, -0.135, s * 0.297, 0.028, 0.028, 0.01, iron)
      }
      plank(0, 0, s * 0.275, 0.32, 0.115, 0.016, 0xa12613)
      for (let i = -1; i <= 1; i++) plank(i * 0.069, 0.003, s * 0.288, 0.033, 0.06, 0.012, cream)
      for (let i = -1; i <= 1; i++) plank(0, s * 0.191, i * 0.153, 0.67, 0.037, 0.145, 0xd4904b)
    }
  } else if (kind === 'barrel') {
    lathe(0, 0.28, 0.77, 0x316973)
    lathe(0, 0.282, 0.127, 0xe0b465)
    for (const s of [-1, 1]) {
      lathe(s * 0.378, 0.292, 0.034, iron)
      lathe(s * 0.207, 0.291, 0.028, 0x719494)
    }
    add(new T.CylinderGeometry(0.05, 0.05, 0.017, 10), 0.156, 0.39, 0, iron)
  } else {
    lathe(-0.058, 0.058, 0.23, 0x165b42)
    lathe(0.09, 0.058, 0.066, 0x297252, 0.025)
    lathe(0.142, 0.025, 0.047, 0x28623a)
    lathe(0.16, 0.031, 0.022, 0xf3b227)
    lathe(-0.042, 0.059, 0.112, cream)
    lathe(-0.042, 0.061, 0.05, 0xd74822)
  }
  const merged = mergeGeometries(pieces)
  for (const part of pieces) part.dispose()
  return merged
}

export function curbside(scene) {
  const group = new T.Group()
  scene.add(group)
  const meshes = {}
  for (const kind of Object.keys(mass)) {
    const mat = new T.MeshPhongMaterial({ vertexColors: true, shininess: kind === 'bottle' ? 75 : 12 })
    const mesh = new T.InstancedMesh(geometry(kind), mat, goods.filter((p) => p.kind === kind).length)
    mesh.frustumCulled = false
    mesh.castShadow = mesh.receiveShadow = true
    meshes[kind] = mesh
    group.add(mesh)
  }
  const shadow = new T.InstancedMesh(
    new T.CircleGeometry(1, 12).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ color: 0x140e19, transparent: true, opacity: 0.36, depthWrite: false }),
    goods.length,
  )
  group.add(shadow)
  shadow.frustumCulled = false
  const pose = new T.Object3D()
  let active, physics, R
  loadPhysics()
    .then((library) => (R = library))
    .catch(() => console.warn('Using fixed delivery props.'))
  return (g, hidden, yaw) => {
    group.visible = !hidden
    if (hidden) return
    if (active !== g) {
      physics?.dispose()
      physics = null
      active = g
    }
    if (R && !physics) physics = deliveryWorld(R)
    physics?.update(g, yaw)
    for (const m of group.children) m.count = 0
    for (let i = 0; i < goods.length; i++) {
      const body = physics?.props[i]
      const { kind } = goods[i]
      const p = body ? body.translation() : goods[i]
      if ((p.x - g.x) ** 2 + (p.z - g.z) ** 2 > 29 ** 2) continue
      const mesh = meshes[kind]
      pose.position.copy(p)
      if (body) pose.quaternion.copy(body.rotation())
      else pose.rotation.set(0, 0, 0)
      pose.scale.setScalar(1)
      pose.updateMatrix()
      mesh.setMatrixAt(mesh.count++, pose.matrix)
      if (p.y > (kind === 'bottle' ? 0.26 : 0.51)) continue
      pose.position.y = 0.022
      const scale = kind === 'bottle' ? 0.118 : 0.425
      pose.scale.setScalar(scale)
      pose.rotation.set(0, 0, 0)
      pose.updateMatrix()
      shadow.setMatrixAt(shadow.count++, pose.matrix)
    }
    for (const m of group.children) if (m.count) m.instanceMatrix.needsUpdate = true
    return physics?.hit
  }
}
