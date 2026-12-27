// Each moving assembly shares a local origin. Build the small parts once,
// upload only transforms while driving, and sample the same time on replay.
function movingBatch(root, model, count, name) {
  mergeCarParts(model);
  const mesh = new Gs(model.children[0].geometry, model.children[0].material, count);
  mesh.name = name;
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(_c);
  root.add(mesh);
  return mesh;
}

function balloonFlight(root) {
  const fabric = new go({ shininess: 6, specular: 0x222022 });
  fabric.userData.tour = true;
  balloonFabric(fabric);
  const canopy = new Gs(new df(1, 30, 14), fabric, 16);
  canopy.name = "envelopes";
  canopy.frustumCulled = false;
  canopy.instanceMatrix.setUsage(_c);
  root.add(canopy);
  const frame = new Ze(),
    rig = new ne();
  ys(frame, new wf(1.16, 0.92, 1.37, 8), 0xba7444, ae, 0, -10.72);
  for (const y of [-10.09, -11.34]) ys(frame, new wf(1.18, 1.18, 0.15, 8), 0x523526, ae, 0, y);
  for (const sign of [-1, 1]) {
    for (const d of [-1, 1]) {
      const bar = Se(frame, sign * 1.13, -9, d * 1.13, 0.076, 2.73, 0.076, 0x38291b);
      bar.rotation.set(0.29 * d, 0, -sign * 0.29);
    }
    ys(frame, new wf(0.07, 0.25, 1.11, 6), 0xffb64f, ae, sign * 0.31, -8.68);
  }
  const baskets = movingBatch(root, frame, 16, "baskets");
  const seeds = [],
    colors = [],
    bounds = { center: rig.position, radius: 11.8 };
  for (let i = 0; i < 16; i++) {
    const z = i ? -180 + ((i * 131) % 310) : -104;
    seeds.push([
      i ? -85 + ((i * 73) % 340) : -17,
      (i ? 26 + ((i * 17) % 46) : 21) + heightAt(z),
      z,
      i * 2.39,
    ]);
    colors.push(new hA([0xd1391a, 0xf1a528, 0x277d9b, 0x972c59, 0x385ca9][i % 5]));
  }
  return (time, main, mirror) => {
    let visible = 0;
    for (let i = 0; i < 16; i++) {
      const [x, y, z, p] = seeds[i],
        phase = p + time * (0.076 + 0.004 * (i % 4));
      // Buoyancy lags the burner. Wind carries the complete rig laterally.
      const wind = Math.sin(time * 0.044 + p);
      rig.position.set(
        x + wind * 13,
        y + 7.6 * Math.sin(phase) + 1.35 * Math.sin(phase * 1.7),
        z + 6 * Math.sin(phase * 0.63),
      );
      if (!main.intersectsSphere(bounds) && !mirror?.intersectsSphere(bounds)) continue;
      rig.rotation.set(0.027 * Math.sin(phase * 2), p + wind * 0.21, Math.cos(phase) * 0.044);
      rig.scale.setScalar(1);
      rig.updateMatrix();
      baskets.setMatrixAt(visible, rig.matrix);
      rig.scale.set(7, 9, 7);
      rig.updateMatrix();
      canopy.setColorAt(visible, colors[i]);
      canopy.setMatrixAt(visible++, rig.matrix);
    }
    canopy.count = baskets.count = visible;
    if (!visible) return;
    canopy.instanceColor.needsUpdate = true;
    canopy.instanceMatrix.needsUpdate = baskets.instanceMatrix.needsUpdate = true;
  };
}

