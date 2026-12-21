import * as T from 'three'

// UV here is the board's chart space, with (0,0) at the top left.
export function ocean() {
  const uniforms = {
    seconds: { value: 0 },
    hour: { value: 0 },
    styleId: { value: 0 },
    islands: { value: [0, 1, 2, 3].map(() => new T.Vector3()) },
    ratio: { value: 1 },
    tall: { value: false },
    boats: { value: [0, 1, 2].map(() => new T.Vector4()) },
  }
  const material = new T.ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec2 chart;
      void main(){
        chart=vec2(uv.x,1.-uv.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader: `
      varying vec2 chart;
      uniform float seconds,ratio,hour,styleId;
      uniform vec3 islands[4];
      uniform bool tall;
      uniform vec4 boats[3];
      float hash(vec2 p){
        vec3 h=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        h+=dot(h,h.yzx+33.33);
        return fract((h.x+h.y)*h.z);
      }
      float noise(vec2 v){
        vec2 i=floor(v),f=fract(v);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                   mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);
      }
      void main(){
        vec2 p=chart*vec2(ratio,1.);
        float t=seconds*.53;
        // Two crossing wave trains. Warp the small ripples around the tidal shelf.
        float swell=noise(p*vec2(5.,19.)+vec2(t*.167,-t*.18));
        float sand=noise(p*9.)*.38+noise(p*22.)*.114;
        vec2 tide=p+vec2(.006*swell,.014*swell);
        float coast=tall?chart.y:1.-chart.x;
        float shoal=1.-smoothstep(.035,.36,coast+sand*.25);
        float wave=noise(tide*vec2(24.,135.)+vec2(t*.5,-t*.43))*.694+noise(tide*vec2(96.,355.)-vec2(t,-t*.44))*.399;
        float depth=clamp(shoal+sand+.19*sin(p.x*10.+p.y*4.),0.,1.);
        vec3 col=mix(vec3(.003,.067,.128),vec3(.026,.46,.386),depth);
        col=mix(col,vec3(.153,.612,.522),smoothstep(.37,.88,swell)*.215);
        float sunline=abs(tide.x/ratio-.243-.178*p.y-.106*(swell-.5));
        float shaft=1.-smoothstep(.0,.174,sunline);
        float caustic=sin(tide.x*48.+swell*17.+t*.5)*cos(83.*tide.y+swell*16.);
        col+=vec3(.019,.076,.064)*smoothstep(.7,1.,caustic)*depth;
        col*=mix(vec3(1.),vec3(.785,.475,.565),hour);
        col+=vec3(.94,.557,.209)*shaft*(.07+hour*.17)*(.1+wave)*(1.-chart.y*.536);
        col+=vec3(1.,.89,.594)*shaft*smoothstep(.683,.881,wave);
        col*=.84+wave*.39;
        float fringe=sin(119.*coast+wave*3.+t*4.);
        col+=vec3(.18,.32,.27)*shoal*smoothstep(.79,.99,fringe);
        col+=vec3(.41,.52,.411)*smoothstep(.784,.981,wave)*(.48+depth);

        if(styleId==1.){
          // Moonlight breaks on one side of the bay, warm night-market
          // reflections scatter down the opposite bank.
          col=mix(vec3(.002,.007,.041),vec3(.041,.077,.195),depth*.82+wave*.21);
          col+=vec3(.17,.35,.68)*shaft*(.071+smoothstep(.56,.88,wave));
          float along=tall?chart.x:chart.y;
          float bands=cos((along+.014*swell+.021*wave)*109.);
          float glow=exp(-13.*max(0.,coast-.08))*(.26+wave)*(1.+.45*bands);
          col+=vec3(.833,.116,.041)*glow;
          col+=vec3(1.,.498,.088)*glow*smoothstep(.52,.78,wave);
          col+=vec3(.19,.46,.9)*smoothstep(.84,.96,wave);
        }else if(styleId==2.){
          // Sunlit translucent shoals over sand and reef. Tidal caustics
          // are locked to the sea bed while the highlights move with the waves.
          float shelf=clamp(depth+sand*.38+.15*sin(swell*7.2),0.,1.);
          col=mix(vec3(.005,.137,.222),vec3(.018,.68,.483),shelf);
          col=mix(col,vec3(.52,.863,.55),smoothstep(.72,1.,shelf)*.81);
          float rings=abs(sin(105.*p.x+swell*16.+t*1.24)+cos(131.*p.y+swell*12.-t*.73));
          col+=vec3(.113,.231,.125)*shelf*(1.-smoothstep(.019,.172,rings));
          col+=vec3(.81,.86,.61)*shaft*smoothstep(.56,.919,wave);
          col+=vec3(.475,.723,.532)*smoothstep(.762,.93,wave);
          col*=.876+wave*.291;
        }
        for(int i=0;i<4;i++){
          vec3 island=islands[i];
          vec2 at=(p-island.xy*vec2(ratio,1.))/island.z;
          if(abs(at.x)<2.13&&abs(at.y)<2.13){
            if(styleId==1.)col+=vec3(.985,.311,.043)*exp(-1.53*dot(at,at))*(.33+wave);
            float radius=length(at*vec2(.804,1.323));
            col*=.39+.61*smoothstep(.77,1.47,radius);
            float foam=abs(radius-1.16+.134*wave);
            col+=vec3(.318,.55,.466)*wave*(1.-smoothstep(.014,.194,foam));
          }
        }
        for(int i=0;i<3;i++){
          vec4 boat=boats[i];
          vec2 d=(p-boat.xy*vec2(ratio,1.))/max(.001,boat.z);
          if(tall)d=vec2(-d.y,d.x);
          if(abs(d.x)>1.7||abs(d.y)>.731)continue;
          if(styleId==1.){
            vec2 lamp=(d+vec2(.304,-.137))*vec2(6.7,3.1);
            col+=vec3(.844,.235,.059)*exp(-dot(lamp,lamp))*(.35+wave);
          }
          float radius=length((d-vec2(.026,-.023))*vec2(1.,2.52));
          col*=.306+.694*smoothstep(.34,.852,radius);
          // A vertically broken reflection along the lee rail.
          vec2 below=d+vec2(.02*(wave-.52),.103);
          float side=length(below*vec2(1.,1.71));
          col=mix(col,vec3(.257,.102,.027),max(0.,.435-side)*wave);
          float wake=abs(abs(d.y)-.26+.22*d.x);
          float foam=(1.-smoothstep(.012,.097,wake))*smoothstep(-1.44,-.41,d.x)*(1.-smoothstep(-.1,.41,d.x));
          col+=vec3(.63,.88,.78)*foam*boat.w*wave;
          col+=vec3(.268,.61,.638)*(1.-smoothstep(.022,.118,abs(radius-.559+.073*wave)))*wave;
          col+=vec3(.373,.70,.731)*(1.-smoothstep(.018,.24,abs(radius-.641+.115*wave)))*wave*boat.w;
        }
        col*=1.-.81*dot(chart-.5,chart-.5);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`,
  })
  const mesh = new T.Mesh(new T.PlaneGeometry(1, 1), material)
  mesh.rotation.x = -Math.PI / 2
  return mesh
}
