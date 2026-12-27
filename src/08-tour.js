// One cutout for the entire stand. Two crossed planes per spruce keep the silhouette in turns.
function spruceTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");
  let seed = 42;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  ctx.fillStyle = "#47372c";
  ctx.fillRect(184, 110, 16, 658);
  for (let y = 676; y >= 9; y -= 4) {
    const length = (0.65 + 0.35 * random()) * Math.pow(y / 676, 0.7) * 179;
    const dx = y % 8 < 4 ? -1 : 1;
    const tint = random();
    for (let j = 0; j < length; j += 1.7) {
      const x = 192 + j * dx,
        h = y + j * 0.34 + random() * 10;
      ctx.strokeStyle = tint > 0.66 ? "#457154" : tint > 0.35 ? "#234e3c" : "#123832";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x, h - 8);
      ctx.lineTo(x + dx * random() * 18, h + 19 * random());
      ctx.stroke();
      ctx.strokeStyle =
        routeIndex === 8 ? (tint > 0.57 ? "#e4f3ff" : "#97b3be") : tint > 0.57 ? "#88b25e" : "#40754b";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, h - 8);
      ctx.lineTo(x + dx * random() * 14, h - 10 - random() * 7);
      ctx.stroke();
    }
  }
  const map = new La(canvas);
  map.colorSpace = ve;
  return map;
}
function spruceCard(){
  const geo=new ke(), pos=[],uv=[],index=[];
  for(const [v,left] of [[0,0],[.23,0],[.55,.1],[.81,.255],[1,.404]]){
    const n=pos.length/3;
    for(const u of [left,1-left]){
      pos.push(u-.5,v-.5,0);uv.push(u,v);
    }
    if(n)index.push(n-2,n-1,n,n,n-1,n+1);
  }
  geo.setAttribute("position",new Ee(new Float32Array(pos),3));
  geo.setAttribute("uv",new Ee(new Float32Array(uv),2));
  geo.setIndex(index);
  return geo;
}
function cityFacade() {
  const material = new Ve();
  material.onBeforeCompile = (shader) => {
    shader.uniforms.day = hg.daylight;
    shader.uniforms.lightPower = hg.power;
    shader.vertexShader =
      "varying vec3 block;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
      block=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;`,
      );
    shader.fragmentShader =
      "uniform float day,lightPower; varying vec3 block;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
      vec2 grid=vec2((block.x+block.z)*.53,block.y*.294);
      float visibility=1.-smoothstep(.38,1.4,max(fwidth(grid.x),fwidth(grid.y)));
      vec2 uv=fract(grid);
      float room=fract(52.982*fract(dot(floor(grid),vec2(.06711,.00584))));
      vec3 ray=normalize(cameraPosition-block);
      vec2 inner=uv+vec2(ray.x-ray.z,ray.y)*.185;
      vec2 border=smoothstep(vec2(.066,.138),vec2(.118,.193),min(uv,1.-uv));
      float glass=border.x*border.y;
      float shadow=smoothstep(.04,.36,inner.y)*(1.-smoothstep(.73,.97,inner.y));
      float blind=step(.67,fract(room*12.))*step(.22,inner.x);
      float mullion=1.-smoothstep(.006,.029,abs(uv.x-.5));
      float detail=1.-smoothstep(40.,102.,length(cameraPosition-block));
      float inside=shadow*(1.-.63*blind)*(.54+.46*smoothstep(.04,.22,min(inner.x,1.-inner.x)));
      vec3 tint=mix(vec3(.045,.072,.097),vec3(.31,.44,.59),day*(.47+.53*room));
      tint+=mix(vec3(1.,.57,.23),vec3(.55,.8,1.),step(.93,room))*step(.69,room)*(1.-day*.87);
      tint*=mix(.87,(.26+.82*inside)*(1.-.85*mullion),detail);
      tint+=vec3(.057,.104,.141)*day*uv.y;
      float sky=clamp(.34-ray.y*.89,0.,1.);
      tint+=vec3(.09,.16,.22)*sky*day*(.47+.53*inner.y);
      vec3 wall=diffuseColor.rgb*(.13+.68*day);
      vec3 facade=mix(wall*(.71+.29*uv.y),tint,glass);
      diffuseColor.rgb=mix(wall*.63+vec3(.019,.031,.051),facade,visibility)*lightPower;`,
      );
  };
  return material;
}
// Static parts share a small set of instanced primitives. Coordinates are metres.
// Preserve the existing 12 m distance cells. Cull only when the instance
// bounding sphere misses both the driving camera and the active mirror.
function budgetInstances(root, mesh) {
  const matrix = mesh.instanceMatrix.array.slice(),
    colors = mesh.instanceColor.array.slice();
  const cutoff = new Float32Array(mesh.count),
    near = new Uint32Array(mesh.count);
  const transform = new OA(),
    spheres = [];
  mesh.geometry.computeBoundingSphere();
  let nearby = 0;
  for (let i = 0; i < cutoff.length; i++) {
    const k = i * 16;
    mesh.getMatrixAt(i, transform);
    const bound = mesh.geometry.boundingSphere.clone().applyMatrix4(transform);
    bound.radius += 0.01;
    spheres.push(bound);
    cutoff[i] =
      (178 + Math.max(Math.hypot(matrix[k], matrix[k + 2]), Math.hypot(matrix[k + 8], matrix[k + 10]))) ** 2;
  }
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(_c);
  mesh.instanceColor.setUsage(_c);
  if (!root.updateRangeForCar) {
    let cellX, cellZ;
    root.cullInstances = (main, mirror) => {
      for (const child of root.children) child.userData.compact?.(main, mirror);
    };
    root.updateRangeForCar = (x, z) => {
      const cx = Math.round(x / 12),
        cz = Math.round(z / 12);
      if (cellX === cx && cellZ === cz) return;
      cellX = cx;
      cellZ = cz;
      for (const child of root.children) child.userData.selectNear?.(cx * 12, cz * 12);
    };
  }
  const selected = new Int32Array(mesh.count).fill(-1);
  mesh.userData.selectNear = (x, z) => {
    nearby = 0;
    for (let i = 0; i < cutoff.length; i++) {
      const k = i * 16;
      if ((matrix[k + 12] - x) ** 2 + (matrix[k + 14] - z) ** 2 <= cutoff[i]) near[nearby++] = i;
    }
  };
  mesh.userData.compact = (main, mirror) => {
    let count = 0,
      first = selected.length,
      last = -1;
    for (let n = 0; n < nearby; n++) {
      const i = near[n],
        bound = spheres[i],
        k = i * 16;
      if (!main.intersectsSphere(bound) && !mirror?.intersectsSphere(bound)) continue;
      if (selected[count] === i) {
        count++;
        continue;
      }
      first = Math.min(first, count);
      last = count;
      selected[count] = i;
      for (let j = 0; j < 16; j++) mesh.instanceMatrix.array[count * 16 + j] = matrix[k + j];
      for (let j = 0; j < 3; j++) mesh.instanceColor.array[count * 3 + j] = colors[i * 3 + j];
      count++;
    }
    mesh.count = count;
    if (last < first) return;
    // Three merges outstanding update ranges on upload, including after culling.
    for (const attribute of [mesh.instanceMatrix, mesh.instanceColor]) {
      attribute.addUpdateRange(first * attribute.itemSize, (last + 1 - first) * attribute.itemSize);
      attribute.needsUpdate = true;
    }
  };
}
const slopeAxis = new W(1, 0, 0);
function sceneryKit(root, terrain = false, worldScale = 1) {
  const batches = new Map(),
    pivot = new ne();
  function part(kind, x, y, z, w, h, d, color, yaw = 0, roll = 0, pitch = 0, ground = false) {
    let parts = batches.get(kind);
    if (!parts) batches.set(kind, (parts = []));
    pivot.position.set(x, y + (terrain ? heightAt(z) : 0), z);
    pivot.rotation.set(pitch, yaw, roll, "YXZ");
    if (ground || (terrain && y < 0.05)) pivot.rotateOnWorldAxis(slopeAxis, -Math.atan(slopeAt(z)));
    pivot.scale.set(w, h, d);
    pivot.updateMatrix();
    // Course obstacles are placed in metres under a horizontally scaled track.
    if(worldScale !== 1) {
      const m=pivot.matrix.elements;
      for(let n=0;n<16;n+=4){m[n]/=worldScale;m[n+2]/=worldScale;}
    }
    parts.push([pivot.matrix.clone(), new hA(color)]);
  }
  function flush() {
    for (const [kind, parts] of batches) {
      const shape = ["box", "lit", "facade"].includes(kind)
        ? new hn()
        : kind === "spruce"
          ? spruceCard()
          : kind === "orb"
            ? new df(1, 10, 6)
            : kind === "stone"
              ? new wf(0.42, 1, 1, 10, 7)
              : new wf(kind === "cone" ? 0.03 : kind === "rock" ? 0.42 : 1, 1, 1, kind === "cone" ? 7 : 12);
      const material =
        kind === "facade"
          ? cityFacade()
          : kind === "spruce"
            ? new Ve({ map: spruceTexture(), side: ct, alphaTest: 0.48 })
            : kind === "lit"
              ? new Ve()
              : new go({ shininess: 10, specular: 0x171619 });
      if (kind === "stone") rockFaces(material);
      material.userData.tour = true;
      const mesh = new Gs(shape, material, parts.length);
      mesh.matrixAutoUpdate=false;
      parts.forEach(([matrix, color], j) => {
        mesh.setMatrixAt(j, matrix);
        mesh.setColorAt(j, color);
      });
      if (parts.length >= 42) budgetInstances(root, mesh);
      root.add(mesh);
    }
  }
  return { part, flush };
}
function shore() {
  // The waterfront is a continuous quay, with the mosque set back on dry land.
  const root = new Ze(),
    { part, flush } = sceneryKit(root);
  const stone = 0xdcbf9c,
    roof = 0x43536a;
  part("box", -112, -2, -72, 82, 5, 238, 0x735c53);
  part("box", -72, 0.55, -72, 2, 0.45, 238, stone);
  for (let i = 0; i < 20; i++) {
    const z = 34 - i * 11;
    if (Math.abs(z + 87) < 19) continue;
    const h = 7 + ((i * 17) % 9);
    part("box", -94, h * 0.5, z, 18, h, 10, [0xbb775f, 0xe5bd93, 0xb1a197][i % 3]);
    part("box", -94, h, z, 19, 0.6, 11, roof);
    for (let j = 2; j < h; j += 3) part("lit", -84.9, j, z, 0.22, 1.3, 8, 0xffce87);
  }
  part("box", -85, 6, -87, 18, 12, 18, stone);
  part("orb", -85, 12, -87, 8.6, 7.8, 8.6, roof);
  part("cone", -85, 20, -87, 0.36, 3, 0.36, 0xffbc47);
  for (const k of [-1, 1]) {
    const z = -87 + k * 10;
    part("shaft", -91, 12, z, 0.9, 24, 0.9, stone);
    for (const y of [16, 21]) part("shaft", -91, y, z, 1.5, 0.7, 1.5, 0xffcc83);
    part("cone", -91, 27, z, 1.05, 6, 1.05, roof);
  }
  for (let i = -2; i <= 2; i++) {
    part("box", -75.8, 6, -87 + i * 3.4, 0.65, 12, 0.74, 0xffdfbc);
    part("lit", -75.95, 6, -87 + i * 3.4, 0.3, 6, 2.35, 0xe69950);
  }
  // Moored motor yachts below the quay, clear of the ferry lane.
  for (const z of [-52, -101, -137]) {
    part("orb", -64, -3.4, z, 2.8, 1.75, 10, 0xe1e6e5);
    part("box", -64, -2, z, 4.2, 1.3, 11, 0x24445d);
    part("box", -64, -1.25, z, 4.7, 0.29, 12, 0xfff4ce);
    part("shaft", -64, 0.3, z, 0.08, 3, 0.08, 0xf0ece0);
  }
  flush();
  return root;
}
function tourScene(id,surfaceMap) {
  const root = new Ze(),
    { part, flush } = sceneryKit(root, !!(grades[id] || cuts[id]));
  const airport = id === 3,
    coast = id === 4,
    city = id === 5,
    forest = id === 6,
    valley = id === 7,
    alpine = id === 8;
  const accent = [0x9cddff,0xffd28d,0xeeb7f0,0x79d9ff, 0x59eed3, 0xffb237, 0xffdf92, 0xf28745, 0x82b5ff][id];
  const jetPosition = airport ? new W() : null;
  const floor = new le(
    new it(1600, 1600, 1, grades[id] || cuts[id] ? 800 : 1).rotateX(-Math.PI / 2),
    new Dt({
      uniforms: {
        day: hg.daylight,
        snow: hg.snow,
        terrain: {value:surfaceMap},
        jetPosition: {value:jetPosition},
        ground: { value: new hA([0x343d45,0x268599,0x526b47,0x686b6a, 0x268599, 0x8f865c, 0x54853b, 0xce8b58, 0xc4d6de][id]) },
      },
      vertexShader: `varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 p; uniform float day,snow;uniform vec3 ground,jetPosition; uniform sampler2D terrain;
    void main(){
      float terrainVariation=texture2D(terrain,p*.014).r;
      float grain=texture2D(terrain,p*.21).b;
      vec3 base=mix(ground,vec3(.76,.83,.88),snow*.78);
      base*=.78+.34*terrainVariation+.13*grain;
      ${airport||city ? "base*=.84+.16*step(.006,min(fract(p.x/6.),fract(p.y/6.)));" : "base=mix(base,base.bgr*.72,smoothstep(.65,.95,terrainVariation)*.26);"}
      ${airport ? `
      // Filter paint at grazing angles. All dimensions are in metres.
      float x=abs(p.x-39.),aa=max(.04,fwidth(x));
      float runway=1.-smoothstep(13.-aa,13.+aa,x);
      base*=1.-runway*.41;
      float line=1.-smoothstep(.14,.2+aa,abs(x-12.4));
      line=max(line,(1.-smoothstep(.16,.23+aa,x))*step(.45,fract(p.y/12.)));
      base=mix(base,vec3(.81,.8,.75),line*.74/(1.+aa));
      vec2 jet=p-jetPosition.xz;
      vec2 wing=vec2(jet.x,jet.y-abs(jet.x)*.34);
      float shade=min(length(jet*vec2(.25,.052)),length(wing*vec2(.058,.27)));
      base*=1.-.56*(1.-smoothstep(.23,1.21,shade))*(1.-smoothstep(4.,29.,jetPosition.y));
      ` : ""}
      float haze=smoothstep(40.,290.,1./gl_FragCoord.w);
      gl_FragColor=vec4(mix(base,vec3(.36,.44,.55),haze)*(.18+day*.79),1.);
      #include <colorspace_fragment>
    }`,
    }),
  );
  if (grades[id] || cuts[id]) {
    const positions = floor.geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) positions.setY(i, heightAt(positions.getZ(i)));
  }
  // Shade only terrain visible beyond the road, rails and cars.
  floor.renderOrder = 3;
  floor.visible = !coast && id !== 1;
  floor.position.y = -0.14;
  floor.layers.set(1);
  root.add(floor);
  // Continuous ribbon barriers follow the exact centreline used by WASM.
  const pos = [],
    col = [],
    idx = [];
  function stripe(x, y, x2, y2, color) {
    const tint = new hA(color);
    for (let j = 0; j <= 640; j++) {
      const a = edgePoint(j, x),
        b = edgePoint(j, x2),
        k = pos.length / 3;
      pos.push(a.x, y + heightAt(a.z), a.z, b.x, y2 + heightAt(b.z), b.z);
      col.push(tint.r, tint.g, tint.b, tint.r, tint.g, tint.b);
      if (j) idx.push(k - 2, k - 1, k, k, k - 1, k + 1);
    }
  }
  for (const side of [-1, 1]) {
    stripe(side * 9.45, 0, side * 9.45, 0.76, 0x354456);
    stripe(side * 9.44, 0.63, side * 9.44, 0.74, accent);
    stripe(side * 9.45, 0.76, side * 9.8, 0.76, 0xbcc1c6);
    stripe(side * 8, 0.018, side * 8.16, 0.018, 0xf6f4d5);
  }
  const geo = new ke();
  geo.setAttribute("position", new Ee(new Float32Array(pos), 3));
  geo.setAttribute("color", new Ee(new Float32Array(col), 3));
  geo.setIndex(idx);
  const rail = new Ve({ side: ct, vertexColors: true });
  rail.userData.tour = true;
  root.add(new le(indexRibbon(geo,6*16), rail));
  function at(j, x, y, w, h, d, c, roll = 0, lit = false) {
    const q = edgePoint(j, x);
    part(lit ? "lit" : "box", q.x, y, q.z, w, h, d, c, -headingAt(j), roll);
  }
  for (let j = 0; j < 640; j += 4) {
    at(j, 0, 0.026, airport ? 0.45 : 0.15, 0.018, routeSpacing * 1.85, 0xf8eee0, 0, true);
    for (const side of [-1, 1]) {
      if (j % 20 === 0 && !shelterAt(j,routePoint(j).z) && !(city && j >= 24 && j < 64)) {
        at(j, side * 11, 4, 0.19, 8, 0.19, 0x4a5260);
        at(j, side * 9.4, 8, 3.7, 0.19, 0.3, 0x657384);
        at(j, side * 8.3, 7.89, 1.46, 0.06, 0.26, 0xffebc4, 0, true);
      }
      at(j, side * 9.3, 0.48, 0.24, 0.95, 0.2, 0x9da6ac);
      if (airport) at(j, side * 7.75, 0.07, 0.22, 0.09, 0.24, 0x91faff, 0, true);
    }
    const bend = ka(headingAt(j + 15) - headingAt(j - 4));
    if (Math.abs(bend) > 0.26 && j % 8 === 0) {
      const sign = Math.sign(bend),
        x = -sign * 8.95;
      at(j, x, 1.54, 1.52, 1.42, 0.11, 0x101b2d);
      for (const dy of [-1, 1])
        at(j, x, 1.54 + dy * 0.27, 0.91, 0.22, 0.16, 0xffc547, -sign * dy * 0.66, true);
    }
  }
  if (city) underpass((j,x,y,w,h,...rest)=>at(j,x,y*.48,w,h*.48,...rest));
  for(const lane of jumpLanes[id]||emptyLanes) stuntLane(root,part,lane);
  if (cuts[id]) sunkenRoad(part,at,cuts[id],accent);
  // Route-specific start gantry. Single texture for both directions.
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const plate = ctx.createLinearGradient(0, 0, 0, 128);
  const brand = "#" + accent.toString(16);
  plate.addColorStop(0, "#425264");
  plate.addColorStop(0.13, "#182c40");
  plate.addColorStop(0.7, "#081728");
  plate.addColorStop(1, "#1f2b35");
  ctx.fillStyle = plate;
  ctx.fillRect(0, 0, 1024, 128);
  ctx.fillStyle = brand;
  for (const dir of [-1, 1])
    for (let j = 0; j < 4; j++) {
      ctx.save();
      ctx.translate(512 + dir * (472 - j * 24), 64);
      ctx.scale(dir, 1);
      ctx.globalAlpha = 1 - j * 0.18;
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(-20, 0);
      ctx.lineTo(0, 34);
      ctx.lineTo(14, 34);
      ctx.lineTo(-6, 0);
      ctx.lineTo(14, -34);
      ctx.fill();
      ctx.restore();
    }
  ctx.fillRect(0, 119, 1024, 9);
  ctx.fillStyle = "#f4fbff";
  ctx.shadowColor = brand;
  ctx.shadowBlur = 10;
  ctx.font = "italic 900 69px Barlow,sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(routeNames[id].toLocaleUpperCase("tr"), 512, 85, 720);
  const tex = new La(canvas);
  tex.colorSpace = ve;
  const sign = new le(new it(19, 2.35), new Ve({ map: tex, side: ct }));
  sign.position.copy(routePoint(12));
  sign.position.y = 6.5 + heightAt(sign.position.z);
  sign.rotation.y = -headingAt(12);
  root.add(sign);
  for (const side of [-1, 1]) at(12, 9.25 * side, 3, 0.42, 6, 0.42, 0x384654);
  for (const side of [-1, 1]) {
    at(12, side * 9.04, 3, 0.08, 5.7, 0.2, accent, 0, true);
    at(12, side * 8.11, 5.06, 3.26, 0.19, 0.3, 0x617288, side * -0.82);
  }
  at(12, 0, 7.76, 19.55, 0.16, 0.54, 0x404b57);
  function tower(x, z, h, w, tone) {
    part("facade", x, h / 2, z, w, h, w, tone);
    for (const sign of [-1, 1]) {
      for (const end of [-1,1])
        part("box", x+sign*(w*.5-.33),h*.51,z+end*(w*.5-.34),1.05,h*.98,1.05,0x3a4c62);
    }
    for (let level = 4; level < h - 2; level += 11) {
      part("box", x, level, z, w + 0.56, 0.68, w + 0.56, 0x26394c);
      part("lit", x, level + 0.29, z, w + 0.58, 0.1, w + 0.58, coast ? 0xffddac : 0x7db9d8);
    }
    if (h > 30) part("facade", x, h + 4, z, w * 0.72, 8, w * 0.72, 0x718398);
    part("box", x, h, z, w + 1, 1, w + 1, 0x526072);
    part("box", x, h + 1.4, z, w * 0.48, 2, w * 0.43, 0x626977);
    part("shaft", x, h + 4, z, 0.12, 6, 0.12, 0x414b60);
    part("lit", x, h + 7, z, 0.3, 0.46, 0.3, 0xff3636);
  }

  if (airport) {
    // Runway threshold keys and touchdown markings.
    for (let j = 0; j < 12; j++) part("lit", -7.15 + j * 1.3, 0.044, -9, 0.75, 0.03, 6, 0xeae3d5);
    for (const side of [-1, 1])
      for (let i = 1; i <= 7; i++) part("lit", side * 4, 0.036, -55 * i, 1.6, 0.02, 12, 0xfff4cc);
    for (let i = 0; i < 5; i++) {
      const z = -78 - i * 85;
      part("facade", -59, 7, z, 40, 14, 52, 0x8597a9);
      part("box", -59, 14, z, 43, 1, 54, 0x38586f);
      part("box", -38, 6, z, 2, 12, 46, 0x233949);
      part("lit", -36.9, 11, z, 0.3, 0.26, 44, 0xffdb99);
      for (const sign of [-1, 1]) {
        part("box", -59 + 10 * sign, 15.39, z, 22, 0.45, 54, 0x7592ac, 0, -0.116 * sign);
        part("lit", -36.85, 4, z + sign * 21, 0.15, 8, 0.35, 0xf5b241);
      }
      for (let j = 0; j < 9; j++) part("box", -37, 6, z - 20 + j * 5, 0.3, 12, 0.18, 0x8999a7);
    }

    airportTower(part, 69, -90);
    // Glass concourse, jet bridges and alternating gate pylons.
    for(let j=0;j<5;j++){
      // Outside the rightmost return lane, including curved sections and jet bridges.
      const z=-48-j*54;
      part("facade",231.0,6.2,z,28,12.4,53.7,0x65879c);
      part("box",230.0,12.8,z,35,1.15,54,0x8597a7);
      part("lit",212.45,12.74,z,.12,.22,53.9,0xffd997);
      part("box",209.0,4.18,z,16.3,2.96,3.8,0x8296a8);
      part("box",201.0,4.12,z,4.46,3.41,4.6,0x334f63);
      part("shaft",202.0,1.65,z,.56,3.3,.56,0x455762);
      for(let k=-24;k<27;k+=6)part("box",216.42,6.1,z+k,.49,12.2,.42,0xbac7d0);
    }
    for (let j=-18;j<=6;j++)
      for (const x of [25.5,52.5]) part("lit", x, .01, j*17, .22, .15, .28, j%5?0xa7e7ff:0xffb451);
    root.userData.animate = airliner(root,jetPosition);
  }
  if (city || coast) {
    for (let j = 0; j < 640; j += 16) {
      const p = offsetPoint(j, city ? -48 : 32);
      if (routePoints.some((q) => q.distanceToSquared(p) < 25 * 25)) continue;
      tower(
        p.x,
        p.z,
        city ? 20 + ((j * 7) % 58) : 8 + ((j * 7) % 17),
        city ? 18 : 12,
        city ? 0x9eabb8 : 0xe2c79b,
      );
    }
    if (city)
      for (let j = 0; j < 640; j += 8)
        for (const side of [-1, 1]) at(j, side * 3.8, 0.026, 0.14, 0.02, routeSpacing * 4, 0xffffff, 0, true);
    if (coast) {
      part("box", 204, -1.16, 0, 370, 1.92, 800, 0x525761);
      for (let j = 0; j < 640; j += 4) {
        at(j, 10, -0.67, 1.2, 1.53, routeSpacing * 4.1, 0x647282);
        at(j, -10, -0.67, 1.2, 1.53, routeSpacing * 4.1, 0x495667);
      }
      for (let i = 0; i < 7; i++) {
        const z = -156 + i * 34;
        part("orb", -46, 0, z, 3, 1.6, 9, 0xf5f0df);
        part("box", -46, 0.46, z, 5.62, 1.42, 13, 0x243c56);
        part("box", -46, 1.24, z, 5.81, 0.18, 13.5, 0xf3eddb);
        part("box", -46, 1.85, z + 1, 4.5, 1.5, 6, 0x3a4a67);
        part("box", -46, 2.63, z + 1, 4.7, 0.21, 6.1, 0xffe2be);
        part("shaft", -46, 8, z, 0.09, 17, 0.09, 0xe5ded1);
        part("rock", -46, 8, z, 0.07, 13, 3.8, 0xffe4b7, 0, 0, 0.21);
      }
      for (let j = 0; j < 640; j += 16) {
        const p = offsetPoint(j, -12);
        part("shaft", p.x, 3, p.z, 0.23, 7, 0.23, 0x825637);
        for (let k = 0; k < 9; k++)
          part(
            "rock",
            p.x,
            6.4,
            p.z,
            0.45,
            3.3,
            0.09,
            k % 2 ? 0x376435 : 0x618745,
            k * 0.698,
            0,
            1.2 + (k % 3) * 0.32,
          );
      }
    }
  }
  if (forest || alpine || valley) {
    for (let j = 0; j < 640; j += 4)
      for (const side of [-1, 1]) {
        const seed = Math.sin(j * 3.67 + side);
        const p = offsetPoint(j, side * (24 + seed * 9));
        if (routePoints.some((q) => q.distanceToSquared(p) < 14 * 14)) continue;
        const h = 11 + 5 * seed;
        if (valley) {
          const r = 2.2 + Math.abs(seed) * 1.5;
          part("stone", p.x, h * 0.38, p.z, r, h * 0.76, r, j % 12 ? 0xb97c57 : 0xddab83);
          for (let k = 0; k < 4; k++)
            part(
              "rock",
              p.x + r * 0.66 * Math.cos(k * 1.57),
              h * 0.33,
              p.z + r * 0.66 * Math.sin(k * 1.57),
              r * 0.43,
              h * 0.69,
              r * 0.42,
              [0xc68b68, 0xd69b77, 0xd3a37f, 0xcd9871][k],
              seed,
              seed * 0.08,
            );
          part("stone", p.x, h * 0.81, p.z, r * 0.59, h * 0.32, r * 0.59, 0xde9a68);
          part("stone", p.x, h * 0.98, p.z, r * 0.65, 2.8, r * 0.65, 0x874e35);
        } else if (alpine) {
          for (const yaw of [seed, seed + Math.PI / 2])
            part("spruce", p.x, h * 0.55, p.z, h * (.62+.09*seed), h * 1.12, 1, seed>0?0xf4fbff:0xbcced6, yaw);
        } else {
          part("shaft", p.x, h * 0.36, p.z, 0.34, h * 0.72, 0.34, 0x593f32);
          for (let k = 0; k < 2; k++)
            part("spruce", p.x, h * 0.55, p.z, h * 0.86, h * 1.14, 1, 0x85ae7d, seed + k * 1.57);
        }
      }
    if (forest) root.add(makeForest(new it(), false));
    if (valley) root.userData.animate = balloonFlight(root);
    if (alpine) root.userData.animate = mountainLift(root, part);
  }
  flush();
  const compact=root.cullInstances;
  root.cullInstances=(main,mirror)=>{
    geo.selectBlocks(main,mirror);
    compact?.(main,mirror);
  };
  return root;
}
