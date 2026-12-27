const hp = `// Seamless surface. RG perturbs reflections, B stores water coverage, A aggregate.
@group(0) @binding(0) var<storage,read_write> surface:array<u32>;
fn hash(p:vec2u)->f32 {
 var v=p.x*2492691251u+p.y*1421274211u;
 v=(v^(v>>16u))*2246822519u;
 return f32(v^(v>>13u))/4294967296.;
}
fn noise(uv:vec2f, cells:u32)->f32 {
 let p=uv*f32(cells); let grid=vec2u(floor(p));let f=smoothstep(vec2f(0.),vec2f(1.),fract(p));
 let m=vec2u(cells-1u);
 return mix(mix(hash(grid&m),hash((grid+vec2u(1,0))&m),f.x),
 mix(hash((grid+vec2u(0,1))&m),hash((grid+vec2u(1,1))&m),f.x),f.y);
}
@compute @workgroup_size(8,8)
fn main(@builtin(global_invocation_id) id:vec3u){
 let n=u32(round(sqrt(f32(arrayLength(&surface)))));
 let uv=vec2f(id.xy)/f32(n);
 let a=hash(id.xy);
 let field=.45*noise(uv,4u)+.28*noise(uv,8u)+.17*noise(uv,32u)+.1*noise(uv,128u);
 let normal=vec2f(hash(id.xy+vec2u(13,17)),hash(id.xy+vec2u(42,3)));
 surface[id.y*n+id.x]=pack4x8unorm(vec4f(normal,field,a*.73+.27*noise(uv,128u)));
}
`,
  Og = 512,
  Ia = Og * Og * 4;
async function computeSurface() {
  if (window.GV) {
    const t = await (await fetch("https://game.local/asphalt")).arrayBuffer();
    if (t.byteLength === Ia) return { source: "Vulkan", data: t };
  }
  if (!isSecureContext || !navigator.gpu) return;
  const s = await navigator.gpu.requestAdapter({ powerPreference: "low-power" });
  if (!s || s.limits.maxStorageBufferBindingSize < Ia) return;
  const A = await s.requestDevice();
  try {
    const e = await A.createComputePipelineAsync({
        layout: "auto",
        compute: { module: A.createShaderModule({ code: hp }), entryPoint: "main" },
      }),
      t = A.createBuffer({ size: Ia, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC }),
      n = A.createBuffer({ size: Ia, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST }),
      a = A.createBindGroup({
        layout: e.getBindGroupLayout(0),
        entries: [{ binding: 0, resource: { buffer: t } }],
      }),
      g = A.createCommandEncoder(),
      i = g.beginComputePass();
    (i.setPipeline(e),
      i.setBindGroup(0, a),
      i.dispatchWorkgroups(Og / 8, Og / 8),
      i.end(),
      g.copyBufferToBuffer(t, 0, n, 0, Ia),
      A.queue.submit([g.finish()]),
      await n.mapAsync(GPUMapMode.READ));
    const r = n.getMappedRange().slice(0);
    if ((n.unmap(), new Uint32Array(r).some((f) => f))) return { source: "WebGPU", data: r };
  } finally {
    A.destroy();
  }
}
async function loadSurface() {
  let s;
  try {
    const A = new Promise((t) => {
        s = setTimeout(t, 3500);
      }),
      e = await Promise.race([computeSurface(), A]);
    if (e) return e;
  } catch {
  } finally {
    clearTimeout(s);
  }
  return { source: "WebGL2", data: proceduralSurface(Og).buffer };
}
const Np = 3667711,
  Lp = 16740902;
