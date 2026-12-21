import * as T from 'three'
const textures = new Map()
export function texture(url) {
  if (!textures.has(url)) {
    const t = new T.TextureLoader().load(url)
    t.colorSpace = T.SRGBColorSpace
    t.anisotropy = 1
    t.userData.keep = true
    textures.set(url, t)
  }
  return textures.get(url)
}
// Project per-surface dimensions in metres. Mirror alternate repeats inside the nine atlas cells.
const atlasGLSL = `
vec3 detail(float id,vec2 st){
 vec2 offset=vec2(mod(id,3.),2.-floor(id/3.));
 vec2 cell=1.-abs(mod(st,2.)-1.);
 return texture2D(map,(offset+.012+.976*cell)/3.).rgb;
}`
export const wind = { value: 0 },
  gust = { value: 0 },
  rainfall = { value: 0 }
export function surface(material, ground = false) {
  material.map = texture('atlas.webp')
  material.customProgramCacheKey = () => (ground ? 'hills' : 'walls')
  material.onBeforeCompile = (s) => {
    s.uniforms.wet = rainfall
    s.vertexShader =
      'attribute vec2 pattern;varying vec2 layers;\n' +
      s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nlayers=pattern;')
    s.fragmentShader =
      'varying vec2 layers; uniform float wet;\n' +
      s.fragmentShader
        .replace(
          '#include <map_fragment>',
          (ground
            ? `
 vec3 grass=detail(4.,vMapUv)*.84+detail(4.,vMapUv*.19)*.55;
 vec3 path=mix(detail(5.,vMapUv*.83),detail(3.,vMapUv*1.1),layers.y);
 vec3 albedo=mix(grass,path*1.15,smoothstep(.05,.94,layers.x+grass.g*.37));
 albedo=mix(albedo,detail(7.,vMapUv*.36),clamp(-layers.x,0.,1.));
 `
            : `
 vec3 albedo=layers.x<-.5?vec3(.91):detail(max(0.,layers.x),vMapUv)*layers.y;
 `) +
            `
 diffuseColor.rgb*=albedo*(1.-wet*.29);
 `,
        )
        .replace('#include <map_pars_fragment>', '#include <map_pars_fragment>\n' + atlasGLSL)
        .replace(
          '#include <roughnessmap_fragment>',
          '#include <roughnessmap_fragment>\nroughnessFactor*=1.-.64*wet;',
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
 float relief=dot(albedo,vec3(.21,.68,.11));
 vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);
 vec3 U=cross(dy,normal),V=cross(normal,dx);
 float det=dot(dx,U);
 normal=normalize(normal+.023*sign(det)*(dFdx(relief)*U+dFdy(relief)*V)/max(.000001,abs(det)));
 `,
        )
  }
}
export function finish(o, id, size = 2, gain = 1.6) {
  o.userData.finish = [id, size, gain]
  return o
}
