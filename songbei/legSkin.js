import * as T from 'three'
import { humanCloth } from './humanSculpt.js'

// The second joint is relative to the first one. This lets Three keep
// applying the lower joint as the ordinary instance transform for all passes.
// Rest positions span y=-1 (cuff) to +1 (hip), in calf-width units.
// The sleeve uses the same convention at the elbow, with shorter IK links.
function bend(shader, arm = false) {
  const joint = arm ? 'elbowJoint' : 'thighJoint'
  shader.vertexShader =
    'attribute float proximal; attribute mat4 ' +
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
 // The inside of a bent elbow/knee gathers, the outside stretches.
 // Use the relative bone rotation in both the colour and shadow passes.
 vec3 axis=normalize(${joint}[1].xyz);
 float bendWeight=smoothstep(.026,.9,1.-axis.y);
 float arcY=position.y+.089*position.x;
 float inside=smoothstep(-.14,.45,position.z*${arm ? '1.' : '-1.'});
 float pinch=inside*bendWeight*exp(-12.*arcY*arcY);
 float folds=1.+pinch*(.119*sin(27.*arcY+1.4)-.064);
 lower.xz*=folds;
 upper.xz*=folds;
 float w=proximal;
 transformed=mix(lower,(${joint}*vec4(upper,1.)).xyz,w);
 `,
      )
      .replace(
        '#include <beginnormal_vertex>',
        `
 #include <beginnormal_vertex>
 mat3 m=mat3(${joint});
 // Normal matrix of the blended linear transform, including local limb scale.
 m[0]*=${arm ? '.88' : '.786'};
 m[1]*=${arm ? '.844' : '.888'};
 m[2]*=${arm ? '.916' : '.742'};
 mat3 lowerScale=mat3(1.);
 lowerScale[1].y=${arm ? '.782' : '.883'};
 m=lowerScale+(m-lowerScale)*proximal;
 mat3 cofactor=mat3(cross(m[1],m[2]),cross(m[2],m[0]),cross(m[0],m[1]));
 objectNormal=normalize(cofactor*normal);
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
