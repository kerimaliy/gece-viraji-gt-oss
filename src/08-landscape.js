// Static terrain is built once, in world space. The two ridges share a draw.
function ridgeline() {
  const position = [],
    colour = [],
    index = [];
  const count = 384;
  for (let band = 0; band < 2; band++) {
    const first = position.length / 3;
    for (let i = 0; i <= count; i++) {
      const a = (i * 2 * Math.PI) / count;
      const h =
        40 +
        band * 38 +
        18 * Math.sin(5 * a + band) +
        10 * Math.sin(11 * a) +
        7 * Math.sin(19 * a) +
        3.3 * Math.sin(39 * a) +
        2.2 * Math.sin(91 * a);
      for (let j = 0; j < 10; j++) {
        const t = j / 9;
        const relief =
          Math.sin(a * 37 + t * 6) + 0.7 * Math.cos(a * 119 - t * 8) + 0.35 * Math.cos(a * 147 + t * 14);
        const r = 216 + band * 53 + t * 34 + 5 * relief;
        const y = -49 + (h + 49) * t + relief * t * 2;
        position.push(63 + r * Math.cos(a), y, -11 + r * Math.sin(a));
        const face = Math.sin(a * 71 + 6 * t) + 0.52 * Math.cos(139 * a - 7 * t);
        const rock = (0.035 + 0.035 * band + 0.013 * relief + 0.021 * t) * (1 + face * 0.38);
        const ice = (0.16 + 0.23 * band) * ba.smoothstep(y + 8 * relief - 10 * face, 51 + 14 * band, 73 + 15 * band);
        colour.push(rock * 0.68 + ice * 0.67, rock * 0.96 + ice * 0.74, rock * 1.65 + ice * 0.92);
        const k = first + i * 10 + j;
        if (i * j) index.push(k - 11, k - 1, k, k, k - 10, k - 11);
      }
    }
  }
  const geo = new ke();
  geo.setAttribute("position", new Ee(new Float32Array(position), 3));
  geo.setAttribute("color", new Ee(new Float32Array(colour), 3));
  geo.setIndex(index);
  return new le(indexRibbon(geo,9*6*12), new Ve({ vertexColors: true, side: ct, fog: false }));
}

