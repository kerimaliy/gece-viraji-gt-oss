// Fixed forecasts use the simulation clock so scrubbing and frame rate cannot change the weather.
const weatherProfiles = [
  // rain, fog, snow, thunder, grip, Celsius
  [0, 0, 0, 0, 1, 24],
  [0.55, 0.2, 0, 0, 0.916, 15],
  [0, 1, 0, 0, 0.98, 12],
  [0, 0.46, 1, 0, 0.825, 0],
  [1, 0.57, 0, 0, 0.855, 11],
  [1, 0.69, 0, 1, 0.81, 9],
  [0.23, 0.12, 0, 0, 0.96, 17],
  null,
  [0, 0.27, 0, 0, 0.69, -6],
];
const fronts = [0, 6, 1, 4, 5, 4, 1, 6, 2, 0],
  winter = [0, 2, 3, 3, 8, 2, 0];
const climateState = { rain: 0, fog: 0, snow: 0, storm: 0, grip: 1, temp: 24 };
let skyOptions = { hour: 0, exposure: 1 };
function sampleWeather(mode, time) {
  const seq = routeIndex === 8 ? winter : fronts,
    phase = time / 12,
    index = Math.floor(phase);
  const a = weatherProfiles[mode === 7 ? seq[index % seq.length] : mode] || weatherProfiles[0];
  const b = mode === 7 ? weatherProfiles[seq[(index + 1) % seq.length]] : a;
  const f = ba.smoothstep(phase - index, 0.14, 1);
  const state = climateState;
  state.rain = a[0] + (b[0] - a[0]) * f;
  state.fog = a[1] + (b[1] - a[1]) * f;
  state.snow = a[2] + (b[2] - a[2]) * f;
  state.storm = a[3] + (b[3] - a[3]) * f;
  state.grip = a[4] + (b[4] - a[4]) * f;
  state.temp = a[5] + (b[5] - a[5]) * f;
  return state;
}
const daylightSky = proceduralSky("#6094bb","#b6c9d6"),
  strait=proceduralSky("#12233b","#656b89"),
  sunset=proceduralSky("#182d52","#f0a26a"),
  Ip=proceduralSky("#0a182e","#30465e"),
  Cp=proceduralSky("#181d37","#6c4b62"),
  op=proceduralSky("#132138","#887a95");
