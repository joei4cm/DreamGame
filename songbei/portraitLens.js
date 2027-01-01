import * as T from 'three'
import { BloomEffect } from 'postprocessing'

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
      bloomMap: { value: null },
      spill: { value: 0 },
      depthMap: { value: null },
      clipRange: { value: new T.Vector2() },
      pixel: { value: new T.Vector2() },
      projection: { value: new T.Vector2() },
      inside: { value: 0 },
      plane: { value: 1 },
      up: { value: new T.Vector3() },
      weather: { value: new T.Vector4() },
      beamOrigin: { value: new T.Vector3() },
      beamAxis: { value: new T.Vector3() },
      cameraHeight: { value: 0 },
      world: { value: new T.Matrix4() },
      amount: { value: 1 },
    },
    vertexShader: `varying vec2 st;
      void main() {st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
      uniform sampler2D film, depthMap, bloomMap;
      uniform float spill;
      uniform vec2 clipRange;
      uniform float plane,amount;
      varying vec2 st;
      uniform vec2 pixel,projection;
      uniform float inside,cameraHeight;
      uniform vec3 up, beamOrigin, beamAxis;
      uniform vec4 weather;
      uniform mat4 world;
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
      // Integrate the warm headlamp shaft in view space up to the first
      // opaque depth. A near occluder must also cut off the mist behind it.
      vec3 shaft(float depth) {
        if(weather.w<.005)return vec3(0.);
        vec3 ray=normalize(vec3((st*2.-1.)*projection,-1.));
        float along=dot(ray,beamAxis);
        float axisOrigin=dot(beamAxis,beamOrigin);
        float hit=(dot(ray,beamOrigin)-along*axisOrigin)/max(.018,1.-along*along);
        float limit=min(29.,-depth/ray.z);
        hit=clamp(hit,.0,limit);
        vec3 rel=ray*hit-beamOrigin;
        float h=dot(rel,beamAxis);
        float radius=.56+.235*clamp(h,.0,10.);
        vec3 gap=rel-beamAxis*h;
        float density=exp(-dot(gap,gap)/(radius*radius))*smoothstep(-.3,.39,h)*(1.-smoothstep(1.,11.,h));
        return weather.w*density*(.023+.091*pow(max(.0,-along),5.))*vec3(1.,.735,.43);
      }
      // Mirror only road, pavement and glazed floor tiles, never faces or
      // the bonnet. March the reflected ray against the visible depth buffer.
      vec3 sheen(vec3 color, float depth) {
        if(weather.x<.01 || depth>26.) return color;
        vec3 eye=vec3((st*2.-1.)*projection,-1.)*depth;
        float height=dot(eye,up)+cameraHeight;
        if(abs(height)>.052+depth*.002)return color;
        vec3 stepDir=reflect(normalize(eye),up);
        vec3 pos=(world*vec4(eye,1.)).xyz;
        float grazing=1.-abs(dot(stepDir,up));
        float wobble=sin(pos.z*27.+pos.x*7.+weather.z*4.)*cos(pos.x*12.+weather.z*1.2);
        float road=1.-inside;
        float ripple=road*(.38+weather.y*.62)*wobble;
        float dist=.035;
        for(int i=0;i<${compact ? 8 : 14};i++) {
          float dt=.083+dist*${compact ? '.6' : '.32'};
          dist+=dt;
          vec3 q=eye+stepDir*dist;
          if(q.z>-.06)return color;
          vec2 uv=.5-.5*q.xy/(q.z*projection);
          uv+=vec2(.0031,.009)*ripple;
          if(any(lessThan(uv,vec2(.002)))||any(greaterThan(uv,vec2(.998))))break;
          float gap=-q.z-distanceAt(uv);
          if(gap<0.)continue;
          if(gap>dt*1.8+.19)break;
          float edge=smoothstep(0.,.079,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
          float lod=1.22+min(2.1,dist*.26)+inside*1.21+abs(ripple);
          vec3 mirrored=textureLod(film,uv,lod).rgb;
          float bright=max(max(mirrored.r,mirrored.g),mirrored.b);
          float alpha=weather.x*edge*(.11+.32*grazing*grazing)*(.88+.12*ripple);
          return mix(color,mirrored,alpha)+mirrored*alpha*smoothstep(.23,.77,bright);
        }
        return color;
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
          c=sheen(c,d);
          float shadow=contact(d);
          c*=vec3(shadow,shadow,shadow*.94+.06);
          c+=shaft(d);
          // Highlight spill, then taper saturation towards the shoulder.
          if (spill > 0.) {
            vec3 bloom = texture2D(bloomMap,st).rgb;
            c += bloom * spill * (1.0 - min(c,vec3(.95)));
          } else {
            c+=max(glow-.29,vec3(0.))*.24+max(broad-.19,vec3(0.))*.115;
          }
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
  // Use the existing colour/depth buffer. Never render the city a second time.
  let target, bloom, bloomWidth, bloomHeight
  return (scene, camera, focus = 0, room = false, simple = false, air, time = 0, light) => {
    renderer.getDrawingBufferSize(size)
    const { x: w, y: h } = size
    if (!w || !h) return
    if (camera.isOrthographicCamera || (!focus && (simple || w * h > 4800000))) {
      bloom?.dispose()
      bloom = null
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
    u.world.value.copy(camera.matrixWorld)
    u.up.value.set(0, 1, 0).transformDirection(camera.matrixWorldInverse)
    u.cameraHeight.value = camera.position.y
    u.weather.value.set(
      room ? 0.32 : Math.max(air?.water || 0, (air?.snow || 0) * 0.17),
      air?.wet || 0,
      time,
      0,
    )
    if (light && light.intensity > 0 && air) {
      u.beamOrigin.value.copy(light.position).applyMatrix4(camera.matrixWorldInverse)
      u.beamAxis.value
        .subVectors(light.target.position, light.position)
        .transformDirection(camera.matrixWorldInverse)
      u.weather.value.w =
        Math.min(1, light.intensity / 25) * (0.16 + 0.66 * air.wet + 0.53 * air.snow + air.fog)
    }
    u.plane.value = focus
    u.amount.value = Math.max(2.8, Math.log2(Math.min(w, h) * 0.021))
    u.clipRange.value.set(camera.near, camera.far)
    renderer.setRenderTarget(target)
    renderer.render(scene, camera)
    u.spill.value = 0
    u.bloomMap.value = null
    if (!focus && !compact && w * h >= 280000) {
      const width = Math.min(720, Math.ceil(w / 2))
      const height = Math.round((width * h) / w)
      if (!bloom) {
        bloom = new BloomEffect({
          luminanceThreshold: 0.39,
          luminanceSmoothing: 0.34,
          radius: 0.71,
          levels: 4,
        })
        bloom.initialize(renderer, false, T.UnsignedByteType)
        bloomWidth = 0
      }
      if (width !== bloomWidth || height !== bloomHeight) {
        bloom.setSize(width, height)
        bloomWidth = width
        bloomHeight = height
      }
      bloom.update(renderer, target, 0)
      u.bloomMap.value = bloom.texture
      u.spill.value = room ? 0.16 : 0.26 + 0.085 * (air?.fog || 0)
    }
    renderer.setRenderTarget(null)
    renderer.render(stage, ortho)
  }
}
