import relief from './relief.bin'
import { texture } from './materials.js'
import events from './brows.json' with { type: 'json' }
function capture(key, seconds, channel) {
  const rows = events[key],
    x = seconds * 30
  if (x < 0 || x >= rows.length - 1) return 0
  const i = Math.floor(x)
  return 0.01 * (rows[i][channel] + (rows[i + 1][channel] - rows[i][channel]) * (x - i))
}
import targets from './features.bin'
import * as T from 'three'
const data = new Int8Array(targets.buffer, targets.byteOffset, targets.byteLength)
export function expressionKeys(count) {
  const size = count * 3
  if (data.length !== size * 19) throw Error('Head topology mismatch')
  return Array.from(
    { length: 19 },
    (_, k) =>
      new T.Float32BufferAttribute(
        Float32Array.from(data.subarray(k * size, (k + 1) * size), (v) => v * 0.000114),
        3,
      ),
  )
}
export function express(face, look, acting, pose, kind, ready, power, t, voice, partner, ease) {
  const m = face.morphTargetInfluences
  for (let i = 0; i < 3; i++) m[i] = pose?.[i] || 0
  const { emphasis, strain, phase } = acting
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
  m[8] = strain * 0.6 + ready * 0.24
  m[9] = accent * (wary ? 0.21 : 0.62) - strain * 0.25 + emphasis * (grief ? 0.18 : 0)
  m[10] = phase * 0.42 + emphasis * 0.2 + power * 0.28
  m[11] = (wary ? 0.73 : -0.39) * emphasis * (0.4 + accent) + strain * 0.5
  m[12] = (grief ? 0.28 : 0.12) * emphasis + strain * 0.62 + power * 0.32
  m[13] = (pose?.[1] || 0) * 0.28 + m[0] * 0.21
  // Retarget a measured blink and brow/cheek combinations to the MPFB rig.
  const clock = voice && voice.time < voice.duration ? voice.time : t
  const warm = voice?.style === 'gentle' || voice?.style === 'eager'
  const stern = voice?.style === 'firm' || voice?.style === 'wrath'
  const key = warm ? 'smile' : stern ? 'doubt' : 'lift'
  const at = (clock + phase * 0.7) % 3.67
  const strength = voice && voice.time < voice.duration ? 0.28 + 0.72 * accent : 0
  const lid = capture('blink', (clock + phase * 8) % (3.43 + phase), 2)
  m[14] = Math.min(1, Math.max(lid * 1.16, voice?.blink || 0, partner?.blink * 0.5 || 0))
  m[15] = strength * capture(key, at, 0) * 0.62 + (voice?.raise || 0) * 0.49
  m[16] = m[0] * 1.72
  m[17] = m[0] * 0.37
  m[18] = m[1] * 0.46
  m[19] = voice && voice.time < voice.duration && !m[0] ? 0.1 : 0
  m[20] = strength * capture(key, at, 4) * 0.35
  m[21] = Math.min(1, strain * 0.53 + power * 0.51 + (stern ? accent * 0.32 : 0))
  m[6] += strength * capture(key, at, 1) * 0.62
  m[10] += strength * capture(key, at, 3) * 0.4
  m[12] += strength * capture(key, at, 5) * 0.34
  m[0] *= 0.62
  const beat = Math.floor((clock + phase * 4) * 1.47)
  const eyeContact = voice || partner
  const scan = eyeContact?.pause || 0
  const glance = face.userData.gaze
  if (glance)
    glance.lerp(
      {
        x: Math.sin(beat * 19.23) * (eyeContact ? 0.043 + 0.13 * scan : 0.16) - 0.12 * (voice?.turn || 0),
        y:
          0.03 +
          (eyeContact ? 0.023 : 0.095) * Math.sin(beat * 3.6) -
          strain * 0.19 -
          0.12 * scan -
          0.09 * (voice?.raise || 0),
      },
      Math.min(1, ease * 3),
    )
}

// The last two closed objects in tools/head.py are the MPFB eyeballs.
// Keep the iris on the original cornea, behind the moving eyelids.
export function skin(mesh, id) {
  const geo = mesh.geometry,
    position = geo.attributes.position
  const scan = new Float32Array(
    relief.buffer.slice(relief.byteOffset, relief.byteOffset + relief.byteLength),
  )
  geo.setAttribute('relief', new T.BufferAttribute(scan, 4))
  const detail = texture('surfaces/skin.jpg')
  detail.colorSpace = T.NoColorSpace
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
    sh.uniforms.detail = { value: detail }
    sh.uniforms.sight = { value: gaze }
    sh.uniforms.iris = { value: iris }
    sh.vertexShader =
      'attribute vec4 relief;varying vec3 surface,axisX,axisY;attribute vec3 cornea; varying vec3 lensPos;\n' +
      sh.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nlensPos=cornea;axisX=modelViewMatrix[0].xyz;axisY=modelViewMatrix[1].xyz;surface=relief.xyz;transformed.z+=relief.w;',
      )
    sh.fragmentShader =
      'uniform sampler2D detail;varying vec3 surface,axisX,axisY;uniform vec2 sight;uniform vec3 iris; varying vec3 lensPos;\n' +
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
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
          vec3 bump = texture2D(detail,surface.xy).rgb*2.-1.;
          vec3 bx=normalize(axisX - normal*dot(normal,axisX));
          vec3 by=normalize(axisY - normal*dot(normal,axisY));
          normal=normalize(normal+surface.z*(bx*bump.x+by*bump.y)*.83);`,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          '#include <roughnessmap_fragment>\nif(lensPos.z>.5)roughnessFactor=.19;else roughnessFactor=mix(roughnessFactor,.47,surface.z);',
        )
  }
}
