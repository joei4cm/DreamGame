import * as T from 'three'
import { batch, randomSequence, flame } from './geometry.js'
import { height, river, wet, width, clamp } from './terrain.js'
import { crossing } from './crossing.js'
import { weatherAt } from './weather.js'
import { weatherScene } from './weatherScene.js'
import { atmosphere } from './atmosphere.js'
import { settlements } from './sites.js'
import { chapters } from './chapters.js'
import { battalions } from './models.js'

const palettes = {
  hills: ['#bda75c', '#a08446', '#778047', '#74543b', '#79743b', '#605346', '#ebd198'],
  night: ['#535655', '#51474c', '#474b52', '#5c4850', '#36414c', '#343a48', '#776963'],
  desert: ['#d4a463', '#a97442', '#b0854f', '#8b5839', '#957143', '#89624d', '#efd19b'],
  plain: ['#cda753', '#aa904d', '#748342', '#856748', '#938335', '#81644c', '#eace95'],
  city: ['#cfb18d', '#b08867', '#b58349', '#916950', '#7d773b', '#735341', '#f3d29c'],
  forest: ['#a1ab62', '#6a8045', '#526443', '#735739', '#607238', '#6f695c', '#dcc085'],
  coast: ['#ccd08c', '#cba162', '#a8a349', '#a57646', '#7b9249', '#736359', '#efd5a6'],
}
const climate = (i) => chapters[i]?.biome ?? ['hills', 'night', 'desert'][i] ?? 'plain'
function landscape(scene, i, software) {
  const H = (x, z) => height(i, x, z),
    seed = randomSequence(727 + i * 441),
    staticLayer = batch(scene, 12000),
    put = staticLayer.put
  const land = new T.PlaneGeometry(192, 144, 192, 144).rotateX(-Math.PI / 2),
    vertex = land.attributes.position,
    colors = []
  const biome = climate(i),
    arid = biome === 'desert',
    forest = biome === 'forest'
  const palette = (palettes[biome] ?? palettes.plain).map((c) => new T.Color(c))
  for (let k = 0; k < vertex.count; k++) {
    const x = vertex.getX(k),
      z = vertex.getZ(k),
      h = H(x, z),
      d = wet(i, x, z)
    vertex.setY(k, h)
    const patch =
      Math.sin(x * 0.23 + z * 0.31 + Math.sin(z * 0.28)) + Math.sin(z * 0.6) + Math.cos(x * 0.42)
    const slope = Math.hypot(H(x + 1, z) - h, H(x, z + 1) - h)
    const color =
      palette[
        d < 1.95 ? 3 : d < 4 ? 4 : slope > 0.72 ? 5 : h > 5 ? 3 : patch > 1 ? 0 : patch < -0.7 ? 2 : 1
      ].clone()
    const trail = Math.abs(z - 1.5 * Math.sin(x * 0.24))
    if (trail < 1.45) color.lerp(palette[6], 0.58)
    if (biome === 'night') {
      const camp = Math.hypot(x - 10, z * 0.65)
      color.lerp(new T.Color('#bb6430'), Math.max(0, 1 - camp / 16) * 0.45)
    }
    color.multiplyScalar(
      (0.86 + 0.24 * seed()) * (0.81 + 0.19 * clamp(h - H(x - 0.8, z + 1) + 0.78, 0, 1)),
    )
    // Baked occlusion in valleys and a sunlit lip on the up-slope.
    const ridge = h - (H(x - 2, z - 1) + H(x + 2, z + 1)) * 0.5
    color.multiplyScalar(clamp(0.96 + ridge * 0.36, 0.62, 1.19))
    colors.push(color.r, color.g, color.b)
  }
  land.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  land.computeVertexNormals()
  // Seeded loam, pebbles and brush clumps. Mipmaps avoid shimmer when zoomed out.
  const grain = document.createElement('canvas'),
    size = 512
  grain.width = grain.height = size
  const ctx = grain.getContext('2d'),
    rand = randomSequence(619 + i)
  ctx.fillStyle = '#d4d4d4'
  ctx.fillRect(0, 0, size, size)
  for (let j = 0; j < 4900; j++) {
    const x = rand() * 512,
      y = rand() * 512,
      b = rand() * rand() * 5
    ctx.fillStyle = j % 4 ? '#52391f4c' : '#fffcce80'
    ctx.fillRect(x, y, b + 1, b * 0.38 + 1)
    if (j % 7 === 0) {
      ctx.fillStyle = '#fffbedac'
      ctx.fillRect(x, y, b * 0.77 + 1, 1.4)
    }
    if (!arid && j % 29 === 0) {
      ctx.strokeStyle = '#6d713480'
      ctx.beginPath()
      for (let k = 0; k < 4; k++) {
        ctx.moveTo(x + k * 1.5, y)
        ctx.lineTo(x + (k - 1) * 4, y - rand() * 10)
      }
      ctx.stroke()
    }
  }
  const map = new T.CanvasTexture(grain)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.set(12, 9)
  const lm = new T.MeshLambertMaterial({ vertexColors: true, map })
  const cloud = { value: new T.Vector2() }
  lm.onBeforeCompile = (s) => {
    s.uniforms.cloudFront = cloud
    s.vertexShader =
      'varying vec2 soil;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nsoil=position.xz;')
    s.fragmentShader =
      'uniform vec2 cloudFront; varying vec2 soil;\n' +
      s.fragmentShader.replace(
        '#include <color_fragment>',
        `
    #include <color_fragment>
    vec2 cell=floor(soil*21.+sin(soil.yx*17.)*1.3);
    float noise=fract(sin(dot(cell,vec2(41.17,153.27)))*2739.22);
    float stripe=sin(soil.x*4.1+soil.y*2.+sin(soil.y*.7));
    float track=abs(abs(soil.y-1.5*sin(soil.x*.24))-.6);
    float front = sin(dot(soil,vec2(.14,.083))-cloudFront.x*.46+sin(soil.y*.22));
    float shadow = smoothstep(-.42,.72,front+sin(soil.y*.15+cloudFront.x*.18)*.39);
    diffuseColor.rgb*=1.-shadow*cloudFront.y;
    diffuseColor.rgb*=1.09+.18*noise+.07*stripe-.17*(1.-smoothstep(.06,.19,track));
  `,
      )
  }
  const ground = new T.Mesh(land, lm)
  ground.receiveShadow = true
  scene.add(ground)
  const tree = (x, z, y, b) => {
    if (arid || biome === 'city' || biome === 'coast') {
      put('pole', x, y + 1.12 * b, z, 0.2 * b, 2.47 * b, 0.2 * b, 0x764b2a, 0, -0.082)
      for (let j = 0; j < 7; j++) {
        const a = j * 0.897
        put(
          'rock',
          x + (0.19 + Math.cos(a) * 0.49) * b,
          y + b * (2.27 + 0.15 * Math.sin(j * 17)),
          z - Math.sin(a) * b * 0.49,
          b * 1.52,
          b * 0.21,
          b * 0.51,
          j % 2 ? 0x677334 : 0x778542,
          a,
          0.3 * Math.cos(j * 4),
        )
      }
      return
    }
    const pine = seed() < 0.25
    put('pole', x, y + b * 0.42, z, 0.14 * b, b, 0.14 * b, 0x42291c)
    if (pine) {
      put('tip', x, y + b * 1.25, z, b * 0.82, b * 2.68, b * 0.82, 0x2d4937)
      put('tip', x, y + b * 1.77, z, b * 0.6, b * 1.93, b * 0.6, 0x445535)
    } else {
      for (const dir of [-1, 1])
        put(
          'pole',
          x + dir * b * 0.18,
          y + b * 0.68,
          z,
          b * 0.087,
          0.72 * b,
          0.087 * b,
          0x553220,
          0,
          -dir * 0.72,
        )
      for (let n = 0; n < 5; n++)
        put(
          'rock',
          x + Math.cos(n * 1.84) * b * 0.38,
          y + b * (0.88 + 0.32 * seed()),
          z + Math.sin(n * 2) * b * 0.39,
          b * 1.36,
          b * 0.92,
          b * 1.16,
          [0x43502a, 0x67703a, 0x374925, 0x7c7d44, 0x586631][n],
        )
    }
  }
  const n = software ? 1320 : 5500
  for (let k = 0; k < n; k++) {
    const x = (seed() - 0.5) * 135,
      z = (seed() - 0.5) * 104,
      h = H(x, z),
      d = wet(i, x, z)
    const edge = Math.abs(x) > 34 || Math.abs(z) > 20,
      away = Math.abs(z - 1.5 * Math.sin(x * 0.24)) > 1.5
    // The Red Sea fills the entire channel again once the escort has passed.
    if (i === 26 && x >= -28 && x <= -11) continue
    if (!away || d < width(i) + 0.18) continue
    const chance = seed()
    if (
      chance < (edge ? (arid ? 0.025 : forest ? 0.32 : 0.138) : arid ? 0.001 : forest ? 0.057 : 0.011) &&
      Math.abs(x) > 4
    ) {
      tree(x, z, h, (0.84 + seed() * 1.46) * (edge ? 1 : 0.68))
    } else if (chance < 0.44) {
      const b = (edge ? 2.3 : 0.46) * (0.26 + seed())
      put('rock', x, h, z, b * 1.4, b * 0.77, b, seed() < 0.48 ? 0x9a7858 : 0x7c624e, seed() * 3)
    } else {
      const a = seed() * 0.45 + 0.16
      for (let j = 0; j < 2; j++)
        put(
          'tip',
          x + 0.1 * j,
          h + a * 0.32,
          z,
          0.12,
          a,
          0.14,
          i === 2 ? 0xe3b569 : d < 5 ? 0x71702f : 0xe2bf6e,
          0,
          0.34 - j * 0.59,
        )
    }
  }
  const fires = []
  function tent(x, z, b, s) {
    const h = H(x, z)
    put('pole', x, h + 0.39 * b, z, b * 2.8, b, b * 2.8, s ? 0x87533c : 0x947255)
    put('tip', x, h + 1.58 * b, z, b * 3.54, b * 1.64, b * 3.54, s ? 0x983e2b : 0xc9a773)
    put('tip', x, h + 1.83 * b, z, b * 2.51, b * 1.26, b * 2.51, 0xf0ce8d)
    put('box', x, h + 0.5 * b, z + 1.35 * b, 0.86 * b, 1.24 * b, 0.14 * b, 0x352218)
    put('pole', x, h + 2.66 * b, z, 0.07, b, 0.07, 0x412d24)
    put('box', x + 0.47 * b, h + 2.93 * b, z, b, 0.45 * b, 0.08, s ? 0xa62517 : 0x184674)
  }
  for (const side of [0, 1]) {
    const dir = side ? 1 : -1
    for (let j = -3; j <= 3; j++) {
      const x = dir * (36 + seed() * 4),
        z = j * 5.5
      if ((i === 0 && !side) || biome === 'city') {
        const h = H(x, z)
        put('box', x, h + 0.69, z, 3.4, 2.45, 3, 0xb69368)
        put('box', x, h + 2, z, 3.74, 0.36, 3.4, 0xe9c184)
        for (const a of [-1, 1]) {
          put('box', x + a * 1.62, h + 2.32, z, 0.21, 0.41, 3.22, 0xdcb784)
          put('box', x + a * 0.97, h + 1.43, z + 1.52, 0.37, 0.47, 0.15, 0x543725)
          put('box', x + a * 1.7, h + 1.37, z, 0.17, 0.47, 0.35, 0x543725)
        }
        put('box', x + 0.81, h + 2.79, z - 0.54, 1.62, 1.42, 1.84, 0xbb9a71)
        put('box', x + 0.81, h + 3.49, z - 0.54, 1.84, 0.18, 2.03, 0xe8c594)
        put('box', x, h + 0.61, z + 1.51, 0.82, 1.37, 0.11, 0x39261d)
      } else tent(x, z, 0.68 + seed() * 0.52, side)
      if (j % 2 === 0) fires.push([x - dir * 2.35, z])
    }
    const x = 31 * dir,
      y = H(x, 0)
    put('pole', x, y + 3, 0, 0.14, 6.1, 0.14, 0x55371d)
    put('tip', x, y + 6.34, 0, 0.41, 0.81, 0.41, 0xffd975)
    put('box', x + dir * 1.31, y + 4.91, 0, 2.6, 1.7, 0.07, side ? 0xa22d21 : 0x185889)
    put('box', x + dir * 1.31, y + 4.92, 0, 0.7, 0.72, 0.11, 0xf6cb61, 0, 0.78)
  }
  if (i === 1)
    for (let j = 0; j < 22; j++) {
      const x = 4 + seed() * 18,
        z = (j % 2 ? 1 : -1) * (9 + seed() * 12)
      tent(x, z, 0.67 + seed() * 0.4, 1)
      if (j % 3 === 0) fires.push([x - 1.7, z + 0.7])
    }
  if (i === 2)
    for (let k = 0; k < 8; k++)
      for (let j = 0; j < 26; j++) {
        const x = (k % 2 ? -1 : 1) * (16 + k * 2 + 0.6 * Math.cos(j * 0.48)),
          z = (k < 4 ? 18 : -20) + j * 0.53
        put('rock', x, H(x, z) + 0.14, z, 1.25, 0.83, 0.94, 0xb68d69)
      }
  if (biome === 'city' || i === 6) {
    for (let j = 0; j < 26; j++) {
      const x = (j - 13) * 3.06,
        z = -25 - 0.4 * Math.sin(j * 0.7)
      const h = H(x, z),
        tower = j % 5 === 0
      const b = tower ? 6 : 3.5
      put('box', x, h + b * 0.5 - 1, z, 3.11, b + 2, tower ? 3.35 : 2.1, 0xbf9264)
      put('box', x, h + b, z, 3.23, 0.42, tower ? 3.55 : 2.3, 0xffd3a3)
      for (const a of [-1, 0, 1]) put('box', x + a, h + b + 0.39, z + 0.71, 0.52, 0.73, 0.57, 0xe7b582)
      if (tower) put('box', x, h + b - 1, z + 1.706, 0.35, 1, 0.11, 0x452e1c)
    }
  }
  if (i === 9) {
    // Mark the two faster Jordan crossings with stepping stones and reeds.
    for (const s of [-1, 1])
      for (let j = 0; j < 56; j++) {
        const z = 11 * s + (seed() - 0.5) * 5.68,
          x = river(i, z) + seed() * 4 - 2
        put('rock', x, H(x, z) + 0.23, z, seed() * 0.67 + 0.26, 0.34, 0.56, 0xb6a180, seed() * 4)
      }
  }
  staticLayer.flush()
  const stream = new T.PlaneGeometry(1, 100, 6, 210).rotateX(-Math.PI / 2)
  const water = new T.Mesh(
    stream,
    new T.MeshPhongMaterial({
      color: i === 0 ? 0x348995 : 0x619899,
      shininess: 42,
      specular: 0xd3eeee,
      side: T.DoubleSide,
    }),
  )
  const pulse = { value: 0 }
  water.material.onBeforeCompile = (shader) => {
    shader.uniforms.pulse = pulse
    shader.vertexShader =
      'varying vec2 flowPos;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nflowPos=position.xz;',
      )
    shader.fragmentShader =
      'uniform float pulse;varying vec2 flowPos;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
    #include <color_fragment>
    float stream=sin(flowPos.x*11.+sin(flowPos.y*2.-pulse*3.))+cos(flowPos.y*5.-pulse*8.+flowPos.x*2.);
    diffuseColor.rgb+=vec3(.46,.53,.47)*smoothstep(1.66,1.98,stream);
  `,
      )
  }
  water.visible = width(i) > 0
  water.frustumCulled = false
  scene.add(water)
  const w = stream.attributes.position,
    base = w.array.slice()
  function flow(f, t) {
    if (!water.visible) return
    pulse.value = t
    for (let k = 0; k < w.count; k++) {
      const z = base[3 * k + 2],
        mid = river(i, z),
        x = mid + base[3 * k] * 2 * width(i, f)
      w.setXYZ(k, x, H(x, z) + 0.15 + 0.08 * f + 0.045 * Math.sin(z * 5 + t * 2.3 + x * 3), z)
    }
    w.needsUpdate = true
    stream.computeVertexNormals()
  }
  return { ground, fires, flow, cloud }
}

export function field(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
  })
  const gl = renderer.getContext(),
    ext = gl.getExtension('WEBGL_debug_renderer_info')
  const software = !!(ext && /swiftshader|llvmpipe/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)))
  const scene = new T.Scene(),
    ortho = new T.OrthographicCamera(-42, 42, 27, -27, 0.1, 300),
    lens = new T.PerspectiveCamera(43, 1, 0.14, 190)
  let camera = ortho,
    level,
    env,
    index = -1
  const sun = new T.DirectionalLight(0xffd29c, 2.2),
    sky = new T.HemisphereLight(0xfff3e0, 0xf6c287, 1.5)
  sun.position.set(-58, 61, -28)
  Object.assign(sun.shadow.camera, { left: -55, right: 55, top: 55, bottom: -55, near: 1, far: 170 })
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 0.035
  sun.castShadow = true
  renderer.shadowMap.enabled = !software
  renderer.shadowMap.type = T.PCFSoftShadowMap
  scene.add(sun, sky)
  scene.fog = new T.Fog(0xf3cf95, 38, 127)
  const skyDome = new T.Mesh(
    new T.SphereGeometry(164, 38, 22),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: {
        phase: { value: 0 },
        dark: { value: 0 },
        storm: { value: 0 },
        horizon: { value: scene.fog.color },
      },
      vertexShader:
        'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 dir;uniform float dark;uniform float storm;uniform float phase; uniform vec3 horizon;
  float rand(vec2 p){return fract(sin(dot(p,vec2(71.37,91.13)))*16422.134);}
  float mist(vec2 p){
    vec2 u=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(rand(u),rand(u+vec2(1,0)),f.x),mix(rand(u+vec2(0,1)),rand(u+vec2(1,1)),f.x),f.y);
  }
  void main(){
    vec3 n=normalize(dir);float h=max(0.,n.y);
    float a=length(n-normalize(vec3(.96,.19,-.34)));
    vec3 light=mix(vec3(1.,.61,.29),vec3(.13,.38,.61),smoothstep(.0,.64,h));
    vec3 dusk=mix(vec3(.14,.13,.24),vec3(.013,.025,.107),smoothstep(.0,.45,h));
    vec3 col=mix(light,dusk,dark);
    col+=vec3(1.,.62,.29)*exp(-a*6.)*(1.-dark)+vec3(1.5)*(1.-smoothstep(.047,.052,a));
    vec2 p=vec2(n.z*3.+n.x*4.,n.y*17.)+phase*.018;
    float haze=mist(p)*.60+mist(p*2.3)*.25+mist(p*5.2)*.15;
    col=mix(col,vec3(.91,.59,.41)*(1.-.87*dark),smoothstep(.37,.77,haze)*.55*smoothstep(.05,.15,h)*(1.-exp(-a*7.)));
    float star=fract(sin(dot(floor(n.xy*390.),vec2(51.54,47.33)))*17399.);
    col+=dark*step(.998,star)*.8;
    col=mix(col,vec3(.17,.21,.27),storm*.84);
    gl_FragColor=vec4(mix(horizon,col,smoothstep(.02,.21,h)),1.);
    #include <colorspace_fragment>
  }`,
    }),
  )
  scene.add(skyDome)
  const drawSites = settlements(scene),
    drawAtmosphere = atmosphere(scene, software)
  const drawWeather = weatherScene(scene, software, sun, sky)
  const drawArmy = battalions(scene, software)
  const flames = batch(scene, 400, true)
  const lights = Array.from({ length: 4 }, () => new T.PointLight(0xff8931, 0, 12, 1.35))
  scene.add(...lights)
  const span = () =>
    innerWidth < innerHeight
      ? Math.max(43, (22 * innerHeight) / innerWidth)
      : Math.max(innerHeight < 540 ? 31 : 28, (43 * innerHeight) / innerWidth)
  function prepare(i) {
    if (i === index) return
    if (level) {
      scene.remove(level)
      level.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose()
          o.material.map?.dispose()
          o.material.dispose()
          if (o.isInstancedMesh) o.dispose()
        }
      })
    }
    level = new T.Group()
    scene.add(level)
    env = landscape(level, i, software)
    env.sea = i === 26 ? crossing(level) : null
    index = i
  }
  function draw(g, { cx, cz, zoom, time, shot, progress, focus }) {
    const i = g.chapter,
      night = climate(i) === 'night',
      f = g.flood,
      aspect = innerWidth / innerHeight
    prepare(i)
    const H = (x, z) => height(i, x, z)
    env.flow(f, time)
    env.sea?.(g, time)
    const weather = weatherAt(g)
    const cloudCover = weather.kind === 'clouds' || weather.kind === 'rain' ? 0.25 : 0.12
    env.cloud.value.set(g.time, weather.intensity * cloudCover)
    const haze = /(雾|岚)/.test(chapters[i]?.weather ?? ''),
      dusk = /(暮|日落|斜)/.test(chapters[i]?.weather ?? '')
    sky.color.set(night ? 0x91b5ff : haze ? 0xa0cded : 0xc6e3ff)
    sky.groundColor.set(night ? 0x645690 : 0xd09265)
    sky.intensity = night ? 1.25 : 1.42 - 0.32 * f
    sun.color.set(night ? 0xabbaff : dusk ? 0xffb063 : 0xffe0ac)
    sun.intensity = night ? 1.37 : 2.56 - 1.5 * f + (f > 0.55 && time % 5.8 < 0.13 ? 2.4 : 0)
    scene.fog.color
      .set(night ? 0x3f5074 : haze ? 0xe0daca : dusk ? 0xedb88b : 0xf5d9b2)
      .lerp(new T.Color(0x7c8794), f)
    scene.background = scene.fog.color
    let target = { x: cx, z: cz }
    if (shot) {
      camera = lens
      lens.aspect = aspect
      const a = progress
      const u = focus || g.units[0]
      let x, z, tx, tz, eye, aim
      if (shot === 'menu') {
        x = (i === 1 ? -25 : -32) + a * 0.8
        z = (i === 1 ? 14 : i === 2 ? 11 : 14) + a * 1.3
        tx = i === 1 ? 10 : 5
        tz = i === 1 ? 0 : -4
        eye = H(x, z) + 6.2
        aim = H(tx, tz) + 1.6
      } else if (shot === 'fly') {
        x = -30 + a * 14
        z = 22 - a * 14
        tx = 9
        tz = -4
        eye = H(x, z) + 12.5 - 6 * a
        aim = H(tx, tz) + 1.4
      } else if (shot === 'duel') {
        const hero = g.units[0],
          giant = g.units[6]
        tx = (hero.x + giant.x) / 2
        tz = (hero.z + giant.z) / 2
        const reach = Math.hypot(giant.x - hero.x, giant.z - hero.z)
        const d = Math.max(9, (reach * 1.94) / Math.min(aspect, 1.85))
        x = tx + 0.1 * d
        z = tz + d
        aim = (H(hero.x, hero.z) + H(giant.x, giant.z)) / 2 + 1.38
        eye = Math.max(H(x, z) + 1.8, aim + 0.33 * d)
      } else if (shot === 'torrent') {
        z = -16 + a * 15
        x = river(0, z) - 6
        tx = river(0, z + 9)
        tz = z + 9
        aim = H(tx, tz) + 0.82
        eye = H(x, z) + 6.4
      } else if (shot === 'end') {
        const victor =
          g.units.filter((v) => v.s === g.winner && v.hp).sort((a, b) => b.hp - a.hp)[0] || u
        tx = victor.x
        tz = victor.z
        aim = H(tx, tz) + 1.25
        x = tx + (g.winner ? -1 : 1) * 12
        z = tz + 9
        eye = Math.max(H(x, z) + 6.1, aim + 5.3)
      } else {
        tx = u.x
        tz = u.z
        const d = u.hero ? 6.3 : 11.85
        const yaw = a * 0.27 + 0.82 + (u.s ? Math.PI : 0)
        x = tx + Math.cos(yaw) * d
        z = tz + Math.sin(yaw) * d
        eye = Math.max(H(x, z) + 2.6, H(tx, tz) + d * 0.34)
        aim = H(tx, tz) + 1.3
      }
      // Sample alternate bearings at the unit, so a ridge never forces a vertical shot.
      if (shot === 'track') {
        const d = Math.hypot(x - tx, z - tz),
          yaw = Math.atan2(z - tz, x - tx)
        const ray = (theta) => {
          const dx = Math.cos(theta) * d,
            dz = Math.sin(theta) * d
          let required = aim + 1.38
          for (let j = 1; j <= 15; j++) {
            const t = j / 15
            required = Math.max(required, aim + (H(tx + dx * t, tz + dz * t) - aim + 0.63) / t)
          }
          return required
        }
        // Bias toward a side view if the preferred bearing looks through a hill.
        const turn = clamp((ray(yaw) - aim - 3) / 6, 0, 1) * 1.03
        const m = yaw + turn
        x = tx + Math.cos(m) * d
        z = tz + Math.sin(m) * d
        eye = Math.max(ray(m), H(x, z) + 2.42, aim + d * 0.198)
      }
      // Keep intervening ridgelines clear of the view when tracking a moving regiment.
      if (shot === 'duel' || shot === 'end' || shot === 'menu' || shot === 'fly') {
        for (let k = 1; k <= 14; k++) {
          const p = k / 14
          const terrain = H(tx + (x - tx) * p, tz + (z - tz) * p)
          eye = Math.max(eye, aim + (terrain - aim + 0.32) / p)
        }
      }
      lens.position.set(x, eye, z)
      lens.lookAt(tx, aim, tz)
      target = { x, z }
      scene.fog.near = shot === 'menu' ? 13 : 16
      scene.fog.far = night ? 79 : haze ? 69 : 110
      lens.fov = aspect < 0.9 ? 58 : 45
    } else {
      camera = ortho
      const size = span() / zoom,
        h = size * aspect
      Object.assign(ortho, { left: -h, right: h, top: size, bottom: -size })
      if (aspect < 1) ortho.position.set(cx - 80, 81, cz)
      else ortho.position.set(cx, 81, cz + 80)
      ortho.lookAt(cx, 1, cz)
      scene.fog.near = 127
      scene.fog.far = 185
    }
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    skyDome.visible = !!shot
    skyDome.position.copy(camera.position)
    skyDome.material.uniforms.phase.value = time
    skyDome.material.uniforms.dark.value = +night
    const front = weather.kind === 'clouds' || weather.kind === 'rain'
    skyDome.material.uniforms.storm.value = front ? weather.intensity * 0.53 : f
    drawWeather(g, weather, camera, night)
    flames.reset()
    const fireSites = env.fires.slice()
    if (i === 1) fireSites.push([12, 0], [7, 5], [6, -6])
    for (const [x, z] of fireSites) {
      const h = H(x, z)
      flame(flames, x, h + 0.12, z, time, 1.49)
    }
    flames.flush()
    for (const [j, l] of lights.entries()) {
      if (!night) {
        l.intensity = 0
        continue
      }
      const u = g.units[j] || g.units[0]
      const x = g.signal && j < 3 ? u.x : [7, 11, 10, 15][j],
        z = g.signal && j < 3 ? u.z : [8, -7, 1, 13][j]
      l.position.set(x, H(x, z) + 2.82, z)
      l.intensity = (g.signal ? 37 : 22) * (1 + 0.12 * Math.sin(time * 14 + j))
    }
    drawSites(g, time)
    drawAtmosphere(g, time, camera)
    drawArmy(g, time, !!shot || zoom > 1.5, target, camera)
    renderer.render(scene, camera)
  }
  const vec = new T.Vector3()
  function visibleScale(x, z, h) {
    if (camera === ortho) return (camera.zoom * innerHeight) / (ortho.top - ortho.bottom)
    const a = camera.position,
      b = height(index, x, z) + h
    const d = Math.hypot(a.x - x, a.z - z, a.y - b)
    if (d > 55) return 0
    for (let k = 1; k < 16; k++) {
      const f = k / 16
      if (height(index, x + (a.x - x) * f, z + (a.z - z) * f) > b + (a.y - b) * f) return 0
    }
    return innerHeight / (2 * d * Math.tan((lens.fov * Math.PI) / 360))
  }

  function screen(x, z, h = 0) {
    vec.set(x, height(index, x, z) + h, z).project(camera)
    if (vec.z > 1 || vec.z < -1) return [-999, -999]
    return [((vec.x + 1) * innerWidth) / 2, ((1 - vec.y) * innerHeight) / 2]
  }
  function point(x, y) {
    const ray = new T.Raycaster()
    ray.setFromCamera({ x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 }, camera)
    const p = ray.intersectObject(env.ground)[0]?.point
    return p && { x: p.x, z: p.z }
  }
  function resize() {
    renderer.setPixelRatio(software ? Math.min(1, 720 / innerWidth) : Math.min(1.75, devicePixelRatio))
    renderer.setSize(innerWidth, innerHeight)
  }
  return {
    software,
    visibleScale,
    draw,
    screen,
    point,
    resize,
    span,
    get fires() {
      return env.fires
    },
  }
}
