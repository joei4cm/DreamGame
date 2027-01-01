import { strideLayer, shotLayer, rigs } from './performance.js'
import { costume } from './fitting.js'
import { posture } from './facePerformance.js'
import { doorTrim } from './boardingHinge.js'
import { auto, axle } from './carTrim.js'
import { sampleGait, sampleRecoil } from './gait.js'
import {
  frame,
  link,
  armPose,
  footPose,
  joint,
  gestureProps,
  boxingPose,
  ease,
  aimWeight,
} from './humanPose.js'
import { holds, heldProp, presentEvidence } from './handRig.js'
import { directedGait, shoulderKick } from './stance.js'
import { glove, portrait, winterCoat } from './humanDetails.js'
const women = new Set([2, 5, 6, 9, 10, 14, 17, 18, 20, 22, 26, 29, 30, 34])
import { support } from './sole.js'
import { getMotion } from './motion.js'
import { local } from './geometry.js'
const black = 0x18191d,
  rubber = 0x131318,
  leather = 0x412e28,
  gold = 0xd8ae5c,
  chrome = 0xb1b6b7
// Variant and coat used by both the room host and the interview camera.
export const operators = { 9: [9, 5], 1: [8, 4] }
export function proprietor(b) {
  if (!b.outer && operators[b.id]) return operators[b.id]
  const variant = /姐|姨|婶|奶奶|护士|大娘|小乔|顾老师/.test(b.host)
    ? /奶奶|婶|大娘|姨/.test(b.host)
      ? 18
      : [6, 9, 14, 17][b.key % 4]
    : /老|叔|爷/.test(b.host)
      ? 11
      : [3, 7, 8, 12][b.key % 4]
  return [variant, b.id === 4 ? 0 : 3 + (b.key % 3)]
}
const uniforms = [
  [0x455a4a, 0x303f43, 0x2e3935, 0x6e2c29],
  [0x61331f, 0x334554, 0x463529, 0x912723],
  [0x3a536c, 0x333541, 0x30384b, 0xab5b2a],
  [0x943c31, 0x372d37, 0x774b3d, 0xcf9c4d],
  [0x2a5858, 0x292633, 0x473425, 0xab6845],
  [0x5e4250, 0x282132, 0x764534, 0xdbad72],
  [0x343642, 0x26212b, 0x221d2d, 0x792c29],
]
export function statureOf(variant) {
  return variant ? (women.has(variant) ? 0.916 : 0.964) + (variant % 6) * 0.013 : 1
}
export function person(
  put,
  x,
  z,
  yaw,
  role,
  step,
  time,
  detail = true,
  motion = 1,
  hurt = false,
  variant = 0,
  outfit,
  bag = false,
  actor = null,
) {
  const { sin, cos, abs, max, min, PI } = Math
  const female = women.has(variant)
  const hero = variant === 0 && role < 3
  const stature = statureOf(variant)
  const girth = variant
    ? (female ? 0.82 : 0.924) + (variant % 5) * 0.023
    : role === 1
      ? 1.036
      : role === 2
        ? 0.962
        : 1
  const arms = actor?.arms,
    down = !!arms?.down
  const player = actor?.block ? getMotion(actor) : null
  const lift = player?.height || 0
  const vault = player?.vault ? { ...player.vault, lift } : null
  const roll = vault ? Math.max(0, sin(PI * vault.phase)) : 0
  const dining = actor?.dining != null
  const ride = actor?.ride
  const brawl = !down && !vault && !ride && actor?.brawl
  const box = boxingPose(brawl)
  const aiming = !!arms?.drawn && !down && !vault && !ride && !box
  const ready = aimWeight(actor, time, aiming)
  const kick = aiming && arms.kick ? sampleRecoil(1 - arms.kick) : 0
  const recoil = aiming ? shoulderKick(arms.kick) : 0
  const crouch = down || ride || vault ? 0 : min(1, max(0, motion?.crouch ?? arms?.duck ?? 0))
  const reloadTime = aiming ? arms.reload || 0 : 0
  const reload = sin(PI * reloadTime)
  const gesture = aiming || box || down ? '' : (motion?.gesture ?? (player && actor.z >= 128 ? 'skate' : ''))
  const skate = gesture === 'skate'
  const speed = typeof motion === 'number' ? motion : motion?.run || 0
  const walk = down ? 0 : min(1, max(0, speed))
  // Street walkers supply a gait intensity, not a stride multiplier. They
  // travel a full step even when their arms swing just a little.
  const legs = down ? 0 : (motion?.stride ?? (!actor && variant && walk && motion?.run ? 1 : walk))
  const run =
    down || aiming || box || ride || vault
      ? 0
      : (player?.run ?? motion?.sprint ?? (actor?.arms || role === 6 ? walk : 0))
  const slide = player && (aiming || box) && walk ? player.strafe : 0
  const tuck = min(1, lift * 1.29) * (vault ? 0.65 : 1)
  // Compression peaks after contact, never in the first airborne frame.
  const land = sin(PI * (player?.landing || 0)) * (0.42 + 0.58 * (player?.strike ?? 1))
  const pattern = costume(variant, role)
  const binding = pattern?.id ?? (variant || role) % rigs.length
  const poses = walk
    ? [-1, 1].map((s) =>
        directedGait(
          strideLayer(sampleGait(step, run, s), step, run, s, binding),
          step,
          run,
          s,
          slide,
          gesture === 'carry',
        ),
      )
    : null
  const gait = poses?.[1]
  const draw = local(put, x, z, yaw)
  const p = (type, u, y, v, w, h, d, ...args) =>
    draw(
      detail ? (pattern?.[type] ?? type) : type,
      u * girth,
      y * stature + (type === 'shade' ? 0 : lift),
      v * girth,
      w * girth,
      h * stature,
      d * girth,
      ...args,
    )
  const [base, pants, cap, wool] = uniforms[role] || uniforms[3]
  // Witnesses keep their colours in the street and in close-ups.
  const hat = variant === 11 ? 0x353f48 : variant === 2 ? 0x97322e : cap
  const scarf = variant === 5 ? 0xa42e2d : variant === 7 ? 0x376065 : variant === 11 ? 0x857162 : wool
  const air = motion?.air
  const summer = air?.summer
  const umbrella = motion?.umbrella && !down && !aiming && !brawl && !ride && !vault
  // Keep both hands on the weapon, vehicle or prop during contact.
  const free =
    player && !arms?.drawn && !down && !vault && !ride && !brawl && !gesture && !umbrella && !dining
  const impulse = free && !tuck ? min(1, max(0, player.brace || 0)) * (1 - crouch) : 0
  // The collision solver reports peak force on the very first frame. Take
  // a few frames to catch ourselves instead of teleporting palms to the wall.
  const age = impulse && player.bracedAt != null ? actor.time - player.bracedAt : 1
  const catchUp = Number.isFinite(age) ? min(1, max(0, age / 0.065)) : 1
  const brace = min(1, impulse * 1.18 * catchUp * catchUp * (3 - 2 * catchUp))
  const balanceArms = free ? land * (1 - brace) : 0
  const lookAhead = free ? (player.bank || 0) * walk * (1 - brace) : 0
  const wind = outfit === 'wind'
  const coat = wind
    ? 0x207c7d
    : outfit === 'jacket'
      ? 0x623c2c
      : summer && role === 1
        ? 0x516575
        : variant
          ? [
              0x394e59, 0x74313e, 0x7c2835, 0x4c3644, 0x35504e, 0x41596b, 0x673330, 0x304657, 0x51433b,
              0x986340, 0x75444c,
            ][variant % 11]
          : base
  const skin = [0xe6ac82, 0xe3b18e, 0xe4b28e, 0xd59b73][(variant + role) % 4]
  const swing = sin(step - 0.34) * walk
  const breath = 0.005 * sin(time * 2.34 + variant)
  const idle = (1 - walk) * (aiming || down || vault || ride || box ? 0 : 1)
  const rest = posture(time, variant)
  const balance = idle * (rest.settle + 0.008 * sin(time * 1.75 + variant))
  const door = ride?.bend || 0
  const seat = ride?.sit || 0
  const contact = vault?.side || 0
  const sway =
    balance +
    (gait?.sway || 0) * walk -
    0.085 * roll * contact +
    (box?.sway || 0) +
    door * (ride?.side || 0) * 0.054
  // Let the planted leg straighten as the pelvis passes over the boot.
  // Zero this arch at each heel strike and leave sprint flight to the clip.
  const rise = 0.019 * legs * (1 - run) * cos(step + 0.21) ** 2 * (1 - crouch)
  const transfer = legs * (1 - tuck) * (1 - crouch) * (1 - ready) * (ride || down || box || skate ? 0 : 1)
  const fire = aiming ? shotLayer(arms.kick || 0) : null
  const depth = (box?.depth || 0) - 0.044 * recoil - 0.126 * crouch - 0.061 * brace
  const bob = down
    ? -0.657
    : dining
      ? -0.336
      : ride
        ? (ride.height - 0.878) * seat - door * 0.097
        : breath +
          rise +
          legs * ((gait?.bob || 0) - 0.039) +
          transfer * (0.04 - 0.033 * run) -
          0.138 * land -
          0.04 * brace -
          0.072 * tuck -
          0.133 * roll +
          (box?.drop || 0) -
          0.052 * ready -
          0.438 * crouch -
          (hurt ? 0.041 * walk * max(0, sin(step)) : 0)
  const lean =
    (motion?.acting?.lean || 0) +
    (!aiming && !ride && !down && air && !umbrella
      ? (0.042 * air.wet + 0.022 * air.snow) * (0.5 + air.breeze)
      : 0) +
    (down
      ? 0.28
      : 0.023 +
        (0.02 + 0.216 * run + (gait?.lean || 0)) * walk +
        (player?.driveLean || 0) * (1 - 0.56 * ready) +
        0.092 * tuck +
        0.281 * land +
        0.136 * brace +
        ready * (0.149 - 0.115 * recoil + 0.073 * reload) +
        0.343 * crouch +
        roll * 0.486 +
        (box?.lean || 0) +
        0.54 * door -
        0.071 * seat +
        (hurt ? 0.092 : 0) +
        (gesture === 'read' ? 0.092 : skate ? 0.283 : gesture === 'fear' ? 0.175 : 0))
  const twist = box
    ? box.twist
    : aiming
      ? -0.146 * ready + 0.082 * recoil - 0.109 * reload + 0.06 * walk * sin(step) + 0.041 * fire.drift
      : (motion?.acting?.turn || 0) * 0.31 -
        0.084 * idle +
        0.118 * brace +
        0.4 * lookAhead +
        (gait?.twist || 0) * walk -
        0.157 * door * (ride?.side || 0)
  const tilt =
    -sway * 0.68 +
    0.68 * (gait?.bank || 0) * transfer -
    (player?.bank || 0) -
    (player?.sideLean || 0) +
    0.022 * idle -
    contact * roll * 0.929 -
    (box?.hit || 0) * (box?.side || 0) * 0.182 +
    door * (ride?.side || 0) * 0.321
  const torso = frame(p, [0, 0.946, 0], [sway, 0.946 + bob, depth], twist, tilt, lean)
  const dressed =
    detail &&
    pattern &&
    !wind &&
    !down &&
    put.fit?.(pattern.id, x, lift, z, yaw, girth, stature, coat, air?.wet, air?.snow)
  const sides = []
  const pivot = torso.at(
    box?.arc ? box.side * box.arc.slip : (gait?.headOffset || 0) * transfer,
    1.473 + (box?.arc?.dip || 0),
    0.023,
  )
  const nod = aiming
    ? -(arms.pitch || 0) * 0.679 - 0.068 * kick + 0.226 * reload
    : box?.hit
      ? -0.39 * box.hit
      : box?.block
        ? 0.26
        : ride?.bend
          ? 0.481 * door
          : gesture === 'read'
            ? 0.368
            : gesture === 'talk'
              ? 0.071 * sin(time * 4)
              : 0.027 * cos(time * 2 + variant)
  const glance = aiming
    ? 0
    : box
      ? box.hit * 0.452 * box.side
      : ride
        ? (ride.phase < 0.34 ? -0.24 : 0.261) * ride.side * ride.reach
        : (motion?.acting?.speaking ? 0.28 : 1) * rest.glance * idle +
          twist * (0.28 - 0.86 * walk) +
          0.021 * walk * sin(step - 0.78)
  // A gust tucks the chin. Shelter from the canopy and speaking both
  // damp the reaction without overriding dialogue or weapon poses.
  let acting = umbrella ? { ...motion.acting, umbrella: true } : motion?.acting
  if (air && (air.snow || air.wet) && !down && !aiming && !box && !ride) {
    const exposure = (umbrella ? 0.22 : 1) * (acting?.speaking ? 0.4 : 1)
    const squint =
      exposure * (air.wet + 0.72 * air.snow) * air.wind * (0.72 + 0.23 * sin(time * 2.06 + variant))
    const reflex = (air.flash || 0) * (0.73 + 0.21 * cos(variant))
    acting = {
      ...acting,
      blink: max(acting?.blink || 0, 0.32 * squint, reflex),
      flinch: max(acting?.flinch || 0, squint * 0.49, reflex * 0.57),
      nod: (acting?.nod || 0) + 0.117 * squint + 0.065 * reflex,
    }
  }
  if (brace || balanceArms) {
    const impact = max(brace, 0.58 * balanceArms)
    acting = {
      ...acting,
      blink: max(acting?.blink || 0, impact ** 3),
      flinch: max(acting?.flinch || 0, 0.73 * impact),
      nod: (acting?.nod || 0) + 0.135 * impact,
      turn: (acting?.turn || 0) - 0.154 * brace,
    }
  }
  const face = frame(
    p,
    [0, 1.485, 0.016],
    pivot,
    glance + 1.86 * lookAhead + (acting?.turn || 0),
    tilt * 0.34 + (gait?.headBank || 0) * transfer + (acting?.bank || 0) + rest.shrug * idle,
    (gait?.nod || 0) * walk + lean * (0.24 - 0.63 * walk) + nod + (acting?.nod || 0) + idle * rest.drop,
  )
  if (dining) acting = { ...acting, mouth: face.at(0, 1.546, 0.114) }
  const prop = gesture && detail ? heldProp(p, gesture, gait, step, walk, time) : null
  const aim = aiming ? holds(p, arms, ready, kick, crouch, bob, step, walk, fire) : null
  p('shade', 0, 0.025, 0, 1.24 - 0.33 * tuck, 1.04 - 0.27 * tuck, 1, 0x0a101a, 0, 0, -PI / 2)
  for (const s of [-1, 1]) {
    const pose = poses?.[s > 0 ? 1 : 0]
    const foot = footPose(
      s,
      step,
      legs,
      run,
      tuck,
      down,
      vault,
      roll,
      skate,
      0,
      pose,
      box,
      ride,
      ready,
      crouch,
    )
    // World scale must not alter the distance covered while the boot is flat.
    if (legs && !skate && !vault && !ride) {
      // The street NPC clock divides travel by stature. Restore that
      // scale on the floor axis so shorter walkers do not slide backwards.
      foot.heel[2] *= (motion?.strideScale ?? 1) / girth
      foot.heel[0] /= girth
      if (free && !lift && !crouch && !ready) {
        support(foot, player, s, x, z, yaw, step, run, legs, girth)
      }
      foot.ankle[2] = foot.heel[2] + 0.102 * sin(foot.toe)
      foot.ankle[1] = foot.heel[1] + 0.102 * cos(foot.toe)
      foot.ankle[0] = foot.heel[0]
      foot.yaw += 0.32 * sin(slide)
    }
    if (dining) {
      foot.heel = [s * 0.145, 0, 0.378 + s * 0.039]
      foot.ankle = [foot.heel[0], 0.102, foot.heel[2]]
    }
    const [fx, fy, fz] = foot.heel
    // The hip socket is under the coat, not at its hem. At rest the ankle
    // is 10.2 cm above the floor. Blend back into the authored crouches.
    const plant =
      box || down || skate ? 0 : 1 - Math.min(1, legs + tuck + land + ready + door + seat + crouch)
    const hip = [
      s * 0.082 + 0.67 * sway,
      0.878 + 0.041 * plant + bob,
      0.018 * s * swing + depth - 0.067 * s * transfer * (gait?.pelvis || 0),
    ]
    const knee = dining
      ? [s * 0.142, 0.537, 0.395]
      : joint(
          hip,
          foot.ankle,
          // In a low seat the ankles rise above the hips. Raise the
          // bend pole with the feet to keep the knees above the floor.
          ride
            ? [0.12 * s, ride.lift ?? seat, 1]
            : [(0.12 + 0.447 * crouch) * s + 0.32 * sin(slide) - 0.69 * roll * (vault?.side || 0), 0, 1],
          0.409,
          true,
        )
    const hem = detail ? foot.ankle.map((n, i) => n + 0.097 * (knee[i] - n)) : foot.ankle

    if (!dressed) {
      link(p, detail ? 'denimCalf' : 'limb', knee, hem, 0.147, 0.155, pants, 0.109)
      link(p, detail ? 'denimThigh' : 'limb', hip, knee, 0.187, 0.209, pants, 0.119)
    }
    const shoe = frame(p, [0, 0, 0], foot.heel, foot.yaw, 0, foot.toe)
    if (dressed && hero && role === 1) shoe('shoeGuard', 0, 0, 0, 1, 1, 1, 0x32251f)
    if (!dressed) shoe(detail ? 'boot' : 'shoe', 0, 0, 0, 1, 1, 1, role === 1 ? 0x392821 : black)
    if (detail) {
      if (fy < 0.14 && !lift && !ride) p('shade', fx, 0.024, fz, 0.42, 0.563, 1, 0x080a0e, 0, 0, -PI / 2)
      if (skate) shoe('round', 0, 0.003, 0.061, 0.014, 0.052, 0.363, chrome)
      if (hero && !dressed) {
        for (let k = 0; k < 3; k++)
          for (const side of [-1, 1])
            shoe(
              'round',
              0,
              0.105 + k * 0.0105,
              0.135 - k * 0.019,
              0.074,
              0.004,
              0.005,
              0x463c33,
              side * 0.31,
              side * 0.161,
            )
        shoe('round', 0, 0.043, -0.078, 0.086, 0.025, 0.013, 0x453831)
      }
    }
    const shoulder = torso.at(
      s * (rigs[binding][0] - (pattern ? 0.007 : 0)),
      1.351 +
        brace * (0.056 + 0.011 * s) +
        0.027 * balanceArms +
        walk * (pose?.shoulder || 0) +
        (fire?.shoulder || 0) * (s > 0 ? 0.024 : 0.009) +
        (acting?.lift || 0) * (s === acting?.gestureSide ? 1 : 0.3),
      -0.006 + transfer * (pose?.reach || 0),
    )
    const { wrist, elbow } = armPose(
      s,
      gesture,
      time,
      step,
      walk,
      run,
      tuck,
      down,
      vault,
      aim,
      shoulder,
      pose,
      box,
      ride,
      acting,
      prop,
      brace,
      balanceArms,
      rigs[binding],
    )
    const thickness = summer ? 0.116 : wind || female ? 0.124 : 0.135
    const type = detail ? 'sleeve' : 'limb'
    const cuff = wrist.map((v, i) => v + 0.02 * (elbow[i] - v))
    const end = wrist.map((v, i) => v + 0.09 * (elbow[i] - v))
    if (dressed) sides.push({ hip, knee, foot, shoulder, elbow, wrist })
    else {
      link(p, type, elbow, detail ? end : wrist, thickness, 0.152, coat, 0.074)
      link(p, detail && pattern ? 'upperArm' : type, shoulder, elbow, thickness + 0.018, 0.166, coat, 0.139)
    }
    if (detail) {
      link(p, 'knitCuff', end, cuff, 0.102, 0.11, wind ? 0xd9d1bd : dressed ? 0x251e1d : pants, 0.021)
      if (!role || wind) {
        const badge = shoulder.map((v, i) => v + 0.33 * (elbow[i] - v))
        // Align the sewn badge to the upper sleeve, even with the arm raised.
        const side =
          (shoulder[0] - elbow[0]) / max(0.001, Math.hypot(...shoulder.map((v, i) => v - elbow[i])))
        const patch = frame(
          p,
          [0, 0, 0],
          badge,
          0,
          -Math.asin(min(1, max(-1, side))),
          Math.atan2(shoulder[2] - elbow[2], shoulder[1] - elbow[1]),
        )
        const inset = dressed ? 0.054 : thickness * 0.5 + 0.007
        patch('ball', s * inset, 0, 0, 0.018, 0.088, 0.076, wind ? 0xe4feb7 : 0x28334b)
        if (!role) {
          patch('ball', s * (inset + 0.006), 0, 0, 0.009, 0.071, 0.06, 0xbf9754)
          patch('ball', s * (inset + 0.008), 0, 0, 0.007, 0.064, 0.054, 0x152339)
          patch('star', s * (inset + 0.012), 0.002, 0, 0.034, 0.034, 0.002, gold, (s * Math.PI) / 2)
        }
      }
    }
    if (dining && s === -1) {
      const amount = acting.lift || 0
      const tip = acting.mouth.map((v, k) => [-0.021, 0.877, 0.667][k] * (1 - amount) + v * amount)
      const pinch = acting.food ? 0.012 : 0.021
      for (const side of [-1, 1]) {
        const end = [tip[0] + side * pinch, tip[1], tip[2]]
        const stick = wrist.map((v, k) => v + 0.32 * (v - end[k]) + (k === 0 ? side * 0.01 : 0))
        link(p, 'pole', stick, end, 0.009, 0.009, 0xa15625, 0)
      }
      if (acting.food) p('jiaozi', ...tip, 0.066, 0.048, 0.052, 0xffda99)
    }
    if (s === 1 && dining) {
      const tilt = -0.52 * actor.dining
      p('pole', wrist[0] - 0.037, wrist[1] + 0.035, wrist[2], 0.098, 0.133, 0.098, 0xffe3bc, 0, 0, tilt)
      p(
        'pole',
        wrist[0] - 0.037,
        wrist[1] + 0.098,
        wrist[2] + 0.068 * sin(tilt),
        0.092,
        0.009,
        0.092,
        0x6c3122,
        0,
        0,
        tilt,
      )
    }
    if (umbrella && s === -1) {
      // Elbow and wrist are solved before the fork and ferrule. Both pivot
      // with the grip instead of sliding along a fixed world-space pole.
      const raincoat = [0x8b2027, 0x195059, 0xb17332, 0x313952][variant % 4]
      const grip = frame(
        p,
        [0, 0, 0],
        [wrist[0], wrist[1], wrist[2] + 0.055],
        0,
        -0.116 + 0.027 * sin(time * 2 + variant),
        -0.18 + 0.04 * (air?.wind || 0),
      )
      p('fistR', ...wrist, 1, 1, 1, skin, 0, -0.06, -1.42)
      grip('pole', 0, 0.447, 0, 0.017, 1.019, 0.017, 0x95979c)
      grip('pole', 0, 0, 0, 0.039, 0.17, 0.039, 0x63371f)
      grip('parasol', 0, 0.974, 0, 1, 1, 1, raincoat)
      grip('pole', 0, 0.974, 0, 0.029, 0.121, 0.029, 0x372627)
      if (detail)
        for (let j = 0; j < 8; j++) {
          const a = (j * Math.PI) / 4
          grip('pole', 0.245 * sin(a), 0.816, 0.245 * cos(a), 0.009, 0.55, 0.009, 0x666363, a, 0, 1.77)
        }
    } else if (dining) {
      p(s > 0 ? 'gripL' : 'fistR', ...wrist, 0.92, 0.92, 0.92, skin, 0, 0, -1.48)
    } else if (s === 1 && detail && acting?.object && !gesture && !aim)
      presentEvidence(p, wrist, acting, time, skin)
    else if (aim && detail) {
      const palm = s > 0 ? aim.grip : aim.support
      palm.emit(s > 0 ? 'gripL' : 'fistR', 0, 0, 0, 1, 1, 1, variant ? skin : leather, 0, s * 0.09, -1.56)
    } else
      glove(
        p,
        s,
        wrist,
        elbow,
        (gesture === 'wave' && (acting?.wave ?? 1) > 0.58) || gesture === 'fear',
        aiming,
        detail,
        variant || summer ? skin : leather,
        { vault, ride, brawl, brace, relax: gesture ? 0 : idle, jogging: !gesture && run * walk > 0.48 },
      )
  }
  if (dressed) dressed({ sides, body: [sway, 0.946 + bob, depth], turn: twist, tilt, lean })
  if (!dressed && detail && !ride && !dining && !down) torso('denimSeat', 0, 0, 0, 1, 1, 1, pants)
  winterCoat(
    torso,
    detail,
    role,
    coat,
    scarf,
    wind,
    arms?.vest,
    bag,
    run,
    tuck,
    step,
    time,
    variant,
    air,
    dressed,
    walk,
    brace,
    land,
  )
  if (motion?.apron) {
    torso('apron', 0, 0, 0, 1, 1, 1, 0x206059)
    for (const s of [-1, 1])
      torso('round', s * 0.104, 1.384, 0.126, 0.024, 0.175, 0.023, 0x21483e, 0, -s * 0.21, -0.55)
    torso('round', 0, 1.092, 0.202, 0.164, 0.087, 0.011, 0x33746a)
  }
  portrait(
    face,
    role,
    variant,
    female,
    skin,
    hat,
    time,
    acting?.speaking ?? (gesture === 'talk' || gesture === 'fear'),
    hurt,
    detail,
    hero,
    aiming || !!brawl,
    fire ? { ...acting, flinch: Math.max(0, fire.lift) } : acting,
    summer,
  )
  if (gesture) gestureProps(prop || p, gesture, time)
  if (aiming) {
    const long = arms.long
    const metal = 0x292d31,
      walnut = 0x6e3820
    const { gun, tube } = aim
    aim.renderFeed()
    if (long) {
      gun('round', 0, -0.055, -0.234, 0.08, 0.113, 0.389, walnut, -0.12)
      gun('box', 0, -0.078, -0.423, 0.087, 0.134, 0.022, rubber)
      gun('round', 0, -0.024, 0.03, 0.079, 0.089, 0.208, metal)
      tube('round', 0, -0.039, 0.224, 0.082, 0.072, 0.244, walnut)
      for (let j = 0; j < 7; j++) tube('box', 0, -0.058, 0.149 + 0.024 * j, 0.08, 0.026, 0.006, leather)
      for (const x of [-0.018, 0.018]) {
        tube('pole', x, 0, 0.34, 0.035, 0.515, 0.035, metal, Math.PI / 2)
        tube('pole', x, 0, 0.601, 0.027, 0.012, 0.027, black, Math.PI / 2)
      }
      tube('box', 0, 0.021, 0.572, 0.014, 0.016, 0.009, chrome)
    } else {
      gun('round', 0, -0.097, -0.006, 0.041, 0.153, 0.057, black, -0.18)
      const slideBack = 0.031 * kick
      gun('round', 0, -0.033, 0.055, 0.037, 0.03, 0.144, metal)
      gun('round', 0, -0.065, 0.089, 0.021, 0.06, 0.015, metal)
      gun('round', 0, -0.089, 0.051, 0.021, 0.013, 0.084, metal)
      gun('round', 0, -0.055, 0.044, 0.013, 0.032, 0.014, chrome, -0.26)
      gun('box', 0, 0.027, -0.038 - slideBack, 0.036, 0.014, 0.016, metal)
      gun('round', 0, 0, 0.061 - slideBack, 0.042, 0.046, 0.214, metal)
      gun('pole', 0, -0.002, 0.17, 0.024, 0.02, 0.024, black, Math.PI / 2)
      gun('box', 0, 0.027, 0.142 - slideBack, 0.012, 0.017, 0.009, chrome)
      for (let j = 0; j < 5; j++)
        gun('box', 0, 0.008, -0.03 - slideBack + 0.009 * j, 0.043, 0.026, 0.003, black)
    }
  }
}
// Pitch and roll around a point between the axles. Wheels and contact shadows
// remain on the road. Use the same transform for the police light bar and rack.
export function chassis(put, x, z, yaw, pose) {
  const draw = local(put, x, z, yaw)
  if (!pose) return draw
  const { roll, pitch, impact } = pose
  const bump = (pose.roadLift || 0) + 0.042 * impact * Math.sin(impact * 11.4)
  return (type, u, y, v, w, h, d, c, a = 0, r = 0, b = 0) => {
    if (['shade', 'pool', 'reflection'].includes(type)) return draw(type, u, y, v, w, h, d, c, a, r, b)
    const dx = y - 0.39
    return draw(
      type,
      u - dx * roll,
      y + roll * u - pitch * v + bump,
      v + pitch * dx,
      w,
      h,
      d,
      c,
      a,
      r + roll * Math.cos(a) + pitch * Math.sin(a),
      b + pitch * Math.cos(a) - roll * Math.sin(a),
    )
  }
}
export function sedan(
  put,
  sign,
  x,
  z,
  yaw,
  color,
  taxi = false,
  braking = false,
  condition = 100,
  spin = 0,
  alloy = false,
  reverse = false,
  pose,
  plate = '松 A·7093',
) {
  const style = taxi ? 'taxi' : color === 0x962826 ? 'wagon' : color === 0xf2f3f4 ? 'police' : 'sedan'
  auto(
    chassis(put, x, z, yaw, pose),
    local(put, x, z, yaw),
    sign,
    style,
    color,
    plate,
    braking,
    condition,
    spin,
    alloy,
    reverse,
    pose,
  )
}

