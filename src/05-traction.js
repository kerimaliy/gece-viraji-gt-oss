// Axle load distribution and drive bias per car. Units are metres, seconds and g.
const chassis = [
  // static front fraction, driven front fraction, CG height, torque peak / top speed
  [0.48, 0, 0.47, 0.49],
  [0.59, 0.57, 0.54, 0.39],
  [0.55, 0, 0.56, 0.34],
  [0.44, 0.29, 0.41, 0.62],
  [0.54, 0, 0.57, 0.45],
  [0.52, 0, 0.48, 0.42], // Camaro SS
  [0.54, 0.3, 0.52, 0.34], // M5, rear-biased AWD
  [0.59, 0.5, 0.51, 0.52], // Evo X
  [0.53, 0, 0.59, 0.39], // S 500
  [0.51, 0, 0.49, 0.43], // 335i
  [0.57, 0.4, 0.52, 0.36], // RS 6
];
const wheelSimd = unpack("@@wheels-simd.wasm@@");
const wheelSolver = (
  await WebAssembly.instantiate(WebAssembly.validate(wheelSimd) ? wheelSimd : unpack("@@wheels-scalar.wasm@@"), {})
).instance.exports;
const wheelMemory = new Float32Array(wheelSolver.memory.buffer, wheelSolver.buffer(), 48);
const gearLimits = [0, 0.32, 0.48, 0.64, 0.79, 0.925, 1.075];

