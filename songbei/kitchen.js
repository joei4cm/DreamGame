import { ShaderMaterial } from 'three'

// A pair of rising, curling strands per source. All pots and plates use a
// single instanced plane batch, even on a phone. Anchor the bottom and turn
// only the width towards the viewer, so the plume stays vertical overhead.
export function kitchenAir(materials, time, active, simple) {
  materials.brothSteam ??= [
    'pane',
    new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        elapsed: { value: 0 },
        heat: { value: 0 },
        detail: { value: 0 },
      },
      vertexShader: `
        varying vec2 uvSteam;
        varying float seed;
        void main(){
          vec4 pivot=modelViewMatrix*instanceMatrix[3];
          vec3 width=vec3(length(instanceMatrix[0].xyz),0.,0.);
          vec3 up=mat3(modelViewMatrix)*instanceMatrix[1].xyz;
          pivot.xyz+=position.x*width+position.y*up;
          gl_Position=projectionMatrix*pivot;
          seed=instanceMatrix[3].x*3.413;
          uvSteam=uv;
        }`,
      fragmentShader: `
        uniform float elapsed,heat,detail;
        varying vec2 uvSteam;
        varying float seed;
        float strand(float x,float h,float clock){
          float p=11.*h-clock;
          float roll=sin(p+sin(h*8.-clock*.43));
          float u=x-(.06+.28*h)*roll;
          float width=.075+.095*h+.042*sin(p*.83);
          float thread=1.-smoothstep(.0,width*2.5,abs(u));
          return thread*(.71+.29*sin(p*1.84+u*3.));
        }
        void main(){
          float h=uvSteam.y;
          float clock=elapsed*(2.15+heat*1.15)+seed;
          float x=uvSteam.x*2.-1.;
          float f=strand(x+.18,h,clock)+strand(x-.17,h,clock*.71+3.5);
          if(detail>.5) f+=.56*strand(x,h,clock*1.18+1.2);
          float alpha=(.29+.15*heat)*f*smoothstep(0.,.08,h)*(1.-smoothstep(.18,1.,h));
          gl_FragColor=vec4(.99,.93,.79,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }),
  ]
  const uniforms = materials.brothSteam[1].uniforms
  uniforms.elapsed.value = time
  uniforms.heat.value = active ? 1 : 0
  uniforms.detail.value = simple ? 0 : 1
}

// Serve from a hinged iron pot. Lid rotation is about its far edge, never
// about the centre of the soup. Right of the pot is a hand rolled dough board.
const hinges = new WeakMap()
export function lidLift(room, t) {
  // State belongs to this visit, not to a saved model or the game clock.
  const goal = room.active ? 1 : 0
  let hinge = hinges.get(room)
  if (!hinge || !t || t < hinge.time) {
    const phase =
      !goal || !t || room.started == null ? goal : Math.min(1, Math.max(0, (t - room.started) * 1.2))
    hinge = { phase, time: t }
    hinges.set(room, hinge)
  }
  const dt = (t - hinge.time) * 1.2
  const phase = goal ? Math.min(1, hinge.phase + dt) : Math.max(0, hinge.phase - dt)
  hinge.phase = phase
  hinge.time = t
  return phase * phase * (3 - 2 * phase)
}
export function dumplingPot(p, t, room, simple) {
  const flour = 0xfbe9be,
    iron = 0x29272a,
    steel = 0xacb3b3,
    bamboo = 0xd59a52
  const metal = (...v) => p('tyre', ...v)
  const box = (...v) => p('box', ...v)
  const lift = lidLift(room, t)
  // Enamel body, riveted handles, bright rim and soup surface.
  metal(0, 1.208, 0.06, 0.845, 0.398, 0.845, iron)
  for (const y of [1.037, 1.387]) metal(0, y, 0.06, 0.87, 0.033, 0.87, steel)
  metal(0, 1.411, 0.06, 0.799, 0.014, 0.799, 0xd59144)
  for (const s of [-1, 1]) {
    box(s * 0.466, 1.316, 0.06, 0.15, 0.058, 0.159, iron)
    for (const z of [-0.047, 0.167]) p('ball', s * 0.408, 1.327, z, 0.038, 0.038, 0.038, steel)
  }
  const a = 0.048 + lift * 1.17 + (t ? 0.009 * Math.sin(t * 9) : 0)
  function lid(h, w, d, c) {
    metal(
      0,
      1.41 + 0.433 * Math.sin(a) + h * Math.cos(a),
      -0.373 + 0.433 * Math.cos(a) - h * Math.sin(a),
      w,
      d,
      w,
      c,
      0,
      0,
      -a,
    )
  }
  lid(0.028, 0.866, 0.052, steel)
  lid(0.068, 0.74, 0.043, 0x85959b)
  lid(0.117, 0.087, 0.058, iron)
  lid(0.158, 0.174, 0.034, iron)
  if (lift > 0.35) {
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3 + t * 0.31
      p(
        'jiaozi',
        Math.cos(angle) * 0.23,
        1.423 + 0.012 * Math.sin(6 * t + i),
        0.06 + Math.sin(angle) * 0.23,
        0.153,
        0.12,
        0.11,
        flour,
        -angle,
      )
    }
    for (let i = 0; i < (simple ? 5 : 12); i++) {
      const f = (t * 1.86 + i * 0.733) % 1
      const d = 0.046 * Math.sin(f * Math.PI)
      p(
        'ball',
        0.32 * Math.sin(i * 2.4 + t * 0.27),
        1.412 + f * 0.062,
        0.06 + 0.32 * Math.cos(i * 2.4 + t * 0.27),
        d,
        d,
        d,
        0xffdd98,
      )
    }
  }
  const h = 0.79 + 0.64 * lift
  p('brothSteam', 0, 1.42 + h / 2, 0.43 - 0.25 * lift, 0.63 + 0.39 * lift, h, 1, flour)
  // Bamboo steamers with brass bands and an interlaced lid.
  for (let i = 0; i < 3; i++) {
    const y = 1.079 + 0.148 * i
    metal(-0.797, y, 0.07, 0.445, 0.146, 0.445, bamboo)
    for (const sign of [-1, 1]) metal(-0.797, y + sign * 0.059, 0.07, 0.45, 0.015, 0.45, 0x975428)
  }
  for (let i = -4; i <= 4; i++)
    box(
      -0.797 + i * 0.046,
      1.453,
      0.07,
      0.042,
      0.014,
      Math.sqrt(0.213 ** 2 - (i * 0.046) ** 2) * 2,
      i % 2 ? 0xffce78 : 0xdda85e,
    )
  box(-0.797, 1.483, 0.07, 0.149, 0.043, 0.049, 0x984321)
  p('ashwood', 0.802, 1.034, 0.051, 0.478, 0.066, 0.903, bamboo)
  p('pole', 0.638, 1.104, 0.04, 0.07, 0.751, 0.07, 0xb16131, 0.03, 0, Math.PI / 2)
  for (let i = 0; i < 3; i++) {
    p('jiaozi', 0.879, 1.126, 0.216 + i * 0.104, 0.155, 0.118, 0.089, flour, 0.12 * i)
    metal(0.863, 1.075 + i * 0.015, -0.127, 0.218, 0.017, 0.218, flour)
  }
}
