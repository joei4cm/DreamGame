import * as T from 'three';
import { WEATHERS } from './data.js';
import { getTerrainHeight } from './world.js';

// The countdown belongs to the save. Opening an album or sitting in a
// campsite menu pauses the forecast, but never freezes the waterfall.
export function advanceForecast(state, dt) {
  if (!WEATHERS[state.weatherIdx]) state.weatherIdx = 0;
  if (!Number.isFinite(state.weatherTimer)) state.weatherTimer = 90;
  state.weatherTimer -= dt;
  if (state.weatherTimer <= 0) {
    state.weatherIdx = (state.weatherIdx + 1) % WEATHERS.length;
    state.weatherTimer = [90, 46, 58, 104][state.weatherIdx];
  }
  return WEATHERS[state.weatherIdx].id;
}

function points(n, init) {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) pos.set(init(i), i * 3);
  return new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(pos, 3));
}

function seedSource() {
  let seed = 251;
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

// Sky layer behind the hills and nocturnal pinpricks gliding over the valley.
// At a 45 degree pitch, only the rim of the map shows the actual sky.
function starField(scene, uniforms, compact, random) {
  const geometry = points(compact ? 890 : 1850, (i) => {
    if (i % 2) {
      // The low postcard camera sees the stars above the ridgeline.
      const a = random() * Math.PI * 2;
      return [Math.cos(a) * 75, 5 + random() * 30, Math.sin(a) * 75];
    }
    return [random() * 120 - 60, i % 3 === 0 ? 2 + random() * 4 : -9, random() * 120 - 60];
  });
  const stars = new T.Points(
    geometry,
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `
      uniform float seconds;
      varying float light;
      void main() {
        vec3 p=position;
        p.x += .52*sin(seconds*.33 + p.z);
        p.z += .21*cos(seconds*.46 + p.x);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        light=.56+.44*sin(seconds*1.55 + position.x*4.);
        light*=smoothstep(8.,15.,-eye.z);
        gl_PointSize=1.8+light*3.5;
        gl_Position=projectionMatrix*eye;
      }`,
      fragmentShader: `
      uniform float night, rain;
      varying float light;
      void main() {
        vec2 uv=abs(gl_PointCoord-.5)*2.;
        float sparkle=max(0.,1.-length(uv)-3.5*min(uv.x,uv.y));
        gl_FragColor=vec4(.76,.92,1.,(sparkle+.17*(1.-smoothstep(.1,1.,length(uv))))*light*night*(1.-rain));
      }`,
    }),
  );
  scene.add(stars);
  return stars;
}

function rainfall(scene, compact, uniforms, random) {
  const count = compact ? 520 : 1250;
  const geometry = points(count * 2, () => [0, 0, 0]);
  const data = geometry.attributes.position;
  const samples = Array.from({ length: count }, () => [random() * 30, random() * 13, random() * 30]);
  const rain = new T.LineSegments(
    geometry,
    new T.LineBasicMaterial({
      color: 0xd5e9ff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    }),
  );
  rain.frustumCulled = false;
  scene.add(rain);

  // Every ring follows a drop's actual starting phase; wrapping the volume
  // in world coordinates keeps droplets from moving with the player.
  const rings = new T.InstancedMesh(
    new T.RingGeometry(0.85, 1, 12).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ color: 0xc3edff, transparent: true, depthWrite: false }),
    count,
  );
  const matrix = new T.Matrix4();
  rings.frustumCulled = false;
  scene.add(rings);
  return (focus, t, wet) => {
    rain.visible = rings.visible = wet > 0.02;
    if (!rain.visible) return;
    const wrap = (v, p) => v + 30 * Math.round((p - v) / 30);
    rain.material.opacity = 0.49 * wet;
    rings.material.opacity = 0.66 * wet;
    rings.count = 0;
    const dx = 0.16 + 0.08 * Math.sin(t * 0.65);
    for (let i = 0; i < count; i++) {
      const [u, v, w] = samples[i];
      const y = 13 - ((t * 12 + v) % 13);
      const x = wrap(u, focus.x),
        z = wrap(w, focus.z);
      data.setXYZ(2 * i, x + y * dx, y - 0.38, z - y * 0.075);
      data.setXYZ(2 * i + 1, x + (y + 0.44) * dx, y + 0.06, z - (y + 0.44) * 0.075);
      if (y < 9 || getTerrainHeight(x, z) > -0.42) continue;
      const r = 0.035 + (13 - y) * 0.065;
      rings.setMatrixAt(rings.count++, matrix.makeScale(r, 1, r).setPosition(x, -0.327, z));
    }
    rings.instanceMatrix.needsUpdate = true;
    data.needsUpdate = true;
  };
}

