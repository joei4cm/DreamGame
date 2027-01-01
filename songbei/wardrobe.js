import { fitPanels } from './fibreShape.js'
import { actorTextures } from './actorTextures.js'
import { mediaURL } from './media.js'
// Meshes use original UV islands and rest joints. Each performer owns their
// skeleton; the immutable source geometry and textures are shared between rooms.
import * as T from 'three'
const looks = [['eric'], ['dennis', 'hide'], ['nathan', 'work'], ['sophia']]
const library = new Map()
const vector = (a) => new T.Vector3().fromArray(a)
const down = new T.Vector3(0, -1, 0)
const one = new T.Vector3(1, 1, 1)
const direction = new T.Vector3()
const translation = new T.Matrix4()
const stretch = new T.Matrix4()
const rotation = new T.Quaternion()
const point = new T.Vector3()

export function unpack(buffer) {
  const [n, m] = new Uint32Array(buffer, 0, 2)
  if (!n || n > 65535 || m % 3 || 152 + 21 * n + 2 * m !== buffer.byteLength)
    throw new Error('Invalid actor mesh')
  const bind = new Float32Array(buffer, 8, 36)
  const rest = Array.from({ length: 12 }, (_, i) => vector(bind.subarray(3 * i)))
  const mesh = new T.BufferGeometry()
  let at = 152
  for (const [name, size, Type, factor] of [
    ['position', 3, Int16Array, 15000],
    ['uv', 2, Int16Array, 10000],
    ['normal', 3, Int8Array, 127],
    ['skinIndex', 4, Uint8Array, 0],
    ['skinWeight', 4, Uint8Array, 255],
  ]) {
    const a = new Type(buffer, at, n * size)
    at += a.byteLength
    mesh.setAttribute(name, new T.BufferAttribute(factor ? Float32Array.from(a, (x) => x / factor) : a, size))
  }
  mesh.setIndex(new T.BufferAttribute(new Uint16Array(buffer.slice(at)), 1))
  return { mesh, rest }
}

async function fetchSource(key) {
  const name = './wardrobe/' + key
  const load = (url) =>
    new T.TextureLoader().loadAsync(mediaURL(url)).then((tex) => {
      tex.flipY = false
      tex.anisotropy = 4
      tex.wrapS = tex.wrapT = T.RepeatWrapping
      return tex
    })
  const jacket = key === 'hide' || key === 'work'
  const [model, map, normalMap] = await Promise.all([
    fetch(mediaURL(name + '.bin'))
      .then((r) => {
        if (!r.ok) throw Error(name)
        return r.arrayBuffer()
      })
      .then(unpack),
    load(name + '.webp'),
    jacket ? load(name + '-n.webp') : null,
  ])
  map.colorSpace = T.SRGBColorSpace
  fitPanels(model.mesh)
  return { ...model, key, map, normalMap }
}
function sources(id) {
  if (!library.has(id)) {
    library.set(id, null)
    Promise.all(looks[id].map(fetchSource))
      .then((data) => library.set(id, data))
      .catch((error) => console.warn('Using fitted cloth for this visit', error))
  }
  return library.get(id)
}

// Bind the original bone to -Y, then swing to the measured CMU/IK target.
// Axial length correction leaves the radius of the limb unchanged.
function segment(out, from, to, a, b) {
  point.fromArray(a)
  direction.fromArray(b).sub(point)
  const length = Math.max(0.001, direction.length())
  direction.divideScalar(length)
  rotation.setFromUnitVectors(down, direction)
  out.compose(point, rotation, one)
  stretch.makeScale(1, length / from.distanceTo(to), 1)
  out.multiply(stretch)
  rotation.setFromUnitVectors(direction.subVectors(to, from).normalize(), down)
  out.multiply(stretch.makeRotationFromQuaternion(rotation))
  out.multiply(translation.makeTranslation(-from.x, -from.y, -from.z))
}
export function driveRig(rest, bones, pose) {
  const { sides, body, turn, tilt, lean } = pose
  rotation.setFromEuler(new T.Euler(lean, turn, tilt, 'YXZ'))
  bones[0].matrix
    .compose(point.fromArray(body), rotation, one)
    .multiply(translation.makeTranslation(0, -0.946, 0))
  for (let i = 0; i < 2; i++) {
    const j = 1 + i * 5,
      r = i * 6
    const { hip, knee, foot, shoulder, elbow, wrist } = sides[i]
    segment(bones[j].matrix, rest[r], rest[r + 1], hip, knee)
    segment(bones[j + 1].matrix, rest[r + 1], rest[r + 2], knee, foot.ankle)
    const ankle = rest[r + 2]
    const sole = bones[j + 2].matrix
    rotation.setFromEuler(new T.Euler(foot.toe, foot.yaw, 0, 'YXZ'))
    sole
      .compose(point.fromArray(foot.heel), rotation, one)
      .multiply(translation.makeTranslation(-ankle.x, 0, -ankle.z))
    segment(bones[j + 3].matrix, rest[r + 3], rest[r + 4], shoulder, elbow)
    segment(bones[j + 4].matrix, rest[r + 4], rest[r + 5], elbow, wrist)
  }
  for (const bone of bones) bone.matrixWorldNeedsUpdate = true
}

