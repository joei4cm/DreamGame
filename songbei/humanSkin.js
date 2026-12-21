import { expression } from './actingMesh.js'
import * as T from 'three'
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
const tension = new Float32Array(count * 3)
const expr = new DataView(Uint8Array.from(atob(expression), (s) => s.charCodeAt(0)).buffer)
for (let i = 0; i < expr.byteLength; i += 8) {
  const vertex = expr.getUint16(i, true)
  for (let j = 0; j < 3; j++)
    tension[vertex * 3 + j] = (unit[j] * expr.getInt16(i + 2 + 2 * j, true)) / 10000
}
export function visage(female, age) {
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
      colors.push(1)
    }
    cells.push(i >= eyeStart ? 1 : 0, female ? 1 : 0, age)
  }
  for (const [id, a] of Object.entries({ position: positions, color: colors, rest, delta, cells, tension }))
    g.setAttribute(id, new T.Float32BufferAttribute(a, 3))
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}
export const skinMaterial = new T.MeshPhongMaterial({
  vertexColors: true,
  specular: 0x15110e,
  shininess: 15,
})
skinMaterial.onBeforeCompile = (shader) => {
  const vars = 'varying vec3 uvw,features; varying vec2 action;\n'
  shader.vertexShader =
    vars +
    'attribute vec3 delta,rest,cells,tension;\n' +
    shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
  #include <begin_vertex>
  uvw=rest;
  features=cells;
  vec3 signal=vec3(0.,0.,.48);
  #ifdef USE_INSTANCING_COLOR
   signal=instanceColor;
  #endif
  float effort=smoothstep(.70,.89,signal.b);
  action=vec2(mix(signal.b,.44,effort),signal.r);
  transformed+=tension*effort;
  vColor.rgb=vec3(1.);
  transformed+=delta*(rest.y>-.27?signal.r:signal.g);
 `,
    )
  shader.fragmentShader =
    vars +
    `
 float gauss(vec2 v){return exp(-dot(v,v));}
 float grain(vec2 p){vec3 h=fract(p.xyx*.1031); h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);}
 vec3 skin(){
  float x=abs(uvw.x),y=uvw.y,z=uvw.z;
  float female=features.y,age=features.z;
  vec2 eye=vec2(x-.294,y);
  if(features.x>.5){
    vec2 a=vec2(uvw.x-sign(uvw.x)*.294,y)-vec2(0.,.006);
    float d=length(a);
    vec3 eyeball=mix(vec3(.62,.51,.44),vec3(.026,.012,.009),1.-smoothstep(.052,.059,d));
    eyeball+=vec3(.09,.042,.015)*gauss(vec2((d-.041)/.009,0.))*smoothstep(.0,.04,-y);
    eyeball*=.25+.75*smoothstep(.023,.029,d);
    return eyeball*(.9-.5*smoothstep(.0,.05,y))+vec3(.9)*gauss((a-vec2(.017,.019))/.010);
  }
  float n=grain(floor(uvw.xy*355.));
  vec3 tint=mix(vec3(.56,.25,.146),vec3(.87,.493,.307),action.x);
  tint*=.96+n*.08;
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
  float brow=.171+.28*eye.x-2.8*pow(max(0.,eye.x-.026),2.)+female*.024;
  float width=(.028-.007*female)*clamp(1.-eye.x*2.3,.4,1.23);
  float strand=.009*(n-.5)+.004*sin(x*310.-y*70.);
  float mask=(1.-smoothstep(.68,1.23,abs(y-brow+strand)/width))*smoothstep(.097,.153,x)*(1.-smoothstep(.41,.51,x));
  tint=mix(tint,vec3(.017,.009,.008)*(.6+n),mask*.96);
  float lip=y+.727-.126*x;
  float vermilion=gauss(vec2(pow(x/.229,3.),lip/.09));
  tint=mix(tint,vec3(.525,.099,.074),vermilion*(.65+.35*female));
  tint*=1.-.82*gauss(vec2(x/.213,lip/.009));
  tint*=1.-vermilion*.91*(1.-smoothstep(.185,.245,z+x*x));
  float stubble=gauss(vec2(x/.55,(y+.954)/.222))+.7*gauss(vec2(x/.24,(y+.588)/.059));
  tint*=1.-stubble*(.2+.4*age)*(.28+n)*(1.-female);
  tint*=1.-age*.26*gauss(vec2((x-.166+.53*(y+.447))/.022,(y+.578)/.193));
  return tint;
 }
 ` +
    shader.fragmentShader.replace(
      '#include <color_fragment>',
      `
 #include <color_fragment>
 diffuseColor.rgb*=skin();
 `,
    )
}
