import * as T from 'three'
import { randomSequence } from './geometry.js'

// Bake the branchlets once. Three intersecting fans give a different
// silhouette as the camera turns without a mesh or a draw call per leaf.
function spray(conifer, snow = false) {
  const rand = randomSequence(681)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const c = canvas.getContext('2d')
  const twig = (x, y, u, v, w, color) => {
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(u, v)
    c.strokeStyle = color
    c.lineWidth = w
    c.stroke()
  }
  const shade = (n) => 'hsl(76 17% ' + n + '%)'
  if (conifer) {
    twig(256, 8, 256, 506, 8, '#574332')
    for (let j = 0; j < 33; j++) {
      const top = 445 - j * 13.3
      for (const s of [-1, 1]) {
        const length = (18 + top * 0.48) * (0.76 + 0.24 * rand())
        const slope = 0.2 + rand() * 0.24
        const value = 26 + rand() * 23
        twig(256, top, 256 + s * length, top + length * 0.17, 4, shade(value))
        for (let i = 0; i < length; i += 1.7) {
          const x = 256 + s * i,
            y = top + i * (slope - (0.21 * i) / length)
          const hanging = 7 + rand() * 21
          twig(x, y - 4, x + s * (5 + rand() * 9), y + hanging, 5, shade(value - rand() * 19))
          twig(x, y + 1, x + s * (7 + rand() * 12), y - rand() * 15, 5, shade(value + rand() * 23))
          if (snow && rand() > 0.15)
            twig(x, y - 6, x + s * 10, y - 8 - rand() * 6, 7, shade(69 + rand() * 29))
        }
      }
    }
  } else {
    for (let j = 0; j < 136; j++) {
      const a = j * 2.399963,
        r = Math.sqrt(rand()) * 201
      const x = 256 + Math.cos(a) * r,
        y = 259 + Math.sin(a) * r
      const value = 55 + 28 * rand() - y * 0.063
      twig(256, 341, x, y, 3, shade(33))
      for (let i = 0; i < 60; i++) {
        const b = rand() * Math.PI * 2,
          rr = rand() * 46
        c.fillStyle = shade(value + rand() * 27 - rr * 0.21)
        c.beginPath()
        c.ellipse(
          x + Math.sin(b) * rr,
          y + Math.cos(b) * rr,
          3 + rand() * 5,
          6 + rand() * 7,
          b,
          0,
          Math.PI * 2,
        )
        c.fill()
      }
    }
  }
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  return tex
}
export function groves(materials) {
  const bark = new T.MeshLambertMaterial({ color: 0xffffff })
  const frost = { value: 0 }
  bark.onBeforeCompile = (s) => {
    s.uniforms.snowOnBark = frost
    s.fragmentShader = 'uniform float snowOnBark;\n' + s.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      float top = dot(normalize(vNormal), vec3(viewMatrix[1]));
      diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.65,.73,.84),snowOnBark*smoothstep(.36,.85,top));
    `)
  }
  materials.poplar = ['poplar', bark]
  const movement = { value: new T.Vector2() }
  const foliage = (map) => {
    const m = new T.MeshLambertMaterial({ map, alphaTest: 0.36, side: T.DoubleSide })
    m.onBeforeCompile = (shader) => {
      shader.uniforms.sway = movement
      shader.vertexShader =
        'uniform vec2 sway;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `
       vec3 transformed=position;
       float phase=instanceMatrix[3].x*.31+instanceMatrix[3].z*.18;
       float gust=sin(sway.x*1.7+phase)+.36*sin(sway.x*3.5-phase);
       transformed.x+=sway.y*(.046+.029*gust)*uv.y*uv.y;
     `,
        )
    }
    return m
  }
  const pine = spray(true),
    snowy = spray(true, true)
  const leaves = foliage(spray(false)),
    evergreen = foliage(pine)
  materials.leaf = ['branches', leaves]
  materials.treeTop = ['branches', evergreen]
  return (time, air, month) => {
    frost.value = month === 0 ? 0.74 + 0.26*air.snow : 0
    movement.value.set(time, air.wind)
    leaves.visible = month !== 0
    leaves.color.set([0, 0xffdbbe, 0x87bd53, 0xffa634][month])
    evergreen.map = month ? pine : snowy
    evergreen.color.set(month ? 0x539364 : 0xdceafa)
  }
}
