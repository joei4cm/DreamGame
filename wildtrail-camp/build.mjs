import { localize } from '../languages/build.mjs'
import { readFileSync, writeFileSync, renameSync } from 'node:fs'

const portable = process.argv[2] === 'portable'
const path = portable ? 'portable/index.html' : 'dist/index.html'
localize(path)
const credits = readFileSync('node_modules/three/LICENSE', 'utf8')
writeFileSync(path, readFileSync(path, 'utf8') + '\n<!-- ' + credits + ' -->')
if (portable) renameSync(path, 'portable/WildTrail.html')
