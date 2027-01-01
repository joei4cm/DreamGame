import { roadLighting } from './roadLight.js'
import { transmittedLight } from './craft.js'
import { stonework, varnish, silkLantern, blackboard } from './craft.js'
import { shells } from './coachwork.js'
import { localized } from '../languages/display.js'
import * as T from 'three'
import { randomSequence } from './geometry.js'

function paint(w, h, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d'), w, h)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

function gradient(ctx, h, ...colors) {
  const g = ctx.createLinearGradient(0, 0, 0, h)
  colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c))
  return g
}
function rect(ctx, color, ...args) {
  ctx.fillStyle = color
  ctx.fillRect(...args)
}
function text(ctx, s, x, y, size, color, width) {
  ctx.fillStyle = color
  ctx.font = '900 ' + size + 'px "Noto Serif CJK SC",serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(localized(s), x, y, width)
}

// One repeat spans the intersection and four half-streets. Ruts continue through the crossing.
export function pavement(scene) {
  const rand = randomSequence(12)
  const map = paint(2048, 2048, (c, w, h) => {
    rect(c, '#404448', 0, 0, w, h)
    for (let i = 0; i < 11500; i++) {
      rect(c, rand() < 0.5 ? '#17172f26' : '#a1bfd315', rand() * w, rand() * h, rand() * 22, rand() * 5)
    }
    c.translate(w / 2, h / 2)
    c.scale(w / 40, h / 40)
    for (let j = 0; j < 4; j++) {
      c.rotate(Math.PI / 2)
      rect(c, '#ce9759', -0.065, 11, 0.13, 10)
      for (let i = 0; i < 9; i++) rect(c, '#c1bfb7', -6 + i * 1.4, 8, 0.69, 1.95)
      rect(c, '#a9b4c4', -6.8, 10.65, 13.6, 0.11)
      rect(c, '#93a7bc', 7.04, 7, 0.12, 14)
      for (const x of [2.55, 4.04, 5.46, 6.98]) {
        rect(c, '#0d18323b', x, 0, 0.34, 20)
        for (let i = 0; i < 1800; i++)
          rect(c, rand() < 0.7 ? '#20264126' : '#c6edf224', x + rand() * 0.61 - 0.14, rand() * 20, 0.04, 0.22)
      }
      for (let i = 0; i < 6000; i++)
        rect(c, '#bfdbed28', 7.6 - Math.pow(rand(), 3) * 1.42, 7.4 + rand() * 13, rand() * 0.28, 0.07)
      for (let i = 0; i < 4900; i++) rect(c, '#17162728', rand() * 20, rand() * 20, rand() * 0.3, 0.05)
      for (let i = 0; i < 14; i++) {
        let x = rand() * 7,
          y = rand() * 18
        c.beginPath()
        c.moveTo(x, y)
        for (let n = 0; n < 9; n++) c.lineTo((x += rand() * 0.45 - 0.15), (y += rand() * 0.32))
        c.lineWidth = 0.026
        c.strokeStyle = '#161f3577'
        c.stroke()
      }
      // Worn paint and sand laid down by the plough, then concrete slabs at the kerb.
      for (let k = 0; k < 1300; k++)
        rect(c, '#28282457', rand() * 14 - 7, 7.88 + rand() * 2.88, rand() * 0.132, rand() * 0.077)
      rect(c, gradient(c, 19, '#778792', '#c6d2d7'), 7.48, 7.48, 13, 13)
      for (let k = 0; k < 15; k++)
        for (let l = 0; l < 7; l++) {
          rect(c, rand() > 0.49 ? '#50473436' : '#73777852', 7.48 + k * 0.846, 7.48 + l * 0.621, 0.825, 0.608)
        }
      for (let k = 0; k < 9; k++) {
        rect(c, '#121924', 6.64 + 0.007 * k, 12 + 0.085 * k, 0.44, 0.051)
      }
      c.save()
      c.translate(1.417, 6.371)
      for (const r of [0.407, 0.361, 0.29, 0.246, 0.19, 0.133, 0.082]) {
        c.beginPath()
        c.arc(0, 0, r, 0, Math.PI * 2)
        c.strokeStyle = '#191d22'
        c.lineWidth = 0.038
        c.stroke()
      }
      c.restore()
      for (let i = 0; i < 2000; i++)
        rect(c, '#646a8730', 7.5 + rand() * 12.5, 7.5 + rand() * 12.5, rand() * 0.31, 0.055)
    }
    const pixels = c.getImageData(0, 0, w, h)
    for (let i = 0; i < pixels.data.length; i += 4) {
      const n = (rand() - 0.51) * 31
      pixels.data[i] += n
      pixels.data[i + 1] += n
      pixels.data[i + 2] += n
    }
    c.putImageData(pixels, 0, 0)
  })
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.set(4, 5.2)
  map.offset.set(0.5, 0.3)
  // A second periodic surface independent of the 40 m street grid.
  // Octaves run from a palm-sized patch of packed slush to aggregate.
  const width = 512,
    stones = new Uint8Array(width * width)
  const salt = randomSequence(812)
  const layers = [8, 16, 32, 64, 128, 256, 512].map((n) => {
    const a = Float32Array.from({ length: n * n }, () => salt() - 0.5)
    const val = (x, y) => a[(y % n) * n + (x % n)]
    return (x, y) => {
      const u = (x * n) / width,
        v = (y * n) / width,
        i = u | 0,
        j = v | 0,
        tx = u - i,
        ty = v - j
      return (
        ((1 - tx) * val(i, j) + tx * val(i + 1, j)) * (1 - ty) +
        ((1 - tx) * val(i, j + 1) + tx * val(i + 1, j + 1)) * ty
      )
    }
  })
  for (let y = 0; y < width; y++)
    for (let x = 0; x < width; x++) {
      let h = 0
      for (const layer of layers) h += layer(x, y)
      stones[y * width + x] = Math.min(255, Math.max(0, 128 + 54 * h))
    }
  const grit = new T.DataTexture(stones, width, width, T.RedFormat)
  grit.wrapS = grit.wrapT = T.RepeatWrapping
  grit.minFilter = T.LinearMipmapLinearFilter
  grit.magFilter = T.LinearFilter
  grit.generateMipmaps = true
  grit.repeat.set(32, 41.6)
  grit.needsUpdate = true
  const asphalt = new T.MeshPhongMaterial({
    map,
    bumpMap: grit,
    bumpScale: 0.012,
    specular: 0x3a4751,
    shininess: 22,
  })
  const winter = (asphalt.userData.frost = { value: 1 })
  const wet = (asphalt.userData.wet = { value: 0 })
  const rainPulse = (asphalt.userData.rainPulse = { value: new T.Vector2() })
  const light = roadLighting(asphalt)
  asphalt.onBeforeCompile = (shader) => {
    light(shader)
    shader.uniforms.rainPulse = rainPulse
    shader.uniforms.wet = wet
    shader.uniforms.frost = winter
    shader.fragmentShader =
      'uniform float frost,wet;uniform vec2 rainPulse;\n' +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
      #include <map_fragment>
      // Road-salt along kerbs, softer intermittent ridges between tyres.
      vec2 distMetres=abs(fract(vMapUv)-.5)*40.;
      float across=min(distMetres.x,distMetres.y),along=max(distMetres.x,distMetres.y);
      vec2 direction=distMetres.x<distMetres.y?vBumpMapUv.xy:vBumpMapUv.yx;
      float pebble=texture2D(bumpMap,vBumpMapUv).r;
      float ridge=texture2D(bumpMap,direction*vec2(.54,.058)).r;
      float variation=texture2D(bumpMap,vBumpMapUv*.137).r;
      float shoulder=smoothstep(5.76,7.72,across+.82*(ridge-.4));
      float lane=abs(across-3.53+.12*variation);
      float rut=1.-smoothstep(.06,.38,abs(lane-.796));
      float piled=shoulder+.39*(1.-smoothstep(.21,.95,across))+.24*(1.-rut);
      float roadMask=1.-smoothstep(7.36,7.53,across);
      float snowline=frost*roadMask*smoothstep(6.64,8.81,along)*
        smoothstep(.76,1.31,piled+.66*(pebble-.48)+.41*variation+.33*ridge);
      diffuseColor.rgb*=1.+.61*(pebble-.5)+roadMask*(.36*(variation-.5)-.13*rut);
      // Pavement slabs follow the street grid. Slight chips, dark joints
      // and salt on the kerb, kept off the road paint.
      vec2 slabUV=vMapUv*40./.78;
      vec2 seam=abs(fract(slabUV+.012*(pebble-.5))-.5);
      float joint=max(seam.x,seam.y);
      float flag=fract(sin(dot(mod(floor(slabUV),64.),vec2(123.1,87.13)))*392.1);
      float pavement=(1.-roadMask)*(1.-smoothstep(12.,14.,across));
      float groove=smoothstep(.477,.50,joint)*(1.-smoothstep(.04,.24,length(fwidth(slabUV))));
      diffuseColor.rgb*=1.+pavement*(.18*(flag-.5)-.51*groove-.12*wet);
      float film=wet*roadMask*(1.-smoothstep(.37,.65,.45*variation+.41*ridge+.14*pebble));
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.59+vec3(.014,.022,.036),film);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.35,.42)*(.62+.8*pebble),snowline);
      `,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `
      #include <normal_fragment_maps>
      // Rain stops before the road dries. Phase is world-locked; fade rings
      // once a pixel covers the crest to avoid shimmering down the street.
      float resolve=1.-smoothstep(.03,.17,length(fwidth(vMapUv*92.)));
      if(film*rainPulse.y*resolve>.01){
        vec2 cell=vMapUv*92.;
        vec2 seed=fract(sin(mat2(23.1,6.2,69.2,46.1)*mod(floor(cell),93.))*471.7);
        vec2 dv=fract(cell)-.5-(seed-.5)*.31;
        float age=fract(rainPulse.x*1.37+seed.y);
        float r=length(dv)-age*.3;
        float wave=sin(r*95.)*exp(-abs(r)*33.)*(1.-age)*film*rainPulse.y*resolve;
        normal=normalize(normal+mat3(viewMatrix)*vec3(dv.x,0.,-dv.y)*wave*2.6);
        diffuseColor.rgb+=vec3(.04,.062,.08)*abs(wave);
      }
      `,
        )
        .replace(
          '#include <specularmap_fragment>',
          `
      #include <specularmap_fragment>
      vec2 edge=abs(fract(vMapUv)-.5);
      float road=1.-smoothstep(.178,.194,min(edge.x,edge.y));
      float rough=texture2D(map,vMapUv*3.).r;
      specularStrength *= road*(.17+1.2*rough+1.3*variation*variation+.18*rut)*(1.-.89*snowline)*(.86+film*1.7);
    `,
        )
  }
  const street = new T.Mesh(new T.PlaneGeometry(160, 208), asphalt)
  street.position.z = 24
  street.receiveShadow = true
  street.rotation.x = -Math.PI / 2
  scene.add(street)
  return street.material
}

// Build only on first entry. Pigment is multiplied by each piece's tint.
export function roomFinishes(materials) {
  if (materials.ashwood) return
  const rnd = randomSequence(817)
  const slate = paint(1152, 456, (ctx) =>
    blackboard(
      ctx,
      ['今 日 供 应', '酸菜馅饺子　 3 元', '手擀面　　　2 元'].map((line) => localized(line)),
    ),
  )
  const noodle = paint(1152, 456, (ctx) =>
    blackboard(
      ctx,
      ['今 日 供 应', '手擀面　　　2 元', '酸菜馅饺子　 3 元'].map((line) => localized(line)),
    ),
  )
  materials.noodle = ['pane', new T.MeshBasicMaterial({ map: noodle })]
  materials.slate = ['pane', new T.MeshBasicMaterial({ map: slate })]
  for (const name of ['ashwood', 'terrazzo', 'plaster']) {
    const wood = name === 'ashwood'
    const map = paint(384, 256, (ctx, w, h) => {
      rect(ctx, '#eceae6', 0, 0, w, h)
      if (wood)
        for (let i = 0; i < 390; i++) {
          const y = rnd() * h,
            x = rnd() * w,
            k = rnd() * 2
          ctx.beginPath()
          ctx.moveTo(-1, y)
          ctx.bezierCurveTo(x, y + 14 * k, x + 36, y - 18 * k, w + 1, y + 3)
          ctx.lineWidth = 0.3 + rnd() * 1.85
          ctx.strokeStyle = i % 3 ? '#603b241e' : '#fffffc66'
          ctx.stroke()
        }
      for (let i = 0; i < 6300; i++) {
        const r = wood ? 0.73 : rnd() * 2
        rect(ctx, i % 3 ? '#49363023' : '#ffffffe0', rnd() * w, rnd() * h, wood ? 1 + rnd() * 14 : r, r)
      }
      const vignette = ctx.createRadialGradient(w * 0.5, h * 0.5, h * 0.22, w * 0.5, h * 0.5, w * 0.62)
      vignette.addColorStop(0, '#40201400')
      vignette.addColorStop(1, name === 'terrazzo' ? '#4524153f' : '#45241556')
      rect(ctx, vignette, 0, 0, w, h)
    })
    materials[name] = [
      'box',
      new T.MeshPhongMaterial({
        map,
        shininess: wood ? 27 : 11,
        specular: name === 'plaster' ? 0x030303 : 0x292521,
      }),
    ]
  }
  transmittedLight(materials.terrazzo[1])
  varnish(materials.ashwood[1])
}
export function surfaces() {
  const materials = {},
    rand = randomSequence(121)
  stonework(materials)
  materials.silk = silkLantern()
  materials.parasol = [
    'parasol',
    new T.MeshPhongMaterial({ vertexColors: true, side: T.DoubleSide, shininess: 39 }),
  ]
  const ceramicGlaze = new T.MeshPhongMaterial({ shininess: 68, specular: 0x615147 })
  for (const key of ['dish', 'flask', 'shadeLamp']) materials[key] = [key, ceramicGlaze]
  const pane = (map, extra = {}) => ['pane', new T.MeshBasicMaterial({ map, ...extra })]
  // Cylindrical reflection atlas. The body and glass see the same horizon as the camera orbits.
  const skyline = paint(1024, 256, (c, w, h) => {
    rect(c, gradient(c, h, '#607184', '#c3d8ed', '#f0f7ff', '#8ba5c7', '#343c43', '#101722'), 0, 0, w, h)
    for (let x = 0; x < w;) {
      const y = 65 + rand() * 59,
        dx = 14 + Math.floor(rand() * 54)
      rect(c, rand() < 0.5 ? '#2a3847' : '#364450', x, y, dx, 166 - y)
      for (let i = 3; i < dx - 4; i += 9)
        for (let j = 4; j < 144 - y; j += 11) {
          rect(c, rand() < 0.12 ? '#f3bc76' : '#152436', x + i, y + j, 5, 7)
        }
      x += dx + rand() * 32
    }
    for (let i = 0; i < 26; i++) {
      const x = rand() * w
      rect(c, '#10161d', x, 85, 1, 88)
      rect(c, '#ebd9b7', x - 1, 85, 5, 2)
    }
    rect(c, '#0f1621', 0, 159, w, 2)
  })
  skyline.wrapS = T.RepeatWrapping
  const daylight = { value: 0 }
  const windshield = paint(512, 256, (c, w, h) => {
    rect(c, gradient(c, h, '#6f8a9f', '#375264', '#202731', '#161b24'), 0, 0, w, h)
    for (const x of [74, 324]) {
      rect(c, '#0b101c', x, 129, 106, 72)
      rect(c, '#0e1623', x - 33, 183, 175, 92)
    }
    rect(c, '#181a1b', 248, 0, 12, 36)
    rect(c, '#141921', 219, 28, 71, 28)
    for (let i = 0; i < 7; i++) rect(c, '#8d7f642d', 0, 64 + i * 28, w, 2)
    c.transform(1, 0, -0.51, 1, 96, 0)
    for (const x of [74, 310, 324]) rect(c, '#c1e8ff10', x, 0, rand() * 53, h)
    for (let k = 0; k < 24; k++) rect(c, '#8cd0ee0b', rand() * w, 0, rand() * 5, h)
  })
  const lacquer = (glass) => {
    const m = new T.MeshPhongMaterial({
      map: glass ? windshield : null,
      color: 0xffffff,
      specular: glass ? 0x627988 : 0x68788a,
      shininess: glass ? 42 : 28,
    })
    m.customProgramCacheKey = () => (glass ? 'window' : 'enamel')
    m.onBeforeCompile = (shader) => {
      shader.uniforms.horizon = { value: skyline }
      shader.uniforms.dayLight = daylight
      shader.fragmentShader =
        'uniform sampler2D horizon; uniform float dayLight;\n' +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        vec3 eye=normalize(vViewPosition);
        vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
        vec3 world=cameraPosition-inverseTransformDirection(eye,viewMatrix)*length(vViewPosition);
        float az=atan(ray.z,ray.x)*.159155+.5+.017*(world.z+world.x);
        vec3 image=texture2D(horizon,vec2(az,ray.y*.4+.421)).rgb;
        float facing=1.-max(0.,dot(eye,normal));
        outgoingLight*= ${glass ? '0.48' : '1.'}; outgoingLight+=image*(.085+.238*dayLight)*(${glass ? '1.15' : '.23'}+facing*facing*.87);
        #include <opaque_fragment>
      `,
        )
    }
    return m
  }
  const enamel = lacquer(false)
  materials.shell = ['shell', enamel]
  materials.roof = ['roof', enamel]
  materials.glass = ['cab', lacquer(true)]
  const auto = lacquer(false)
  auto.shininess = 64
  auto.specular.set(0x6d6259)
  const tinted = lacquer(true)
  tinted.map = null
  tinted.transparent = true
  tinted.opacity = 0.694
  tinted.depthWrite = false
  const trim = new T.MeshPhongMaterial({ vertexColors: true, specular: 0x26242a, shininess: 48 })
  const metal = lacquer(false)
  metal.shininess = 70
  materials.nickel = ['box', metal]
  materials.nickelCap = ['tyre', metal]
  materials.mirror = ['round', auto]
  materials.rubberRing = ['rubberRing', trim]
  for (const type of Object.keys(shells)) {
    for (const [key, material] of [
      ['press_', auto],
      ['tint_', tinted],
      ['seal_', trim],
    ]) {
      for (const suffix of ['', 'openL', 'openR', 'leafL', 'leafR']) {
        const name = key + type + suffix
        materials[name] = [name, material]
      }
    }
  }
  const brick = paint(512, 512, (c, w, h) => {
    rect(c, '#aa9b98', 0, 0, w, h)
    for (let j = 0; j < 32; j++)
      for (let i = -1; i < 8; i++) {
        const x = i * 64 + (j % 2) * 32,
          y = j * 16
        const v = Math.floor(rand() * 52 + 188)
        rect(c, 'rgb(' + v + ',' + (v - 7) + ',' + (v - 9) + ')', x, y, 62, 14)
        rect(c, '#653d372e', x, y, 62, 2)
      }
    for (let i = 0; i < 300; i++) {
      const x = rand() * 512,
        y = rand() * 512
      const g = c.createLinearGradient(0, y, 0, y + 114)
      g.addColorStop(0, '#291b1931')
      g.addColorStop(1, '#60483600')
      rect(c, g, x, y, rand() * 11, rand() * 202)
    }
    for (let i = 0; i < 9000; i++) rect(c, '#42281b16', rand() * 512, rand() * 512, rand() * 7, rand() * 4)
  })
  brick.wrapS = brick.wrapT = T.RepeatWrapping
  const wall = new T.MeshPhongMaterial({
    map: brick,
    bumpMap: brick,
    bumpScale: 0.006,
    specular: 0x0e0b09,
    shininess: 6,
  })
  // Project the brick courses in metres, independent of the building proportions.
  wall.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <uv_vertex>',
      `#include <uv_vertex>
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    vBumpMapUv=vMapUv=vec2(p.x+p.z,p.y)/2.75;`,
    )
  }
  materials.brick = ['box', wall]
  materials.reflection = pane(
    paint(96, 384, (c, w, h) => {
      for (let i = 0; i < 890; i++) {
        const y = rand() * h,
          t = Math.sin((Math.PI * y) / h)
        const width = (0.04 + rand() * 0.44) * t * w
        rect(
          c,
          'rgba(255,255,255,' + rand() * 0.435 * t + ')',
          (w - width) * 0.5 + (rand() - 0.5) * 39,
          y,
          width,
          rand() * 4,
        )
      }
    }),
    { transparent: true, depthWrite: false, blending: T.AdditiveBlending },
  )
  materials.rust = pane(
    paint(128, 196, (c, w, h) => {
      for (let k = 0; k < 184; k++) {
        const x = rand() * w
        rect(c, '#21191624', x, 0, 1 + rand() * 3, rand() * rand() * h)
      }
    }),
    { transparent: true, depthWrite: false },
  )
  for (const lit of [false, true]) {
    materials[lit ? 'warm' : 'cold'] = pane(
      paint(192, 224, (c, w, h) => {
        rect(
          c,
          gradient(
            c,
            h,
            ...(lit ? ['#ffd17b', '#ffeaac', '#d17943', '#87392c'] : ['#7796bc', '#303f5c', '#152238']),
          ),
          0,
          0,
          w,
          h,
        )
        if (lit) {
          for (let i = 0; i < 15; i++) rect(c, '#92392024', rand() * w, 0, rand() * 20, 224)
          for (let i = 0; i < 12; i++) rect(c, '#4120357a', rand() * w, 150 + rand() * 22, rand() * 22, 96)
          rect(c, '#fffbda', 56, 64, 80, 9)
        } else {
          c.fillStyle = '#d3f5ff19'
          c.beginPath()
          c.moveTo(0, 185)
          c.lineTo(120, 0)
          c.lineTo(163, 0)
          c.lineTo(10, 224)
          c.fill()
        }
        // Pressed curtains, a plant on the sill and frosted lower corners.
        for (const side of [0, w - 23]) {
          rect(c, '#1009166b', side, 7, 25, 208)
          for (let k = 0; k < 5; k++) rect(c, '#170e0d48', side + k * 5, 5, 2, 209)
        }
        if (lit) {
          rect(c, '#352829', 128, 189, 28, 30)
          for (let k = 0; k < 7; k++) {
            c.fillStyle = '#30201f'
            c.beginPath()
            c.ellipse(140 + (k - 3) * 4, 178, 5, 19, (k - 3) * 0.33, 0, Math.PI * 2)
            c.fill()
          }
        }
        for (const x of [0, 91, 183]) rect(c, '#282635', x, 0, 9, h)
        for (const y of [0, 49, 215]) rect(c, '#2b2937', 0, y, w, 9)
        rect(c, '#130d2359', 0, 0, w, 22)
      }),
    )
  }
  for (const [name, alpha, blend] of [
    ['shade', 0.84, false],
    ['pool', 0.76, true],
    ['halo', 0.68, true],
    ['mist', 0.32, false],
  ]) {
    materials[name] = pane(
      paint(128, 128, (c, w, h) => {
        const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
        for (const [r, a] of [
          [0, 1],
          [0.23, name === 'halo' ? 0.4 : 0.84],
          [0.6, 0.22],
          [1, 0],
        ])
          g.addColorStop(r, 'rgba(255,255,255,' + a * alpha + ')')
        rect(c, g, 0, 0, w, h)
      }),
      {
        transparent: true,
        depthWrite: false,
        blending: blend ? T.AdditiveBlending : T.NormalBlending,
      },
    )
  }
  function sign(put, name, x, y, z, w, h, bg = '#932833', ink = '#ffe6a2', a = 0) {
    const key = name + bg + ink
    if (!materials[key]) {
      const vertical = h > w * 1.4
      const width = vertical ? 128 : Math.round((144 * w) / h),
        height = vertical ? Math.round((128 * h) / w) : 144
      materials[key] = pane(
        paint(width, height, (c, W, H) => {
          rect(c, bg, 0, 0, W, H)
          rect(c, gradient(c, H, '#ffffff24', '#00000000', '#14091646'), 0, 0, W, H)
          c.strokeStyle = ink
          c.lineWidth = 3
          c.strokeRect(6, 6, W - 12, H - 12)
          c.shadowColor = '#21121a'
          c.shadowOffsetY = 5
          c.shadowBlur = 6
          if (vertical)
            Array.from(name).forEach((s, i) =>
              text(c, s, W / 2, ((i + 0.53) * H) / name.length, 94, ink, W * 0.83),
            )
          else text(c, name, W / 2, H * 0.53, 100, ink, W * 0.9)
        }),
      )
    }
    put(key, x, y, z, w, h, 1, 0xffffff, a)
  }
  for (const movie of [false, true]) {
    materials[movie ? 'movie' : 'poster'] = pane(
      paint(256, 384, (c, w, h) => {
        rect(c, '#e7cd98', 0, 0, w, h)
        rect(c, movie ? '#153955' : '#ad2820', 9, 9, w - 18, h - 18)
        c.fillStyle = movie ? '#d56b33' : '#ffce64'
        c.beginPath()
        c.arc(128, 154, 96, 0, 2 * Math.PI)
        c.fill()
        text(c, movie ? '夜 班' : '1996', 128, 48, 43, '#fff3bb', 214)
        if (movie) {
          for (let i = 0; i < 13; i++) {
            const y = 106 + rand() * 108
            rect(c, '#121c37', 9 + i * 18, y, 18, 271 - y)
            for (let j = 0; j < 4; j++) rect(c, '#ffc678', 12 + i * 18, y + 7 + j * 12, 6, 5)
          }
          text(c, '今 晚 放 映', 128, 295, 37, '#ffe5bd', 212)
        } else {
          c.save()
          c.translate(128, 153)
          c.rotate(-0.785)
          rect(c, '#d42e1d', -74, -74, 148, 148)
          c.restore()
          text(c, '福', 128, 154, 125, '#ffdfa0', 153)
          text(c, '新 春 联 欢', 128, 295, 41, '#ffe3ae', 205)
        }
        text(c, movie ? '20 : 15' : '松北工人文化宫', 128, 341, 27, '#ffdb87', 221)
      }),
    )
  }
  const clockFace = (hands) =>
    pane(
      paint(256, 256, (c) => {
        rect(c, '#312332', 0, 0, 256, 256)
        c.translate(128, 128)
        c.beginPath()
        c.arc(0, 0, 121, 0, Math.PI * 2)
        c.fillStyle = '#ffe4a3'
        c.fill()
        for (let i = 0; i < 12; i++) {
          c.rotate(Math.PI / 6)
          rect(c, '#452d29', -5, -113, 10, 22)
        }
        if (!hands) return
        c.rotate(Math.PI / 3)
        rect(c, '#321e28', -5, -85, 10, 90)
        c.rotate(-Math.PI)
        rect(c, '#321e28', -8, -67, 16, 74)
      }),
    )
  materials.clock = clockFace(true)
  materials.dial = clockFace(false)
  return { materials, sign, daylight }
}