// Lightweight petals skim the nearby landscape when the wind picks up.
// Wrap seeds outside the view, independently of camera rotation.
function breezyLeaves(scene, compact, random) {
  const count = compact ? 39 : 87;
  const leaves = new T.InstancedMesh(
    new T.OctahedronGeometry(1),
    new T.MeshLambertMaterial({ emissive: 0x251b0b }),
    count,
  );
  const leaf = new T.Object3D();
  const wrap = (x, p) => x + 24 * Math.round((p - x) / 24);
  const seeds = Array.from({ length: count }, (_, i) => {
    leaves.setColorAt(i, new T.Color([0xeaca66, 0xaac842, 0xffc4af, 0xec9394][i % 4]));
    return [random() * 24, random() * 24, random() * 6.28];
  });
  scene.add(leaves);
  leaves.frustumCulled = false;
  return (pos, t, wind) => {
    leaves.visible = wind > 0.03;
    if (!leaves.visible) return;
    for (let i = 0; i < count; i++) {
      const [u, v, a] = seeds[i];
      const x = wrap(u - t * 2.9, pos.x),
        z = wrap(v + 0.75 * Math.sin(a + t), pos.z);
      const y = Math.max(0, getTerrainHeight(x, z)) + 0.22 + (1 + Math.sin(a + t * 1.7)) * 1.27;
      leaf.position.set(x, y, z);
      leaf.rotation.set(a + t * 2.2, a + t * 3.1, Math.sin(t + a));
      leaf.scale.set(0.13 * wind, 0.018 * wind, 0.061 * wind);
      leaf.updateMatrix();
      leaves.setMatrixAt(i, leaf.matrix);
    }
    leaves.instanceMatrix.needsUpdate = true;
  };
}

