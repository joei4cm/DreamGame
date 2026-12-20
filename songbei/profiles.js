import * as T from 'three'

// Closed, shared lofts. Cross-sections are [height, width, depth, fore/aft centre] in metres.
// Keep the normals shared between rings, both for curved bodywork and the seams of a padded coat.
function loft(rows, exponent = 0.82, n = 12) {
  const coords = [],
    uv = [],
    indices = []
  const curve = (x) => Math.sign(x) * Math.pow(Math.abs(x), exponent)
  for (const [j, [y, w, d, z = 0]] of rows.entries()) {
    for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * k) / n
      coords.push(w * 0.5 * curve(Math.sin(a)), y, z + d * 0.5 * curve(Math.cos(a)))
      uv.push(k / n, j / (rows.length - 1))
      if (!j) continue
      const a0 = (j - 1) * n + k,
        a1 = (j - 1) * n + ((k + 1) % n)
      indices.push(a0, a1, a0 + n, a1, a1 + n, a0 + n)
    }
  }
  const top = (rows.length - 1) * n
  for (let k = 1; k < n - 1; k++) indices.push(0, k + 1, k, top, top + k, top + k + 1)
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(coords, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}
export const profiles = {
  coat: loft(
    [
      [0.753, 0.39, 0.29],
      [0.77, 0.445, 0.34],
      [0.82, 0.45, 0.34],
      [0.844, 0.437, 0.317],
      [0.91, 0.434, 0.32],
      [0.976, 0.404, 0.318],
      [1.036, 0.42, 0.333],
      [1.066, 0.422, 0.321],
      [1.18, 0.465, 0.334, -0.011],
      [1.305, 0.486, 0.335, -0.014],
      [1.377, 0.482, 0.32, -0.021],
      [1.434, 0.424, 0.26, -0.02],
      [1.473, 0.212, 0.22, -0.026],
    ],
    0.74,
  ),
  head: loft(
    [
      [1.505, 0.064, 0.069, 0.066],
      [1.522, 0.113, 0.116, 0.043],
      [1.554, 0.146, 0.168, 0.014],
      [1.594, 0.167, 0.199, 0.003],
      [1.619, 0.173, 0.209, -0.007],
      [1.644, 0.176, 0.211, -0.009],
      [1.662, 0.177, 0.217, -0.005],
      [1.696, 0.175, 0.211, -0.009],
      [1.737, 0.164, 0.198, -0.013],
      [1.77, 0.114, 0.154, -0.009],
      [1.78, 0.061, 0.087, -0.012],
    ],
    0.83,
    16,
  ),
  limb: loft(
    [
      [-0.5, 0.76, 0.71],
      [-0.435, 0.83, 0.87],
      [-0.31, 0.84, 0.84],
      [-0.276, 0.91, 0.89],
      [-0.1, 0.9, 0.92],
      [0.17, 0.98, 1],
      [0.29, 1, 1],
      [0.428, 0.94, 0.95],
      [0.5, 0.78, 0.74],
    ],
    0.86,
    10,
  ),
  shoe: loft(
    [
      [0.015, 0.125, 0.295, 0.052],
      [0.053, 0.137, 0.319, 0.059],
      [0.087, 0.131, 0.301, 0.051],
      [0.126, 0.127, 0.213, 0.013],
      [0.19, 0.13, 0.149, -0.022],
    ],
    0.67,
    12,
  ),
  crown: loft(
    [
      [0, 0.198, 0.227],
      [0.047, 0.22, 0.239, 0.007],
      [0.09, 0.277, 0.296, 0.019],
      [0.102, 0.259, 0.289, 0.021],
      [0.114, 0.214, 0.206, 0.028],
    ],
    0.93,
    18,
  ),
  shell: loft(
    [
      [0.264, 1.56, 4.01],
      [0.296, 1.745, 4.26],
      [0.407, 1.78, 4.389],
      [0.574, 1.788, 4.434],
      [0.72, 1.8, 4.44],
      [0.787, 1.772, 4.418],
      [0.825, 1.76, 4.362],
      [0.869, 1.74, 3.763, -0.256],
      [0.898, 1.655, 3.129, -0.435],
    ],
    0.21,
    40,
  ),
  roof: loft(
    [
      [1.408, 1.45, 1.79, -0.308],
      [1.458, 1.411, 1.77, -0.308],
      [1.485, 1.324, 1.688, -0.316],
      [1.5, 1.098, 1.221, -0.311],
    ],
    0.35,
    24,
  ),
}