// A paired set of seed-grown foliage cutouts. Branches and blossoms are
// rasterised once into an atlas, not drawn as thousands of transparent meshes.
const canopyAtlases = new Map();
function growCanopy(cherry) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d");
  let seed = 1203;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function branch(x, y, endX, endY, width) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.strokeStyle = "#28212e";
    ctx.lineWidth = width;
    ctx.stroke();
  }
  if (cherry) {
    function twig(x, y, angle, size, depth) {
      const ex = x + size * Math.sin(angle),
        ey = y - size * Math.cos(angle);
      branch(x, y, ex, ey, depth * depth * 0.52);
      if (depth > 1) {
        for (const delta of [-0.65, 0, 0.65])
          twig(
            ex,
            ey,
            angle * 0.73 + delta + random() * 0.55 - 0.275,
            size * (0.6 + random() * 0.26),
            depth - 1,
          );
      } else {
        for (let p = 0; p < 130; p++) {
          const dx = (random() + random() - 1) * 48,
            dy = (random() + random() - 1) * 34;
          const light = Math.max(0, Math.min(4, Math.floor(2.7 - dy / 12 - ey / 165 + random() * 1.55)));
          ctx.fillStyle = ["#442037", "#77254c", "#ac3958", "#ed799a", "#ffc4d1"][light];
          ctx.beginPath();
          ctx.arc(ex + dx, ey + dy, random() * 5 + 1, 0, 6.29);
          ctx.fill();
        }
      }
    }
    twig(256, 516, 0.04, 144, 6);
  } else {
    branch(256, 512, 256, 22, 13);
    for (let i = 0; i < 155; i++) {
      const y = 455 - i * 2.77;
      const length = (y * 0.355 + 7) * (0.53 + random() * 0.63) * (i % 2 ? 1 : -1);
      for (let j = 0; j < 68; j++) {
        const t = random(),
          x = 256 + length * t,
          h = y + Math.sin(t * 2.8) * 26 + t * 17;
        ctx.fillStyle = ["#081626", "#12283a", "#203b46", "#325059"][Math.floor(random() * 4)];
        ctx.beginPath();
        ctx.moveTo(x - 11, h + 9);
        ctx.lineTo(x + 9, h + 7);
        ctx.lineTo(x + length * 0.08, h - 8 - random() * 35);
        ctx.fill();
      }
    }
  }
  return canvas;
}
function canopyMaterial(cherry) {
  if (!canopyAtlases.has(cherry)) canopyAtlases.set(cherry, growCanopy(cherry));
  const map = new La(canopyAtlases.get(cherry));
  map.colorSpace = ve;
  return new Ve({ map, alphaTest: 0.41, side: ct });
}
function makeForest(geometry, blossom) {
  const tree = new ne();
  const material = canopyMaterial(blossom);
  const group = new Ze();
  // Short sections give the renderer useful bounds even on tight switchbacks.
  for (let start = 0; start < 640; start += 80) {
    const stand = new Gs(geometry, material, 80);
    let count = 0;
    for (let i = start; i < start + 80; i += 4) {
      for (const sign of [-1, 1]) {
        const seed = Math.sin(i * 47 + sign * 31);
        const pos = offsetPoint(i, sign * (blossom ? 16.7 + seed * 2 : 29 + seed * 7));
        if (routePoints.some((p) => (p.x - pos.x) ** 2 + (p.z - pos.z) ** 2 < 14 ** 2)) continue;
        const h = (blossom ? 10 : 17) + seed * 3;
        tree.scale.set(h * (blossom ? 1.07 : 0.79), h, 1);
        tree.position.set(pos.x, heightAt(pos.z) + h * 0.5 - 0.38, pos.z);
        for (let j = 0; j < 2; j++) {
          tree.rotation.y = seed + j * Math.PI * 0.5;
          tree.updateMatrix();
          stand.setMatrixAt(count, tree.matrix);
          stand.setColorAt(count++, new hA().setScalar(0.74 + 0.22 * seed));
        }
      }
    }
    stand.count = count;
    stand.computeBoundingSphere();
    group.add(stand);
  }
  return group;
}
function landscape(scene) {
  const hills = ridgeline();
  hills.scale.set(circuitScale,1,circuitScale);
  hills.renderOrder=4;
  scene.add(hills);
  let woods = [],
    route = -1;
  function changeRoute(){
    hills.material.fog = routeIndex !== 2;
    hills.visible = [2, 6, 7, 8].includes(routeIndex);
    if (route === routeIndex) return;
    route = routeIndex;
    for (const forest of woods) {
      scene.remove(forest);
      forest.children[0].material.map.dispose();
      forest.children[0].material.dispose();
      forest.children[0].geometry.dispose();
      for (const stand of forest.children) stand.dispose();
    }
    woods = [];
    if (route === 2) {
      woods.push(makeForest(new it(), false));
      woods.push(makeForest(new it(), true));
      for (const wood of woods) wood.scale.copy(hills.scale);
      scene.add(...woods);
    }
  }
  changeRoute.hills=hills;
  return changeRoute;
}

// Recessed drain covers, curb blocks and weathered shoulder paint follow the
// sampled road spline, including the vertical profile of the mountain stage.
function shoulders() {
  const verts = [],
    uv = [],
    indices = [];
  for (const sign of [-1, 1]) {
    for (let i = 0; i <= 640; i++) {
      const edge = verts.length / 3;
      for (const [offset, h, u] of [
        [8.18, 0.024, 0],
        [8.67, 0.025, 0.57],
        [8.8, 0.115, 0.65],
        [9.36, 0.118, 1],
      ]) {
        const p = edgePoint(i, sign * offset);
        verts.push(p.x, heightAt(p.z) + h, p.z);
        uv.push(u, i * routeSpacing);
      }
      if (i) for (let k = edge; k < edge + 3; k++) indices.push(k - 4, k, k + 1, k + 1, k - 3, k - 4);
    }
  }
  const geo = new ke();
  geo.setAttribute("position", new Ee(new Float32Array(verts), 3));
  geo.setAttribute("uv", new Ee(new Float32Array(uv), 2));
  geo.setIndex(indices);
  const mat = new Dt({
    side: ct,
    vertexShader: `varying vec2 lane;void main(){lane=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 lane;void main(){
      float d=1./gl_FragCoord.w;
      float u=lane.x,v=lane.y;
      float slot=step(.14,fract(v*6.))*step(.18,u)*step(u,.47);
      float pale=step(1.,mod(v,2.));
      vec3 curb=mix(vec3(.32,.034,.022),vec3(.47,.52,.6),pale);
      vec3 c=u<.57 ? mix(vec3(.065,.084,.11),vec3(.009,.014,.023),slot) : curb*(u<.65?.31:.8);
      if(u<.105)c=vec3(.63,.62,.56);
      c*=.91+.09*sin(v*31.);
      gl_FragColor=vec4(mix(c,vec3(.047,.055,.092),smoothstep(18.,96.,d)),1.);
      #include <colorspace_fragment>
    }`,
  });
  const mesh = new le(indexRibbon(geo,18*16), mat);
  mesh.cullInstances=geo.selectBlocks;
  mesh.layers.set(1);
  return mesh;
}

