import { retreat } from './retreat.js'
import { colors, family } from './adversary.js'
import { routine } from './routine.js'
import { coverage } from './direction.js'
import { tempest } from './storm.js'
import { storyCast, castMember } from './dramatis.js'
import { showcase } from './showcase.js'
import { stroke, duration, contact } from './motion.js'
import { radiance } from './radiance.js'
import { region, span, offset, local, atBridge, tracked, inDistrict, used } from './world.js'
import { landmarks, deck } from './landmarks.js'
import { cinema } from './cinema.js'
import { snare, carriage } from './tableaux.js'
import { fire } from './fire.js'
import { barrage, refuge } from './trials.js'
import { gust, rainfall } from './materials.js'
import * as T from 'three'
import { actor, equip, shield, gauntlet } from './actors.js'
import { sky, scenery, ground } from './land.js'
import { group, mesh, clear, rod, ball, box, bake } from './forms.js'
import { current, shrine, distance, heading, weather, clamp } from './journey.js'
import { road, foeTypes } from './story.js'
const { sin, cos } = Math
function glowTex() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, '#fff')
  g.addColorStop(0.128, '#fffe')
  g.addColorStop(0.3, '#fff7')
  g.addColorStop(1, '#fff0')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  return new T.CanvasTexture(c)
}
const glowMap = glowTex()
glowMap.userData.keep = true
function halo(parent, x, y, z, k, color) {
  const o = new T.Sprite(
    new T.SpriteMaterial({
      map: glowMap,
      color,
      blending: T.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    }),
  )
  o.material.userData.keep = true
  o.position.set(x, y, z)
  o.scale.set(k, k, k)
  parent.add(o)
  return o
}
const point = (obj, c, x, d, y = 0) => obj.position.set(x, ground(c, x, d) + y, -d)
export function createView(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.shadowMap.type = T.PCFShadowMap
  const gl = renderer.getContext(),
    ext = gl.getExtension('WEBGL_debug_renderer_info')
  const lite = ext && /SwiftShader|llvmpipe|software/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
  renderer.shadowMap.enabled = !lite
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(68, 1, 0.052, 490)
  const project = cinema(renderer, lite)
  const torches = [-1, 1].map((sign) => {
    const lamp = new T.PointLight(0xff872b, 0, 7)
    lamp.position.set(3.04 * sign, 2.99, -15)
    scene.add(lamp)
    return lamp
  })
  const air = sky(scene),
    map = group(scene),
    cast = group(scene),
    hero = group(scene),
    hand = group(cam)
  scene.add(cam)
  const lantern = new T.PointLight(0xffbf6e, 6, 7)
  scene.add(lantern)
  const flame = new T.PointLight(0xff762e, 5, 7)
  scene.add(flame)
  const firelight = new T.PointLight(0xff892b, 0, 8)
  scene.add(firelight)
  const aura = halo(scene, 0, 0, 0, 1, 0xffd376),
    guide = group(scene)
  mesh(guide, 'gem', 0xffc346, 0, 0, 0, 0.142, 0.277, 0.142)
  halo(guide, 0, 0, 0, 1.33, 0xffaa42)
  const seal = group(scene)
  mesh(seal, 'ring', 0xffd769, 0, 0, 0, 0.32)
  for (let i = 0; i < 8; i++)
    mesh(seal, 'gem', 0xffc243, 0, 0, 0, 0.056, 0.417, 0.04).rotation.z = i * 0.785
  halo(seal, 0, 0, 0, 1.95, 0xffb326)
  const motes = Array.from({ length: 48 }, () => halo(scene, 0, 0, 0, 0.23, 0xffc476))
  const rainG = new T.BufferGeometry(),
    drops = new Float32Array(600 * 6)
  rainG.setAttribute('position', new T.BufferAttribute(drops, 3))
  const rain = new T.LineSegments(
    rainG,
    new T.LineBasicMaterial({ color: 0xcbe4fc, transparent: true, opacity: 0.46, depthWrite: false }),
  )
  rain.frustumCulled = false
  scene.add(rain)
  const effects = radiance(scene, halo)
  const stormFX = tempest(scene)
  let impactPoint = null
  let age = 12,
    action = 'strike',
    phase = 0,
    gait = 0,
    guardWeight = 0,
    dodge = 0,
    parryTime = 0,
    ready = 0
  const furnace = fire(scene, 0, 0, 0, 1)
  const spit = fire(scene, 0, 0, 0, 1)
  let lastBlow = -1
  const bolts = Array.from({ length: 3 }, () => halo(scene, 0, 0, 0, 0.48, 0xff5716))
  const birds = []
  for (let i = 0; i < 13; i++) {
    const b = group(scene)
    for (const j of [-1, 1]) box(b, 0x1a2024, j * 0.38, 0, 0, 0.8, 0.055, 0.26)
    birds.push(b)
  }
  let land,
    player,
    person,
    friend,
    blade,
    guard,
    last = '',
    index = '',
    t = 0,
    clock = 0,
    atk = 0,
    injury = 0,
    hit = 0,
    swipe = 0,
    bolt = 0,
    free = 0,
    zoom = 0
  const groundShadows = Array.from({ length: 3 }, () => {
    const o = new T.Mesh(
      new T.PlaneGeometry(2.4, 1.65),
      new T.MeshBasicMaterial({
        map: glowMap,
        transparent: true,
        color: 0x08050b,
        opacity: 0.93,
        depthWrite: false,
      }),
    )
    o.rotation.x = -Math.PI / 2
    scene.add(o)
    return o
  })
  let sunrise = 0
  const prison = group(scene)
  for (let j = -6; j <= 6; j++) rod(prison, 0x28222a, 0.37 * j, 2.39, 0, 0.063, 5.64)
  for (let j = 0; j < 4; j++) box(prison, 0x574937, 0, 1.372 * j, 0, 5, 0.18, 0.152)
  box(prison, 0xb07b29, 0, 1.44, 0.155, 0.54, 0.73, 0.123)
  bake(prison, 0.41)
  const beam = group(scene)
  for (let i = 0; i < 13; i++) {
    const o = halo(beam, i * 6 - 36, 25 + Math.sin(i) * 10, -142, 9, 0xffef95)
    o.scale.set(12, 77, 1)
    o.material.opacity = 0.36
  }
  const shock = new T.Mesh(
    new T.RingGeometry(0.86, 1, 64),
    new T.MeshBasicMaterial({
      color: 0xff8a21,
      blending: T.AdditiveBlending,
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
    }),
  )
  scene.add(shock)
  shock.rotation.x = -Math.PI / 2
  const footing = new T.Mesh(
    new T.RingGeometry(1.02, 1.075, 48),
    new T.MeshBasicMaterial({ color: 0xffda82, side: T.DoubleSide, transparent: true, depthWrite: false }),
  )
  footing.rotation.x = -Math.PI / 2
  scene.add(footing)
  const gateFX = group(scene)
  const volley = group(scene)
  const zone = new T.Mesh(
    new T.PlaneGeometry(11.92, 2.92, 32, 6),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { progress: { value: 0 } },
      vertexShader:
        'varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 st;uniform float progress;
    void main(){float r=abs(st.y-.5)*2.;float rim=smoothstep(.91,.96,r);
    float ahead=smoothstep(.0,.04,progress-r);
    gl_FragColor=vec4(1.,.153,.016,.084+rim*.63+ahead*.35);
    #include <colorspace_fragment>
    }`,
    }),
  )
  zone.geometry.rotateX(-Math.PI / 2)
  scene.add(zone)
  let bandAt = 0
  for (let i = 0; i < 7; i++) {
    const arrow = group(volley)
    rod(arrow, 0x7d4e26, 0, 0, 0, 0.019, 1.3)
    mesh(arrow, 'cone', 0xb9b7ad, 0, 0.71, 0, 0.06, 0.21)
    halo(arrow, 0, -0.59, 0, 0.36, 0xff6b17)
    arrow.rotation.z = -2.5
  }
  const rays = Array.from({ length: 26 }, (_, i) => {
    const o = halo(gateFX, Math.sin(i * 73) * 17, Math.cos(i * 3.5) * 22 + 24, -109, 1.45, 0xffdc86)
    o.material.opacity = 0.94
    return o
  })
  const pack = group(scene)
  ball(pack, 0x946336, 0, 0, 0, 0.43, 0.38, 0.37)
  for (const x of [-0.19, 0.19]) mesh(pack, 'ring', 0x452419, x, 0, 0, 0.366).rotation.y = 1.57
  let from = new T.Vector3(),
    to = new T.Vector3()
  function resize() {
    const w = innerWidth,
      h = innerHeight
    cam.aspect = w / h
    cam.fov = w < h ? 81 : 66
    cam.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.45, Math.sqrt((lite ? 508000 : 2160000) / (w * h))))
    renderer.setSize(w, h, false)
  }
  resize()
  addEventListener('resize', resize)
  const chariot = carriage(scene),
    net = snare(scene)
  const ascension = halo(chariot, 0, 1, 0, 6.18, 0xffdc68)
  ascension.material.opacity = 0.67
  let loadout,
    encounter,
    lastChapter = -1,
    locals = [],
    extras = [],
    party,
    chapterState,
    departing,
    ascent = 0
  const residents = group(scene)
  const direct = coverage()
  let sideCast
  function settle(s) {
    clear(residents)
    sideCast = storyCast(residents, s.c, ground, halo)
    person = departing = null
    chapterState = s.source || s
    const inhabit = (kind, x, d) => {
      const a = actor(kind)
      point(a, s.c, x, d)
      residents.add(a)
      return a
    }
    locals = road[s.c].steps.map((q) => {
      if (!['sage', 'friend', 'rich', 'keeper', 'angel', 'hope', 'giant'].includes(q.kind)) return null
      if (s.c > 6 && q.kind === 'hope') return null
      if (s.c === 6 && q.kind === 'keeper') {
        const judge = castMember('judge', 'judge')
        point(judge, s.c, q.x, q.d)
        residents.add(judge)
        return judge
      }
      return inhabit(q.kind, q.x, q.d)
    })
    party = s.party ? inhabit(s.party, s.x + 1.48, s.d - 0.8) : null

    extras = []
    if (s.c === 6 || s.c === 0) {
      const market = s.c === 6
      for (let i = 0; i < (market ? 10 : 6); i++) {
        const x = (i % 2 ? 1 : -1) * (market ? 7 : i === 1 || i === 2 ? 2.93 : 3.57)
        const d = market ? 9 + i * 9 : i >= 4 ? -11 : 1.45 + i * 3.61
        const a = actor(['rich', 'keeper', 'friend', 'hope'][i % 4], false, false, 0, {
          portrait: {
            look: [(i * 5 + s.c / 6) % 6, 17 * (i % 5) - 34, 38 - i * 7, -13 + i * 3, 18 - i * 4, 0],
            dye: [0x5d4931, 0x4c5055, 0x723529, 0x254c4a, 0x403145][i % 5],
          },
        })
        point(a, s.c, x, d)
        residents.add(a)
        a.scale.setScalar(0.936 + 0.037 * (i % 5))
        a.userData.station = d
        extras.push(a)
      }
    }
    if (s.c === 2) {
      for (const x of [4.57, 7.53]) extras.push(inhabit('friend', x, 66))
    }
    if (s.c === 8) extras.push(inhabit('giant', 6, 66))
  }
  // Keep the neighbouring landscape resident. Only the coordinate origin
  // moves when we cross a seam. The outgoing terrain stays behind the player.
  const districts = new Map()
  const awayTarget = { x: 0, d: 0, kind: 'trail' }
  let original
  function stage(source) {
    original = source
    const s = local(source)
    // Hydrate both neighbours on larger GPUs. On memory-constrained devices
    // use a dead band to avoid swapping the same meshes when pacing.
    const limited = lite || navigator.deviceMemory <= 4 || matchMedia('(pointer: coarse)').matches
    const forward = s.d > 61 || (s.d > 51 && districts.has(s.c + 1))
    const adjacent = limited ? [s.c + (forward ? 1 : -1)] : [s.c - 1, s.c + 1]
    for (const [c, item] of districts) {
      if (c !== s.c && !adjacent.includes(c)) {
        clear(item.root)
        map.remove(item.root)
        districts.delete(c)
      }
    }
    for (const c of [s.c, ...adjacent]) {
      if (!road[c]) continue
      if (!districts.has(c)) {
        const root = group(map)
        const world = scenery(root, c, lite)
        const updateProps = landmarks(root, c, ground, halo)
        districts.set(c, { root, world, updateProps })
      }
      districts.get(c).root.position.z = (s.c - c) * span
    }
    land = districts.get(s.c).world
    if (last !== s.c) {
      last = s.c
      index = ''
      point(seal, s.c, shrine(s.c).x, shrine(s.c).d, 1.3)
      if (chapterState !== source) air(cam, 0, weather(source), 0)
    }
    if (chapterState !== source || lastChapter !== s.c) {
      kick = weight = 0
      free = atk = swipe = injury = bolt = hit = 0
      effects.clear()
      guardWeight = gait = dodge = parryTime = 0
      impactPoint = null
      age = 12
      if (source.battle?.windup) {
        action = source.battle.windup.kind
        age = contact[action] - source.battle.windup.left
      }
      // A pre-remaster save may occupy a newly built wall. Find the nearest open ground.
      if (chapterState !== source && !land.canWalk(s.x, s.d)) {
        relocate: for (let radius = 0.42; radius < 26; radius += 0.42)
          for (let k = 0; k < 24; k++) {
            const x = s.x + radius * cos((k * Math.PI) / 12),
              d = s.d + radius * sin((k * Math.PI) / 12)
            if (Math.abs(x) <= 23 && d >= -4 && d <= 106 && land.canWalk(x, d)) {
              source.x = x
              source.d = d + offset(source, s.c)
              break relocate
            }
          }
      }
      settle(s)
      lastChapter = s.c
      index = ''
      loadout = encounter = null
    }
    const q = current(s) || awayTarget,
      key = [
        s.c,
        s.i,
        s.weapon,
        s.battle?.disarmed,
        s.finished,
        s.look,
        s.pack.dye,
        s.kit.staff,
        s.kit.armor,
        s.kit.socket,
      ].join('-')
    if (key === index) return
    index = key
    const equipment = [
      s.weapon,
      s.freed,
      s.bag.includes(4),
      s.look,
      s.pack.dye,
      s.kit.staff,
      s.kit.armor,
      s.kit.socket,
    ].join('-')
    if (equipment !== loadout) {
      loadout = equipment
      clear(hero)
      clear(hand)
      const armor = s.bag.includes(4)
      player = actor('hero', armor, !s.freed, s.weapon, s)
      hero.add(player)
      const grip = group(hand)
      const w = equip(grip, s.weapon, s.kit)
      w.rotation.y = s.weapon === 2 ? 0 : Math.PI
      if (s.weapon === 2) w.rotation.x = 0.23
      gauntlet(grip, armor || s.kit.armor, s.kit)
      blade = grip
      guard = armor ? shield(hand) : null
    }
    if (encounter === q) return
    encounter = q
    if (person && person.parent === cast && person.userData.flying) {
      departing = person
      ascent = 0
      residents.add(person)
    }
    clear(cast)
    if (s.source) awayTarget.d = s.c < source.c ? 129 : -17
    if (!party && s.party) party = locals[s.i - 1]
    if (party && !s.party) {
      departing = party
      party = null
      ascent = 0
    }
    person = s.source
      ? null
      : foeTypes[q.kind]
        ? actor(q.kind)
        : q.kind === 'hope' && party
          ? party
          : locals[s.i]
    if (foeTypes[q.kind]) {
      cast.add(person)
      for (const i of [-1, 1]) {
        const light = halo(
          person.children[0].children[1],
          i * (q.kind === 'fiend' ? 0.125 : 0.081),
          q.kind === 'fiend' ? 0.087 : 0.056,
          q.kind === 'fiend' ? 0.334 : 0.19,
          0.193,
          q.kind === 'fiend' ? 0xff6507 : 0x82d6ff,
        )
        light.material.depthTest = false
      }
    }
    if (foeTypes[q.kind] && q.kind !== 'fiend') {
      const shade = s.c === 10 ? 0x9e3484 : q.kind === 'wraith' ? 0x625aad : 0x288498
      person.traverse((o) => {
        if (o.isMesh) {
          o.material.emissive.set(shade)
          o.material.emissiveIntensity = 0.33
        }
      })
      const mask = group(person.children[0])
      if (q.kind === 'wraith') {
        for (let i = 0; i < 7; i++) {
          const ray = i * 0.56 - 1.68
          const blade = mesh(
            mask,
            'gem',
            0xbbb9ff,
            Math.sin(ray) * 0.647,
            1.7 + cos(ray) * 0.65,
            -0.24,
            0.078,
            0.32,
            0.066,
          )
          blade.rotation.z = -ray
        }
      }
      if (s.c === 10) mesh(mask, 'ring', 0xfad2ec, 0, 1.66, -0.32, 0.54)
      for (let i = 0; i < 11; i++) {
        const a = i * 2.4,
          x = sin(a) * 0.29
        mesh(mask, 'cone', shade, x, 0.37, -0.18 + cos(a) * 0.19, 0.19, 1.64 + sin(i) * 0.36).rotation.z =
          Math.PI + x
      }
      bake(mask, 0.14)
      halo(person, 0, 0.99, 0, 2.46, shade)
    }
    prison.visible = q.kind === 'lock'
    point(prison, s.c, q.x, q.d)
    beam.visible = s.c === 11
    if (!s.finished) sunrise = 0
    friend = party === person ? null : party
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  let kick = 0,
    side = 1,
    weight = 0
  let swingSide = 1,
    force = 0
  function trigger(name, n) {
    if (name === 'drawWater') land.drawWater?.(t)
    if (name === 'windup') name = n
    const at = hero.position.clone()
    const eye = cam.getWorldDirection(new T.Vector3())
    if (name === 'detonate' && original?.battle) {
      for (const p of n) {
        const pos = new T.Vector3(p.x, ground(original.c, p.x, p.d) + 0.14, -p.d)
        effects.burst('slam', pos, colors[family(original)], Math.min(2.3, p.radius))
      }
    }
    if (original?.battle && person && ['hurt', 'perfect', 'hit', 'block'].includes(name)) {
      const origin = (name === 'hit' ? person : hero).position.clone()
      origin.y += name === 'hit' ? 1.49 : name === 'hurt' && lastBlow === 2 ? 0.16 : 1.25
      if (name !== 'hit') origin.addScaledVector(eye, 0.81)
      stormFX.strike(original, name, origin)
    }
    if (name === 'perfect' || name === 'block') {
      const center =
        (hero.visible ? player.userData.shield : guard)?.getWorldPosition(new T.Vector3()) || at
      const perfect = name === 'perfect'
      effects.burst(
        'block',
        center.addScaledVector(eye, -0.12),
        perfect ? 0xb2ffff : 0xfdbd58,
        hero.visible ? 0.94 : 0.36,
        eye,
      )
      parryTime = 0.37
      if (perfect) force = 0.86
    }
    if (name === 'dash') {
      dodge = 1
      effects.burst('dust', at, 0xd9ba8a, 0.45)
    }
    if (name === 'finishBlow') force = 1
    if (name === 'won' && person) {
      person.userData.flying = true
      person.userData.exit = retreat(person, encounter.kind === 'fiend', effects.burst)
      if (original.practice) {
        departing = person
        ascent = 0
      }
    }
    if (Object.hasOwn(duration, name)) {
      action = name
      age = 0
      impactPoint = null
      swingSide = name === 'strike' ? -swingSide : 1
    }
    if (name === 'invoke') {
      force = 1
      effects.burst(
        ['slam', 'shock', 'prayer'][n],
        at,
        [0xffc759, 0xa3deff, 0x7edfff][n],
        n === 2 ? 1.35 : 2.26,
      )
    }
    if (['hit', 'hurt', 'block', 'perfect'].includes(name)) {
      kick = 1
      side = name === 'hurt' ? -1 : swingSide
      weight = name === 'hit' ? Math.min(1, n / 68) : name === 'perfect' ? 0.86 : 0.48
    }
    if (name === 'hurt') injury = 1
    if (name === 'enemy') {
      swipe = 1
      lastBlow = n
      if (n === 1) {
        bolt = 1
        from.copy(person.position)
        from.y += 1.59
        to.copy(hero.position)
        to.y += 1.41
      }
    }
    if (name === 'hit' && person) {
      hit = 1
      const pos = person.position.clone()
      pos.y += 1.48
      impactPoint = pos.clone()
      pos.addScaledVector(eye, -0.46)
      effects.burst(
        'hit',
        pos,
        [0xffb55d, 0xffdfa0, 0x6beaff][original.weapon],
        action === 'strike' ? 0.66 : 1,
      )
    }
    if (['seal', 'armor', 'free', 'heal', 'rescue'].includes(name)) {
      if (!hero.visible) at.addScaledVector(eye, 1.31)
      effects.burst(
        n === 'bread' ? 'crumb' : 'heal',
        at,
        n === 'bread' ? 0xffb250 : name === 'heal' || name === 'rescue' ? 0x63ffad : 0xffce62,
        0.91,
      )
    }
    if (name === 'free') {
      free = 1
      pack.position.copy(hero.position)
      pack.position.y += 1.2
    }
    if (name === 'chapter') {
      lastBlow = -1
      zoom = 0.68
      free = 0
      swipe = 0
      bolt = 0
    }
  }
  function draw(source, dt, moving, talk, input = {}) {
    stage(source)
    const s = local(source)
    const c = s.c,
      b = s.battle,
      q = current(s) || awayTarget,
      target = b || q,
      r = distance(target, s)
    const fade = (v, rate) => Math.max(0, v - dt * rate)
    t += dt
    clock += dt * (moving ? 1 : 0)
    age += dt
    const move = stroke(action, age, swingSide)
    atk = move.power
    dodge = fade(dodge, 2.25)
    parryTime = fade(parryTime, 1)
    guardWeight += ((s.guard > 0 || parryTime > 0 ? 1 : 0) - guardWeight) * (1 - Math.exp(-dt * 19))
    gait += ((moving ? 1 : 0) - gait) * (1 - Math.exp(-dt * 12))
    ready += ((b ? 1 : 0) - ready) * (1 - Math.exp(-dt * 7))
    const run = moving ? input.run : 0
    phase = input.phase ?? phase
    injury = fade(injury, 2.8)
    hit = fade(hit, 3)
    swipe = fade(swipe, 1.8)

    bolt = fade(bolt, 3.1)
    free = fade(free, 0.44)
    zoom = fade(zoom, 0.71)
    force = fade(force, 2.66)
    const w = s.finished ? '晨辉' : weather(source),
      storm = w === '风暴',
      lightning = storm && s.weatherTime % 9.7 < 0.19
    air(cam, t, w, lightning ? 2.1 : 0)
    const hearth = inDistrict[c].find(
      (p) => (p.kind === 'oven' || (p.kind === 'camp' && used(s, p))) && distance(s, p) < 11,
    )
    firelight.intensity = hearth ? 7 + 1.3 * sin(t * 11) + 0.81 * sin(t * 17) : 0
    if (hearth) point(firelight, c, hearth.x, hearth.d - (hearth.kind === 'oven' ? 1.1 : 0), 1.14)
    land.update(t, s.d, s)
    for (const [id, district] of districts) district.updateProps({ ...s, d: s.d + (s.c - id) * span }, t)
    const opening = land.openGate?.(dt, !!talk || s.i > 0 || !!s.source || s.d > 14)
    net.visible = c === 10 && (s.i === 1 || !!b?.bound)
    if (net.visible) {
      point(net, c, s.x, s.d)
      net.rotation.y = sin(t) * 0.055
      net.scale.set(1, b?.bound ? 0.33 + 0.06 * sin(t * 6) : 1, 1)
    }
    chariot.visible = !!departing && c === 6
    point(hero, c, s.x, s.d)
    if (atBridge(s)) hero.position.y = deck(s.d, ground)
    hero.rotation.y = Math.PI - s.yaw
    hero.visible = s.third
    const a = s.yaw,
      walk = gait,
      defend = Math.max(guardWeight, move.skill && s.weapon === 1 ? move.reach : 0),
      high = s.battle?.disarmed
    player.userData.pose(t, walk, atk, defend, injury, false, {
      ...move,
      listening: talk && !input.voice?.narrator,
      partner: talk && !input.voice?.narrator ? input.voice : null,
      voice: input.voice?.narrator && input.voice.time < input.voice.duration ? input.voice : null,
      phase,
      run,
      ready,
      sideStep: input.r || 0,
      dodge: sin(Math.PI * dodge),
    })
    if (player.userData.weapon) player.userData.weapon.visible = !high
    player.rotation.x = high ? 0.87 : 0
    const y = hero.position.y,
      foe = foeTypes[q.kind]
    const cinematic = talk && person
    const closeUp = cinematic && !foe && q.kind !== 'giant' && !(c === 2 && q.kind === 'friend')
    const back = cinematic
      ? Math.max(0, (foe ? 3.523 : q.kind === 'giant' ? 6 : 2.1) - r)
      : s.third && !talk
        ? 3.52
        : 0
    let retreat = back
    for (let j = 0.4; j < back; j += 0.36) {
      if (!land.canWalk(s.x - sin(a) * j, s.d - cos(a) * j)) {
        retreat = j - 0.34
        break
      }
    }
    if (talk || retreat < 1.15) hero.visible = false
    // Rotate the boom around the pilgrim when looking down at a nearby landmark.
    const dip = !talk && hero.visible && !b ? Math.max(0, -s.pitch) : 0
    const boom = retreat * cos(dip)
    const px = s.x - sin(a) * boom,
      pd = s.d - cos(a) * boom
    const eye = y + 1.62 + sin(clock * 11) * 0.036 + boom * 0.26 + retreat * sin(dip) * 0.98
    cam.position.set(px, Math.max(ground(c, px, pd) + 0.55, eye - (high ? 0.67 : 0) - s.dash * 0.36), -pd)
    if (!talk && hero.visible) {
      const lateral = (Math.min(1, cam.aspect) * (0.42 + 0.26 * ready) * retreat) / 3.52
      if (land.canWalk(px + cos(a) * lateral, pd - sin(a) * lateral)) {
        cam.position.x += cos(a) * lateral
        cam.position.z += sin(a) * lateral
      }
    }
    cam.rotation.order = 'YXZ'
    cam.rotation.set(
      (talk && person && !foeTypes[q.kind] && q.kind !== 'giant' ? -0.177 : s.pitch) -
        retreat * 0.064 -
        (high ? 0.16 : 0) +
        injury * 0.073,
      -a,
      injury * 0.06 + sin(clock * 5.5) * 0.006 + atk * 0.039,
    )
    if (cinematic) {
      const lookHeight = foe ? 1.86 : q.kind === 'giant' ? 3 : 1.22
      cam.rotation.x = Math.atan2(ground(c, target.x, target.d) + lookHeight - cam.position.y, r + retreat)
    } else if (b && !s.third && !high)
      cam.rotation.x += clamp((3.7 - r) * 0.15, 0, 0.31) + (q.kind === 'fiend' ? 0.126 : 0.01)
    if (s.third && input.orbit != null && !talk && !b) {
      const direction = a + input.orbit
      let dist = cam.aspect < 1 ? 1.26 : 1.31
      for (let j = 0.28; j <= dist; j += 0.09)
        if (!land.canWalk(s.x - sin(direction) * j, s.d - cos(direction) * j)) {
          dist = Math.max(0.32, j - 0.086)
          break
        }
      hero.visible = true
      cam.position.set(s.x - sin(direction) * dist, y + 1.54, -s.d + cos(direction) * dist)
      cam.lookAt(s.x, y + 1.5, -s.d)
    }
    if (talk && q.kind === 'arch') {
      if (c === 1) {
        cam.position.set(-1.32, ground(c, -2, 14) + 1.54, -9.56 - opening * 1.91)
        cam.lookAt(-2, ground(c, -2, 14) + 2.14 - opening * 0.94, -15)
      } else cam.rotation.x = 0.71
    }
    if (free && c === 2 && !talk && !moving) {
      const h = ground(c, 0, 25)
      cam.position.set(-4.5, h + 1.29, -21)
      cam.lookAt(0, h + 0.73, -24)
      hero.visible = true
    }
    if (chariot.visible && !moving && !talk && ascent < 2.47) {
      const u = departing.position
      cam.position.set(u.x - 4.62, ground(c, 0, 73) + 1.349, -67.8)
      cam.lookAt(u.x, u.y + 0.852, u.z)
      hero.visible = false
    }
    if (talk && q.kind === 'fire' && c === 1) {
      cam.position.set(4.96, ground(c, 4, 74) + 1.56, -77.23)
      cam.lookAt(4.06, ground(c, 4, 74) + 0.87, -75.41)
    }
    if (talk && q.kind === 'glass') {
      cam.position.set(0, ground(c, 0, 72) + 4.31, -72)
      cam.lookAt(0, ground(c, 0, 127) + 24, -131)
    }
    if (closeUp) {
      net.visible = false
      if (person === party) point(person, c, q.x, q.d)
      const u = person.position
      const offset = a + 0.156 + 0.038 * sin(t * 0.6)
      cam.position.set(u.x - sin(offset) * 1.296, u.y + 1.615, u.z + cos(offset) * 1.296)
      cam.lookAt(u.x, u.y + (cam.aspect < 1 ? 1.415 : 1.487), u.z)
    }
    gateFX.visible = s.finished
    if (s.finished) {
      rays.forEach((o, i) =>
        o.position.set(
          Math.sin(t * 0.37 + i * 53) * 27,
          9 + ((i * 3.8 + t * 4) % 36),
          -73 + Math.sin(i * 62) * 17,
        ),
      )
      sunrise += dt
      const k = Math.min(1, sunrise / 6),
        ease = k * k * (3 - 2 * k)
      cam.position.set(-23 * ease + Math.sin(sunrise * 0.16) * 3, 9 + ease * 33, -81 + ease * 55)
      cam.lookAt(0, 26 + ease * 2, -124)
      scene.fog.density = 0.0056
    }
    cam.fov = s.finished
      ? 53
      : (talk && person
          ? closeUp
            ? cam.aspect < 1
              ? 46
              : 35
            : cam.aspect < 1
              ? 64
              : 55
          : cam.aspect < 1
            ? 81
            : 66) +
        s.dash * 16 +
        zoom * 14
    if (input.orbit != null && !talk && !b) cam.fov = cam.aspect < 1 ? 62 : 43
    // A fast impulse with a damped return. No random per-frame jitter.
    kick = fade(kick, dt ? 3.94 : 0)
    if (kick && b && !talk && !reduce.matches) {
      const displacement = weight * kick * kick * sin((1 - kick) * 11)
      cam.rotateX(0.024 * displacement)
      cam.rotateZ(0.032 * side * displacement)
      cam.translateZ(0.124 * displacement)
    }
    cam.fov -= force * 5.7
    if (talk && q.kind === 'glass') cam.fov = 28
    const wideShot = direct(
      cam,
      hero,
      closeUp || (talk && foe) ? person : null,
      dt,
      s,
      a,
      land,
      foe,
      input.voice,
    )
    sideCast(s, t, dt, input.episode, cam)
    if (input.episode) hero.visible = false
    cam.updateProjectionMatrix()
    hand.visible = !input.episode && !talk && !hero.visible && !high && !s.finished
    if (!moving && ((free && c === 2) || (chariot.visible && ascent < 2.47))) hand.visible = false
    const ratio = Math.min(cam.aspect, 1),
      wr = s.weapon === 2
    blade.position.set(
      (0.38 + sin(phase) * walk * 0.041 + 0.14 * move.swing - 0.17 * move.reach) * ratio,
      -0.308 +
        cos(phase * 2) * walk * 0.024 +
        0.109 * move.power +
        0.139 * move.wind -
        0.09 * move.follow -
        0.14 * defend,
      -0.61 + 0.073 * move.wind - 0.13 * move.reach,
    )
    blade.rotation.set(
      wr ? -0.27 + 0.31 * move.power : -0.88 + 0.44 * move.wind - 0.49 * move.follow - 0.22 * move.reach,
      wr ? -0.18 : -0.24 + 0.78 * move.swing,
      wr ? 0.06 : 0.03 - 0.79 * move.swing + 0.17 * move.follow,
      'YXZ',
    )
    if (move.skill && s.weapon === 0) {
      blade.position.x = (0.38 - 0.135 * move.reach) * ratio
      blade.position.y += 0.13 * move.wind - 0.34 * move.reach
      blade.rotation.set(-0.88 + 0.57 * move.power, -0.24, 0.03 + 0.19 * move.reach)
    }
    blade.scale.setScalar(wr ? 1.04 : 0.89)
    if (guard) {
      guard.position.set((-0.49 + 0.26 * defend) * ratio, -0.45 + 0.222 * defend, -0.67 - 0.087 * defend)
      guard.rotation.y = 0.68 - 0.53 * defend
      guard.rotation.x = 0.16 * (1 - defend)
      guard.scale.setScalar(0.84)
    }
    lantern.position.copy(cam.position)
    lantern.position.y += 0.93
    if (closeUp) {
      lantern.position.copy(cam.position)
      lantern.position.y += 0.46
      lantern.position.x += 0.49
    }
    lantern.intensity = closeUp ? 4.7 : 3.25
    if (person && !person.userData.flying) {
      const escort =
        c === 1 && s.i === 1 && !talk ? clamp((s.weatherTime - (s.gateTime ?? -30)) / 3.9, 0, 1) : 1
      if (person !== party)
        point(person, c, target.x - (1 - escort) * 5.17, target.d - (1 - escort) * 14.04)
      if (b && hit) {
        const recoil = (0.12 + 0.34 * weight) * sin(hit * Math.PI)
        person.position.x += sin(a) * recoil
        person.position.z -= cos(a) * recoil
      }
      person.rotation.y = escort < 1 ? 2.79 : heading(s, target) * -1 + side * hit * weight * 0.19
      person.userData.pose(
        t,
        escort < 1 || (b && !s.turn && r > 2.7) ? 1 : 0,
        swipe,
        0,
        hit,
        input.voice?.narrator ? false : talk,
        {
          voice: talk && !input.voice?.narrator ? input.voice : null,
          listening: talk && input.voice?.narrator,
          partner: talk && input.voice?.narrator ? input.voice : null,
          intent: b?.intent,
          buildup: b && !b.disarmed ? (s.turn ? 0.34 : clamp(1 - b.timer / 1.06, 0, 1)) : 0,
          web: c === 10,
        },
      )
    }
    const aimed = b?.aim
    const charge = b?.intent === 1 ? clamp(1 - b.timer, 0, 1) : 0
    furnace.visible = !!person && !person.userData.flying && q.kind === 'fiend'
    if (furnace.visible) {
      const pos = person.userData.muzzle.getWorldPosition(new T.Vector3())
      furnace.position.copy(pos)
      const k = 0.238 + charge * 0.52 + sin(t * 13) * 0.036
      furnace.scale.set(k * 1.4, k, 1)
      furnace.position.y += 0.084
      flame.color.setHex(0xff3b05)
    } else flame.color.setHex(0xff762e)
    spit.visible = !!aimed && b.intent === 1 && b.timer < 0.54 && !b.disarmed
    if (spit.visible) {
      const travel = clamp(1 - b.timer / 0.54, 0, 1)
      if (furnace.visible) spit.position.copy(furnace.position)
      else spit.position.copy(person.position).y += 1.5
      spit.position.lerp(new T.Vector3(aimed.x, ground(c, aimed.x, aimed.d) + 1.34, -aimed.d), travel)
      spit.scale.set(0.85, 1.29, 1)
    }
    shock.visible = !!b && swipe > 0 && lastBlow === 2 && family(s) !== 2
    if (shock.visible) {
      shock.scale.setScalar(6 * (1 - swipe))
      shock.material.opacity = swipe * 0.78
      point(shock, c, b.x, b.d, 0.19)
    }
    if (departing) {
      ascent += dt
      let gone = false
      if (departing.userData.exit) gone = departing.userData.exit(ascent, t)
      else {
        departing.position.y += dt * (2 + ascent * 3)
        departing.position.z -= dt * 6
        chariot.position.copy(departing.position)
        chariot.position.y -= 0.195
        departing.userData.pose(t, 0, 0.36)
        gone = ascent > 5
      }
      if (gone && !s.practice) {
        clear(departing)
        residents.remove(departing)
        departing = null
      }
    }
    if (friend) {
      const u = friend.position,
        dx = s.x + 1.52 * cos(a) - u.x,
        dz = -s.d + 1.52 * sin(a) - u.z,
        dist = Math.hypot(dx, dz)
      const k = dist < 1.24 ? 0 : Math.min(1, dt * 5)
      const stepX = u.x + dx * k,
        stepZ = u.z + dz * k
      if (land.canWalk(stepX, -stepZ)) {
        u.x = stepX
        u.z = stepZ
      } else {
        u.x += (s.x - u.x) * k
        u.z += (-s.d - u.z) * k
      }
      u.y = ground(c, u.x, -u.z)
      friend.rotation.y = k ? Math.atan2(dx, dz) : Math.PI - a
      friend.userData.pose(t + 0.61, k ? 1 : 0, 0, 0, 0, false, {
        run: dist > 2.48 ? 0.8 : 0,
        glance: talk ? 0.38 : Math.sin(t * 0.62) * 0.17,
        activity: b ? 'brace' : !k && talk ? 'speak' : null,
      })
    }
    for (const [i, o] of locals.entries()) {
      if (!o || o === party || o === departing) continue
      const base = road[c].steps[i]
      if (c === 2 && base.kind === 'friend') {
        o.rotation.x = -1.48
        o.position.y = ground(c, base.x, base.d) + 0.222
        continue
      }
      if (c === 1 && i === 1 && s.i === 0) {
        point(o, c, -2.17, 16.63 - opening * 1.67)
        o.rotation.y = 0.14
        o.userData.pose(t, talk && opening < 1 ? 0.69 : 0, 0, opening, 0, false)
        continue
      }
      if (o === person) continue
      if (input.recall && input.recall === base.text) {
        o.rotation.y = Math.atan2(s.x - o.position.x, -s.d - o.position.z)
        const speaks = !input.voice?.narrator
        o.userData.pose(t + i, 0, 0, 0, 0, speaks ? base.text : false, {
          voice: speaks ? input.voice : null,
        })
        continue
      }
      if (i < s.i && base.x === 0 && base.kind !== 'giant') {
        const x = Math.max(-1.66, o.position.x - dt * 1.85)
        point(o, c, x, base.d)
        o.rotation.y = x > -1.66 ? -1.57 : Math.atan2(s.x - x, base.d - s.d)
        o.userData.pose(t + i, x > -1.66 ? 1 : 0)
        continue
      }
      let walk = 0
      if (c === 0 && i === 1 && s.i >= 2) {
        const retreat = s.i > 2 || s.d > 39 || o.userData.retreat
        o.userData.retreat = retreat
        const dx = (retreat ? 2 : s.x + 1.34) - o.position.x,
          dz = (retreat ? -22 : -s.d - 1.2) - o.position.z
        if (Math.hypot(dx, dz) > 0.69) {
          o.rotation.y = Math.atan2(dx, dz)
          const k = Math.min(1, (dt * (retreat ? 5.83 : 5.16)) / Math.hypot(dx, dz))
          o.position.x += k * dx
          o.position.z += k * dz
          o.position.y = ground(c, o.position.x, -o.position.z)
          walk = 1
        }
      }
      if (!walk) o.rotation.y = distance(s, base) < 7 ? -heading(s, base) : 0.64 * sin(t * 0.461 + i)
      o.userData.pose(t + i, walk, 0, 0, 0, false, {
        run: o.userData.retreat ? 1 : 0,
        activity:
          !walk && distance(s, base) < 8 && Math.sin(t * 0.51 + i) > 0.21
            ? base.kind === 'sage'
              ? 'beckon'
              : 'speak'
            : null,
      })
    }
    if (person === party && person) {
      const dest = new T.Vector3(q.x, ground(c, q.x, q.d), -q.d)
      const dist = person.position.distanceTo(dest)
      const k = talk || dist < 0.02 ? 1 : Math.min(1, (dt * 6.43) / dist)
      if (k < 1) {
        person.rotation.y = Math.atan2(dest.x - person.position.x, dest.z - person.position.z)
        person.userData.pose(t, 1)
      }
      person.position.lerp(dest, k)
      person.position.y = ground(c, person.position.x, -person.position.z)
    }
    for (const [i, o] of extras.entries()) {
      if (c === 0 || c === 6) {
        routine(o, i, s, t, dt, w, land, ground)
        continue
      }
      if (c === 8) {
        // The giant paces the courtyard until the last bolt stirs him.
        const chase = s.i === 4 && s.d > 51
        const speed = chase ? 1.8 : 0.68
        o.position.x = 6 + 2 * sin(t * speed)
        o.position.z = chase ? -Math.max(57, Math.min(s.d - 1, 78)) : -64 - 3.5 * sin(t * 0.68)
        o.rotation.y = chase ? -1.54 : sin(t * 0.68) * 1.38
        o.position.y = ground(c, o.position.x, -o.position.z)
        o.userData.pose(t, 0.74, chase ? 0.49 : 0)
      } else {
        o.rotation.x = -1.46 + 0.034 * sin(t * 1.65 + i)
        o.position.y = ground(c, o.position.x, 66) + 0.24
        o.userData.pose(t + i, 0)
      }
    }
    const elevation = q.kind === 'giant' ? 5 : person ? (foeTypes[q.kind] ? 3.69 : 2.47) : 1.83
    const pin = tracked(source)
    const destination = pin && !b ? { x: pin.x, d: pin.d - offset(source, s.c) } : refuge(s) || target
    const hidden = !b && !pin && (s.source || s.pack.quiet)
    footing.visible = !hidden && !pin && destination !== target && !talk
    if (footing.visible) {
      point(footing, c, destination.x, destination.d, 0.22)
      if (c === 11) footing.position.y = -0.073
      footing.material.opacity = 0.7 + 0.26 * sin(t * 3)
    }
    point(
      guide,
      c,
      destination.x,
      destination.d,
      (footing.visible ? (c === 11 ? 1.79 : 0.88) : elevation) + 0.113 * sin(t * 3),
    )
    guide.rotation.y = t * 2
    guide.scale.setScalar(clamp(r * 0.044, 0.24, 1))
    guide.visible = !hidden && !talk && !b && !s.finished && !(chariot.visible && ascent < 2.47)
    seal.visible = !talk && !s.seals.includes(c)
    seal.rotation.y = t * 1.6
    seal.rotation.z = t * 0.24
    point(aura, c, destination.x, destination.d, footing.visible && c === 11 ? 1.27 : b ? 1.83 : 0.3)
    aura.visible = !hidden && !talk && !b
    aura.scale.setScalar(q.kind === 'fire' ? 4 + sin(t * 13) : b ? 1.23 : 1.13)
    aura.material.color.set(b ? 0xff330d : 0xffc050)
    flame.position.copy(aura.position)
    flame.position.y += 0.7
    flame.intensity = closeUp ? 0 : q.kind === 'fire' ? 15 + sin(t * 13) * 4 : b ? 8 : 3
    if (hidden) flame.intensity = 0
    if (closeUp && person) {
      flame.position.copy(person.position)
      flame.position.y += 2.07
      flame.position.x += sin(a) + cos(a) * 0.89
      flame.position.z += sin(a) * 0.89 - cos(a)
      flame.color.setHex(c === 8 || w === '夜雾' ? 0x689efb : 0xffd59b)
      flame.intensity = 3.1
    }
    if (furnace.visible) {
      flame.position.copy(furnace.position)
      flame.position.z += 0.44
      flame.intensity = 1.67 + sin(t * 14) * 0.41 + charge * 8.9
    }
    if (free) {
      pack.position.z += dt * (2 + 5 * (1 - free))
      pack.position.y = ground(c, pack.position.x, -pack.position.z) + 0.35
      pack.rotation.x = t * 4
      pack.scale.setScalar(Math.min(1, free * 3))
    }
    pack.visible = !!free
    for (let i = 0; i < birds.length; i++) {
      const o = birds[i]
      o.position.set(
        24 * sin(i * 2.4 + t * 0.13) + 8,
        14 + sin(i * 3) * 5 + (c % 4) * 3,
        -64 + 12 * cos(t * 0.13 + i * 2.4),
      )
      o.rotation.y = t * 0.13 + i * 2.4
      o.children.forEach((a, j) => (a.rotation.z = (j ? 1 : -1) * sin(4 * t + i) * 0.51))
    }
    const wave = barrage(s)
    zone.visible = !!wave && wave.until >= 0 && !talk
    volley.visible = !!wave && wave.until < 0.74 && !talk
    if (wave) {
      if (bandAt !== wave.d) {
        bandAt = wave.d
        const pos = zone.geometry.attributes.position
        for (let i = 0; i < pos.count; i++)
          pos.setY(i, ground(1, pos.getX(i) - 2, wave.d - pos.getZ(i)) + 0.043)
        pos.needsUpdate = true
        zone.position.set(-2, 0, -wave.d)
      }
      zone.material.uniforms.progress.value = clamp(1 - wave.until / 1.61, 0, 1)
      volley.children.forEach((arrow, i) => {
        const x = -7.1 + 1.7 * i,
          d = wave.d + sin(i * 17) * 0.71,
          remaining = clamp(wave.until / 0.74, 0, 1)
        arrow.position.set(x - remaining * 7, ground(c, x, d) + 0.413 + remaining * 9, -d)
      })
    }
    stormFX.draw(s, t, dt, rainfall.value, storm)
    rain.visible = rainfall.value > 0.045
    rain.material.opacity = rainfall.value * 0.47
    if (rain.visible) {
      for (let j = 0; j < 600; j++) {
        const k = 6 * j,
          x = s.x + sin(j * 33.7) * 10,
          y0 = cam.position.y + 8 - ((t * 16 + j * 5.23) % 14),
          z = -s.d + cos(j * 13.72) * 10
        drops.set([x, y0, z, x + 0.08 * gust.value, y0 - 0.41, z], k)
      }
      rainG.attributes.position.needsUpdate = true
    }
    motes.forEach((o, i) => {
      const x = sin(i * 57.1) * 22 + sin(i + t),
        d = ((i * 16.3 + t * 0.48 - s.d + 1200) % 30) + s.d - 10
      point(o, c, x, d, 1.61 + 1.38 * sin(t * 0.62 + i * 235))
      o.material.opacity = 0.74 + 0.26 * sin(t * 2 + i)
    })
    const aim =
      impactPoint ??
      (person
        ? person.position.clone().add(new T.Vector3(0, 1.5, 0))
        : cam.position.clone().addScaledVector(cam.getWorldDirection(new T.Vector3()), 8))
    effects.update(
      dt,
      high || talk ? null : hero.visible ? player.userData.weapon : blade.children[0],
      move,
      s.weapon,
      aim,
    )
    bolts.forEach((o, i) => {
      o.visible = !!bolt && s.turn
      o.position.lerpVectors(to, from, bolt)
      o.position.x += (i - 1) * 0.42
    })
    ;[hero, person, friend].forEach((a, i) => {
      const o = groundShadows[i]
      o.visible = !!a && a.visible
      if (o.visible) {
        const { x, z } = a.position
        point(o, c, x, -z, 0.043)
        o.scale.setScalar(a.scale.x)
        o.rotation.set(
          -Math.PI / 2 + Math.atan(ground(c, x, -z + 0.5) - ground(c, x, -z - 0.5)),
          0,
          Math.atan(ground(c, x + 0.5, -z) - ground(c, x - 0.5, -z)),
          'ZXY',
        )
      }
    })
    torches.forEach(
      (light, j) => (light.intensity = c === 0 ? 18 + 2 * Math.sin(t * 14 + j) + Math.sin(t * 25) : 0),
    )
    if (input.episode) {
      guide.visible = aura.visible = seal.visible = footing.visible = net.visible = false
      lantern.position.copy(cam.position)
      lantern.position.y += 0.39
      lantern.position.x += 0.34
      flame.intensity = 0
      lantern.intensity = input.episode.mode === 'after' ? 8 : 4.2
    }
    project(
      scene,
      cam,
      input.episode
        ? input.episode.mode !== 'after' &&
            !!input.episode.site &&
            !['grate', 'bones', 'salt', 'chain', 'prints'].includes(input.episode.site.costume)
        : closeUp && !wideShot,
      Math.max(force, injury, hit),
    )
  }
  return {
    inspect: showcase(renderer),
    resize,
    stage,
    draw,
    trigger,
    canWalk: (x, d) => {
      const c = region(original, d)
      return districts.get(c)?.world.canWalk(x, d - offset(original, c)) ?? true
    },
  }
}
