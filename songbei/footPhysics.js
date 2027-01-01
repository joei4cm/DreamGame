// The town owns X/Z navigation and valid street coordinates. Integrate each
// manual step in a local inertial frame so saving, teleports and swapping
// actors cannot leave a second invisible player behind in the physics world.
import { physicsEngine } from './physics.js'

const middle = 0.88
const gravity = 19.4
let solver
function build(R) {
  const world = new R.World({ x: 0, y: -gravity, z: 0 })
  world.createCollider(R.ColliderDesc.cuboid(5, 0.1, 5).setTranslation(0, -0.1, 0).setFriction(0))
  const body = world.createRigidBody(
    R.RigidBodyDesc.dynamic().setTranslation(0, middle, 0).lockRotations().setCanSleep(false),
  )
  const shell = world.createCollider(
    R.ColliderDesc.capsule(0.53, 0.35).setMass(75).setFriction(0).setRestitution(0),
    body,
  )
  return { world, body, shell }
}

export function footStep(m, ax, az, jump, h) {
  const R = physicsEngine()
  if (!R || h <= 0) return false
  if (!(jump || m.height || m.vertical || ax || az || m.vx || m.vz)) {
    // The previous displacement may have been rejected by a wall.
    m.travelX = m.travelZ = 0
    return true
  }
  const { world, body, shell } = solver ??= build(R)
  const lifted = !!(m.height || m.vertical || jump)
  body.setTranslation({ x: 0, y: middle + m.height, z: 0 }, true)
  body.setLinvel({ x: m.vx, y: m.vertical, z: m.vz }, true)
  const mass = body.mass()
  body.applyImpulse({ x: mass * ax, y: jump ? mass * 5.94 : 0, z: mass * az }, true)
  world.timestep = h
  world.step()
  const pos = body.translation()
  const v = body.linvel()
  // Return displacement, not a second integration of the final velocity.
  m.vx = Math.abs(v.x) < 1e-5 ? 0 : v.x
  m.vz = Math.abs(v.z) < 1e-5 ? 0 : v.z
  m.travelX = m.vx ? pos.x / h : 0
  m.travelZ = m.vz ? pos.z / h : 0
  if (lifted) {
    const down = Math.max(0, gravity * h - m.vertical)
    if (!jump && down > 0 && (grounded(world, shell) || pos.y <= middle)) {
      m.height = m.vertical = 0
      m.touchdown++
      m.landing = 1
      m.strike = Math.min(1, down / 6)
    } else {
      m.height = Math.max(0, pos.y - middle)
      m.vertical = v.y
    }
  }
  return true
}

function grounded(world, shell) {
  let contact = false
  world.contactPairsWith(shell, other => {
    world.contactPair(shell, other, manifold => {
      if (manifold.numSolverContacts()) contact = true
    })
  })
  return contact
}

// Use velocity lost against a solid surface, not key duration. Tangential
// motion survives a glancing contact. Repeated pressure cannot retrigger it.
export function absorbContact(g, m, elapsed, travelled) {
  const lost = Math.hypot(m.travelX - m.vx, m.travelZ - m.vz)
  if (g.contact && lost > 3.1 && !m.height && !m.brace && travelled < elapsed * lost) {
    m.brace = Math.min(1, (lost - 2.4) / 3.6)
    m.bracedAt = g.time
  }
}
