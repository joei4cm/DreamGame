import * as T from 'three'
const textures = new Map()
export function texture(url) {
  if (!textures.has(url)) {
    const t = new T.TextureLoader().load(url)
    t.colorSpace = T.SRGBColorSpace
    t.anisotropy = 1
    t.userData.keep = true
    textures.set(url, t)
  }
  return textures.get(url)
}
// R/G store the two tangent-space components, B stores perceptual roughness.
// Use one sampler pair across the whole batched town and every articulated joint.
const diffuseLayers = { value: null },
  reliefLayers = { value: null },
  ready = { value: 0 }
let loading = false
async function loadLayers() {
  loading = true
  const size = matchMedia('(pointer: coarse)').matches || navigator.deviceMemory <= 4 ? 512 : 1024
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.setTransform(1, 0, 0, -1, 0, size)
  const stride = size * size * 4
  const arrays = [new Uint8Array(stride * 12), new Uint8Array(stride * 12)]
  // Bound transient decoded images on memory-constrained phones.
  for (let base = 0; base < 24; base += 4)
    await Promise.all(
      Array.from({ length: 4 }, async (_, n) => {
        const layer = (base + n) >> 1,
          packed = n % 2
        const img = new Image()
        img.src = 'surfaces/' + String(layer).padStart(2, '0') + (packed ? '-n' : '') + '.webp'
        await img.decode()
        ctx.drawImage(img, 0, 0, size, size)
        arrays[packed].set(ctx.getImageData(0, 0, size, size).data, layer * stride)
      }),
    )
  for (const [index, target] of [diffuseLayers, reliefLayers].entries()) {
    const tex = new T.DataArrayTexture(arrays[index], size, size, 12)
    if (!index) tex.colorSpace = T.SRGBColorSpace
    tex.wrapS = tex.wrapT = T.RepeatWrapping
    tex.generateMipmaps = true
    tex.minFilter = T.LinearMipmapLinearFilter
    tex.magFilter = T.LinearFilter
    tex.anisotropy = 4
    tex.needsUpdate = true
    target.value = tex
  }
  ready.value = 1
}
const atlasGLSL = `
uniform highp sampler2DArray dye,relief;
uniform float detailed;
struct Fabric{vec3 rgb;vec2 slope;float grit;};
Fabric layer(float id,vec2 st){
 if(detailed<.5){
   float i=id>=11.?3.:(id>=10.?0.:(id>=9.?6.:id));
   vec2 offset=vec2(mod(i,3.),2.-floor(i/3.));
   vec2 cell=1.-abs(mod(st,2.)-1.);
   return Fabric(texture2D(map,(offset+.012+.976*cell)/3.).rgb,vec2(0.),.77);
 }
 vec3 uvw=vec3(st,id);
 vec3 base=texture(dye,uvw).rgb;
 vec3 packedMap=texture(relief,uvw).rgb;
 if(id==6.||id==9.)base=vec3(dot(base,vec3(.25,.61,.14)))*(id==6.?1.38:5.7);
 if(id==8.)base*=vec3(6.,11.,16.);
 return Fabric(base,(packedMap.xy*2.-1.),packedMap.z);
}
Fabric blendLayer(Fabric a,Fabric b,float w){
 return Fabric(mix(a.rgb,b.rgb,w),mix(a.slope,b.slope,w),mix(a.grit,b.grit,w));
}
`
const terrain = `
 vec2 p=vMapUv;
 float variation=.5+.24*sin(p.x*1.9+p.y*.8)+.25*cos(p.y*2.2-p.x*.7);
 Fabric grass=layer(4.,p*.72);
 grass.rgb*=vec3(1.45,2.62,1.2)*(1.5+variation);
 Fabric track=layer(5.,p*.54+grass.rgb.r*.036);
 track.rgb*=.91;
 Fabric stone=layer(3.,p*.81);
 Fabric moss=layer(11.,p*.68);
 float kerb=smoothstep(.64,1.07,abs(p.x)*.36+variation*.5);
 Fabric paving=blendLayer(stone,moss,kerb);
 paving.rgb*=1.09+variation*.4;
 Fabric path=blendLayer(track,paving,layers.y);
 Fabric texel=blendLayer(grass,path,smoothstep(.02,.98,layers.x+grass.rgb.g*.56-.063));
 texel=blendLayer(texel,layer(7.,p*.35),clamp(-layers.x,0.,1.));
 float water=clamp(wet*.92+layers.y*.37*smoothstep(.34,.9,variation),0.,1.);
`
const building = `
 float id=floor(layers.x+.5);
 Fabric texel=layer(max(0.,id),vMapUv);
 texel.rgb*=layers.y;
 if(id<0.)texel=Fabric(vec3(.91),vec2(0.),.8);
 float water=wet*(id==6.||id==9.?.29:.88);
`
export const wind = { value: 0 },
  gust = { value: 0 },
  rainfall = { value: 0 }
