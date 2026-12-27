// Modular cover centred on the same spline as the driving surface. Its vault
// clears the 12 m aerial camera. No separate collision walls inside the rails.
function underpass(at) {
  for (let j = 24; j < 64; j += 2) {
    const span = routeSpacing * 2 + 0.23;
    at(j, 0, 13.42, 24, 0.79, span, 0x252b3b);
    const bay = j % 8 === 0;
    for (const side of [-1, 1]) {
      const x = side * 10.12;
      at(j, x, 5.68, 1.05, 11.34, span, bay ? 0x353e4b : 0x657183);
      at(j, side * 8.45, 11.74, 4.95, 0.76, span, 0x2c3746, -side * 0.72);
      at(j, side * 9.52, 2.09, 0.2, 1.1, span, 0x202636);
      at(j, side * 9.42, 2.63, 0.08, 0.065, span, 0xf99134, 0, true);
      at(j, side * 9.36, 5.28, 0.28, 0.2, span * 0.88, 0xffddb1, 0, true);
      if (bay) {
        at(j, side * 9.48, 6, 0.34, 9, 0.34, 0x142331);
        at(j, side * 9.2, 3.1, 0.14, 0.54, 0.82, 0x51ede9, 0, true);
        if (side === 1) at(j, 0, 12.89, 17, 0.44, 0.41, 0x46566a);
      }
      at(j, side * 4.96, 12.55, 0.46, 0.12, span * 0.77, 0xe1f5ff, 0, true);
    }
  }
}
// A single sheet of supporters per row. Each character has a different
// stance, coat, scarf and skin tone. Mipped distant rows share the same atlas.
function grandstand(id) {
  const root = new Ze(),
    stands = new Ze(),
    hardware = new Ze(),
    far = new Ze();
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  let seed = 817;
  const rand = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const trim = [0xf7854f, 0xe55746, 0xff8dbf, 0x81daff, 0x40eece, 0xffba60, 0x9bd879, 0xff925e, 0x85cdff][id];
  const accent = "#" + trim.toString(16).padStart(6, "0");
  for (let row = 0; row < 2; row++)
    for (let i = 0; i < 30; i++) {
      ctx.save();
      ctx.translate(i * 34 + 16, row * 128 + 127);
      ctx.scale(0.92, 0.84 + 0.15 * rand());
      const coat = ["#162739", "#354772", "#d6dbd2", "#873143", accent, "#385050"][Math.floor(rand() * 6)];
      const skin = ["#d79573", "#aa7059", "#eab999", "#976551"][i % 4];
      const stroke = (x, y, u, v, width, color) => {
        ctx.lineCap = "round";
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(u, v);
        ctx.stroke();
      };
      for (const k of [-1, 1]) stroke(k * 5, -41, k * (6 + rand() * 7), 0, 9, "#1e283f");
      stroke(0, -72, 0, -46, 23, coat);
      for (const k of [-1, 1]) {
        const hand = rand() > 0.52 ? -95 - rand() * 15 : -49;
        stroke(k * 9, -71, k * 16, hand, 8, coat);
        stroke(k * 16, hand, k * 16, hand - 3, 6, skin);
      }
      stroke(-8, -80, 8, -78, 5, i % 2 ? accent : "#ede5d3");
      stroke(0, -87, -1, -92, 14, skin);
      stroke(-6, -95, 6, -95, 6, "#2e2330");
      if (i % 3 === 2) stroke(-7, -97, 10, -96, 5, accent);
      ctx.restore();
    }
  const atlas = new La(canvas);
  atlas.colorSpace = ve;
  const mat = new Ve({ map: atlas, alphaTest: 0.4, side: ct });
  const seats = new ke(),
    vertices = [],
    uv = [],
    idx = [];
  for (let row = 0; row < 4; row++) {
    const x = row * 0.86,
      y = 0.8 + row * 0.62,
      k = row * 4;
    vertices.push(x, y, -9, x, y, 9, x, y + 2.24, 9, x, y + 2.24, -9);
    const v = (row % 2) * 0.5;
    uv.push(0, v, 1, v, 1, v + 0.5, 0, v + 0.5);
    idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
    Se(stands, x, y * 0.5 - 0.47, 0, 0.89, y + 0.91, 18, 0x344259, Ce);
  }
  seats.setAttribute("position", new Ee(new Float32Array(vertices), 3));
  seats.setAttribute("uv", new Ee(new Float32Array(uv), 2));
  seats.setIndex(idx);
  stands.add(new le(seats, mat));
  for (let j = -9; j <= 9; j += 3) {
    Se(hardware, 3.35, 3.1, j, 0.142, 6.2, 0.13, 0x394a62, Ce);
    Se(hardware, 1.3, 5.86, j, 5.07, 0.115, 0.118, 0x55647b, Ce).rotation.z = -0.14;
    Se(hardware, -0.39, 1, j, 0.05, 1.6, 0.06, 0xbecadb, Ce);
  }
  for (const h of [1, 1.75]) Se(hardware, -0.39, h, 0, 0.055, 0.05, 18.1, 0xaeafbb, Ce);
  Se(hardware, 1.35, 6.15, 0, 5.27, 0.18, 18.63, 0x212739, Ce).rotation.z = -0.14;
  Se(hardware, -1.25, 6.51, 0, 0.16, 0.128, 18.65, trim, Ce);
  Se(far, 1.28, 2.25, 0, 3, 3.95, 18, 0x384260, Ce);
  Se(far, 1.25, 6.16, 0, 5, 0.25, 18.61, 0x212739, Ce).rotation.z = -0.14;
  Se(far, -1.25, 6.51, 0, 0.16, 0.128, 18.65, trim, Ce);
  mergeCarParts(far);
  mergeCarParts(hardware);
  // Fixed seats use a separate cutout material. Merge only the concrete.
  const crowd = stands.children.at(-1);
  stands.remove(crowd);
  mergeCarParts(stands);
  stands.add(crowd, hardware);
  root.add(stands, far);
  const station = id === 5 ? 10 : id === 1 ? 46 : id === 3 ? 25 : 21;
  root.position.copy(edgePoint(station, 11.9));
  root.position.y = heightAt(root.position.z);
  root.rotation.set(-Math.atan(slopeAt(root.position.z)), -headingAt(station), 0);
  root.updateRangeForCar = (x, z) => {
    const d = (x - root.position.x) ** 2 + (z - root.position.z) ** 2;
    stands.visible = d < (stands.visible ? 113 ** 2 : 99 ** 2);
    far.visible = !stands.visible;
  };
  return root;
}
// A thin, double-sided mesh for the flock. Fold the wings in the vertex
// stage, keeping the trajectory deterministic during a replay.
function gulls() {
  const geo = new ke(),
    v = [];
  for (let i = 0; i < 13; i++) {
    const x = (i % 2 ? 1 : -1) * i * 1.61,
      y = 1.7 * Math.sin(i * 7),
      z = -i * 1.9;
    for (const sign of [-1, 1])
      v.push(
        x,
        y,
        z - 0.32,
        x + sign * 0.53,
        y + 0.15,
        z,
        x,
        y,
        z + 0.33,
        x + sign * 0.53,
        y + 0.15,
        z,
        x + sign * 0.99,
        y,
        z + 0.28,
        x,
        y,
        z + 0.33,
      );
  }
  geo.setAttribute("position", new Ee(new Float32Array(v), 3));
  const time = { value: 0 };
  const flock = new le(
    geo,
    new Dt({
      side: ct,
      uniforms: { time, day: hg.daylight },
      vertexShader: `uniform float time;void main(){
      vec3 p=position;
      if(gl_VertexID%6==4)p.y+=.38*sin(time*4.3+float(gl_VertexID/12));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
      fragmentShader: `uniform float day;void main(){
      gl_FragColor=vec4(mix(vec3(.36,.42,.51),vec3(.046,.066,.089),day),1.);
      #include <colorspace_fragment>
    }`,
    }),
  );
  const group = new Ze();
  group.add(flock);
  group.userData.animate = (t) => {
    time.value = t;
    flock.position.set(
      -14 + 35 * Math.sin(t * 0.17),
      12 + 2 * Math.sin(t * 0.46),
      -64 + 19 * Math.cos(t * 0.17),
    );
    flock.rotation.y = -t * 0.17;
  };
  return group;
}
function raceFlags() {
  const root = new Ze(),
    rack = new Ze(),
    geo = new ke(),
    vertices = [],
    st = [],
    indices = [];
  for (const sign of [-1, 1])
    for (let i = 0; i < 4; i++) {
      const index = routeIndex === 5 ? 12 + i * 3 : 14 + i * 4,
        point = edgePoint(index, sign * 10.26),
        y = heightAt(point.z);
      Se(rack, point.x, y + 2.85, point.z, 0.056, 5.7, 0.056, 0xaebcc1, Ce);
      for (let j = 0; j <= 6; j++) {
        const k = vertices.length / 3,
          x = point.x + j * 0.235;
        vertices.push(x, y + 4.62, point.z, x, y + 5.66, point.z);
        st.push(j / 6, 0, j / 6, 1);
        if (j) indices.push(k - 2, k, k - 1, k - 1, k, k + 1);
      }
    }
  geo.setAttribute("position", new Ee(new Float32Array(vertices), 3));
  geo.setAttribute("uv", new Ee(new Float32Array(st), 2));
  geo.setIndex(indices);
  const clock = { value: 0 };
  root.add(
    new le(
      geo,
      new Dt({
        side: ct,
        uniforms: { clock },
        vertexShader: `uniform float clock;varying vec2 p;varying float fold;void main(){
      vec3 v=position;p=uv;
      fold=sin(uv.x*7.+v.z-clock*4.8+uv.y*.6);
      v.z+=uv.x*.29*fold;v.y+=uv.x*(fold*.12-.15);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
    }`,
        fragmentShader: `varying vec2 p;varying float fold;void main(){
      float square=mod(floor(p.x*6.)+floor(p.y*4.),2.);
      vec3 flag=mix(vec3(.006,.017,.04),vec3(.82,.88,.95),square);
      gl_FragColor=vec4(flag*(.69+.23*fold),1.);
      #include <colorspace_fragment>
    }`,
      }),
    ),
  );
  mergeCarParts(rack);
  root.add(rack);
  root.userData.animate = (t) => (clock.value = t);
  return root;
}
// Catenary service lines use one ribbon-free, merged mesh. No lineWidth
// dependency or floating anchors at the edge of the playable district.
function overheadLines() {
  const rack = new Ze();
  for (const x of [-11.7, 111.7])
    for (let span = 0; span < 3; span++) {
      const z = -150 + span * 100;
      for (let i = 0; i < 8; i++) {
        const h = (k) => 6.87 - 1.74 * Math.sin((k * Math.PI) / 8),
          dy = h(i + 1) - h(i);
        Se(
          rack,
          x,
          (h(i) + h(i + 1)) / 2,
          z + (i + 0.5) * 12.5,
          0.044,
          0.044,
          Math.hypot(12.5, dy),
          0x111b2b,
          Ce,
        ).rotation.x = -Math.atan2(dy, 12.5);
      }
    }
  mergeCarParts(rack);
  return rack;
}
function rockFaces(material) {
  // Eroded tuff layers follow the formation rather than stretching vertically
  // with each separate instance. The lower flutes collect cooler sediment.
  material.onBeforeCompile = (shader) => {
    shader.uniforms.day = hg.daylight;
    shader.vertexShader =
      "varying vec3 strata;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      vec3 centre=instanceMatrix[3].xyz;
      float phase=centre.x*.23+centre.z*.36;
      float level=position.y*length(instanceMatrix[1].xyz);
      float wind=sin(phase+level*.62)*.065+sin(level*2.+phase)*.035;
      transformed.xz*=1.+wind+.086*sin(position.x*11.+position.z*8.);
      transformed.x+=.19*position.y*sin(phase);
      strata=(instanceMatrix*vec4(transformed,1.)).xyz;
    `,
      );
    shader.fragmentShader =
      "uniform float day; varying vec3 strata;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
      float bed=strata.y+.21*sin(strata.z*1.9+strata.x*.54)+.3*sin(strata.x);
      float t=sin(bed*2.4)+.3*cos(12.*bed)+.27*cos((strata.x+strata.z)*6.);
      float layer=smoothstep(.7,1.55,t);
      outgoingLight*=mix(vec3(.21,.22,.34),vec3(.82,.86,.89),day)*(.79+.14*t);
      outgoingLight+=layer*vec3(.14,.092,.051)*(.37+.6*day);
      #include <opaque_fragment>
    `,
      );
  };
}
function balloonFabric(material) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.day = hg.daylight;
    shader.vertexShader =
      "varying vec2 textile;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      textile=uv;
      transformed.xz*=(.961+.039*cos(uv.x*62.83185))*(.63+.37*smoothstep(-1.,.1,position.y));
    `,
      );
    shader.fragmentShader =
      "uniform float day; varying vec2 textile;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
      float rib=cos(textile.x*62.83185);
      float stripe=smoothstep(.21,.24,abs(fract(textile.x*5.)-.5));
      outgoingLight=mix(outgoingLight,vec3(.97,.71,.35),stripe*.84)*(.84+.16*rib)*(.46+.44*day);
      outgoingLight+=vec3(1.,.26,.02)*(1.-smoothstep(.11,.5,textile.y));
      #include <opaque_fragment>
    `,
      );
  };
}

// One indexed deck including the bevel, hazard stripes and reflective arrows.
function stuntLane(root, part, lane) {
  const pos=[], rgb=[], indices=[], tint=new hA();
  const {index,side}=lane, angle=headingAt(index), p=routePoint(index);
  const s=Math.sin(angle),c=Math.cos(angle);
  function vertex(x,d,dy=0) {
    const z=p.z+x*side*s-d*c;
    pos.push(p.x+x*side*c+d*s, heightAt(z)+deckLift(d,x,lane)+.045+dy,z);
    rgb.push(tint.r,tint.g,tint.b);
  }
  function strip(x,y,d,length,color,rise=0,dy=0) {
    tint.setHex(color);
    const n=pos.length/3;
    vertex(x,d,dy);vertex(y,d+rise,dy);vertex(x,d+length,dy);vertex(y,d+length+rise,dy);
    indices.push(n,n+1,n+2,n+2,n+1,n+3);
  }
  const trim=lane.roof ? 0xffbe35 : 0x6cfff9;
  for(let j=0;j<16;j++){
    strip(4.45,rampInside,j,1,0x35445a);
    strip(rampInside,8.45,j,1,0x253043);
    strip(rampInside,8.1,j,.045,0x0d192b,0,.008);
    for(const rail of [rampInside,rampOutside])strip(rail,rail+.12,j,1,trim,0,.025);
    // Close the side facing the rail without adding a draw call.
    const h=deckLift(j,9.1,lane), next=deckLift(j+1,9.1,lane), n=pos.length/3;
    tint.setHex(j%2?0x172337:0x202f45);
    vertex(8.45,j);vertex(8.45,j,-h);vertex(8.45,j+1);vertex(8.45,j+1,-next);
    indices.push(n,n+1,n+2,n+2,n+1,n+3);
    strip(4.94,5.26,j,1,j%2?0x171d25:0xffbe38,0,.015);
    strip(8.23,8.45,j,1,j%2?0xffbe38:0x10151b,0,.015);
  }
  for(const rail of [rampInside,rampOutside])strip(rail,rail+.12,-8,8,trim,0,.035);
  for(let j=-8;j<15;j+=4) {
    strip(rampInside,6.7,j,.55,trim,1.13,.035);
    strip(6.7,rampOutside,j+1.13,.55,trim,-1.13,.035);
  }
  const geom=new ke();
  geom.setAttribute("position",new Ee(new Float32Array(pos),3));
  geom.setAttribute("color",new Ee(new Float32Array(rgb),3));
  geom.setIndex(indices);
  const material=new Ve({vertexColors:true,side:ct});
  material.userData.tour=true;
  root.add(new le(geom,material));
  for(let j=0;j<16;j+=2) {
    const x=p.x+side*c*8.42+j*s, z=p.z+side*s*8.42-j*c;
    part("lit",x,.25+deckLift(j,9,lane),z,.13,.46,.18,trim,-angle);
  }
  const lip=deckLift(16,9,lane);
  part("box",p.x+side*c*6.9+15.8*s,lip/2,p.z+side*s*6.9-15.8*c,3.1,lip,.28,0x232d40,-angle);
  if(lane.roof) {
    // A second ribbon follows the same centreline over the flat roof.
    for(let j=index;j<index+100;j++) {
      const p=routePoint(j), q=routePoint(j+1);
      if(!aboveTunnel(j,p.z)) continue;
      const angle=headingAt(j), depth=routeSpacing+.05;
      const x=(p.x+q.x)*.5,z=(p.z+q.z)*.5;
      part("box",x,roofLevel(z)-.13,z,19.6,.26,depth,0x232c42,-angle);
      for(const side of [-1,1]){
        const rail=edgePoint(j,side*9.36), y=roofLevel(rail.z);
        part("box",rail.x,y+.27,rail.z,.44,.54,depth,0x384359,-angle);
        part("lit",rail.x,y+.58,rail.z,.42,.09,depth,0xffb52d,-angle);
        const edge = edgePoint(j,side*8.6);
        part("box",edge.x,roofLevel(edge.z)+.015,edge.z,.14,.025,depth,0xe1e5de,-angle);
        if(j%9===0){
          const mark=edgePoint(j,side*2.7);
          part("lit",mark.x,roofLevel(mark.z)+.035,mark.z,3.4,.025,.32,0xffc032,-angle+side*.41);
        }
      }
    }
  }
}

// Cut-and-cover crossing. The road, rails, portal and camera share a vertical datum.
function sunkenRoad(part,at,center,accent) {
  const span=routeIndex===3 ? 190 : 298, mid=routeIndex===3 ? 55 : 104;
  part("box",mid,6.8,center,span,1.27,48,0x39414e);
  for (const side of [-1,1]) {
    const z=center+side*23.8;
    part("box",mid,.08-heightAt(z),z,span,.11,.64,0x738098);
    part("lit",mid,.15-heightAt(z),z,span,.08,.74,accent);
  }
  for (let j=0;j<640;j+=2) {
    const dz=Math.abs(routePoint(j).z-center);
    if(dz>58)continue;
    const length=routeSpacing*2+.4, h=Math.max(.7,-heightAt(routePoint(j).z)+.15);
    for(const side of [-1,1]) {
      at(j,side*10.22,h*.5,1.21,h,length,j%8?0x536278:0x303c52);
      at(j,side*9.54,1.2,.16,.12,length,accent,0,true);
      if(dz>=24)continue;
      at(j,side*8.55,5.35,2.8,.59,length,0x293449,-side*.72);
      at(j,side*6.45,5.95,.42,.12,length*.84,0xffe8ba,0,true);
      at(j,side*9.46,2.72,.11,.32,length*.91,0x61d9ff,0,true);
      if(j%6===0) at(j,side*9.4,2.14,.19,3.98,.31,0x172130);
    }
  }
}
