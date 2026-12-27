// Pack each material into one indexed buffer. Work directly from the local
// parts. This avoids cloning then expanding the same boxes, wheels and panel
// grids into a separate vertex for every triangle corner.
function mergeCarParts(group) {
  const batches = new Map();
  for (const part of group.children) {
    const shape = part.geometry;
    let batch = batches.get(part.material);
    if (!batch) {
      batch = { parts: [], points: 0, indices: 0 };
      batches.set(part.material, batch);
    }
    const n = shape.attributes.position.count;
    batch.points += n;
    batch.indices += shape.index?.count ?? n;
    batch.parts.push(part);
  }
  group.clear();
  const vector = new W(),
    inverse = new OA();
  for (const [material, { parts, points, indices }] of batches) {
    const mesh = new ke();
    const vertices = new Float32Array(points * 3),
      normals = new Float32Array(points * 3),
      colors = new Float32Array(points * 3);
    const order = points > 65534 ? new Uint32Array(indices) : new Uint16Array(indices);
    let base = 0,
      next = 0;
    for (const part of parts) {
      const {
        attributes: { position, normal, color },
        index,
      } = part.geometry;
      part.updateMatrix();
      inverse.copy(part.matrix).invert().transpose();
      for (let j = 0; j < position.count; j++) {
        const offset = 3 * (base + j);
        vector.fromBufferAttribute(position, j).applyMatrix4(part.matrix).toArray(vertices, offset);
        vector.fromBufferAttribute(normal, j).transformDirection(inverse).toArray(normals, offset);
        if (color) vector.fromBufferAttribute(color, j).toArray(colors, offset);
        else part.tint.toArray(colors, offset);
      }
      if (index) for (let j = 0; j < index.count; j++) order[next++] = base + index.array[j];
      else for (let j = 0; j < position.count; j++) order[next++] = base + j;
      base += position.count;
    }
    mesh.setAttribute("position", new Ee(vertices, 3));
    mesh.setAttribute("normal", new Ee(normals, 3));
    mesh.setAttribute("color", new Ee(colors, 3));
    mesh.setIndex(new Ee(order, 1));
    group.add(new le(mesh, material));
  }
}
const Dp = new hn();
function ys(s, A, e, t, n = 0, a = 0, g = 0) {
  const i = new le(A, t);
  return (i.position.set(n, a, g), (i.tint = new hA(e)), s.add(i), i);
}
function Se(s, A, e, t, n, a, g, i, r = ae, f = 0) {
  const I = ys(s, Dp, i, r, A, e, t);
  return (I.scale.set(n, a, g), (I.rotation.y = f), I);
}
// Rubber and polished spoke highlights share a single vertex-colour draw.
// Garages and grids share immutable wheel attributes. Each car still has
// its own four transforms. Disposing a rival must not evict the player mesh.
const sharedWheels = new Map();
function wheelGeometry(style) {
  if (!sharedWheels.has(style)) sharedWheels.set(style, unpackMeshes("wheel" + style)[0].g);
  return sharedWheels.get(style);
}
const wheelFinish = new go({ vertexColors: true, shininess: 68, specular: 0x798593 });
wheelFinish.onBeforeCompile = (shader) => {
  shader.vertexShader =
    "varying vec3 tyre;\n" +
    shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n tyre=position;");
  shader.fragmentShader =
    "varying vec3 tyre;\n" +
    shader.fragmentShader
      .replace(
        "#include <color_fragment>",
        `
      #include <color_fragment>
      float rimMetal=smoothstep(.019,.15,max(diffuseColor.r,diffuseColor.b));
      float radius=length(tyre.yz);
      float bead=1.-smoothstep(.001,.006,abs(radius-.351));
      float tread=smoothstep(.368,.39,radius)*smoothstep(.25,.94,cos(168.*tyre.x));
      // Asymmetric valve mark and rim stripe rotate with the wheel.
      float mark=step(.28,tyre.y)*(1.-smoothstep(.012,.043,abs(tyre.z)))*(1.-smoothstep(.35,.37,radius));
      diffuseColor.rgb+=vec3(.022,.024,.029)*bead+vec3(.93,.62,.17)*mark;
      diffuseColor.rgb*=1.-.42*tread;
      diffuseColor.rgb*=mix(vec3(.82,.83,.89),vec3(.86,.97,1.1),rimMetal);
    `,
      )
      .replace(
        "#include <specularmap_fragment>",
        `
      #include <specularmap_fragment>
      specularStrength*=mix(.047,1.,rimMetal);
    `,
      );
};
const plateDefaults = [
  "34 GV 007",
  "34 RS 034",
  "34 GT 008",
  "34 SX 099",
  "16 SL 051",
  "34 SS 020",
  "34 M 590",
  "06 EVO 10",
  "34 S 500","34 F 330","34 RS 606",
];
const hg = {
  grade: { value: new W(1, 1, 1) },
  adaptation: { value: 1 },
  localLight: { value: new W(1, 1, 1) },
  shelter: { value: 0 },
  climate: { value: 0 },
  daylight: { value: 0 },
  hour: { value: 0 },
  power: { value: 1 },
  snow: { value: 0 },
  rain: { value: 0 },
  showroom: { value: 0 },
  dusk: { value: 1 },
  panorama: { value: null },
  upgrade: { value: 0 },
  pulse: { value: 0 },
};
// Three keeps compiled variants while their owner lives. Bound cache to 3 finishes x 2 tiers.
const finishes = new Map();
function paintMaterial(s, A) {
  const key = (A ? 3 : 0) + s;
  if (!finishes.has(key)) finishes.set(key, createPaint(s, A));
  return finishes.get(key);
}
function portTexture() {
  const e = document.createElement("canvas");
  ((e.width = 512), (e.height = 128));
  const t = e.getContext("2d"),
    n = t.createLinearGradient(0, 0, 0, 128);
  for (const [i, r] of [
    [0, "#231d4d"],
    [0.25, "#8674b4"],
    [0.43, "#ffa288"],
    [0.54, "#27244c"],
    [0.72, "#080820"],
    [1, "#342047"],
  ])
    n.addColorStop(i, r);
  ((t.fillStyle = n), t.fillRect(0, 0, 512, 128));
  for (let i = 0; i < 64; i++) {
    t.fillStyle = "#11172d";
    const r = 35 + 13 * Math.sin(i * 29);
    (t.fillRect(i * 8, r, 8, 75 - r), (t.fillStyle = i % 3 ? "#65dbff" : "#ff8559"));
    for (let f = r + 1; f < 65; f += 4) t.fillRect(i * 8 + 1, f, 4, 1);
    i % 4 === 0 && t.fillRect(i * 8, 36, 1.5, 32);
  }
  ((t.fillStyle = "#c7edff"),
    t.fillRect(0, 62, 256, 3),
    (t.fillStyle = "#ff8445"),
    t.fillRect(256, 62, 256, 3));
  const a = new La(e);
  ((a.wrapS = Tt), (a.colorSpace = ve));
  return a;
}
const portReflection = portTexture();
function createPaint(s, A) {
  const a = portReflection;
  const g = A
    ? new _g({ vertexColors: !0, metalness: [0.62, 0.12, 0.91][s], roughness: [0.218, 0.67, 0.13][s] })
    : new go({ vertexColors: !0, shininess: [82, 12, 143][s], specular: [7632012, 1644840, 11382476][s] });
  return (
    (g.userData.env = a),
    (g.onBeforeCompile = (i) => {
      (Object.assign(i.uniforms, hg),
        (i.uniforms.shine = { value: [1, 0.18, 2.1][s] }),
        (i.uniforms.port = { value: a }),
        (i.vertexShader =
          "varying vec3 panelPoint;\n" +
          i.vertexShader.replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\n panelPoint=position;",
          )),
        (i.fragmentShader =
          `varying vec3 panelPoint;uniform vec3 localLight; uniform float shelter,shine,upgrade,pulse,dusk,climate,showroom,daylight,power,snow,rain;uniform sampler2D port,panorama;
` +
          i.fragmentShader.replace(
            "#include <opaque_fragment>",
            `
      vec3 eye=normalize(vViewPosition+vec3(1e-6));
      vec3 r=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
      vec3 sky=texture2D(port,vec2(atan(r.x,r.z)*.15915+.5,.5+.5*r.y)).rgb;
      float edge=pow(1.-clamp(dot(normal,eye),0.,1.),3.);
      float glass=(1.-step(.04,diffuseColor.b))*step(.004,diffuseColor.b-diffuseColor.r);
      // Radiance above display white, kept until the bloom/tone pass where supported.
      float softbox=smoothstep(.94,.998,abs(r.y*.88+r.z*.475));
      vec3 hdr=sky*(1.+2.4*smoothstep(.38,.9,sky.b))+vec3(1.6,1.75,2.)*softbox;
      outgoingLight=outgoingLight*mix(.69,.23,glass)+hdr*((.023+.14*edge)*shine+.036*glass);
      outgoingLight+=diffuseColor.rgb*(.24+.24*edge)*shine;
      outgoingLight+=vec3(.025,.074,.12)*edge;
      if(upgrade>.5){
        vec2 uv=vec2(atan(r.z,-r.x)*.159155+.5,clamp(asin(clamp(r.y,-1.,1.)) *1.0186,0.,1.));
        if(dusk>.5)uv.y*=.625;
        vec3 pano=texture2D(panorama,uv).rgb;
        if(dusk>.5)pano=mix(vec3(.042,.07,.13),vec3(.38,.46,.55),daylight)*pano*pano/max(1.-pano*pano,vec3(.03));
        pano*=power;
        pano*=smoothstep(-.12,.09,r.y);
        float rim=smoothstep(.974,.996,abs(r.z*.707+r.y*.707));
        outgoingLight+=rim*vec3(.22,.27,.34)*shine;
        float rail=(1.-daylight)*(1.-showroom)*pow(max(0.,1.-abs(r.y-.1)*6.),4.);
        float envLine=(1.-showroom)*(1.-smoothstep(.016,.087,abs(abs(r.y)-.34)));
        vec3 cold=vec3(.16,.54,1.);
        outgoingLight+=shine*envLine*(.09+.42*edge)*mix(cold,vec3(1.,.54,.18),smoothstep(-.24,.24,r.x));
        vec3 strip=mix(vec3(.02,.73,1.),vec3(1.,.21,.03),smoothstep(-.1,.1,r.x));
        outgoingLight+=shine*((.17+.48*edge)*pano+rail*strip*(.15+.22*pulse));
        // Tinted dielectric glass has its own highlight, independent of paint finish.
        vec3 glazing=vec3(.009,.022,.04)+(.14+.56*edge)*pano+(.068+.24*edge)*sky;
        glazing+=rim*vec3(.19,.24,.31)+rail*strip*(.17+.24*pulse);
        outgoingLight=mix(outgoingLight,glazing,glass);
      }
      // A dielectric top layer above the tinted base. The lobe follows
      // the environment, while flecks, water and grime stay on the panel.
      float coat=(.042+.46*edge)*min(shine,1.)*(1.-glass);
      outgoingLight=outgoingLight*(1.-.39*coat)+coat*hdr*.49;
      if(upgrade>.5 && vViewPosition.z<14.){
        vec2 coord=vec2(panelPoint.x+panelPoint.z*.57,panelPoint.y+panelPoint.z*.26);
        float fleck=fract(52.982*fract(dot(floor(coord*182.),vec2(.06711,.00584))));
        float splash=1.-smoothstep(.16,.56+.18*fleck,panelPoint.y);
        outgoingLight=mix(outgoingLight,vec3(.073,.054,.042),splash*(.07+.22*rain)*(.45+fleck));
        outgoingLight+=coat*.035*(fleck-.5);
      }
      outgoingLight*=mix(localLight,vec3(1.),showroom)*(1.-.36*shelter);
      if(showroom>.5){
        // Fixed softboxes in world space. Fade the outdoor accents in the studio.
        vec3 stripDir=normalize(vec3(.42,.85,-.32));
        float key=smoothstep(.965,.997,dot(r,stripDir));
        outgoingLight=outgoingLight*.68+vec3(.58,.67,.78)*key*shine;
      }
      if(climate>.5){
        float up=max(0.,inverseTransformDirection(normal,viewMatrix).y);
        if(climate>2.5) outgoingLight=mix(outgoingLight,vec3(.62,.7,.81),.46*up*up*snow);
        else if(climate<1.5){
          outgoingLight+=rain*sky*(.12+.2*edge)*up;
          if(upgrade>.5 && vViewPosition.z<13.){
            vec2 grid=(panelPoint.xz+panelPoint.y*vec2(.47,.65))*34.;
            vec3 seed=fract(floor(grid).xyx*vec3(.1031,.11369,.13787));
            seed+=dot(seed,seed.yzx+19.19);
            vec2 drop=fract(grid)-.21-.58*fract((seed.xx+seed.yz)*seed.zy);
            float bead=1.-smoothstep(.009,.03,dot(drop,drop));
            outgoingLight+=rain*bead*(vec3(.15,.21,.27)*smoothstep(-.07,.13,drop.y)-outgoingLight*.22)*(.42+up);
          }
        }
        else outgoingLight=mix(outgoingLight,vec3(.16,.21,.29),.095);
      }
      #include <opaque_fragment>
    `,
          )));
    }),
    g
  );
}
const ni = [0, 3664639, 16721268, 6946606, 10181370, 16739089],
  Ui = new Map();
