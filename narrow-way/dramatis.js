// Wardrobe and objects for the other voices in Bunyan's dream.
import * as T from 'three'
import { group, mesh, box, ball, line, cloth, bake, rod } from './forms.js'
import { finish } from './materials.js'
import { actor } from './actors.js'
import { inDistrict, used } from './world.js'
import { availableStop } from './tales.js'

const brass = 0xd99e46,
  oak = 0x633723,
  linen = 0xecd4a1,
  ink = 0x24202b
// Outfit, face, dyed wool, hair, height, expression.
const costumes = {
  obstinate: ['keeper', 5, 0x664330, 0x725441, 1.04, [30, 15, -12, 62, 2]],
  broom: ['friend', 3, 0x536044, 0x442920, 0.98, [15, 30, 0, 0, 12]],
  pitcher: ['hope', 2, 0x417278, 0x3c1e1c, 0.94, [-30, 0, 16, -22, -10]],
  formalist: ['rich', 1, 0x353346, 0x60341c, 1, [5, -12, 0, 33, 11]],
  hypocrite: ['keeper', 4, 0x85632b, 0x402525, 1.02, [-20, 16, 3, -40, 8]],
  mistrust: ['sage', 3, 0x523451, 0x30222c, 0.97, [0, 10, 20, -34, 28]],
  talkative: ['friend', 1, 0x315866, 0x4c2818, 1.03, [-18, 15, 0, 20, 5]],
  envy: ['rich', 4, 0x434723, 0x412721, 0.99, [36, -16, -20, 65, 18]],
  superstition: ['keeper', 0, 0x582d52, 0x827364, 1.04, [-25, 16, -13, -37, 0]],
  pickthank: ['rich', 5, 0x802325, 0x513520, 1, [10, 35, 18, -40, 8]],
  byends: ['rich', 4, 0x71355a, 0x513821, 1.03, [35, 12, 0, -10, 32]],
  experience: ['sage', 0, 0x4e6054, 0x999080, 1, [-20, 14, 10, -12, 13]],
  sincere: ['friend', 3, 0x714825, 0x32221c, 0.98, [0, 20, 5, 12, 31]],
  ignorance: ['hope', 2, 0x506581, 0x31211b, 0.96, [-23, -17, 10, 0, 6]],
  judge: ['keeper', 0, 0x53131b, 0xafa59d, 1.06, [28, 11, -9, 55, 13]],
}
costumes.farewell = costumes.talkative
costumes.heart = costumes.ignorance