function lakeSurface(water, uniforms) {
  // Preserve the original three.js lighting and shadows. Only vary the
  // reflected sky and crest highlights, with no framebuffer readbacks.
  water.material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader =
      'varying vec2 shore;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nshore=position.xz;');
    shader.fragmentShader =
      'varying vec2 shore; uniform float seconds, night, rain, wind;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
        #include <color_fragment>
        float t=seconds*(1.+wind*.33);
        float waves=sin(shore.y*8.+t*2.+sin(shore.x*2.+t))*.5+
          sin(shore.y*11.-t*2.7+sin(shore.x*1.9-t*.6)*2.)*.5;
        float radius=length((shore-vec2(20.,14.))/vec2(7.4,5.8));
        float shallow=smoothstep(.35,.86,radius);
        float ripple=sin(shore.x*3.+shore.y*3.-t*2.);
        float foam=smoothstep(.86,.99,waves+.06*ripple);
        diffuseColor.rgb=mix(vec3(.026,.245,.36),vec3(.088,.58,.58),shallow);
        diffuseColor.rgb+=waves*.038+foam*vec3(.52,.59,.49);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.27,.36)+waves*.072,rain*.73);
        diffuseColor.rgb+=night*vec3(.09,.27,.47)*foam;
      `,
      );
  };
}

function waterfall(scene, compact, uniforms, random) {
  const group = new T.Group();
  group.position.set(18.7, -0.38, 10.5);
  group.rotation.y = -0.34;
  scene.add(group);
  const matrix = new T.Matrix4();
  const rocks = new T.InstancedMesh(
    new T.DodecahedronGeometry(1),
    new T.MeshStandardMaterial({ flatShading: true, roughness: 0.96 }),
    30,
  );
  for (let i = 0; i < 30; i++) {
    const x = ((i % 10) - 4.5) * 0.56;
    const front = i >= 20,
      mid = i >= 10 && !front;
    const h = front ? 0.27 + 0.42 * random() : mid ? 1.27 + 0.25 * random() : 1.56 + random() * 0.64;
    matrix
      .makeRotationY(random() * 6)
      .scale(new T.Vector3(0.73, h, 0.66))
      .setPosition(x, h * 0.52, (front ? 0.51 : mid ? -0.83 : -1.64) - 0.14 * x * x);
    rocks.setMatrixAt(i, matrix);
    rocks.setColorAt(i, new T.Color([0x566b69, 0x718174, 0x777775, 0x526164][i % 4]));
  }
  rocks.receiveShadow = rocks.castShadow = true;
  group.add(rocks);
  // A stepped, convex sheet curling over the ledge.
  const geo = new T.PlaneGeometry(1, 1, 16, 18);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i),
      v = 0.5 - p.getY(i);
    p.setXYZ(i, u * (2 + v * 0.57), 2.56 - v * v * 2.48, -1.02 + v * 2.12 - 0.14 * u * u);
  }
  geo.computeVertexNormals();
  const falls = new T.Mesh(
    geo,
    new T.ShaderMaterial({
      uniforms,
      side: T.DoubleSide,
      vertexShader: `
      varying vec2 coord;
      void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,
      fragmentShader: `
      varying vec2 coord;
      uniform float seconds,night;
      void main(){
        float bands=sin(coord.x*55.)*.5+sin(coord.x*84.)*.32;
        float flow=sin(seconds*8.+coord.y*14.+.58*sin(coord.x*12.));
        float white=smoothstep(.14,.87,bands+flow*.32)+(1.-smoothstep(.0,.32,coord.y));
        vec3 c=mix(vec3(.094,.49,.64),vec3(.91,1.,1.),clamp(white,0.,1.));
        gl_FragColor=vec4(c*(1.-.63*night),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    }),
  );
  group.add(falls);
  const drops = Array.from({ length: compact ? 48 : 92 }, () => [random() * 2.9 - 1.45, random(), random()]);
  const spray = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshLambertMaterial({ color: 0xd6ffff, emissive: 0x163b4b }),
    drops.length,
  );
  group.add(spray);
  return (t, focus) => {
    group.visible = Math.hypot(focus.x - 18.7, focus.z - 10.5) < 36;
    if (!group.visible) return;
    for (let i = 0; i < drops.length; i++) {
      const [x, phase, strength] = drops[i];
      const f = (phase + t * (0.94 + strength * 0.52)) % 1;
      const size = (1 - f) * 0.12 + 0.035;
      matrix
        .makeScale(size * 1.5, size, size)
        .setPosition(
          x,
          0.06 + 4 * f * (1 - f) * (0.19 + 0.42 * strength),
          1.05 + f * (0.66 + strength * 0.79),
        );
      spray.setMatrixAt(i, matrix);
    }
    spray.instanceMatrix.needsUpdate = true;
  };
}

// Distant faceted ridges continue the edge of the playable valley in
// low-angle postcard photos, with cooler receding silhouettes.
function mountainRim(scene,random){
  // Staggered, continuous ranges. The snow line wanders across the ridges.
  const stone=new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide});
  const pos=[],tint=[],idx=[];
  for(let j=0;j<3;j++){
    const start=pos.length/3;
    for(let i=0;i<272;i++){
      const a=2*Math.PI*i/272;
      const peak=5+j*4+Math.abs(Math.sin(6*a+j*2))*6+Math.sin(a*17+j)+random()*1.36;
      const r=53+14*j+4*Math.sin(8*a+j);
      for(const [k,y] of [-3,peak*.56,peak-1.4-random()*1.7,peak].entries()){
        const d=r+(k-2)*3+random()*2;
        pos.push(Math.cos(a)*d,y,Math.sin(a)*d);
        const c=new T.Color([0x538875,0x6d92a0,0x7991b3][j]);
        if(k===3&&peak>16)c.setHex(0xfffaff);
        tint.push(c.r,c.g,c.b);
        if(k<3){
          const v=start+4*i+k,u=start+4*((i+1)%272)+k;
          idx.push(v,v+1,u,u,v+1,u+1);
        }
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(tint,3));
  geo.setIndex(idx);geo.computeVertexNormals();
  scene.add(new T.Mesh(geo,stone));
  const sky=new T.Mesh(new T.SphereGeometry(154,24,12),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    uniforms:{skyTint:{value:scene.background},noon:{value:1}},
    vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}',
    fragmentShader:`uniform vec3 skyTint; uniform float noon; varying vec3 dir;
    void main(){
      float h=normalize(dir).y;
      vec3 horizon=mix(skyTint,vec3(1.,.84,.52),noon*.7);
      vec3 zenith=mix(skyTint,vec3(.019,.38,.73),noon);
      gl_FragColor=vec4(mix(horizon,zenith,smoothstep(-.07,.47,h)),1.);
      #include <colorspace_fragment>
    }`
  }));
  sky.renderOrder=3;scene.add(sky);
  const clouds=new T.InstancedMesh(new T.SphereGeometry(1,9,6),new T.MeshLambertMaterial(),96);
  const m=new T.Matrix4();
  for(let i=0;i<96;i++){
    const a=Math.floor(i/6)*2.4,off=(i%6-2.5)*2;
    m.makeScale(4,1+random()*2.28,3.1).setPosition(58*Math.cos(a)+off*Math.sin(a),16+Math.sin(a*8)*4-Math.abs(off)*.41,58*Math.sin(a)-off*Math.cos(a));
    clouds.setMatrixAt(i,m);
  }
  scene.add(clouds);
  return (t,wet)=>{
    sky.material.uniforms.noon.value=(1-wet)*Math.min(1,scene.background.b*1.14);
    clouds.rotation.y=t*.005;clouds.material.color.setScalar(1-.65*wet);
  };
}

export function makeValleyWeather(scene, water, sun, hemi) {
  const compact = innerWidth < 850 || matchMedia('(pointer: coarse)').matches;
  const random = seedSource();
  const uniforms = { seconds: { value: 0 }, night: { value: 0 }, rain: { value: 0 }, wind: { value: 0 } };
  const skyRim = mountainRim(scene, random);
  const stars = starField(scene, uniforms, compact, random);
  const updateRain = rainfall(scene, compact, uniforms, random);
  const cascade = waterfall(scene, compact, uniforms, random);
  const leaves = breezyLeaves(scene, compact, random);
  lakeSurface(water, uniforms);
  const cloud = new T.Color(0x90aab7);
  const dusk = new T.Color(0xffa366);
  const moon = new T.Color(0x8aaeff);
  const overcast = new T.Color(0xd5ebff);
  let previous;
  return (state, dt, clock, night, sky) => {
    const id = advanceForecast(state, dt);
    const first = previous !== state;
    previous = state;
    const fade = first ? 1 : 1 - Math.exp(-dt * 0.82);
    uniforms.rain.value += ((id === 'rain' ? 1 : 0) - uniforms.rain.value) * fade;
    uniforms.wind.value += ((id === 'breeze' ? 1 : 0) - uniforms.wind.value) * fade;
    uniforms.night.value = night;
    uniforms.seconds.value = clock;
    const wet = uniforms.rain.value;
    sky.lerp(cloud, wet * (0.82 - 0.74 * night));
    scene.fog.density = 0.0115 + 0.013 * wet;
    sun.intensity *= 1 - wet * 0.66;
    hemi.intensity *= 1 + wet * 0.24;
    sun.color
      .setHex(0xfff1cc)
      .lerp(dusk, Math.max(0, 1 - Math.abs(state.time - 1080) / 95))
      .lerp(moon, night)
      .lerp(overcast, wet * 0.49);
    hemi.color.setHex(0xd9f0ff).lerp(moon, night * 0.69);
    stars.visible = night > 0.06 && wet < 0.97;
    skyRim(clock, wet);
    updateRain(state.player, clock, wet);
    leaves(state.player, clock, uniforms.wind.value);
    cascade(clock, state.player);
    water.position.y = -0.38 + Math.sin(clock * 1.6) * 0.022;
    return wet;
  };
}
