import * as T from 'three'
import { wind, gust, rainfall } from './materials.js'
export const lightSky = { value: new T.Color(0xffdfa7) }
// Shore depth is sampled once from the same elevation field used by collisions.
export function river(c, ground) {
  const geo = new T.PlaneGeometry(80, c === 5 || c === 7 ? 153 : c === 0 ? 26 : 29, 100, 136)
  geo.rotateX(-Math.PI / 2)
  const x = c === 7 ? 47 : 0,
    y = c === 5 ? -1.03 : -0.196
  const pos = geo.attributes.position,
    depth = []
  for (let i = 0; i < pos.count; i++) depth.push(y - ground(c, pos.getX(i) + x, 52 - pos.getZ(i)))
  geo.setAttribute('depthBank', new T.Float32BufferAttribute(depth, 1))
  const shader = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      time: wind,
      gust,
      rain: rainfall,
      horizon: lightSky,
      lava: { value: c === 5 ? 1 : 0 },
      tint: { value: new T.Color(c === 0 ? 0x514636 : 0x175962) },
    },
    vertexShader: `
   attribute float depthBank;
   uniform float time,gust;
   varying vec3 wp;
   varying float shore;
   void main(){
    wp=(modelMatrix*vec4(position,1.)).xyz;
    float amp=.016+.009*gust;
    float wave=sin(wp.x*1.4+wp.z+time*1.76)+sin(wp.z*3.-time*1.37);
    wp.y+=amp*wave;
    shore=depthBank+amp*wave;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,
    fragmentShader: `
   varying vec3 wp;
   varying float shore;
   uniform vec3 tint,horizon;
   uniform float time,gust,rain,lava;
   float hash(vec2 v){return fract(sin(dot(v,vec2(25.61,93.32)))*17284.);}
   void main(){
    vec2 p=wp.xz;
    vec3 V=normalize(cameraPosition-wp);
    float crosswind=sin(.61*p.x-1.13*p.y+time*.96)+cos(.89*p.x+.54*p.y-time*1.3);
    float a=sin(2.73*p.x+1.12*p.y+time*2.03+crosswind);
    float b=.62*cos(3.12*p.y-time*1.54+a*.87+crosswind*1.8)+.38*sin(4.17*p.x-6.6*p.y+time*2.41);
    vec2 ripples=.022*vec2(cos(p.x*9.1+p.y*3.7+time*4.+b),sin(p.y*12.6-time*3.1-a));
    vec2 drop=fract(p*2.6)-.5;
    float age=fract(hash(floor(p*2.6))+time*1.84);
    float ripple=exp(-abs(length(drop)-.46*age)*58.)*(1.-age)*rain;
    vec2 slope=vec2(a*.05,b*.086)+ripples*(1.+gust)+ripple*drop*1.5;
    vec3 N=normalize(vec3(slope.x,1.,slope.y));
    float fresnel=.06+.92*pow(1.-max(dot(N,V),0.),4.);
    vec3 R=reflect(-V,N);
    float sheen=pow(max(dot(R,normalize(vec3(-31.,26.,-38.))),0.),165.);
    float froth=(1.-smoothstep(.015,.198,shore+.033*a+.045*b))*(.5+.5*a*b);
    vec3 shallow=mix(tint*1.45,tint*.37,smoothstep(.0,.84,shore));
    vec3 sky=mix(horizon,vec3(.089,.19,.31)*horizon,smoothstep(.03,.81,R.y));
    vec3 col=mix(shallow*(.15+horizon*.89),sky,fresnel)+horizon*(froth*.71+sheen*2.7+.23*ripple);
    if(lava>.5)col=mix(vec3(.079,.013,.011),vec3(2.1,.24,.014),smoothstep(.21,1.,a*b+.4*abs(b)));
    gl_FragColor=vec4(col,mix(.66,.986,clamp(shore+fresnel+froth+lava,0.,1.)));
    #include <colorspace_fragment>
   }`,
  })
  const sheet = new T.Mesh(geo, shader)
  sheet.position.set(x, y, -52)
  return sheet
}