function dress(a, id, dye) {
  const hat = group(a.userData.head),
    torso = group(a.userData.head.parent)
  const hood = ['hood', 'crook'].includes(id)
  if (id === 'jug') {
    const veil = cloth(
      hat,
      linen,
      [
        [-0.19, 0.183],
        [-0.079, 0.14],
        [0.025, 0.119],
        [0.116, 0.101],
        [0.148, 0.002],
      ],
      0.08,
    )
    finish(veil, 9, 0.66, 1.25)
    veil.position.z = -0.12
    for (const d of [-1, 1]) {
      ball(hat, linen, d * 0.107, -0.034, -0.044, 0.035, 0.166, 0.108)
      ball(hat, 0x69412a, d * 0.078, -0.144, 0.034, 0.017, 0.103, 0.018).rotation.z = d * 0.18
    }
  }
  if (!hood) {
    const tall = ['mitre', 'judge', 'seal'].includes(id)
    const fabric = id === 'jug' ? linen : id === 'judge' ? ink : dye
    const crown = group(hat, 0, 0.068, -0.006)
    crown.rotation.z = tall ? 0 : id === 'quill' ? -0.22 : 0.13
    const brim = id === 'quill' || id === 'purse' ? 0.214 : id === 'jug' ? 0.134 : 0.162
    finish(
      cloth(
        crown,
        fabric,
        [
          [-0.019, 0.109],
          [-0.009, brim],
          [0.007, brim],
          [0.012, 0.124],
          [0.032, 0.124],
          [tall ? 0.149 : 0.065, id === 'mitre' ? 0.066 : 0.126],
          [tall ? 0.175 : 0.094, 0.084],
          [tall ? 0.178 : 0.1, 0.002],
        ],
        0.026,
      ),
      9,
      0.62,
      1.36,
    )
    cloth(
      crown,
      brass,
      [
        [0.013, 0.126],
        [0.023, 0.126],
      ],
      0.005,
    )
    mesh(crown, 'gem', brass, 0, 0.033, 0.128, 0.019, 0.025, 0.009)
    if (id === 'fur' || id === 'judge') {
      finish(
        cloth(
          crown,
          0x512f22,
          [
            [-0.012, 0.125, 1.04],
            [-0.003, 0.142, 1.04],
            [0.024, 0.146, 1.04],
            [0.051, 0.143, 1.04],
            [0.057, 0.114, 1.04],
            [0.056, 0.09, 1.04],
          ],
          0.022,
          54,
        ),
        9,
        0.4,
        1.36,
      )
      cloth(
        crown,
        brass,
        [
          [0.05, 0.141, 1.04],
          [0.055, 0.137, 1.04],
        ],
        0.01,
        54,
      )
      mesh(crown, 'gem', brass, 0, 0.026, 0.153, 0.015, 0.021, 0.005)
    }
    if (id === 'quill' || id === 'reed' || id === 'purse') {
      for (let j = 0; j < 17; j++) {
        const x = 0.093 + j * 0.008,
          h = 0.03 + 0.016 * j - 0.00043 * j * j
        ball(crown, j % 4 ? linen : brass, x, h, 0.086, 0.021 * (1 - j / 19), 0.043, 0.004).rotation.z =
          -1.05
      }
      line(crown, brass, [0.08, 0.014, 0.093], [0.219, 0.176, 0.093], 0.003)
    }
    if (id === 'judge' || id === 'seal' || id === 'mitre') {
      for (let i = -13; i <= 13; i++) {
        const r = i * 0.134
        ball(
          torso,
          linen,
          0.178 * Math.sin(r),
          1.503 + 0.023 * (1 - Math.cos(r)),
          0.167 * Math.cos(r),
          0.019,
          0.039,
          0.042,
        ).rotation.y = r
      }
    }
    if (id === 'mask' || id === 'mitre' || id === 'judge')
      for (const dir of [-1, 1]) {
        ball(hat, brass, 0.097 * dir, -0.03, 0.013, 0.009, 0.017, 0.009)
        mesh(hat, 'gem', linen, 0.097 * dir, -0.052, 0.013, 0.007, 0.013, 0.007)
      }
    bake(hat, 0.08)
  }
  if (!['jug', 'broom', 'crook', 'reed', 'cap', 'scroll'].includes(id)) {
    for (let i = -10; i <= 10; i++) {
      const v = i * 0.13
      mesh(
        torso,
        'ring',
        brass,
        0.206 * Math.sin(v),
        1.291 + 0.14 * Math.abs(v),
        0.222 * Math.cos(v),
        0.016,
        0.02,
        0.013,
      ).rotation.y = v
    }
    mesh(torso, 'gem', brass, 0, 1.26, 0.217, 0.042, 0.058, 0.025)
    mesh(torso, 'gem', id === 'quill' ? 0x13b9a4 : 0x802021, 0, 1.26, 0.234, 0.025, 0.034, 0.018)
  }
  if (id === 'purse') {
    ball(torso, oak, 0.16, 1.03, 0.16, 0.104, 0.128, 0.084)
    for (let j = 0; j < 5; j++) ball(torso, brass, 0.13 + j * 0.017, 1.136, 0.18, 0.023, 0.026, 0.009)
  }
  bake(torso, 0.43)
}
function clue(g, id) {
  if (id === 'salt') {
    for (let j = 0; j < 62; j++) {
      const r = 0.28 * (1 - j / 86)
      const o = mesh(
        g,
        'rock',
        j % 3 ? 0xe1d6ba : 0xbcb49c,
        Math.sin(j * 2.3) * r,
        0.13 + j * 0.032,
        Math.cos(j * 2.3) * r,
        r * 0.96,
        0.233,
        r,
      )
      o.rotation.z = j
    }
    box(g, 0x968063, 0, 0.98, 0.385, 0.66, 0.43, 0.083)
    for (let i = -2; i <= 2; i++)
      for (let j = -4; j < 5; j++)
        if ((i + j) % 4)
          box(g, 0x534939, 0.061 * j, 0.98 + i * 0.067, 0.43, 0.027, 0.043, 0.01).rotation.z =
            Math.sin(i + j) * 0.5
  } else if (id === 'prints') {
    for (let i = -3; i <= 3; i++)
      for (const dir of [-1, 1]) {
        const foot = group(g, dir * (0.34 + 0.11 * (i % 2)), 0.01, i * 0.26)
        foot.rotation.y = dir > 0 ? Math.PI - 0.17 : 0.21
        ball(foot, 0x311d17, 0, 0.004, 0, 0.066, 0.024, 0.104)
        ball(foot, 0x311d17, 0.01, 0.004, 0.122, 0.051, 0.021, 0.041)
      }
  } else if (id === 'chain') {
    mesh(g, 'rock', 0x58514b, -0.7, 0.182, 0, 0.38, 0.39, 0.35)
    for (let i = 0; i < 16; i++) {
      const link = mesh(
        g,
        'ring',
        0x71645b,
        -0.72 + i * 0.111,
        0.094 + 0.32 * Math.exp(-i * 0.34),
        Math.sin(i * 0.36) * 0.12,
        0.093,
        0.069,
        0.18,
      )
      link.rotation.x = i % 2 ? 1.56 : 0
      link.rotation.z = -0.6 * Math.exp(-i * 0.31)
    }
  } else if (id === 'grate') {
    for (let i = -3; i <= 3; i++) rod(g, ink, i * 0.28, 1.2, 0, 0.045, 2.46)
    for (const y of [0.26, 1.96]) box(g, oak, 0, y, 0, 2.2, 0.132, 0.148)
    for (let i = -1; i <= 1; i++) mesh(g, 'ring', brass, 0.14 * i, 0.57, 0, 0.099)
  } else if (id === 'bones') {
    for (let j = 0; j < 11; j++) {
      const bone = group(g, 0.55 * Math.cos(j * 5), 0.076 + 0.01 * j, 0.43 * Math.sin(j * 3.5))
      bone.rotation.y = 2.07 * j
      line(bone, linen, [-0.19, 0, 0], [0.19, 0, 0], 0.024)
      for (const d of [-1, 1])
        for (const z of [-0.018, 0.018]) ball(bone, linen, d * 0.184, 0, z, 0.042, 0.036, 0.032)
    }
  }
  bake(g, 0.14)
}
function implementsFor(g, id) {
  if (id === 'broom' || id === 'crook' || id === 'reed') {
    line(g, oak, [0.341, 0.018, 0.24], [0.27, 1.875, 0.146], 0.024)
    if (id === 'broom') {
      for (let i = 0; i < 18; i++)
        line(
          g,
          0xb08244,
          [0.33, 0.47, 0.218],
          [0.17 + 0.02 * i, 0.025, 0.23 + 0.055 * Math.cos(i * 7)],
          0.011,
        )
      rod(g, oak, 0.33, 0.345, 0.22, 0.058, 0.052)
    } else mesh(g, 'ring', oak, 0.215, 1.885, 0.146, 0.073, 0.108, 0.33)
  }
  if (id === 'jug') {
    const vase = group(g, -0.26, 0.72, 0.21)
    cloth(
      vase,
      0x995839,
      [
        [0, 0.088],
        [0.041, 0.133],
        [0.15, 0.147],
        [0.21, 0.105],
        [0.27, 0.056],
        [0.31, 0.071],
        [0.326, 0.069],
      ],
      0.01,
    )
    mesh(vase, 'ring', 0xce905d, -0.124, 0.196, 0, 0.086, 0.102, 0.206)
    rod(vase, linen, 0, 0.142, 0, 0.149, 0.028)
  }
  bake(g, 0.07)
}
export function castMember(key, id) {
  const [role, face, dye, hair, size, shape] = costumes[key]
  const a = actor(role, false, false, 0, { portrait: { dye, hair, look: [face, ...shape] } })
  dress(a, id, dye)
  a.scale.setScalar(size)
  return a
}
// A cutaway of the Interpreter's parlour, shared between the two demonstrations.
function parlour(root) {
  const set = group(root),
    room = group(set)
  box(room, 0x643728, 0, 1.8, -1.75, 14, 5, 0.25)
  box(room, oak, 0, -0.18, 0, 10, 0.18, 6)
  for (let i = -9; i <= 9; i++) {
    box(room, i % 2 ? 0x7e4d30 : 0x8a5636, i * 0.33, -0.072, 0, 0.323, 0.145, 4.2)
    box(room, i % 2 ? 0x583421 : 0x45251b, i * 0.33, 0.39, -1.34, 0.326, 0.82, 0.14)
  }
  box(room, 0xb08559, 0, 1.85, -1.48, 6.5, 3, 0.15)
  for (const h of [0.08, 0.81, 2.6]) box(room, oak, 0, h, -1.26, 6.5, 0.078, 0.16)
  for (const x of [-2, 0, 2]) box(room, 0x412317, x, 1.52, -1.31, 0.148, 3.2, 0.17)
  for (const side of [-1, 1]) {
    const x = side * 1.07
    box(room, oak, x, 1.68, -1.29, 1.14, 1.46, 0.21)
    for (let j = -1; j <= 1; j++)
      for (let i = 0; i < 4; i++)
        box(
          room,
          (i + j) % 2 ? 0xb0c9c0 : 0xefd898,
          x + j * 0.328,
          1.19 + 0.328 * i,
          -1.17,
          0.3,
          0.3,
          0.035,
        )
    box(room, oak, x, 0.94, -1.17, 1.27, 0.112, 0.36)
    for (let i = -1; i <= 1; i++) {
      rod(room, linen, x + 0.13 * i, 0.99 + 0.09 - 0.025 * i, -1.05, 0.043, 0.18 - 0.05 * i)
      mesh(room, 'gem', 0xffc444, x + 0.13 * i, 1.225 - 0.05 * i, -1.05, 0.024, 0.053, 0.024)
    }
  }
  bake(room)
  function spray(n, color, size) {
    const attr = new T.BufferAttribute(new Float32Array(3 * n), 3)
    const geo = new T.BufferGeometry().setAttribute('position', attr)
    const cloud = new T.Points(
      geo,
      new T.PointsMaterial({ color, size, transparent: true, depthWrite: false }),
    )
    cloud.frustumCulled = false
    set.add(cloud)
    return (opacity, place) => {
      cloud.visible = opacity > 0
      if (!cloud.visible) return
      cloud.material.opacity = opacity
      for (let j = 0; j < n; j++) place(attr, j)
      attr.needsUpdate = true
    }
  }
  const dust = spray(420, 0xffd89a, 0.019),
    drops = spray(132, 0xabedff, 0.035)
  return (base, yaw, t, age, pour, action, prop) => {
    set.visible = !!base
    if (!base) return
    set.position.copy(base.position)
    set.rotation.y = yaw
    const f = action ? Math.min(1, age * 1.46) : 0
    dust(0.62 * (pour ? 1 - f : action ? 1 : 0.26), (a, j) => {
      const u = (j * 0.618 + t * 0.37) % 1
      a.setXYZ(
        j,
        1.37 * Math.sin(j * 4 + t * 0.47),
        (0.1 + u * (pour ? 1 - f : action ? 1 : 0.12)) * (0.84 + 0.26 * Math.sin(j)),
        0.22 + 0.72 * Math.cos(j * 9 + t * 0.39),
      )
    })
    drops(pour && action && age < 2.2 ? f : 0, (a, j) => {
      const u = (j * 0.72175 + t * 1.9) % 1
      a.setXYZ(
        j,
        -0.48 - u * (0.42 + 0.11 * Math.sin(j * 1.4)),
        0.87 * (1 - u * u),
        0.27 + u * 0.27 * Math.cos(j * 2.319),
      )
    })
    const tilt = pour ? 1.56 * f * Math.max(0, Math.min(1, 3.2 - age)) : action ? 0.36 * Math.sin(6 * t) : 0
    const x = pour ? -0.26 : 0.3,
      y = pour ? 0.84 : 1
    prop.rotation.z = tilt
    const shift = x * (1 - Math.cos(tilt)) + y * Math.sin(tilt)
    prop.position.set(
      shift * Math.cos(yaw),
      y * (1 - Math.cos(tilt)) - x * Math.sin(tilt),
      -shift * Math.sin(yaw),
    )
  }
}
// Diffidence is overheard through the bars. A passing light catches her profile.
function jailer(prop, halo) {
  const g = group(prop, 0, 0, -0.69)
  const cloak = group(g)
  cloth(
    cloak,
    0x281c27,
    [
      [0.02, 0.46],
      [1, 0.25],
      [1.41, 0.34],
      [1.54, 0.13],
      [1.7, 0.18],
      [1.88, 0.105],
      [1.925, 0.003],
    ],
    0.065,
  )
  ball(cloak, 0x744330, 0.045, 1.683, 0.055, 0.13, 0.177, 0.118)
  ball(cloak, 0x211824, -0.019, 1.76, -0.061, 0.191, 0.224, 0.192)
  mesh(cloak, 'gem', 0x9e6046, 0.173, 1.68, 0.123, 0.039, 0.066, 0.022)
  line(cloak, 0x34232c, [0.17, 1.37, 0.045], [0.37, 1.15, 0.19], 0.085)
  line(cloak, 0x34232c, [0.37, 1.15, 0.19], [0.48, 1.33, 0.22], 0.078)
  rod(cloak, linen, 0.48, 1.41, 0.212, 0.031, 0.2)
  bake(cloak)
  const candle = halo(g, 0.48, 1.58, 0.212, 1.55, 0xff9742)
  candle.material.userData.keep = false
  return (t, age) => {
    g.visible = age !== null
    if (!g.visible) return
    g.position.x = 0.43 * Math.sin(age * 0.8 - 1.4)
    g.rotation.y = 0.3 + 0.37 * Math.sin(age)
    candle.material.opacity = 0.74 + 0.13 * Math.cos(21 * t)
  }
}
export function storyCast(root, c, ground, halo) {
  const entries = inDistrict[c]
    .filter((p) => p.kind === 'tale')
    .map((p) => {
      const h = ground(c, p.x, p.d)
      const base = group(root, p.x, h, -p.d)
      const person = costumes[p.key] ? castMember(p.key, p.costume) : null
      const prop = group(base)
      if (person) {
        base.add(person)
        implementsFor(prop, p.costume)
      } else clue(prop, p.costume)
      const star = mesh(
        base,
        'gem',
        0xfbd580,
        0,
        person ? 2.36 : p.costume === 'salt' ? 2.43 : p.costume === 'grate' ? 2.67 : 0.83,
        0,
        0.066,
        0.13,
        0.066,
      )
      const glint = halo(base, 0, 0, 0, 0.58, 0x7ceeff)
      glint.material.userData.keep = false
      return {
        base,
        h,
        p,
        person,
        prop,
        star,
        glint,
        shadow: p.key === 'whisper' ? jailer(prop, halo) : null,
      }
    })
  // The chain limit is the same 2.3 m used by peril() in the lion pass.
  const tracks = c === 3 ? group(root) : null
  if (tracks) {
    for (const side of [-1, 1])
      for (let i = 0; i <= 22; i++) {
        const x = 2.3 * side,
          d = 80 + i * 0.5
        const y = ground(c, x, d)
        const link = mesh(tracks, 'ring', brass, x, y + 0.053, -d, 0.063, 0.206, 0.25)
        link.rotation.x = Math.PI / 2
        link.rotation.y = 0.34 * Math.sin(i)
      }
    bake(tracks, 0.46)
  }
  const room = c === 1 ? parlour(root) : null
  let active,
    mode,
    age = 0
  return (s, t, dt, episode, cam) => {
    if (active !== episode?.site || mode !== episode?.mode) {
      active = episode?.site
      mode = episode?.mode
      age = 0
    }
    room?.(null)
    if (tracks) tracks.visible = s.memories.tether !== undefined
    age += dt
    for (const { base, h, p, person, prop, star, glint, shadow } of entries) {
      const focus = p === active
      base.position.y = h + (focus && p.c === 1 ? 2.55 : 0)
      base.visible = availableStop(s, p) && !s.battle && (!episode || focus)
      if (!base.visible) continue
      const dx = s.x - p.x,
        dz = p.d - s.d
      const yaw = Math.atan2(dx, dz)
      const close = Math.hypot(dx, dz) < 12
      if (shadow) {
        shadow(t, focus ? age : null)
        prop.rotation.y = focus ? yaw : 0
      }
      const recalled =
        used(s, p) &&
        ['talkative', 'ignorance', 'obstinate', 'farewell', 'heart', 'mistrust', 'byends'].includes(p.key)
      if (person) {
        person.visible = prop.visible = focus || !recalled
        person.position.set(0, 0, 0)
        prop.rotation.z = 0
        prop.position.set(0, 0, 0)
        person.rotation.y = prop.rotation.y = close ? yaw : Math.sin(t * 0.53 + p.id) * 0.51
        if (close)
          person.userData.pose(
            t + p.id,
            0,
            0,
            0,
            0,
            focus && episode.mode === 'meet' ? episode.line : false,
            { voice: focus && episode.mode === 'meet' ? episode.voice : null },
          )
      }
      glint.visible = star.visible = (!used(s, p) || recalled) && !episode && Math.hypot(dx, dz) < 28
      if (recalled) star.position.y = 0.94
      glint.position.y = star.position.y + 0.1 * Math.sin(t * 3 + p.id)
      star.rotation.y = t * 2
      if (!focus) continue
      if (recalled && mode === 'after' && ['obstinate', 'mistrust', 'farewell', 'heart'].includes(p.key)) {
        const pace = p.key === 'mistrust' ? 2.9 : 1.39
        const walk = Math.max(0, age - 0.24)
        const heading = yaw + Math.PI + 0.17
        person.rotation.y = yaw + Math.min(1, age * 2.3) * (Math.PI + 0.17)
        person.position.set(Math.sin(heading) * walk * pace, 0, Math.cos(heading) * walk * pace)
        person.visible = walk < 4
        person.userData.pose(t * pace, 0.93)
      }
      const domestic = p.costume === 'jug' || p.costume === 'broom'
      if (domestic) {
        room(base, yaw, t, age, p.costume === 'jug', mode === 'after', prop)
        if (mode === 'after') {
          const reach = cam.aspect < 1 ? 2.6 : 3.7
          const side = p.costume === 'jug' ? -0.35 : 0.3
          cam.position.set(
            p.x + Math.sin(yaw) * reach,
            base.position.y + 1.37,
            -p.d + Math.cos(yaw) * reach,
          )
          cam.fov = cam.aspect < 1 ? 56 : 49
          cam.lookAt(
            p.x + side * Math.cos(yaw),
            base.position.y + (cam.aspect < 1 ? 0.59 : 0.4),
            -p.d - side * Math.sin(yaw),
          )
          cam.updateProjectionMatrix()
          continue
        }
      }
      const low = ['bones', 'prints', 'chain'].includes(p.costume)
      const v = person ? 1.65 * person.scale.y : low ? 0.06 : shadow ? 1.63 : 1.32
      const a = yaw + 0.22 - 0.12 * Math.min(age / 2, 1)
      const dist = (person ? 1.32 : 2.37) + (cam.aspect < 1 ? 0.32 : 0) + 0.17 * Math.exp(-age * 2)
      if (person && recalled && mode === 'after') {
        const range = dist + Math.min(1, age * 1.2)
        cam.position.set(p.x + Math.sin(a) * range, base.position.y + 1.54, -p.d + Math.cos(a) * range)
        cam.fov = cam.aspect < 1 ? 58 : 43
        cam.lookAt(p.x, base.position.y + 1.12, -p.d)
        cam.updateProjectionMatrix()
        continue
      }
      cam.position.set(
        p.x + Math.sin(a) * dist,
        base.position.y + v + (low ? 1.61 : 0.035),
        -p.d + Math.cos(a) * dist,
      )
      cam.fov = cam.aspect < 1 ? 52 : 37
      cam.lookAt(p.x, base.position.y + v - (person ? 0.19 : 0.36), -p.d)
      cam.updateProjectionMatrix()
    }
  }
}