export function bus(put, sign, x, z, yaw) {
  const p = local(put, x, z, yaw)
  p('shade', 0, 0.019, 0, 4.8, 12, 1, 0x0c0c26, 0, 0, -Math.PI / 2)
  p('round', 0, 1.66, 0, 2.53, 2.692, 9.45, 0xffedbd)
  p('box', 0, 0.914, 0, 2.558, 1.091, 9.286, 0x178f86)
  p('box', 0, 1.27, 0, 2.57, 0.089, 9.295, 0xd99c48)
  p('round', 0, 2.974, 0, 2.399, 0.144, 8.971, 0xe5efff)
  p('box', 0, 0.462, 4.673, 2.431, 0.189, 0.192, black)
  for (const s of [-1, 1]) {
    for (const u of [-1, 1]) {
      p('box', s * 0.57, 2.007, u * 4.697, 1.074, 0.975, 0.066, 0x22354d)
      axle(p, u * 2.99, s, 1.216, 0.491)
    }
    for (let i = 0; i < 7; i++) {
      p('box', 1.272 * s, 2.054, -3.7 + i * 1.225, 0.034, 0.964, 1.102, 0x233757)
      p('box', 1.291 * s, 2.319, -3.7 + i * 1.225, 0.028, 0.23, 1.066, 0x536889)
    }
    p('glow', s * 0.912, 0.911, 4.68, 0.281, 0.232, 0.103, 0xfffca5)
    p('pool', s * 0.984, 0.025, 6.1, 3, 6, 1, 0xffb55c, 0, 0, -Math.PI / 2)
    sign(p, '松 北 公 交', s * 1.297, 0.929, 0, 2.37, 0.466, '#146761', '#fff8cb', (s * Math.PI) / 2)
  }
  sign(p, '1 路　火车站', 0, 2.728, 4.709, 1.703, 0.346, '#ffefbe', '#9d2819')
}

