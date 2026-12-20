import * as T from 'three'
import { batch, randomSequence } from './geometry.js'
import { surfaces, pavement } from './surfaces.js'
import { district } from './district.js'
import { person, sedan } from './models.js'
import { clamp } from './town.js'

export function street(canvas) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(48, 1, 0.065, 145)
  const r = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true })
  const gl = r.getContext(),
    debug = gl.getExtension('WEBGL_debug_renderer_info')
  const software = debug && /swiftshader|llvmpipe/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
  r.setPixelRatio(software ? 1 : Math.min(devicePixelRatio, 1.65))
  const sky = new T.Mesh(
    new T.SphereGeometry(119, 32, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying float elevation;
    void main(){
      elevation=position.y/119.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
      fragmentShader: `varying float elevation;
    void main(){
      vec3 sky=mix(vec3(.122,.184,.332),vec3(.016,.035,.11),smoothstep(.0,.52,elevation));
      gl_FragColor=vec4(sky,1.);
      #include <colorspace_fragment>
    }`,
    }),
  )
  sky.renderOrder = -1
  scene.add(sky)
  scene.fog = new T.FogExp2('#62779c', 0.021)
  const sun = new T.DirectionalLight('#ffd1a7', 2.09),
    rim = new T.DirectionalLight('#a7d9ff', 1.75)
  sun.position.set(-38, 39, 28)
  rim.position.set(39, 24, -38)
  scene.add(sun, rim, new T.HemisphereLight('#b3ccff', '#9e8492', 1.48))
  const art = surfaces()
  pavement(scene)
  const { vents, blocks } = district(scene, art)
  const { put, flush } = batch(scene, art.materials, true)
  const rand = randomSequence(955),
    flakes = new T.BufferGeometry(),
    coords = new Float32Array(4200)
  const seeds = coords.map(() => rand())
  flakes.setAttribute('position', new T.BufferAttribute(coords, 3))
  const snow = new T.Points(
    flakes,
    new T.PointsMaterial({
      map: art.materials.halo[1].map,
      color: 0xf7fcff,
      size: 0.136,
      transparent: true,
      opacity: 0.74,
      depthWrite: false,
    }),
  )
  snow.frustumCulled = false
  scene.add(snow)
  let previous = 0,
    walking = 0,
    footprints = []
  function draw(g, menu, t, yaw, high, zoom, preview) {
    const x = menu ? 0 : g.x,
      z = menu ? 0 : g.z,
      portrait = camera.aspect < 0.86
    if (menu) {
      camera.up.set(0, 1, 0)
      camera.position.set(-1.5, 1.83, portrait ? 8.54 : 5.85)
      camera.lookAt(portrait ? 1.03 : 0.393, portrait ? 0.53 : 1.85, 0)
    } else {
      const sx = Math.sin(yaw),
        cz = Math.cos(yaw)
      let distance = (high ? 10 : g.drive ? (portrait ? 13.5 : 10) : portrait ? 9.62 : 7.63) * zoom
      let height = (high ? 21 : g.drive ? 5.9 : 3.84) * zoom
      for (let i = 0.3; i < distance; i += 0.25) {
        const edge = (n) => Math.abs(n - Math.round(n / 40) * 40)
        if (edge(x + i * sx) > 11.28 && edge(z + i * cz) > 11.28) {
          height += Math.sqrt(distance * distance - i * i)
          distance = Math.max(0.1, i - 0.3)
          break
        }
      }
      camera.position.set(x + sx * distance, height, z + cz * distance)
      camera.up.set(-sx, 0, -cz)
      camera.lookAt(x, high ? 0.3 : Math.min(2.23, zoom * 2.22) * (portrait ? 0.937 : 1), z)
    }
    // Past the fog line only the industrial skyline remains visible.
    for (const b of blocks) b.block.show(Math.hypot(x - b.x, z - b.z) < (software ? 71 : 93))
    for (const v of vents)
      for (let i = 0; i < 9; i++) {
        const a = (t * 0.991 + i) % 9,
          size = 3 + a * 0.722
        put('mist', v.x + a * 0.763, v.h + a, v.z, size * 1.87, size, 1, 0xa194a7, menu ? -0.48 : yaw)
      }
    for (let i = 0; i < 24; i++) {
      const u = ((i % 3) - 1) * 40 + (i % 2 ? 9 : -9),
        v = ((t * 1.19 + i * 16.3) % 122) - 61
      const dx = i % 4 < 2 ? u : v,
        dz = i % 4 < 2 ? v : u
      if (Math.hypot(x - dx, z - dz) > 34) continue
      person(
        put,
        dx,
        dz,
        i % 4 < 2 ? 0 : Math.PI / 2,
        3 + (i % 3),
        t * 3.64 + i,
        t,
        Math.hypot(x - dx, z - dz) < 17,
      )
    }
    const car = menu ? { x: 3.15, z: -1.272, angle: -1.112 } : g.car
    for (let i = 0; i < 6; i++) {
      const u = ((i % 3) - 1) * 40,
        dir = i % 2 ? 1 : -1,
        v = (((t * 5 + i * 17) % 128) - 64) * dir
      let dx = i % 2 ? v : u + 3 * dir,
        dz = i % 2 ? u - 3 * dir : v
      if (Math.hypot(x - dx, z - dz) > 46) continue
      // Ease traffic into the neighbouring lane on approach to the player.
      for (const obj of [car, { x, z }]) {
        const cross = i % 2 ? dz - obj.z : dx - obj.x,
          along = i % 2 ? dx - obj.x : dz - obj.z
        const shift =
          Math.sign(cross || 1) *
          Math.max(0, 3.4 - Math.abs(cross)) *
          clamp((11 - Math.abs(along)) / 6, 0, 1)
        if (i % 2) dz += shift
        else dx += shift
      }
      sedan(
        put,
        art.sign,
        dx,
        dz,
        i % 2 ? (dir * Math.PI) / 2 : Math.PI,
        [0x952f21, 0x214447, 0x494454, 0xfce8bf][i % 4],
      )
    }
    if (!menu && g.patrol)
      person(put, g.patrol.x, g.patrol.z, Math.atan2(g.x - g.patrol.x, g.z - g.patrol.z), 0, t * 9, t)
    const actor = menu ? preview : g.role,
      heading = menu ? -0.388 : g.angle
    if (menu || g.drive || Math.abs(g.walk - previous) > 2.03) {
      footprints = []
      walking = 0
    } else if (previous !== g.walk) {
      walking = 1
      if (Math.floor(g.walk / 1.2) !== Math.floor(previous / 1.2)) {
        const side = Math.floor(g.walk / 1.2) % 2 ? 0.131 : -0.131
        footprints.push({
          x: x + side * Math.cos(heading),
          z: z - side * Math.sin(heading),
          heading,
          time: t,
        })
      }
    } else walking *= 0.63
    const phase = g.walk * 2.62
    if (!g.drive || menu) {
      footprints = footprints.filter((f) => t - f.time < 5).slice(-15)
      for (const f of footprints) {
        const fade = 1 - (t - f.time) / 5
        put('shade', f.x, 0.019, f.z, 0.307 * fade, 0.53 * fade, 1, 0x303544, f.heading, 0, -Math.PI / 2)
      }
      person(put, x, z, heading, actor, phase, t, true, walking)
      if (t > 0)
        for (let j = 0; j < 3; j++) {
          const a = (t * 0.61 - j * 0.068 + 1) % 1
          if (a > 0.69) continue
          const size = Math.sin(a * 4.54) * 0.373
          put(
            'mist',
            x + Math.sin(heading) * (0.348 + a),
            1.496 + a * 0.69,
            z + Math.cos(heading) * (0.348 + a),
            size * 1.6,
            size,
            1,
            0xffffff,
            menu ? -0.284 : yaw,
          )
        }
    }
    previous = g.walk

    sedan(put, art.sign, car.x, car.z, car.angle ?? 0, 0xffb619, true)
    flush()
    for (let i = 0; i < coords.length; i += 3) {
      coords[i] = x + ((seeds[i] * 42 + t * 0.479) % 42) - 21 + Math.sin(t + i) * 0.21
      coords[i + 1] = 19 - ((seeds[i + 1] * 19 + t * 1.57) % 19)
      coords[i + 2] = z + seeds[i + 2] * 42 - 21
    }
    flakes.attributes.position.needsUpdate = true
    sky.position.copy(camera.position)
    r.render(scene, camera)
  }
  function project(p, h = 1.7) {
    const v = new T.Vector3(p.x, h, p.z).project(camera)
    return [((v.x + 1) * innerWidth) / 2, ((1 - v.y) * innerHeight) / 2, v.z]
  }
  return {
    draw,
    project,
    software,
    resize() {
      camera.aspect = innerWidth / innerHeight
      camera.updateProjectionMatrix()
      r.setSize(innerWidth, innerHeight)
    },
  }
}
