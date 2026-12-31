import * as T from 'three'

// Focus on the actor in view space. The street is rendered only once. A mip
// pyramid provides the wider footprint of distant lights without a large
// convolution on phones. The street and shop share this target. On the
// smallest mobile budget skip it and render directly to the canvas.
export function portraitLens(renderer, compact = false, software = false) {
  const size = new T.Vector2()
  const stage = new T.Scene()
  const ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2)
  const pass = new T.ShaderMaterial({
    depthWrite: false,
    depthTest: false,
    uniforms: {
      film: { value: null },
      depthMap: { value: null },
      clipRange: { value: new T.Vector2() },
      pixel: { value: new T.Vector2() },
      projection: { value: new T.Vector2() },
      inside: { value: 0 },
      plane: { value: 1 },
      amount: { value: 1 },
    },
    vertexShader: `varying vec2 st;
      void main() {st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
      uniform sampler2D film, depthMap;
      uniform vec2 clipRange;
      uniform float plane,amount;
      varying vec2 st;
      uniform vec2 pixel,projection;
      uniform float inside;
      float distanceAt(vec2 uv) {
        return clipRange.x*clipRange.y/mix(clipRange.y,clipRange.x,texture2D(depthMap,uv).r);
      }
      // Opposite slopes cancel on flat surfaces, including slanted walls.
      // Suppress silhouettes whose depth difference exceeds the sample radius.
      float elevation(vec2 uv,float z,float r){
        float d=distanceAt(uv);
        float dz=z-d;
        float run=length((uv-st)*2.*projection*d);
        float rise=dz/sqrt(max(.0000001,dz*dz+run*run));
        return rise*(1.-smoothstep(r*.57,r,abs(dz)));
      }
      float contact(float z){
        if(z>22.)return 1.;
        float spread=clamp(.13/(z*projection.y*2.*pixel.y),3.,30.);
        float radius=spread*pixel.y*z*projection.y*2.;
        vec2 axis=vec2(.935,.354);
        float occ=0.;
        const int count=${compact ? 4 : 7};
        for(int i=0;i<count;i++){
          float f=(float(i)+.5)/float(count);
          vec2 delta=axis*(1.+spread*f*f)*pixel;
          float rise=elevation(st+delta,z,radius)+elevation(st-delta,z,radius);
          occ+=max(0.,rise-.092);
          axis=mat2(.3624,.932,-.932,.3624)*axis;
        }
        return 1.-min(.58,occ*1.23/float(count))*(1.-smoothstep(11.,22.,z));
      }
      void main() {
        float z = texture2D(depthMap,st).x;
        float d = clipRange.x * clipRange.y / mix(clipRange.y,clipRange.x,z);
        if(plane==0.) {
          vec3 base=textureLod(film,st,0.).rgb;
          vec3 soft=textureLod(film,st,1.15).rgb;
          vec3 glow=textureLod(film,st,3.3).rgb;
          vec3 broad=textureLod(film,st,4.9).rgb;
          vec3 c=base+.21*clamp(base-soft, -base*.34,vec3(.115));
          float shadow=contact(d);
          c*=vec3(shadow,shadow,shadow*.94+.06);
          // Highlight spill, then taper saturation towards the shoulder.
          c+=max(glow-.29,vec3(0.))*.24+max(broad-.19,vec3(0.))*.115;
          float l=dot(c,vec3(.2126,.7152,.0722));
          vec3 tone=mix(vec3(1.01,1.045,1.095),vec3(1.079,1.023,.941),smoothstep(.05,.55,l));
          c*=mix(tone,vec3(.99,1.03,1.075),inside);
          c=mix(vec3(l),c,.935);
          c*=.916+.225*smoothstep(.025,.36,l);
          c=c/(1.+.19*c);
          vec2 edge=st*2.-1.;
          c*=1.-.18*smoothstep(.28,1.88,dot(edge,edge));
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
          return;
        }
        float coc = smoothstep(.26,1.64,d-plane);
        vec3 col = textureLod(film,st,coc*amount).rgb;
        // Diffuse the highlights through the out-of-focus shop windows.
        vec3 bulbs=textureLod(film,st,amount+.5).rgb;
        col+=max(vec3(0.),bulbs-.14)*.22*coc;
        col*=vec3(1.04,1.,.99);
        vec2 p = 2.*st-1.;
        float edge = smoothstep(.05,1.8,dot(p,p));
        col *= (1.-.42*edge)*(1.-.36*coc);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`,
  })
  stage.add(new T.Mesh(new T.PlaneGeometry(2, 2), pass))
  let target
  return (scene, camera, focus = 0, room = false, simple = false) => {
    renderer.getDrawingBufferSize(size)
    const { x: w, y: h } = size
    if (!w || !h) return
    if (camera.isOrthographicCamera || (!focus && (simple || w * h > 4800000))) {
      target?.dispose()
      target = null
      renderer.render(scene, camera)
      return
    }
    if (!target) {
      target = new T.WebGLRenderTarget(w, h, {
        samples: compact || software ? 0 : Math.min(2, renderer.capabilities.maxSamples),
        colorSpace: T.SRGBColorSpace,
        minFilter: T.LinearMipmapLinearFilter,
        generateMipmaps: true,
        depthTexture: new T.DepthTexture(w, h),
      })
    }
    target.setSize(w, h)
    const u = pass.uniforms
    u.film.value = target.texture
    u.depthMap.value = target.depthTexture
    u.pixel.value.set(1 / w, 1 / h)
    const m = camera.projectionMatrix.elements
    u.projection.value.set(1 / m[0], 1 / m[5])
    u.inside.value = room ? 1 : 0
    u.plane.value = focus
    u.amount.value = Math.max(2.8, Math.log2(Math.min(w, h) * 0.021))
    u.clipRange.value.set(camera.near, camera.far)
    renderer.setRenderTarget(target)
    renderer.render(scene, camera)
    renderer.setRenderTarget(null)
    renderer.render(stage, ortho)
  }
}
