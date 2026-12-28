import { TextureLoader, RepeatWrapping } from 'three'
let clothNormal
// Woven yarn in rest space. Derivative cutoff prevents the thread pattern from
// shimmering when seen from a moving car. Scale stays fixed at every zoom.
export function tailor(material, shapes) {
  for (const [key, g] of Object.entries(shapes)) {
    if (key.startsWith('visage')) continue
    const kind =
      key.startsWith('lapel') || key === 'collar' || key === 'visor' || key === 'flatCap'
        ? 7
        : key === 'knitCuff' ||
            key === 'knitCap' ||
            key === 'muffler' ||
            key === 'scarfTail' ||
            key === 'innerShirt'
          ? 1
          : key === 'shawl'
            ? 6
            : key === 'furTrim' || key === 'furCap'
              ? 2
              : key.endsWith('Hair')
                ? 3
                : key === 'overcoat' || key === 'parka'
                  ? 4
                  : key === 'sleeve' || key === 'trouser' || key.startsWith('denim')
                    ? 5
                    : 0
    const pos = g.attributes.position,
      stitch = g.attributes.color
    for (let i = 0; i < pos.count; i++) {
      // Store the fabric key alongside an achromatic baked occlusion.
      stitch.setY(i, kind)
    }
  }
  material.onBeforeCompile = (s) => {
    if (!clothNormal) {
      clothNormal = new TextureLoader().load('./twill.png')
      clothNormal.wrapS = clothNormal.wrapT = RepeatWrapping
    }
    s.uniforms.weave = { value: clothNormal }
    const vars = 'varying vec3 garment; varying float fabric; varying float flow;\n'
    s.vertexShader =
      vars +
      s.vertexShader.replace(
        '#include <color_vertex>',
        `
   #include <color_vertex>
   fabric=color.g;flow=color.b;
   vColor.rgb=vec3(color.r);
   #ifdef USE_INSTANCING_COLOR
   vColor.rgb*=instanceColor;
   #endif
   garment=position;
  `,
      )
    s.fragmentShader =
      vars +
      `
  uniform sampler2D weave;
  float spun(vec2 p){
   vec3 q=fract(p.xyx*vec3(.103,.113,.097));
   q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
  }
  float thread(float a){
   return cos(a)*clamp(1.5-.55*fwidth(a),0.,1.);
  }
  float twill(){
   vec3 v=garment;
   bool wool=abs(fabric-1.)<.4;
   bool fur=abs(fabric-2.)<.4;
   bool hair=abs(fabric-3.)<.4;
   bool coat=abs(fabric-4.)<.4;
   if(abs(fabric-5.)<.4)v*=vec3(.17,.45,.17);
   if(fur)v*=vec3(.175,.10,.18);
   vec2 uv=vec2(v.x+.57*v.z,v.y+.18*v.z);
   float grain=(spun(floor(uv*650.))-.5)*clamp(1.27-length(fwidth(uv))*80.,0.,1.);
   float wash=thread(v.x*72.+v.y*113.)*thread(v.y*43.-v.z*65.);
   float tone=.98+.065*wash+.23*grain;
   tone+=.044*thread((uv.x+uv.y)*1850.)+.042*thread((uv.x-uv.y)*1850.);
   if(wool || abs(fabric-6.)<.4){
    float rib=uv.x*830.+2.*sin(uv.y*67.)+.7*sin(uv.x*46.);
    tone+=.14*thread(rib)+.09*thread(uv.y*1330.+sin(rib))+.16*grain;
   }
   if(fur)tone+=.74*grain+.23*thread(uv.x*2050.+sin(uv.y*135.)*2.)+.17*wash;
   if(hair){
    float strands=flow*1.83+sin(flow*.21)*1.17;
    tone+=.25*thread(strands)+.14*thread(strands*2.74);
    float arc=garment.y*38.+garment.z*14.+garment.x*4.+sin(flow*.066)*.32;
    float glimmer=pow(.5+.5*cos(arc),5.);
    tone*=.97+.44*glimmer+.12*thread(flow*.39);

    // flow is painted across the mesh, not projected from the camera.
    tone+=.39*thread(2.75*flow+sin(flow*1.3))+.27*thread(flow*1.18)+.25*grain;
   }
   if(fabric>6.5 || coat){
     float direction=mod(floor(uv.x*114.),2.)*2.-1.;
     tone*=1.+.092*thread(uv.x*1020.+uv.y*734.*direction)+.12*grain;
   }
   if(fabric>6.5){
     float seam=1.-smoothstep(.018,.054,abs(flow-.89));
     tone*=1.-.29*seam+.42*seam*smoothstep(.2,.43,thread(v.y*890.+v.x*108.+v.z*602.));
     tone*=1.-.27*smoothstep(.94,1.,flow);
   }
   if(coat){
    float yoke=v.y-1.318+.18*abs(v.x);
    float stitch=smoothstep(-.4,.0,thread(v.x*1110.));
    float seam=abs(yoke);
    float run=abs(v.z)<.14?.0:1.;
    if(v.z<0.){
     float crease=abs(v.x)-.087+.018*sin(v.y*27.+v.x*3.);
     tone*=1.-.13*exp(-1800.*crease*crease)*smoothstep(.9,1.2,v.y);
     float vent=abs(v.x+.004*sin(15.*v.y));
     tone*=1.-.32*(1.-smoothstep(.001,.004,vent));
     tone*=1.-.37*(1.-smoothstep(.001,.006,seam));
     tone+=.27*(1.-smoothstep(.001,.003,abs(yoke-.005)))*stitch;
    }
    // Folded winter shoulder seam, stitch holes and faded elbows.
    float shoulder=abs(v.y-1.36+.23*abs(v.x)+.008*sin(15.*v.z));
    tone*=1.-.18*(1.-smoothstep(.002,.008,shoulder));
    tone+=.132*(1.-smoothstep(.001,.004,abs(shoulder-.009)))*stitch;
    float dart=abs(abs(v.x)-.142+.018*cos(v.y*12.));
    tone*=1.-run*.22*(1.-smoothstep(.001,.004,dart));
   }
   if(abs(fabric-5.)<.4){
     float crease=abs(garment.y+.29+.026*sin(garment.z*7.));
     tone+=.105*exp(-40.*crease*crease);
     tone*=1.-.19*(1.-smoothstep(.002,.009,crease));
   }
   return max(.18,tone);
  }
  ` +
      s.fragmentShader
        .replace(
          '#include <normal_fragment_maps>',
          `
  #include <normal_fragment_maps>
  // Microsoft's technical cloth, CC0. Orient the normal along the garment,
  // including mirrored sleeves. Finer yarn averages out at street distance.
  vec3 localP=garment*(abs(fabric-5.)<.4?vec3(.17,.45,.17):vec3(1.));
  vec2 clothUV=vec2(localP.x+.59*localP.z,localP.y-.21*localP.z)*6.;
  vec3 warp=dFdx(-vViewPosition),weft=dFdy(-vViewPosition);
  vec2 u=dFdx(clothUV),v=dFdy(clothUV);
  vec3 U=cross(weft,normal)*u.x+cross(normal,warp)*v.x;
  vec3 V=cross(weft,normal)*u.y+cross(normal,warp)*v.y;
  if(fabric>3.5 && textureSize(weave,0).x>1){
    vec2 n=textureGrad(weave,clothUV,u,v).xy*2.-1.;
    normal=normalize(normal+.58*(U*n.x+V*n.y)*inversesqrt(max(1e-12,max(dot(U,U),dot(V,V)))));
  }
  if(abs(fabric-3.)<.4){
    float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
    diffuseColor.rgb+=vec3(.034,.028,.023)*rim*(.7+.3*cos(flow*.72));
  }
  `,
        )
        .replace(
          '#include <opaque_fragment>',
          `
  // Broad reflected light on twill. Keep occluded folds from clipping to black.
  if(abs(fabric-5.)<.4)outgoingLight=mix(outgoingLight,diffuseColor.rgb,.20);
  #include <opaque_fragment>
  `,
        )
        .replace(
          '#include <color_fragment>',
          `
  #include <color_fragment>
  diffuseColor.rgb*=twill();
  if(abs(fabric-3.)<.4) {
    float glint=.5+.5*thread(flow*2.+sin(flow*.12));
    float lobe=pow(.5+.5*cos(garment.y*26.+garment.x*6.+garment.z*9.+.4*thread(flow*.048)),8.);
    diffuseColor.rgb+=vec3(.016,.014,.014)*(.19+lobe)*(.45+glint);
  }
  if(abs(fabric-6.)<.4){
    float line = flow * 18.;
    float warp = garment.x*121. + flow*2.;
    float crossing = .5+.5*cos(warp);
    float weft = pow(.5+.5*cos(line),4.);
    float trim = 1. - smoothstep(.0,.22,abs(cos(line+2.2)));
    diffuseColor.rgb*=1.-.33*crossing-.46*weft;
    diffuseColor.rgb+=vec3(.13,.103,.077)*trim*(.58+.42*crossing);
  }
  `,
        )
  }
}
