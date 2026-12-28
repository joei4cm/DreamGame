import { contour } from './fitting.js'
import { paintFace } from './portraitUV.js'
import { sculpts, speechShape } from './sculptData.js'
import { expression, worry, smile, purse } from './actingMesh.js'
import * as T from 'three'
import scanData from './skinScan.js'
import packed from './humanMesh.js'

// Instanced heads share all topology. Eyelid and jaw weights stay independent
// per passer-by; using the instance tint for these avoids a mesh per actor.
const view = new DataView(Uint8Array.from(atob(packed), (s) => s.charCodeAt(0)).buffer)
const count = view.getUint16(0, true),
  eyeStart = view.getUint16(2, true)
const offsets = 4 + count * 6,
  indexStart = offsets + count * 15
const read = (i, j) => view.getInt8(offsets + j * count * 3 + i) / 350
const unit = [0.106, 0.105, 0.105]
const pivot = [0, 1.624, 0.069]
const indices = Array.from({ length: (view.byteLength - indexStart) / 2 }, (_, i) =>
  view.getUint16(indexStart + 2 * i, true),
)
const topology = new T.Uint16BufferAttribute(indices, 1)
// Sparse expression units use the same vertex order as the neutral head.
function unpack(source) {
  const result = new Float32Array(count * 3)
  const stream = new DataView(Uint8Array.from(atob(source), (s) => s.charCodeAt(0)).buffer)
  for (let i = 0; i < stream.byteLength; i += 8) {
    const vertex = stream.getUint16(i, true)
    for (let j = 0; j < 3; j++)
      result[vertex * 3 + j] = (unit[j] * stream.getInt16(i + 2 + 2 * j, true)) / 10000
  }
  return new T.BufferAttribute(result, 3)
}
// Reuse the otherwise white vertex colour for UV and blend weight. WebGL 2 may only have 16 vertex attributes.
const surface = new T.BufferAttribute(
  Float32Array.from(
    new Int16Array(Uint8Array.from(atob(scanData), (c) => c.charCodeAt(0)).buffer),
    (v) => v / 16000,
  ),
  4,
)
const muscles = {
  tension: unpack(expression),
  alarmed: unpack(worry),
  relief: unpack(smile),
  rounded: unpack(purse),
}
// Mobile WebGL 2 guarantees 16 attributes. Store the three components
// of articulation in spare W lanes, including on instanced skinned heads.
const speech = unpack(speechShape)
for (const [axis, key] of ['tension', 'alarmed', 'relief'].entries()) {
  const v = muscles[key]
  const packed = new T.BufferAttribute(new Float32Array(count * 4), 4)
  for (let i = 0; i < count; i++)
    packed.setXYZW(i, v.getX(i), v.getY(i), v.getZ(i), speech.array[3 * i + axis])
  muscles[key] = packed
}
export function visage(female, age, build = 0, dan = false) {
  const id = female
    ? age > 0.6
      ? 7
      : age > 0
        ? 6
        : 1
    : age > 0.9
      ? 5
      : age > 0.5
        ? 2
        : build > 0
          ? 4
          : build < 0
            ? 3
            : 0
  const sculpt = unpack(sculpts[dan ? 1 : id]).array
  const accent = new Float32Array(count * 2)
  const g = new T.BufferGeometry(),
    positions = [],
    colors = [],
    rest = [],
    delta = [],
    cells = []
  for (let i = 0; i < count; i++) {
    for (let axis = 0; axis < 3; axis++) {
      const j = 3 * i + axis
      const male = view.getInt16(4 + 2 * j, true) / 2000
      const youth = female ? read(j, 1) : 0
      const shape = male + youth + (read(j, female ? 2 : 0) - youth) * age
      positions.push(pivot[axis] + unit[axis] * shape + sculpt[j])
      rest.push(male)
      delta.push(unit[axis] * (read(j, 3) + read(j, 4)))
      colors.push(surface.array[4 * i + axis])
    }
    // Cheek, chin, nose and lower jaw change independently of the eyeball.
    if (i < eyeStart) {
      // Reproject measured relief per identity while preserving eyelids and the lip seam.
      positions[3 * i + 2] += surface.array[4 * i + 3] * (female ? 0.123 : 0.148 + age * 0.015)
      const k = i * 3,
        x = rest[k],
        y = rest[k + 1],
        z = rest[k + 2]
      const pad = (cx, cy, w, h) =>
        Math.exp(-(((Math.abs(x) - cx) / w) ** 2 + ((y - cy) / h) ** 2)) * Math.min(1, Math.max(0, z + 1))
      const jaw = pad(0.45, -0.84, 0.31, 0.33),
        cheek = pad(0.47, -0.31, 0.24, 0.18)
      // Age also changes the silhouette. Keep the canthi and lip seam registered.
      if (age > 0.8 && !female) {
        const temple = pad(0.646, 0.038, 0.137, 0.29)
        positions[k] -= 0.007 * x * temple
        positions[k + 1] -= 0.004 * pad(0.44, -0.52, 0.24, 0.16)
        positions[k + 2] += 0.0031 * pad(0.077, -0.415, 0.082, 0.098) + 0.0019 * pad(0.58, -0.75, 0.16, 0.21)
      }
      // Keep the eye rims on the scan. Shape the arch, malar plane, philtrum,
      // chin and mandibular angle separately, including a slight natural asymmetry.
      const bridge = pad(0.013, -0.16, 0.098, 0.286)
      const ridge = pad(0.277, 0.158, 0.24, 0.092)
      const chin = pad(0.09, -1.008, 0.27, 0.156)
      const angle = pad(0.491, -0.706, 0.23, 0.209)
      const socket = pad(0.31, -0.133, 0.202, 0.063)
      const mid = pad(0.264, -0.48, 0.185, 0.266)
      const side = Math.sign(x)
      positions[k] +=
        side *
        ((female ? 0.0024 : 0.0033) * cheek +
          (female ? -0.0019 : -0.002 + build * 0.003) * angle -
          (0.002 + age * 0.001) * pad(0.54, 0.162, 0.177, 0.24) -
          (female ? 0.0032 : 0.001) * chin)
      positions[k + 1] +=
        (0.0026 - 0.0018 * age) * cheek + 0.0023 * chin + x * 0.002 * ridge - age * 0.0028 * mid
      positions[k + 2] +=
        (0.0034 - age * 0.0009) * ridge +
        0.0022 * chin +
        (0.003 - build * 0.002) * mid -
        (0.0022 + 0.002 * age) * socket -
        (female ? 0.0042 : 0.0026) * bridge -
        0.0018 * pad(0, -0.562, 0.042, 0.094) +
        0.0012 * side * pad(0.14, -0.462, 0.192, 0.19)
      // Add volume to the mandibular angle without scaling the eyes or sockets.
      positions[k] *=
        1 - 0.034 * Math.min(1, Math.max(0, (-y - 0.92) * 2.83)) * Math.min(1, Math.max(0, (0.1 - z) * 4))
      positions[k] += x * (female ? 0.008 : 0.012) * pad(0.49, -0.64, 0.2, 0.43)
      positions[k + 1] += (female ? 0.008 : 0.004) * pad(0.05, -1.095, 0.55, 0.395)
      positions[k + 2] += 0.005 * pad(0, -1.027, 0.328, 0.2)
      positions[k] += build * x * (0.0112 * jaw + 0.0032 * cheek)
      positions[k + 1] -= build * 0.009 * pad(0, -1, 0.4, 0.27)
      positions[k + 2] +=
        build * (0.011 * pad(0.06, -0.32, 0.14, 0.22) - 0.004 * pad(0, -1, 0.39, 0.24)) + 0.0016 * cheek
    }
    if (i < eyeStart) {
      const k = 3 * i,
        x = rest[k],
        y = rest[k + 1]
      const mask = (u, v, w, h) =>
        Math.exp(-(((Math.abs(x) - u) / w) ** 2 + ((y - v) / h) ** 2)) * surface.getZ(i)
      positions[k + 2] +=
        (0.0028 - 0.0004 * id) * mask(0.34, -0.32, 0.23, 0.17) +
        0.0028 * mask(0.08, -0.37, 0.105, 0.13) -
        0.0021 * mask(0.35, -0.085, 0.139, 0.052) -
        0.0018 * mask(0.267 + 0.19 * (-0.46 - y), -0.586, 0.047, 0.18) * (0.4 + age)
      positions[k] += (female ? 0.0004 : 0.0018) * Math.sign(x) * mask(0.48, -0.72, 0.21, 0.29)
    }
    const k = 3 * i
    if (i < eyeStart) {
      const x = rest[k],
        y = rest[k + 1],
        z = rest[k + 2]
      const muzzle =
        Math.exp(-((x / 0.34) ** 2 + ((y + 0.7) / 0.24) ** 2)) * Math.max(0, Math.min(1, (z + 0.05) * 5))
      positions[k + 2] -= (female ? 0.004 : 0.0026) * muzzle
      positions[k + 1] -= 0.0017 * muzzle * (y > -0.721 ? 1 : 0) * Math.min(1, Math.abs(y + 0.721) * 15)
    }
    if (i < eyeStart) {
      contour(dan ? 7 : id, positions, k)
      // Tuck the flared base into the collar on both nods and head turns.
      const blend = Math.min(1, Math.max(0, (1.506 - positions[k + 1]) / 0.032))
      positions[k] *= 1 - 0.42 * blend
      positions[k + 2] *= 1 - 0.31 * blend
      positions[k + 1] -= 0.021 * blend
    }
    if (dan) accent.set(paintFace(1, rest[k], rest[k + 1]), 2 * i)
    const [u, v] = paintFace(id, rest[k], rest[k + 1])
    cells.push(i >= eyeStart ? 1 : 0, u, v)
  }
  for (const [id, a] of Object.entries({ position: positions, color: colors, rest, delta, cells }))
    g.setAttribute(id, new T.Float32BufferAttribute(a, 3))
  for (const [key, attr] of Object.entries(muscles)) g.setAttribute(key, attr)
  g.setAttribute('uv', new T.BufferAttribute(accent, 2))
  g.setIndex(topology)
  // Smooth only jaw and cheek facets. Preserve lip contours, nostrils and eyelids.
  const sums = new Float32Array(count * 3),
    degree = new Uint16Array(count)
  const pos = g.attributes.position.array
  for (let pass = 0; pass < 3; pass++) {
    sums.fill(0)
    degree.fill(0)
    for (let i = 0; i < indices.length; i++) {
      const v = indices[i],
        n = indices[i % 3 === 2 ? i - 2 : i + 1]
      degree[v]++
      for (let j = 0; j < 3; j++) sums[3 * v + j] += pos[3 * n + j]
    }
    for (let i = 0; i < eyeStart; i++) {
      const [x, y, z] = [Math.abs(rest[3 * i]), rest[3 * i + 1], rest[3 * i + 2]]
      if (!degree[i] || z < -0.54 || y > -0.09) continue
      const amount = Math.min(1, Math.max(0, (x - 0.18) * 7, (-y - 0.825) * 10)) * 0.5
      for (let j = 0; j < 3; j++) pos[3 * i + j] += amount * (sums[3 * i + j] / degree[i] - pos[3 * i + j])
    }
  }
  g.computeVertexNormals()
  return g
}
export const skinMaterial = new T.MeshPhongMaterial({
  vertexColors: true,
  specular: 0x1d1613,
  shininess: 21,
})
let pores, complexion, castMap
skinMaterial.onBeforeCompile = (shader) => {
  shader.uniforms.castMap = { value: (castMap ??= new T.TextureLoader().load('./cast.webp')) }
  shader.uniforms.pores = { value: (pores ??= new T.TextureLoader().load('./skin.jpg')) }
  shader.uniforms.complexion = { value: (complexion ??= new T.TextureLoader().load('./complexion.jpg')) }
  const vars =
    'varying vec3 reliefUV; varying vec3 uvw,features; varying vec4 action; varying vec2 delivery,accentUV;\n'
  shader.vertexShader =
    vars +
    'attribute vec3 delta,rest,cells,rounded; attribute vec4 tension,alarmed,relief;\n' +
    shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
  #include <begin_vertex>
  reliefUV=color.rgb;
  accentUV=uv;

  uvw=rest;
  features=cells;
  vec3 signal=vec3(0.);
  #ifdef USE_INSTANCING_COLOR
   signal=instanceColor;
  #endif
  vec3 raw=mod(signal,256.);
  vec3 high=(floor(raw/16.)-8.)/7.;
  vec3 low=(mod(raw,16.)-8.)/7.;
  signal=floor(signal/256.)/255.;
  float packedFace=floor(signal.b*255.+.5);
  float mood=floor(packedFace/32.);
  float look=mod(floor(packedFace/4.),8.)-3.;
  float jaw=mod(floor(signal.g*255.+.5),64.)/132.;
  float pucker=floor(floor(signal.g*255.+.5)/64.);
  float browPower=floor(signal.r*255.+.5);
  float closure=mod(browPower,32.)/31.;
  float shut=clamp(closure + .7*low.z*sign(rest.x)*closure*(1.-closure),0.,1.);
  float browForce=floor(browPower/32.)/7.;
  delivery=vec2(jaw,browForce);
  // Asymmetric inner brow lift and a small contraction of the cheek on plosives.
  float innerBrow=exp(-36.*pow(abs(abs(rest.x)-.183),2.)-66.*pow(abs(rest.y-.148),2.));
  transformed.y+=.004*(browForce-.43)*innerBrow*(rest.x<0.?1.35:.73);
  transformed.z+=.0017*jaw*exp(-21.*pow(abs(abs(rest.x)-.31),2.)-18.*pow(abs(rest.y+.55),2.));
  transformed+=alarmed.xyz*(browForce-.43)*.64*smoothstep(-.1,.2,rest.y);
  action=vec4(.25+.15*mod(packedFace,4.),shut,look*.57+low.x*1.55,high.x);
  transformed+=relief.xyz*(high.y*.49);
  transformed.y+=innerBrow*low.z*sign(rest.x)*.0038;
  float ala=exp(-86.*pow(abs(abs(rest.x)-.133),2.)-71.*pow(abs(rest.y+.46),2.));
  transformed.y+=.0022*ala*low.y;
  transformed.x+=.00093*ala*sign(rest.x)*max(0.,low.y);
  float aroundMouth=exp(-23.*rest.x*rest.x-32.*pow(abs(rest.y+.721),2.));
  transformed.x+=aroundMouth*high.z*.005;
  transformed.y+=aroundMouth*(rest.y<-.734?.00095:-.00034)*(1.-smoothstep(.0,.19,jaw));
  // Keep the resting lid off the pupil. The capture tracks closure from rest.
  float squint=(mood==1.||mood==4.)?.126:.0;
  float restLid=clamp(.083+.065*low.y+.049*high.x+squint-.09*high.y,0.,.29);
  transformed+=delta*restLid*(1.-shut)*step(-.27,rest.y);
  if(mood==1.)transformed+=tension.xyz;
  if(mood==2.)transformed+=alarmed.xyz;
  if(mood==3.)transformed+=relief.xyz;
  if(mood==4.)transformed+=.56*tension.xyz;
  if(mood==5.)transformed+=.52*alarmed.xyz;
  if(mood==6.)transformed+=.58*relief.xyz;
  vColor.rgb=vec3(1.);
  transformed+=delta*(rest.y>-.27?shut:jaw);
  // Keep speech and eye closures independent. Add upper lip and nostril
  // movement, light asymmetry under stress and a little lid movement with gaze.
  transformed+=rounded*pucker*.29+vec3(tension.w,alarmed.w,relief.w)*min(1.,1.7*jaw);
  float lid=exp(-58.*pow(abs(abs(rest.x)-.295),2.)-160.*rest.y*rest.y);
  if(cells.x<.5) transformed.y+=lid*(1.-shut)*(.00035*look*sign(rest.x)+.0014*(browForce-.43));
  transformed.z+=.0018*innerBrow*(mood==1.?1.:0.);
  float cheekRise=exp(-47.*pow(abs(abs(rest.x)-.398),2.)-57.*pow(abs(rest.y+.244),2.));
  float corners=exp(-91.*pow(abs(abs(rest.x)-.204),2.)-124.*pow(abs(rest.y+.707),2.));
  // Let cheek tension feed the lower lid, with one corner leading the other.
  transformed.y+=corners*low.z*sign(rest.x)*.0024*(1.-jaw);
  transformed.y+=cheekRise*(.0034*shut+.002*jaw+.0041*low.y)+corners*(.003*jaw+.002*rest.x);
  transformed.x+=sign(rest.x)*corners*(.0048*jaw-.0016*floor(pucker));
 `,
    )
  shader.fragmentShader =
    vars +
    `
 uniform sampler2D pores,complexion,castMap;
 float gauss(vec2 v){return exp(-dot(v,v));}
 float grain(vec2 p){vec3 h=fract(p.xyx*.1031); h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);}
 vec3 skin(){
  float x=abs(uvw.x),y=uvw.y,z=uvw.z;
  vec2 eye=vec2(x-.294,y);
  if(features.x>.5){
    vec2 a=vec2(uvw.x-sign(uvw.x)*.294,y)-vec2(.011*action.z,.004+.010*action.w);
    float d=length(a);
    vec3 white=mix(vec3(.445,.409,.39),vec3(.32,.168,.132),smoothstep(.065,.131,abs(a.x)));
    float fibre=cos(atan(a.y,a.x)*44.+sin(d*215.));
    vec3 iris=vec3(.071,.033,.015)*(.91+.23*fibre);
    iris*=.2+.8*smoothstep(.022,.030,d);
    iris*=1.-.8*smoothstep(.042,.055,d);
    iris+=vec3(.049,.031,.022)*gauss((a+vec2(.01,.036))/.021);
    vec3 sclera=mix(iris,white,smoothstep(.057,.066,d));
    float shadow=1.-.64*smoothstep(-.018,.046,y);
    return sclera*shadow+vec3(1.05)*gauss((a-vec2(.017,.015))/.010)+vec3(.29)*gauss((a+vec2(.023,.014))/.006);
  }
  // The open mouth reveals the inside of the cheek mesh. Do not project
  // the portrait over it. Preserve the vermilion at the edge of the lips.
  float innerDepth=z+.65*x*x;
  float inside=(1.-smoothstep(.193,.229,innerDepth))*
    (1.-smoothstep(.156,.221,x))*(1.-smoothstep(.092,.14,abs(y+.731)));
  float n=grain(floor(uvw.xy*355.));
  vec3 tint=mix(vec3(.415,.193,.112),vec3(.76,.406,.265),action.x);
  vec3 scan=texture2D(complexion,reliefUV.xy).rgb;
  vec3 sampleColor=texture2D(castMap,features.yz).rgb;
  // Register both adult portraits on the same landmarks for Zhao Dan.
  if(accentUV.x>0.) {
    sampleColor=mix(sampleColor,texture2D(castMap,accentUV).rgb,.57);
    sampleColor*=vec3(1.02,.977,.946);
  }
  // The sheet is stored as sRGB bytes. Convert to reflectance, suppressing
  // broad photographic shadows so the street lights define the planes.
  vec3 paint=pow(max(sampleColor,vec3(.001)),vec3(1.89))*vec3(1.12,1.03,.975);
  float front=smoothstep(-.22,.045,z);
  float sides=1.-smoothstep(.512,.743,x);
  float coverage=sides*front*(1.-smoothstep(.43,.665,y))*smoothstep(-1.202,-1.045,y);
  // Keep the underlying skin visible while the atlas downloads or if it fails.
  coverage*=step(2.,float(textureSize(castMap,0).x));
  float lid=.021-.026*pow(min(1.,abs(eye.x)/.14),2.)+.08*eye.x;
  float lash=gauss(vec2(pow(abs(eye.x)/.142,4.),(y-lid)/.012));
  float lip=y+.725-.086*x;
  float mouth=gauss(vec2(pow(x/.229,4.),lip/.083));
  // Never sample a neighbouring portrait, even with texture minification.
  tint*=mix(vec3(1.),clamp(scan/vec3(.78,.606,.535),.60,1.26),reliefUV.z*.56);
  tint*=.77+.23*front;
  paint*=vec3(.94,.903,.865)+.18*action.x;
  // Carry scan contrast across the transition at the temples.
  vec3 localContrast=clamp(scan/vec3(.78,.606,.535),.76,1.20);
  paint*=mix(vec3(1.),localContrast,reliefUV.z*.46);
  tint=mix(tint,paint,coverage*.94);
  tint *= 1. - .26*smoothstep(.22,.61,y);
  float temple=smoothstep(.47,.71,x);
  float root=smoothstep(.49,.78,y+temple*.41+.041*n);
  tint*=1.-.71*root;
  // Warm the helix, darken the recessed bowl and the fold below the earlobe.
  float ear=smoothstep(.658,.771,x)*gauss((uvw.yz-vec2(-.19,-.57))/vec2(.34,.36));
  float bowl=gauss((uvw.yz-vec2(-.19,-.58))/vec2(.168,.122));
  tint*=vec3(1.+.04*ear,1.-.16*ear,1.-.2*ear)*(1.-.54*bowl*ear);
  tint *= 1. - .18*smoothstep(.41,.69,x)*smoothstep(-.72,.23,y);
  tint *= 1. - .31*smoothstep(.9,1.32,-y)*smoothstep(-.13,.02,-z);
  tint *= 1. - .15*gauss(vec2(eye.x/.16,(eye.y-.054)/.042));
  tint*=1.-lash*.62;
  tint*=1.-.22*gauss(eye/vec2(.204,.071));
  tint*=1.-.4*gauss((vec2(x,y)-vec2(.095,-.468))/vec2(.039,.023));
  tint*=1.-mouth*.53*(1.-smoothstep(.19,.25,z+x*x));
  tint*=1.-.12*gauss(vec2(x/.201,lip/.013));
  tint*=1.-.175*smoothstep(.34,.80,y);
  float throat=smoothstep(.81,1.18,-y)*(1.-smoothstep(-.16,.15,z));
  tint*=1.-.38*throat;
  // Warm cheek and ear blood flow, with finer detail fading at street scale.
  float flesh=gauss((vec2(x,y)-vec2(.39,-.34))/vec2(.23,.21));
  tint*=vec3(1.+.104*flesh,1.-.041*flesh,1.-.032*flesh);
  tint*=1.+(n-.5)*.087*(1.-smoothstep(.01,.05,fwidth(y)));
  if(front<.01){
   float nape=smoothstep(-.834,-.26,y-.087*n-.16*x)*(1.-smoothstep(-1.32,-.90,z));
   return mix(tint,vec3(.018,.012,.011)*(.5+n),nape*(1.-ear));
  }
  vec3 lining=mix(vec3(.018,.003,.004),vec3(.102,.017,.013),
    smoothstep(.135,.235,innerDepth)*(1.-smoothstep(-.825,-.75,y)));
  return mix(tint,lining,inside);
 }
 ` +
    shader.fragmentShader
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
    vec2 bump=texture2D(pores,reliefUV.xy).rg*2.-1.;
    // Derive the scan tangent frame on the *deformed* cheek and forehead.
    // Camera axes alone make pores slide at oblique and profile angles.
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    vec2 ux=dFdx(reliefUV.xy),uy=dFdy(reliefUV.xy);
    vec3 sx=cross(dy,normal)*ux.x+cross(normal,dx)*uy.x;
    vec3 sy=cross(dy,normal)*ux.y+cross(normal,dx)*uy.y;
    float inv=inversesqrt(max(1.e-14,max(dot(sx,sx),dot(sy,sy))));
    normal=normalize(normal+reliefUV.z*.53*inv*(bump.x*sx+bump.y*sy));`,
      )
      .replace(
        '#include <opaque_fragment>',
        `
   if(features.x<.5){
     float edge=1.-abs(dot(normal,normalize(vViewPosition)));
     vec3 fill=diffuseColor.rgb*vec3(.97,.84,.79);
     outgoingLight=mix(outgoingLight,fill,.245)+fill*vec3(.15,.064,.036)*edge*edge;
   }
   #include <opaque_fragment>
   `,
      )
      .replace(
        '#include <color_fragment>',
        `
 #include <color_fragment>
 diffuseColor.rgb*=skin();
 `,
      )
}
