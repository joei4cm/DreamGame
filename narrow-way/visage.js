import targets from './features.bin'
import * as T from 'three'
const data = new Int8Array(targets.buffer, targets.byteOffset, targets.byteLength)
export function expressionKeys(count) {
  const size = count * 3
  if (data.length !== size * 11) throw Error('Head topology mismatch')
  return Array.from(
    { length: 11 },
    (_, k) =>
      new T.Float32BufferAttribute(
        Float32Array.from(data.subarray(k * size, (k + 1) * size), (v) => v * 0.000114),
        3,
      ),
  )
}
export function express(face, look, acting, pose, kind, ready, power, t) {
  const m = face.morphTargetInfluences
  for (let i = 0; i < 3; i++) m[i] = pose?.[i] || 0
  const { emphasis, strain, blink, phase } = acting
  m[0] += strain * 0.52 + power * 0.24
  m[3] = (look?.[1] || 0) * 0.01
  m[4] = (look?.[2] || 0) * 0.016
  m[5] = (look?.[3] || 0) * 0.01
  m[6] =
    (look?.[4] || 0) * 0.005 +
    strain * 0.45 +
    ready * 0.24 +
    power * 0.27 -
    0.27 * emphasis * Math.sin(t * 4 + phase)
  m[7] =
    (kind === 'hope' || kind === 'friend' ? 0.53 : kind === 'rich' ? 0.32 : 0.12) * emphasis -
    0.55 * strain -
    0.19 * ready
  const accent = pose?.[3] || 0
  const wary = kind === 'keeper' || kind === 'giant' || kind === 'rich'
  const grief = kind === 'sage' || kind === 'hero'
  m[8] = blink * 3.6 + strain * 0.6 + ready * 0.24
  m[9] = accent * (wary ? 0.21 : 0.62) - strain * 0.25 + emphasis * (grief ? 0.18 : 0)
  m[10] = phase * 0.42 + emphasis * 0.2 + power * 0.28
  m[11] = (wary ? 0.73 : -0.39) * emphasis * (0.4 + accent) + strain * 0.5
  m[12] = (grief ? 0.28 : 0.12) * emphasis + strain * 0.62 + power * 0.32
  m[13] = (pose?.[1] || 0) * 0.28 + m[0] * 0.21
  const beat = Math.floor((t + phase * 4) * 1.63)
  const glance = face.userData.gaze
  if (glance)
    glance.lerp(
      {
        x: Math.sin(beat * 19.23) * (0.16 - 0.09 * emphasis),
        y: 0.03 + 0.095 * Math.sin(beat * 3.6) - strain * 0.19,
      },
      0.36,
    )
}

// The last two closed objects in tools/head.py are the MPFB eyeballs.
// Keep the iris on the original cornea, behind the moving eyelids.
export function skin(mesh, id) {
  const geo = mesh.geometry,
    position = geo.attributes.position
  const eye = new Float32Array(position.count * 3)
  for (let i = position.count - 144; i < position.count; i++) {
    eye[3 * i] =
      (position.getX(i) - Math.sign(position.getX(i)) * 0.0343 * [1.06, 1, 0.96, 1.01, 1.1, 1.06][id]) /
      0.0064
    eye[3 * i + 1] = (position.getY(i) - 0.0003) / 0.0065
    eye[3 * i + 2] = 1
  }
  geo.setAttribute('cornea', new T.BufferAttribute(eye, 3))
  const iris = new T.Color([0x647677, 0x70432a, 0x693f26, 0x4a3120, 0x76583c, 0x657e76][id])
  const gaze = new T.Vector2()
  mesh.userData.gaze = gaze
  mesh.material.onBeforeCompile = (sh) => {
    sh.uniforms.sight = { value: gaze }
    sh.uniforms.iris = { value: iris }
    sh.vertexShader =
      'attribute vec3 cornea; varying vec3 lensPos;\n' +
      sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nlensPos=cornea;')
    sh.fragmentShader =
      'uniform vec2 sight;uniform vec3 iris; varying vec3 lensPos;\n' +
      sh.fragmentShader
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
   if(lensPos.z>.5){
     vec2 p=lensPos.xy-sight;
     float r=length(p),theta=atan(p.y,p.x);
     vec3 fibers=iris*(1.08+.23*sin(41.*theta+6.*r)+.12*cos(53.*theta));
     diffuseColor.rgb=mix(mix(vec3(.007),fibers,smoothstep(.37,.46,r))*(1.-.85*smoothstep(.72,1.,r)),vec3(.285,.244,.206),smoothstep(.98,1.09,r));
     diffuseColor.rgb*=.42+.5*(1.-smoothstep(-.32,.63,p.y));
     diffuseColor.rgb+=vec3(.61)*exp(-42.*dot(p-vec2(-.29,.27),p-vec2(-.29,.27)));
   }else{
     float grain=fract(52.982*fract(dot(floor(vMapUv*3860.),vec2(.06711,.00584))));
     diffuseColor.rgb*=.955+.09*grain;
   }`,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          '#include <roughnessmap_fragment>\nif(lensPos.z>.5)roughnessFactor=.21;',
        )
  }
}
