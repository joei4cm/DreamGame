import * as T from 'three'
import { actor, equip, shield } from './actors.js'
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
  const trail = new T.Mesh(
    new T.RingGeometry(0.73, 0.762, 58, 1, 0.14, 2.36),
    new T.MeshBasicMaterial({
      side: T.DoubleSide,
      color: 0xffedb5,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  )
  cam.add(trail)
  const flash = halo(scene, 0, 0, 0, 2, 0xffb539)
  const sparks = Array.from({ length: 24 }, () => halo(scene, 0, 0, 0, 0.19, 0xffd045))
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
    burst = 0,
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
  const gateFX = group(scene)
  const volley = group(scene)
  for (let i = 0; i < 7; i++) {
    const arrow = group(volley)
    rod(arrow, 0x7d4e26, 0, 0, 0, 0.019, 1.3)
    mesh(arrow, 'cone', 0xb9b7ad, 0, 0.71, 0, 0.06, 0.21)
    halo(arrow, 0, -0.59, 0, 0.36, 0xff6b17)
    arrow.rotation.z = 2.24
  }
  const rays = Array.from({ length: 26 }, (_, i) => {
    const o = halo(gateFX, Math.sin(i * 73) * 17, Math.cos(i * 3.5) * 22 + 24, -109, 1.45, 0xffdc86)
    o.material.opacity = 0.94
    return o
  })
  const pack = group(scene)
  ball(pack, 0x946336, 0, 0, 0, 0.43, 0.38, 0.37)
  for (const x of [-0.19, 0.19]) mesh(pack, 'ring', 0x452419, x, 0, 0, 0.366).rotation.y = 1.57
  let origin = new T.Vector3(),
    hurtPoint = new T.Vector3(),
    from = new T.Vector3(),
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
  function stage(s) {
    if (last !== s.c) {
      clear(map)
      land = scenery(map, s.c, lite)
      last = s.c
      index = ''
      point(seal, s.c, shrine(s.c).x, shrine(s.c).d, 1.3)
      air(cam, 0, weather(s), 0)
    }
    const q = current(s),
      key = [s.c, s.i, s.weapon, s.battle?.disarmed, s.finished].join('-')
    if (key === index) return
    index = key
    clear(cast)
    clear(hero)
    clear(hand)
    const armor = s.bag.includes(4)
    player = actor('hero', armor, !s.freed, s.weapon)
    hero.add(player)
    const grip = group(hand)
    const w = equip(grip, s.weapon)
    w.rotation.y = Math.PI
    if (s.weapon === 2) w.rotation.x = 0.23
    rod(grip, 0x462519, 0, -0.106, 0, 0.064, 0.18)
    for (let i = 0; i < 4; i++) ball(grip, 0xc4844f, 0.016, -0.04 - i * 0.029, 0.019, 0.071, 0.02, 0.052)
    rod(grip, 0xd4a953, 0, -0.174, 0, 0.068, 0.028)
    blade = grip
    guard = armor ? shield(hand) : null
    person = [
      'friend',
      'sage',
      'rich',
      'keeper',
      'angel',
      'hope',
      'giant',
      'fiend',
      'shade',
      'wraith',
    ].includes(q.kind)
      ? actor(q.kind)
      : null
    if (person) {
      cast.add(person)
      if (foeTypes[q.kind])
        for (const i of [-1, 1]) {
          const light = halo(
            person.children[0].children[1],
            i * 0.081,
            0.056,
            0.19,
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
    if (s.c === 8 && s.i > 0) {
      const giant = actor('giant')
      cast.add(giant)
      point(giant, s.c, 6, 66)
    }
    friend = s.party && s.party !== q.kind ? actor(s.party) : null
    if (friend) {
      cast.add(friend)
      point(friend, s.c, s.x + 1.6, s.d - 1)
    }
    if (s.c === 6) {
      for (let i = 0; i < 10; i++) {
        const a = actor(['rich', 'keeper', 'friend'][i % 3])
        point(a, s.c, (i % 2 ? 1 : -1) * 7, 9 + i * 9)
        cast.add(a)
        a.rotation.y = i % 2 ? -1.56 : 1.56
      }
    }
  }
  function trigger(name, n) {
    if (name === 'heavy' || name === 'strike') atk = 1
    if (name === 'hurt') injury = 1
    if (name === 'enemy') {
      swipe = 1
      if (n === 1) {
        bolt = 1
        from.copy(person.position)
        from.y += 1.59
        to.copy(hero.position)
        to.y += 1.41
      }
    }
    if (
      name === 'hit' ||
      name === 'block' ||
      name === 'heal' ||
      name === 'seal' ||
      name === 'armor' ||
      name === 'free'
    ) {
      burst = 1
      if (name === 'hit') {
        hit = 1
        hurtPoint.copy(person.position)
        hurtPoint.y += 1.55
      } else {
        hurtPoint.copy(cam.position)
        hurtPoint.addScaledVector(cam.getWorldDirection(new T.Vector3()), 1.43)
      }
      origin.copy(hurtPoint)
    }
    if (name === 'free') {
      free = 1
      pack.position.copy(hero.position)
      pack.position.y += 1.2
    }
    if (name === 'chapter') {
      zoom = 0.68
      free = 0
      swipe = 0
      bolt = 0
    }
  }
  function draw(s, dt, moving, talk) {
    stage(s)
    const c = s.c,
      b = s.battle,
      q = current(s),
      target = b || q,
      r = distance(target, s)
    const fade = (v, rate) => Math.max(0, v - dt * rate)
    t += dt
    clock += dt * (moving ? 1 : 0)
    atk = fade(atk, 2.29)
    injury = fade(injury, 2.8)
    hit = fade(hit, 3)
    swipe = fade(swipe, 1.8)
    burst = fade(burst, 1.59)
    bolt = fade(bolt, 3.1)
    free = fade(free, 0.44)
    zoom = fade(zoom, 0.71)
    const w = s.finished ? '晨辉' : weather(s),
      storm = w === '风暴',
      lightning = storm && s.weatherTime % 9.7 < 0.19
    air(cam, t, w, lightning ? 2.1 : 0)
    land.update(t)
    point(hero, c, s.x, s.d)
    hero.rotation.y = Math.PI - s.yaw
    hero.visible = s.third
    const a = s.yaw,
      walk = moving ? 1 : 0,
      defend = s.guard > 0 ? 1 : 0,
      high = s.battle?.disarmed
    player.userData.pose(t, walk, atk, defend, injury)
    if (high) player.rotation.x = 0.87
    const y = hero.position.y,
      foe = foeTypes[q.kind]
    const cinematic = talk && person
    const back = cinematic
      ? Math.max(0, (foe ? 4.33 : q.kind === 'giant' ? 6 : 2.1) - r)
      : s.third && !talk
        ? 4.3
        : 0
    let retreat = back
    for (let j = 0.4; j < back; j += 0.36) {
      if (!land.canWalk(s.x - sin(a) * j, s.d - cos(a) * j)) {
        retreat = j - 0.34
        break
      }
    }
    if (talk || retreat < 1.15) hero.visible = false
    const px = s.x - sin(a) * retreat,
      pd = s.d - cos(a) * retreat
    const eye = y + 1.62 + sin(clock * 11) * 0.036 + retreat * 0.26
    cam.position.set(px, Math.max(ground(c, px, pd) + 0.55, eye - (high ? 0.67 : 0) - s.dash * 0.36), -pd)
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
    if (talk && q.kind === 'arch') cam.rotation.x = 0.71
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
      : (talk && person ? (cam.aspect < 1 ? 64 : 55) : cam.aspect < 1 ? 81 : 66) + s.dash * 16 + zoom * 14
    cam.updateProjectionMatrix()
    hand.visible = !talk && !s.third && !high && !s.finished
    const ratio = Math.min(cam.aspect, 1),
      wr = s.weapon === 2,
      arc = sin(atk * Math.PI)
    blade.position.set(
      0.39 * ratio + sin(clock * 6) * 0.014 - arc * 0.42,
      -0.31 + cos(clock * 11) * 0.016 + arc * 0.19,
      -0.613,
    )
    blade.rotation.set(
      (wr ? -0.14 : s.weapon ? -0.87 : -0.92) - arc * 1.33,
      -0.18,
      0.03 - arc * 0.96 + 0.11 * sin(atk * 6),
    )
    blade.scale.setScalar(wr ? 0.96 : 0.71)
    if (guard) {
      guard.position.set((-0.49 + 0.35 * defend) * ratio, -0.445 + 0.27 * defend, -0.69)
      guard.rotation.y = 0.58 - 0.43 * defend
      guard.scale.setScalar(0.796)
    }
    trail.visible = atk > 0
    trail.position.set(0, -0.14, -1.28)
    trail.rotation.z = atk * 2.5 - 1.7
    trail.rotation.x = 0.83
    trail.material.opacity = arc * 0.89
    lantern.position.copy(cam.position)
    lantern.position.y += 0.93
    if (person) {
      point(person, c, target.x, target.d)
      person.rotation.y = heading(s, target) * -1
      person.userData.pose(t, b && !s.turn && r > 2.7 ? 1 : 0, b && b.timer < 0.63 ? 0.61 : swipe, 0, hit)
    }
    shock.visible = !!b && swipe > 0
    if (shock.visible) {
      shock.scale.setScalar(6 * (1 - swipe))
      shock.material.opacity = swipe * 0.78
      point(shock, c, b.x, b.d, 0.19)
    }
    if (friend) {
      const u = friend.position,
        dx = s.x + 1.52 * cos(a) - u.x,
        dz = -s.d + 1.52 * sin(a) - u.z,
        dist = Math.hypot(dx, dz)
      const k = dist < 1.24 ? 0 : Math.min(1, dt * 5)
      u.x += dx * k
      u.z += dz * k
      u.y = ground(c, u.x, -u.z)
      friend.rotation.y = k ? Math.atan2(dx, dz) : Math.PI - a
      friend.userData.pose(t + 0.61, k ? 1 : 0)
    }
    for (const o of cast.children)
      if (o !== friend && o !== person) {
        if (c === 6) {
          o.position.z += Math.cos(t + o.position.x) * dt * 0.34
          o.rotation.y += sin(t + o.position.z) * dt * 0.32
        } else if (c === 8) {
          const v = (Math.sin(t * 0.7) + 1) / 2
          o.position.x = 4 + v * 4
          o.position.z = -62 - v * 7
          o.rotation.y = Math.sin(t * 0.7) * 1.38
        }
        o.userData.pose(t + o.position.x, c === 8 ? 0.74 : 0.12)
      }
    const elevation = q.kind === 'giant' ? 5 : person ? (foeTypes[q.kind] ? 3.69 : 2.47) : 1.83
    point(guide, c, target.x, target.d, elevation + 0.13 * sin(t * 3))
    guide.rotation.y = t * 2
    guide.visible = !talk && !b && !s.finished
    seal.visible = !s.seals.includes(c)
    seal.rotation.y = t * 1.6
    seal.rotation.z = t * 0.24
    point(aura, c, target.x, target.d, b ? 1.83 : 0.3)
    aura.scale.setScalar(q.kind === 'fire' ? 4 + sin(t * 13) : b ? 1.23 : 1.13)
    aura.material.color.set(b ? 0xff330d : 0xffc050)
    flame.position.copy(aura.position)
    flame.position.y += 0.7
    flame.intensity = q.kind === 'fire' ? 15 + sin(t * 13) * 4 : b ? 8 : 3
    if (free) {
      pack.position.z += dt * 2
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
    volley.visible = c === 1 && s.i === 0
    if (volley.visible)
      volley.children.forEach((arrow, i) => {
        const k = (t * 0.68 + i * 0.29) % 1
        arrow.position.set(-12 + k * 11.7, 8 - k * 8.422, -6 - i * 1.37)
      })
    rain.visible = storm || w === '雨幕'
    if (rain.visible) {
      for (let j = 0; j < 600; j++) {
        const k = 6 * j,
          x = s.x + sin(j * 33.7) * 10,
          y0 = cam.position.y + 8 - ((t * 16 + j * 5.23) % 14),
          z = -s.d + cos(j * 13.72) * 10
        drops.set([x, y0, z, x + 0.075, y0 - 0.41, z], k)
      }
      rainG.attributes.position.needsUpdate = true
    }
    motes.forEach((o, i) => {
      const x = sin(i * 57.1) * 22 + sin(i + t),
        d = ((i * 16.3 + t * 0.48 - s.d + 1200) % 30) + s.d - 10
      point(o, c, x, d, 1.61 + 1.38 * sin(t * 0.62 + i * 235))
      o.material.opacity = 0.74 + 0.26 * sin(t * 2 + i)
    })
    flash.visible = burst > 0
    flash.position.copy(origin)
    flash.material.opacity = burst
    flash.material.color.set(s.weapon === 2 ? 0x8adfff : 0xffb539)
    if (s.weapon === 2 && atk > 0) {
      trail.material.color.set(0x80eaff)
      trail.rotation.x = 0
      trail.rotation.z = t * 13
    } else trail.material.color.set(0xffedb5)
    sparks.forEach((o, i) => {
      o.visible = burst > 0
      o.position.copy(origin)
      o.position.x += sin(i * 62) * (1 - burst) * 2.58
      o.position.z += cos(i * 83) * (1 - burst) * 1.51
      o.position.y += (1 - burst) * (sin(i * 51) * 1.94 + burst * 3 - 1)
      o.material.opacity = burst
    })
    bolts.forEach((o, i) => {
      o.visible = !!bolt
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
    renderer.render(scene, cam)
  }
  return { resize, stage, draw, trigger, canWalk: (x, d) => land.canWalk(x, d) }
}
