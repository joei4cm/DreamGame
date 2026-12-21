import * as T from 'three'

// Resolve linear light once. Depth-aware taps keep the portrait silhouette sharp
// while the bright torches and horizon diffuse into the background.
export function cinema(renderer, lite) {
  const pass = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const hdr = !lite && renderer.extensions.has('EXT_color_buffer_float')
  const target = new T.WebGLRenderTarget(1, 1, {
    type: hdr ? T.HalfFloatType : T.UnsignedByteType,
    depthTexture: new T.DepthTexture(1, 1),
    samples: lite || matchMedia('(pointer: coarse)').matches ? 0 : 2,
  })
  const size = new T.Vector2(),
    u = {
      colorTex: { value: target.texture },
      depthTex: { value: target.depthTexture },
      px: { value: new T.Vector2() },
      lens: { value: new T.Vector2() },
      focus: { value: 0 },
      punch: { value: 0 },
    }
  const shader = new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: u,
    vertexShader: `varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
    varying vec2 coord;
    uniform sampler2D colorTex,depthTex;
    uniform vec2 px,lens;
    uniform float focus,punch;
    float depthAt(vec2 p){
      return lens.x*lens.y/(lens.y-texture2D(depthTex,p).x*(lens.y-lens.x));
    }
    void main(){
      vec2 p=coord,uv=p-.5;
      float z=depthAt(p);
      float coc=focus*smoothstep(1.47,3.1,z);
      float radius=clamp(.19/z,.006,.032);
      vec2 aspect=vec2(px.x/px.y,1.);
      float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
      vec2 spiral=vec2(cos(noise*6.28),sin(noise*6.28));
      vec3 center=texture2D(colorTex,p).rgb,halo=vec3(0.),blur=vec3(0.);
      float occ=0.,weight=0.;
      for(int i=0;i<12;i++){
        float r=(float(i)+.5)/12.;
        spiral=mat2(-.737,.676,-.676,-.737)*spiral;
        vec2 off=aspect*spiral*sqrt(r);
        float delta=z-depthAt(p+off*radius);
        occ+=smoothstep(.009,.105,delta)*(1.-smoothstep(.18,.92,delta));
        vec2 sampleUv=p+off*(.014+.012*punch);
        vec3 c=min(vec3(2.2),texture2D(colorTex,sampleUv).rgb);
        halo+=max(vec3(0.),c-.49);
        if(coc>.0){
          float w=smoothstep(1.37,1.65,depthAt(sampleUv));
          blur+=w*c;
          weight+=w;
        }
      }
      vec3 light=mix(center,blur/max(1.,weight),coc*.94);
      light*=1.-.068*occ*(1.-smoothstep(12.,40.,z))*(1.-.74*focus);
      light+=halo*(.036+.04*punch);
      // Cool bounced skylight and a soft shoulder for sunlit stone and fire.
      light*=vec3(1.06,1.035,1.);
      light+=vec3(.002,.004,.009)*(1.-smoothstep(.01,.21,light.g));
      light=pow(max(vec3(0.),light),vec3(1.085))*1.24;
      light=light/(1.+.37*light);
      light*=1.-.67*dot(uv,uv);
      gl_FragColor=vec4(light,1.);
      #include <colorspace_fragment>
    }`,
  })
  pass.add(new T.Mesh(new T.PlaneGeometry(2, 2), shader))
  return (scene, cam, portrait, impulse) => {
    renderer.getDrawingBufferSize(size)
    if (target.width !== size.x || target.height !== size.y) target.setSize(size.x, size.y)
    u.px.value.set(1 / size.x, 1 / size.y)
    u.lens.value.set(cam.near, cam.far)
    u.focus.value = portrait ? 1 : 0
    u.punch.value = impulse
    renderer.setRenderTarget(target)
    renderer.render(scene, cam)
    renderer.setRenderTarget(null)
    renderer.render(pass, camera)
  }
}