export function surface(material, ground = false) {
  if (!loading) loadLayers().catch(() => console.warn('Using compact material atlas'))
  material.map = texture('atlas.webp')
  material.customProgramCacheKey = () => (ground ? 'hills' : 'walls')
  material.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { wet: rainfall, dye: diffuseLayers, relief: reliefLayers, detailed: ready })
    s.vertexShader =
      'attribute vec2 pattern;varying vec2 layers;\n' +
      s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nlayers=pattern;')
    s.fragmentShader =
      'varying vec2 layers; uniform float wet;\n' +
      s.fragmentShader
        .replace(
          '#include <map_fragment>',
          (ground ? terrain : building) +
            `
 diffuseColor.rgb*=texel.rgb*(1.-water*.38);`,
        )
        .replace('#include <map_pars_fragment>', '#include <map_pars_fragment>\n' + atlasGLSL)
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
 roughnessFactor=clamp(mix(roughnessFactor,texel.grit,.69)*(1.-.72*water),.16,.99);`,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
 vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
 vec2 du=dFdx(vMapUv),dv=dFdy(vMapUv);
 vec3 U=cross(dy,normal),V=cross(normal,dx);
 vec3 T=U*du.x+V*dv.x,B=U*du.y+V*dv.y;
 float scaleTB=inversesqrt(max(1e-14,max(dot(T,T),dot(B,B))));
 normal=normalize(normal+scaleTB*(T*texel.slope.x+B*texel.slope.y)*1.31);`,
        )
        .replace(
          '#include <opaque_fragment>',
          `
 vec3 reflected=reflect(-normalize(vViewPosition),normal);
 vec3 horizon=reflected*mat3(viewMatrix);
 outgoingLight+=water*vec3(.19,.23,.29)*smoothstep(.02,.68,horizon.y)
  *(.09+pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.));
 #include <opaque_fragment>`,
        )
  }
}
export function finish(o, id, size = 2, gain = 1.6) {
  o.userData.finish = [id, size, gain]
  return o
}

// Fine longitudinal grind marks over the fuller. Vary highlight density with
// viewing angle, keeping grazing edges bright even in shadow.
export function temper(material, bracer = false) {
  material.metalness = 0.52
  material.roughness = 0.36
  material.customProgramCacheKey = () => (bracer ? 'brushed-bracer' : 'forged-steel')
  material.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec3 localSteel;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nlocalSteel=position;')
    s.fragmentShader =
      'varying vec3 localSteel;\n' +
      s.fragmentShader
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
    float grainX=${bracer ? 'localSteel.y*690.+localSteel.z*16.' : 'localSteel.x*920.+localSteel.y*2.'};
    float groove=sin(grainX)*sin(grainX*2.13)*.5+.5;
    float polished=${bracer ? '1.-smoothstep(-.19,-.11,localSteel.y)' : 'smoothstep(.155,.215,localSteel.y)'};
    roughnessFactor=mix(.49,.24+.16*groove,polished);`,
        )
        .replace(
          '#include <opaque_fragment>',
          `
   vec3 R=reflect(-normalize(vViewPosition),normal);
   float glint=pow(max(0.,1.-abs(dot(normalize(vViewPosition),normal))),3.);
   vec3 gleam=vec3(.17,.23,.29)*(.11+.52*max(R.y,0.)+glint);
   outgoingLight+=polished*gleam*(.77+.23*groove);
   #include <opaque_fragment>`,
        )
  }
}
