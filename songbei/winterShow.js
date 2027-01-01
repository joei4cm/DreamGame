import * as T from 'three'
import { festival } from './seasons.js'

// Fireworks are anchored at intersections. Even the trails write no depth:
// a roof masks the burst but the sparks don't mask each other.
export function nightShow(scene, compact) {
  const points = [],
    lanes = []
  const count = compact ? 74 : 152
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < count; i++) {
      const h = 1 - (2 * (i + 0.5)) / count
      const angle = 2.399963 * i
      const radius = Math.sqrt(1 - h * h)
      const scale = (i % 5 === 0 ? 0.62 : 1) * (0.86 + 0.14 * Math.sin(i * 21.6))
      for (let seg = 0; seg < 5; seg++)
        for (let end = 0; end < 2; end++) {
          points.push(scale * radius * Math.sin(angle), scale * h, scale * radius * Math.cos(angle))
          lanes.push(j, (seg + end) / 5, i * 0.071)
        }
    }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geo.setAttribute('lane', new T.Float32BufferAttribute(lanes, 3))
  const uniforms = { clock: { value: 0 }, wind: { value: 0 }, palette: { value: 0 } }
  const mat = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    vertexShader: `
    attribute vec3 lane;
    uniform float clock,wind,palette;
    varying vec4 tint;
    void main(){
      float showTime=clock+1.6*lane.x;
      float p=mod(showTime,4.8);
      float age=p-.85;
      float trail=lane.y;
      float b=mod(lane.x+floor(showTime/4.8)+palette,3.);
      vec3 hue=b<.5?vec3(1.,.53,.14):b<1.5?vec3(1.,.09,.04):vec3(.1,.68,1.);
      vec3 center=vec3((lane.x-1.)*6.,11.4+lane.x*1.75,lane.x*2.);
      vec3 pos;
      float strength;
      if(age<0.){
        float rise=max(0.,p-trail*.18)/.85;
        pos=center*vec3(1.,rise*(1.7-.7*rise),1.)+vec3(.25*sin(p*6.),0.,0.);
        strength=lane.z<.04?1.:0.;
        hue=vec3(1.,.72,.27);
      }else{
        float a=max(0.,age-min(.38,age)*trail);
        pos=center+position*8.4*(1.-exp(-a*1.75));
        pos.y-=1.92*a*a;
        pos.x+=wind*a*a;
        strength=(1.-smoothstep(1.,2.38,age+.22*sin(lane.z*100.)))*(.76+.24*sin(age*19.+lane.z*17.));
        hue=mix(vec3(1.,.93,.62),hue,smoothstep(0.,.37,age));
      }
      tint=vec4(hue,(1.-trail*.92)*strength);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
    }`,
    fragmentShader: `varying vec4 tint;
    void main(){gl_FragColor=tint;
      #include <colorspace_fragment>
    }`,
  })
  const show = new T.LineSegments(geo, mat)
  show.frustumCulled = false
  scene.add(show)
  let salvo, active
  return (g, enabled, now, yaw, air) => {
    const launch = g.block?.fireworks
    const manual = launch && now >= launch.at && now - launch.at < 8
    show.visible = !!(enabled && now > 0 && (manual || (festival(g) && g.minutes % 1440 > 1080)))
    if (!show.visible) return
    // Reposition only between volleys, never lock a burst to a camera turn.
    const id = manual ? launch : Math.floor(now / 14.4)
    if (id !== salvo || active !== g) {
      salvo = id
      active = g
      show.position.set(g.x - 56 * Math.sin(yaw), 0, g.z - 56 * Math.cos(yaw))
      show.rotation.y = yaw
    }
    uniforms.clock.value = manual ? now - launch.at : now
    uniforms.wind.value = air.wind
    uniforms.palette.value = manual ? launch.palette : 0
  }
}

export function scatter(put, hit, t, air, yaw) {
  if (!hit || t < hit.time || t - hit.time > 0.69) return
  const age = t - hit.time
  const icy = air.winter || air.water > 0.1
  for (let i = 0; i < 24; i++) {
    const phase = i * 2.4
    const r = (1.4 + (i % 5) * 0.59) * age
    const h = 0.12 + (1.16 + (i % 6) * 0.32) * age - 4.91 * age * age
    if (h < 0.02) continue
    const size = (0.014 + 0.008 * (i % 4)) * (1 - age)
    put(
      'rock',
      hit.x + r * Math.sin(phase),
      h,
      hit.z + r * Math.cos(phase),
      size,
      size * 0.55,
      size,
      icy ? 0xc7e4f9 : 0xb79b77,
      phase,
      age * 9,
    )
  }
  if (age < 0.41)
    put(
      'mist',
      hit.x,
      0.19 + age * 0.63,
      hit.z,
      0.75 + age * 2,
      0.26 + age,
      1,
      icy ? 0xd3e8ef : 0xb29370,
      yaw,
    )
}
