// Vehicle records are plain save data. Torque is expressed as wheel thrust per
// unit mass; rack, wheelbase and spring rates define each body's handling.
const sedan = {
  name: '松北小轿车',
  speed: 19,
  thrust: 11.8,
  grip: 1,
  brakes: 31,
  wheelbase: 2.802,
  response: 14,
  roll: 1,
  note: 1,
  load: 0,
}
export const vehicles = {
  sedan,
  wagon: { ...sedan, name: '枣红旅行车', speed: 18, thrust: 10.7, response: 10, load: 4, roll: 1.12 },
  coupe: {
    ...sedan,
    name: '白桦双门跑车',
    speed: 26,
    thrust: 14.8,
    grip: 1.13,
    brakes: 35,
    wheelbase: 2.55,
    response: 17,
    roll: 0.73,
    note: 1.28,
  },
  van: {
    ...sedan,
    name: '松花江面包车',
    speed: 16,
    thrust: 8.9,
    grip: 0.91,
    brakes: 25,
    wheelbase: 2.57,
    response: 8,
    roll: 1.53,
    note: 0.86,
    load: 4,
  },
  pickup: {
    ...sedan,
    name: '林场皮卡',
    speed: 18,
    thrust: 9.6,
    grip: 0.93,
    brakes: 27,
    wheelbase: 2.96,
    response: 9,
    roll: 1.34,
    note: 0.68,
    load: 6,
  },
}
const paints = [
  ['van', 0xe4d8bd],
  ['sedan', 0x294655],
  ['pickup', 0x315e4b],
  ['coupe', 0xb53229],
  ['sedan', 0x83292c],
  ['pickup', 0x39547b],
  ['van', 0x659da8],
  ['coupe', 0xf2c048],
]
export function identityFor(i, serial = i) {
  const [style, color] = paints[i % paints.length]
  return { style, color, plate: '松 A·' + (1000 + ((serial * 721 + 646) % 9000)), condition: 100 }
}
export function spec(g) {
  return vehicles[g?.car?.style] || (g?.block?.car === 1 ? vehicles.wagon : sedan)
}
export function rideName(g, car = g.car) {
  if (car.style && car.own == null) return vehicles[car.style]?.name || sedan.name
  const code = car.own ?? g.block?.car
  return code === 1 ? vehicles.wagon.name : code === 2 ? '松蓝轿车' : g.role === 0 ? '警车' : '出租车'
}
export function bodyOf(car) {
  return { x: car.x, z: car.z, angle: car.angle ?? 0 }
}
// Once caught, the last personally owned car is still where the player
// left it. Restore its exact condition, not that of the impounded vehicle.
export function impound(g) {
  if (!g.car.stolen) return false
  const i = g.parked?.findIndex((p) => p.own === g.block.car) ?? -1
  if (i < 0) return false
  const [original] = g.parked.splice(i, 1)
  g.car = bodyOf(original)
  g.condition = original.condition
  g.block.garage[g.block.car] = g.condition
  return true
}