// The bridge follows the same centreline and width as the collision surface.
function bridgeDeck() {
  const road = new ke(),
    p = [],
    indices = [];
  const slices=(grades[routeIndex]||cuts[routeIndex])?6:1,stride=slices+1;
  for (let j = 0; j <= 640; j++) {
    for (let i=0;i<=slices;i++) {
      const v = edgePoint(j, -10+20*i/slices);
      p.push(v.x, heightAt(v.z), v.z);
      const k=j*stride+i;
      if(j&&i)indices.push(k-stride-1,k-stride,k-1,k-1,k-stride,k);
    }
  }
  road.setAttribute("position", new Ee(new Float32Array(p), 3));
  road.setIndex(indices);
  return indexRibbon(road,6*slices*16);
}
function straitWater(uniforms) {
  const water = new le(
    new it(810, 810).rotateX(-Math.PI / 2),
    new Dt({
      uniforms: { day:hg.daylight,clock: uniforms.rainTime, image: uniforms.image, noise: uniforms.noise },
      vertexShader: `varying vec4 clip; varying vec2 water;
    void main(){
      vec4 world=modelMatrix*vec4(position,1.);
      water=world.xz;clip=projectionMatrix*viewMatrix*world;gl_Position=clip;
    }`,
      fragmentShader: `varying vec4 clip;varying vec2 water;
    uniform sampler2D image,noise;uniform float clock,day;
    void main(){
      vec2 uv=clip.xy/clip.w*.5+.5;
      vec2 wave=vec2(texture2D(noise,water*vec2(.009,.12)+clock*.014).r,
        texture2D(noise,water*vec2(.003,.043)-clock*.019).r)-.5;
      vec3 light=texture2D(image,vec2(1.-uv.x,uv.y)+wave*vec2(.052,.25)).rgb;
      vec3 c=vec3(.009,.034,.064)*(.9+wave.x)+light*max(.0,.45+wave.y*.9);
      c+=day*vec3(.007,.146,.198)*(.83+.42*wave.x);
      c+=vec3(.19,.43,.54)*smoothstep(.31,.49,wave.y)*(.15+.54*day);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`,
    }),
  );
  water.position.y = -3.7;
  water.layers.set(1);
  water.renderOrder = 3;
  return water;
}

// One baked vertex-colour batch for the islet, tower and quay.
function maidenTower() {
  const island = new Ze(),
    stone = 0xc48554,
    light = 0xffd192,
    slate = 0x272335;
  const box = (x, y, z, w, h, d, color) => Se(island, x, y, z, w, h, d, color, Ce);
  const drum = (y, top, base, h, color) => ys(island, new wf(top, base, h, 16), color, Ce, 0, y, 0);
  box(0, -2, 0, 25, 4, 17, 0x514249);
  box(0, 0.1, 0, 25.6, 0.35, 17.6, stone);
  box(4, 1.7, 0, 14, 3.4, 9, 0x95604f);
  box(4, 3.6, 0, 15, 0.38, 10, slate);
  for (let x = 3; x < 11; x += 1.3) box(x, 1.9, 0, 0.68, 1.5, 9.1, light);
  box(0, 6, 0, 6.8, 12, 6.8, stone);
  for (let level = 4; level < 12; level += 3.6) {
    box(0, level - 0.95, 0, 7, 0.22, 7, slate);
    for (const x of [-2, 0, 2]) {
      box(x, level, 0, 0.68, 1.3, 6.9, light);
      box(0, level, x, 6.9, 1.3, 0.68, light);
    }
  }
  drum(12, 5.5, 4, 1.7, slate);
  drum(12.85, 5.45, 5.45, 0.25, light);
  drum(14, 4, 4.2, 2.2, 0xffae50);
  for (let j = 0; j < 16; j++) {
    const angle = (j * Math.PI) / 8;
    box(4.17 * Math.cos(angle), 14, 4.17 * Math.sin(angle), 0.42, 2.4, 0.42, slate);
  }
  drum(15.4, 4.55, 4.9, 0.58, slate);
  drum(16.85, 3.1, 4.4, 2.4, 0x704758);
  drum(18.6, 0.52, 3.15, 1.35, slate);
  drum(21.4, 0.085, 0.17, 5.2, light);
  box(1.75, 22.8, 0, 3.5, 1.8, 0.16, 0xe62837);
  mergeCarParts(island);
  const tower = island.children[0];
  tower.position.set(44, 0, -82);
  tower.rotation.y = -0.5;
  return tower;
}

