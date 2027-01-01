import * as T from 'three'
import { randomSequence } from './geometry.js'

// A continuous painted horizon, fixed to the compass. It fills the gap
// beyond the last simulated block without adding inaccessible streets.
function distantWorks() {
  const canvas = document.createElement('canvas')
  canvas.width = 3072
  canvas.height = 256
  const c = canvas.getContext('2d'),
    rand = randomSequence(436)
  function paint(x, y, w, h, color) {
    c.fillStyle = color
    c.fillRect(x, y, w, h)
  }
  for (const depth of [0, 1]) {
    const ink = depth ? '#102738' : '#526673'
    for (let x = 0; x < canvas.width;) {
      const w = 22 + Math.floor(61 * rand()),
        h = (depth ? 15 : 23) + Math.floor((depth ? 34 : 56) * rand())
      const y = canvas.height - h
      paint(x, y, w, h, ink)
      paint(x + 3, y - 3, w - 6, 3, ink)
      if (rand() < 0.43) paint(x + w * 0.35, y - 9, 12, 9, ink)
      if (rand() < 0.19) {
        const tower = 30 + rand() * 71
        paint(x + 5, y - tower, 5, tower, ink)
        for (let j = 0; j < 3; j++) paint(x + 5, y - tower + 5 + j * 10, 5, 3, '#935d48')
        paint(x + 6, y - tower - 2, 2, 2, '#ff5231')
      }
      for (let col = x + 4; col < x + w - 5; col += 7)
        for (let row = y + 5; row < 255; row += 9) {
          const v = rand()
          if (v > 0.54) paint(col, row, 3, 4, v > 0.8 ? '#ffb569' : '#8298a1')
        }
      x += w + (rand() < 0.08 ? 21 : 0)
    }
  }
  const tex = new T.CanvasTexture(canvas)
  tex.wrapS = T.RepeatWrapping
  return tex
}
export function makeSky(scene, noise) {
  const uniforms = {
    horizon: { value: distantWorks() },
    fogTint: { value: scene.fog.color },
    grain: { value: noise },
    light: { value: 1 },
    dusk: { value: 0 },
    cloud: { value: 0 },
    mist: { value: 0 },
    clock: { value: 0 },
    solar: { value: new T.Vector3() },
    flash: { value: 0 },
    storm: { value: 0 },
  }
  const sky = new T.Mesh(
    new T.SphereGeometry(119, 40, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms,
      vertexShader: `varying vec3 bearing;
    void main(){ bearing=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `
    varying vec3 bearing;
    uniform sampler2D horizon,grain; uniform vec3 fogTint,solar;
    uniform float light,dusk,cloud,mist,clock,flash,storm;
    void main(){
      vec3 ray=normalize(bearing);
      float h=max(.0,ray.y);
      float ring=atan(ray.x,ray.z)/6.283185+.5;
      vec3 sunsetDir=normalize(vec3(solar.x,.09,solar.z));
      float facing=max(.0,dot(ray,sunsetDir));

      float sun=length(ray-solar);
      vec3 low=mix(vec3(.03,.083,.125),vec3(.68,.79,.9),light);
      vec3 high=mix(vec3(.004,.012,.042),vec3(.068,.26,.56),light);
      vec3 sky=mix(low,high,smoothstep(.0,.58,h));
      sky=mix(sky,vec3(1.,.348,.097),dusk*(.38+.57*facing)*(1.-smoothstep(.0,.42,h)));
      vec2 uv=ray.xz/(h+.11)*.109+vec2(clock*.0031,0.);
      float billow=texture2D(grain,uv*.49).r*.64+texture2D(grain,uv*1.41+vec2(0.,clock*.001)).r*.27+texture2D(grain,uv*3.71).r*.09;
      float band=smoothstep(.46,.724,billow+.345*(cloud-.43));
      vec3 vapor=mix(vec3(.033,.067,.11),vec3(.72,.78,.83),light)*(1.25-billow*.57)*(1.-storm*.56);
      sky=mix(sky,vapor,band*smoothstep(0.,.18,h));
      // Silver lining on thin edges of clouds, amber at low elevations.
      sky+=mix(vec3(1.,.82,.65),vec3(1.,.38,.12),dusk)*band*(1.-band)*light*(1.-storm)*exp(-3.3*sun)*1.9;
      if(flash>.005 && h>.026 && h<.62){
        // A strike keeps its bearing through the flash and afterglow.
        float cycle=floor((clock+5.2)/17.);
        float dx=fract(ring-.27-cycle*.38197+.5)-.5;
        float branch=h-.31;
        float jag=(texture2D(grain,vec2(h*2.8,.42)).r-.5)*.046+
              (texture2D(grain,vec2(h*.36,.63)).r-.5)*.11;
        float strike=dx+jag+.039*branch;
        float side=strike-branch*.127+.003*sin(h*160.);
        float glow=exp(-abs(strike)*124.)*.37+exp(-abs(strike)*1470.)*2.7;
        glow+=exp(-abs(side)*1800.)*smoothstep(.11,.25,h)*(1.-smoothstep(.28,.32,h));
        sky+=vec3(.56,.72,1.)*flash*glow*(1.-smoothstep(.32,.62,h));
      }
      sky+=vec3(.35,.54,.79)*flash*(.35+band)*(.32+.68*facing);
      sky+=vec3(1.,.62,.24)*dusk*pow(facing,31.)*(1.-band*.76);
      sky+=vec3(1.,.84,.56)*light*(1.-.98*cloud)*(1.-band)*(.58*exp(-9.*sun)+1.-smoothstep(.033,.036,sun));
      float moon=length(ray-normalize(vec3(-.31,.254,-.89)));
      sky+=vec3(.68,.81,.94)*(1.-light)*(1.-band)*(.21*exp(-13.*moon)+1.-smoothstep(.024,.027,moon));
      vec4 town=texture2D(horizon,vec2(ring,(ray.y+.033)*2.03));
      float windows=smoothstep(.6,.94,town.r);
      vec3 skyline=mix(vec3(.003,.012,.023),vec3(.28,.37,.42),light)*(.43+town.g);
      skyline+=windows*vec3(.31,.147,.047)*(1.-light);
      sky=mix(sky,skyline,town.a*(.69-.53*mist)*(1.-storm*.54)*(1.-smoothstep(.29,.39,h)));
      sky=mix(sky,low,.52*mist);
      sky=mix(sky,fogTint,(.59+.35*max(mist,storm))*(1.-smoothstep(.0,.14,h)));
      gl_FragColor=vec4(sky,1.);
      #include <colorspace_fragment>
    }`,
    }),
  )
  sky.renderOrder = -1
  scene.add(sky)
  return (camera, solar, t, state, day, dusk) => {
    sky.position.copy(camera.position)
    const u = uniforms
    u.light.value = day
    u.dusk.value = dusk
    u.cloud.value = state.cloud
    u.mist.value = state.fog
    u.flash.value = state.flash
    u.storm.value = state.storm
    u.clock.value = t
    u.solar.value.copy(solar)
  }
}

// World-anchored drops. Each instance carries a streak and an impact ring.
// Wrap only at the far edges of the field, never in the player's near plane.
export function rainField(scene, compact) {
  const geometry = new T.InstancedBufferGeometry()
  const coords = []
  for (let layer = 0; layer < 2; layer++)
    for (const [x, y] of [
      [-1, 0],
      [1, 0],
      [1, 1],
      [-1, 0],
      [1, 1],
      [-1, 1],
    ])
      coords.push(x, y, layer)
  geometry.setAttribute('position', new T.Float32BufferAttribute(coords, 3))
  const count = compact ? 1740 : 3350,
    rand = randomSequence(490)
  geometry.setAttribute(
    'seed',
    new T.InstancedBufferAttribute(
      Float32Array.from({ length: count * 4 }, () => rand()),
      4,
    ),
  )
  const clock = { value: 0 },
    power = { value: 0 },
    wind = { value: 0 }
  const mesh = new T.Mesh(
    geometry,
    new T.ShaderMaterial({
      uniforms: { clock, power, wind },
      depthWrite: false,
      transparent: true,
      side: T.DoubleSide,
      forceSinglePass: true,
      vertexShader: `attribute vec4 seed;
    uniform float clock,power,wind;
    varying vec2 uvRain;
    varying float opacity,layer;
    void main(){
      float phase=fract(seed.z+clock*(.84+seed.w*.59));
      vec2 center=cameraPosition.xz;
      vec2 drop=mod(seed.xy*29.-center+14.5,29.)-14.5;
      vec3 point=vec3(center.x+drop.x,.031,center.y+drop.y);
      vec3 across=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x);
      float height=(1.-phase)*10.;
      layer=position.z;
      uvRain=vec2(position.x,position.y*2.-1.);
      opacity=power*(1.-smoothstep(9.,14.,length(drop)));
      if(layer<.5){
        float y=height+position.y*(.18+seed.w*.23);
        point+=vec3(-wind*y*.34,y,y*.064)+across*position.x*.012;
        opacity*=.69*(1.-position.y*.87)*smoothstep(.56,1.94,length(cameraPosition-point));
      }else{
        point.xz+=uvRain*(.025+phase*.30);
        opacity*=.51*(1.-smoothstep(0.,.46,phase));
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    }`,
      fragmentShader: `varying vec2 uvRain;varying float opacity,layer;
    void main(){
      float a=layer<.5?1.-abs(uvRain.x):1.-smoothstep(.025,.19,abs(length(uvRain)-.75));
      gl_FragColor=vec4(.76,.876,.978,opacity*a);
    }`,
    }),
  )
  mesh.frustumCulled = false
  scene.add(mesh)
  return (t, air) => {
    mesh.visible = t > 0 && air.wet > 0.003
    geometry.instanceCount = Math.floor(count * (0.42 + 0.58 * air.wet))
    clock.value = t
    power.value = air.wet
    wind.value = air.wind
  }
}
