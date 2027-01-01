import { bodyRecoil } from './crash.js'
import { tyreTrail } from './tyreTrail.js'
import { attention, greeting } from './socialMotion.js'
import { nightShow, scatter } from './winterShow.js'
import { curbside } from './curbside.js'
import { groves } from './foliage.js'
import { conditions, solarPath } from './climate.js'
import { makeSky, rainField } from './atmosphere.js'
import { garmentWeather } from './humanFabric.js'
import { streetPerformance } from './speech.js'
import { portraitLens } from './portraitLens.js'
import { portraits } from './cast.js'
import { streetBudget } from './renderBudget.js'
import { chaseStage } from './crossfireStage.js'
import { fileStage } from './fieldStage.js'
import { stationScene } from './stationScene.js'
import { threadTarget } from './thread.js'
import { echoTarget } from './echo.js'
import { sampleBoarding, boardCamera, boardPerson } from './boarding.js'
import { seriesTarget } from './series.js'
import { cameraLimit, followRig, streetBoom, pedestrianLift, clearRoof } from './followCamera.js'
import { entrances } from './outskirts.js'
import { noirCar, noirTarget } from './noir.js'
import { buildBarriers } from './barrierArt.js'
import { industrial } from './industrial.js'
import { drawFire } from './standoffFx.js'
import { getMotion, pedestrianStride } from './motion.js'
import { season, festival } from './seasons.js'
import { riverBank, onRiver, skiff } from './waterfront.js'
import { cars } from './living.js'
import { lanterns } from './lanterns.js'
import { crimeScene } from './scene.js'
import { chasing, onSite } from './police.js'
import { buildings, pins } from './addresses.js'
import { business, daylight } from './clock.js'
import { effect, stopAt } from './radio.js'
import * as T from 'three'
import { batch, local, randomSequence } from './geometry.js'
import { surfaces, pavement } from './surfaces.js'
import { district } from './district.js'
import { person, statureOf, sedan, cruiser, chassis, roadCar } from './models.js'
import { interior } from './interior.js'

