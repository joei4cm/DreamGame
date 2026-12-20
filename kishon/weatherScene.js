import * as T from 'three'
import { randomSequence } from './geometry.js'
import { height } from './terrain.js'

// One soft texture for all low cloud banks. Its wispy edges disappear before wrapping.
function cloudMap(seed) {
  const c = document.createElement('canvas')
  c.width = 128
  c.height = 64
  const ctx = c.getContext('2d')
  ctx.scale(2, 1)
  for (let i = 0; i < 70; i++) {
    const x = 12 + seed() * 40
    const y = 25 + seed() * 14
    const size = Math.min(32 - Math.abs(x - 32), 5 + seed() * 16)
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, size)
    gradient.addColorStop(0, '#ffffff44')
    gradient.addColorStop(1, '#ffffff00')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 64, 64)
  }
  return new T.CanvasTexture(c)
}

const fog = {
  mist: 0xc2d1dc,
  dust: 0xe5aa67,
  clouds: 0x79889b,
  rain: 0x879eaa,
  wind: 0xf8db99,
}

// Two persistent draw calls at most. Nothing here owns simulation state.
export function weatherScene(scene, software, sun, sky) {
  const seed = randomSequence(207)
  const wisps = new T.InstancedMesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({ map: cloudMap(seed), transparent: true, depthWrite: false, fog: false }),
    software ? 24 : 48,
  )
  const streaks = new T.LineSegments(
    new T.BufferGeometry(),
    new T.LineBasicMaterial({ transparent: true, depthWrite: false, fog: false }),
  )
  const N = software ? 530 : 1500
  const positions = new T.BufferAttribute(new Float32Array(N * 6), 3).setUsage(T.DynamicDrawUsage)
  streaks.geometry.setAttribute('position', positions)
  const particles = Array.from({ length: N }, () => [seed(), seed(), seed(), seed()])
  const obj = new T.Object3D()
  const color = new T.Color()
  wisps.frustumCulled = streaks.frustumCulled = false
  wisps.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  scene.add(wisps, streaks)

  return (g, weather, camera, night) => {
    const { kind, intensity: a } = weather
    streaks.visible = wisps.visible = false
    if (!a) return
    const rain = kind === 'rain',
      dust = kind === 'dust',
      wind = kind === 'wind'
    const mist = kind === 'mist'
    color.set(night ? 0x7184a1 : fog[kind])
    scene.fog.color.lerp(color, (wind ? 0.09 : 0.63) * a)
    // Preserve tactical legibility under the overhead camera.
    scene.fog.near -= a * (wind ? 1 : camera.isOrthographicCamera ? 14 : 6)
    scene.fog.far -= a * (wind ? 3 : camera.isOrthographicCamera ? 12 : 22)
    sky.color.lerp(color, 0.42 * a)
    sun.color.lerp(color, 0.33 * a)
    sun.intensity *= 1 - a * (rain || kind === 'clouds' ? 0.39 : wind ? 0.08 : 0.18)
    if (kind === 'clouds') return
    const t = g.time
    const drift = reduced.matches ? 0.35 : 1
    const velocity = mist ? 0.67 : rain ? 1.6 : wind ? 6.7 : 4.3
    const glow = mist ? 0xd8e5ef : dust ? 0xfbc16d : wind ? 0xf8ecc6 : 0xbbd8e7
    wisps.visible = true
    wisps.material.color.set(night ? 0x98b5f5 : glow)
    wisps.material.opacity = a * (mist ? 0.22 : dust ? 0.19 : wind ? 0.08 : 0.12)
    for (let i = 0; i < wisps.count; i++) {
      const [p, q, r, s] = particles[i]
      const age = (p + (t * velocity * drift * (0.85 + 0.3 * r)) / 110) % 1
      const x = (age - 0.5) * 110
      const z = (q - 0.5) * 70 + 2 * Math.sin(5 * age + r * 6)
      const size = Math.min(1, age * 7, (1 - age) * 7)
      const y = height(g.chapter, x, z) + 0.6 + 2 * s
      obj.position.set(x, y, z)
      obj.quaternion.copy(camera.quaternion)
      obj.rotateZ(0.14 * Math.sin(6 * s + age * 4))
      obj.scale.set(size * (wind ? 14 : 22 + 10 * s), size * (wind ? 1.5 : 5 + 5 * r), 1)
      obj.updateMatrix()
      wisps.setMatrixAt(i, obj.matrix)
    }
    wisps.instanceMatrix.needsUpdate = true
    if (mist || reduced.matches) return
    streaks.visible = true
    streaks.material.color.set(glow)
    streaks.material.opacity = (rain ? 0.47 : 0.39) * a
    const n = rain ? N : Math.floor(N * 0.25)
    streaks.geometry.setDrawRange(0, 2 * n)
    for (let j = 0; j < n; j++) {
      const [p, q, r, s] = particles[j]
      const x = (((p + ((velocity + 2 * s) * t) / 100) % 1) - 0.5) * 100
      const z = (q - 0.5) * 66
      const y = rain
        ? ((r + 100000 - t * (1.38 + s * 0.27)) % 1) * 17 - 1
        : 2 + 5 * r + 1.8 * Math.sin(t * 1.63 + q * 11)
      const length = 0.15 + 0.44 * s
      positions.setXYZ(2 * j, x, y, z)
      positions.setXYZ(
        2 * j + 1,
        x - (rain ? 0.23 : 1) * length,
        y + (rain ? 1.35 : 0.05) * length,
        z + length * (rain ? 0.08 : 0.33),
      )
    }
    positions.needsUpdate = true
  }
}
