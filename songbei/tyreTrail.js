import * as T from 'three'
import { shells } from './coachwork.js'

// A fixed strip of tyre imprints. Each pair shares its previous pair's
// endpoints, so slow turns don't leave a row of separate black dots.
// UV length tracks metres travelled rather than frames or wheel spin.
export function tyreTrail(scene, compact) {
  const cap = compact ? 80 : 160
  const geometry = new T.BufferGeometry()
  const position = new T.BufferAttribute(new Float32Array(cap * 8 * 3), 3).setUsage(T.DynamicDrawUsage)
  const mark = new T.BufferAttribute(new Float32Array(cap * 8 * 4), 4).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('position', position)
  geometry.setAttribute('mark', mark)
  const index = []
  for (let i = 0; i < cap * 8; i += 4) index.push(i, i + 1, i + 2, i + 2, i + 1, i + 3)
  geometry.setIndex(index)
  const clock = { value: 0 }
  const material = new T.ShaderMaterial({
    uniforms: { clock },
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    vertexShader: `
      attribute vec4 mark;
      varying vec4 tread;
      void main(){
        tread = mark;
        gl_Position = projectionMatrix * viewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      uniform float clock;
      varying vec4 tread;
      void main(){
        float u = abs(tread.x);
        float v = tread.y*8.+u*.37;
        float wear = 1.-smoothstep(2.,9.,clock-tread.z);
        float resolvable = 1.-smoothstep(.19,.52,fwidth(v));
        float ridges = smoothstep(.12,.31,abs(fract(v)-.5));
        float seam = 1.-smoothstep(.022,.11,abs(u-.37));
        float mask = (1.-smoothstep(.74,1.,u))*(.82+resolvable*(.31*(ridges-.5)-.31*seam));
        gl_FragColor = vec4(.006,.011,.017,tread.w*mask*wear);
        #include <colorspace_fragment>
      }`,
  })
  material.forceSinglePass = true
  const mesh = new T.Mesh(geometry, material)
  mesh.renderOrder = -3
  mesh.frustumCulled = false
  scene.add(mesh)
  let prev,
    cursor = 0,
    count = 0
  function clear() {
    prev = null
    count = cursor = 0
    mesh.visible = false
    geometry.setDrawRange(0, 0)
  }
  clear()
  return (car, t, strength) => {
    if (!car || !t) return clear()
    clock.value = t
    if (prev && (prev.time > t || Math.hypot(car.x - prev.x, car.z - prev.z) > 4 || t - prev.time > 9))
      clear()
    const track = (shells[car.style] || shells.sedan).track
    const s = Math.sin(car.angle),
      c = Math.cos(car.angle)
    const next = { x: car.x, z: car.z, time: t, s, c, u: car.x - s * track, v: car.z - c * track, length: 0 }
    if (prev) {
      const d = Math.hypot(next.u - prev.u, next.v - prev.v)
      if (d < (compact ? 0.215 : 0.132)) return
      next.length = prev.length + d
      if (strength > 0.02) {
        const write = (i, p, side, edge) => {
          const x = side * 0.812 + edge * 0.129
          position.setXYZ(i, p.u + p.c * x, 0.027, p.v - p.s * x)
          mark.setXYZW(i, edge, p.length, t, strength)
        }
        for (let wheel = 0; wheel < 2; wheel++) {
          const i = cursor * 8 + wheel * 4
          for (let j = 0; j < 2; j++) {
            write(i + j, prev, wheel * 2 - 1, j * 2 - 1)
            write(i + 2 + j, next, wheel * 2 - 1, j * 2 - 1)
          }
        }
        cursor = (cursor + 1) % cap
        count = Math.min(count + 1, cap)
        position.needsUpdate = mark.needsUpdate = true
        geometry.setDrawRange(0, count * 12)
        mesh.visible = true
      }
    }
    prev = next
  }
}