function createPrecipitation(s) {
  const A = new ke(),
    e = new Float32Array(1800 * 3);
  for (let g = 0; g < e.length; g++) e[g] = Math.random();
  A.setAttribute("position", new Ee(e, 3));
  const t = { time: { value: 0 }, snow: { value: 0 }, density: { value: 1 } },
    n = new Dt({
      uniforms: t,
      transparent: !0,
      depthWrite: !1,
      vertexShader: `
      uniform float time,snow,density;
      varying float strength;
      void main(){
        vec3 size=vec3(32.,14.,32.);
        vec3 vel=mix(vec3(2.,-20.,.36),vec3(.6,-1.96,.4),snow);
        vec3 v=mod(position*size+vel*time-cameraPosition,size)-size*.5;
        vec4 eye=viewMatrix*vec4(v+cameraPosition,1.);
        gl_Position=projectionMatrix*eye;
        strength=smoothstep(1.,3.,-eye.z)*(1.-smoothstep(8.,16.,-eye.z));
        gl_PointSize=density*clamp(77./max(1.,-eye.z),4.,19.)*mix(1.,.32,snow);
      }`,
      fragmentShader: `uniform float snow; varying float strength;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        float d=mix(abs(uv.x+uv.y*.18)*9.,length(uv)*2.,snow);
        float a=(1.-smoothstep(.1,1.,d))*strength;
        gl_FragColor=vec4(.67,.83,1.,a*mix(.48,.91,snow));
      }`,
    }),
    a = new no(A, n);
  return (
    (a.frustumCulled = !1),
    a.layers.set(1),
    s.add(a),
    (g, i, r, f) => {
      ((a.visible = g.rain + g.snow > 0.02),
        (t.snow.value = g.snow > 0.01 ? 1 : 0),
        (t.time.value = r),
        (t.density.value = f),
        A.setDrawRange(0, Math.round((i ? 1800 : 920) * (g.rain + g.snow))));
    }
  );
}
function createSky(s, A, e, t) {
  const n = new vf(),
    a = [Ip, Cp, op, sunset, strait, daylightSky];

  function g(z, token) {
    const p = n.load(z, (texture)=>{
      if (token!=null) {
        if(token!==requestId) {texture.dispose();return;}
        r.map.dispose();
        r.map=texture;
        hdrSky.value=hg.dusk.value=Number(i===3||i===5);
      }
      t();
    });
    return (z !== sunset && z !== daylightSky && (p.colorSpace = ve), (p.wrapS = Tt), p);
  }
  let i = 3, requestId=0;
  const r = new Ve({ map: g(a[i]), side: Ye, fog: !1, depthWrite: !1 }),
    f = { value: 0 },
    hdrSky = { value: 1 };
  r.onBeforeCompile = (z) => {
    (((z.uniforms.haze = f),
    (z.uniforms.dusk = hdrSky),
    (z.uniforms.skyDay = hg.daylight),
    (z.uniforms.skyHour = hg.hour),
    (z.uniforms.skyPower = hg.power)),
      (z.vertexShader = z.vertexShader.replace(
        "#include <project_vertex>",
        `#include <project_vertex>
 gl_Position.z = gl_Position.w;`,
      )),
      (z.fragmentShader =
        `uniform float haze,dusk,skyDay,skyHour,skyPower;
` +
        z.fragmentShader.replace(
          "#include <map_fragment>",
          `
      if(dusk>.5){
        vec3 q=texture2D(map,vec2(vMapUv.x,max(.002,vMapUv.y*.625))).rgb;
        vec3 sky=q*q/max(vec3(.036),1.-q*q);
        vec3 tint=skyHour==1.?vec3(1.18,.73,.51):skyHour==3.?vec3(1.33,.44,.18):vec3(.80,.95,1.12);
        vec3 radiance=sky*tint*(.39+2.8*skyDay);
        diffuseColor.rgb=skyDay>.0?radiance/(1.+radiance):sky*vec3(.046,.072,.145)*diffuseColor.rgb;
        diffuseColor.rgb+=vec3(1.,.32,.095)*smoothstep(1.8,10.,sky.r);
      }else{
      #include <map_fragment>
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.096,.13,.215),vec3(.46,.55,.63),skyDay),haze*clamp(1.32-vMapUv.y,0.,1.));
    diffuseColor.rgb*=skyPower;
    `,
        )));
  };
  const I = new df(85, 48, 20),
    C = I.attributes.uv;
  for (let z = 0; z < C.count; z++) C.setY(z, (C.getY(z) - 0.5) * 3.2);
  const o = new le(I, r);
  o.renderOrder = 5;
  const c = addScenery("bridge");
  c.position.set(47, 0, -190);
  const l = createPrecipitation(s);
  s.add(o, c);
  const v = new lw(16771066, 6449621, 1.5);
  s.add(v);
  let mode = 0,
    view = 0;
  const fogTint = new hA(),
    skyTint = new hA();
  const nightColors = [3285588, 9524839, 2377572, 0x524767],
    sunColors = [16771066, 0xffc7a0, 0xf5faff, 0xffad75];
  function apply(time) {
    const c = sampleWeather(mode, time),
      day = hg.daylight.value;
    const haze = Math.min(1, c.fog * 0.94 + c.rain * 0.29 + c.snow * 0.22);
    const flash = c.storm * Math.pow(Math.max(0, Math.cos(time * 1.17)), 90) * 0.34;
    f.value = haze;
    hg.power.value = skyOptions.exposure * (1 - 0.47 * c.rain - 0.16 * c.snow + flash);
    hg.snow.value = c.snow;
    hg.rain.value = c.rain;
    hg.climate.value = c.snow > 0.02 ? 3 : c.rain > 0.02 ? 1 : c.fog > 0.3 ? 2 : 0;
    const night = nightColors[view];
    fogTint.setHex(night).lerp(skyTint.setHex(hg.hour.value === 2 ? 0xb2d5e9 : 0xffbd91), day);
    s.fog.color.copy(fogTint).lerp(skyTint.setHex(day ? 0xb3bdc4 : 0x52617d), haze);
    s.fog.density = 0.004 + 0.016 * c.fog + 0.002 * c.rain;
    r.color.setScalar(1);
    v.color.setHex(sunColors[hg.hour.value]);
    v.intensity = (1 + day * 0.65) * hg.power.value;
    const frost = xe(-c.temp / 6, 0, 1);
    e.material.uniforms.ice.value = frost;
    e.material.uniforms.wetness.value = 0.58 * c.rain + 0.1 * c.snow + 0.04 * c.fog + 0.24 * frost;
    e.material.uniforms.mist.value = 0.74 * c.fog;
    return c;
  }
  let forecast;
  function select(z, p, options = skyOptions) {
    mode = p;
    view = z;
    skyOptions = options;
    const hour = options.hour;
    const next = hour === 3 ? 3 : hour ? 5 : z === 1 && routeIndex === 1 ? 4 : z;
    hg.daylight.value = [0, 0.68, 1, 0.48][hour];
    hg.hour.value = hour;
    if (i !== next) {
      i = next;
      // Defer the swap until the new image is complete. Out-of-order image
      // callbacks from rapidly toggling routes cannot overwrite newer choices.
      g(a[i],++requestId);
    }
    A.visible = routeIndex === 0 && (z === 0 || z === 3);
    c.visible = !hour && z === 1 && routeIndex !== 1 && routeIndex !== cityId;
    forecast = { ...apply(0) };
    t();
  }
  return {
    dome: o,
    select,
    precipitate: (quality, time, dpr) =>
      l(!forecast || mode === 5 || mode === 7 ? apply(time) : forecast, quality, time, dpr),
  };
}