function mountainLift(root, part) {
  const span = 42,
    radius = 3,
    end = span * 4,
    center = -27;
  const anchors = Array.from({ length: 5 }, (_, i) => heightAt(-span * i) + 22);
  function height(d) {
    const j = Math.min(3, Math.floor(d / span)),
      t = d / span - j;
    return anchors[j] + (anchors[j + 1] - anchors[j]) * t - 3.2 * t * (1 - t);
  }
  for (let n = 0; n <= 4; n++) {
    const z = -n * span;
    part("shaft", center, 10.8, z, 0.44, 21.6, 0.44, 0x506174);
    part("box", center, 0.86, z, 3.2, 2.8, 3.2, 0x90939a);
    part("box", center, 21.5, z, 7.6, 0.48, 0.6, 0x435365);
    for (const side of [-1, 1]) {
      part("box", center + side * 1.4, 20, z, 0.24, 4.14, 0.24, 0x26374c, 0, -side * 0.77);
      part("box", center + side * radius, 21.83, z, 0.54, 0.32, 2.1, 0x1b2937);
    }
    if (n === 0 || n === 4) {
      part("shaft", center, 22, z, 3, 0.45, 3, 0x2e3947);
      part("box", center, 24, z, 10, 0.52, 8, 0x435366);
      part("box", center, 24.36, z, 10.2, 0.23, 8.1, 0xd7edff);
    }
  }
  // Sag and cabin suspension points follow exactly the same cable.
  for (let i = 0; i < 32; i++) {
    const a = (i * span) / 8,
      b = a + span / 8,
      z = -(a + b) / 2,
      pitch = Math.atan2(height(b) - height(a), b - a);
    for (const side of [-1, 1])
      part(
        "box",
        center + side * radius,
        (height(a) + height(b)) / 2 - heightAt(z),
        z,
        0.085,
        0.085,
        (b - a) / Math.cos(pitch) + 0.02,
        0x162735,
        0,
        0,
        pitch,
      );
  }
  const shell = new Ze(),
    stub = new ne(),
    dark = 0x182636;
  // Octagonal wraparound glazing with a weather lip, paired doors and cable grip.
  for (const [y, top, base, h, tint] of [
    [-5.06, 1.63, 1.23, 0.48, dark],
    [-4.53, 1.92, 1.63, 0.72, 0xd53b25],
    [-4.11, 1.94, 1.94, 0.15, 0xffcb7a],
    [-3.38, 1.72, 1.93, 1.34, 0x163854],
    [-2.51, 1.66, 1.76, 0.4, 0x4584a0],
    [-2.23, 1.56, 1.86, 0.27, 0xf4f6ff],
  ])
    ys(shell, new wf(top, base, h, 8), tint, ae, 0, y).rotation.y = Math.PI / 8;
  for (let i = 0; i < 8; i++) {
    const t = ((i + 0.5) * Math.PI) / 4;
    Se(shell, 1.82 * Math.cos(t), -3.23, 1.82 * Math.sin(t), 0.092, 1.91, 0.092, dark, ae, -t).rotation.z =
      0.116;
  }
  for (const s of [-1, 1]) {
    Se(shell, s * 1.67, -3.39, 0, 0.14, 1.71, 0.1, dark).rotation.z = s * 0.11;
    Se(shell, s * 0.83, -1.56, 0, 0.16, 1.42, 0.16, 0x425064).rotation.z = s * 0.57;
  }
  Se(shell, 0, -1.04, 0, 1.24, 0.26, 0.23, dark);
  Se(shell, 0, -0.51, 0, 0.2, 1.1, 0.24, 0x637786);
  Se(shell, 0, 0, 0, 0.31, 0.29, 1.13, dark);
  const cars = movingBatch(root, shell, 7, "lift");
  const arc = Math.PI * radius,
    loop = 2 * (end + arc);
  const capacity = cars.count,
    bounds = { center: stub.position, radius: 5.8 };
  return (time, main, mirror) => {
    let visible = 0;
    for (let j = 0; j < capacity; j++) {
      const distance = (time * 5.2 + ((j + 0.41) * loop) / capacity) % loop;
      const out = distance < end + arc,
        d = distance % (end + arc);
      const angle = Math.max(0, d - end) / radius;
      const along = out ? Math.min(d, end) : end - Math.min(d, end);
      stub.position.set(
        center + (out ? 1 : -1) * radius * Math.cos(angle),
        height(along),
        -along + (out ? -1 : 1) * radius * Math.sin(angle),
      );
      if (!main.intersectsSphere(bounds) && !mirror?.intersectsSphere(bounds)) continue;
      stub.rotation.set(
        0.024 * Math.sin(time + j),
        angle + (out ? 0 : Math.PI),
        0.043 * Math.cos(1.16 * time + j),
      );
      stub.updateMatrix();
      cars.setMatrixAt(visible++, stub.matrix);
    }
    cars.count = visible;
    if (visible) cars.instanceMatrix.needsUpdate = true;
  };
}