function axleModel(id, weather, setup = {}) {
  const [front, bias, cg, peak] = chassis[id];
  const drive = [bias, 1, 0, 0.5][setup.drive] ?? bias;
  const wheels = new Float32Array(48);
  wheels.fill(38, 12, 16);
  wheels.fill(30, 44, 48);
  const realism = [0, 0.5, 1, xe(setup.realism ?? 0.65, 0, 1)][setup.physics] ?? 0.5;
  return {
    front,
    drive,
    cg,
    peak,
    wheels,
    realism,
    turbo: [0.65, 0.94, 0, 0.12, 0, 0, 1, 1, 0, 0.84, 1][id],
    boost: 0,
    clutch: 1,
    fade: 0,
    diff: 0.55 + 0.34 * realism,
    steerL: 0,
    steerR: 0,
    heave: 0,
    landing: 0,
    lift: 0,
    vz: 0,
    bank: 0,
    pitch: 0,
    nitro: {
      fuel: 55,
      bottle: -1,
      phase: 0,
      press: 0,
      age: 0,
      thrust: 0,
      chain: 0,
      until: 0,
      bonus: "",
      bonusUntil: 0,
      clean: true,
      high: 0,
      drift: 0,
      nextShift: 0,
      shiftPeak: 0,
      draft: 0,
      pass: new WeakMap(),
      gear: 1,
      lastSpeed: 0,
      lastCrash: 0,
    },
    ambient: sampleWeather(weather, 0).temp,
    road: sampleWeather(weather, 0).grip,
    speed: 0,
    ax: 0,
    ay: 0,
    brake: 0,
    manual: !!setup.manual,
    abs: setup.abs ?? true,
    tcs: setup.tcs ?? true,
    esp: setup.esp ?? true,
    gear: 1,
    rpm: 950,
    shift: 0,
    cut: 0,
    relief: 0,
    stabilize: 0,
    temperature: 38,
    command: { gas: false, brake: false, pedal: 0, hand: false, turn: 0 },
  };
}
function changeGear(car, direction) {
  const t = car.dynamics,
    gear = t.gear + direction;
  if (t.shift || gear < 1 || gear > 6 || car.speed > car.profile.top * gearLimits[gear] * 1.04) return;
  t.shiftRpm = t.rpm;
  t.gear = gear;
  t.shift = 4;
}
function wheelForces(car, front, lateral, gas, brake, turn, hand) {
  const t = car.dynamics,
    speed = car.speed,
    w = t.wheels;
  const ratio = speed / (car.profile.top * (1 + Math.max(t.nitro.thrust,Math.min(1,(t.kick||0)*3)) * 0.19));
  if (t.shift) t.shift--;
  if (!t.manual) {
    if (ratio > gearLimits[t.gear] * 0.93) changeGear(car, 1);
    else if (ratio < gearLimits[t.gear - 1] * 0.76) changeGear(car, -1);
  }
  const rev = ratio / gearLimits[t.gear];
  t.rpm = Math.round(xe(920 + rev * 6380, 920, 7400));
  const limiter = 1 - xe((rev - 0.975) * 25, 0, 1);
  t.boost += (gas * xe(rev * 1.9, 0, 1) - t.boost) * (0.22 - 0.12 * t.realism);
  t.clutch += ((t.shift ? 0.67 - 0.19 * t.realism : 1) - t.clutch) * 0.53;
  const torque =
    limiter *
    t.clutch *
    (1 - t.turbo * (0.05 + 0.16 * t.realism) * (1 - t.boost)) *
    (0.99 + 0.055 * (t.peak + 0.22) - 0.27 * (rev - t.peak - 0.1) ** 2);
  // ESP targets yaw error with a selective outside-front brake. Allow handbrake drifts.
  const err = car.yaw - turn * car.profile.lock;
  t.slipSign = Math.sign(car.slip);
  t.stabilize = t.esp && !hand && speed > 7 ? xe((Math.abs(car.slip) - 0.28) * 1.3, 0, 0.45) : 0;
  // Ackermann geometry, wheelbase 2.87 m and track width 1.86 m.
  const tan = Math.tan((car.steer * 0.53) / (1 + speed * 0.03));
  t.steerL = Math.atan(tan / (1 + (tan * 0.93) / 2.87));
  t.steerR = Math.atan(tan / (1 - (tan * 0.93) / 2.87));
  t.fade = xe((Math.max(w[44], w[45], w[46], w[47]) - 440) / 1050, 0, 0.29) * (0.35 + 0.65 * t.realism);
  let spin = 0,
    lock = 0;
  for (let i = 0; i < 4; i++) {
    const frontWheel = i < 2,
      left = (i & 1) === 0;
    const drive = frontWheel ? t.drive : 1 - t.drive;
    w[i + 24] = (frontWheel ? front : 1 - front) * (0.5 + (left ? lateral : -lateral));
    // Split torque toward the loaded wheel while conserving axle torque.
    const split =
      1 + t.diff * xe((left ? lateral : -lateral) * 1.2 + (w[8 + (i ^ 1)] - w[8 + i]) * 0.12, -0.54, 0.54);
    w[i + 28] = gas * drive * torque * 0.34 * (1 - t.cut) * split;
    w[i + 32] =
      brake * (frontWheel ? 0.39 : 0.21) * (1 - t.relief) * (1 - t.fade) +
      (frontWheel ? (left === err > 0 ? t.stabilize : 0) : 0.56 * t.brake);
    w[i + 36] =
      car.slip * (frontWheel ? 0.55 : 1.7) +
      (left ? 1 : -1) * car.yaw * 0.08 +
      (frontWheel ? (left ? t.steerL : t.steerR) - Math.atan(tan) : 0);
    if (drive > 0) spin = Math.max(spin, w[i + 8]);
    lock = Math.max(lock, -w[i + 8]);
  }
  t.cut = t.tcs && gas && !hand ? xe((spin - 0.83) * 0.32, 0, 0.34) : 0;
  t.relief = t.abs && brake && speed > 3 && !hand ? xe((lock - 0.92) * 0.46, 0, 0.47) : 0;
  wheelMemory.set(w);
  wheelSolver.solve(t.front, t.road, speed, t.ambient);
  w.set(wheelMemory);
  t.heave += ((w[4] + w[5] - w[6] - w[7]) * 0.25 - t.heave) * 0.32;
  t.temperature = Math.round((w[12] + w[13] + w[14] + w[15]) * 0.25);
  return torque * (1 - t.cut);
}
// Preserve instantaneous input between wheel samples. Modulate the engine's analog brake channel.
function assistedInput(car, input) {
  const t = car.dynamics;
  if (!t || !(t.relief || t.stabilize || t.lift || input.brake || input.pedal < 0)) return input;
  const cmd = t.command;
  cmd.gas = input.gas;
  cmd.hand = input.hand;
  cmd.turn = xe((input.turn || 0) - t.slipSign * t.stabilize * 0.36, -1, 1);
  cmd.pedal = input.brake ? t.relief - 1 : (input.pedal || 0) * (input.pedal < 0 ? 1 - t.relief : 1);
  if (cmd.pedal < 0) cmd.pedal *= Math.min(1, t.road * t.road) * (1 - t.fade);
  if (t.vz || t.air) {
    cmd.pedal = 0;
    cmd.gas = true;
    cmd.hand = false;
    cmd.turn=xe((input.turn||0)*.5+t.airAssist,-.76,.76);
  }
  return cmd;
}
function applyTraction(car, controls) {
  const t = car.dynamics,
    p = car.profile,
    speed = car.speed;
  const gas = controls.gas ? 1 : Math.max(0, controls.pedal || 0);
  const brake = controls.brake ? 1 : Math.max(0, -controls.pedal || 0);
  const ax = xe(((speed - t.speed) * 30) / 9.81, -1.25, 1.12);
  t.speed = speed;
  t.ax += (ax - t.ax) * 0.34;
  t.ay += (xe((car.yaw * speed) / 9.81, -1.6, 1.6) - t.ay) * 0.38;
  t.brake += ((controls.hand ? 1 : 0) - t.brake) * (controls.hand ? 0.64 : 0.21);
  const front = xe(t.front - (t.ax * t.cg) / 2.87, 0.22, 0.8);
  // A loaded outside tyre gains less grip than the unloaded inside tyre loses.
  const lateral = xe((t.ay * t.cg) / 1.86, -0.42, 0.42);
  advanceRamp(car);
  const engine = wheelForces(car, front, lateral, gas, brake, controls.turn || 0, controls.hand);
  const w = t.wheels,
    fg = w[16] + w[17],
    rg = w[18] + w[19];
  const capacity = (fg + rg) * t.road;
  const driveLoad = t.drive * fg + (1 - t.drive) * rg;
  const ratio = xe(speed / p.top, 0, 1);
  const curve = 1.05 - 0.48 * (ratio - t.peak) ** 2;
  const traction = xe(driveLoad * t.road * 2.25, 0.68, 1);
  const spin = Math.min(1, Math.abs(car.slip) * 1.4);
  const recovery = controls.turn * car.slip < 0 && !controls.hand ? spin : 0;
  const reserve = Math.sqrt(Math.max(0.55, 1 - 0.13 * brake ** 2 - 0.068 * (gas * spin) ** 2));
  const offset = stateFields.length,
    state = car.values;
  const pressure = car.ai?.style.ultra ? car.ai.pursuit : 0;
  t.kick=Math.max(0,(t.kick||0)-1/30);
  const push = Math.max(t.nitro.thrust,Math.min(1,t.kick*3));
  const strength = car.ai || car.clubBot ? rivalStrength : 1;
  const downforce = ratio * ratio * (0.025 + 0.055 * t.realism);
  state[offset] =
    p.power * engine * curve * traction * (1 - 0.11 * t.brake) * strength * (1 + pressure * 0.21 + push * 0.66);
  state[offset + 1] =
    p.grip *
    capacity *
    reserve *
    (1 + downforce + 0.07 * pressure) *
    (1 - 0.22 * t.brake + 0.14 * recovery + t.stabilize * 0.4);
  state[offset + 2] = p.slide * t.road * (1 - 0.14 * t.brake);
  state[offset + 3] = p.response * (1 - 0.11 * ratio + 0.21 * recovery);
  state[offset + 5] = p.top * (1 + 0.19 * push);
  state[offset + 6] = (p.drag ?? 0.007) + (!gas && !brake ? ((0.0005 + 0.0018 * t.realism) * 6) / t.gear : 0);
  if(t.lift && !t.air && gas && !brake){
    state[offset+6]*=.38;
    if(t.roof)state[offset]=Math.max(state[offset],10);
  }
  if(t.air){
    t.airAssist=xe(ka(headingAt(car.index+8)-car.dir)*2.8,-.54,.54);
    // Coast through the jump without brake drag or a sudden top-speed clamp.
    state[offset+5]=Math.max(car.speed,state[offset+5]);
    state[offset]=1.75;
    state[offset+6]=0;
    state[offset+1]=12;
  }
  state[offset + 4] = p.lock * (1 - 0.08 * ratio * ratio + 0.055 * recovery);
}

