// Project the local vehicle and the nearest shop into the pavement's own
// fragment pass. Use the mirror ray for highlights, separate from diffuse
// illumination so the streaks follow the camera when it circles the car.
import * as T from 'three'

export function roadLighting(asphalt) {
  const vehicle = { value: new T.Vector4() }
  const lights = { value: new T.Vector4() }
  const windowLight = { value: new T.Vector3() }
  asphalt.userData.lightStreet = (car, light, brake, reverse, condition, shopLamp) => {
    const a = car.angle || 0
    vehicle.value.set(car.x, car.z, Math.sin(a), Math.cos(a))
    lights.value.set(light, brake ? 1 : 0, reverse ? 1 : 0, condition < 70 ? 0 : 1)
    windowLight.value.set(shopLamp.position.x, shopLamp.position.z, shopLamp.intensity / 12)
  }
  return (shader) => {
    Object.assign(shader.uniforms, { vehicle, lightsOnRoad: lights, windowLight })
    shader.vertexShader =
      'varying vec2 roadPoint;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nroadPoint=(modelMatrix*vec4(position,1.)).xz;',
      )
    shader.fragmentShader =
      `
      varying vec2 roadPoint;
      uniform vec4 vehicle, lightsOnRoad;
      uniform vec3 windowLight;
    ` +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      // Long amber shop windows in wet macadam. Keep reflections inside
      // the source-to-eye segment and break them at the snow banks.
      vec2 viewPath = cameraPosition.xz-roadPoint;
      float viewLength = max(.01,length(viewPath));
      vec2 viewDir = viewPath/viewLength;
      vec2 crossDir = vec2(viewDir.y,-viewDir.x);
      float ice = frost*roadMask*(.28+.62*ridge+.5*rut);
      float glaze = max(film,ice)*(1.-.85*snowline);
      float shards = smoothstep(.23,.77,pebble+.27*(ridge-.5));
      vec2 glass = windowLight.xy-roadPoint;
      float glint = dot(glass,crossDir)+.63*(pebble-.5);
      float distanceToGlass = -dot(viewDir,glass);
      float glassWidth = .84+.11*max(distanceToGlass,0.);
      float glassReflection = smoothstep(0.,1.,distanceToGlass)*
        (1.-smoothstep(3.,15.,distanceToGlass))/(1.+4.*glint*glint/(glassWidth*glassWidth));
      outgoingLight += vec3(.56,.248,.076)*windowLight.z*glaze*glassReflection*shards;
      vec2 carDelta = roadPoint-vehicle.xy;
      vec2 rightDir = vec2(vehicle.w,-vehicle.z);
      vec2 carSpace = vec2(dot(carDelta,rightDir),dot(carDelta,vehicle.zw));
      float beamLevel=lightsOnRoad.x;
      if(beamLevel>.002 && abs(carSpace.x)<10. && abs(carSpace.y)<21.){
        float depth = carSpace.y-2.26;
        float reach = max(depth,0.);
        float spread = .49+.24*reach;
        vec2 beam = (carSpace.xx+vec2(1.,-1.)*(.59+.042*reach))/spread;
        vec2 lamps = max(vec2(0.),1.-beam*beam);
        float beamPower = dot(lamps*lamps,vec2(lightsOnRoad.w,1.))*
          smoothstep(.06,2.1,depth)*(1.-smoothstep(1.,18.,depth));
        float reflected = .18+.96*snowline+.53*shards+.4*glaze;
        outgoingLight += vec3(.39,.262,.115)*beamPower*beamLevel*reflected;
        // Tail filament image stretches towards the observer. The white
        // reversing pair illuminates packed snow even at walking speed.
        vec2 axle = carDelta+2.27*vehicle.zw;
        vec2 lateral = dot(axle,crossDir)+vec2(-.63,.63)*dot(rightDir,crossDir);
        float rear = -carSpace.y-2.23;
        float smear = .118+.131*max(rear,0.);
        vec2 diff = (lateral+.18*(pebble-.5))/smear;
        vec2 ribbon = 1./(1.+diff*diff);
        float tailMask = smoothstep(-.05,.33,rear)*(1.-smoothstep(.18,5.8,rear))*
          smoothstep(.09,.7,-dot(viewDir,vehicle.zw))*(1.-smoothstep(2.,6.,abs(carSpace.x)));
        vec3 tailTint=vec3(.93,.027,.008)*(.32+.9*lightsOnRoad.y)+vec3(.52,.49,.37)*lightsOnRoad.z;
        outgoingLight += tailTint*beamLevel*tailMask*dot(ribbon,vec2(1.))*
          (.095+.14*snowline+glaze*(.17+.95*shards));
      }
      #include <opaque_fragment>
      `,
      )
  }
}