export function street(canvas) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(48, 1, 0.065, 145)
  const compact =
    Math.min(innerWidth, innerHeight) < 620 ||
    (matchMedia('(pointer:coarse)').matches && Math.min(innerWidth, innerHeight) <= 1024)
  const r = new T.WebGLRenderer({ canvas, antialias: !compact, preserveDrawingBuffer: !compact })
  let portraitQuality = false
  function pixelRatio() {
    if (!portraitQuality) return budget.ratio(innerWidth, innerHeight, devicePixelRatio)
    const limit = software ? 1050000 : compact ? 1450000 : 3100000
    return Math.min(Math.max(1.25, devicePixelRatio), 2, Math.sqrt(limit / (innerWidth * innerHeight)))
  }
  const gl = r.getContext(),
    debug = gl.getExtension('WEBGL_debug_renderer_info')
  const software = debug && /swiftshader|llvmpipe/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))

  const photograph = portraitLens(r, compact, software),
    notice = attention()
  const budget = streetBudget(compact, software)
  const lightMode = compact || software
  const clip = new T.Frustum(),
    clipMatrix = new T.Matrix4(),
    bounds = new T.Sphere()
  function visible(x, y, z, radius) {
    bounds.center.set(x, y, z)
    bounds.radius = radius
    return clip.intersectsSphere(bounds)
  }
  scene.fog = new T.FogExp2('#62779c', 0.021)
  const sun = new T.DirectionalLight('#ffd1a7', 2.09),
    rim = new T.DirectionalLight('#a7d9ff', 1.75)
  const solar = new T.Vector3()
  sun.position.set(-38, 39, 28)
  rim.position.set(39, 24, -38)
  scene.add(sun, rim, new T.HemisphereLight('#bfd3ef', '#867769', 1.16))
  // Keep the shadow volume around the current block. Software WebGL uses
  // the baked contact patches and the same moving practical lights.
  const beacon = new T.PointLight(0xff5732, 0, 13, 1.6)
  const shopLamp = new T.PointLight(0xff9f55, 0, 11, 1.65)
  scene.add(beacon, shopLamp, sun.target)
  if (!lightMode) {
    r.shadowMap.enabled = true
    r.shadowMap.type = T.PCFShadowMap
    sun.castShadow = true
    const size = innerWidth < 650 ? 512 : 1024
    sun.shadow.mapSize.set(size, size)
    Object.assign(sun.shadow.camera, {
      left: -25,
      right: 25,
      top: 25,
      bottom: -25,
      near: 1,
      far: 125,
    })
    sun.shadow.camera.updateProjectionMatrix()
    sun.shadow.normalBias = 0.038
    sun.shadow.bias = -0.0003
  }
  const curb = curbside(scene)
  const celebrate = nightShow(scene, lightMode)
  const rig = followRig()
  const clearTraffic = pedestrianLift()
  const headlight = new T.SpotLight(0xffe1ac, 0, 28, 0.49, 0.75, 1.4)
  const tailLight = new T.PointLight(0xff2414, 0, 4.8, 1.4)
  scene.add(headlight, headlight.target, tailLight)
  const art = surfaces()
  const sway = groves(art.materials),
    land = new T.MeshLambertMaterial(),
    frost = new T.MeshLambertMaterial()
  Object.assign(art.materials, {
    bankRock: ['rock', land],
    frost: ['rock', frost],
    icicle: ['tip', frost],
    snowCap: ['box', frost],
  })
  const drawRoom = interior(art, photograph)
  const road = pavement(scene)
  const trace = tyreTrail(scene, lightMode)
  const sky = makeSky(scene, road.bumpMap),
    shower = rainField(scene, lightMode)
  const showIndustrial = industrial(scene, art, road, lightMode || innerWidth < 760)
  const nightFog = new T.Color('#263e58'),
    dayFog = new T.Color('#c3cbd2'),
    orange = new T.Color('#eda07f')
  const nightSun = new T.Color('#ffd1a7'),
    daySun = new T.Color('#fff6e3')
  const bank = riverBank(scene, art)
  const { vents, blocks } = district(scene, art)
  buildBarriers(scene, art)
  const visit = fileStage(scene)
  const station = stationScene(scene)
  const { put, flush } = batch(scene, art.materials, true)
  const rand = randomSequence(955),
    flakes = new T.BufferGeometry(),
    coords = new Float32Array(lightMode ? 4914 : 8136)
  const seeds = coords.map(() => rand())
  flakes.setAttribute('position', new T.BufferAttribute(coords, 3))
  // One extra vertex stream on the existing flakes. Only nearby snow
  // should catch the warm beams or the red flash at the rear wheels.
  const flecks = new T.BufferAttribute(new Float32Array(coords.length), 3).setUsage(T.DynamicDrawUsage)
  flakes.setAttribute('color', flecks)
  const snow = new T.Points(
    flakes,
    new T.PointsMaterial({
      map: art.materials.halo[1].map,
      color: 0xf7fcff,
      vertexColors: true,
      size: 0.136,
      transparent: true,
      opacity: 0.74,
      depthWrite: false,
    }),
  )
  snow.frustumCulled = false
  scene.add(snow)
  let lastStep = 0,
    previous = 0,
    shoulder = 0,
    precision = 0,
    lastDraw = -1,
    flurry = 0,
    footprints = [],
    wheels = null,
    skid = []
  function draw(g, menu, t, yaw, high, zoom, preview, hood = false, showcase = null, investigation = null) {
    if (!menu && g.inside) {
      garmentWeather.set(0, 0)
      if (budget.frame(performance.now())) r.setPixelRatio(pixelRatio())
      return drawRoom(r, g, t === 0 ? 0 : g.inside.clock, budget.lowPower)
    }
    const x = menu ? 0 : g.x,
      z = menu ? 0 : g.z,
      portrait = camera.aspect < 0.86
    const month = menu ? 0 : season(g)
    const air = conditions(menu ? { minutes: 1230 } : g, t)
    const rain = air.wet > 0.25
    garmentWeather.set(air.wet, air.snow)
    const day = menu
        ? 0
        : daylight(g) * (1 - 0.29 * air.wet - 0.24 * air.storm - 0.26 * Math.max(0, air.cloud - 0.35)),
      twilight = menu ? 0 : 4 * daylight(g) * (1 - daylight(g)) * (1 - 0.96 * air.cloud)
    const event = menu ? '' : effect(g)
    art.daylight.value = day
    road.specular.setScalar(month === 0 ? 0.134 : 0.017 + 0.36 * air.water)
    road.userData.wet.value = air.water
    road.userData.rainPulse.value.set(t, air.wet)
    shower(t, air)
    scene.fog.color
      .copy(nightFog)
      .lerp(dayFog, day)
      .lerp(orange, twilight * 0.68)
    scene.fog.density =
      0.02 - 0.005 * day + 0.035 * air.fog + 0.01 * air.wet + 0.005 * air.snow + 0.006 * air.storm
    if (z > 120) scene.fog.density *= 0.63
    sun.target.position.set(Math.round(x), 0, Math.round(z))
    solar.fromArray(solarPath(g.minutes || 0, month))
    sun.position
      .set(-0.31, 0.254, -0.89)
      .normalize()
      .lerp(solar, menu ? 0 : Math.min(1, daylight(g) * 2))
      .normalize()
      .multiplyScalar(54)
      .add(sun.target.position)
    const front = buildings.reduce((a, b) =>
      Math.hypot(b.x - x, b.z - z) < Math.hypot(a.x - x, a.z - z) ? b : a,
    )
    shopLamp.position.set(front.x, 3.1, front.z + front.face * 1.86)
    shopLamp.intensity = (1 - day) * (business(g, front).open ? 12 : 1)
    sun.color
      .copy(nightSun)
      .lerp(daySun, day)
      .lerp(orange, twilight * 0.65)
    sun.intensity = 2.17 + day * 0.86 - 0.62 * air.storm + 1.57 * air.flash
    rim.position.set(39, 24, -38)
    rim.intensity = 2.19 - 0.38 * day + 2.1 * air.flash
    road.color
      .set([0xe2efff, 0xbca997, 0xaaa8a2, 0xc69b71][month])
      .multiplyScalar((0.48 + day * 0.34) * (1 - 0.33 * air.water))
    road.userData.frost.value = month === 0 ? (rain ? 0.24 : 1) : 0
    frost.visible = month === 0
    sway(t, air, month)
    land.color.set([0xffffff, 0x86b64c, 0x40813a, 0xda7534][month])
    snow.visible = air.snow > 0.002 || (air.wet < 0.68 && month % 2 === 1)
    snow.material.color.set([0xffffff, 0xffb1c4, 0xffffff, 0xffb246][month])
    art.materials.reflection[1].opacity = (month === 0 ? 0.49 : 0.112 + 0.71 * air.water) * (1 - day * 0.84)
    art.materials.pool[1].opacity = 0.85 - 0.79 * day
    art.materials.halo[1].opacity = 1 - 0.83 * day
    art.materials.warm[1].color.setScalar(event === 'dark' ? 0.13 : 1 - day * 0.45)
    snow.material.opacity = !month ? 0.94 * air.snow : 0.68 - air.wet
    snow.material.size = !month ? 0.115 : 0.18
    const moving = getMotion(g)
    const entry = !menu && t !== 0 && sampleBoarding(g)
    const suspension = entry
      ? { ...moving, occupied: false, door: entry.door }
      : !menu && g.drive
        ? { ...moving, occupied: true }
        : null
    const effects = t !== 0 && !menu && !high
    const aiming = !menu && !high && !g.drive && g.arms?.drawn && g.arms.free
    const delta = t - lastDraw
    lastDraw = t
    shoulder +=
      ((aiming ? 1 : 0) - shoulder) * (effects && delta > 0 && delta < 0.4 ? 1 - Math.exp(-14 * delta) : 1)
    precision +=
      ((aiming && moving.focus ? 1 : 0) - precision) *
      (effects && delta > 0 && delta < 0.4 ? 1 - Math.exp(-11 * delta) : 1)
    const stud = menu && showcase?.mode
    const casting = menu && !stud
    const narrow = camera.aspect <= 1
    if (casting) {
      const w = innerWidth,
        h = innerHeight
      camera.setViewOffset(w, h, narrow ? 0 : -w * 0.198, narrow ? h * 0.135 : 0, w, h)
    } else if (camera.view?.enabled) camera.clearViewOffset()
    const [variant, costume] = stud === 1 ? portraits[showcase.index] : [0, null]
    const car = menu ? { x: portrait ? 2.12 : 2.64, z: portrait ? -1.72 : -1.33, angle: -1.09 } : g.car
    const chase =
      !menu && !high && g.drive && !hood ? rig(g, t, yaw, moving, portrait, zoom, entrances) : null
    const fov = casting
      ? 32
      : investigation?.raid
        ? portrait
          ? 60
          : 48
        : investigation?.photo
          ? Math.min(48, (2 * Math.atan((portrait ? 1.63 : 1.22) / investigation.s.gap) * 180) / Math.PI)
          : stud
            ? stud === 1 && !showcase.full
              ? 23
              : 38
            : hood
              ? portrait
                ? 77
                : 69
              : chase && effects
                ? chase.fov
                : effects
                  ? 48 - 5 * shoulder - 10 * precision + 3 * moving.run
                  : 48
    if (Math.abs(fov - camera.fov) > 0.06) {
      camera.fov = fov
      camera.updateProjectionMatrix()
    }
    if (menu) {
      camera.up.set(0, 1, 0)
      const pan = 0.18 * Math.sin(t * 0.25)
      camera.position.set(-1.51 + pan, 1.28, portrait ? Math.max(6.75, 3.68 / camera.aspect) : 4.05)
      camera.lookAt(portrait ? 0.98 : 0.13, portrait ? -0.14 : 1.12, 0)
      if (casting) {
        const angle = 0.14 + 0.065 * Math.sin(t * 0.29)
        const d = narrow ? Math.max(1.82, 0.76 / camera.aspect) : 1.52
        camera.position.set(d * Math.sin(angle), 1.51, d * Math.cos(angle))
        camera.lookAt(0, narrow ? 1.432 : 1.382, 0)
      }
      if (stud) {
        const face = stud === 1
        const a = showcase.yaw + pan * 0.45
        const d =
          (face
            ? showcase.full
              ? Math.max(3.61, 1.35 / camera.aspect)
              : Math.max(1.41, 0.884 / camera.aspect)
            : Math.max(6.12, 8.15 / camera.aspect)) * showcase.zoom
        const u = face ? 0 : car.x,
          v = face ? 0 : car.z
        const y = face ? (showcase.full ? 0.86 : 1.557) * statureOf(variant) : 0.91
        camera.position.set(
          u + Math.sin(a) * d,
          y + d * (face ? (showcase.full ? 0.075 : 0.043) : 0.21),
          v + Math.cos(a) * d,
        )
        camera.lookAt(u, face ? y : portrait ? y - 0.085 : y, v)
      }
    } else if (hood) {
      const f = Math.sin(g.angle),
        r = Math.cos(g.angle)
      const van = g.car.style === 'van'
      const pickup = g.car.style === 'pickup'
      const h = van ? 1.84 : pickup ? 1.58 : 1.52
      const hoodOffset = van ? 2 : pickup ? 1.35 : 1.05
      camera.up.set(0, 1, 0)
      camera.position.set(x + f * hoodOffset, h, z + r * hoodOffset)
      camera.lookAt(x + f * 14, 0.15, z + r * 14)
      if (effects) camera.rotateX(moving.pitch * 0.38)
    } else if (chase) {
      const { distance, height, look, turn } = chase
      const heading = g.angle + turn
      camera.up.set(0, 1, 0)
      camera.position.set(x + Math.sin(yaw) * distance, height, z + Math.cos(yaw) * distance)
      camera.lookAt(x + Math.sin(heading) * look, 1.37 + chase.lean * 0.4, z + Math.cos(heading) * look)
      if (effects) camera.rotateZ(moving.roll * 0.14)
    } else {
      const sx = Math.sin(yaw),
        cz = Math.cos(yaw)
      let distance = (high ? 10 : g.drive ? (portrait ? 11.7 : 8.1) : portrait ? 5.01 : 3.58) * zoom
      let height = (high ? 21 : g.drive ? 3.344 : onSite(g) ? 5.76 : 2.055) * zoom
      const panorama = high || g.block.race ? 0 : T.MathUtils.smoothstep(z, 125, 132)
      if (panorama) {
        distance = T.MathUtils.lerp(distance, 10.2 * zoom, panorama)
        height = T.MathUtils.lerp(height, 2.55 * zoom, panorama)
      }
      const aimDistance = portrait ? 4.3 : 3.24
      // A fixed shoulder offset pushes the head underneath the minimap when
      // focusing on a narrow screen. Limit offset by the visible width.
      const halfWidth = aimDistance * Math.tan((fov * Math.PI) / 360) * camera.aspect
      const offset = T.MathUtils.clamp(0.46 * halfWidth, 0.36, portrait ? 0.46 : 0.88) * shoulder
      distance = T.MathUtils.lerp(distance, aimDistance, shoulder)
      height = T.MathUtils.lerp(height, 1.88, shoulder)
      const boom = !high && !g.drive && shoulder < 0.01 ? streetBoom(x, z, sx, cz, distance, entrances) : null
      if (boom) {
        height += boom.lift
        const rise = clearTraffic(g, t, boom.dx, boom.dz, height)
        height = clearRoof(boom, height, rise)
      } else {
        const limit = cameraLimit(x + offset * cz, z - offset * sx, sx, cz, distance, entrances)
        height += Math.sqrt(distance * distance - limit * limit)
        distance = limit
      }
      const bob = !g.drive && effects ? 0.47 * moving.height - 0.076 * moving.landing : 0
      camera.position.set(
        x + (boom?.dx ?? sx * distance) + offset * cz,
        height + bob,
        z + (boom?.dz ?? cz * distance) - offset * sx,
      )
      camera.up.set(0, 1, 0)
      camera.lookAt(
        x + offset * cz,
        high
          ? 0.3
          : T.MathUtils.lerp(
              T.MathUtils.lerp(
                Math.min(1.795, zoom * (g.drive ? 1.361 : 1.19)) * (portrait ? 0.937 : 1),
                1.6,
                shoulder,
              ),
              3.05 * zoom,
              panorama,
            ) + bob,
        z - offset * sx,
      )
      if (effects && aiming && g.arms.kick) camera.rotateX(g.arms.kick * (g.arms.long ? 0.029 : 0.012))
      if (effects && g.drive) {
        camera.rotateZ(moving.roll * 0.33)
        camera.rotateX(moving.pitch * 0.21 + moving.impact * 0.018 * Math.sin(15 * moving.impact))
      }
    }
    if (!menu && !high) boardCamera(camera, g, entry, portrait, entrances)
    if (g.spar && !menu && !high && !g.drive && !entry) {
      const u = (x + g.spar.x) * 0.5,
        v = (z + g.spar.z) * 0.5
      const boom = zoom * (portrait ? 6.1 : 3.63)
      const limit = cameraLimit(u, v, Math.sin(yaw), Math.cos(yaw), boom, entrances)
      camera.position.set(
        u + Math.sin(yaw) * limit,
        1.5 + (boom - limit) * 0.95 + 0.16 * zoom,
        v + Math.cos(yaw) * limit,
      )
      camera.lookAt(u, 1.03, v)
    }
    const stationPose = station(put, camera, g, investigation?.file ? null : investigation, t, yaw)
    const pose =
      visit(
        put,
        camera,
        g,
        investigation?.file ? investigation : stud === 1 ? { portrait: true } : null,
        t,
        art.sign,
      ) || stationPose
    if (investigation?.raid) chaseStage(put, camera, g, investigation.raid, t, effects, art.sign)
    camera.updateMatrixWorld()
    clip.setFromProjectionMatrix(
      clipMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    )
    const closeup = investigation?.reading && !investigation.raid
    const freight = curb(g, menu || !!closeup || !!investigation?.raid, yaw)
    celebrate(g, effects && !investigation, t, yaw, air)
    if (effects) {
      scatter(put, freight, t, air, yaw)
      if (!g.drive && (air.winter || air.water > 0.1))
        scatter(put, moving.footfall, g.time, air, yaw)
    }
    // Past the fog line only the industrial skyline remains visible.
    showIndustrial(put, x, z, t, yaw)
    const resetSight = menu || high || closeup || investigation?.raid
    for (const b of blocks) {
      b.block.clearSight(
        camera.position,
        resetSight ? camera.position.x : x,
        resetSight ? camera.position.z : z,
      )
      b.block.show(
        Math.hypot(x - b.x, z - b.z) < (lightMode ? (closeup ? 37 : software ? 56 : 72) : 93) &&
          (!lightMode || visible(b.x, 7, b.z, 33)),
      )
    }
    for (const v of vents)
      for (let i = 0; i < 9; i++) {
        const a = (t * 0.991 + i) % 9,
          size = 3 + a * 0.722
        put('mist', v.x + a * 0.763, v.h + a, v.z, size * 1.87, size, 1, 0xa194a7, menu ? -0.48 : yaw)
      }
    const subject = investigation?.raid?.car || (!menu && noirCar(g))
    const light = menu ? 0.8 : g.drive ? Math.max(1 - day, 0.37 * (air.fog + air.wet + air.snow)) : 0
    const fwdX = Math.sin(car.angle || 0),
      fwdZ = Math.cos(car.angle || 0)
    headlight.position.set(car.x + 2.28 * fwdX, 0.85, car.z + 2.28 * fwdZ)
    const dip = menu ? 0 : moving.pitch * 8.5
    headlight.target.position.set(car.x + 14 * fwdX, -0.15 - dip, car.z + 14 * fwdZ)
    headlight.intensity = light * 98
    tailLight.position.set(car.x - 2.47 * fwdX, 0.62, car.z - 2.47 * fwdZ)
    const reversing = g.drive && g.speed < -0.05
    tailLight.intensity = light * (moving.braking ? 5 : reversing ? 4 : 1.15)
    tailLight.color.setHex(reversing && !moving.braking ? 0xffead2 : 0xff2414)
    road.userData.lightStreet(car, menu ? 0 : light, moving.braking, reversing, g.condition, shopLamp)
    // While walking, let the nearest approaching headlights sweep the
    // pedestrian. Reuse the driving lights instead of adding a lamp per car.
    if (!g.drive && !menu && day < 1) {
      let best = 0
      for (const b of g.traffic) {
        const dx = x - b.x,
          dz = z - b.z,
          ax = Math.sin(b.angle),
          az = Math.cos(b.angle)
        const ahead = dx * ax + dz * az,
          lateral = Math.abs(dx * az - dz * ax)
        if (ahead < 1.8 || ahead > 13 || lateral > 5) continue
        const strength =
          T.MathUtils.smoothstep(ahead, 1.8, 4.9) *
          (1 - T.MathUtils.smoothstep(ahead, 5, 13)) *
          (1 - T.MathUtils.smoothstep(lateral, 1, 4.2))
        if (strength <= best) continue
        best = strength
        headlight.position.set(b.x + ax * 1.92, 0.71, b.z + az * 1.92)
        headlight.target.position.set(b.x + ax * 9, 0.67, b.z + az * 9)
      }
      headlight.intensity = best * 28 * (1 - day)
    }
    if (!menu && !g.heat && !investigation) {
      const mark = threadTarget(g) || echoTarget(g) || seriesTarget(g) || noirTarget(g)
      if (mark && !subject && Math.hypot(mark.x - x, mark.z - z) < 30) {
        const beat = 0.5 + 0.5 * Math.sin(t * 3)
        put('pool', mark.x, 0.05, mark.z, 3 + beat, 3 + beat, 1, 0xffb445, 0, 0, -Math.PI / 2)
        for (let i = 0; i < 12; i++) {
          const a = (Math.PI * i) / 6
          put(
            'box',
            mark.x + Math.sin(a) * 1.18,
            0.073,
            mark.z + Math.cos(a) * 1.18,
            0.38,
            0.02,
            0.05,
            0xffcc78,
            a,
          )
        }
      }
    }
    if (!menu) {
      for (const b of buildings) {
        if (b.outer || Math.hypot(x - b.x, z - b.z) > 32) continue
        // Runoff follows the striped canvas and the longer kiosk roofs.
        const cloth = [1, 2, 8].includes(b.id)
        if (rain && !budget.lowPower && (cloth || [9, 10, 12].includes(b.id))) {
          const lip = cloth ? 2.67 : 2.904
          for (let i = 0; i < 13; i++) {
            const age = (t * 1.51 + i * 0.617 + b.key * 0.43) % 1
            const u = b.x + 3.85 * Math.sin(i * 11.264 + b.key) + age * 0.14 * air.wind
            const v = b.z + b.face * (cloth ? 1.357 : 1.449)
            const y = lip * (1 - age * age)
            put('box', u, y, v, 0.014 * air.wet, 0.032 + age * 0.19, 0.014 * air.wet, 0x9eb6c2)
            if (age < 0.22) put('mist', u, 0.088, v, 0.21 + age, 0.128 * (1 - age), 1, 0xd1e1ed, yaw)
          }
        }
        if (business(g, b).open) {
          if (b.kind === '饭馆' && !air.summer) {
            for (let i = 0; i < 4; i++) {
              const age = (t * 0.47 + i * 0.25) % 1
              put(
                'mist',
                b.x + 0.58 + age * air.wind,
                1.68 + age * 1.13,
                b.z + b.face * (0.37 + age * 0.76),
                0.36 + age * 0.82,
                0.28 + age * 0.52,
                1,
                0xffebc7,
                yaw,
              )
            }
          }
          continue
        }
        const angle = b.face > 0 ? 0 : Math.PI
        const front = b.z + b.face * 0.51
        put('box', b.x, 1.36, front, 1.96, 2.73, 0.09, 0x485462)
        for (let j = 0; j < 12; j++) put('box', b.x, 0.15 + j * 0.218, front, 1.97, 0.023, 0.115, 0x1e2434)
        art.sign(put, '休 息', b.x, 1.58, front + b.face * 0.075, 1.27, 0.57, '#793426', '#fff3c4', angle)
      }
      const site = pins[stopAt(g)[0]]
      const pulse = 0.5 + 0.5 * Math.sin(t * 3)
      put('pool', site.x, 0.045, site.z, 4 + pulse, 4 + pulse, 1, 0x35f9cf, 0, 0, -Math.PI / 2)
      if (event === 'steam') {
        for (let i = 0; i < 10; i++) {
          const a = (t * 0.7 + i * 0.1) % 1
          put('mist', pins[13].x + a, 0.25 + a * 3, pins[13].z, 0.6 + 2 * a, 0.6 + 2 * a, 1, 0xfcfcff, yaw)
        }
      }
    }
    for (const n of g.people) {
      if (investigation?.raid && Math.abs(n.z + 40) < 7 && n.x > 17 && n.x < 41) continue
      if (
        n.hidden ||
        (investigation?.reading && Math.hypot(n.x - camera.position.x, n.z - camera.position.z) < 3.4)
      )
        continue
      // Hide a bystander only if their body occludes the cinematic action.
      if (entry || (!menu && (g.spar || (!g.drive && !high && !investigation)))) {
        const target = entry || g
        const ax = target.x - camera.position.x,
          az = target.z - camera.position.z
        const bx = n.x - camera.position.x,
          bz = n.z - camera.position.z
        const t = (ax * bx + az * bz) / Math.max(0.001, ax * ax + az * az)
        if (
          t >= 0 &&
          t < 1 &&
          Math.hypot(bx - t * ax, bz - t * az) < (entry || g.spar ? 0.54 + 0.33 * t : 0.28 + 0.11 * t)
        )
          continue
      }
      const d = Math.hypot(n.x - x, n.z - z)
      if (d > 33 || (menu && d < 6) || (lightMode && !visible(n.x, 1, n.z, 1.64))) continue
      // Pedestrians close to the player should never obscure the portrait or the car in the showroom.
      if ((casting || stud) && Math.hypot(camera.position.x - n.x, camera.position.z - n.z) < 6) continue
      const gait = pedestrianStride(n, g.time, statureOf(n.id + 1))
      let pose = n.pose || (n.moving ? 1 : 0)
      if (
        !menu &&
        !g.drive &&
        d < 5 &&
        !n.running &&
        n.pose &&
        !['fear', 'read', 'call'].includes(n.pose.gesture)
      ) {
        const delta = Math.atan2(g.x - n.x, g.z - n.z) - n.angle
        const gap = Math.atan2(Math.sin(delta), Math.cos(delta))
        // Fade near the edge of peripheral vision. Feet keep their own heading.
        const weight = Math.min(1, (5 - d) * 0.5) * Math.min(1, Math.max(0, (2.12 - Math.abs(gap)) * 1.73))
        const turn = Math.max(-0.53, Math.min(0.53, gap * 0.6)) * weight
        pose = {
          ...n.pose,
          acting: { turn, look: Math.round(turn * 5), mood: n.pose.gesture === 'wave' ? 6 : 0 },
        }
      }
      if (pose.gesture === 'wave' || pose.gesture === 'talk') {
        const age = n.emote?.until > g.time ? g.time - (n.emote.start ?? n.emote.until - 2.25) : g.time % 3
        pose = { ...pose, acting: { ...pose.acting, beat: age, wave: greeting(age) } }
      }
      if(effects && freight && t>=freight.time && t-freight.time<2 && !n.running && !n.hurtUntil){
        const dx=freight.x-n.x, dz=freight.z-n.z
        const dist=Math.hypot(dx,dz)
        const age=t-freight.time-.06-dist*.027
        if(dist<8 && age>0 && age<1.6){
          const a=Math.atan2(dx,dz)-n.angle
          const turn=T.MathUtils.clamp(Math.atan2(Math.sin(a),Math.cos(a)),-.82,.82)
          const weight=T.MathUtils.smoothstep(age,0,.17)*(1-T.MathUtils.smoothstep(age,.8,1.6))
          pose={...pose,acting:{turn:turn*weight,look:Math.round(turn*weight*5),mood:3}}
        }
      }
      const voice = streetPerformance(n)
      if (voice)
        pose = { ...(typeof pose === 'number' ? { run: pose } : pose), acting: { ...pose.acting, ...voice } }
      person(
        put,
        n.x,
        n.z,
        n.angle,
        3 + (n.id % 3),
        gait.phase,
        t,
        d < (lightMode ? 11.7 : 17.5),
        {
          ...pose,
          run: gait.pace,
          stride: gait.pace,
          strideScale: statureOf(n.id + 1),
          sprint: gait.run,
          air,
          umbrella:
            rain &&
            d < 19 &&
            !n.running &&
            !(n.hurtUntil > g.minutes) &&
            [undefined, '', 'wave', 'talk', 'shiver'].includes(pose.gesture),
        },
        n.hurtUntil > g.minutes,
        n.id + 1,
      )
      if (n.hurtUntil > g.minutes) {
        for (const s of [0, 1])
          put(
            'glow',
            n.x,
            2.35 + 0.07 * Math.sin(t * 3),
            n.z,
            0.13 + 0.35 * s,
            0.48 - 0.35 * s,
            0.07,
            0xff6646,
            yaw,
          )
      }
    }
    for (const b of [...g.traffic, ...(g.parked || []), ...(subject ? [subject] : [])]) {
      if (investigation?.raid && b !== subject && Math.abs(b.z + 40) < 7 && b.x > 17 && b.x < 41) continue
      const d = Math.hypot(b.x - x, b.z - z)
      if (d > 43 || (menu && d < 10) || (lightMode && !visible(b.x, 1, b.z, 3.6))) continue
      const spin = (b.x * Math.sin(b.angle) + b.z * Math.cos(b.angle)) / 0.332
      roadCar(
        put,
        art.sign,
        b,
        b.braking,
        b.crashed > g.time ? 45 : (b.condition ?? 100),
        spin,
        false,
        false,
        effects ? bodyRecoil(b, g.time) : null,
        t,
        d * (lightMode ? 1 : 0.77),
      )
    }
    if (!menu && g.patrol)
      for (const p of [g.patrol, ...(g.patrol.backup || [])]) {
        if (p.arrival > g.time) continue
        if (p.parked) cruiser(put, art.sign, p.parked, t, false)
        const next = p.path[0] || g,
          heading = Math.atan2(next.x - p.x, next.z - p.z)
        const light = Math.sin(9 * t) > 0 ? 0x3989ff : 0xfe2719
        if (p.cruiser) cruiser(put, art.sign, p, t)
        else
          person(
            put,
            p.x,
            p.z,
            p.arms?.drawn ? (p.arms.angle ?? heading) : heading,
            0,
            t * 9,
            t,
            true,
            p.path.length ? 1 : 0,
            false,
            0,
            null,
            false,
            p,
          )
        put('pool', p.x, 0.04, p.z, 5.4, 5.4, 1, light, 0, 0, -Math.PI / 2)
        put('halo', p.x, 1.57, p.z, 2, 2, 1, light, yaw)
      }
    if (!menu && g.spar) {
      const n = g.spar
      person(put, n.x, n.z, n.angle, 3, n.step || 0, t, true, n.pace || 0, false, 7, null, false, n)
    }
    const actor = menu ? (costume ?? (preview === 3 ? 1 : preview)) : g.role,
      heading = menu ? -0.388 : g.arms?.drawn ? (g.arms.angle ?? g.angle) : (moving.heading ?? g.angle)
    if (menu || g.drive || Math.abs(g.walk - previous) > 2.03) {
      footprints = []
    } else if (previous !== g.walk) {
      if (!moving.height && moving.footsteps !== lastStep) {
        const side = moving.footsteps % 2 ? 0.131 : -0.131
        footprints.push({
          x: moving.sole?.x ?? x + side * Math.cos(heading),
          z: moving.sole?.z ?? z - side * Math.sin(heading),
          heading: moving.sole?.heading ?? heading,
          time: t,
        })
      }
    }
    const exercise = stud === 1 && showcase.full ? showcase.stride : 0
    const phase = menu ? (exercise ? t * (exercise === 1 ? 6.61 : 8.44) : 0) : moving.phase
    if (!menu && g.block.boat) skiff(put, g, t)
    else if (entry) boardPerson(put, g, entry, t, person)
    else if ((!g.drive || menu) && stud !== 2) {
      footprints = footprints.filter((f) => t - f.time < 5).slice(-15)
      if (!month || air.water > 0.16)
        for (const f of footprints) {
          const fade = (1 - (t - f.time) / 5) * (month ? air.water * 0.77 : 1)
          put(
            'shade',
            f.x,
            0.019,
            f.z,
            (f.z >= 128 ? 0.067 : 0.307) * fade,
            (f.z >= 128 ? 1.4 : 0.53) * fade,
            1,
            0x303544,
            f.heading,
            0,
            -Math.PI / 2,
          )
        }
      // Project away from the key light in world space, even when the
      // walker turns in place. On GPU the sun already casts a full shadow.
      if (!pose?.hide && !menu && !stud && (lightMode || headlight.intensity > 1)) {
        const sx = sun.target.position.x - sun.position.x,
          sz = sun.target.position.z - sun.position.z
        const k = 1 / Math.hypot(sx, sz)
        const hx = x - headlight.position.x,
          hz = z - headlight.position.z
        const taper = T.MathUtils.smoothstep(headlight.intensity, 0, 26)
        const m = taper / Math.max(1, Math.hypot(hx, hz))
        const dx = sx * k * (1 - taper) + hx * m,
          dz = sz * k * (1 - taper) + hz * m
        const a = Math.atan2(dx, dz)
        put('shade', x + 0.32 * dx, 0.029, z + 0.32 * dz, 0.74, 1.34, 1, 0x101723, a, 0, -Math.PI / 2)
        put('shade', x + 0.82 * dx, 0.027, z + 0.82 * dz, 0.67, 1.23, 1, 0x151e2c, a, 0, -Math.PI / 2)
      }
      if (!pose?.hide)
        person(
          put,
          x,
          z,
          pose?.heading ?? heading,
          actor,
          phase,
          t,
          true,
          stud === 1
            ? {
                run: exercise ? 1 : 0,
                sprint: exercise === 2 ? 1 : 0,
                acting: {
                  look: Math.round(2 * Math.sin(showcase.yaw + 0.39)),
                  turn: 0.09 * Math.sin(showcase.yaw + 0.39),
                  mood: 0,
                  still: (software || t === 0) && !exercise && !showcase.expression,
                  ...showcase.expression,
                },
              }
            : menu
              ? { run: 0, acting: { still: software || t === 0, look: 1 } }
              : pose
                ? { run: moving.pace, gesture: pose.gesture, air }
                : {
                    run: moving.pace,
                    air,
                    acting: notice(
                      t,
                      x,
                      z,
                      heading,
                      moving.pace,
                      g.people,
                      !g.arms?.drawn &&
                        !g.brawl &&
                        !moving.vault &&
                        !moving.height &&
                        !moving.crouch &&
                        !g.spar,
                    ),
                  },
          !menu && g.hp < 70,
          variant,
          !menu && g.gear?.wear?.coat,
          !menu && g.patrol?.loot > 0,
          menu ? null : g,
        )
      if (!month && t > 0 && !stud)
        for (let j = 0; j < 3; j++) {
          const a = (t * 0.61 - j * 0.068 + 1) % 1
          if (a > 0.69) continue
          const size = Math.sin(a * 4.54) * 0.373
          put(
            'mist',
            x + Math.sin(heading) * (0.27 + a * 0.67) + a * air.wind,
            1.54 + a * 0.41,
            z + Math.cos(heading) * (0.348 + a),
            size * 1.32,
            size,
            1,
            0xffffff,
            menu ? -0.284 : yaw,
          )
        }
    }
    lastStep = moving.footsteps
    previous = g.walk

    const police = (menu ? preview : g.role) === 0
    const flash = !menu && police && (chasing(g) ? g.duty.signal : g.duty?.phase === 'act')
    if (!menu && festival(g)) {
      for (const b of buildings) {
        if (b.id < 0 || Math.hypot(b.x - x, b.z - z) > 28) continue
        for (const dx of [-3, -2, 2, 3]) {
          const u = b.x + dx,
            v = b.z + b.face * 1.54,
            y = 2.86 + Math.abs(dx) * 0.09
          put('pole', u, y, v, 0.28, 1.08, 0.28, 0xffae34)
          put('ball', u, y, v, 0.76, 0.84, 0.76, 0xe8270e)
          put('halo', u, y, v + b.face * 0.42, 2.35, 2.35, 1, 0xff4600, b.face < 0 ? Math.PI : 0)
        }
      }
    }
    bank(!menu && z > 48, g, t)
    if (!menu && z > 48) onRiver(g, put, art.sign, t)
    lanterns(g, put, art.sign, t, menu, day)
    if (!menu) {
      crimeScene(g, put, art.sign, t, investigation)
      drawFire(g, put, art.sign, t)
    }
    const lamp = flash ? car : !menu && g.patrol?.cruiser ? g.patrol : null
    beacon.intensity = lamp ? 24 : 0
    if (lamp) {
      beacon.position.set(lamp.x, 2.06, lamp.z)
      beacon.color.setHex(Math.sin(7 * t) > 0 ? 0xff2919 : 0x226cff)
    }
    const ownCar = menu ? (preview === 3 ? cars[1].color : 0) : cars[g.block.car].color
    const v = !menu && g.drive ? g.speed || 0 : 0
    if (!wheels || menu || !g.drive || Math.hypot(wheels.x - car.x, wheels.z - car.z) > 4 || t < wheels.t) {
      wheels = { x: car.x, z: car.z, t, v, spin: 0, angle: car.angle }
      skid = []
    }
    // A pair of short fans behind the driven wheels, reversed when backing up.
    const powder = !month ? 0.23 + air.snow * 0.43 + (moving.grit || 0) * 0.48 : 0
    const spray = Math.min(1, Math.max(air.water, powder)) * T.MathUtils.smoothstep(Math.abs(v), 2, 13)
    if (t > 0 && spray > 0.05) {
      const sa = Math.sin(car.angle),
        ca = Math.cos(car.angle)
      for (const side of [-1, 1])
        for (let j = 0; j < (lightMode ? 11 : 23); j++) {
          const age = (t * 2.83 + j * 0.618) % 1
          const out = side * (0.824 + age * (0.74 + 0.16 * Math.cos(j)) * spray)
          const back = -Math.sign(v) * (1.35 + age * Math.abs(v) * 0.26)
          const drift = age * (0.31 * (moving.slip || 0) - air.wind * 0.57)
          const px = car.x + ca * (out - drift) + sa * back,
            pz = car.z - sa * (out - drift) + ca * back
          const h = age * (1 - age) * spray
          if (j % 3 === 0)
            put('mist', px, 0.092 + h * 0.65, pz, 0.48 + 1.94 * h, 0.27 + 2 * h, 1, 0xd7dfec, yaw)
          else
            put(
              'ball',
              px,
              0.048 + h * (1.16 + 0.63 * Math.sin(j)),
              pz,
              0.025 * spray,
              0.028 * spray,
              0.026 * spray,
              powder > air.water ? 0xe7f2ff : 0x9db6c1,
            )
        }
    }
    const dx = car.x - wheels.x,
      dz = car.z - wheels.z,
      dist = Math.hypot(dx, dz)
    const braking = !menu && g.drive && (!!g.contact || moving.braking)
    const turn = Math.abs(Math.sin(car.angle - wheels.angle))
    const scrub = Math.max(braking ? 0.89 : 0, Math.min(1, Math.abs(moving.slip) * 0.34))
    const track = Math.max(powder ? 0.41 + powder * .23 : air.water * .27, scrub * .82)
    trace(!menu && g.drive ? car : null, t, track)
    const spin = wheels.spin + (dx * Math.sin(car.angle) + dz * Math.cos(car.angle)) / 0.332
    if (
      dist > 0.025 &&
      Math.abs(wheels.v) > 6 &&
      (braking || Math.abs(moving.slip) > 1.4 || turn > 0.9 * (t - wheels.t))
    ) {
      for (const s of [-1, 1]) {
        const point = (p) => [
          p.x - Math.sin(p.angle) * 1.401 + s * Math.cos(p.angle) * 0.835,
          p.z - Math.cos(p.angle) * 1.401 - s * Math.sin(p.angle) * 0.835,
        ]
        const [a, b] = point(car),
          [lastX, lastZ] = point(wheels)
        skid.push({
          x: (a + lastX) * 0.5,
          z: (b + lastZ) * 0.5,
          t,
        })
      }
    }
    wheels = { x: car.x, z: car.z, t, v, spin, angle: car.angle }
    skid = skid.filter((m) => t - m.t < 0.41).slice(-40)
    for (const m of skid) {
      const age = t - m.t
      const tint = powder ? 0xe1eaff : rain ? 0x90a5ad : 0xbfbcb5
      put('mist', m.x, 0.14 + age, m.z, 0.57 + age, age + 0.38, 1, tint, yaw)
    }
    const alloy = !menu && g.gear?.wear?.tires === 'slick'
    if (!menu && g.gear?.wear?.motor === 'guard') {
      const p = chassis(put, car.x, car.z, car.angle, suspension)
      for (const s of [-1, 1]) {
        p('box', s * 0.526, 0.552, 2.34, 0.082, 0.36, 0.089, 0x24262b)
        p('box', 0, 0.533 + s * 0.128, 2.388, 1.624, 0.047, 0.066, 0x888e92)
      }
    }
    if (stud === 1 || casting) {
      sun.color.setHex(0xffead8)
      sun.position.set(-42, 24, 38).add(sun.target.position)
      sun.intensity = 1.92
      rim.position.set(31, 19, -35)
      rim.intensity = 2.45
      // Leave the turntable clear on both sides of the actor.
      headlight.intensity = tailLight.intensity = 0
    } else if (stud === 2 && showcase.index > 0) {
      const [style, color] = [
        ['coupe', 0x75322c],
        ['pickup', 0x27585a],
        ['van', 0xd8a349],
        ['sedan', 0x26344c],
      ][showcase.index - 1]
      roadCar(
        put,
        art.sign,
        { ...car, style, color, plate: '松 A·1996' },
        false,
        100,
        0,
        false,
        false,
        null,
        t,
      )
    } else if (!menu && car.style)
      roadCar(put, art.sign, car, braking, g.condition, spin, alloy, v < 0, suspension, t)
    else if (police && !ownCar)
      cruiser(put, art.sign, car, t, flash, menu ? 100 : g.condition, braking, spin, alloy, v < 0, suspension)
    else
      sedan(
        put,
        art.sign,
        car.x,
        car.z,
        car.angle ?? 0,
        ownCar || 0xffb619,
        !ownCar,
        braking,
        menu ? 100 : g.condition,
        spin,
        alloy,
        v < 0,
        suspension,
      )
    if (!menu && g.drive && month === 0) {
      const p = chassis(put, car.x, car.z, car.angle, suspension)
      for (let i = 0; i < 6; i++) {
        const a = (t * 0.965 + i / 6) % 1
        p(
          'mist',
          0.507 + 0.203 * a,
          0.279 + a * 0.518,
          -2.349 - a * (1.54 + Math.max(0, v) * 0.28),
          0.34 + 1.13 * a,
          0.101 + 0.767 * a,
          1,
          0xcad3d9,
          yaw - car.angle,
        )
      }
    }
    if (!menu && g.condition < 70) {
      for (let i = 0; i < 8; i++) {
        const a = (t * 0.72 + i * 0.125) % 1
        const size = 0.3 + a * 1.6
        put(
          'mist',
          car.x + Math.sin(car.angle) * 1.69 + a * 0.86,
          1 + a * 2,
          car.z + Math.cos(car.angle) * 1.69,
          size,
          size,
          1,
          g.condition < 40 ? 0x312e36 : 0xabafb2,
          yaw,
        )
      }
    }
    // Each spark starts at the contact patch, including side swipes and rear impacts.
    const hit = moving.crash
    if (effects && hit && g.drive && t >= hit.time && t - hit.time < 0.65) {
      const age = t - hit.time,
        energy = hit.force
      const a = Math.atan2(hit.nx, hit.nz)
      const stone = hit.material === 'stone'
      for (let i = 0; i < 4 + energy * 21; i++) {
        const heading = a + (i % 2 ? 1 : -1) * (0.39 + ((i * 1.7) % 1) * 1.05)
        const speed = (0.4 + (i % 5)) * (0.54 + energy)
        const y = 0.48 + age * ((i % 6) * 0.86 - 1) - age * age * 7.2
        if (y < 0.02) continue
        put(
          stone ? 'rock' : 'glow',
          hit.x + Math.sin(heading) * age * speed,
          y,
          hit.z + Math.cos(heading) * age * speed,
          0.019,
          0.035 + energy * (stone ? 0.025 : 0.091),
          0.019,
          stone ? 0xbca896 : i % 2 ? 0xffd888 : 0xff7126,
          heading,
          i + age * 12,
          -age * 6,
        )
      }
      if (stone || energy > 0.32)
        for (let i = 0; i < 4; i++) {
          const span = (age + 0.06) * (1 + energy)
          put(
            'mist',
            hit.x + 0.21 * Math.sin(i * 2.1),
            0.29 + age * (0.4 + 0.18 * i),
            hit.z + 0.25 * Math.cos(i * 2.1),
            span,
            span,
            1,
            0xb7afa1,
            yaw,
          )
        }
    }
    flush(camera)
    if (snow.visible) {
      // Integrate gusts instead of scaling elapsed time: a weather change
      // should accelerate snow smoothly, even late in a long session.
      const gust = air.wind * (1.38 + 0.73 * Math.sin(t * 1.36) + 0.39 * Math.sin(t * 3.5))
      flurry = (flurry + Math.min(0.15, Math.max(0, delta)) * gust) % 32
      const wrap = (v) => v - 32 * Math.floor((v + 16) / 32)
      const ambient = month ? 1 : .38 + .62 * day
      for (let i = 0; i < coords.length; i += 3) {
        const drift = flurry + t * (0.15 + seeds[i + 1] * 0.36) + 0.29 * Math.sin(t * 0.71)
        const fall = (seeds[i + 1] * 13 + t * (0.81 + seeds[i] * 1.18)) % 13
        coords[i] = x + wrap(seeds[i] * 32 + drift + 0.29 * Math.sin(t * 1.1 + i) - x)
        const eddy = Math.max(0, fall - 11) * 0.5
        coords[i + 1] = 13 - fall + eddy * (13 - fall) * gust * Math.sin(t * 4.31 + i) * 0.53
        coords[i + 2] = z + wrap(seeds[i + 2] * 32 + (0.37 + eddy * 0.24) * Math.sin(t * 0.6 + i) - z)
        if ((coords[i] - camera.position.x) ** 2 + (coords[i + 2] - camera.position.z) ** 2 < 0.82)
          coords[i + 1] = -3
        let glow = 0, ruby = 0
        if (!month && light && coords[i + 1] < 3.4) {
          const u = coords[i] - car.x, w = coords[i + 2] - car.z
          const front = u * fwdX + w * fwdZ
          const side = Math.abs(u * fwdZ - w * fwdX)
          const up = coords[i + 1] - .73
          if (front > 2.25) {
            const radius = .44 + .22 * (front - 2.25)
            glow = light * Math.max(0, 1 - ((side - .6) ** 2 + up * up * 2.6) / (radius * radius)) *
              Math.max(0, 2.45 - .126 * front)
          } else if (front < -2.25 && front > -5.5) {
            const k = Math.max(0, 1 - ((side - .61) ** 2 + up * up + (front + 2.25) ** 2 * .26) * .63)
            if (reversing) glow = k * light
            ruby = k * light * (braking ? 1.75 : .65)
          }
        }
        flecks.setXYZ(i / 3, ambient + glow + ruby, ambient + .74 * glow, ambient + .41 * glow)
      }
      flecks.needsUpdate = flakes.attributes.position.needsUpdate = true
    }
    sky(camera, solar, t, air, day, twilight)
    if (portraitQuality !== (casting || stud === 1) || (!menu && budget.frame(performance.now()))) {
      portraitQuality = casting || stud === 1
      const scale = pixelRatio()
      if (scale !== r.getPixelRatio()) r.setPixelRatio(scale)
    }
    const focus =
      casting || stud === 1
        ? Math.hypot(camera.position.x, camera.position.z)
        : closeup && investigation.file && !investigation.mode && investigation.place
          ? portrait
            ? 1.34
            : 1.17
          : 0
    photograph(scene, camera, focus, false, budget.lowPower, air, t, menu ? null : headlight)
  }
  function project(p, h = 1.7) {
    const v = new T.Vector3(p.x, h, p.z).project(camera)
    return [((v.x + 1) * innerWidth) / 2, ((1 - v.y) * innerHeight) / 2, v.z]
  }
  return {
    draw,
    project,
    roomPick: drawRoom.pick,
    roomMarks: drawRoom.marks,
    ray(x, y) {
      const direction = new T.Vector3((2 * x) / innerWidth - 1, 1 - (2 * y) / innerHeight, 0.5)
        .unproject(camera)
        .sub(camera.position)
        .normalize()
      return { origin: camera.position, direction }
    },
    software,
    resize() {
      camera.aspect = innerWidth / innerHeight
      camera.updateProjectionMatrix()
      // Bound software raster work independently of CSS-sized HUD and hit targets.
      const ratio = pixelRatio()
      if (r.getPixelRatio() !== ratio) r.setPixelRatio(ratio)
      r.setSize(innerWidth, innerHeight)
    },
  }
}
