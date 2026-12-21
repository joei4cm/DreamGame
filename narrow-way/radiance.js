import * as T from 'three'
import { contact, smooth } from './motion.js'
const additive = { blending: T.AdditiveBlending, depthWrite: false, transparent: true, side: T.DoubleSide }
const tint = [0xffb965, 0xffe9a8, 0x77eaff]
const V = () => new T.Vector3()
function haloRing(root) {
  const mesh = new T.Mesh(
    new T.RingGeometry(0.7, 1, 96),
    new T.ShaderMaterial({
      ...additive,
      uniforms: { hue: { value: new T.Color() }, strength: { value: 0 } },
      vertexShader:
        'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 v; uniform vec3 hue;uniform float strength;
 void main(){float r=length(v),a=atan(v.y,v.x);
 float rim=exp(-abs(r-.932)*172.)+.45*exp(-abs(r-.89)*156.);
 float ray=pow(abs(cos(12.*a)),18.);
 float f=rim+(.28+.6*ray)*exp(-abs(r-.92)*17.);
 gl_FragColor=vec4(hue,strength*f);}`,
    }),
  )
  root.add(mesh)
  return mesh
}
// Two strips sampled from the actual world-space hilt and tip, never a
// camera overlay. Timestamps keep the tail short at low frame rates.
function ribbon(root) {
  const rows = 16
  const geo = new T.PlaneGeometry(1, 1, 1, rows - 1),
    pos = geo.attributes.position
  pos.setUsage(T.DynamicDrawUsage)
  const uniforms = { hue: { value: new T.Color() }, glow: { value: 0 } }
  const strip = new T.Mesh(
    geo,
    new T.ShaderMaterial({
      ...additive,
      uniforms,
      vertexShader:
        'varying vec2 tex;void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 tex; uniform vec3 hue;uniform float glow;
 void main(){float u=tex.x,v=tex.y;
 float edge=exp(-abs(u-.945)*62.)+.37*exp(-abs(u-.84)*180.);
 gl_FragColor=vec4(hue,glow*v*v*(edge+.38*pow(u,2.))*(1.-smoothstep(.96,1.,u)));}`,
    }),
  )
  strip.frustumCulled = false
  root.add(strip)
  const frames = []
  let prev
  return (anchor, move, w) => {
    const age = move.age,
      k = contact[move.kind]
    if (prev !== anchor || frames[0]?.age > age) frames.length = 0
    prev = anchor
    strip.visible = false
    if (!anchor || w === 2 || age < k * 0.34 || age > k * 1.51 + 0.19) {
      frames.length = 0
      return
    }
    const base = anchor.localToWorld(new T.Vector3(0, 0.18, 0))
    const tip = anchor.localToWorld(new T.Vector3(0, w ? 1.34 : 1.42, 0))
    frames.unshift({ age, base, tip })
    while (frames.length > 2 && age - frames.at(-1).age > 0.19) frames.pop()
    if (frames.length < 2) return
    const low = frames.at(-1).age
    for (let i = 0; i < rows; i++) {
      const time = age - ((age - low) * i) / (rows - 1)
      let j = 1
      while (j < frames.length - 1 && frames[j].age > time) j++
      const a = frames[j - 1],
        b = frames[j],
        f = (a.age - time) / Math.max(0.0001, a.age - b.age)
      const p = V().lerpVectors(a.base, b.base, f)
      const q = V().lerpVectors(a.tip, b.tip, f)
      const length = (a.tip.distanceTo(a.base) + b.tip.distanceTo(b.base)) * 0.5
      q.sub(p).setLength(length).add(p)
      pos.setXYZ(2 * i, p.x, p.y, p.z)
      pos.setXYZ(2 * i + 1, q.x, q.y, q.z)
    }
    pos.needsUpdate = true
    uniforms.hue.value.set(move.skill && w === 1 ? 0x70dcff : tint[w])
    uniforms.glow.value =
      (move.heavy || move.skill ? 1.65 : 1.1) * (1 - smooth(k * 1.4, k * 1.51 + 0.19, age))
    strip.visible = true
  }
}
export function radiance(scene, halo) {
  const trail = ribbon(scene)
  const beam = new T.Mesh(
    new T.CylinderGeometry(0.017, 0.044, 1, 18),
    new T.MeshBasicMaterial({ ...additive, color: 0x87e8ff }),
  )
  const lamp = new T.PointLight(0xffce89, 0, 5)
  const orb = halo(scene, 0, 0, 0, 1, 0xffeeb0)
  scene.add(beam, lamp)
  const unitY = new T.Vector3(0, 1, 0)
  // Independent slots allow a counter and an enemy strike in the same frame.
  const pool = Array.from({ length: 4 }, () => {
    const root = new T.Group()
    scene.add(root)
    root.visible = false
    const ring = haloRing(root)
    const motes = new T.InstancedMesh(
      new T.OctahedronGeometry(1),
      new T.MeshBasicMaterial({ ...additive }),
      48,
    )
    motes.frustumCulled = false
    root.add(motes)
    return { root, ring, motes, age: 10 }
  })
  const tmp = new T.Object3D(),
    start = V(),
    end = V()
  let index = 0
  function burst(kind, at, color, scale = 1, normal) {
    const slot = pool[index++ % pool.length]
    const { root, ring, motes } = slot
    Object.assign(slot, { kind, scale, age: 0 })
    root.visible = true
    root.position.copy(at)
    ring.rotation.set(-Math.PI / 2, 0, 0)
    if (normal) ring.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), normal)
    ring.material.uniforms.hue.value.set(color)
    motes.material.color.set(color)
    lamp.position.copy(at)
    lamp.position.y += 0.35
    lamp.color.set(color)
    lamp.intensity = scale * 5
  }
  function animate(slot, dt) {
    const { root, kind, scale, ring, motes } = slot
    if (!root.visible) return
    const rise = kind === 'heal' || kind === 'prayer' || kind === 'crumb',
      shock = kind === 'slam',
      block = kind === 'block'
    const progress = (slot.age += dt) / (rise ? 1.08 : block ? 0.62 : 0.72)
    if (progress >= 1) {
      root.visible = false
      return
    }
    const travel = 1 - (1 - progress) ** 3
    ring.visible = kind !== 'hit' && kind !== 'dust'
    ring.scale.setScalar(scale * (0.17 + travel * 1.26))
    ring.material.uniforms.strength.value = 1.4 * (1 - progress) ** 2
    motes.material.opacity = 1 - progress ** 1.6
    for (let i = 0; i < 48; i++) {
      const a = i * 2.4 + (rise ? progress * 2 : 0)
      const radius = scale * (0.25 + (0.76 * ((i * 17) % 31)) / 31) * (rise ? 0.79 : 1.9 * travel)
      const h = shock
        ? 0.07 + 0.28 * Math.sin(progress * Math.PI) * (i % 4) * 0.31
        : rise
          ? progress * (1.6 + (i % 6) * 0.19)
          : travel * (0.64 + 1.54 * Math.sin(i * 43)) - progress * progress * 1.43
      tmp.position.set(Math.sin(a) * radius, h * scale, Math.cos(a) * radius * (block ? 0.27 : 1))
      if (shock) tmp.rotation.set(Math.PI * 0.5, a, 0, 'YXZ')
      else tmp.rotation.set(a, rise ? progress * 5 : a, rise ? 0.6 : Math.sin(a) * 1.9)
      const size = Math.min(scale, 1.25) * (1 - progress) * (0.012 + (i % 4) * 0.004)
      tmp.scale.set(size, size * (shock ? 8 : rise ? 2.4 : 5.4), size)
      if (kind === 'crumb') tmp.scale.setScalar(size * 0.83)
      if (kind === 'heal') tmp.scale.set(size * 1.5, size * 3.3, size * 0.34)
      tmp.updateMatrix()
      motes.setMatrixAt(i, tmp.matrix)
    }
    motes.instanceMatrix.needsUpdate = true
  }
  function update(dt, anchor, move, w, aim) {
    pool.forEach((o) => animate(o, dt))
    lamp.intensity *= Math.exp(-dt * 6)
    trail(anchor, move, w)
    const age = move.age,
      k = contact[move.kind]
    const active = anchor && age < k + 0.19 && age > 0.02
    orb.visible = !!active && (w === 2 || move.skill || move.heavy)
    beam.visible = !!active && w === 2 && age >= k * 0.51
    if (!orb.visible) return
    start.set(0, w === 2 ? 0.2 : 1.21, 0)
    anchor.localToWorld(start)
    orb.position.copy(start)
    orb.material.color.set(tint[w])
    orb.scale.setScalar((w === 2 ? 0.39 : 0.41) * move.power)
    if (beam.visible) {
      end.lerpVectors(start, aim, smooth(k * 0.51, k, age))
      beam.position.lerpVectors(start, end, 0.5)
      const length = end.sub(start).length()
      beam.quaternion.setFromUnitVectors(unitY, end.normalize())
      const width = (move.skill ? 1.28 : 0.6) * (1 - smooth(k, k + 0.19, age))
      beam.scale.set(width, length, width)
      beam.material.opacity = 0.31 * width
    }
  }
  return {
    update,
    burst,
    clear() {
      pool.forEach((o) => (o.root.visible = false))
      lamp.intensity = 0
    },
  }
}
