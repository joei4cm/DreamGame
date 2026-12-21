import * as T from 'three'
import { wind } from './materials.js'
// View-facing turbulent fire and rising smoke, drawn in linear colour.
const vertexShader = `
varying vec2 st;
void main(){
 st=uv;
 vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.);
 v.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
 gl_Position=projectionMatrix*v;
}`
const fragmentShader = `
varying vec2 st;
uniform float time,phase,heat;
float hash(vec2 p){return fract(sin(dot(p,vec2(27.13,86.51)))*1467.131);}
float noise(vec2 p){
 vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 return mix(mix(hash(a),hash(a+vec2(1.,0.)),b.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),b.x),b.y);
}
void main(){
 float t=time+phase;
 vec2 p=st*vec2(4.,5.)-vec2(0.,t*2.6);
 float n=noise(p)*.54+noise(p*2.3)*.29+noise(p*4.8)*.17;
 vec2 a=st-vec2(.5,.158);
 a.x+=.116*sin(9.*st.y-t*3.)*st.y+.17*(n-.5);
 float v=1.-length(a*vec2(2.44,1.47))+.85*(n-.5);
 float edge=smoothstep(0.,.16,st.y)*(1.-smoothstep(.73,1.,st.y));
 vec3 color=mix(vec3(.047,.038,.041),vec3(1.03,.093,.001),smoothstep(.21,.32,v));
 color=mix(color,vec3(2.01,1.1,.053),smoothstep(.41,.81,v));
 color+=smoothstep(.82,1.,v)*vec3(1.2,.98,.73);
 gl_FragColor=vec4(color*heat,edge*smoothstep(.0,.42,v));
 #include <colorspace_fragment>
}`
export function fire(parent, x, y, z, size) {
  const mat = new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    uniforms: { time: wind, phase: { value: x + z }, heat: { value: 1 } },
  })
  const flame = new T.Mesh(new T.PlaneGeometry(1, 1), mat)
  flame.position.set(x, y + size * 0.39, z)
  flame.scale.set(size * 0.59, size, 1)
  parent.add(flame)
  return flame
}
