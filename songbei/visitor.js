// Adapted from "3d scan man 1" by rusttm88 (CC BY 4.0), see visitor-LICENSE.txt.
// Prepare once while the player is outside. The rest pose is in metres, facing +Z.
import * as T from 'three'
let assets
function load() {
  const mesh = fetch('./visitor.bin')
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
  return Promise.all([mesh, new T.TextureLoader().loadAsync('./visitor.webp')])
}
export function visitor(scene) {
  let actor,
    currentVisit,
    ready = false
  const clock = { value: 0 },
    stepPhase = { value: 0 },
    stride = { value: 0 },
    glance = { value: 0 },
    jaw = { value: 0 }
  assets ??= load()
  assets
    .then(([geo, map]) => {
      map.flipY = false
      map.colorSpace = T.SRGBColorSpace
      const mat = new T.MeshStandardMaterial({ map, roughness: 0.83 })
      mat.onBeforeCompile = (s) => {
        Object.assign(s.uniforms, { clock, stepPhase, stride, glance, jaw })
        s.vertexShader =
          'uniform float clock,stepPhase,stride,glance,jaw;\n' +
          s.vertexShader.replace(
            '#include <begin_vertex>',
            `
        vec3 transformed=position;
        // Blend the neck, chin, arms, ribcage and pelvis separately.
        float h=position.y, side=sign(position.x);
        float neck=smoothstep(1.475,1.586,h);
        float arm=smoothstep(.166,.228,abs(position.x))*(1.-smoothstep(.91,1.39,h))*smoothstep(.64,.81,h);
        float yaw=neck*glance;
        float swing=side*cos(stepPhase)*stride;
        float swingLeg=side*sin(stepPhase);
        float leg=1.-smoothstep(.67,.94,h);
        float bend=stride*max(0.,swingLeg);
        float rot=swing*.367*leg-swing*.29*arm;
        float pivot=mix(.9,1.368,arm);
        vec2 limb=transformed.yz-vec2(pivot,0.);
        transformed.yz=mat2(cos(rot),-sin(rot),sin(rot),cos(rot))*limb+vec2(pivot,0.);
        transformed.z-=bend*.117*(1.-smoothstep(.05,.45,h));
        transformed.y=mix(transformed.y,h,leg*(1.-smoothstep(.13,.53,h)))+bend*.064*leg-.036*stride*cos(stepPhase)*cos(stepPhase)*smoothstep(.08,.88,h);
        float lips=exp(-dot((position-vec3(.005,1.587,.135))*vec3(19.,39.,16.),(position-vec3(.005,1.587,.135))*vec3(19.,39.,16.)));
        transformed.y-=lips*jaw*.021;
        transformed.xz=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*transformed.xz;
        transformed.z+=arm*.04*sin(1.51*clock+side*.81)+.008*sin(2.13*clock)*smoothstep(1.,1.23,h)*(1.-neck);
        transformed.x+=.026*sin(.87*clock)*smoothstep(.14,.95,h);
        transformed.y+=.005*sin(2.13*clock)*smoothstep(.97,1.5,h);
      `,
          )
      }
      actor = new T.Mesh(geo, mat)
      actor.visible = false
      scene.add(actor)
    })
    .catch(() => {
      // Offline or incomplete download: retain the local articulated guest.
    })
  // Keep the same model for the entire visit, even on a slow connection.
  return (at, t, player, face) => {
    if (currentVisit !== player) {
      currentVisit = player
      ready = !!actor
    }
    if (actor) actor.visible = !!at && ready
    if (!at || !ready) return false
    clock.value = t
    stepPhase.value = ((at.walk || 0) * Math.PI) / 0.65
    stride.value = at.pace || 0
    jaw.value = face?.jaw || 0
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
