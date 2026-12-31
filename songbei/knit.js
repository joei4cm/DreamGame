import * as T from 'three'

// Shaped to the scanned visitor's hairline (the head centre is 6cm
// forward of the origin). Share the neck transform with the scan.
export function capForDriver() {
  const profile = [
    [0.062, -0.014],
    [0.088, -0.014],
    [0.102, -0.012],
    [0.108, -0.006],
    [0.109, 0.021],
    [0.106, 0.033],
    [0.103, 0.037],
    [0.098, 0.038],
    [0.099, 0.063],
    [0.093, 0.081],
    [0.081, 0.098],
    [0.058, 0.111],
    [0.034, 0.117],
    [0.009, 0.119],
    [0, 0.116],
  ]
  const geo = new T.LatheGeometry(
    profile.map((p) => new T.Vector2(...p)),
    144,
  )
  const pos = geo.attributes.position,
    uv = geo.attributes.uv
  const colors = []
  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i),
      v = uv.getY(i)
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i) * 1.29
    const roll = v < 0.5
    const warp = Math.sin(u * 36 * Math.PI + v * 5)
    const k = 1 + Math.sin(96 * Math.PI * u) * 0.008 + warp * 0.016
    pos.setXYZ(i, x * k - 0.012 * v + 0.006, 1.692 + y + z * 0.252 + 0.0025 * warp, z * k + 0.063)
    const tone = roll ? 0.85 + 0.125 * warp : 1
    colors.push(0.05 * tone, 0.076 * tone, 0.102 * tone)
  }
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.computeVertexNormals()
  const m = new T.MeshStandardMaterial({ roughness: 0.95, vertexColors: true })
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec2 knit;\n' +
      s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nknit=uv;')
    s.fragmentShader =
      'varying vec2 knit;\n' +
      s.fragmentShader.replace(
        '#include <color_fragment>',
        `
    #include <color_fragment>
    float w=knit.x*6.283185;
    float rows=knit.y*213.;
    float ridge=sin(w*96.+.31*cos(rows));
    float rib=1.-smoothstep(.002,.009,fwidth(knit.x));
    diffuseColor.rgb*=1.+rib*(.19*ridge+.13*cos(w*48.)+.14*cos(rows+ridge));
    float hem=smoothstep(.210,.215,knit.y)*(1.-smoothstep(.238,.245,knit.y));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.188,.057),hem*.88);
  `,
      )
  }
  return { geo, m }
}
