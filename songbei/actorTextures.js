import { mediaURL } from './media.js'
import { LoadingManager, TextureLoader, RepeatWrapping } from 'three'

let textures
// Begin while the poster is visible. The first portrait can otherwise be
// painted without its skin and stay that way on a renderer that idles.
export function actorTextures(ready) {
  if (!textures) {
    const loader = new TextureLoader(new LoadingManager(ready))
    const weave = loader.load(mediaURL('./twill.png'))
    weave.wrapS = weave.wrapT = RepeatWrapping
    textures = {
      weave,
      fibres: loader.load(mediaURL('./wardrobe/fibres.webp')),
      castMap: loader.load(mediaURL('./cast.webp')),
      reliefMap: loader.load(mediaURL('./tailoring.webp')),
      pores: loader.load(mediaURL('./skin.jpg')),
      complexion: loader.load(mediaURL('./complexion.jpg')),
    }
  }
  return textures
}
