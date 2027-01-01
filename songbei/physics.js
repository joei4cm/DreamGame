// One inlined WASM initialization, shared by the road, pedestrians and freight.
// Synchronous callers keep using their native JS fallback until this resolves.
let ready, engine
export function loadPhysics() {
  return (ready ??= import('@dimforge/rapier3d-compat').then(async (R) => {
    await R.init()
    engine = R
    return R
  }))
}
export const physicsEngine = () => engine

// Start independently of WebGL so switching to the 2D map retains handling.
if (typeof window !== 'undefined') loadPhysics().catch(() => {})
