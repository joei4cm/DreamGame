import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function pivot(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

// Build one indexed, vertex-coloured surface per moving part. Coordinates
// belong to that part; normal matrices preserve the shading on stretched forms.
export function craft() {
  const position = [],
    normal = [],
    color = [],
    index = [];
  const v = new T.Vector3(),
    mat = new T.Matrix4(),
    nm = new T.Matrix3();
  function shape(geo, ink, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, rz = 0, rx = 0, ry = 0) {
    const c = new T.Color(ink),
      p = geo.attributes.position,
      n = geo.attributes.normal,
      start = position.length / 3;
    mat.makeRotationFromEuler(new T.Euler(rx, ry, rz, 'YXZ'));
    mat.scale(v.set(w, h, d)).setPosition(x, y, z);
    nm.getNormalMatrix(mat);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(mat);
      position.push(v.x, v.y, v.z);
      v.fromBufferAttribute(n, i).applyNormalMatrix(nm);
      normal.push(v.x, v.y, v.z);
      const ao = 0.89 + 0.11 * v.y;
      color.push(c.r * ao, c.g * ao, c.b * ao);
    }
    for (let i = 0; i < (geo.index?.count ?? p.count); i++)
      index.push(start + (geo.index ? geo.index.array[i] : i));
    geo.dispose();
  }
  function ball(c, x, y, z, w, h = w, d = w, rz = 0, rx = 0, ry = 0, n = 12) {
    shape(new T.SphereGeometry(1, n, Math.max(5, ((n * 2) / 3) | 0)), c, x, y, z, w, h, d, rz, rx, ry);
  }
  function box(c, x, y, z, w, h, d, r = 0, rz = 0, rx = 0, ry = 0) {
    shape(
      r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d),
      c,
      x,
      y,
      z,
      1,
      1,
      1,
      rz,
      rx,
      ry,
    );
  }
  function line(c, r, ...points) {
    const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
    shape(new T.TubeGeometry(path, points.length === 2 ? 1 : points.length * 3, r, 6), c);
  }
  function mesh(
    parent,
    cast = true,
    receive = false,
    material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.84 }),
  ) {
    const g = new T.BufferGeometry();
    for (const [key, list] of Object.entries({ position, normal, color }))
      g.setAttribute(key, new T.Float32BufferAttribute(list, 3));
    g.setIndex(index);
    const o = new T.Mesh(g, material);
    o.castShadow = cast;
    o.receiveShadow = receive;
    parent.add(o);
    return o;
  }
  return { ball, box, line, shape, mesh };
}

export function contact(parent, w, d, z = 0) {
  const geo = new T.CircleGeometry(1, 24).rotateX(-Math.PI / 2);
  const o = new T.Mesh(
    geo,
    new T.ShaderMaterial({
      vertexShader:
        'varying vec2 st;void main(){st=2.*uv-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 st;void main(){float f=1.-dot(st,st);gl_FragColor=vec4(.19,.105,.06,.38*f*f);}',
      transparent: true,
      depthWrite: false,
    }),
  );
  o.position.set(0, 0.028, z);
  o.scale.set(w, 1, d);
  parent.add(o);
  return o;
}