function makePart(data) {
  const { key, mesh, normalMap, map, rest } = data
  const dye = { value: new T.Color() },
    exposure = { value: new T.Vector2() }
  const material = new T.MeshStandardMaterial({ map, normalMap, roughness: 0.72, side: T.DoubleSide })
  material.normalScale.set(0.69, -0.69)
  material.customProgramCacheKey = () => key
  material.onBeforeCompile = (shader) => {
    shader.uniforms.dye = dye
    shader.uniforms.climate = exposure
    shader.uniforms.fibres = { value: actorTextures().fibres }
    shader.vertexShader =
      'varying vec3 cloth;varying float sky;\n' +
      shader.vertexShader
        .replace('#include <begin_vertex>', '#include <begin_vertex>\ncloth=position;')
        .replace(
          '#include <defaultnormal_vertex>',
          '#include <defaultnormal_vertex>\n sky=max(0.,dot(normalize(transformedNormal),viewMatrix[1].xyz));',
        )
    shader.fragmentShader =
      'uniform sampler2D fibres; uniform vec3 dye; uniform vec2 climate; varying float sky;varying vec3 cloth;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
      #include <map_fragment>
      float y=cloth.y;
      float l=dot(diffuseColor.rgb,vec3(.3,.6,.1));
      ${
        key === 'eric' || key === 'sophia'
          ? `
      float top=smoothstep(.91,.99,y);
      ${
        key === 'sophia'
          ? `
        // Keep the asymmetric shirt tails dyed and darken the summer shoes.
        top=max(top,smoothstep(.18,.36,l)*smoothstep(.62,.69,y));
        if(y<.14) diffuseColor.rgb=vec3(.065,.038,.024)*(.36+l*1.1);
        if(y<.66 && diffuseColor.r>diffuseColor.b*1.2) diffuseColor.rgb=vec3(.034,.037,.046);
      `
          : ''
      }
      float sleeve=smoothstep(.16,.25,abs(cloth.x));
      vec3 pigment=dye*clamp(pow(l,.47)*${key === 'eric' ? '3.25' : '1.32'},.19,2.1);
      float weave=sin(1435.*(y+cloth.x*.11))*sin(1238.*(cloth.x+cloth.z));
      pigment*=1.+.097*weave*(1.-smoothstep(.001,.003,fwidth(y)));
      diffuseColor.rgb=mix(diffuseColor.rgb*1.7,pigment*mix(1.,.61,sleeve),top);
      `
          : normalMap
            ? `
      diffuseColor.rgb=mix(diffuseColor.rgb,dye*l*6.,.43)*${key === 'hide' ? '2.35' : '3.1'};
      `
            : `diffuseColor.rgb*=1.56;
      ${
        key === 'dennis'
          ? `
      float weave=.92+.08*sin(cloth.x*354.-cloth.y*217.);
      vec3 denim=vec3(.041,.049,.066)*weave*(.36+min(1.,l*12.));
      diffuseColor.rgb=mix(diffuseColor.rgb,denim,smoothstep(.49,.685,y));`
          : ''
      }`
      }
      float grit=fract(52.982*fract(dot(floor(cloth.xy*381.+cloth.z*184.),vec2(.06711,.00584))));
      // Subpixel flecks converge to a soft snow cover. Keep the coat's
      // creases and stitched shoulder line readable from the chase camera.
      float detail=1.-smoothstep(.0015,.006,length(fwidth(cloth)));
      ${
        normalMap || key === 'eric'
          ? `
      // Work coats are cut with a joined shoulder panel, and two darts
      // that let the fabric expand over the shoulder blades. These widths
      // are in metres in the unposed scan. Integrate the stitching as the
      // player recedes, rather than letting the contrast flicker.
      float ax=abs(cloth.x);
      float panel=smoothstep(.024,.084,-cloth.z)*(1.-smoothstep(.16,.202,ax))*smoothstep(.944,1.04,y);
      float yoke=y-${key === 'work' ? '1.274' : '1.314'}+.193*ax+.004*sin(43.*cloth.x);
      float dart=ax-.106-.181*(y-1.12)+.005*sin(22.*y);
      float border=min(abs(yoke),abs(dart)+max(0.,yoke));
      float aa=max(.0008,.65*fwidth(border));
      float seam=1.-smoothstep(.001,.004+aa,border);
      float hem=1.-smoothstep(.001,.003+aa,abs(border-.006));
      float thread=.66+.34*detail*cos(871.*(y+cloth.x));
      float fold=exp(-760.*dart*dart)*(1.-smoothstep(-.035,.002,yoke));
      float raised=smoothstep(-.01,.012,yoke);
      diffuseColor.rgb*=1.+panel*(.14*raised-.24*fold-.49*seam+.31*hem*thread)*min(1.,.007/aa);
      diffuseColor.rgb+=panel*vec3(.025,.016,.008)*hem*thread*min(1.,.005/aa);
      // Soft wear on the crook of the arm and pressure folds behind the elbow.
      float elbow=1.-smoothstep(.014,.108,abs(ax-${key === 'eric' ? '.361' : '.413'}));
      float cuff=elbow*smoothstep(.8,.93,y);
      diffuseColor.rgb*=1.+cuff*(.18+.12*cos(126.*ax+23.*y+12.*cloth.z));
      `
          : ''
      }
      // Retarget relief from the two garment panels to the undeformed
      // shoulder and seat. Restrict the pocket seam to the back of the jeans.
      if(textureSize(fibres,0).x>1) {
        float clothX=abs(cloth.x);
        float backPanel=smoothstep(.015,.091,-cloth.z);
        vec2 torsoUV=vec2(.5+cloth.x*2.14,.5+(y-1.173)*1.96);
        vec2 denimUV=vec2(.5+cloth.x*1.96,.5+(y-.721)*2.05);
        float torsoMask=backPanel*smoothstep(.939,1.053,y)*(1.-smoothstep(1.292,1.389,y))
          *(1.-smoothstep(.118,.179,clothX));
        float jeanMask=backPanel*smoothstep(.539,.704,y)*(1.-smoothstep(.838,.93,y))
          *(1.-smoothstep(.159,.2,clothX));
        vec2 fitting=mix(vec2(.5,0.)+.5*clamp(denimUV,.079,.93),.5*clamp(torsoUV,.079,.93),step(.94,y));
        vec3 wrinkles=texture2D(fibres,fitting).rgb-.5;
        diffuseColor.rgb*=1.+(torsoMask+jeanMask)*clamp(1.88*wrinkles.r+.32*wrinkles.g,-.39,.49);
      }
      float drift=.82+.18*sin(86.*cloth.x+34.*cloth.z+11.*y);
      float dust=smoothstep(.39,.97,sky)*mix(.18,smoothstep(.61,.96,grit),detail)*drift;
      float boot=1.-smoothstep(.095,.2,y);
      diffuseColor.rgb*=1.-.21*boot*(.6+.4*climate.x);
      diffuseColor.rgb*=1.-.24*smoothstep(1.29,1.44,y)*(1.-smoothstep(.07,.17,abs(cloth.x)));
      diffuseColor.rgb*=1.-.31*climate.x*(.3+.7*sky);
      diffuseColor.rgb+=climate.y*dust*vec3(.38,.43,.48);
    `,
      )
    if (normalMap) {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        // A worn leather shoulder has a lower roughness than cotton drill.
        roughnessFactor=clamp(${key === 'hide' ? '.57' : '.79'}+.10*(grit-.5)*detail
          -.09*raised*panel-.21*climate.x*(.4+.6*sky)+.16*climate.y*dust,.25,.94);`,
      )
    }
  }
  const rig = new T.SkinnedMesh(mesh, material)
  rig.frustumCulled = false
  rig.castShadow = rig.receiveShadow = true
  rig.name = 'scan-' + key
  const bones = Array.from({ length: 11 }, () => {
    const bone = new T.Bone()
    bone.matrixAutoUpdate = false
    rig.add(bone)
    return bone
  })
  rig.bind(new T.Skeleton(bones), new T.Matrix4())
  return {
    rig,
    update(pose) {
      dye.value.setHex(pose.coat)
      exposure.value.set(pose.wet || 0, pose.snow || 0)
      material.roughness = (normalMap ? 0.57 : 0.83) - 0.24 * (pose.wet || 0)
      driveRig(rest, bones, pose)
    },
  }
}
export function prepareOutfit(id) {
  if (looks[id] && typeof window !== 'undefined') sources(id)
}
export function wardrobe(scene) {
  const pools = new Map()
  function fit(id, x, y, z, yaw, size, height, coat, wet, snow) {
    if (!looks[id] || typeof window === 'undefined') return
    const data = sources(id)
    if (!data) return
    if (!pools.has(id)) pools.set(id, { items: [], used: 0 })
    const pool = pools.get(id)
    const i = pool.used++
    if (!pool.items[i]) {
      const group = new T.Group()
      const parts = data.map(makePart)
      for (const part of parts) group.add(part.rig)
      scene.add(group)
      pool.items.push({ group, parts })
    }
    const { group, parts } = pool.items[i]
    group.visible = true
    group.position.set(x, y, z)
    group.rotation.y = yaw
    group.scale.set(size, height, size)
    return (pose) => {
      for (const part of parts) part.update({ ...pose, coat, wet, snow })
    }
  }
  return {
    fit,
    flush() {
      for (const pool of pools.values()) {
        for (let i = pool.used; i < pool.items.length; i++) pool.items[i].group.visible = false
        pool.used = 0
      }
    },
  }
}
