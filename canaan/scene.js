import * as T from 'three'
import { tiles, nodes, edges } from './board.js'
import { land, building, road, ship, birds, pest, brick, colors, trader } from './model.js'
const waterMaterial = () =>
  new T.ShaderMaterial({
    uniforms: { t: { value: 0 } },
    vertexShader: `varying vec3 pos;void main(){
 pos=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
    fragmentShader: `varying vec3 pos;uniform float t;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.00583))));}
 float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 p=pos.xz;
 float n=noise(p*1.75+vec2(t*.19,t*.04));
 float d=length(p*vec2(.84,1.))+.75*n;
 vec3 sea=mix(vec3(.16,.74,.70),vec3(.032,.34,.52),smoothstep(3.4,8.7,d));
 sea=mix(sea,vec3(.03,.15,.25),smoothstep(7.,16.,d));
 float r=noise(p*vec2(4.,19.)+n*2.+vec2(t*.6,t));
 float a=noise(p*vec2(1.,6.)-t*.34);
 sea+=vec3(.65,.85,.86)*smoothstep(.69,.89,r)*smoothstep(.49,.84,a);
 sea+=vec3(.18,.75,.62)*(.11*a+.12*n+.08*r);
 gl_FragColor=vec4(sea,1.);}`,
  })
export function scene(place) {
  const canvas = document.querySelector('canvas'),
    scene = new T.Scene(),
    cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false })
  const info = gl?.getExtension('WEBGL_debug_renderer_info')
  const software = info && /SwiftShader|llvmpipe/.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
  const renderer = gl && new T.WebGLRenderer({ canvas, context: gl, antialias: true })
  let menu = true,
    zoom = 1,
    px = 0,
    pz = 0,
    tilt = false,
    angle = 0,
    previous = '',
    width,
    height,
    focus,
    range,
    lastTime = 0
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const objects = new T.Group(),
    boats = [],
    flock = [],
    walkers = []
  let water
  if (renderer) {
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = T.PCFSoftShadowMap
    const key = new T.DirectionalLight(0xffe2ae, 2.7)
    key.position.set(-6, 10, 4)
    key.castShadow = true
    Object.assign(key.shadow.camera, { left: -8, right: 8, bottom: -8, top: 8, near: 0.1, far: 32 })
    key.shadow.mapSize.set(1536, 1536)
    key.shadow.normalBias = 0.013
    key.shadow.bias = -0.00028
    const sun = new T.HemisphereLight(0xfff3de, 0xd2a28c, 1.21)
    const rim = new T.DirectionalLight(0x9feaff, 0.74)
    rim.position.set(2, 5, -7)
    water = new T.Mesh(new T.PlaneGeometry(100, 100), waterMaterial())
    water.rotation.x = -Math.PI / 2
    water.position.y = -0.237
    scene.add(water, key, sun, rim, land(), objects)
    for (let i = 0; i < 7; i++) {
      const b = ship(colors[i % 4])
      b.castShadow = false
      scene.add(b)
      boats.push(b)
    }
    for (let i = 0; i < 8; i++) {
      const m = birds()
      m.castShadow = false
      flock.push(m)
      scene.add(m)
    }
  } else document.body.classList.add('flat')
  function frameCamera() {
    width = innerWidth
    height = innerHeight
    if (renderer) {
      renderer.setPixelRatio(Math.min(1.8, devicePixelRatio, (software && !reduced ? 960 : 1700) / width))
      renderer.setSize(width, height, false)
    }
    const mobile = width < 830 && height > width
    const pitch = menu ? (mobile ? 0.78 : 0.65) : tilt ? 0.9 : 1.13
    const yaw = menu ? (mobile ? -0.42 : -0.56) : angle
    focus = new T.Vector3(px, 0, pz - 0.12)
    let span
    if (menu) {
      span = mobile ? 10.5 : Math.min(14, Math.max(9.7, (8.1 * width) / height))
      focus.set(mobile ? 0 : -2.14, 0, mobile ? 2.73 : 0.46)
    } else {
      const side = width >= 1080 ? 408 : width >= 830 ? 312 : 0
      const top = mobile ? 124 : height < 510 ? 44 : 72,
        bottom = mobile ? 181 : height < 510 ? 91 : 148
      span =
        Math.max(
          (12.65 * width) / (width - side),
          ((tilt ? 7.5 : 9.5) * width) / Math.max(240, height - top - bottom),
        ) / zoom
      cam.setViewOffset(width, height, 0, (bottom - top) * 0.5, width, height)
    }
    if (menu) cam.clearViewOffset()
    range = span / width
    const h = (span * height) / width
    Object.assign(cam, { left: -span / 2, right: span / 2, top: h / 2, bottom: -h / 2 })
    cam.position
      .set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
      .multiplyScalar(24)
      .add(focus)
    cam.lookAt(focus)
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld()
    document.documentElement.style.setProperty('--unit', 1 / range + 'px')
    place()
    lastTime = 0
  }
  const project = (o, h = 0) => {
    const v = new T.Vector3(o.x, h, o.z).project(cam)
    return { left: ((v.x + 1) * width) / 2, top: ((1 - v.y) * height) / 2 }
  }
  function clear() {
    for (const m of objects.children) m.geometry.dispose()
    objects.clear()
    walkers.length = 0
  }
  function sync(g) {
    const key = g ? JSON.stringify([g.houses, g.roads, g.wall, g.plague]) : 'menu'
    const changed = menu !== !g
    menu = !g
    if (changed) {
      zoom = 1
      px = pz = angle = 0
      tilt = false
      frameCamera()
    }
    if (!renderer || previous === key) return
    previous = key
    lastTime = 0
    clear()
    const add = (m, o, lift = false) => {
      if (o) m.position.set(o.x, 0, o.z)
      if (lift && !reduced && !software) {
        m.userData.rise = performance.now()
        m.userData.y = m.position.y
      }
      objects.add(m)
    }
    function travel(id, i) {
      const { a, b } = edges[i],
        m = trader(id)
      m.rotation.y = Math.atan2(nodes[b].x - nodes[a].x, nodes[b].z - nodes[a].z)
      m.castShadow = false
      walkers.push({ m, a: nodes[a], b: nodes[b] })
      objects.add(m)
    }
    if (!g) {
      for (const [i, t] of [1, 6, 9, 13, 16, 21].entries()) {
        const n = nodes[tiles[t].vs[i % 6]]
        add(building(i % 4, 1 + (i % 2)), n)
        travel(i % 4, n.es[0])
        for (const e of n.es.slice(0, 2)) add(road(edges[e], i % 4), edges[e])
      }
      for (let i = 0; i < 9; i++) add(brick(i, i % 4))
    } else {
      const [what, where] = g.event || []
      for (const [i, id] of Object.entries(g.roads))
        add(road(edges[i], id), edges[i], what === 'road' && +i === where)
      for (const [i, h] of Object.entries(g.houses))
        add(
          building(h.id, h.level),
          nodes[i],
          ['city', 'improve', 'village'].includes(what) && +i === where,
        )
      for (const p of g.ps) {
        const path = edges.filter((e) => g.roads[e.id] === p.id)
        if (path.length) travel(p.id, path.at(-1).id)
      }
      if (g.plague >= 0) add(pest(), tiles[g.plague], what === 'plague')
      g.wall.forEach((id, i) =>
        add(brick(i, id), null, i === g.wall.length - 1 && ['wall', 'roll', 'prophet'].includes(what)),
      )
    }
    renderer.shadowMap.autoUpdate = false
    renderer.shadowMap.needsUpdate = true
  }
  function tick(ms) {
    if (!renderer) return
    requestAnimationFrame(tick)
    if (!ms || (lastTime && (reduced || ms - lastTime < (software ? 1500 : 32)))) return
    lastTime = ms
    const t = reduced ? 0 : ms / 1000
    water.material.uniforms.t.value = t
    boats.forEach((b, i) => {
      let a = 0.16 + i * 0.94 + t * 0.044
      b.position.set(7.19 * Math.cos(a), -0.067 + 0.032 * Math.sin(i * 20 + t * 1.7), 6.61 * Math.sin(a))
      b.rotation.set(0.047 * Math.sin(t + i), -a, 0.07 * Math.sin(2 * t + i))
      b.scale.setScalar(i % 2 ? 0.62 : 0.91)
    })
    walkers.forEach(({ m, a, b }, i) => {
      const u = 0.5 + 0.147 * Math.sin(t * 1.55 + i)
      m.position.set(
        a.x * (1 - u) + b.x * u,
        0.126 + Math.abs(0.018 * Math.sin(t * 8)),
        a.z * (1 - u) + b.z * u,
      )
      m.rotation.z = 0.095 * Math.sin(8 * t + i)
    })
    flock.forEach((m, i) => {
      const a = t * 0.133 + i * 0.055
      m.position.set(
        Math.cos(a) * 6.6,
        1.69 + 0.23 * Math.sin(3 * a + i),
        Math.sin(a * 1.6) * 5.2 + (i % 3) * 0.32,
      )
      m.rotation.y = -a
      m.rotation.z = 0.16 * Math.sin(t * 4 + i)
      m.scale.y = 0.8 + 0.55 * Math.sin(6 * t + i)
    })
    for (const m of objects.children)
      if (m.userData.rise) {
        const u = Math.min(1, (ms - m.userData.rise) / 585)
        m.position.y =
          m.userData.y + 1.85 * (1 - u) ** 3 + 0.142 * Math.abs(Math.sin(2 * Math.PI * u)) * (1 - u)
        if (u === 1) {
          delete m.userData.rise
          renderer.shadowMap.needsUpdate = true
        }
      }
    renderer.render(scene, cam)
  }
  function adjust(delta) {
    zoom = T.MathUtils.clamp(zoom * delta, 1, 2.8)
    if (zoom === 1) px = pz = 0
    frameCamera()
  }
  const pointers = new Map()
  const gap = () => {
    const [a, b] = pointers.values()
    return Math.hypot(a.x - b.x, a.y - b.y)
  }
  canvas.onpointerdown = (e) => {
    pointers.set(e.pointerId, e)
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onlostpointercapture = (e) => pointers.delete(e.pointerId)
  canvas.onpointermove = (e) => {
    const prev = pointers.get(e.pointerId)
    if (!prev || menu) return
    const before = pointers.size === 2 ? gap() : 0
    pointers.set(e.pointerId, e)
    if (before) adjust(gap() / before)
    else if (zoom > 1) {
      px = T.MathUtils.clamp(px - (e.x - prev.x) * range, -5, 5)
      pz = T.MathUtils.clamp(pz - (e.y - prev.y) * range, -4, 4)
      frameCamera()
    }
  }
  canvas.onwheel = (e) => {
    if (!menu) adjust(e.deltaY > 0 ? 0.88 : 1.14)
  }
  window.addEventListener('resize', frameCamera)
  frameCamera()
  sync(null)
  tick(0)
  return {
    project,
    sync,
    adjust,
    tilt() {
      tilt = !tilt
      frameCamera()
    },
    reset() {
      tilt = false
      adjust(0.1)
    },
    flat: !renderer,
  }
}