function up(s) {
  const A = s.array.byteOffset || s;
  if (!Ui.has(A)) {
    const e = new hA(),
      t = [],
      n = [];
    for (let a = 0; a < s.count; a++) {
      const g = e.fromBufferAttribute(s, a).getHex();
      ((g === 66051 || g === 16711935) && t.push(a * 3), (g === ni[1] || g === 15885081) && n.push(a * 3));
    }
    Ui.set(A, { paint: t, neon: n });
  }
  return Ui.get(A);
}
function Ki(s) {
  let A = 0,
    e = 0;
  return (t, n) => {
    if (n < 0) return ((A = t), (e = 0), A);
    const a = A - t,
      g = e + s * a,
      i = Math.exp(-s * n);
    return ((e = (e - g * s * n) * i), (A = t + (a + g * n) * i), A);
  };
}
function brakeHardware(parent, carIndex) {
  const parts = new Ze(),
    color = [0xff4520, 0xc8ec4a, 0xdda036, 0xff244a, 0x744238, 0xecad32, 0x2187d8, 0xbc1a17, 0x767981,0x307acf,0xc93224][
      carIndex
    ];
  const disc = ys(parts, new wf(0.267, 0.267, 0.026, 32), 0x6b717d, ae, 0, 0, 0);
  disc.rotation.z = Math.PI / 2;
  for (let j = 0; j < 20; j++) {
    const a = (j * Math.PI) / 10;
    Se(parts, 0.015, 0.206 * Math.cos(a), 0.206 * Math.sin(a), 0.004, 0.017, 0.017, 0x151625, ae);
  }
  Se(parts, 0.017, 0, 0.218, 0.087, 0.24, 0.105, color, ae);
  Se(parts, 0.062, 0, 0.22, 0.004, 0.116, 0.018, 0xeee4cf, ae);
  mergeCarParts(parts);
  const brakes = new Gs(parts.children[0].geometry, ae, 4);
  brakes.layers.set(1);
  parent.add(brakes);
  const hub = new ne();
  return (wheel, j, steer, visible) => {
    brakes.visible = visible;
    if (!visible) return;
    hub.position.copy(wheel.position);
    hub.position.x *= 1.025;
    hub.rotation.y = steer;
    hub.updateMatrix();
    brakes.setMatrixAt(j, hub.matrix);
    if (j === 3) brakes.instanceMatrix.needsUpdate = true;
  };
}
// Bend the complete bumper assembly once, including lamps and brightwork.
// Transform normals with the inverse transpose of the local deformation.

