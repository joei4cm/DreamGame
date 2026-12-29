import * as T from 'three'

// Focus on the actor in view space. The street is rendered only once. A mip
// pyramid provides the wider footprint of distant lights without a large
// convolution on phones. Outside portraits we don't allocate a depth target.
export function portraitLens(renderer, compact = false) {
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
      void main() {
        float z = texture2D(depthMap,st).x;
        float d = clipRange.x * clipRange.y / mix(clipRange.y,clipRange.x,z);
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
  return (scene, camera, focus) => {
    if (!focus) {
      target?.dispose()
      target = null
      renderer.render(scene, camera)
      return
    }
    renderer.getDrawingBufferSize(size)
    const { x: w, y: h } = size
    if (!w || !h) return
    if (!target) {
      target = new T.WebGLRenderTarget(w, h, {
        samples: compact ? 0 : Math.min(4, renderer.capabilities.maxSamples),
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
    u.plane.value = focus
    u.amount.value = Math.max(2.8, Math.log2(Math.min(w, h) * 0.021))
    u.clipRange.value.set(camera.near, camera.far)
    renderer.setRenderTarget(target)
    renderer.render(scene, camera)
    renderer.setRenderTarget(null)
    renderer.render(stage, ortho)
  }
}
