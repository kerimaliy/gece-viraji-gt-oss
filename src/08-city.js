// A continuous district. Architectural details use the same dual-frustum
// batches as the mountain routes, including the wet-road reflection camera.
function createMetro(root, glow) {
  const district = new Ze(),
    { part, flush } = sceneryKit(district);
  root.add(district, cityArcades(), overheadLines());
  const ink = 0x202639,
    gold = 0xffb657,
    aqua = 0x4ff7ee,
    rose = 0xff497d;
  for (let i = -2; i < 2; i++)
    for (let j = -2; j < 2; j++) {
      const x = i * 100 + 50,
        z = j * 100 + 50,
        accent = [aqua, gold, rose, 0x929bff][(i + 2 * j + 8) % 4];
      for (const side of [-1, 1])
        for (const k of [-24, 0, 24]) {
          const u = x + side * 36.7;
          part("box", u, 0.63, z + k, 0.54, 0.84, 0.54, ink);
          part("lit", u, 0.93, z + k, 0.55, 0.083, 0.55, gold);
          part("box", x + k, 1.05, z + side * 37, 0.31, 1.87, 0.31, ink);
          part("lit", x + k, 1.8, z + side * 37, 0.33, 0.16, 0.33, accent);
        }
      part("box", x, 0.14, z, 76, 0.28, 76, 0x737d92);
      part("lit", x, 0.25, z, 76.1, 0.085, 76.1, accent);
      part("box", x, 1.88, z, 70, 3.3, 70, ink);
      part("lit", x, 3.45, z, 70.5, 0.13, 70.5, accent);
      part("box", x, 3.8, z, 71, 0.48, 71, 0x475166);
      for (const side of [-1, 1]) {
        part("box", x + 35.1 * side, 5.1, z - 18 * side, 0.22, 1.5, 10.25, ink);
        part("box", x + 18 * side, 5.1, z + 35.1 * side, 10.25, 1.5, 0.22, ink);
      }
      for (const s of [-1, 1])
        for (let k = -30; k <= 30; k += 6) {
          part("lit", x + 35.02 * s, 1.99, z + k, 0.08, 1.75, 4.7, k % 4 ? 0x335478 : 0xb27448);
          part("lit", x + k, 1.99, z + 35.02 * s, 4.7, 1.75, 0.08, k % 4 ? 0x224264 : 0xb27448);
          part("box", x + 35.1 * s, 1.99, z + k, 0.19, 2, 0.13, ink);
          part("box", x + k, 1.99, z + 35.1 * s, 0.13, 2, 0.19, ink);
        }
      for (const a of [-1, 1])
        for (const b of [-1, 1]) {
          const u = x + 17 * a,
            v = z + 17 * b;
          const h =
            i === 1 && j < 0
              ? 6
              : i === -1 && j === 1
                ? 11
                : 10 +
                  Math.floor((0.5 + 0.5 * Math.sin(73 * u + 83 * v)) * (i === -2 ? 13 : i > 0 ? 82 : 41));
          part("facade", u, h / 2 + 4, v, 30, h, 29, i === -2 ? 0xd9b792 : 0x496281);
          if (h > 21) {
            const ledges = Math.floor(h / 17);
            for (let level = 0; level < ledges; level++) {
              const floor = 9 + level * 17;
              part("box", u, floor, v, 30.64, 0.69, 29.62, 0x203751);
              part("lit", u, floor + 0.31, v, 30.69, 0.108, 29.67, accent);
            }
            for (const side of [-1, 1])
              for (const end of [-1,1]) part("box",u+14.5*side,h*.5+4,v+14.1*end,1.46,h+.7,1.44,0x374b63);
          }
          part("box", u, h + 4.3, v, 30.5, 0.7, 29.5, ink);
          part("box", u, h + 6, v, 15, 3, 11, 0x455267);
          if (h > 28) {
            part("lit", u, h + 3.9, v, 30.2, 0.32, 29.2, accent);
            part("shaft", u, h + 10, v, 0.14, 7, 0.14, ink);
            part("lit", u, h + 13.5, v, 0.34, 0.48, 0.34, rose);
          }
        }
    }
  const lights = [];
  for (let k = -200; k <= 200; k += 100)
    for (let j = -150; j <= 150; j += 100) {
      for (const s of [-1, 1])
        for (const turn of [0, 1]) {
          const x = turn ? j : k + s * 11.7,
            z = turn ? k + s * 11.7 : j;
          part("shaft", x, 3.5, z, 0.12, 7, 0.12, ink);
          part("box", x - s * (1 - turn), 7, z - s * turn, turn ? 0.38 : 2.5, 0.21, turn ? 2.5 : 0.38, ink);
          const u = x - 1.8 * s * (1 - turn),
            v = z - 1.8 * s * turn;
          part("lit", u, 6.88, v, turn ? 0.32 : 0.95, 0.08, turn ? 0.95 : 0.32, 0xfff5c9);
          lights.push([u, v]);
        }
    }
  const halos = new Gs(
    new it(4, 4),
    new Ve({
      map: glow,
      blending: Pn,
      depthWrite: false,
      transparent: true,
      side: ct,
      opacity: 0.33,
      color: 0xffd9a1,
    }),
    lights.length * 2,
  );
  const pivot = new ne();
  lights.forEach(([x, z], i) => {
    pivot.position.set(x, 6.8, z);
    for (let k = 0; k < 2; k++) {
      pivot.rotation.y = (k * Math.PI) / 2;
      pivot.updateMatrix();
      halos.setMatrixAt(2 * i + k, pivot.matrix);
    }
  });
  district.add(halos);
  for (const s of [-1, 1])
    for (const turn of [0, 1]) {
      const x = turn ? 0 : 212 * s,
        z = turn ? 212 * s : 0;
      part("box", x, 0.39, z, turn ? 425 : 0.7, 0.78, turn ? 0.7 : 425, ink);
      part("lit", x, 0.8, z, turn ? 425 : 0.71, 0.09, turn ? 0.71 : 425, s === 1 ? gold : aqua);
    }
  // Coastal road and suspension bridge across the strait.
  part("box", -280, 13, 0, 12, 1, 520, ink);
  for (const s of [-1, 1]) {
    part("lit", -280 + 6 * s, 13.7, 0, 0.25, 0.25, 520, gold);
    for (const k of [-85, 85]) {
      part("box", -280 + 5 * s, 24, k, 2, 58, 3, 0x6f3440);
      part("box", -280, 49, k, 12, 2, 3, 0xff3c48);
    }
    for (let z = -165; z <= 165; z += 5) {
      const h = 6 + 31 * Math.pow(1 - Math.abs(85 - Math.abs(z)) / 85, 2);
      part("lit", -280 + 5 * s, 13 + h / 2, z, 0.16, h, 0.16, rose);
      part(
        "lit",
        -280 + 5 * s,
        13 + h,
        z,
        0.25,
        0.28,
        6.2,
        gold,
        0,
        0,
        -Math.sign(z * (85 - Math.abs(z))) * 0.43,
      );
    }
  }
  const ferries = ferryFleet();
  ferries.children.forEach((boat, n) =>
    Object.assign(boat.userData, { x: -236 - 12 * (n % 2), z: -144 + n * 95, heading: 0 }),
  );
  root.add(ferries);
  // Galata lookout with a copper roof and illuminated observation gallery.
  part("shaft", -55, 21, 134, 6.8, 42, 6.8, 0xe7c78d);
  for (let i = 0; i < 18; i++) {
    const a = (i * Math.PI) / 9;
    part("lit", -55 + 6.74 * Math.sin(a), 39, 134 + 6.74 * Math.cos(a), 1.1, 2.1, 0.25, gold, a);
  }
  part("shaft", -55, 42, 134, 7.6, 1.1, 7.6, ink);
  part("cone", -55, 49, 134, 7.3, 14, 7.3, 0x568384);
  part("shaft", -55, 57, 134, 0.18, 4, 0.18, gold);
  // Rail-mounted cranes in the industrial quarter.
  for (const z of [-136, -66]) {
    for (const side of [-1, 1]) {
      part("box", 159 + 8 * side, 10, z, 1.3, 20, 1.3, 0xe85a22);
      part("box", 159 + 8 * side, 10, z + 12, 1.3, 20, 1.3, 0xe85a22);
    }
    part("box", 159, 20, z + 6, 18, 2, 15, 0xd9410c);
    part("box", 170, 25, z + 6, 53, 1.4, 2.2, 0xff7b24);
    part("lit", 170, 25.8, z + 6, 53, 0.15, 0.25, gold);
    part("shaft", 192, 19, z + 6, 0.09, 11, 0.09, ink);
    part("box", 192, 13, z + 6, 2, 0.86, 2, gold);
  }
  // Approach lights, air traffic control and the departure terminal.
  airportTower(part,43,-246);
  part("facade", -22, 5, -293, 210, 10, 28, 0x616d87);
  for (let k = -180; k <= 180; k += 6) part("lit", k, 0.25, -226, 0.6, 0.32, 0.6, 0x719eff);
  const jet=airliner(root);
  jet.position.set(-25,4,-247);
  jet.rotation.y=-1.04;

  for (let k = -180; k < 200; k += 40) {
    part("facade", 249, 12, k, 37, 24, 37, 0x534b58);
    part("facade", k, 10, 247, 37, 20, 30, 0x887262);
  }
  for (const [name, label, x, z, color] of cityPlaces) {
    const forward = z === -200 ? -1 : 1;
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#081528";
    ctx.fillRect(0, 0, 768, 128);
    ctx.lineWidth = 6;
    ctx.strokeStyle = color;
    ctx.strokeRect(4, 4, 760, 120);
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.font = "900 60px sans-serif";
    ctx.fillText("››  " + name.toLocaleUpperCase("tr") + "  ‹‹", 384, 71, 724);
    ctx.fillStyle = "white";
    ctx.font = "600 28px sans-serif";
    ctx.fillText(label.toLocaleUpperCase("tr"), 384, 108);
    const map = new La(canvas);
    map.colorSpace = ve;
    // Only the front and back (+Z, -Z) faces. Each has a readable UV
    // orientation, with one draw for both approaches and a shared texture.
    const board = new hn(13, 2.17, 0.66);
    board.setDrawRange(24, 12);
    const sign = new le(board, new Ve({ map }));
    sign.position.set(x, 6.9, z + forward * 14.5);
    district.add(sign);
    part("box", x, 6.9, sign.position.z, 13.14, 2.31, 0.62, ink);
    part("box", x, 6.85, z + forward * 14.5, 22, 0.55, 0.5, ink);
    for (const side of [-1, 1]) {
      part("box", x + side * 11, 3.5, z + forward * 14.5, 0.44, 7, 0.48, ink);
      part("lit", x + side * 10.8, 3.2, z + forward * 14.5, 0.1, 6.4, 0.51, color);
    }
  }
  flush();
  // Reuse one beacon for the selected destination or next validated gate.
  const beacon = new Ze(),
    kit = sceneryKit(beacon);
  for (let k = 0; k < 32; k++) {
    const a = (k * Math.PI) / 16;
    kit.part("lit", 12 * Math.sin(a), 0.05, 12 * Math.cos(a), 2.28, 0.075, 0.35, aqua, a);
  }
  for (let k = 0; k < 3; k++)
    for (const s of [-1, 1])
      for (let a = 0; a < 2; a++)
        kit.part(
          "lit",
          a ? 0 : s * 0.86,
          8 + k,
          a ? s * 0.86 : 0,
          2.12,
          0.35,
          0.34,
          aqua,
          (a * Math.PI) / 2,
          0.52 * s,
        );
  kit.flush();
  root.add(beacon);
  beacon.userData.animate = (t) => {
    const point = world?.target();
    beacon.visible = !!point;
    if (point) {
      beacon.position.set(point[0], 0, point[1]);
      beacon.rotation.y = t * 0.28;
    }
  };
}

