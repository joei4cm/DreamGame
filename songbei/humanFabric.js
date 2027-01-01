import { Vector2 } from 'three'
export const garmentWeather = new Vector2()
import { actorTextures } from './actorTextures.js'
// Woven yarn in rest space. Derivative cutoff prevents the thread pattern from
// shimmering when seen from a moving car. Scale stays fixed at every zoom.
export function tailor(material, shapes) {
  for (const [key, g] of Object.entries(shapes)) {
    if (key.startsWith('visage')) continue
    const kind =
      key.startsWith('lapel') || key === 'collar' || key === 'visor' || key === 'flatCap'
        ? 7
        : key === 'knitCuff' ||
            key === 'driverRib' ||
            key === 'knitCap' ||
            key === 'muffler' ||
            key === 'scarfTail' ||
            key === 'innerShirt'
          ? 1
          : key === 'shawl'
            ? 6
            : key === 'furTrim' || key === 'furCap' || key.startsWith('shearling')
              ? 2
              : key.endsWith('Hair')
                ? 3
                : key === 'overcoat' || key === 'parka' || key === 'armor' || key.startsWith('strap')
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
    s.uniforms.garmentWeather = { value: garmentWeather }
    s.uniforms.reliefMap = { value: actorTextures().reliefMap }
    s.uniforms.fibres = { value: actorTextures().fibres }
    s.uniforms.weave = { value: actorTextures().weave }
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
  uniform sampler2D weave, reliefMap, fibres;
  uniform vec2 garmentWeather;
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
   if(fur && flow<7.)v*=vec3(.175,.10,.18);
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
  // Scan relief uses the rest positions, so a dart stays attached
  // to the same spot on the sleeve while a character reaches or turns.
  bool sleeve=abs(fabric-5.)<.4;
  bool chest=abs(fabric-4.)<.4;
  bool locks=abs(fabric-3.)<.4;
  vec2 panel=vec2(.5+garment.x*1.88,(garment.y-.81)*1.54);
  float frontToBack=smoothstep(-.072,.072,garment.z);
  if(sleeve){
    panel=vec2(.37+.32*garment.x+.19*garment.z+.06*sin(flow),.5+.378*garment.y);
    frontToBack=0.;
  }
  if(locks){
    panel=vec2(.611-2.01*(garment.z+.013)+.35*garment.x,.47+2.07*(garment.y-1.6));
    frontToBack=0.;
  }
  vec2 du=dFdx(panel),dv=dFdy(panel);
  if((sleeve||chest||locks)&&textureSize(reliefMap,0).x>1){
    vec2 at=.5*clamp(panel,vec2(.085,.11),vec2(.916,.862));
    vec3 relief=texture2D(reliefMap,at+vec2(.5,locks?.5:0.)).rgb;
    if(chest)relief=mix(relief,texture2D(reliefMap,at).rgb,frontToBack);
    relief-=.5;
    float w=locks?smoothstep(.03,.074,garment.x*sign(garment.x))*
      smoothstep(.49,.573,panel.y)*(1.-smoothstep(.762,.856,panel.y)):1.;
    if(chest) w*=smoothstep(.1,.2,panel.y)*(1.-smoothstep(.8,.9,panel.y));
    diffuseColor.rgb*=1.+w*clamp(relief.r*(locks?2.6:sleeve?2.1:3.08),-.5,.52);
    vec2 slope=vec2(dot(du,relief.gb),dot(dv,relief.gb));
    vec3 a=cross(weft,normal),b=cross(normal,warp);
    float scale=inversesqrt(max(1e-11,dot(a,a)*dot(du,du)+dot(b,b)*dot(dv,dv)));
    normal=normalize(normal+w*(locks?.77:sleeve?1.39:2.23)*scale*(a*slope.x+b*slope.y));
  }
  if(abs(fabric-3.)<.4){
    // The orthographic back projection follows the rest head rather than
    // the view. Fade at the ears and at the transition to the parting.
    if(textureSize(fibres,0).x>1){
      vec2 occiput=vec2(.5+garment.x*3.47,.5+(garment.y-1.65)*3.06);
      vec3 napeScan=texture2D(fibres,vec2(0.,.5)+.5*clamp(occiput,.12,.89)).rgb-.5;
      float coverage=smoothstep(.052,.104,-garment.z)*smoothstep(.18,.34,occiput.y)
        *(1.-smoothstep(.733,.85,occiput.y))*(1.-smoothstep(.191,.28,abs(occiput.x-.5)));
      diffuseColor.rgb*=1.+coverage*clamp(napeScan.x*3.,-.57,.68);
      // Use the existing tangent frame of the hair surface so light follows
      // the direction of the comb even when turning away from the camera.
      normal=normalize(normal+coverage*.51*(U*napeScan.y+V*napeScan.z)*inversesqrt(max(1e-12,max(dot(U,U),dot(V,V)))));
    }
    float rim=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
    diffuseColor.rgb+=vec3(.016,.015,.015)*rim*(.7+.3*cos(flow*.72));
  }
  `,
        )
        .replace(
          '#include <opaque_fragment>',
          `
  // Broad reflected light on twill. Keep occluded folds from clipping to black.
  if(abs(fabric-5.)<.4)outgoingLight=mix(outgoingLight,diffuseColor.rgb,.20);
  // Cool bounce from snow and an amber shop-window reflection. The hide
  // catches a broader highlight than the pile on the scarf or collar.
  float sheen=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
  float skyward=dot(normal,viewMatrix[1].xyz);
  float upper=smoothstep(-.3,.9,skyward);
  vec3 ice=mix(vec3(.067,.135,.176),vec3(.24,.105,.036),smoothstep(-.4,.65,normal.x));
  if(fabric>0.5) outgoingLight+=ice*sheen*(.38+1.06*upper);
  if(abs(fabric-3.)<.4){
    // Break the broad specular lobe of the underlying Phong material.
    float fibreEnd=pow(max(0.,normal.y*.7+normal.z*.67),9.);
    vec2 gradient=vec2(dFdx(flow),dFdy(flow));
    vec2 strand=normalize(vec2(-gradient.y,gradient.x)+vec2(.0001));
    float highlight=pow(max(0.,1.-abs(dot(strand,normalize(vViewPosition).xy+vec2(-.13,.32)))),7.);
    float nape=smoothstep(.026,.10,-garment.z)*(1.-smoothstep(1.536,1.624,garment.y));
    float comb=thread(garment.x*203.+garment.y*46.+garment.z*64.+1.3*sin(garment.y*74.));
    outgoingLight*=(.58+.16*upper)*(1.-.26*nape+.124*comb);
    highlight*=.86+.14*comb;
    outgoingLight+=mix(vec3(.029,.020,.013),vec3(.024,.034,.052),upper)*highlight*(.76+.24*thread(flow*1.23));
    outgoingLight+=vec3(.017,.016,.014)*fibreEnd;
  }
  if ((abs(flow-11.)<.1&&abs(fabric-4.)<.1)||(abs(flow-21.)<.1&&abs(fabric-5.)<.1)){
    float strip=1.-smoothstep(.0,.35,abs(normal.x+.46-normal.y*.28));
    outgoingLight+=vec3(.093,.083,.067)*strip*(.2+.8*upper);
  }
  if(fabric>.5){
    float up=smoothstep(.34,.93,skyward);
    float fleck=spun(floor(garment.xy*vec2(224.,239.) + garment.z*103.));
    float snowDetail=1.-smoothstep(.0018,.007,length(fwidth(garment)));
    float dust=garmentWeather.y*up*up*mix(.12,smoothstep(.78,.98,fleck),snowDetail);
    outgoingLight=mix(outgoingLight,vec3(.62,.74,.85),dust*.44);
    outgoingLight*=1.-garmentWeather.x*.21;
    outgoingLight+=vec3(.076,.122,.173)*garmentWeather.x*up*(sheen+.13+.33*fleck);
  }
  #include <opaque_fragment>
  `,
        )
        .replace(
          '#include <color_fragment>',
          `
  #include <color_fragment>
  float fibre=twill();
  diffuseColor.rgb*=fibre;
  // Panel keys 10..17 coats, 20..27 sleeves, 30..37 trousers.
  // Cut on the resting garment: piping follows the sleeve as the elbow bends.
  if(fabric>3.5 && fabric<5.5 && flow>=10. && flow<29.){
    vec3 q=garment;
    bool arm=flow>19.;
    float cut=flow-(arm?20.:10.);
    float ax=abs(q.x);
    if(abs(cut-2.)<.2){
      float y=arm?(q.y-.50+.06*q.z)*.34:q.y-1.29-.11*ax;
      float band=1.-smoothstep(.032,.038,abs(y));
      float binding=1.-smoothstep(.002,.007,abs(y+.019));
      vec3 canvas=mix(vec3(.49,.128,.027),vec3(.74,.56,.32),binding);
      diffuseColor.rgb=mix(diffuseColor.rgb,canvas*fibre*vColor.r/max(.005,vColor.r+.008),band*.85);
    }else if(abs(cut-1.)<.2){
      float hem=arm?(q.y+.77)*.35:q.y-.913;
      float seam=arm?abs(hem):abs(q.y-1.25-.39*ax);
      diffuseColor.rgb*=1.-.50*(1.-smoothstep(.002,.008,seam));
      diffuseColor.rgb+=vec3(.117,.064,.026)*(1.-smoothstep(.001,.005,abs(seam-.011)));
      if(hem<0.)diffuseColor.rgb*=.61+.16*thread(400.*q.x);
    }else if(!arm && cut<.2){
      float fold=q.y-1.27-.12*ax;
      diffuseColor.rgb*=1.+.15*smoothstep(.0,.016,fold)-.31*(1.-smoothstep(.0,.009,abs(fold)));
    }else if(!arm && cut<4.5){
      float dart=abs(ax-.123-.24*abs(q.y-1.028));
      diffuseColor.rgb*=1.-.35*(1.-smoothstep(.001,.006,dart));
      if(abs(cut-3.)<.2 && abs(q.y-1.014)<.034)diffuseColor.rgb*=.57;
    }else if(cut>4.5){
      float row=(arm?q.y*3.3:q.y*9.)+.33*ax;
      float pitch=abs(fract(row+.5)-.5);
      diffuseColor.rgb*=.89+.14*sin(3.14*pitch)-.35*(1.-smoothstep(.01,.09,pitch));
    }
  }
  if(abs(fabric-3.)<.4) {
    float glint=.5+.5*thread(flow*2.+sin(flow*.12));
    float lobe=pow(.5+.5*cos(garment.y*26.+garment.x*6.+garment.z*9.+.4*thread(flow*.048)),8.);
    diffuseColor.rgb+=vec3(.012,.011,.011)*(.14+lobe)*(.45+glint);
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
