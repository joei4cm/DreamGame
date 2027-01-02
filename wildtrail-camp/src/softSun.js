import {
  DepthTexture,
  LinearFilter,
  NearestFilter,
  LessEqualCompare,
  WebGLRenderTarget,
  ShaderChunk,
} from 'three';

// Three r172 PCFSoft uses a separable 4 × 4 footprint. Along each axis the
// weights are [1-f, 1, 1, f] / 3. Combine each pair into one linear sample
// of *comparison results*, not a comparison against interpolated depth.
// This preserves coverage at penumbra edges and at the texel boundary.
const filter = `
#ifdef USE_SHADOWMAP
uniform highp sampler2DShadow sunDepth;
float sunFactor(vec2 size, float strength, float bias, vec4 coord) {
  vec3 p = coord.xyz / coord.w;
  p.z += bias;
  if (any(lessThan(p.xy, vec2(0.))) || any(greaterThan(p, vec3(1.)))) return 1.;
  vec2 texel = p.xy * size + .5;
  vec2 f = fract(texel);
  vec2 origin = floor(texel) - .5;
  vec2 a = 2. - f, b = 1. + f;
  vec2 lo = (origin - (1. - f) / a) / size;
  vec2 hi = (origin + 1. + f / b) / size;
  float s = a.y * (a.x * texture(sunDepth, vec3(lo, p.z)) +
                   b.x * texture(sunDepth, vec3(hi.x, lo.y, p.z))) +
            b.y * (a.x * texture(sunDepth, vec3(lo.x, hi.y, p.z)) +
                   b.x * texture(sunDepth, vec3(hi, p.z)));
  return mix(1., s / 9., strength);
}
#endif
`;

// One directional light. Reuse its existing depth attachment as a WebGL2
// comparison texture. The colour attachment still serves all other meshes.
export function filterGroundShadows(shadow, material) {
  const lighting = ShaderChunk.lights_fragment_begin.replace(
    /getShadow\( directionalShadowMap\[ i \], [^;]*?vDirectionalShadowCoord\[ i \] \)/,
    'sunFactor( directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, ' +
      'directionalLightShadow.shadowBias, vDirectionalShadowCoord[ i ] )',
  );
  if (lighting === ShaderChunk.lights_fragment_begin) return;

  const { x, y } = shadow.mapSize;
  const depth = new DepthTexture(x, y);
  depth.minFilter = depth.magFilter = LinearFilter;
  depth.compareFunction = LessEqualCompare;
  shadow.map = new WebGLRenderTarget(x, y, {
    minFilter: NearestFilter,
    magFilter: NearestFilter,
    depthTexture: depth,
  });
  shadow.camera.updateProjectionMatrix();

  material.onBeforeCompile = (shader) => {
    shader.uniforms.sunDepth = { value: depth };
    shader.fragmentShader =
      filter + shader.fragmentShader.replace('#include <lights_fragment_begin>', lighting);
  };
}
