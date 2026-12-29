import { LoadingManager, TextureLoader, RepeatWrapping } from 'three'

let textures
// Begin while the poster is visible. The first portrait can otherwise be
// painted without its skin and stay that way on a renderer that idles.
export function actorTextures(ready) {
  if (!textures) {
    const loader = new TextureLoader(new LoadingManager(ready))
    const weave = loader.load('./twill.png')
    weave.wrapS = weave.wrapT = RepeatWrapping
    textures = {
      weave,
      castMap: loader.load('./cast.webp'),
      reliefMap: loader.load('./tailoring.webp'),
      pores: loader.load('./skin.jpg'),
      complexion: loader.load('./complexion.jpg'),
    }
  }
  return textures
}
