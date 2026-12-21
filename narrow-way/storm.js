// Terrain-conforming danger zones, charged air and a short-lived impact trail.
import * as T from 'three'
import { family, footprint, colors } from './adversary.js'
import { ground } from './land.js'
const glow = { transparent: true, depthWrite: false, blending: T.AdditiveBlending }
function lines(parent, count, color) {
  const pos = new T.BufferAttribute(new Float32Array(count * 6), 3).setUsage(T.DynamicDrawUsage)
  const geo = new T.BufferGeometry().setAttribute('position', pos)
  const line = new T.LineSegments(geo, new T.LineBasicMaterial({ ...glow, color }))
  line.frustumCulled = false
  parent.add(line)
  return { line, pos }
}
function ring(scene) {
  const mesh = new T.Mesh(
    new T.RingGeometry(0.03, 1, 96, 9),
    new T.ShaderMaterial({
      ...glow,
      side: T.DoubleSide,
      uniforms: { t: { value: 0 }, amount: { value: 0 }, tint: { value: new T.Color() } },
      vertexShader:
        'varying vec2 xy;void main(){xy=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 xy;uniform float t,amount;uniform vec3 tint;
  void main(){
    float d=length(xy),a=atan(xy.y,xy.x);
    float wave=exp(-abs(d-(1.-amount))*25.);
    float edge=exp(-abs(d-.977)*97.)+.5*exp(-abs(d-.89)*160.)*step(0.,sin(a*24.-t*3.));
    float ray=pow(abs(sin(a*6.+t*.48)),40.)*smoothstep(.64,1.,d);
    gl_FragColor=vec4(tint*(1.+.42*edge),(.12+.86*amount)*(.085+edge+.32*ray+wave*.42));
  }`,
    }),
  )
  const attr = mesh.geometry.attributes.position,
    base = attr.array.slice()
  mesh.frustumCulled = false
  scene.add(mesh)
  let last = ''
  return (s, p, t, color, k) => {
    mesh.visible = !!p
    if (!p) return
    const stamp = [s.c, p.x.toFixed(2), p.d.toFixed(2), p.radius].join()
    if (last !== stamp) {
      last = stamp
      for (let j = 0; j < attr.count; j++) {
        const x = p.x + base[j * 3] * p.radius,
          d = p.d + base[j * 3 + 1] * p.radius
        attr.setXYZ(j, x, ground(s.c, x, d) + 0.063, -d)
      }
      attr.needsUpdate = true
    }
    const u = mesh.material.uniforms
    u.t.value = t
    u.tint.value.setHex(color)
    u.amount.value = k
  }
}
export function tempest(scene) {
  const circles = Array.from({ length: 3 }, () => ring(scene))
  const charge = lines(scene, 92, 0xffffff),
    rain = lines(scene, 132, 0xc5e8fd),
    bolt = lines(scene, 60, 0xd2e5ff)
  const light = new T.PointLight(0xffffff, 0, 6)
  scene.add(light)
  const sparks = lines(scene, 84, 0xffb05c)
  let pulse = 0,
    origin = new T.Vector3(),
    tint = 0,
    flash = -1
  function strike(s, id, target) {
    if (!s?.battle || !target) return
    if (!['hit', 'perfect', 'block', 'hurt'].includes(id)) return
    pulse = 1
    origin.copy(target)
    tint =
      id === 'hit'
        ? s.weapon === 2
          ? 0x75eaff
          : 0xffc97b
        : id === 'perfect'
          ? 0xd3ffff
          : colors[family(s)]
  }
  function draw(s, t, dt, rainfall, storm) {
    const b = s.battle,
      color = colors[family(s)]
    const k = b && !b.disarmed ? (s.turn ? 0.49 : Math.min(1, Math.max(0, 1 - b.timer / 1.15))) : 0
    const areas = k ? footprint(s) : []
    for (let j = 0; j < 3; j++) circles[j](s, areas[j], t, color, k)
    charge.line.visible = k > 0
    if (k) {
      charge.line.material.color.setHex(color)
      charge.line.material.opacity = 0.32 + 0.65 * k
      const n = family(s)
      for (let i = 0; i < 92; i++) {
        const p = areas[i % areas.length]
        const phase = (i * 0.618 + t * 0.87) % 1
        for (let j = 0; j < 2; j++) {
          const u = phase + j * 0.063,
            angle = i * 2.41 + t * 2 + u * 4
          let x = p.x,
            d = p.d,
            h
          if (n === 0 && b.intent === 1) {
            const f = Math.min(1, u * k * 1.25)
            x = b.x + (p.x - b.x) * f + 0.115 * Math.sin(angle)
            d = b.d + (p.d - b.d) * f + 0.115 * Math.cos(angle)
            h = 2.13 - f + 0.13 * Math.sin(i)
          } else if (n === 3) {
            x += Math.cos(i * 2.19 + u * (i % 2 ? -3 : 3)) * 1.12
            d += Math.sin(i * 2.19 + u * (i % 2 ? -3 : 3)) * 1.12
            h = 0.07 + u * 1.75
          } else {
            const radius = Math.min(p.radius, 1.8) * (1 - 0.58 * u)
            x += radius * Math.cos(angle)
            d += radius * Math.sin(angle)
            h = 0.08 + u * (n === 2 ? 2.39 : 0.89)
          }
          charge.pos.setXYZ(i * 2 + j, x, ground(s.c, p.x, p.d) + h, -d)
        }
      }
      charge.pos.needsUpdate = true
    }
    pulse = Math.max(0, pulse - dt * 1.82)
    light.intensity = 0
    sparks.line.visible = pulse > 0
    if (pulse) {
      light.position.copy(origin)
      light.color.setHex(tint)
      light.intensity = 19 * pulse ** 3
      sparks.line.material.color.setHex(tint)
      sparks.line.material.opacity = pulse
      for (let i = 0; i < 84; i++) {
        const a = i * 2.4,
          speed = 0.28 + (1.66 * ((i * 17) % 83)) / 83
        for (let j = 0; j < 2; j++) {
          const u = Math.max(0, 1 - pulse - j * 0.086),
            r = speed * (1 - Math.exp(-u * 3.2))
          sparks.pos.setXYZ(
            i * 2 + j,
            origin.x + Math.cos(a) * r,
            origin.y + u * (1.5 + 1.95 * Math.sin(i)) - 2.6 * u * u,
            origin.z + Math.sin(a) * r,
          )
        }
      }
      sparks.pos.needsUpdate = true
    }
    rain.line.visible = rainfall > 0.04
    if (rain.line.visible) {
      rain.line.material.opacity = 0.49 * rainfall
      for (let i = 0; i < 66; i++) {
        const u = (t * 3.1 + i * 0.39) % 1,
          x = s.x + Math.sin(i * 71.4) * 6,
          d = s.d + Math.cos(i * 5.38) * 6,
          y = ground(s.c, x, d) + 0.02
        for (let j = 0; j < 2; j++) {
          rain.pos.setXYZ(i * 4 + j * 2, x, y, -d)
          rain.pos.setXYZ(
            i * 4 + j * 2 + 1,
            x + (j ? 1 : -1) * u * 0.072,
            y + 0.11 * Math.sin(u * 3.14),
            -d - u * 0.035,
          )
        }
      }
      rain.pos.needsUpdate = true
    }
    const beat = s.weatherTime % 9.7,
      index = Math.floor(s.weatherTime / 9.7)
    bolt.line.visible = storm && beat < 0.39
    if (bolt.line.visible) {
      bolt.line.material.opacity = beat < 0.086 || (beat > 0.143 && beat < 0.215) ? 1 : 0.24
      if (flash !== index) {
        flash = index
        const x = s.x + Math.sin(index * 5.3 + 1) * 26,
          z = -s.d - 41
        let last = [x, 0, z]
        for (let i = 0; i < 60; i++) {
          const next = [last[0] + Math.sin(i * 85 + index) * 1.8, i * 1.6 + 1, z + Math.cos(i * 7) * 2]
          bolt.pos.setXYZ(i * 2, ...last)
          bolt.pos.setXYZ(i * 2 + 1, ...next)
          last = next
        }
        bolt.pos.needsUpdate = true
      }
    }
  }
  return { draw, strike }
}