// Six-sided shell with a shared banded paper texture. No hidden cylinder caps.
function sakuraLanterns() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext("2d"),
    glow = ctx.createLinearGradient(0, 0, 0, 128);
  for (const [y, color] of [
    [0, "#bb1429"],
    [0.4, "#ffda79"],
    [0.62, "#ff9a43"],
    [1, "#bf192a"],
  ])
    glow.addColorStop(y, color);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 128);
  ctx.fillStyle = "#401728";
  for (let j = 0; j <= 128; j += 16) ctx.fillRect(0, j, 64, 2);
  ctx.fillRect(0, 0, 64, 7);
  ctx.fillRect(0, 121, 64, 7);
  const map = new La(canvas);
  map.colorSpace = ve;
  // Shape the lower rings into a post, sampling the dark rim in the same draw.
  const shape = new wf(0.24, 0.24, 0.85, 6, 3, true);
  const { position, uv } = shape.attributes;
  for (let i = 7; i < position.count; ++i) {
    const scale = i < 14 ? 1 : 0.2;
    position.setXYZ(i, position.getX(i) * scale, i < 21 ? -0.425 : -3.35, position.getZ(i) * scale);
    uv.setY(i, 0.025);
  }
  const mesh = new Gs(shape, new Ve({ map }), 128),
    matrix = new OA();
  let k = 0;
  for (let j = 0; j < 640; j += 10)
    for (const side of [-1, 1]) {
      const v = offsetPoint(j, side * 10.1);
      mesh.setMatrixAt(k++, matrix.makeTranslation(v.x, heightAt(v.z) + 3.26, v.z));
    }
  return mesh;
}

// A shared hull with a tapered bow, stepped cabins and two lit saloons.
function ferryFleet() {
  const group = new Ze(),
    hull = new Ze();
  group.name = "ferries";
  const box = (x, y, z, w, h, d, c) => Se(hull, x, y, z, w, h, d, c, Ce);
  const ivory = 0xc7c9bb,
    navy = 0x192940,
    amber = 0xffb44e;
  for (const [y, w, h, d, color] of [
    [0, 5, 1.4, 24, navy],
    [0.8, 5.7, 0.32, 25, 0xb34429],
    [1.4, 6, 1, 26, navy],
    [2, 6.2, 0.28, 26, ivory],
  ]) {
    box(0, y, 0, w, h, d, color);
    const bow = ys(hull, new wf(w * 0.48, w * 0.48, h, 16), color, Ce, 0, y, -d / 2);
    bow.scale.z = 1.55;
  }
  for (const y of [3, 5]) {
    box(0, y, 0, 5, 1.8, 21, ivory);
    box(0, y + 0.9, 0, 6, 0.22, 24, navy);
    box(0, y + 0.75, 0, 6, 0.12, 24, amber);
    box(0, y, 0, 5.05, 1, 20, navy);
    for (let j = -8; j <= 8; j++) box(0, y, j * 1.12, 5.1, 0.7, 0.78, j % 5 ? 0xffdb91 : 0x46607b);
    for (let j = -2; j <= 2; j++) box(j, y, 0, 0.74, 0.94, 21.1, 0xffdd98);
  }
  box(0, 6.9, -6, 4.8, 2, 6, ivory);
  box(0, 7, -6, 5, 1, 6.1, 0x264563);
  box(0, 8, -6, 5.6, 0.22, 7, navy);
  for (const z of [1, 6]) {
    ys(hull, new wf(0.89, 1.12, 3.9, 12), amber, Ce, 0, 7.7, z).rotation.x = 0.12;
    ys(hull, new wf(0.95, 0.95, 0.85, 12), navy, Ce, 0, 9.5, z + 0.22);
  }
  for(const side of [-1,1]){
    for(let i=-5;i<=5;i++){
      box(side*2.99,1.52,i*2.12,.15,.37,.32,0x050d1d);
      if(i%3===0)ys(hull,new hs(.35,.086,5,12),0xe55923,Ce,side*2.81,4.96,i*1.9).rotation.y=1.57;
    }
    box(side*.82,7.42,-9.08,.066,1.63,.05,navy);
  }
  box(0, 9, -5, 0.12, 6, 0.12, ivory);
  box(0, 11, -5, 3, 0.09, 0.09, ivory);
  box(0, 12, -5, 0.27, 0.27, 0.27, 0xff3528);
  for (const side of [-1, 1]) {
    box(side * 2.7, 7, -6, 0.33, 0.25, 0.43, side > 0 ? 0x48ff9a : 0xff3b26);
    box(side * 2.8, 6.65, 2, 0.06, 0.08, 17, ivory);
    for (let j = -5; j <= 10; j += 1.5) box(side * 2.8, 6.32, j, 0.065, 0.66, 0.065, ivory);
  }
  mergeCarParts(hull);
  const ship = hull.children[0];
  for (const [x, z, heading] of [
    [-48, -38, 0],
    [98, -73, 1.57],
    [214, -74, 0],
    [79, 59, 0],
  ]) {
    const boat = ship.clone();
    boat.userData = { x, z, heading };
    // A horizontal foam skirt follows the waterline, outside the mirror pass.
    const foam = new le(
      new it(14, 42).rotateX(-Math.PI / 2),
      new Dt({
        transparent: true,
        depthWrite: false,
        uniforms: { time: { value: 0 } },
        vertexShader: `varying vec2 local;
      void main(){local=position.xz;vec4 v=modelMatrix*vec4(position,1.);v.y=-3.65;
        gl_Position=projectionMatrix*viewMatrix*v;}`,
        fragmentShader: `varying vec2 local;uniform float time;
      void main(){
        float d=length(vec2(local.x,max(0.,abs(local.y)-12.)))-2.9;
        float ripples=.5+.5*sin(7.*d+sin(local.y*3.+time)-time*2.);
        float a=(1.-smoothstep(.0,2.7,abs(d)))*(.05+.24*ripples);
        gl_FragColor=vec4(.57,.82,.93,a);
      }`,
      }),
    );
    foam.layers.set(1);
    boat.add(foam);
    group.add(boat);
  }
  sail(group, 0);
  return group;
}
function sail(group, time) {
  group.children.forEach((boat, j) => {
    const { x, z, heading } = boat.userData,
      phase = time * 1.26 + j * 2;
    const travel = Math.sin(time * 0.07 + j) * 8;
    boat.position.set(
      x - Math.sin(heading) * travel,
      -3.62 + 0.18 * Math.sin(phase),
      z - Math.cos(heading) * travel,
    );
    boat.children[0].material.uniforms.time.value = time;
    boat.rotation.set(0.014 * Math.sin(phase * 0.83), heading, 0.029 * Math.cos(phase), "YXZ");
  });
}

