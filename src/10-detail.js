// Body coordinates in metres, nose toward -Z. Small fittings are batched
// with their parent panels so suspension and aftermarket stance stay aligned.
function fittings(id, spec) {
  const group = new Ze(),
    classic = id === 4,
    trim = 0x18202b,
    alloy = 0x91a4b4;
  const box = (...args) => Se(group, ...args);
  for (const side of [-1, 1]) {
    const x = side * (classic ? 1.008 : 1.026);
    // Recessed door edges, polished striker and sill return.
    for (const z of [-0.91, classic ? 0.96 : 0.84]) {
      const seam = box(x, 0.644, z, 0.017, 0.55, 0.011, trim);
      seam.rotation.x = z < 0 ? -0.14 : 0.21;
      seam.rotation.z = side * (classic ? 0.032 : 0.083);
    }
    box(x, 0.361, 0, 0.029, 0.038, 1.83, trim);
    box(x, 0.39, 0, 0.021, 0.009, 1.82, alloy);
    if (classic) {
      box(side * 0.562, 0.957, 2.22, 0.61, 0.013, 0.022, alloy);
      for (let j = 0; j < 10; j++)
        box(side * (0.36 + j * 0.061), 0.754, 2.273, 0.008, 0.206, 0.009, 0x5b1722);
      for (let j = 0; j < 8; j++)
        box(side * (0.41 + j * 0.066), 0.764, -2.258, 0.011, 0.204, 0.009, 0x98978a);
      box(side * 0.708, 1.039, 1.944, 0.088, 0.026, 0.034, trim);
      box(side * 0.553, 0.56, 2.281, 0.76, 0.014, 0.026, trim);
      box(side * 0.86, 0.339, 2.26, 0.17, 0.048, 0.028, 0xc43c26);
    } else {
      box(x, 0.876, 0.59, 0.045, 0.049, 0.24, trim);
      box(x * 1.012, 0.891, 0.59, 0.034, 0.016, 0.19, alloy);
      for (let j = 0; j < 4; j++)
        box(side * (0.35 + j * 0.116), 0.207, 2.215, 0.018, 0.134, 0.264, trim).rotation.x = 0.18;
    }
    // Double-walled heat-blued rolled exhaust tips.
    for (const center of spec.exhaust === 0 ? [0.695, 0.887] : spec.exhaust === 1 ? [0.792] : [0.111]) {
      ys(group, new hs(0.092, 0.009, 5, 20), 0xb1c0d0, ae, center * side, 0.275, 2.353);
      ys(group, new hs(0.08, 0.006, 4, 20), 0x4e4b69, ae, center * side, 0.275, 2.351);
    }
  }
  const z = classic ? 2.267 : 2.251,
    y = classic ? 0.729 : 0.46;
  box(0, y, z - 0.013, 0.599, 0.155, 0.022, trim);
  for (const x of [-0.236, 0.236]) box(x, y + 0.049, z + 0.002, 0.009, 0.009, 0.004, 0x46505c);
  mergeCarParts(group);
  return group;
}
// Cheap silhouette keeps model-specific rake, paint, shoulder height and wing.
// Used in the mirror and for the last few dozen pixels on the horizon.
function distantBody(id, spec, bot) {
  const body = new Ze(),
    roof = [1.38, 1.53, 1.43, 1.25, 1.59, 1.36, 1.49, 1.54, 1.59,1.43,1.52][id];
  const belt = id === 4 ? 1.03 : 0.91,
    frame = new hn();
  const p = frame.attributes.position;
  for (let j = 0; j < p.count; j++) {
    const top = p.getY(j) > 0;
    p.setXYZ(j, p.getX(j) * (top ? 1.55 : 1.93), top ? roof : belt, p.getZ(j) * (top ? 1.45 : 2.98) + 0.14);
  }
  ys(body, frame, 0x283248, Ce);
  const tint = bot ? new hA(spec.color).multiplyScalar(0.61) : 0x161928;
  Se(body, 0, (belt + 0.21) / 2, 0, 2.06, belt - 0.21, 4.45, tint, Ce);
  Se(body, 0, roof, 0.14, 1.57, 0.046, 1.46, tint, Ce);
  Se(body, 0, 0.26, 0, 1.96, 0.25, 4.42, 0x0c1020, Ce);
  if (spec.wing) Se(body, 0, 1.165, 2, 2.14, 0.072, 0.26, 0x202332, Ce);
  for (const side of [-1, 1]) {
    if (bot) {
      Se(body, side * 0.66, 0.708, 2.23, 0.625, 0.125, 0.064, 0xff1931, Ce);
      Se(body, side * 0.71, 0.655, -2.23, 0.53, 0.116, 0.067, 0xe1f1ff, Ce);
    }
    for (const axle of [-1.44, 1.44]) Se(body, side * 0.94, 0.36, axle, 0.26, 0.72, 0.7, 0x121322, Ce);
  }
  mergeCarParts(body);
  return body;
}

// One instanced draw anchors nearby opponents on both flat and graded roads.
function fleetShadows(scene) {
  const mesh = new Gs(
    new it(3.95, 6.45).rotateX(-Math.PI / 2),
    new Dt({
      depthWrite: false,
      transparent: true,
      vertexShader: `varying vec2 point;void main(){
      point=position.xz;
      gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
    }`,
      fragmentShader: `varying vec2 point;void main(){
      vec2 q=max(vec2(0.),abs(point)-vec2(.78,1.81));
      float edge=1.-smoothstep(.07,1.16,length(q));
      gl_FragColor=vec4(.0015,.002,.007,.86*edge*edge);
    }`,
    }),
    14,
  );
  mesh.layers.set(1);
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(_c);
  scene.add(mesh);
  const anchor = new ne();
  return (cars) => {
    mesh.count = 0;
    for (const car of cars) {
      if (!car.visible || car.userData.lod === 3) continue;
      anchor.position.copy(car.position);
      anchor.position.y += 0.047;
      anchor.rotation.copy(car.rotation);
      anchor.scale.copy(car.scale);
      anchor.updateMatrix();
      mesh.setMatrixAt(mesh.count++, anchor.matrix);
    }
    mesh.visible = mesh.count > 0;
    if (mesh.visible) mesh.instanceMatrix.needsUpdate = true;
  };
}