export function cruiser(
  put,
  sign,
  patrol,
  t,
  lights = true,
  condition = 100,
  brake = false,
  spin = 0,
  alloy = false,
  reverse = false,
  pose,
) {
  const { x, z, angle } = patrol
  sedan(
    put,
    sign,
    x,
    z,
    angle,
    0xf2f3f4,
    false,
    brake || patrol.path?.length === 0,
    condition,
    spin,
    alloy,
    reverse,
    pose,
  )
  const p = chassis(put, x, z, angle, pose)
  p('pole', -0.58, 1.46, -1.742, 0.023, 1.091, 0.023, black, 0, 0, -0.23)
  p('mirror', 0, 0.913, 1.695, 0.77, 0.019, 0.723, 0x224888, 0, 0, 0.111)
  p('star', 0, 0.932, 1.725, 0.309, 0.309, 0.011, gold, 0, 0, -Math.PI / 2 + 0.111)
  p('box', 0, 0.879, -1.965, 0.824, 0.053, 0.311, 0x154678)
  p('round', 0, 1.555, -0.24, 1.285, 0.073, 0.328, black)
  p('nickel', 0, 1.59, -0.24, 1.239, 0.025, 0.312, chrome)
  p('round', 0, 1.67, -0.24, 0.231, 0.16, 0.261, 0xdeebea)
  for (const s of [-1, 1]) {
    const sideTrim = doorTrim(p, pose?.door, s, 'sedan')
    sideTrim('box', s * 0.915, 0.57, 0, 0.022, 0.25, 2.02, 0x185392)
    sign(sideTrim, '公 安', s * 0.94, 0.661, 0.23, 0.72, 0.32, '#eff2f3', '#15437a', (s * Math.PI) / 2)
    sideTrim('box', s * 0.919, 0.457, 0, 0.021, 0.039, 2.16, 0xeec853)

    const pulse = lights && Math.sin(t * 7) * s > 0,
      c = s > 0 ? 0xff2820 : 0x2977ff
    p('mirror', s * 0.362, 1.675, -0.24, 0.541, 0.166, 0.282, pulse ? c : s > 0 ? 0x8c232b : 0x254d8d)
    for (const dir of [-1, 1]) {
      p(
        'glow',
        s * 0.369,
        1.665,
        -0.24 + 0.144 * dir,
        0.429,
        0.091,
        0.01,
        pulse ? c : s > 0 ? 0xd32216 : 0x144eb1,
      )
      for (let k = 0; k < 4; k++)
        p('nickel', s * (0.214 + k * 0.105), 1.665, -0.24 + 0.152 * dir, 0.007, 0.105, 0.007, 0x484f58)
    }
    if (pulse) {
      for (const yaw of [0, Math.PI]) p('halo', s * 0.37, 1.78, -0.24, 3.5, 3.5, 1, c, yaw)
      p('pool', s * 1.7, 0.047, 0, 5, 7, 1, c, 0, 0, -Math.PI / 2)
    }
  }
}

// Traffic and player vehicles use the same paint, registration, damage,
// steering and axle transforms. All bodies fit the same bumper envelope.
export function roadCar(
  put,
  sign,
  car,
  brake = false,
  condition = car.condition ?? 100,
  spin = 0,
  alloy = false,
  reverse = false,
  pose,
  t = 0,
  distance = 0,
) {
  const { style, x, z, angle, color, plate } = car
  if (style === 'police')
    return cruiser(put, sign, car, t, false, condition, brake, spin, alloy, reverse, pose)
  const heading = angle ?? 0
  auto(
    chassis(put, x, z, heading, pose),
    local(put, x, z, heading),
    sign,
    style || 'sedan',
    color || 0x344c5c,
    plate,
    brake,
    condition,
    spin,
    alloy,
    reverse,
    pose,
    distance > 16,
    pose?.occupied || car.speed > 0,
  )
}