// Authoritative at 30 Hz. A command carries a button sequence, never fuel or points.
const burnRate = [0, 23, 21, 45, 32],
  thrustLevel = [0, 0.64, 1.11, 1.38, 1.52];
const nitroNames = ["NİTRO", "AKIŞ", "TAM İSABET", "PATLAMA", "TAM DEPO"];
function creditNitro(car, n, label, amount) {
  if (n.phase || car.hit > 0 || car.speed < 8 || car.finished) return;
  n.chain = car.elapsed < n.until ? Math.min(5, n.chain + 1) : 1;
  n.until = car.elapsed + 3.5;
  n.fuel = Math.min(100, n.fuel + amount * (0.9 + 0.1 * n.chain));
  n.bonus = label;
  n.bonusUntil = car.elapsed + 1.15;
}
// Shared course markers. Each driver can collect a given bottle once per lap.
const bottleSlots = [54, 123, 222, 286, 385, 487, 593];
const bottleSides = [0, -3.7, 3.7, 0, -3.7, 3.7, 0];
function bottleAt(car,n){
  if(routeIndex===cityId || car.dynamics.lift>1.55 || car.finished)return;
  const lap=Math.floor(car.progress/640)*640;
  for(let k=0;k<bottleSlots.length;k++){
    const index=bottleSlots[k], marker=lap+index;
    if(marker<=n.bottle || Math.abs(index-car.index)>3 || Math.abs(car.side-bottleSides[k])>1.2)continue;
    const pt=routePoint(index),a=headingAt(index);
    if(Math.abs((car.x-pt.x)*Math.sin(a)-(car.z-pt.z)*Math.cos(a))>2.1)continue;
    n.bottle=marker;
    n.fuel=Math.min(100,n.fuel+24);
    n.bonus="NİTRO ŞİŞESİ";
    n.bonusUntil=car.elapsed+1.1;
    break;
  }
}
function nitroStep(car, command, traffic) {
  const t = car.dynamics,
    n = t.nitro;
  const edge = n.press !== (command.nitro || 0);
  n.press = command.nitro || 0;
  if (car.crashes !== n.lastCrash || car.hit > 0) {
    n.clean = false;
    n.chain = n.phase = n.drift = n.draft = 0;
    n.bonusUntil = n.until = 0;
  }
  n.lastCrash = car.crashes;
  const forward = routeIndex === cityId || Math.cos(car.dir - headingAt(car.index)) > 0.6;
  if (edge && car.speed > 4 && car.hit <= 0 && !car.finished && !command.brake && !(command.pedal < 0)) {
    if (!n.phase && n.fuel >= 10) {
      n.phase = n.fuel >= 99.99 ? 4 : 1;
      n.age = 0;
    } else if (n.phase === 1 && n.age >= 3 && n.age <= 26) {
      n.phase = n.age >= 11 && n.age <= 19 ? 2 : 3;
      n.age = 0;
    }
  }
  if (command.brake || command.hand || command.pedal < 0 || car.speed < 3) n.phase = 0;
  if (n.phase) {
    n.fuel = Math.max(0, n.fuel - burnRate[n.phase] / 30);
    n.age++;
    if (n.fuel <= 0 || (n.phase === 3 && n.age >= 20)) n.phase = 0;
  }
  n.thrust += (thrustLevel[n.phase] - n.thrust) * (n.phase ? 0.34 : 0.19);
  if (n.thrust < 0.001) n.thrust = 0;
  if (forward && car.speed > 8 && car.hit <= 0) {
    bottleAt(car,n);
    if (car.drift) n.drift++;
    else if (n.drift && Math.abs(car.slip) < 0.14) {
      if (n.drift >= 9) creditNitro(car, n, "DRİFT ÇIKIŞI", 12);
      n.drift = 0;
    }
    if (
      t.gear > n.gear &&
      car.elapsed > n.nextShift &&
      t.shiftRpm > 6350 &&
      n.lastSpeed < car.speed &&
      car.speed > n.shiftPeak
    ) {
      creditNitro(car, n, "VİTES", 4);
      n.nextShift = car.elapsed + 1;
      n.shiftPeak = car.speed;
    }
    if (t.touchdown) creditNitro(car, n, "İNİŞ", 16);
    let tow = false;
    const sin = Math.sin(car.dir),
      cos = Math.cos(car.dir);
    for (const other of traffic) {
      if (other === car || other.finished) continue;
      const x = other.x - car.x,
        z = other.z - car.z;
      if (x * x + z * z > 576) continue;
      const gap = x * sin - z * cos,
        side = Math.abs(x * cos + z * sin);
      if (gap > 5 && gap < 22 && side < 1.65 && Math.cos(car.dir - other.dir) > 0.92 && other.speed > 9)
        tow = true;
      const seen = n.pass.get(other);
      if (gap > 1 && gap < 6 && (!seen || seen < car.elapsed)) n.pass.set(other, -car.elapsed - 0.001);
      if (gap <= 0 && gap > -4 && seen < 0 && car.elapsed + seen < 0.55) {
        if (side > 2.32 && side < 3.62) creditNitro(car, n, "KIL PAYI", 10);
        n.pass.set(other, car.elapsed + 4);
      }
    }
    n.draft = tow ? n.draft + 1 : 0;
    if (n.draft >= 33) {
      creditNitro(car, n, "HAVA KORİDORU", 7);
      n.draft = 0;
    }
  } else n.draft = n.drift = 0;
  t.touchdown = false;
  n.lastSpeed = car.speed;
  n.gear = t.gear;
  if (car.progress > n.high) {
    if (Math.floor(car.progress / 160) > Math.floor(n.high / 160)) {
      if (n.clean && forward) creditNitro(car, n, "TEMİZ SEKTÖR", 16);
      n.clean = true;
      n.shiftPeak = 0;
    }
    n.high = car.progress;
  }
}