// Swept wings use tapered root/tip sections. The fuselage and engine
// nacelles share one welded profile builder, with the nose facing -Z.
function airliner(root, jetPosition) {
  const body = new Ze(),
    gear = new Ze(),
    plane = new Ze();
  plane.name = "jet";
  const metal = 0xc8d8e1,
    navy = 0x112b43,
    red = 0xbd1e31;
  function shell(x, y, rings, tint) {
    const positions = [],
      index = [],
      sides = 20;
    for (const [z, r, offset = 0] of rings) {
      for (let j = 0; j < sides; j++) {
        const t = (j * Math.PI * 2) / sides;
        positions.push(r * Math.cos(t), r * Math.sin(t) + offset, z);
      }
    }
    for (let k = 0; k < rings.length - 1; k++)
      for (let i = 0; i < sides; i++) {
        const a = k * sides + i,
          b = k * sides + ((i + 1) % sides);
        index.push(a, b, a + sides, b, b + sides, a + sides);
      }
    const mesh = new ke();
    mesh.setAttribute("position", new Ee(new Float32Array(positions), 3));
    mesh.setIndex(index);
    mesh.computeVertexNormals();
    ys(body, mesh, tint, ae, x, y, 0);
  }
  shell(
    0,
    0,
    [
      [-19, 0.015, -0.5],
      [-18.67, 0.71, -0.47],
      [-17.4, 1.4, -0.27],
      [-15.8, 1.89],
      [-13, 2.04],
      [10, 2.04],
      [13, 1.76, 0.2],
      [16, 1.02, 0.71],
      [19, 0.1, 1.22],
    ],
    0xf4f5f7,
  );
  function foil(sign, start, span, rootY, tipY, z, sweep, base, tip, thickness, color) {
    const shape = new hn(),
      pos = shape.attributes.position;
    for (let j = 0; j < pos.count; j++) {
      const out = sign * pos.getX(j) > 0;
      pos.setXYZ(
        j,
        sign * (start + (out ? span : 0)),
        (out ? tipY : rootY) + pos.getY(j) * thickness * (out ? 0.38 : 1),
        z + (out ? sweep : 0) + pos.getZ(j) * (out ? tip : base),
      );
    }
    shape.computeVertexNormals();
    ys(body, shape, color, ae);
  }
  for (const sign of [-1, 1]) {
    const x = sign * 6;
    foil(sign, 1, 17, -0.62, 0.98, 1.1, 6.1, 6.6, 1.48, 0.54, metal);
    foil(sign, 17.94, 0.82, 0.97, 2.67, 7.2, 0.61, 1.52, 0.51, 0.17, red);
    foil(sign, 0.42, 6.98, 1.01, 1.39, 14.71, 3.1, 3.74, 0.97, 0.21, metal);
    Se(body, x, -0.99, -0.35, 0.32, 1.16, 3.26, navy).rotation.x = -0.29;
    shell(
      x,
      -1.72,
      [
        [-3.6, 1.01],
        [-3.42, 1.2],
        [-2.97, 1.29],
        [-0.49, 1.16],
        [0.44, 0.81],
      ],
      navy,
    );
    shell(
      x,
      -1.72,
      [
        [-3.49, 0.91],
        [-3.65, 1.04],
        [-3.49, 1.2],
      ],
      metal,
    );
    for (const z of [-3.41, 0.48])
      ys(body, new wf(0.91, 0.91, 0.12, 18), 0x101622, ae, x, -1.72, z).rotation.x = Math.PI / 2;
    ys(body, new df(0.35, 8, 5), 0x657887, ae, x, -1.72, -3.49);
    Se(body, sign * 18, 0.99, 7.12, 0.27, 0.18, 0.45, sign === 1 ? 0x36ffba : 0xff3531, Ce);
    Se(body, sign * 1.97, -0.28, -1, 0.14, 0.46, 24, navy);
    Se(body, sign * 1.96, -0.61, -1, 0.09, 0.14, 23, red);
    Se(body, sign * 0.82, 0.78, -17.02, 1.27, 0.56, 0.32, navy, ae, -sign * 0.56).rotation.x = -0.44;
    for (let j = 0; j < 26; j++) Se(body, sign * 2.019, 0.37, j * 0.835 - 11, 0.09, 0.39, 0.255, navy);
    for (const z of [-12, 11]) Se(body, sign * 2, 0.12, z, 0.13, 1.82, 0.81, 0x97a3aa);
    for (const z of [-11, 2]) {
      const u = sign * (z < 0 ? 0.21 : 3.19);
      Se(gear, u, -2.1, z, 0.17, 2.86, 0.2, 0x8295a6);
      ys(gear, new wf(0.56, 0.56, 0.39, 12), 0x141b27, ae, u, -3.44, z).rotation.z = Math.PI / 2;
    }
  }
  Se(body, 0, 3.92, 15, 0.47, 6.13, 3.84, red).rotation.x = 0.47;
  Se(body, 0, 5.32, 15.8, 0.52, 0.6, 3.9, 0xffffff).rotation.x = 0.71;
  Se(body, 0, 6.95, 16.36, 0.38, 0.18, 0.37, 0xff2636, Ce);
  mergeCarParts(body);
  mergeCarParts(gear);
  plane.add(body, gear);
  root.add(plane);
  if (!jetPosition) return plane;
  return (t) => {
    const run = t % 47,
      climb = Math.max(0, run - 9);
    plane.position.set(39, 4 + climb * climb * 0.32, 165 - run * (8 + run * 0.82));
    jetPosition.copy(plane.position);
    plane.rotation.x = ba.smoothstep(run, 8.17, 11.4) * 0.244;
    gear.visible = run < 14;
    gear.position.y = ba.smoothstep(run, 11, 14) * 3.38;
    plane.visible = run < 31;
  };
}

