import { decodeBytes } from './bytes.js'
import * as T from 'three'
import { unzlibSync } from 'three/addons/libs/fflate.module.js'
import { actorTextures } from './actorTextures.js'
import heads from './faceStreams.js'

// Each character ships with an independent rest surface and expression
// channels. Only the names and the units of the animation channels agree.
export function visage(name) {
  const [count, n, channels, data] = heads[name]
  const bytes = unzlibSync(decodeBytes(data))
  const words = new Int16Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 2)
  const g = new T.BufferGeometry()
  g.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer, bytes.byteOffset, n), 1))
  let at = n
  for (const [attr, size, scale] of channels) {
    const values = new Float32Array(size * count)
    for (let j = 0; j < size; j++) {
      let v = 0
      for (let k = 0; k < count; k++) {
        v = ((v + words[at++]) << 16) >> 16
        values[k * size + j] = v / scale
      }
    }
    g.setAttribute(attr, new T.BufferAttribute(values, size))
  }
  // Both UVs are otherwise zero except on Dan's blended portrait.
  // Encode facial hair density per actor without another vertex stream.
  const beard = { visageSilver: 0.84, visageMature: 0.54, visageLean: 0.28 }[name]
  if (beard) for (let i = 0; i < count; i++) g.attributes.uv.setX(i, -beard)
  g.computeVertexNormals()
  return g
}
export const skinMaterial = new T.MeshPhongMaterial({
  vertexColors: true,
  specular: 0x1d1613,
  shininess: 21,
})
skinMaterial.onBeforeCompile = (shader) => {
  const maps = actorTextures()
  for (const name of ['reliefMap', 'castMap', 'pores', 'complexion', 'fibres'])
    shader.uniforms[name] = { value: maps[name] }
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
  float lips3D=floor(signal.r/65536.);
  float spread=mod(lips3D,8.)/7.,advance=floor(lips3D/8.)/3.;
  signal.r=mod(signal.r,65536.);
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
  action=vec4(.31+.115*mod(packedFace,4.),shut,look*.57+low.x*1.55,high.x);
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
  float restLid=clamp(.078+.045*low.y+.041*high.x+squint-.06*high.y,.016,.27);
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
  transformed.x+=sign(rest.x)*corners*(.0038*jaw-.0016*floor(pucker)+.0038*spread);
  transformed.z+=advance*aroundMouth*.0035;
  transformed.y+=spread*corners*.0015;
  transformed.y+=high.x*lid*(1.-shut)*.0007;
 `,
    )
  shader.fragmentShader =
    vars +
    `
 uniform sampler2D pores,complexion,castMap,reliefMap,fibres;
 float gauss(vec2 v){return exp(-dot(v,v));}
 float grain(vec2 p){vec3 h=fract(p.xyx*.1031); h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);}
 vec3 skin(vec3 viewDirection){
  float x=abs(uvw.x),y=uvw.y,z=uvw.z;
  vec2 eye=vec2(x-.294,y);
  if(features.x>.5){
    vec2 a=vec2(uvw.x-sign(uvw.x)*.294,y)-vec2(.010*action.z-.0021*sign(uvw.x),-.001+.009*action.w);
    float d=length(a);
    vec3 white=mix(vec3(.445,.409,.39),vec3(.32,.168,.132),smoothstep(.065,.131,abs(a.x)));
    float fibre=cos(atan(a.y,a.x)*44.+sin(d*215.));
    vec3 iris=vec3(.071,.033,.015)*(.91+.23*fibre);
    iris*=.2+.8*smoothstep(.022,.030,d);
    iris*=1.-.8*smoothstep(.042,.055,d);
    iris+=vec3(.049,.031,.022)*gauss((a+vec2(.01,.036))/.021);
    // Read the iris from the same actor as the surrounding eyelids.
    // Only sample the interior disc, never drag a photographed lid with gaze.
    vec3 pigment=texture2D(castMap,features.yz+clamp(a,vec2(-.054),vec2(.054))*vec2(.112,.132)).rgb;
    vec3 amber=pow(max(pigment,vec3(.005)),vec3(2.05));
    iris=mix(iris,amber,.68*step(2.,float(textureSize(castMap,0).x))*(1.-smoothstep(.037,.052,d)));
    vec3 sclera=mix(iris,white,smoothstep(.049,.057,d));
    sclera*=1.-.32*smoothstep(.065,.12,abs(eye.x));
    float shadow=1.-.73*smoothstep(-.039,.037,y);
    // Corneal reflection moves with the viewer, unlike the iris.
    vec2 glint=vec2(-.016,.014)+viewDirection.xy*.019;
    float size=.006+min(.008,fwidth(d)*.19);
    float tear=gauss(vec2(eye.x/.105,(y+.037-.17*eye.x*eye.x)/.004));
    return sclera*shadow+vec3(1.,.93,.8)*gauss((a-glint)/size)+vec3(.22,.29,.37)*gauss((a+glint*.92)/.007)+vec3(.086)*tear;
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
  vec3 paint=pow(max(sampleColor,vec3(.001)),vec3(1.98))*vec3(1.025,1.04,1.077);
  float front=smoothstep(-.33,.071,z);
  float sides=1.-smoothstep(.419,.775,x);
  float coverage=sides*front*(1.-smoothstep(.54,.731,y))*smoothstep(-1.202,-1.049,y);
  // Keep the underlying skin visible while the atlas downloads or if it fails.
  coverage*=step(2.,float(textureSize(castMap,0).x));
  float lid=.021-.026*pow(min(1.,abs(eye.x)/.14),2.)+.08*eye.x;
  float lash=gauss(vec2(pow(abs(eye.x)/.142,4.),(y-lid)/.012));
  float lip=y+.725-.086*x;
  float mouth=gauss(vec2(pow(x/.229,4.),lip/.083));
  // Never sample a neighbouring portrait, even with texture minification.
  tint*=mix(vec3(1.),clamp(scan/vec3(.78,.606,.535),.60,1.26),reliefUV.z*.56);
  tint*=.87+.13*front;
  paint*=vec3(.94,.903,.865)+.18*action.x;
  // Carry scan contrast across the transition at the temples.
  vec3 localContrast=clamp(scan/vec3(.78,.606,.535),.76,1.20);
  paint*=mix(vec3(1.),localContrast,reliefUV.z*.46);
  tint=mix(tint,paint,coverage*.985);
  tint *= 1. - .26*smoothstep(.22,.61,y);
  float temple=smoothstep(.47,.71,x);
  float root=smoothstep(.52,.779,y+temple*.445+.047*n);
  tint*=1.-.71*root;
  // Preserve the portrait's individual hairline at the temples.
  float roots=smoothstep(.34,.745,y+.48*temple)*smoothstep(-.39,.04,z);
  float capMask=(1.-smoothstep(.28,.56,sampleColor.g))*roots;
  tint=mix(tint,paint,min(.97,capMask+.23*roots)*step(2.,float(textureSize(castMap,0).x)));
  // Warm the helix, darken the recessed bowl and the fold below the earlobe.
  float ear=smoothstep(.658,.771,x)*gauss((uvw.yz-vec2(-.19,-.57))/vec2(.34,.36));
  float bowl=gauss((uvw.yz-vec2(-.19,-.58))/vec2(.168,.122));
  tint*=vec3(1.+.04*ear,1.-.16*ear,1.-.2*ear)*(1.-.54*bowl*ear);
  // Anchor the profile to the ear canal. Leave the eyes, mouth and
  // animated jaw on their own portrait UVs.
  vec2 profile=vec2(.466,.435)+vec2(-.346,.322)*(uvw.zy+vec2(.57,.19));
  vec3 relief=texture2D(reliefMap,vec2(0.,.5)+.5*clamp(profile,.08,.92)).rgb-.5;
  float mask=smoothstep(.39,.696,x)*smoothstep(-1.,-.64,y)*(1.-smoothstep(.25,.51,y))
    *smoothstep(-1.35,-1.1,z)*(1.-smoothstep(-.17,.09,z));
  mask*=step(2.,float(textureSize(reliefMap,0).x));
  tint*=1.+mask*clamp((2.4*relief.r+.36*relief.b+.14*relief.g)*(.64+.68*ear),-.64,.38);
  tint *= 1. - .18*smoothstep(.47,.76,x)*smoothstep(-.72,.23,y);
  tint *= 1. - .31*smoothstep(.9,1.32,-y)*smoothstep(-.13,.02,-z);
  tint *= 1. - .15*gauss(vec2(eye.x/.16,(eye.y-.054)/.042));
  tint*=1.-lash*.62;
  tint*=1.-.22*gauss(eye/vec2(.204,.071));
  tint*=1.-.4*gauss((vec2(x,y)-vec2(.095,-.468))/vec2(.039,.023));
  tint*=1.-mouth*.53*(1.-smoothstep(.19,.25,z+x*x));
  tint*=1.-.12*gauss(vec2(x/.201,lip/.013));
  tint*=1.-.175*smoothstep(.34,.80,y);
  float throat=smoothstep(.81,1.18,-y)*(1.-smoothstep(-.16,.15,z));
  // The neck receives reflected light from the collar below the jaw.
  float band=gauss(vec2((x-.16-.38*(y+1.42))/.108,(y+1.34)/.33));
  tint*=1.-(.21-.14*band)*throat;
  // Contact shadow below the jaw and over the neck's two lateral planes.
  float submental=smoothstep(.65,1.,-y-.36*smoothstep(-.39,.06,z));
  tint*=1.-.29*submental*(1.-.53*smoothstep(1.16,1.53,-y));
  // Register the beard at the corners of the mouth. Sample only the
  // high-frequency luminance, with a bare strip over the moving lips.
  if(accentUV.x<0. && textureSize(fibres,0).x>1){
    vec2 beardUV=vec2(.488+uvw.x*.58,.605+lip*.52);
    vec3 filaments=texture2D(fibres,.5+.5*clamp(beardUV,.06,.94)).rgb-.5;
    float jawBand=smoothstep(.46,.63,-y+.28*x)*(1.-smoothstep(1.,1.22,-y));
    float cutout=smoothstep(.067,.127,abs(lip)+.73*max(0.,x-.17));
    float density=jawBand*cutout*(1.-smoothstep(.49,.653,x))*front*(-accentUV.x);
    tint*=1.+density*clamp(1.85*filaments.r-.254,-.72,.39);
    tint.b+=.011*density;
  }
  // Warm cheek and ear blood flow, with finer detail fading at street scale.
  float flesh=gauss((vec2(x,y)-vec2(.39,-.34))/vec2(.23,.21));
  tint*=vec3(1.+.043*flesh,1.-.021*flesh,1.-.018*flesh);
  tint*=1.+(n-.5)*.087*(1.-smoothstep(.01,.05,fwidth(y)));
  if(front<.01){
   float nape=smoothstep(-.77,-.515,y-.067*n-.32*x*x)*(1.-smoothstep(-1.23,-.89,z));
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
     vec3 fill=diffuseColor.rgb*vec3(.97,.92,.93);
     outgoingLight=mix(outgoingLight,fill,.239)+fill*vec3(.15,.064,.036)*edge*edge;
     vec3 wrap=mix(vec3(.036,.068,.10),vec3(.30,.082,.026),smoothstep(-.44,.62,normal.x));
     outgoingLight+=wrap*edge*edge*smoothstep(-.86,.05,normal.y);
   }
   else outgoingLight+=diffuseColor.rgb*.16;
   #include <opaque_fragment>
   `,
      )
      .replace(
        '#include <color_fragment>',
        `
 #include <color_fragment>
 diffuseColor.rgb*=skin(normalize(vViewPosition));
 `,
      )
}