function curveBody(root,amount){
  root.traverse(part=>{
    if(!part.isMesh || part.isInstancedMesh)return;
    const {position:p,normal:n}=part.geometry.attributes;
    if(!n)return;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getZ(i),edge=Math.max(0,Math.abs(x)-.47),end=Math.max(0,Math.abs(z)-1.9);
      if(!edge||!end)continue;
      const bend=amount*edge*edge*end;
      p.setZ(i,z-Math.sign(z)*bend);
      const nz=n.getZ(i)/(1-amount*edge*edge);
      const nx=n.getX(i)+2*amount*edge*end*Math.sign(x*z)*nz,ny=n.getY(i);
      const len=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;
      n.setXYZ(i,nx/len,ny/len,nz/len);
    }
  });
}
function buildCar(carIndex = 0, spec = stockSpec(carIndex), bot = !1, detailed = !1) {
  const n = carIndex === 1,
    a = carIndex === 2,
    g = carIndex === 3,
    i = new Ze(),
    r = new Ze(),
    I = paintMaterial(spec.coat, detailed),
    C = new Ve({ vertexColors: !0 }),
    o = { paint: I, satin: ae, flat: Ce, leds: C },
    c = ["exhaust" + spec.exhaust];
  C.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying vec3 lens;\n" +
      shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n lens=position;");
    shader.fragmentShader =
      "varying vec3 lens;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
      #include <color_fragment>
      float lines=.5+.5*cos(lens.x*215.);
      float prism=(1.-smoothstep(.004,.019,fwidth(lens.x)))*lines;
      diffuseColor.rgb*=.91+.38*prism;
      diffuseColor.rgb+=vec3(.11,.035,.015)*prism;
    `,
      );
  };
  c.unshift("car" + carIndex);
  (spec.wing && c.push("wing" + spec.wing),
    spec.kit && c.push("kit1"),
    spec.light && c.push("light1"));
  const l = new hA(spec.color),
    v = new hA(ni[spec.light]),
    w = {};
  for (const { type: S, g: X } of c.flatMap((J) =>
    unpackMeshes(J),
  ))
    (w[S] ??= []).push(X);
  for (const [S, X] of Object.entries(w)) {
    const J = X.length === 1 ? X[0].clone() : vo(X);
    let y = 0;
    for (const V of X) {
      const R = up(V.attributes.color);
      if (R.paint.length || (spec.light && R.neon.length)) {
        const F = J.attributes.color.array;
        for (const O of R.paint) l.toArray(F, y + O);
        if (spec.light) for (const O of R.neon) v.toArray(F, y + O);
      }
      y += V.attributes.color.array.length;
    }
    r.add(new le(J, o[S]));
  }
  const rims = new Gs(wheelGeometry(spec.rims), wheelFinish, 4);
  rims.instanceMatrix.setUsage(_c);
  rims.frustumCulled = false;
  if (!bot) {
    rims.layers.set(1);
    rims.layers.enable(3);
  }
  i.add(rims);
  // Keep the cheap baked rubber at medium distances. One instanced
  // low-poly hub supplies actual moving spokes instead of static dark discs.
  let hubs;
  if (bot) {
    const group = new Ze();
    for (let j = 0; j < 5; j++)
      Se(group, 0.145, 0, 0, 0.042, 0.53, 0.055, j === 0 ? 0xffcf87 : 0x98a2b8, Ce).rotation.x =
        (j * Math.PI) / 5;
    mergeCarParts(group);
    hubs = new Gs(group.children[0].geometry, Ce, 4);
    hubs.instanceMatrix.setUsage(_c);
    hubs.frustumCulled = hubs.visible = false;
    i.add(hubs);
  }
  const hub = detailed && !bot && brakeHardware(i, carIndex);
  const fine = fittings(carIndex, spec);
  r.add(fine);
  curveBody(r,carIndex===4||carIndex===8?.36:.68);
  i.add(r);
  const B = document.createElement("canvas");
  ((B.width = 256), (B.height = 64));
  const z = B.getContext("2d");
  ((z.fillStyle = "#c7c9cc"),
    z.fillRect(0, 0, 256, 64),
    (z.fillStyle = "#14102a"),
    (z.font = "bold 39px sans-serif"),
    (z.textAlign = "center"),
    z.fillText(spec.plate || plateDefaults[carIndex], 135, 47, 223));
  const p = new le(new it(0.56, 0.128), new Ve({ map: new La(B) }));
  (p.position.set(
    0,
    carIndex === 4 ? 0.729 : 0.46,
    carIndex === 4 ? 2.267 : 2.251,
  ),
    r.add(p),
    (z.fillStyle = "#234baa"),
    z.fillRect(0, 0, 18, 64),
    (z.fillStyle = "#fff"),
    (z.font = "bold 10px sans-serif"),
    z.fillText("TR", 9, 57),
    (r.position.y = 0.04 * (spec.stance - 1)),
    i.scale.set(
      carIndex === 4 ? 0.9 : g ? 1.09 : n ? 0.93 : 1,
      a ? 1.04 : 1,
      n ? 0.881 : a ? 1.126 : g ? 1.068 : 1,
    ));
  const d = distantBody(carIndex, spec, bot);
  d.traverse((part) => part.layers.set(2));
  i.add(d);
  // The two near tiers share a sprung body. The third has rotating
  // wheel faces on the reduced shell, the fourth is a silhouette.
  const mid = new Ze();
  if (bot) {
      for (const { type, g: shape } of unpackMeshes("carBot" + carIndex)) {
        const mesh = shape.clone(),
          colors = mesh.attributes.color;
        for (const offset of up(shape.attributes.color).paint) l.toArray(colors.array, offset);
        mid.add(new le(mesh, o[type]));
      }
    if (spec.wing) {
      const wing = new Ze();
      Se(wing, 0, 1.165, 2, 2.14, 0.072, 0.26, 0x202332, Ce);
      mergeCarParts(wing);
      mid.add(wing);
    }
    curveBody(mid,carIndex===4||carIndex===8?.36:.68);
    mid.visible = d.visible = false;
    i.add(mid);
  } else {
    r.traverse((part) => {
      part.layers.set(1);
      part.layers.enable(3);
    });
  }
  // The chassis moves as a group. Local attachment transforms are static.
  i.traverse((part) => {
    if (!part.isMesh) return;
    part.updateMatrix();
    part.matrixAutoUpdate = false;
  });
  if (bot) {
    // Copy only while assembling this grid. Identical stock cars share all
    // geometry and their plate, never brake brightness or wheel transforms.
    const trimIndex = r.children.indexOf(fine);
    i.duplicate = () => {
      const twin = i.clone(false);
      const shell = r.clone(),
        far = d.clone(),
        reduced = mid.clone();
      const wheels = rims.clone(),
        spokes = hubs.clone(),
        leds = C.clone();
      leds.onBeforeCompile = C.onBeforeCompile;
      twin.add(wheels, spokes, shell, far, reduced);
      twin.traverse((part) => {
        if (part.material === C) part.material = leds;
      });
      return driveRig(twin, spec, shell, far, reduced, shell.children[trimIndex], wheels, spokes, leds);
    };
  }
  return driveRig(i, spec, r, d, mid, fine, rims, hubs, C, p, hub);
}
function driveRig(i, spec, r, d, mid, fine, rims, hubs, C, plateOwner, hub) {
  const f = [];
  for (const X of [-1, 1])
    for (const J of [-1.435, 1.435]) {
      const y = new ne();
      y.position.set(X * 0.964, 0.41, J);
      f.push(y);
    }
  let level = 0;
  const exits = [13, 29, 68],
    entries = [10, 24, 59];
  i.userData.lod = 0;
  i.distance = (range) => {
    let next = level;
    while (next < 3 && range > exits[next]) next++;
    while (next > 0 && range < entries[next - 1]) next--;
    if (level === next) return;
    i.userData.lod = level = next;
    fine.visible = level === 0;
    r.visible = rims.visible = level < 2;
    mid.visible = hubs.visible = level === 2;
    d.visible = level === 3;
  };
  const Q = Ki(14),
    m = Ki(16),
    N = Ki(20),
    P = r.position.y;
  const rotations = new Float64Array(4);
  let h = null;
  return (
    (i.drive = (S, X, showBrakes = false) => {
      C.color.setScalar(hg.showroom.value ? 0.48 : S.braking ? 2.65 : 1.21);
      if (level === 3) return;
      const rolling = level === 2 ? hubs : rims;

      // Ackermann steering. The inside front wheel follows a tighter arc.
      const tangent = Math.tan(S.steer * 0.34);
      for (const R of f) {
        const F = R.position.z >= 0 ? 0 : S.dynamics
          ? -(R.position.x < 0 ? S.dynamics.steerL : S.dynamics.steerR)
          : -Math.atan2(2.87 * tangent, 2.87 - R.position.x * tangent);
        const idx = (R.position.z < 0 ? 0 : 2) + (R.position.x < 0 ? 0 : 1);
        const wheels = S.dynamics?.wheels;
        const spin = wheels ? wheels[8 + idx] : 0;
        rotations[idx] =
          (rotations[idx] - (S.speed * X * (1 + xe(spin * 0.18, -0.95, 0.42))) / 0.41) % (2 * Math.PI);
        const angle = rotations[idx];
        R.position.y = 0.41 + (wheels ? wheels[idx] * 0.18 : 0);
        const steer = F + (R.position.x < 0 ? Math.PI : 0);
        if (hub) hub(R, idx, steer, showBrakes);
        R.rotation.set(
          R.position.x < 0 ? -angle : angle,
          steer,
          Math.sign(R.position.x) * spec.camber * 0.057,
          "YZX",
        );
        R.updateMatrix();
        rolling.setMatrixAt(idx, R.matrix);
      }
      rolling.instanceMatrix.needsUpdate = true;
      if (level === 2) return;
      const J = h === null || !X ? 0 : ba.clamp((S.speed - h) / X, -18, 13);
      h = S.speed;
      const travel = S.dynamics;
      const y = ba.clamp((travel ? travel.ay * 9.81 : S.yaw * S.speed) * 0.0025, -0.052, 0.052);
      ((r.rotation.z = Q(y, X)), (r.rotation.x = m((travel ? travel.ax * 9.81 : J) * 0.0023, X)));
      const V = Math.min(1, S.speed / 25) * 0.006 * Math.sin(S.elapsed * 26);
      r.position.y = P + N(V - Math.abs(y) * 0.4 - Math.max(0, S.hit) * 0.11, X);
    }),
    (i.dispose = () => {
      (i.traverse((S) => {
        if (plateOwner && S !== rims) S.geometry?.dispose();
        if (S.isInstancedMesh) S.dispose();
      }),
        plateOwner?.material.map.dispose(),
        plateOwner?.material.dispose(),
        C.dispose());
    }),
    (i.reset = () => {
      (rotations.fill(0),
        (h = null),
        Q(0, -1),
        m(0, -1),
        N(0, -1),
        (r.position.y = P),
        r.rotation.set(0, 0, 0));
    }),
    i
  );
}
