import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { Texture } from 'three'
import fs from 'node:fs'
globalThis.self = globalThis
const clip = await new GLTFLoader()
  .setKTX2Loader({ load: (u, f) => f(new Texture()) })
  .setMeshoptDecoder(MeshoptDecoder)
  .parseAsync(fs.readFileSync(process.argv[2]).buffer, '')
// Face Cap sample via three.js. Retain both eye axes, lip, cheek and brow timing.
const track = clip.animations[0].tracks[0]
let channels
clip.scene.traverse((m) => {
  if (m.morphTargetDictionary) channels = m.morphTargetDictionary
})
const frames = Array.from(track.times, (_, i) => {
  const read = (k) => track.values[i * track.getValueSize() + channels[k]]
  const pair = (k) => (read(k + '_L') + read(k + '_R')) * 0.5
  return [
    pair('eyeBlink'),
    read('browInnerUp') - pair('browDown'),
    read('eyeLookIn_L') - read('eyeLookOut_L'),
    pair('eyeSquint'),
    pair('eyeLookUp') - pair('eyeLookDown'),
    pair('cheekSquint'),
    pair('mouthSmile') - pair('mouthFrown'),
    read('mouthLeft') - read('mouthRight'),
    read('browOuterUp_L') - read('browOuterUp_R'),
    pair('mouthPress'),
    read('eyeBlink_L') - read('eyeBlink_R'),
    pair('noseSneer'),
    read('jawOpen'),
    read('mouthClose'),
    read('mouthFunnel'),
    read('mouthPucker'),
    pair('mouthStretch'),
    pair('mouthUpperUp'),
    pair('mouthLowerDown'),
    read('mouthRollUpper'),
    read('mouthRollLower'),
    pair('eyeWide'),
    read('jawForward'),
    pair('mouthDimple'),
  ].map((v) => Math.round(v * 100))
})
fs.writeFileSync(new URL('../capture.json', import.meta.url), JSON.stringify(frames) + '\n')
