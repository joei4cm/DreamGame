import * as T from 'three'
import { humanCloth } from './humanSculpt.js'

// The second joint is relative to the first one. This lets Three keep
// applying the lower joint as the ordinary instance transform for all passes.
// Rest positions span y=-1 (cuff) to +1 (hip), in calf-width units.
// The sleeve uses the same convention at the elbow, with shorter IK links.
function bend(shader, arm = false) {
  const joint = arm ? 'elbowJoint' : 'thighJoint'
  shader.vertexShader =
    'attribute mat4 ' +
    joint +
    ';\n' +
    shader.vertexShader
      .replace(
        '#include <begin_vertex>',
        `
 #include <begin_vertex>
 ${
   arm
     ? `
 vec3 lower=vec3(position.x,.391+.782*position.y,position.z);
 vec3 upper=vec3(.88*position.x,-.344+.844*position.y,.916*position.z);
 `
     : `
 vec3 lower=vec3(position.x,.383+.883*position.y,position.z);
 vec3 upper=vec3(.786*position.x,-.388+.888*position.y,.742*position.z);`
 }
 float w=smoothstep(-.28,.28,position.y);
 transformed=mix(lower,(${joint}*vec4(upper,1.)).xyz,w);
 `,
      )
      .replace(
        '#include <beginnormal_vertex>',
        `
 #include <beginnormal_vertex>
 mat3 m=mat3(${joint});
 vec3 n=normalize(m*(normal*${arm ? 'vec3(.88,1.,.916)' : 'vec3(.786,1.,.742)'}));
 objectNormal=normalize(mix(normal,n,smoothstep(-.28,.28,position.y)));
 `,
      )
}
export const trousers = humanCloth.clone()
trousers.onBeforeCompile = (shader) => {
  humanCloth.onBeforeCompile(shader)
  bend(shader)
}
export const kneeDepth = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking })
kneeDepth.onBeforeCompile = (shader) => bend(shader)
export const sleeves = humanCloth.clone()
sleeves.onBeforeCompile = (shader) => {
  humanCloth.onBeforeCompile(shader)
  bend(shader, true)
}
export const elbowDepth = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking })
elbowDepth.onBeforeCompile = (shader) => bend(shader, true)
export function jointGeometry(template, capacity, arm = false) {
  const g = template.clone()
  g.setAttribute(
    arm ? 'elbowJoint' : 'thighJoint',
    new T.InstancedBufferAttribute(new Float32Array(16 * capacity), 16).setUsage(T.DynamicDrawUsage),
  )
  return g
}
const lower = new T.Matrix4(),
  upper = new T.Matrix4()
export function bindJoints(mesh, distal, proximal, count) {
  const joint = mesh.geometry.attributes.thighJoint ?? mesh.geometry.attributes.elbowJoint
  for (let i = 0; i < count; i++) {
    lower.fromArray(distal, 16 * i).invert()
    upper.fromArray(proximal, 16 * i)
    lower.multiply(upper).toArray(joint.array, 16 * i)
  }
  joint.needsUpdate = true
}
