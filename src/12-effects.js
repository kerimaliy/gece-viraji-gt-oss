function Mp() {
  const s = document.createElement("canvas");
  s.width = s.height = 128;
  const A = s.getContext("2d");
  for (let e = 0; e < 44; e++) {
    const t = e * 2.4,
      n = 43 * Math.sqrt(e / 44),
      a = 64 + Math.sin(t) * n,
      g = 64 + Math.cos(t) * n,
      i = A.createRadialGradient(a, g, 0, a, g, 20);
    (i.addColorStop(0, "rgba(255,255,255,.42)"),
      i.addColorStop(0.54, "rgba(255,255,255,.21)"),
      i.addColorStop(1, "rgba(255,255,255,0)"),
      (A.fillStyle = i),
      A.fillRect(0, 0, 128, 128));
  }
  return new La(s);
}
function createParticles(s) {
  const A = new ne(),
    e = new W(),
    t = [new W(), new W()];
  function n(d, M, Q) {
    const m = new Gs(d, new Ve(M), Q);
    return ((m.frustumCulled = !1), m.layers.set(1), m.instanceMatrix.setUsage(_c), (m.count = 0), s.add(m), m);
  }
  const a = n(new it(0.27, 1), { color: 197648, transparent: !0, opacity: 0.86, depthWrite: !1 }, 384),
    g = n(new it(), { map: Mp(), transparent: !0, depthWrite: !1, blending: Pn }, 32),
    i = n(new hn(), { color: 16761666, transparent: !0, blending: Pn, depthWrite: !1 }, 36),
    r = (d) => Array.from({ length: d }, () => ({ pos: new W(), velocity: new W(), life: 0 })),
    f = r(32),
    I = r(36),
    C = new hA(),
    o = new W(1, 0, 0),
    c = new W(0, 1, 0);
  let l = 0,
    v = 0,
    w = !1,
    B = !1;
  // Allocate the instanced colour attribute before shader compilation.
  g.setColorAt(0, C);
  function z() {
    ((w = B = !1), (a.count = g.count = i.count = v = l = 0));
    for (const d of [f, I]) for (const M of d) M.life = 0;
  }
  function p(d, M, Q, m, N) {
    const spray=climateState.rain>.12 && d.speed>8 && !d.dynamics?.lift && hg.shelter.value<.45;
    if (!spray && !d.drift && !d.hit && !i.count && !g.count) {
      w = B = false;
      return;
    }
    const P = N ? 32 : 12,
      E = N ? 36 : 12,
      h = Math.cos(d.h),
      S = Math.sin(d.h);
    if (d.hit > 0 && !B) {
      const X = Math.sign(d.side)||1;
      const force=xe(d.hit*2.65,.4,1.3);
      for (let J = 0; J < Math.ceil(E*xe(.32+d.hit*1.8,.3,1)); J++) {
        const y = I[J],
          V = (4 + Math.random() * 13)*force,
          R = X * (Math.random()*5 - 2),
          tail = 1.2 + Math.random()*1.1;
        (y.pos.set(d.x + h * X * 1.21 - S * tail, M.position.y + 0.64, d.z + S * X * 1.21 + h * tail),
          y.velocity.set(h * R - S * V, 1 + Math.random() * 7 * force, S * R + h * V),
          (y.life = 0.18 + Math.random() * 0.32));
      }
    }
    ((B = d.hit > 0), (i.count = 0));
    for (let X = 0; X < E; X++) {
      const J = I[X];
      if (J.life <= 0) continue;
      const y = Math.min(m, 0.05);
      if (
        ((J.life -= y),
        (J.velocity.y -= y * 19),
        J.pos.addScaledVector(J.velocity, y),
        J.pos.y <= heightAt(J.pos.z) || J.life <= 0)
      ) {
        J.life = 0;
        continue;
      }
      (A.position.copy(J.pos),
        A.quaternion.setFromUnitVectors(c, e.copy(J.velocity).normalize()),
        A.scale.set(0.038, 0.08 + J.life * 1.12, 0.038),
        A.updateMatrix(),
        i.setMatrixAt(i.count++, A.matrix));
    }
    if(spray){
      for(let wheel=-1;wheel<=1;wheel+=2){
        const mist=f[v++%P];
        mist.pos.set(d.x+h*wheel-S*1.6,M.position.y+.16,d.z+S*wheel+h*1.6);
        mist.velocity.set(h*wheel*1.7-S*3,1+Math.random()*1.4,S*wheel*1.7+h*3);
        mist.life=.36;mist.water=true;
      }
    }
    if ((i.count && (i.instanceMatrix.needsUpdate = !0), !d.drift || d.dynamics?.lift)) w = !1;
    else {
      for (let X = 0; X < 2; X++) {
        e.set(X === 0 ? -0.98 : 0.98, 0.049, 1.44)
          .applyQuaternion(M.quaternion)
          .add(M.position);
        const J = t[X],
          y = J.distanceTo(e);
        if (w && y < (N ? 0.48 : 0.82)) continue;
        (w &&
          y < 4 &&
          (A.position.lerpVectors(e, J, 0.5),
          A.rotation.set(-Math.PI / 2, Math.atan2(e.x - J.x, e.z - J.z), 0, "YXZ"),
          A.rotateOnWorldAxis(o, -Math.atan(slopeAt(e.z))),
          A.scale.set(1, y + 0.06, 1),
          A.updateMatrix(),
          a.instanceMatrix.addUpdateRange((l%(N ? 384 : 144))*16,16),
          a.setMatrixAt(l++ % (N ? 384 : 144), A.matrix),
          (a.count = Math.min(l, N ? 384 : 144)),
          (a.instanceMatrix.needsUpdate = !0)),
          J.copy(e));
        const V = f[v++ % P],
          R = (X ? 1 : -1) * (0.9 + Math.random());
        (V.pos.copy(e),
          (V.pos.y += 0.41),
          V.velocity.set(h * R - S, 0.83 + Math.random() * 0.8, S * R + h),
          (V.water=false),(V.life = 0.73));
      }
      w = !0;
    }
    g.count = 0;
    for (let X = 0; X < P; X++) {
      const J = f[X];
      J.life <= 0 ||
        ((J.life -= m),
        !(J.life <= 0) &&
          (A.position.copy(J.pos.addScaledVector(J.velocity, m)),
          A.quaternion.copy(Q.quaternion),
          A.rotateZ(X * 2.4 + J.life),
          A.scale.setScalar(J.water?.52+(.36-J.life)*2.5:1.12 + (0.73 - J.life) * 2.8),
          A.updateMatrix(),
          C.setHex(J.water?0x8cceff:X % 2 ? 11237775 : 7646157).multiplyScalar((J.water?2.3:.54) * J.life * J.life),
          g.setColorAt(g.count, C),
          g.setMatrixAt(g.count++, A.matrix)));
    }
    g.count && (g.instanceMatrix.needsUpdate = g.instanceColor.needsUpdate = !0);
  }
  return { reset: z, update: p };
}
function createExhaust(s) {
  const A = { value: 0 },
    e = { value: 0 },
    t = new wf(0.008, 0.085, 1, 8, 1, !0);
  t.translate(0, 0.5, 0).rotateX(Math.PI / 2);
  const n = new Dt({
    transparent: !0,
    depthWrite: !1,
    blending: Pn,
    side: ct,
    uniforms: { clock: A, power: e },
    vertexShader: `uniform float clock,power; varying vec2 st;
    void main(){
      st=uv;
      vec3 pos=position;
      pos.z*=power*(.91+.16*sin(clock*54.+instanceMatrix[3].x*21.));
      pos.y+=.045*st.y*st.y*sin(clock*31.);
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(pos,1.);
    }`,
    fragmentShader: `varying vec2 st; uniform float power;
    void main(){
      float gas=1.-smoothstep(.1,1.,st.y);
      float shock=.7+.3*cos(28.*st.y);
      vec3 jet=mix(vec3(.12,.18,1.3),vec3(.33,1.45,2.3),gas*shock);
      jet+=vec3(2.,1.4,.85)*(1.-smoothstep(0.,.23,st.y));
      gl_FragColor=vec4(jet,gas*power*.79);
      #include <colorspace_fragment>
    }`,
  });
  n.forceSinglePass = !0;
  const a = new Gs(t, n, 4);
  (a.layers.set(1), (a.visible = !1), s.add(a));
  function g(r, f) {
    a.count = 0;
    const I = new OA();
    for (const C of [
      [-0.887, -0.695, 0.695, 0.887],
      [-0.792, 0.792],
      [-0.111, 0.111],
    ][r])
      (I.makeTranslation(C, 0.274, 2.35), a.setMatrixAt(a.count++, I));
    (a.scale.copy(f.scale), (a.instanceMatrix.needsUpdate = !0), a.computeBoundingSphere());
  }
  // Submit the transparent, zero-power jet once in the menu to warm the actual render target.
  let cold = true;
  function i(r, f) {
    return (
      (e.value = f && r.throttle && !r.braking ? ba.smoothstep(r.speed, 23, 30)+(Math.max(r.dynamics?.nitro.thrust||r.replayBoost||0,r.dynamics?.kick||0))*.68 : 0),
      (a.visible = cold || e.value > 0.05),
      (cold = false),
      (A.value = r.elapsed),
      e.value
    );
  }
  return { fit: g, drive: i };
}

