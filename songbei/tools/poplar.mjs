// Generate just the bare wood during the build. No EZ Tree demo textures
// or browser-side tree generation. Units are metres in the street scene.
import * as T from 'three'
export async function poplar() {
  const load = T.TextureLoader.prototype.load
  try {
    T.TextureLoader.prototype.load = () => new T.Texture()
    const { Tree } = await import('@dgreenheck/ez-tree')
    const tree = new Tree()
    tree.options.seed = 1996
    tree.options.bark.textured = false
    Object.assign(tree.options.branch, {
      levels: 3,
      children: [8, 3, 2],
      sections: [10, 5, 3, 2],
      segments: [7, 5, 4, 3],
      length: [6, 2.55, 1.23, 0.68],
      angle: [0, 41, 42, 48],
      start: [0, 0.34, 0.28, 0.38],
      gnarliness: [0.035, 0.18, 0.24, 0.34],
      radius: [0.181, 0.55, 0.54, 0.58],
    })
    tree.options.leaves.count = 0
    tree.generate()
    const { verts, indices } = tree.branches
    if (verts.some((n) => !Number.isFinite(n) || Math.abs(n) > 16)) throw Error('Invalid tree')
    return [
      Buffer.from(Int16Array.from(verts, (n) => Math.round(n * 2000)).buffer).toString('base64'),
      Buffer.from(Uint16Array.from(indices).buffer).toString('base64'),
    ]
  } finally {
    T.TextureLoader.prototype.load = load
  }
}
