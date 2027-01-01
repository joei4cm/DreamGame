import { localize } from '../languages/build.mjs'
import { build } from 'esbuild'
import { cpSync, copyFileSync, readFileSync } from 'node:fs'
import { poplar } from './tools/poplar.mjs'
await build({
  define: { __POPLAR__: JSON.stringify(await poplar()) },
  entryPoints: ['main.js'],
  bundle: true,
  minify: true,
  outfile: 'dist/game.js',
  banner: {
    js: `/* ${readFileSync('node_modules/three/LICENSE', 'utf8')}
Body surfaces from Renderpeople, Arion Digital, deep3dstudio, Thunk3D scanner. Jackets by Kristen Appleby and zacharykozak. Registered relief from FletchTech, restore50, tojek_vfx and Artyom Tarakanov. CC BY 4.0, see ./cast-LICENSE.txt.
Adapted head scan, diffuse and normal maps by Lee Perry-Smith / Infinite-Realities (CC BY 3.0).
https://www.ir-ltd.net/infinite-3d-head-scan-released/
https://creativecommons.org/licenses/by/3.0/
Blink, gaze and brow timing derived from the Face Cap sample via three.js.
https://github.com/mrdoob/three.js/pull/22514
*/`,
  },
})
for (const f of ['index.html', 'style.css', 'midnight.css', 'crossfire.css', 'kit.css'])
  copyFileSync(f, 'dist/' + f)

cpSync('wardrobe', 'dist/wardrobe', { recursive: true })
cpSync('speech', 'dist/speech', { recursive: true })
copyFileSync('skin.jpg', 'dist/skin.jpg')
for (const f of [
  'winter.webp',
  'wood-grain.png',
  'masonry.jpg',
  'masonry-normal.jpg',
  'finishes-LICENSE.txt',
  'engine-LICENSE.txt',
  'sign.woff',
  'sign-OFL.txt',
  'winter.css',
  'visitor-LICENSE.txt',
  'cast-LICENSE.txt',
  'visitor.bin',
  'visitor.webp',
  'visitor-n.webp',
  'twill.png',
  'cast.webp',
  'tailoring.webp',
  'complexion.jpg',
  'LeePerrySmith_License.txt',
])
  copyFileSync(f, 'dist/' + f)
localize()