function airportTower(part, x, z) {
  const dark = 0x26394c;
  for (const [y, r, h, c] of [
    [1, 7, 2, dark],
    [12, 3.58, 22, 0xcbd6d5],
    [22, 5.1, 2.2, dark],
    [23.5, 7.3, 0.99, 0xbecfd7],
    [24.16, 7.8, 0.32, dark],
    [25.87, 6.88, 3.2, 0x265673],
    [27.6, 7.9, 0.68, 0xf7eee2],
    [28.51, 4.67, 1.19, dark],
    [30, 0.13, 5, 0xe0b586],
  ])
    part("shaft", x, y, z, r, h, r, c);
  for (let i = 0; i < 12; i++) {
    const t = ((i + 0.5) * Math.PI) / 6;
    const at = (r, y, w, h, d, c, lit = false) =>
      part(lit ? "lit" : "box", x + Math.sin(t) * r, y, z + Math.cos(t) * r, w, h, d, c, t);
    at(3.47, 12, 0.43, 20, 0.32, dark);
    at(6.69, 25.88, 3.45, 2.19, 0.17, i % 3 === 0 ? 0x4d91aa : 0x346483);
    at(6.85, 26.92, 3.55, 0.16, 0.14, 0xffd98a, true);
    at(7.13, 24.6, 3.81, 0.076, 0.1, 0xa1b4c9);
    at(7.17, 24.27, 0.08, 0.75, 0.1, dark);
  }
  part("orb", x + 2.94, 29.73, z, 1.46, 1.44, 1.46, 0xf5eed9);
  part("lit", x, 32.58, z, 0.29, 0.3, 0.29, 0xff3211);
}