// One instanced draw for the machined collars, blue pressure vessel and enamel bolt.
function bottleRack(scene) {
  const xyz=[], colors=[], color=new hA();
  function point(x,y,z,tint,k=1) {
    xyz.push(x,y,z);
    color.setHex(tint);
    colors.push(color.r*k,color.g*k,color.b*k);
  }
  const profile=[
    [0,.22],[.3,.22,0x172534],[.365,.29,0x588197],[.365,.37,0x101d34],
    [.37,.405,0x66ffff],[.335,.45,0x178fe7],[.335,.57,0x078adc],
    [.34,.59,0x6eeaff],[.34,1.15,0x09294a],[.34,1.175,0x77ecff],
    [.335,1.31,0x0089e0],[.305,1.39,0x00ccff],[.2,1.48,0x33eaff],
    [.15,1.5,0xb8eaff],[.15,1.6,0x25415c],[.215,1.62,0x93b4ca],
    [.215,1.72,0x193b58],[.195,1.76,0x91ffff],[0,1.76,0x3486bf]
  ];
  for(let j=0;j<20;j++){
    function edge(r,y,k,tint,lit){
      const a=(j+k)*Math.PI/10;
      const shade=lit?1:.48+.46*Math.max(0,Math.cos(a+.65))+1.1*Math.max(0,Math.cos(a-.68))**32;
      point(Math.sin(a)*r,y,Math.cos(a)*r,tint,shade);
    }
    function band(a,b,lit=false){
      for(const k of [0,1,2,2,1,3]){
        const v=k>=2?b:a;
        edge(v[0],v[1],k&1,b[2],lit);
      }
    }
    for(let i=1;i<profile.length;i++)band(profile[i-1],profile[i]);
    band([.63,.033],[.71,.033,0x4fffff],true);
    if(j%5<3)band([.81,.04],[.87,.04,0x00a8ec],true);
  }
  const bolt=[[-.02,1.115],[.135,1.115],[-.015,.91],[.163,.91],[-.135,.62],[-.035,.838],[-.16,.838]];
  for(const i of [0,1,2,0,2,6,6,2,5,2,3,5,5,3,4])point(...bolt[i],.351,0xf4ffff);
  const geometry=new ke();
  geometry.setAttribute("position",new Ee(new Float32Array(xyz),3));
  geometry.setAttribute("color",new Ee(new Float32Array(colors),3));
  const mesh=new Gs(geometry,new Ve({vertexColors:true,side:ct}),bottleSlots.length), pivot=new ne();
  mesh.layers.set(1);
  mesh.frustumCulled=false;
  scene.add(mesh);
  return (car,active)=>{
    mesh.count=0;
    if(active && routeIndex!==cityId && car.dynamics){
      const lap=Math.floor(car.progress/640)*640;
      for(let i=0;i<bottleSlots.length;i++){
        const j=bottleSlots[i],p=routePoint(j);
        if(lap+j<=car.dynamics.nitro.bottle || (p.x-car.x)**2+(p.z-car.z)**2>115**2)continue;
        const a=headingAt(j),side=bottleSides[i],z=p.z+Math.sin(a)*side;
        const phase=car.elapsed*2.8+i*1.7;
        const pulse=1+.055*Math.sin(phase);
        pivot.position.set(p.x+Math.cos(a)*side,heightAt(z)+.12*(1+Math.sin(phase)),z);
        pivot.scale.set(pulse,1,pulse);
        pivot.rotation.set(-Math.atan(slopeAt(z)),-a+.55*Math.sin(phase),.09*Math.cos(phase));
        pivot.updateMatrix();
        mesh.setMatrixAt(mesh.count++,pivot.matrix);
      }
    }
    mesh.visible=mesh.count>0;
    if(mesh.visible)mesh.instanceMatrix.needsUpdate=true;
  };
}
