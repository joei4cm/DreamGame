import * as T from 'three'
import { randomSequence } from './geometry.js'

// Load once, after the title appears. Fallback materials remain in place
// on interrupted downloads, without stalling a save or first entry.
export function stonework(materials) {
  const base = new T.MeshPhongMaterial({ shininess: 9, specular: 0x16151a })
  materials.masonry = ['box', base]
  const loader = new T.TextureLoader()
  const tiled = (t) => {
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.anisotropy = 4
    return t
  }
  base.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace(
      '#include <uv_vertex>',
      `
     #include <uv_vertex>
     vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
     vec2 stoneUV=vec2(p.x+p.z,p.y)/1.76;
     #ifdef USE_MAP
       vMapUv=stoneUV;
     #endif
     #ifdef USE_NORMALMAP
       vNormalMapUv=stoneUV;
     #endif
   `,
    )
  }
  loader.load('./masonry.jpg', (t) => {
    t.colorSpace = T.SRGBColorSpace
    base.map = tiled(t)
    base.needsUpdate = true
  })
  loader.load('./masonry-normal.jpg', (t) => {
    base.normalMap = tiled(t)
    base.normalScale.set(0.43, 0.43)
    base.needsUpdate = true
  })
}

export function varnish(material) {
  const loader = new T.TextureLoader()
  loader.load('./wood-grain.png', (t) => {
    t.wrapS = t.wrapT = T.MirroredRepeatWrapping
    t.anisotropy = 4
    // Luma comes from the scan, pigment from the individual furnishing.
    material.map.dispose()
    material.map = t
    material.bumpMap = t
    material.bumpScale = 0.006
    material.specular.setHex(0x392921)
    material.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace(
        '#include <uv_vertex>',
        `
       #include <uv_vertex>
       vec3 span=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
       vec3 p=position*span;
       vec2 a=abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy);
       if(span.y>max(span.x,span.z)) a=a.yx;
       vMapUv=vBumpMapUv=a*vec2(.55,1.12)+instanceMatrix[3].xz*.37;
     `,
      )
      s.fragmentShader = s.fragmentShader.replace(
        '#include <map_fragment>',
        `
       float fibre=texture2D(map,vMapUv).g;
       diffuseColor.rgb*=clamp(.77+1.69*(fibre-.46),.22,1.25);
     `,
      )
    }
    material.needsUpdate = true
  })
}

export function silkLantern() {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 256
  const ctx = c.getContext('2d'),
    rand = randomSequence(96)
  const glow = ctx.createLinearGradient(0, 0, 0, c.height)
  for (const [at, color] of [
    [0, '#630e06'],
    [0.22, '#d0260d'],
    [0.54, '#ff6423'],
    [0.83, '#d82008'],
    [1, '#780e04'],
  ])
    glow.addColorStop(at, color)
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, c.width, c.height)
  for (let i = 0; i < 7800; i++) {
    ctx.fillStyle = rand() > 0.5 ? '#ffd17b21' : '#59110119'
    ctx.fillRect(rand() * 512, rand() * 256, 0.6 + rand() * 2, rand() * 3)
  }
  for (let i = 0; i <= 512; i += 32) {
    ctx.fillStyle = '#540a057c'
    ctx.fillRect(i - 1, 0, 2, 256)
    ctx.fillStyle = '#fdb54a60'
    ctx.fillRect(i + 1, 0, 1, 256)
  }
  for (let j = 0; j < 256; j += 8) {
    ctx.fillStyle = '#940d084a'
    ctx.fillRect(0, j, 512, 1)
  }
  for (const j of [16, 230]) {
    ctx.fillStyle = '#e5a838'
    for (const d of [0, 3, 9]) ctx.fillRect(0, j + d, 512, 1.5)
  }
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  return [
    'silk',
    new T.MeshLambertMaterial({ map, emissive: 0xffb47c, emissiveMap: map, emissiveIntensity: 0.62 }),
  ]
}

// Restaurant slate in an oak frame. Leave the recipe names in the same
// localization table as the order panel.
export function blackboard(ctx, strings) {
  const rand = randomSequence(792)
  const w = ctx.canvas.width,
    h = ctx.canvas.height
  ctx.fillStyle = '#183531'
  ctx.fillRect(0, 0, w, h)
  for (let i = 0; i < 3400; i++) {
    ctx.fillStyle = i % 2 ? '#17342b21' : '#e0eac406'
    ctx.fillRect(rand() * w, rand() * h, 40 + rand() * 118, rand() * 5)
  }
  ctx.strokeStyle = '#f7e4b77f'
  ctx.lineWidth = 3
  ctx.strokeRect(15, 13, w - 30, h - 26)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  strings.forEach((label, i) => {
    ctx.save()
    ctx.translate(w * 0.5, h * (0.192 + 0.3 * i))
    ctx.rotate((i - 1) * 0.007)
    ctx.fillStyle = i ? '#ffebcb' : '#f7c575'
    ctx.font = '700 ' + (i ? 86 : 61) + 'px "KaiTi","Noto Serif CJK SC",serif'
    ctx.fillText(label, 0, 0, w * 0.78)
    ctx.restore()
  })
  for (const s of [-1, 1]) {
    ctx.strokeStyle = '#e9ca88'
    for (let i = 0; i < 2; i++) {
      ctx.beginPath()
      ctx.moveTo(w * (0.5 + s * 0.205), h * 0.19 + i * 9)
      ctx.lineTo(w * (0.5 + s * 0.369), h * 0.189 + i * 8)
      ctx.stroke()
    }
  }
  for (let j = 0; j < 29000; j++) {
    ctx.fillStyle = j % 4 ? '#14272553' : '#e3f2cd19'
    ctx.fillRect(rand() * w, rand() * h, 1 + rand() * 2, rand() * 2)
  }
}