function addTrack(s, A,surfaceMap) {
  if ([0, 1, 4, 6, 9].includes(routeIndex)) s.add(gulls());
  if (routeIndex === cityId) return createMetro(s, A);
  s.add(grandstand(routeIndex), raceFlags());
  s.add(tourScene(routeIndex,surfaceMap));
  s.add(createLightHalos(A), shoulders());
  if (routeIndex === 1) s.add(maidenTower(), ferryFleet(), shore());
  s.add(lampFixtures());
  if (routeIndex === 2) s.add(sakuraLanterns());
}
function createRoad(scene, reflection, invalidate) {
  let t = !1;
  async function n() {
    if (t) return;
    t = !0;
    let l;
    try {
      l = await loadSurface();
    } catch {
      t = !1;
      return;
    }
    const { source: v, data: w } = l;
    document.body.dataset.surface = v;
    const B = Math.sqrt(w.byteLength / 4),
      z = new Zg(new Uint8Array(w), B, B);
    ((z.wrapS = z.wrapT = Tt),
      (z.generateMipmaps = !0),
      (z.minFilter = bt),
      (z.magFilter = me),
      (z.needsUpdate = !0),
      (I.uniforms.detail.value = z),
      invalidate());
  }
  const a = addScenery("city");
  let g = 376;
  const i = () => (g = (g * 16807) % 2147483647) / 2147483647;
  scene.add(a);
  const r = new Uint8Array(256 * 256);
  for (let l = 0; l < r.length; l++) r[l] = i() * 255;
  const f = new Zg(r, 256, 256, Ug);
  ((f.wrapS = f.wrapT = Tt),
    (f.magFilter = me),
    (f.minFilter = bt),
    (f.generateMipmaps = !0),
    (f.needsUpdate = !0));
  const aggregate = new Zg(proceduralSurface(128),128,128);
  aggregate.needsUpdate=true;
  aggregate.wrapS = aggregate.wrapT = Tt;
  const atlas = routeLighting();
  const I = new Dt({
      uniforms: {
        inverseSize:{value:new GA()},
        gravel: { value: aggregate },
        repairs: { value: asphaltWear() },
        localAtlas: { value: atlas.map },
        atlasUV: { value: atlas.transform },
        grade: hg.grade,
        adaptation: hg.adaptation,
        rainTime: { value: 0 },
        ice: { value: 0 },
        climate: hg.climate,
        daylight: hg.daylight,
        power: hg.power,
        snow: hg.snow,
        rain: hg.rain,
        showroom: hg.showroom,
        jet: { value: 0 },
        stop: { value: 0 },
        underbody: { value: new hA() },
        irradiance: { value: null },
        tile: { value: 0 },
        detail: { value: f },
        strength: { value: 1 },
        lights: { value: new Ae() },
        wetness: { value: 0 },
        mist: { value: 0 },
        image: { value: reflection.texture },
        noise: { value: f },
      },
      vertexShader: `varying vec3 pos;
      void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
      fragmentShader: `uniform sampler2D image,noise,gravel,repairs,localAtlas; uniform vec2 inverseSize;
      uniform vec4 atlasUV;
      uniform vec3 grade;
      uniform float adaptation;uniform float rainTime,ice,climate,showroom,daylight,power,snow,rain;uniform float wetness,mist,strength;
      uniform sampler2D detail,irradiance;uniform float jet,tile,stop;
      uniform vec4 lights; uniform vec3 underbody;
      varying vec3 pos;
      void main(){
        vec2 uv=gl_FragCoord.xy*inverseSize;
        vec3 eye=cameraPosition-pos;
        float invDist=inversesqrt(max(dot(eye,eye),.01));
        float dist=1./invDist;
        vec2 ground=pos.xz;
        float streak=texture2D(noise,ground*vec2(.044,.127)).r;
        #ifdef ULTRA
        vec4 field=texture2D(detail,ground*.069);
        float wet=smoothstep(.40,.63,field.b+wetness*.38);
        float grain=texture2D(detail,ground*.35).a;
        vec2 wobble=(field.rg-.5)*mix(vec2(.026,.13),vec2(.001,.009),wet);
        #else
        float grain=texture2D(noise,ground*.19).r;
        float wet=smoothstep(.27,.76,wetness+texture2D(noise,ground*.0025).r+.29*(streak-.5));
        vec2 wobble=vec2(grain-.5,streak-.5)*mix(vec2(.018,.10),vec2(.003,.018),wet);
        #endif
        #ifdef ECONOMY
        vec3 grit=vec3(.5,.5,.76);
        #else
        vec3 grit=texture2D(gravel,ground*.249).rgb;
        #endif
        vec2 facets=grit.xy-.5;
        vec4 bakedRoute=texture2D(localAtlas,ground*(tile==9.?1.:1./float(${circuitScale}))*atlasUV.zw+atlasUV.xy);
        #ifdef ECONOMY
        float repair=0.;
        #else
        float repair=texture2D(repairs,ground/32.).r-.502;
        #endif
        float polish=bakedRoute.a;
        wet=clamp(wet-.38*repair+.16*polish,0.,1.);
        float rough=clamp(grit.b*.91-wet*.62+.68*repair-.18*polish,.0,1.);
        vec2 p=vec2(1.-uv.x,uv.y)+wobble*.66+facets*vec2(.048,.23)*rough;
        vec3 ref=textureLod(image,p,0.).rgb;
        vec3 road=vec3(.048,.056,.081)*(.68+rough)+vec3(.062,.065,.074)*grain;
        #ifdef ULTRA
        float spread=.001+.026*rough;
        ref=ref*.56+.22*(textureLod(image,p+vec2(0.,spread),0.).rgb+textureLod(image,p-vec2(0.,spread),0.).rgb);
        if (wetness>.25 && dist<32.){
          vec2 cell=ground*3.;
          float hash=textureLod(noise,floor(cell)/256.,0.).r;
          float t=fract(hash*13.+rainTime*1.82);
          float ring=length(fract(cell)-.5)-.38*t;
          road+=vec3(.18,.22,.26)*(1.-smoothstep(.0,.038,abs(ring)))*(1.-t)*wet*step(.69,hash);
        }
        #endif
        vec2 delta=ground-lights.xy;
        float along=dot(delta,lights.zw);
        float side=abs(dot(delta,vec2(-lights.w,lights.z)));
        // Overlapping Gaussian lobes share a feathered cutoff. No solid cone geometry.
        if(showroom<.5 && along>1.8 && along<32. && side<9.){
          float ds=side+facets.x*.43;
          float fall=1./(.56+.026*along*along);
          float x=ds-.77;
          float beam=.52*exp2(-x*x*fall)+.52*exp2(-(ds+.77)*(ds+.77)*fall);
          beam*=smoothstep(1.8,6.,along)*(1.-smoothstep(6.,32.,along))*(1.-smoothstep(6.,9.,side));
          road+=vec3(.175,.215,.24)*beam*(.53+grain*.54+facets.y);
        }
        // Feather the rear projection on all edges, including side and overhead views.
        if(showroom<.5 && along< -1.5 && along> -10. && side<4.){
          float rear=along+3.1;
          float dx=side-.67+.22*facets.x;
          float edge=smoothstep(1.5,2.65,-along)*(1.-smoothstep(7.,10.,-along));
          float tail=exp2(-dx*dx*3.-rear*rear*(.46-.21*wet));
          road+=vec3(.32,.023,.021)*tail*edge*(.45+grain)*(.68+.8*stop);
          #ifndef ECONOMY
          if (jet > 0.) road+=vec3(.025,.36,.58)*jet*edge*exp(-abs(side-.75)*3.-abs(along+3.2)*1.44);
          #endif
        }
        vec2 lightUV=clamp((ground/float(${circuitScale})+vec2(96.,192.))/384.,.002,.998);
        if(tile<2.5){
          vec3 baked=texture2D(irradiance,vec2(lightUV.x,(tile+lightUV.y)/3.)).rgb;
          road+=baked*(.095+.11*wet+.05*grain);
        }
        vec3 pools=vec3(.99,.53,.227)*bakedRoute.r+vec3(.23,.61,1.)*bakedRoute.g;
        road+=grade*pools*(.12+.1*wet)*(.52+grain)*(1.-daylight*.72);
        // Analytic paint stays registered to the same grid as the collision solver.
        #ifdef CITY_GRID
          vec2 block=abs(mod(ground+50.,100.)-50.);
          float lane=min(block.x,block.y), alongRoad=max(block.x,block.y);
          float aa=clamp(fwidth(lane),.018,.5);
          float centre=1.-smoothstep(.05,.08+aa,abs(lane-.21));
          float dash=step(4.,mod(alongRoad,8.))*(1.-smoothstep(.05,.1+aa,abs(lane-5.8)));
          float stripe=step(12.,alongRoad)*step(alongRoad,14.7)*step(.46,fract(lane*.79))*step(lane,10.);
          float verge=1.-smoothstep(.08,.14+aa,abs(lane-10.94));
          road+=(vec3(.6,.65,.69)*(dash+verge+stripe)+vec3(.91,.48,.065)*centre)
             *step(11.8,alongRoad)*(.35+.65*grain)*(1.-smoothstep(40.,125.,dist));
        #endif
        // Glancing angles approach a mirror. At normal incidence the grain dominates.
        float grazing=1.-clamp(abs(eye.y)*invDist,0.,1.);
        float fresnel=.19+.81*grazing*grazing;
        road+=daylight*power*vec3(.265,.249,.216)*(.66+.45*grain+.29*rough);
        road*=max(.23,1.-.46*bakedRoute.b-.28*polish+1.2*min(0.,repair)-max(.0,repair)*.85);
        // Glossy patches reflect their nearest lamp even just outside camera coverage.
        ref+=pools*.092*wet*(1.-daylight*.7);
        road+=strength*mix(1.,.27+.42*rain,daylight)*ref*(.08+.12*streak+fresnel*(.17+.56*wet)+.085*ref);
        // One grounded shadow and a coloured sill glow instead of five stacked decals.
        if(side<2.2 && abs(along)<3.4){
          vec2 contact=max(vec2(side-.77,abs(along)-1.85),vec2(0.));
          float d=length(contact);
          road*=.055+.945*smoothstep(.12,1.29,d);
          road+=underbody*.22*(1.-smoothstep(.19,.85,d));
        }
        road*=.9+.19*grain+facets.y*.95;
        if(ice>.0) road=mix(road,vec3(.42,.54,.66)+ref*.28,ice*(.19+.34*streak));
        if(climate>2.5){
          float powder=smoothstep(.55,.93,streak*.28+grain*.42+grit.b*.48);
          road=mix(road,vec3(.43,.49,.61),powder*snow*.78*smoothstep(2.,4.,abs(along)+side));
        }else if(climate>.5 && climate<1.5){
          road+=ref*.14*wet*rain;
        }

        road*=grade*adaptation;
        vec3 srgb=mix(road,mix(mix(vec3(.15,.145,.30),vec3(.31,.39,.5),mist),vec3(.55,.63,.7),daylight),smoothstep(40.-mist*24.,180.-mist*140.,dist));
        // Cubic sRGB fit in the road pass. All other materials stay linear.
        gl_FragColor=vec4(srgb*(srgb*(srgb*.305306+.682171)+.012523),1.);
        #include <colorspace_fragment>
      }`,
    }),
    C = new it(800, 800, 1, 800).rotateX(-Math.PI / 2),
    o = new it(800, 800).rotateX(-Math.PI / 2),
    c = new le(o, I);
  let deck, sea, tourDeck;
  return (
    (c.renderOrder = 2),
    scene.add(c),
    {
      road: c,
      city: a,
      enhance: n,
      reshape() {
        atlas.bake();
        hg.grade.value.fromArray(routeGrades[routeIndex]);
        hg.adaptation.value = 1;
        I.uniforms.tile.value = routeIndex;
        // No grid derivatives or extra paint code on the nine existing tracks.
        if (!!I.defines.CITY_GRID !== (routeIndex === cityId)) {
          if (routeIndex === cityId) I.defines.CITY_GRID = 1;
          else delete I.defines.CITY_GRID;
          I.needsUpdate = true;
        }
        tourDeck?.dispose();
        tourDeck = null;
        if (routeIndex === cityId) tourDeck = new it(612, 800).rotateX(-Math.PI / 2).translate(94, 0, 0);
        else tourDeck = bridgeDeck();
        if (routeIndex === 1 && !deck) deck = bridgeDeck();
        if ((routeIndex === 1 || routeIndex === 4 || routeIndex === cityId) && !sea) {
          sea = straitWater(I.uniforms);
          scene.add(sea);
        }
        if (sea) sea.position.y = routeIndex === 4 ? -1.08 : -3.7;
        if (sea) sea.visible = routeIndex === 1 || routeIndex === 4 || routeIndex === cityId;
        c.geometry = tourDeck || (routeIndex === 1 ? deck : routeIndex === 2 ? C : o);
        if (routeIndex !== 2) return;
        const l = C.attributes.position;
        for (let v = 0; v < l.count; v++) l.setY(v, heightAt(l.getZ(v)));
        l.needsUpdate = !0;
      },
    }
  );
}
function createLightHalos(s) {
  const A = new Gs(
    new it(),
    new Ve({ map: s, transparent: !0, opacity: 0.27, depthWrite: !1, blending: Pn, side: ct }),
    (routePoints.length / 20) * 4,
  );
  A.material.forceSinglePass = !0;
  const e = new ne();
  let t = 0;
  function n(a, g, i, r, f, I) {
    (e.position.copy(edgePoint(a, g)),
      (e.position.y = i + heightAt(e.position.z)),
      (e.rotation.y = -headingAt(a)),
      e.scale.set(r, f, 1),
      e.updateMatrix(),
      A.setMatrixAt(t, e.matrix),
      A.setColorAt(t++, new hA(I)));
  }
  for (let a = 0; a < routePoints.length; a += 20)
    for (const g of [-1, 1]) {
      if (routeIndex === 5 && a >= 24 && a < 64) continue;
      const i = g > 0 ? Lp : Np;
      (n(a, g * 9.3, 7.65, 4.8, 2.3, g > 0 ? 0xffcf91 : 0xbfeaff), n(a, g * 9.44, 0.88, 2.2, 1.25, i));
    }
  A.count = t;
  return A;
}
function glowTexture() {
  const s = document.createElement("canvas");
  s.width = s.height = 128;
  const A = s.getContext("2d"),
    e = A.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [t, n] of [
    [0, 1],
    [0.25, 0.63],
    [0.6, 0.17],
    [1, 0],
  ])
    e.addColorStop(t, "rgba(255,255,255," + n + ")");
  return ((A.fillStyle = e), A.fillRect(0, 0, 128, 128), new La(s));
}
