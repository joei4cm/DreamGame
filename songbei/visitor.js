import { mediaURL } from './media.js'
import { sampleGait } from './gait.js'
import { capForDriver } from './knit.js'
// Adapted from "3d scan man 1" by rusttm88 (CC BY 4.0), see visitor-LICENSE.txt.
// Prepare once while the player is outside. The rest pose is in metres, facing +Z.
import * as T from 'three'
let assets
function load() {
  const mesh = fetch(mediaURL('./visitor.bin'))
    .then((r) => {
      if (!r.ok) throw Error('visitor')
      return r.arrayBuffer()
    })
    .then((buf) => {
      const a = new Int16Array(buf),
        n = new Uint16Array(buf)[0]
      const data = new T.InterleavedBuffer(
        Float32Array.from(a.subarray(1, 1 + n * 5), (x) => x / 16000),
        5,
      )
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.InterleavedBufferAttribute(data, 3, 0))
      geo.setAttribute('uv', new T.InterleavedBufferAttribute(data, 2, 3))
      geo.setIndex(new T.BufferAttribute(new Uint16Array(buf, 2 + n * 10), 1))
      geo.computeVertexNormals()
      return geo
    })
  return Promise.all([
    mesh,
    new T.TextureLoader().loadAsync(mediaURL('./visitor.webp')),
    new T.TextureLoader().loadAsync(mediaURL('./visitor-n.webp')),
  ])
}
export function visitor(scene) {
  let actor,
    currentVisit,
    ready = false
  const clock = { value: 0 },
    left = { value: new T.Vector4() },
    right = { value: new T.Vector4() },
    stride = { value: 0 },
    glance = { value: 0 },
    nod = { value: 0 },
    winter = { value: 0 },
    jaw = { value: 0 },
    articulation = { value: new T.Vector3() }
  let cap
  assets ??= load()
  assets
    .then(([geo, map, normalMap]) => {
      map.flipY = false
      map.colorSpace = T.SRGBColorSpace
      normalMap.flipY = false
      const mat = new T.MeshStandardMaterial({
        map,
        normalMap,
        normalScale: new T.Vector2(0.57, -0.57),
        roughness: 0.83,
      })
      const { geo: hat, m } = capForDriver()
      const animate = (s) => {
        Object.assign(s.uniforms, { clock, left, right, stride, glance, jaw, nod, articulation })
        s.vertexShader =
          'uniform vec3 articulation;uniform vec4 left,right;uniform float clock,stride,glance,jaw,nod; varying vec3 source;\n' +
          s.vertexShader.replace(
            '#include <begin_vertex>',
            `
        source=position;vec3 transformed=position;
        // Blend the neck, chin, arms, ribcage and pelvis separately.
        float h=position.y, side=sign(position.x);
        float neck=smoothstep(1.475,1.586,h);
        float arm=smoothstep(.166,.228,abs(position.x))*(1.-smoothstep(.91,1.39,h))*smoothstep(.64,.81,h);
        float yaw=neck*glance;
        float pitch=neck*nod;
        // CMU ankle height, fore/aft travel, heel roll and wrist displacement.
        // Blend at the trouser inseam so opposing footfalls never split the hip.
        vec4 take=mix(left,right,smoothstep(-.04,.04,position.x))*stride;
        float leg=(1.-smoothstep(.65,.91,h))*(1.-arm);
        float u=clamp((.91-h)/.81,0.,1.);
        float lower=1.-smoothstep(.11,.25,h);
        float knee=max(0.,take.x-.27*take.y*take.y);
        float bend=sqrt(knee*.36)*4.*u*(1.-u);
        vec2 shoe=position.yz-vec2(.1,0.);
        float angle=take.z*.72;
        vec2 rolled=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*shoe-shoe;
        transformed.y+=leg*(take.x*u+lower*rolled.x);
        transformed.z+=leg*(take.y*u+bend+lower*rolled.y);
        transformed.z+=arm*take.w;
        transformed.y+=arm*take.w*take.w*.85;
        // The uncut scan has fused lips. Keep the upper lip anchored to
        // the nose and take the chin along with the lower one.
        vec3 muzzle=(position-vec3(.011,1.583,.149))*vec3(23.,42.,23.);
        float lips=exp(-dot(muzzle,muzzle));
        float chinMask=(1.-smoothstep(1.576,1.592,h))*smoothstep(1.505,1.551,h)*smoothstep(.064,.137,position.z);
        transformed.y-=chinMask*jaw*.018;
        transformed.z+=lips*articulation.y*.005-chinMask*jaw*.003;
        transformed.x+=lips*muzzle.x*articulation.x*.006;
        vec2 brow=vec2((abs(position.x-.005)-.034)*36.,(h-1.66)*62.);
        transformed.y+=exp(-dot(brow,brow))*articulation.z*.005*smoothstep(.06,.125,position.z);
        transformed.z-=.062;
        transformed.y-=1.526;
        transformed.yz=mat2(cos(pitch),sin(pitch),-sin(pitch),cos(pitch))*transformed.yz;
        transformed.y+=1.526;
        transformed.xz=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*transformed.xz;
        transformed.z+=.062;
        transformed.z+=arm*.04*sin(1.51*clock+side*.81)+.008*sin(2.13*clock)*smoothstep(1.,1.23,h)*(1.-neck);
        transformed.x+=.026*sin(.87*clock)*smoothstep(.14,.95,h);
        transformed.y+=.005*sin(2.13*clock)*smoothstep(.97,1.5,h);
      `,
          )
      }
      const decorate = m.onBeforeCompile
      m.onBeforeCompile = (s) => {
        decorate(s)
        animate(s)
      }
      mat.onBeforeCompile = (s) => {
        animate(s)
        s.uniforms.cold = winter
        s.fragmentShader =
          'uniform float cold; varying vec3 source;\n' +
          s.fragmentShader.replace(
            '#include <map_fragment>',
            `
           #include <map_fragment>
           float h=source.y;
           float arm=smoothstep(.18,.233,abs(source.x));
           float neckLine=length((source.xz-vec2(.019,-.027))*vec2(.9,1.));
           float neck=(1.-smoothstep(.082,.089,neckLine))*smoothstep(1.468,1.482,h);
           float body=smoothstep(.823,.89,h)*(1.-smoothstep(1.510,1.521,h))*(1.-neck);
           float sleeve=arm*smoothstep(.794,.822,h)*(1.-smoothstep(1.36,1.42,h));
           float upper=clamp(max(sleeve,body)*cold,0.,1.);
           float val=dot(diffuseColor.rgb,vec3(.3,.6,.1));
           vec3 navy=vec3(.042,.085,.118)*(.44+1.85*val);
           float border=smoothstep(1.43,1.47,h)*(1.-smoothstep(.09,.106,neckLine));
           navy*=1.-.39*border;
           float seam=abs(h-1.316+.35*abs(source.x));
           navy*=1.-.35*(1.-smoothstep(.001,.005,seam));
           float rib=h*1140.+5.*sin(source.z*46.);
           navy*=1.+.105*sin(rib)*(1.-smoothstep(.75,3.,fwidth(rib)));
           diffuseColor.rgb=mix(diffuseColor.rgb,navy,upper);
           float chin=smoothstep(1.5,1.57,h);
           diffuseColor.rgb*=1.+.33*chin;
         `,
          )
      }
      actor = new T.Mesh(geo, mat)
      cap = new T.Mesh(hat, m)
      actor.add(cap)
      actor.visible = false
      scene.add(actor)
    })
    .catch(() => {
      // Offline or incomplete download: retain the local articulated guest.
    })
  // Keep the same model for the entire visit, even on a slow connection.
  return (at, t, player, face, warm = false) => {
    if (currentVisit !== player) {
      currentVisit = player
      ready = !!actor
    }
    if (actor) actor.visible = !!at && ready
    if (!at || !ready) return false
    cap.visible = !warm
    winter.value = +!warm
    nod.value =
      0.014 * Math.sin(t * 2.65) + 0.018 * Math.sin(t * 1.17) + (face?.nod || 0) + 0.047 * (face?.jaw || 0)
    clock.value = t
    const phase = ((at.walk || 0) * Math.PI) / 0.65
    for (const side of [-1, 1]) {
      const take = sampleGait(phase, 0, side)
      const target = side < 0 ? left : right
      target.value.set(take.y * 0.88, take.z * 0.87, take.toe, take.armZ * 0.77)
    }
    stride.value = at.pace || 0
    jaw.value = face?.jaw || 0
    articulation.value.set(face?.spread || 0, face?.protrude || 0, (face?.brow ?? 0.43) - 0.43)
    const diff = Math.atan2(player.x - at.x, player.z - at.z) - at.angle
    const turn = Math.atan2(Math.sin(diff), Math.cos(diff))
    const attention =
      (1 - stride.value) * T.MathUtils.clamp(1.28 - Math.hypot(player.x - at.x, player.z - at.z) * 0.26, 0, 1)
    glance.value = T.MathUtils.clamp(turn * 0.38, -0.64, 0.64) * attention + 0.082 * Math.sin(t * 0.94)
    actor.position.set(at.x, 0.017, at.z)
    actor.rotation.y = at.angle + attention * T.MathUtils.clamp(turn, -1.39, 1.39) * 0.62
    return true
  }
}
