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
export function visage(female, age, build = 0) {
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
      positions.push(pivot[axis] + unit[axis] * shape)
      rest.push(male)
      delta.push(unit[axis] * (read(j, 3) + read(j, 4)))
      colors.push(surface.array[4 * i + axis])
    }
    // Cheek, chin, nose and lower jaw change independently of the eyeball.
    if (i < eyeStart) {
      positions[3 * i + 2] += surface.array[4 * i + 3] * 0.105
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
      positions[k] += build * x * (0.021 * jaw - 0.011 * cheek)
      positions[k + 1] -= build * 0.009 * pad(0, -1, 0.4, 0.27)
      positions[k + 2] +=
        build * (0.011 * pad(0.06, -0.32, 0.14, 0.22) - 0.008 * pad(0, -1, 0.39, 0.24)) + 0.006 * cheek
    }
    cells.push(i >= eyeStart ? 1 : 0, female ? 1 : 0, age)
  }
  for (const [id, a] of Object.entries({ position: positions, color: colors, rest, delta, cells }))
    g.setAttribute(id, new T.Float32BufferAttribute(a, 3))
  for (const [key, attr] of Object.entries(muscles)) g.setAttribute(key, attr)
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}
export const skinMaterial = new T.MeshPhongMaterial({
  vertexColors: true,
  specular: 0x15110e,
  shininess: 15,
})
let pores
skinMaterial.onBeforeCompile = (shader) => {
  shader.uniforms.pores = { value: (pores ??= new T.TextureLoader().load('./skin.jpg')) }
  const vars =
    'varying vec3 reliefUV,axisX,axisY; varying vec3 uvw,features; varying vec4 action; varying vec2 delivery;\n'
  shader.vertexShader =
    vars +
    'attribute vec3 delta,rest,cells,tension,alarmed,relief,rounded;\n' +
    shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
  #include <begin_vertex>
  reliefUV=color.rgb;
  axisX=(modelViewMatrix*instanceMatrix)[0].xyz;
  axisY=(modelViewMatrix*instanceMatrix)[1].xyz;
  uvw=rest;
  features=cells;
  vec3 signal=vec3(0.,0.,.48);
  #ifdef USE_INSTANCING_COLOR
   signal=instanceColor;
  #endif
  float packedFace=floor(signal.b*255.+.5);
  float mood=floor(packedFace/32.);
  float look=mod(floor(packedFace/4.),8.)-3.;
  float jaw=mod(floor(signal.g*255.+.5),64.)/100.;
  float pucker=floor(signal.g*255.+.5)/64.;
  float browPower=floor(signal.r*255.+.5);
  float shut=mod(browPower,32.)/31.;
  float browForce=floor(browPower/32.)/7.;
  delivery=vec2(jaw,browForce);
  // Asymmetric inner brow lift and a small contraction of the cheek on plosives.
  float innerBrow=exp(-36.*pow(abs(abs(rest.x)-.183),2.)-66.*pow(abs(rest.y-.148),2.));
  transformed.y+=.004*(browForce-.43)*innerBrow*(rest.x<0.?1.35:.73);
  transformed.z+=.0017*jaw*exp(-21.*pow(abs(abs(rest.x)-.31),2.)-18.*pow(abs(rest.y+.55),2.));
  transformed+=alarmed*(browForce-.43)*.64*smoothstep(-.1,.2,rest.y);
  action=vec4(.25+.15*mod(packedFace,4.),shut,look,mood);
  if(mood==1.)transformed+=tension;
  if(mood==2.)transformed+=alarmed;
  if(mood==3.)transformed+=relief;
  if(mood==4.)transformed+=.56*tension;
  if(mood==5.)transformed+=.52*alarmed;
  if(mood==6.)transformed+=.58*relief;
  vColor.rgb=vec3(1.);
  transformed+=delta*(rest.y>-.27?shut:jaw);
  transformed+=rounded*floor(pucker)*.27;
 `,
    )
  shader.fragmentShader =
    vars +
    `
 uniform sampler2D pores;
 float gauss(vec2 v){return exp(-dot(v,v));}
 float grain(vec2 p){vec3 h=fract(p.xyx*.1031); h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);}
 vec3 skin(){
  float x=abs(uvw.x),y=uvw.y,z=uvw.z;
  float female=features.y,age=features.z;
  vec2 eye=vec2(x-.294,y);
  if(features.x>.5){
    vec2 a=vec2(uvw.x-sign(uvw.x)*.294,y)-vec2(.0055*action.z,.003-(action.w==2.?.009:0.));
    float d=length(a);
    vec3 eyeball=mix(vec3(.52,.43,.37),vec3(.026,.012,.009),1.-smoothstep(.052,.059,d));
    eyeball+=vec3(.09,.042,.015)*gauss(vec2((d-.041)/.009,0.))*smoothstep(.0,.04,-y);
    eyeball*=.25+.75*smoothstep(.023,.029,d);
    eyeball*=1.+.12*cos(atan(a.y,a.x)*34.)*(1.-smoothstep(.045,.055,d));
    return eyeball*(.92-.56*smoothstep(.0,.05,y))+vec3(1.45)*gauss((a-vec2(.017,.015))/.008)+vec3(.35)*gauss((a+vec2(.021,.011))/.005);
  }
  float n=grain(floor(uvw.xy*355.));
  vec3 tint=mix(vec3(.56,.25,.146),vec3(.87,.493,.307),action.x);
  tint*=.967+n*.066;
  // Colder temples and blood flow in the ears, nose and upper cheeks.
  float blush=gauss((vec2(x,y)-vec2(.48,-.24))/vec2(.24,.21));
  tint=mix(tint,tint*vec3(1.12,.89,.94),blush);
  tint*=1.-vec3(.015,.11,.08)*smoothstep(.62,.95,x);
  tint*=1.-.125*gauss(vec2((x-.106)/.055,(y+.27)/.17));
  float front=smoothstep(-.25,.04,z);
  tint*=.68+.32*front;
  tint*=1.-.22*smoothstep(.36,.9,y);
  if(front<.01){
   float nape=smoothstep(-.66,-.47,y-.07*n)*(1.-smoothstep(-1.32,-.90,z));
   return mix(tint,vec3(.018,.012,.011)*(.5+n),nape);
  }
  tint*=1.-vec3(.04,.26,.16)*gauss((vec2(x,y)-vec2(.41,-.26))/vec2(.22,.15));
  tint*=1.-vec3(.035,.25,.18)*gauss((vec2(x,y)-vec2(.04,-.39))/vec2(.14,.10));
  tint*=1.-vec3(.24,.38,.35)*gauss(eye/vec2(.21,.124));
  tint*=1.-vec3(.19,.28,.25)*gauss(vec2(eye.x/.15,(y+.074-.15*eye.x)/.032));
  tint*=1.-.85*gauss((vec2(x,y)-vec2(.085,-.472))/vec2(.043,.024));
  float lid=.018+.019*(1.-pow(abs(eye.x)/.126,2.))+.115*eye.x;
  tint*=1.-(.68+.18*female)*gauss(vec2(pow(abs(eye.x)/.149,4.),(y-lid+.06*action.y)/.011));
  float brow=.171+.28*eye.x+.018*(x-.3)+.009*(female-.5)-2.8*pow(max(0.,eye.x-.026),2.)+female*.024;
  float width=(.025-.007*female)*clamp(1.-eye.x*2.3,.4,1.23);
  float strand=.009*(n-.5)+.004*sin(x*310.-y*70.);
  float mask=(1.-smoothstep(.68,1.23,abs(y-brow+strand)/width))*smoothstep(.097,.153,x)*(1.-smoothstep(.41,.51,x));
  tint=mix(tint,vec3(.017,.009,.008)*(.6+n),mask*.96);
  float concern=max(0.,delivery.y-.4);
  float crease=x-.055-.115*(y-.17);
  tint*=1.-(.11+concern*.39)*age*gauss(vec2(crease/.013,(y-.19)/.098));
  tint*=1.-(.1+delivery.x*.33)*age*gauss(vec2((x-.19+.45*(y+.464))/.034,(y+.58)/.18));
  tint*=1.-.12*age*gauss(vec2((x-.33)/.146,(y+.131-.11*eye.x)/.045));
  tint+=vec3(.063,.048,.034)*gauss(vec2((x-.118)/.037,(y+.701)/.026));
  float lip=y+.727-.126*x;
  float vermilion=gauss(vec2(pow(x/.229,3.),lip/.09));
  tint=mix(tint,vec3(.525,.099,.074),vermilion*(.65+.35*female));
  tint*=1.-.82*gauss(vec2(x/.213,lip/.009));
  tint*=1.-vermilion*.91*(1.-smoothstep(.185,.245,z+x*x));
  float stubble=gauss(vec2(x/.55,(y+.954)/.222))+.7*gauss(vec2(x/.24,(y+.588)/.059));
  tint*=1.-stubble*(.23+.46*age)*(.25+n)*(1.-female);
  tint*=1.-age*.26*gauss(vec2((x-.166+.53*(y+.447))/.022,(y+.578)/.193));
  float lines=0.;
  for(int i=-1;i<=1;i++){
    float crease=y-.34-float(i)*.065+.026*cos(8.*x+float(i))+.008*sin(38.*x);
    lines+=gauss(vec2((x-.18)/.32,crease/.009));
    float wrinkle=y-.14*(x-.4)*float(i)+.027;
    lines+=gauss(vec2((x-.477)/.073,wrinkle/.008));
  }
  tint*=1.-lines*age*.36;
  float beardEdge=smoothstep(-.89,-.67,-x)*smoothstep(.39,.72,-y+.19*x);
  tint=mix(tint,tint*vec3(.65,.80,.91),beardEdge*age*(1.-female)*(.5+n*.5));
  tint*=1.-age*.16*gauss(vec2((x-.31)/.15,(y+.109-.23*eye.x)/.014));
  tint+=vec3(.05,.036,.018)*gauss(vec2(eye.x/.14,(y+.048)/.011));
  tint*=1.-.29*gauss(vec2((x-.22)/.022,(y+.697)/.025));
  return tint;
 }
 ` +
    shader.fragmentShader
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
    vec2 bump=texture2D(pores,reliefUV.xy).rg*2.-1.;
    vec3 sx=normalize(axisX),sy=normalize(axisY);
    vec3 raised=bump.x*sx+bump.y*sy;
    normal=normalize(normal+reliefUV.z*.73*(raised-normal*dot(normal,raised)));`,
      )
      .replace(
        '#include <color_fragment>',
        `
 #include <color_fragment>
 diffuseColor.rgb*=skin();
 `,
      )
}