// One instanced draw for the shrouds, fins, diffusers and support brackets.
function lampFixtures() {
  const unit = new Ze();
  Se(unit, 0, 0, 0, 3.74, 0.27, 0.63, 0x35455b, Ce);
  Se(unit, 0, -0.15, 0, 3.32, 0.09, 0.47, 0xfff1ce, Ce);
  for (let j = -3; j <= 3; j++) Se(unit, j * 0.48, 0, 0, 0.058, 0.36, 0.69, 0x192333, Ce);
  mergeCarParts(unit);
  const lights = new Gs(unit.children[0].geometry, Ce, 2 * Math.ceil(routePoints.length / 20));
  const pivot = new ne();
  let index = 0;
  for (let j = 0; j < routePoints.length; j += 20)
    for (const side of [-1, 1]) {
      if(routeIndex===5 && j>=24 && j<64)continue;
      pivot.position.copy(edgePoint(j, side * 9.3));
      pivot.position.y = heightAt(pivot.position.z) + 7.79;
      pivot.rotation.y = -headingAt(j);
      pivot.updateMatrix();
      lights.setMatrixAt(index++, pivot.matrix);
    }
  // Only near poles need the diffuser fins. The original low-detail arms
  // remain in the road batch. Upload a new subset only when it changes.
  const positions = lights.instanceMatrix.array.slice();
  const selected = new Int16Array(index).fill(-1);
  lights.frustumCulled = false;
  lights.instanceMatrix.setUsage(_c);
  lights.updateRangeForCar = (x, z) => {
    let count = 0,
      changed = false;
    for (let j = 0; j < index; j++) {
      const base = j * 16;
      if ((positions[base + 12] - x) ** 2 + (positions[base + 14] - z) ** 2 > 72 * 72) continue;
      if (selected[count] !== j) {
        selected[count] = j;
        for (let k = 0; k < 16; k++) lights.instanceMatrix.array[count * 16 + k] = positions[base + k];
        changed = true;
      }
      count++;
    }
    lights.count = count;
    if (changed) lights.instanceMatrix.needsUpdate = true;
  };
  return lights;
}
