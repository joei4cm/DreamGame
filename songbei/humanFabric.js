// Woven yarn in rest space. Derivative cutoff prevents the thread pattern from
// shimmering when seen from a moving car. Scale stays fixed at every zoom.
export function tailor(material, shapes) {
  for (const [key, g] of Object.entries(shapes)) {
    if (key.startsWith('visage')) continue
    const kind =
      key === 'muffler' || key === 'scarfTail'
        ? 1
        : key === 'furTrim' || key === 'furCap'
          ? 2
          : key.endsWith('Hair')
            ? 3
            : key === 'overcoat'
              ? 4
              : key === 'sleeve' || key === 'trouser'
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
    const vars = 'varying vec3 garment; varying float fabric;\n'
    s.vertexShader =
      vars +
      s.vertexShader.replace(
        '#include <color_vertex>',
        `
   #include <color_vertex>
   fabric=color.g;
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
   if(fabric>4.5)v*=vec3(.17,.45,.17);
   if(fur)v*=vec3(.175,.10,.18);
   vec2 uv=vec2(v.x+.57*v.z,v.y+.18*v.z);
   float grain=(spun(floor(uv*650.))-.5)*clamp(1.27-length(fwidth(uv))*80.,0.,1.);
   float wash=thread(v.x*72.+v.y*113.)*thread(v.y*43.-v.z*65.);
   float tone=.98+.065*wash+.23*grain;
   tone+=.044*thread((uv.x+uv.y)*1850.)+.042*thread((uv.x-uv.y)*1850.);
   if(wool){
    float rib=uv.x*830.+2.*sin(uv.y*67.)+.7*sin(uv.x*46.);
    tone+=.14*thread(rib)+.09*thread(uv.y*1330.+sin(rib))+.16*grain;
   }
   if(fur)tone+=.74*grain+.23*thread(uv.x*2050.+sin(uv.y*135.)*2.)+.17*wash;
   if(hair){
    float flow=atan(v.x,v.z+.014)+v.y*2.6;
    tone+=.56*thread(280.*flow+4.*sin(11.*flow))+.41*grain+.27*thread(107.*flow);
   }
   if(coat){
    float yoke=v.y-1.318+.18*abs(v.x);
    float stitch=smoothstep(-.4,.0,thread(v.x*1110.));
    float seam=abs(yoke);
    float run=abs(v.z)<.14?.0:1.;
    if(v.z<0.){
     tone*=1.-.37*(1.-smoothstep(.001,.006,seam));
     tone+=.27*(1.-smoothstep(.001,.003,abs(yoke-.005)))*stitch;
    }
    float dart=abs(abs(v.x)-.142+.018*cos(v.y*12.));
    tone*=1.-run*.22*(1.-smoothstep(.001,.004,dart));
   }
   return max(.18,tone);
  }
  ` +
      s.fragmentShader.replace(
        '#include <color_fragment>',
        `
  #include <color_fragment>
  diffuseColor.rgb*=twill();
  `,
      )
  }
}