// Stream close-up shop fronts and trees into fixed GPU buffers on cell
// changes only. Collision and the distant architecture are always resident.
function cityArcades() {
  const group = new Ze(),
    pivot = new ne(),
    canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const pen = canvas.getContext("2d");
  const logos = [
    "VAPUR   /   34",
    "B O Ğ A Z",
    "VİRAJ    GARAGE",
    "KARAKÖY   KAHVE",
    "GECE   •   GT",
    "İSKELE",
    "İSTANBUL",
    "KÖPRÜ   MOTOR",
  ];
  logos.forEach((title, n) => {
    const y = 128 * n,
      accent = ["#6cffee", "#fe6379", "#f4b26b", "#9da7ff"][n % 4];
    pen.fillStyle = "#0b1527";
    pen.fillRect(0, y, 1024, 128);
    pen.fillStyle = accent;
    pen.fillRect(0, y + 5, 1024, 3);
    pen.fillRect(0, y + 119, 1024, 3);
    pen.textAlign = "center";
    pen.font = "italic 900 72px sans-serif";
    pen.shadowBlur = 13;
    pen.shadowColor = accent;
    pen.fillText(title, 512, y + 89, 830);
    pen.shadowBlur = 0;
    for (const d of [38, 930]) for (let j = 0; j < 3; j++) pen.fillRect(d + j * 16, y + 42, 8, 44);
  });
  const tex = new La(canvas);
  tex.colorSpace = ve;
  const mat = new Ve({ map: tex });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      "#include <uv_vertex>",
      "#include <uv_vertex>\n vMapUv.y=(vMapUv.y+mod(float(gl_InstanceID),8.0))*.125;",
    );
  };
  const signs = new Gs(new it(10, 1.25), mat, 16 * 4);
  const trees = new Gs(new it(5, 7.3), canopyMaterial(false), 16 * 8);
  group.add(signs, trees);
  signs.frustumCulled = trees.frustumCulled = false;
  let lastCell;
  group.updateRangeForCar = (x, z) => {
    const gx = Math.round(x / 25) * 25,
      gz = Math.round(z / 25) * 25,
      cell = gx * 1000 + gz;
    if (cell === lastCell) return;
    lastCell = cell;
    signs.count = trees.count = 0;
    for (let i = -150; i <= 150; i += 100)
      for (let j = -150; j <= 150; j += 100) {
        if ((gx - i) ** 2 + (gz - j) ** 2 > 185 ** 2) continue;
        for (let k = 0; k < 4; k++) {
          const a = (k * Math.PI) / 2,
            c = Math.cos(a),
            s = Math.sin(a);
          pivot.position.set(i + 35.24 * s + 18 * c, 5.1, j + 35.24 * c - 18 * s);
          pivot.rotation.y = a;
          pivot.updateMatrix();
          signs.setMatrixAt(signs.count++, pivot.matrix);
          pivot.position.set(i + 36.5 * s - 23 * c, 3.84, j + 36.5 * c + 23 * s);
          for (const side of [-1, 1]) {
            pivot.rotation.y = a + 0.7 * side;
            pivot.updateMatrix();
            trees.setMatrixAt(trees.count++, pivot.matrix);
          }
        }
      }
    signs.instanceMatrix.needsUpdate = trees.instanceMatrix.needsUpdate = true;
  };
  return group;
}
