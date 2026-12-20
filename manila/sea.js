import * as T from 'three'

// UV here is the board's chart space, with (0,0) at the top left.
export function ocean() {
  const uniforms = {
    seconds: { value: 0 },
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
      uniform float seconds,ratio;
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
        float sand=noise(p*9.)*.36+noise(p*22.)*.12;
        float coast=tall?chart.y:1.-chart.x;
        float shoal=1.-smoothstep(.035,.36,coast+sand*.25);
        float wave=noise(p*vec2(29.,115.)+t*.6)*.76+noise(p*vec2(68.,214.)-t)*.38;
        float depth=clamp(shoal+sand+.19*sin(p.x*10.+p.y*4.),0.,1.);
        vec3 col=mix(vec3(.005,.084,.111),vec3(.041,.515,.41),depth);
        col*=.84+wave*.39;
        float fringe=sin(119.*coast+wave*3.+t*4.);
        col+=vec3(.18,.32,.27)*shoal*smoothstep(.79,.99,fringe);
        col+=vec3(.41,.52,.411)*smoothstep(.824,1.006,wave)*(.48+depth);
        for(int i=0;i<3;i++){
          vec4 boat=boats[i];
          vec2 d=(p-boat.xy*vec2(ratio,1.))/max(.001,boat.z);
          if(tall)d=vec2(-d.y,d.x);
          float radius=length(d*vec2(1.,2.5));
          col*=.51+.49*smoothstep(.29,.71,radius);
          float wake=abs(abs(d.y)-.26+.22*d.x);
          float foam=(1.-smoothstep(.012,.097,wake))*smoothstep(-1.44,-.41,d.x)*(1.-smoothstep(-.1,.41,d.x));
          col+=vec3(.63,.88,.78)*foam*boat.w*wave;
          col+=vec3(.42,.72,.65)*(1.-smoothstep(.02,.105,abs(radius-.555+.066*wave)))*wave;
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
