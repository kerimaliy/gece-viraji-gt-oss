function createRenderer(canvas) {
  // Post-processing renders into its own attachments. MSAA on the final
  // fullscreen triangle cannot smooth edges that have already been rasterised.
  const profile = getSetting("gv-quality", "high");
  const direct =
    profile === "eco" || profile === "low" || profile === "custom" || getSetting("gv-bloom", "1") === "0";
  const A = new wD({ canvas, antialias: direct, alpha: false });
  A.info.autoReset = !1;
  const e = createBloom(A);
  let t = !1,
    n = !0,
    a = !0,
    g = !0,
    i = !1;
  const r = new TB(),
    f = new Xe(58, 1, 0.09, 550);
  // The scene root stays at identity. Camera and mirror share the same
  // visible transforms. Only the sky follows the eye between the passes.
  r.matrixWorldAutoUpdate = false;
  const updateVisible = object => object.updateWorldMatrix(false, false);
  r.fog = new of(3154259, 0.0037);
  const I = new Xe(),
    C = new Gt(512, 256);
  C.texture.colorSpace = ve;
  let o = !0;
  const { road: c, city: l, reshape: v, enhance: w } = createRoad(r, C, () => (o = !0)),
    {
      dome: B,
      select: z,
      precipitate: p,
    } = createSky(r, l, c, () => {
      o = !0;
    }),
    {
      layout: d,
      cull: M,
      frustum,
      ready,
    } = loadSceneArt(A, r, c, () => {
      o = !0;
    }),
    Q = new Ze();
  r.add(Q, f);
  const drawBottles = bottleRack(r);
  const m = createCockpit(f),
    N = new Ze(),
    P = createExhaust(N);
  r.add(N);
  const E = [],
    groundRivals = fleetShadows(r);
  let h,
    S = "",
    X,
    J,
    y = !1,
    V = -0.64,
    R = 0,
    F = 0;
  f.layers.enable(1);
  const O = new Gr(16773573, 2);
  (O.position.set(-3, 5, 2), r.add(O));
  for (const [u, D, Z, q, K] of [
    [4, 3, 1, 16733729, 2],
    [-2, 2, -4, 2547455, 1.75],
  ]) {
    const H = new Gr(q, K);
    (H.position.set(u, D, Z), r.add(H));
  }
  const $ = glowTexture();
  window.gvStats = () => [
    A.info.render.calls,
    A.info.render.triangles,
    A.info.memory.geometries,
    A.info.memory.textures,
  ];
  const updateLandscape = landscape(r);
  Q.userData.hills=updateLandscape.hills;
  let fleet;
  function AA() {
    (Q.traverse((u) => {
      u.isMesh &&
        (u.geometry.dispose(),
        u.material.map && (u.material.map !== $ && u.material.map.dispose(), u.material.dispose()),
        u.isInstancedMesh && u.dispose(),
        (u.material.isShaderMaterial || u.material.userData.tour) && u.material.dispose());
    }),
      Q.clear(),
      Q.scale.set(trackScale,1,trackScale),
      Q.updateMatrix());
    const world = routePoints, spacing = routeSpacing, scale = trackScale;
    try {
      routePoints = survey;
      routeSpacing /= scale;
      trackScale = 1;
      addTrack(Q, $,c.material.uniforms.noise.value);
      updateLandscape();
      v();
    } finally {
      routePoints = world;
      routeSpacing = spacing;
      trackScale = scale;
    }
    c.scale.copy(Q.scale);
    l.scale.copy(Q.scale);
    fleet = Q.getObjectByName("ferries");
    d();
    o = true;
  }
  AA();
  // Four optical halos, independent of the beam projected on the road.
  const lamps = new Gs(
    new it(),
    new Dt({
      transparent: true,
      depthWrite: false,
      blending: Pn,
      uniforms: { stop: { value: 0 }, haze: c.material.uniforms.mist },
      vertexShader: `varying vec2 st;varying float rear,visibility;
    void main(){
      vec4 anchor=modelViewMatrix*instanceMatrix[3];
      rear=step(0.,instanceMatrix[3].z);
      st=position.xy*2.;
      visibility=smoothstep(-.08,.46,dot(-normalize(anchor.xyz+vec3(1e-6)),modelViewMatrix[2].xyz)*sign(instanceMatrix[3].z));
      anchor.xy+=position.xy*mix(vec2(2.65,1.36),vec2(1.84,.87),rear);
      gl_Position=projectionMatrix*anchor;
    }`,
      fragmentShader: `varying vec2 st;varying float rear,visibility;uniform float stop,haze;
    void main(){
      float radius=dot(st,st);
      float core=exp2(-32.*radius)+.22*exp2(-st.y*st.y*143.-st.x*st.x*4.);
      float halo=.39*exp2(-5.*radius)*(1.+.7*haze);
      vec3 rgb=mix(vec3(.69,.9,1.2),vec3(1.,.022,.009)*(.68+.76*stop),rear);
      gl_FragColor=vec4(rgb,(core*.54+halo)*.76*visibility*(1.-smoothstep(.6,1.,radius)));
      #include <colorspace_fragment>
    }`,
    }),
    4,
  );
  lamps.layers.set(1);
  N.add(lamps);
  function NA(u, D) {
    X = u; J = D;
    const Z = a,
      q =
        String(Z) +
        u +
        ":" +
        "procedural:" +
        JSON.stringify(D, (K, H) => (K === "levels" ? void 0 : H));
    if (q !== S) {
      ((S = q),
        h && (N.remove(h), h.dispose()),
        (h = buildCar(u, D, !1, Z)),
        P.fit(D.exhaust, h),
        N.add(h),
        c.material.uniforms.underbody.value.setHex(ni[D.light]));
      h.renderOrder = -2;
      const mount = new OA();
      for (let j = 0; j < 4; j++) {
        const rear = j < 2;
        lamps.setMatrixAt(
          j,
          mount.makeTranslation(
            (j % 2 ? 1 : -1) * (rear ? 0.645 : 0.754) * h.scale.x,
            (u === 4 ? 0.745 : 0.67) * h.scale.y,
            (rear ? 2.29 : -2.26) * h.scale.z,
          ),
        );
      }
      lamps.instanceMatrix.needsUpdate = true;
      lamps.computeBoundingSphere();
      o = !0;
    }
  }
  let U;
  function eA(u, D, guests) {
    if (guests) U = null;
    if (!(U === u && E.length === D)) {
      for (U = u; E.length;) {
        const Z = E.pop();
        (r.remove(Z), Z.dispose());
      }
      for (let Z = 0; Z < D; Z++) {
        const guest = guests?.[Z],
          q = guest?.car ?? gridModel(u,Z),
          // Stock models repeat in the same order. Custom LAN cars remain independent.
          K = !guests && Z >= cars.length
            ? E[Z % cars.length].duplicate()
            : buildCar(q, guest ? wifiSpec(guest) : stockSpec(q), true);
        (K.traverse((H) => H.layers.set(1)), E.push(K), r.add(K));
      }
      o = !0;
      if(D>0) pA();
    }
  }
  const dA = createParticles(r),
    xA = createAdaptiveQuality();
  let PA = 60,
    WA = 0,
    Qe = 0,
    k = 0,
    UA = qualityPresets.high,
    ZA = !1,
    XA = !0;
  function pA() {
    A.extensions.has("KHR_parallel_shader_compile")
      ? A.compileAsync(r, f).catch(() => {
          o = !0;
        })
      : A.compile(r, f);
  }
  NA(0, stockSpec(0));
  function fe(u, D) {
    if (!n) return;
    const Z = xA.sample(u, D && D >= 45 ? Math.min(PA, Math.max(60, D)) : PA, Kr < 144);
    k !== Z && ((k = Z), vA());
  }
  function vA() {
    ((f.aspect = innerWidth / innerHeight),
      ZA && (UA = PA >= 120 || Kr < 144 ? qualityPresets.medium : qualityPresets.high));
    const D =
      [1, 1, 0.9, 0.8, 0.7][k] *
      Math.min(UA.dpr, devicePixelRatio, Math.sqrt(UA.pixels / (innerWidth * innerHeight)));
    (canvas.width !== Math.floor(innerWidth * D) || canvas.height !== Math.floor(innerHeight * D)) &&
      A.setDrawingBufferSize(innerWidth, innerHeight, D);
    c.material.uniforms.inverseSize.value.set(1 / canvas.width, 1 / canvas.height);
    const Z = Math.round(UA.mirror * (k ? 0.75 : 1));
    (C.setSize(Z, Math.round(Z / Math.max(0.75, f.aspect))), (o = !0));
  }
  (vA(),
    window.addEventListener("resize", vA),
    canvas.addEventListener("webglcontextlost", () => {
      i = !0;
    }),
    canvas.addEventListener("webglcontextrestored", () => {
      ((i = !1), vA());
    }));
  // A critically damped speed signal drives camera framing, never the throttle or exhaust.
  const chaseSpeed = Ki(9), suspension=Ki(13), chaseAccel=Ki(7), chaseLift=Ki(17), bodyPitch=Ki(32);
  const carBound = { center: new W(), radius: 3.62 };
  const bA = new W(),
    oe = new W();
  function ce(u, D, Z, q = [], K = 0) {
    const H = D === "garage",
      BA = D === "menu" || H;

    const nA = BA ? 0 : R,
      lift=BA ? 0 : u.dynamics?.lift || u.replayLift || 0,
      wA = heightAt(u.z)+lift - .19*((u.dynamics?.compression || 0) - (u.dynamics?.landing || 0));
    if (i || (!o && Z === 0)) return;
    (A.info.reset(), D === "play" && fe(Z, K));
    drawBottles(u,D==="play" || D==="pause");
    const zA = UA.distance - (k > 1 ? 24 : 0);
    for (const gA of Q.children) {
      if (gA.isInstancedMesh || !gA.geometry) {
        gA.updateRangeForCar?.(u.x/trackScale, u.z/trackScale);
        continue;
      }
      const mA = gA.geometry.boundingSphere;
      if (mA && mA.radius < 95) {
        const x = mA.center.x - u.x/trackScale,
          tA = mA.center.z - u.z/trackScale;
        gA.visible = x * x + tA * tA < (zA + mA.radius) ** 2;
      }
    }
    const pitch=bodyPitch(u.dynamics?.pitch||0,BA ? -1 : Z);
    const onRamp=lift>0 || (u.dynamics?.landing||0)>.02;
    const aA = a && UA !== qualityPresets.medium && k < 2;
    if (fleet) sail(fleet, u.elapsed || 0);
    hg.showroom.value = Number(H);
    lamps.visible = nA !== 1 && !H;
    lamps.material.uniforms.stop.value = c.material.uniforms.stop.value = Math.min(1, u.braking || 0);
    p(aA, u.elapsed, A.getPixelRatio());
    updateProbe(u, BA, Z);
    const CA = routePoint(20 * Math.round(u.index / 20)),
      distanceSquared =
        routeIndex === cityId
          ? (u.x - streetCenter(u.x)) ** 2 + (u.z - streetCenter(u.z)) ** 2
          : (u.x - CA.x) ** 2 + (u.z - CA.z) ** 2;
    ((O.intensity = H ? 0.78 : BA ? 1.65 : 1.35 + 1.15 * Math.exp(-0.046 * distanceSquared)),
      (O.intensity *= 1 - 0.55 * hg.shelter.value),
      ((hg.panorama.value = B.material.map),
      (hg.pulse.value = O.intensity * 0.35),
      (c.material.uniforms.rainTime.value = u.elapsed),
      c.material.uniforms.lights.value.set(u.x, u.z, Math.sin(u.h), -Math.cos(u.h))),
      m(nA === 1, u, X),
      (h.visible = nA !== 1),
      N.position.set(u.x, wA, u.z),
      N.rotation.set(onRamp ? pitch : -Math.atan(slopeAt(u.z)), -u.h, 0, onRamp ? "YXZ" : "XYZ"),
      lift && N.rotateZ(u.dynamics?.bank||u.replayBank||0),
      h.drive(u, Z, BA || nA === 2 || nA === 4 || nA === 5 || (nA === 0 && Math.abs(u.slip) > 0.18)));
    const EA = P.drive(u, !BA && a && nA !== 1);
    ((e.rush.value = !BA && XA && nA !== 3 && k < 2 ? ba.smoothstep(u.speed, 18, 35) : 0),
      (c.material.uniforms.jet.value = EA));
    const distanceScale = Math.tan((f.fov * Math.PI) / 360);
    for (let gA = 0; gA < E.length; gA++) {
      const mA = E[gA],
        x = q[gA],
        tA = x && !x.finished && !BA ? Math.hypot(u.x - x.x, u.z - x.z) : 1 / 0;
      ((mA.visible = tA < (a ? 110 : 75)),
        mA.visible &&
          (mA.distance((tA * distanceScale) / 0.55),
          mA.position.set(x.x, heightAt(x.z)+(x.dynamics?.lift||x.replayLift||0), x.z),
          mA.rotation.set(x.dynamics?.lift ? x.dynamics.pitch : -Math.atan(slopeAt(x.z)), -x.h, x.dynamics?.bank||0, x.dynamics?.lift ? "YXZ" : "XYZ"),
          (mA.userData.driver = x)));
    }
    if (BA) {
      if (((f.fov = Math.min(95, 41 * Math.max(1, 1.78 / f.aspect))), H)) {
        f.fov = 39;
        const gA = Math.max(7.9, 13 / f.aspect);
        f.position.set(Math.sin(V) * gA, 2.14, Math.cos(V) * gA);
      } else f.position.set(-4.83, 1.61, 6.44);
      (f.lookAt(0, 1.03, 0),
        f.setViewOffset(
          innerWidth,
          innerHeight,
          innerWidth * (H ? 0.185 : -0.156),
          innerHeight * 0.021,
          innerWidth,
          innerHeight,
        ));
    } else {
      const velocity = chaseSpeed(u.speed, Z);
      const accel=chaseAccel(u.dynamics?.ax||0,Z);
      const bump=suspension((u.dynamics?.heave||0)*.23-(u.dynamics?.landing||0)*.18,Z);
      const rise=chaseLift(lift,Z);
      (f.view?.enabled && f.clearViewOffset(),
        (f.fov = 55 + velocity * 0.27 + accel*.8 + (u.dynamics?.nitro.thrust||u.replayBoost||0)*3),
        (WA += ka(u.dir + 0.14 * u.slip - WA) * (1 - Math.exp(-(6.2 + u.speed * 0.05) * Z))));
      const gA = 6.12 + velocity * 0.017 + accel*.17 + rise*.16,
        mA = XA && u.hit > 0 ? Math.sin(u.hit * 93) * u.hit * 0.5 : 0;
      f.position.set(u.x - Math.sin(WA) * gA + mA, 2.11 + velocity * 0.014, u.z + Math.cos(WA) * gA);
      const x = u.index - Math.round(gA / routeSpacing),
        tA = headingAt(x),
        rA = Math.cos(tA),
        lA = Math.sin(tA),
        sA = (f.position.x - routePoint(x).x) * rA + (f.position.z - routePoint(x).z) * lA,
        _ = routeIndex === cityId ? 0 : xe(sA, -9.2*trackScale - apronWidth(u.z), 9.2*trackScale) - sA;
      ((f.position.x += _ * rA),
        (f.position.z += _ * lA),
        bA.set(u.x + Math.sin(WA) * 10, -0.43, u.z - Math.cos(WA) * 10),
        oe
          .copy(routePoint(u.index + 9 + Math.floor(velocity * 0.24)))
          .lerp(routePoint(u.index + 10 + Math.floor(velocity * 0.24)), (velocity * 0.24) % 1));
      const uA = xe(1.4 - Math.abs(ka(Math.atan2(oe.x - u.x, u.z - oe.z) - WA)), 0, 1);
      if (
        (bA.lerp(oe, routeIndex === cityId || (apronActive && u.side < -8) ? 0 : 0.21 * uA),
        (f.position.y += heightAt(f.position.z)),
        (bA.y += heightAt(bA.z)),
        nA === 1)
      ) {
        ((f.fov = 69), f.position.set(u.x - 0.28 * Math.cos(u.h), wA + 1.29, u.z - 0.28 * Math.sin(u.h)));
        const yA = u.h - u.slip * 0.38;
        (bA.set(u.x + Math.sin(yA) * 18, 0.12, u.z - Math.cos(yA) * 18), (bA.y += heightAt(bA.z)));
      } else if (nA === 2) {
        const yA = WA + Math.sin(u.elapsed * 0.83) * 0.66;
        ((f.position.x = u.x - Math.sin(yA) * 5.88), (f.position.z = u.z + Math.cos(yA) * 5.88));
        const _A = (f.position.x - routePoint(x).x) * rA + (f.position.z - routePoint(x).z) * lA,
          jA = routeIndex === cityId ? 0 : xe(_A, -8.95*trackScale - apronWidth(u.z), 8.95*trackScale) - _A;
        ((f.position.x += rA * jA),
          (f.position.z += lA * jA),
          (f.position.y = heightAt(f.position.z) + 1.62),
          bA.set(u.x + Math.sin(u.dir) * 4.9, wA + 0.52, u.z - Math.cos(u.dir) * 4.9),
          (bA.y += heightAt(bA.z) - wA),
          (f.fov = 58));
      } else if (nA === 3)
        (f.position.set(u.x - Math.sin(WA) * 5, wA + 12, u.z + Math.cos(WA) * 5),
          bA.set(u.x + Math.sin(WA) * 3, wA, u.z - Math.cos(WA) * 3),
          (f.fov = 53));
      else if (nA === 4) {
        const yA = u.h + F * 0.55;
        (f.position.set(u.x + Math.sin(yA) * 5.2, wA + 2.46, u.z - Math.cos(yA) * 5.2),
          Math.abs(u.side) > 5 && (f.position.y += 3),
          bA.set(u.x, wA + 0.58, u.z),
          (f.fov = 46));
      }
      if (nA === 5) freeLook.place(f, bA, u, WA, Z);
      // Keep the car in frame across the lip, the roof and the landing.
      const blend=ba.smoothstep(Math.max(lift,rise),0,2.8);
      if(nA===0 || nA===2 || nA===5) {
        const altitude=f.position.y-heightAt(f.position.z);
        const follow=wA+altitude+xe((rise-lift)*.3,-.36,.42);
        f.position.y+=(follow-f.position.y)*blend+lift*(1-blend)+bump;
        bA.y+=(wA+.24-bA.y)*blend+lift*(1-blend);
      } else if(nA===1) {
        f.position.y+=bump*.38;
        bA.y+=(wA+.12-bA.y)*blend+lift*(1-blend);
      }
      if(cuts[routeIndex] && Math.abs(f.position.z/trackScale-cuts[routeIndex])<40) {
        const ceiling=heightAt(f.position.z)+4.8;
        f.position.y-=Math.max(0,f.position.y-ceiling)*(1-blend);
      }
      if (routeIndex === cityId) {
        for (let j = 0; j < 8 && !inStreet(f.position.x, f.position.z, 12.85); j++) {
          f.position.x += (u.x - f.position.x) * 0.29;
          f.position.z += (u.z - f.position.z) * 0.29;
          f.position.y += 0.34;
        }
      }
      if (E.length && nA !== 1 && nA !== 3) {
        const yA = f.position.x - u.x,
          _A = f.position.z - u.z,
          jA = Math.hypot(yA, _A);
        for (const Re of E) {
          if (!Re.visible) continue;
          const _e = Re.position.x - u.x,
            Rs = Re.position.z - u.z,
            St = (yA * _e + _A * Rs) / jA;
          St > 0 && St < jA + 2 && Math.abs(yA * Rs - _A * _e) < 1.7 * jA && (Re.visible = !1);
        }
      }
      (f.lookAt(bA), f.rotateZ(-u.yaw * 0.012+(XA && nA===0 ? (u.dynamics?.bank||u.replayBank||0)*.41 : 0)), dA.update(u, N, f, Z, aA));
    }
    f.updateProjectionMatrix();
    const fleetView = frustum(f);
    const plume=e.heat.value;
    plume.z=0;
    if (XA && EA>.1 && nA===0 && k<2) {
      plume.set(0,.46,2.68).applyQuaternion(N.quaternion).add(N.position).project(f);
      plume.set(.5*plume.x+.5,.5*plume.y+.5,EA);
      e.clock.value=u.elapsed;
    }
    if (E.length) {
      for(const car of E){
        if (!car.visible)continue;
        carBound.center.copy(car.position);
        carBound.center.y+=.82;
        if (!fleetView.intersectsSphere(carBound)){
          car.visible=false;
          continue;
        }
        car.drive(car.userData.driver,Z);
      }
    }
    groundRivals(E);
    const mirror = o || BA || Qe++ % (UA.stride + (k ? 1 : 0)) === 0;
    if (mirror) {
      I.position.copy(f.position);
      I.fov = f.fov;
      I.aspect = f.aspect;
      I.near = f.near;
      I.layers.mask = f.layers.mask;
      I.layers.disable(1);
      I.layers.enable(BA || (t && k === 0 && hg.rain.value > 0.1 && nA !== 1) ? 3 : 2);
      I.far = Math.max(90, UA.distance * 0.85);
      I.position.y = 2 * heightAt(f.position.z) - I.position.y;
      I.up.set(0, -1, 0);
      f.getWorldDirection(bA);
      bA.y = 2 * slopeAt(u.z) * bA.z - bA.y;
      I.lookAt(bA.add(I.position));
      if (BA) {
        I.setViewOffset(
          innerWidth, innerHeight, innerWidth * (H ? -0.185 : 0.156),
          innerHeight * 0.021, innerWidth, innerHeight,
        );
      } else {
        I.clearViewOffset();
      }
    }
    M(mirror ? I : null, Q, u.elapsed || 0);
    B.position.copy(mirror ? I.position : f.position);
    r.traverseVisible(updateVisible);
    if (mirror) {
      c.visible = false;
      A.setRenderTarget(C);
      A.render(r, I);
      e.discardDepth();
      c.visible = true;
      B.position.copy(f.position);
      B.updateWorldMatrix(false, false);
    }
    // Bloom and offscreen MSAA bind their own targets directly.
    if (g) e.draw(r, f);
    else if (direct) {
      if (mirror) A.setRenderTarget(null);
      A.render(r, f);
      e.discardDepth(true);
    } else e.antialias(r, f);
    o = false;
  }
  return {
    ready,
    course(mode) {
      setCourse(Q, mode);
      o = true;
    },
    draw: ce,
    tags(draw) {
      draw(f, E);
    },
    vehicle: NA,
    racers: eA,
    rebuild: AA,
    stats() {
      return (
        (t ? document.body.dataset.surface || "…" : "WebGL2") +
        " zemin · " +
        A.info.render.calls +
        " çizim · " +
        Math.round(A.info.render.triangles / 1000) +
        "k üçgen"
      );
    },
    targetRate(u) {
      ((PA = u), xA.reset(k), ZA && vA());
    },
    orbit(u = 0) {
      ((V += u), (o = !0));
    },
    camera(u, D = 0) {
      (R !== u && (o = !0), (R = u), (F = D));
    },
    seek(u) {
      (chaseSpeed(u.speed, -1), chaseAccel(0,-1), suspension(0,-1),chaseLift(u.dynamics?.lift||0,-1),bodyPitch(u.dynamics?.pitch||0,-1), (WA = u.dir), h.reset(), dA.reset(), (o = !0));
    },
    select: z,
    wet(u) {
      ((c.material.uniforms.strength.value = u), (o = !0));
    },
    configure(u, D, Z, q, K, budget) {
      const H = S,
        BA = t !== (u === "ultra") || a !== (u !== "low");
      ((ZA = u === "auto"),
        (UA = budget || qualityPresets[u] || qualityPresets.high),
        (XA = K),
        (n = Z),
        (t = u === "ultra"),
        t && w(),
        (hg.upgrade.value = Number(u !== "low" && u !== "medium")),
        (e.grading.value = Number(q)),
        (t !== !!c.material.defines.ULTRA || (u === "low") !== !!c.material.defines.ECONOMY) &&
          ((c.material.defines = {
            ...(routeIndex === cityId ? { CITY_GRID: 1 } : {}),
            ...(t ? { ULTRA: 1 } : u === "low" ? { ECONOMY: 1 } : {}),
          }),
          (c.material.needsUpdate = !0)),
        (k = 0),
        xA.reset(),
        (a = u !== "low"),
        NA(X, J),
        (g = a && D),
        e.dynamicRange(t && g),
        (H !== S || BA) && pA(),
        g || e.release(),
        vA(),
        dA.reset());
    },
    reset() {
      (chaseSpeed(0, -1),chaseAccel(0,-1),suspension(0,-1),chaseLift(0,-1),bodyPitch(0,-1), xA.reset(k), (WA = 0), h.reset(), dA.reset(), (o = !0));
    },
  };
}
