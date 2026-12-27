// Tactics choose targets. Only the standard driving model turns inputs into motion.
const rivalStrength = 1.30;
const mixedStyles = [
  // pace, lateral acceleration budget, braking budget, preferred clearance, defence
  { name: "Agresif", pace: 1, corner: 15, brake: 13, space: 2.55, guard: 0.62 },
  {
    name: "Teknik",
    pace: 0.98,
    corner: 14,
    brake: 10,
    space: 3.25,
    guard: 0.22,
  },
  {
    name: "Driftçi",
    pace: 0.93,
    corner: 12,
    brake: 11,
    space: 3.4,
    guard: 0.12,
    drift: true,
  },
  {
    name: "Savunmacı",
    pace: 0.94,
    corner: 13,
    brake: 10,
    space: 2.95,
    guard: 1,
  },
  { name: "Çaylak", pace: 0.75, corner: 10, brake: 8, space: 3.9, guard: 0 },
  {
    name: "Profesyonel",
    pace: 1,
    corner: 16,
    brake: 12,
    space: 2.95,
    guard: 0.48,
  },
];
// Challenge-only grid. Mixed races and career keep their original seeds and stock cars.
const driverStyles = [
  ...mixedStyles,
  {
    name: "Ultra",
    pace: 1,
    corner: 21,
    brake: 14,
    space: 2.75,
    guard: 0.94,
    ultra: true,
  },
];
const solo = [];
function makeGrid(vehicle, weather, style, adaptive, pace, seed, count = 3) {
  const field = [],
    curve = new Float32Array(640);
  const half = Math.max(2, Math.round(6 / routeSpacing));
  for (let j = 0; j < 640; j++)
    curve[j] =
      ka(headingAt(j + half) - headingAt(j - half)) / (2 * half * routeSpacing);
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const start = Math.floor(random() * mixedStyles.length);
  for (let i = 0; i < xe(count | 0, 1, 14); i++) {
    const id = gridModel(vehicle, i),
      styleId = style < 0 ? (start + i * 2) % mixedStyles.length : style;
    const spec = stockSpec(id),
      ultra = driverStyles[styleId].ultra;
    if (ultra)
      spec.levels = cars[vehicle].power >= 1.3 ? [3, 3, 3, 3] : [3, 2, 3, 2];
    const driver = newDriver(
      tunedProfile(handlingProfiles[ultra ? 2 : 0], id, spec),
    );
    const index = -Math.floor((i + 1) / 3) * Math.ceil(7 / routeSpacing),
      lane = [-4.4, 4.4, 0][i % 3];
    const origin = offsetPoint(index, lane);
    Object.assign(driver, {
      x: origin.x,
      z: origin.z,
      h: headingAt(index),
      dir: headingAt(index),
      index: (index + 640) % 640,
      progress: index,
      lane,
      side: lane,
      time: 1e12,
      dynamics: axleModel(id, weather, { abs: true, tcs: true, esp: true }),
      ai: {
        style: driverStyles[styleId],
        neighbors: [],
        gates: [],
        lateralRate: 0,
        coverUntil: 0,
        coverReady: 0,
        coverSide: 0,
        curve,
        adaptive,
        pace:
          pace *
          (ultra && cars[vehicle].power >= 1.3 ? 1.105 : 1) *
          (0.967 + 0.033 * random()),
        adjustment: 1,
        pursuit: 0,
        tick: 0,
        command: {},
        goal: lane,
        speed: 0,
        stalled: 0,
        lastProgress: index,
        recoveries: 0,
        driftReady: true,
        handTicks: 0,
        passing: false,
        guarding: false,
        contacts: 0,
      },
    });
    field.push(driver);
  }
  return field;
}
function trackGap(a, b) {
  return (((b.index - a.index + 960) % 640) - 320) * routeSpacing;
}
function planLine(car, human, others, objects) {
  const ai = car.ai,
    style = ai.style,
    grip = car.dynamics.road;
  const gap = (human.progress - car.progress) * routeSpacing;
  // A trailing driver pursues the fastest active competitor, even with
  // player-relative adaptation disabled. Never teleport or exceed drivetrain limits.
  let deficit = human.finished ? 0 : gap;
  for (const rival of others)
    if (rival !== car && !rival.finished && !rival.commuter)
      deficit = Math.max(
        deficit,
        (rival.progress - car.progress) * routeSpacing,
      );
  const attack = xe((deficit - 5) / (style.ultra ? 48 : 75), 0, 1);
  ai.pursuit += (attack - ai.pursuit) * (attack > ai.pursuit ? 0.14 : 0.24);
  if (ai.adaptive)
    ai.adjustment +=
      0.035 * (xe(1 + gap / 480, style.ultra ? 1 : 0.93, 1.05) - ai.adjustment);
  const clean =
    xe((8.4 - Math.abs(car.side)) / 3, 0, 1) *
    xe(1 - Math.abs(car.slip) * 2, 0, 1);
  const pressure = ai.pursuit * clean;
  // Slaloms need room to unwind before reversing direction. Wide gates
  // instead reward holding the narrow centre corridor.
  const coursePace = style.ultra && objects.length ? (objects[0].width<2 ? .96 : 1.01) : 1;
  const pace = coursePace *
    style.pace *
    ai.pace *
    ai.adjustment *
    (1.018 + pressure * (style.ultra ? 0.087 : 0.045));
  const decel = style.brake * grip * grip * (1 + pressure * 0.07);
  const horizon = xe(
    18 + (car.speed * car.speed) / (2 * decel),
    35,
    style.ultra ? 180 : 115,
  );
  let speed = car.profile.top * Math.min(1, pace),
    line = 0,
    strongest = 0;
  for (let d = 0; d <= horizon; d += 4) {
    const j = (car.index + Math.round(d / routeSpacing)) % 640,
      k = ai.curve[j],
      bend = Math.abs(k);
    if (bend < 0.002) continue;
    const yawLimit = style.ultra ? 1.045 + pressure * 0.136 : 1.07;
    const corner = Math.max(
      8,
      Math.min(Math.sqrt((style.corner * rivalStrength * grip) / bend), yawLimit / bend) * pace,
    );
    speed = Math.min(
      speed,
      Math.sqrt(
        corner * corner +
          2 * decel * Math.max(0, d - car.speed * (style.ultra ? 0.19 : 0.3)),
      ),
    );
    const weight = bend / (1 + d * 0.045);
    if (weight > strongest) {
      strongest = weight;
      // Set up wide, clip the apex, unwind on the exit.
      line =
        xe(k * 68, -3.6, 3.6) *
        xe(1.45 - d / Math.max(9, car.speed * 0.77), -1, 1);
    }
  }
  const neighbors = ai.neighbors;
  let count = 0,
    rear = null,
    near = -20;
  for (let i = -1; i < others.length; i++) {
    const b = i < 0 ? human : others[i];
    if (b === car || b.finished) continue;
    const distance = trackGap(car, b);
    if (
      distance > 0 &&
      distance < 26 &&
      Math.abs(car.side - b.side) < 2.4 &&
      b.speed < car.speed
    ) {
      speed = Math.min(
        speed,
        Math.sqrt(b.speed * b.speed + 2 * decel * Math.max(0, distance - 5)),
      );
    }
    // Predict each neighbor once for all nine candidate lines.
    if (distance >= -8 && distance <= 45) {
      const n = (neighbors[count] ??= {});
      count++;
      n.side = b.side;
      n.speed = b.speed;
      n.dist = distance;
      const closing = car.speed - b.speed;
      const t = xe((distance - 4) / Math.max(2, closing), 0, 1.15);
      n.predicted =
        b.side + xe(Math.sin(b.dir - headingAt(b.index)) * b.speed * t, -2, 2);
      n.penalty = Math.max(0, 17 - (distance - closing * t) * 0.72);
    }
    if (
      !b.commuter &&
      distance > near &&
      distance < -6 &&
      b.speed > car.speed + 0.5
    ) {
      near = distance;
      rear = b;
    }
  }
  // Pick a single defensive line while the challenger is still behind.
  // Commit briefly, then leave room. Never cross over an overlapping car.
  if (style.ultra) {
    if (rear && near < -9 && car.elapsed > ai.coverReady && strongest < 0.024) {
      ai.coverSide = xe(
        rear.side +
          Math.sin(rear.dir - headingAt(rear.index)) * rear.speed * 0.32,
        -4,
        4,
      );
      ai.coverUntil = car.elapsed + 0.78;
      ai.coverReady = car.elapsed + 2.9;
    }
    ai.guarding = !!rear && near < -6 && car.elapsed < ai.coverUntil;
    if (ai.guarding) line = ai.coverSide;
  } else ai.guarding = !!rear && style.guard > 0;
  if (ai.guarding && !style.ultra)
    line += style.guard * (xe(rear.side, -3, 3) - line);
  let gates = 0;
  ai.clearance = 0;
  for (const item of objects) {
    const d = trackGap(car, item);
    if (d < -3 || d > Math.max(25, car.speed * (style.ultra ? 2.65 : 1.35)))
      continue;
    const gate = (ai.gates[gates++] ??= {});
    ai.clearance = item.width;
    gate.side = item.side;
    gate.width = item.width;
    gate.d = d;
    if (
      !style.ultra &&
      d > 0 &&
      d < 38 &&
      Math.abs(item.side - car.side) < item.width + 0.5
    ) {
      speed = Math.min(speed, Math.sqrt(100 + 2 * decel * Math.max(0, d - 4)));
    }
  }
  let best = Infinity,
    target = car.lane,
    limit = speed,
    pass = false;
  for (let side = -7.5; side <= 7.5; side += 1.5) {
    let cost = Math.abs(side - line) * 0.55 + Math.abs(side - ai.goal) * 0.3,
      cap = speed,
      passing = false;
    for (let i = 0; i < count; i++) {
      const b = neighbors[i],
        dist = b.dist;
      const separation = Math.min(
        Math.abs(side - b.predicted),
        Math.abs(side - b.side),
      );
      const alongside = Math.abs(dist) < 7;
      if (alongside) {
        const order = Math.sign(car.side - b.side);
        const mid = (car.side + b.side) * 0.5;
        cost += Math.max(0, style.space * 0.6 - (side - mid) * order) * 14;
      }
      if (alongside && (side - b.side) * (car.side - b.side) <= 0) cost += 70;
      if (separation < style.space) {
        cost += (style.space - separation) * b.penalty;
        if (dist > 0 && dist < 22 && Math.abs(car.side - b.side) < 2.6)
          cap = Math.min(cap, Math.max(4, b.speed + (dist - 7) * 0.8));
      } else if (dist > 0 && dist < 24 && speed > b.speed + 1) passing = true;
    }
    for (let k = 0; k < gates; k++) {
      const gate = ai.gates[k],
        d = gate.d;
      const clearance = Math.abs(side - gate.side) - gate.width;
      if (!style.ultra) {
        cost +=
          (Math.max(0, 0.95 - clearance) * 45) / (1 + Math.max(0, d) * 0.08);
        continue;
      }
      // Score the reachable corridor at arrival. A distant gate must never
      // pull a car across the one it is still passing.
      const weight = 1 / (1 + (Math.max(0, d) / 21) ** 4);
      cost += Math.max(0, 1.2 - clearance) * weight * 58;
      if (d < 33 && clearance < 0.55) cost += 55;
      if (d < 52 && d > 0) {
        const move = Math.abs(car.side - side);
        if (
          move > 1.2 &&
          clearance > 0.4 &&
          Math.abs(car.side - gate.side) < gate.width + 0.5
        ) {
          const available = Math.max(0, d - 3);
          cap = Math.min(
            cap,
            Math.max(11, available / Math.sqrt(move * 0.16) + 5),
          );
        }
      }
    }
    if (style.ultra && gates) {
      const outer = ai.clearance < 2;
      cost += Math.abs(side - ai.goal) * (outer ? 2.4 : 0);
      if (outer) cost += Math.abs(Math.abs(side) - 4.5) * 3.8;
      else cost += Math.abs(side) * 1.65;
    }
    // Reward an open line that clears a slower car.
    if (passing) cost -= (style.ultra ? 1.4 : 0.35) + pressure * 0.8;
    if (cost < best) {
      best = cost;
      target = side;
      limit = cap;
      pass = passing;
    }
  }

  ai.goal = car.elapsed < (style.ultra && gates ? 0.24 : 1) ? car.lane : target;
  ai.speed = limit;
  ai.passing = pass;
}
function steerRival(car, human, others, objects, weather) {
  const ai = car.ai,
    cmd = ai.command;
  car.dynamics.road = weather.grip;
  car.dynamics.ambient = weather.temp;
  if (ai.tick++ % (ai.style.ultra ? 2 : 3) === 0)
    planLine(car, human, others, objects);
  // A finite lateral acceleration keeps direction reversals readable.
  const rate = ai.style.ultra && objects.length ? 0.31 : 0.22;
  ai.lateralRate += xe(
    xe((ai.goal - car.lane) * 0.31, -rate, rate) - ai.lateralRate,
    -0.079,
    0.079,
  );
  car.lane += ai.lateralRate;
  const look = xe(
    5.4 +
      car.speed * (ai.style.ultra ? (ai.clearance > 2 ? 0.325 : 0.47) : 0.55),
    8,
    25,
  );
  const j = car.index + Math.round(look / routeSpacing),
    p = routePoint(j),
    h = headingAt(j);
  const desired = Math.atan2(
    p.x + Math.cos(h) * car.lane - car.x,
    car.z - p.z - Math.sin(h) * car.lane,
  );
  const error = ka(desired - car.dir);
  const bend = Math.abs(ai.curve[j % 640]);
  const trouble = car.hit > 0 || Math.abs(car.side) > 8.8 || Math.abs(error) > 1;
  const target = trouble ? 8 : ai.speed;
  const diff = target - car.speed;
  // Anticipate required yaw near the apex instead of waiting for heading error.
  const lead =
    ai.style.ultra && !trouble
      ? xe(
          ai.curve[j % 640] *
            car.speed *
            (ai.clearance && ai.clearance < 2 ? 0.24 : 0.22 + .06*ai.pursuit),
          -0.2,
          0.2,
        )
      : 0;
  let avoid = 0;
  if (ai.style.ultra && !trouble) {
    const lateral = Math.sin(car.dir - headingAt(car.index)) * car.speed;
    for (let i = -1; i < others.length; i++) {
      const b = i < 0 ? human : others[i];
      if (b === car || b.finished || Math.abs(trackGap(car, b)) > 6) continue;
      const side = car.side - b.side;
      if (Math.abs(side) < 0.6 || Math.abs(side) > 4) continue;
      const closing =
        (Math.sin(b.dir - headingAt(b.index)) * b.speed - lateral) *
        Math.sign(side);
      avoid +=
        Math.sign(side) *
        xe((2.9 - Math.abs(side) + closing * 0.32) * 0.28, 0, 0.55);
    }
  }
  cmd.turn = xe(
    avoid +
      lead +
      error * (2.1 + car.speed * 0.017) -
      car.slip * 1.65 -
      car.yaw * 0.17,
    -1,
    1,
  );
  cmd.pedal = xe(diff * (diff > 0 ? 0.6 : 0.34), -1, 1);
  if (bend < 0.015) ai.driftReady = true;
  if (
    ai.style.drift &&
    ai.driftReady &&
    bend > 0.035 &&
    car.speed > 13 &&
    Math.abs(error) > 0.18 &&
    !trouble &&
    weather.grip > 0.87
  ) {
    ai.handTicks = 3;
    ai.driftReady = false;
  }
  cmd.hand = ai.handTicks > 0;
  if (cmd.hand) ai.handTicks--;
  car.braking = cmd.hand ? 1 : Math.max(0, -cmd.pedal);
  car.throttle = Math.max(0, cmd.pedal);
  const tank=car.dynamics.nitro;
  const clear=!trouble && !cmd.hand && cmd.pedal>.52 && bend<.009 && Math.abs(error)<.19;
  if(clear && ((tank.phase===0 && (ai.pursuit>.18 || tank.fuel>=90) && tank.fuel>=24 && car.speed>12 && diff>4) ||
      (ai.style.ultra && tank.phase===1 && tank.age===14)))
    cmd.nitro=((cmd.nitro||0)+1)&3;
  nitroStep(car,cmd,others);
  applyTraction(car, cmd);
  if (car.progress > ai.lastProgress) {
    ai.lastProgress = car.progress;
    ai.stalled = 0;
  } else if (++ai.stalled > 105) {
    // No track progress or momentum is awarded for recovery.
    const lane = [0, -4, 4, -6, 6].find((x) => {
      const blocked = (b) =>
        b !== car &&
        !b.finished &&
        Math.abs(trackGap(car, b)) < 7 &&
        Math.abs(x - b.side) < 2.8;
      return (
        !blocked(human) &&
        !others.some(blocked) &&
        !objects.some(
          (b) =>
            Math.abs(trackGap(car, b)) < 4 &&
            Math.abs(x - b.side) < b.width + 0.4,
        )
      );
    });
    if (lane === undefined) return;
    const point = offsetPoint(car.index, lane);
    Object.assign(car, {
      x: point.x,
      z: point.z,
      side: lane,
      speed: 0,
      h: headingAt(car.index),
      dir: headingAt(car.index),
      slip: 0,
      yaw: 0,
      steer: 0,
      lane,
    });
    cmd.turn = cmd.pedal = 0;
    cmd.hand = false;
    ai.goal = lane;
    car.dynamics.speed = 0;
    ai.stalled = 0;
    ai.lastProgress = car.progress;
    ai.recoveries++;
  }
}
function carContact(a, b) {
  const dx = b.x - a.x,
    dz = b.z - a.z;
  if (dx * dx + dz * dz > 24 || Math.abs((a.dynamics?.lift||0)-(b.dynamics?.lift||0))>1.55) return;
  const h = headingAt(a.index),
    s = Math.sin(h),
    c = Math.cos(h);
  const along = dx * s - dz * c,
    side = dx * c + dz * s;
  if (Math.abs(along) >= 4.25 || Math.abs(side) >= 1.94) return;
  const sign = side < 0 ? -1 : 1;
  const push = sign * (1.95 - Math.abs(side)) * 0.5;
  const rear = along > 0 ? a : b,
    front = rear === a ? b : a;
  if (Math.abs(along) > 3.25) {
    rear.speed = Math.min(rear.speed, front.speed * 0.93);
    const back = 4.26 - Math.abs(along);
    rear.x -= s * back;
    rear.z += c * back;
  } else {
    a.x -= push * c;
    a.z -= push * s;
    b.x += push * c;
    b.z += push * s;
  }
  if (a.hit > 0 || b.hit > 0) return;
  b.ai.contacts++;
  for (const car of [a, b]) {
    car.hit = 0.28;
    car.speed *= 0.91;
    car.crashes++;
    car.chain = car.points = 0;
    car.multi = 1;
    car.lock = 0.4;
  }
}
function thinkGrid(human, field, others, objects, weather) {
  for (const car of field)
    if (!car.finished) steerRival(car, human, others, objects, weather);
}
function stepGrid(human, field, ticks, resolve, finishAt = 640) {
  for (const car of field) {
    if (car.finished) continue;
    stepPhysics(
      car,
      solo,
      assistedInput(car, car.ai.command),
      1 / 120,
      0,
      ticks,
    );
    if (car.progress >= finishAt) car.finished = 1;
  }
  if (!resolve) return;
  for (let i = 0; i < field.length; i++) {
    if (field[i].finished) continue;
    if (!human.finished) carContact(human, field[i]);
    for (let j = 0; j < i; j++)
      if (!field[j].finished) carContact(field[j], field[i]);
  }
}

// Shuffle positions independently of network identity, model and replay order.
function startingSlots(count) {
  const slots = Array.from({length:count}, (_,i)=>i);
  for(let i=count-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [slots[i],slots[j]]=[slots[j],slots[i]];
  }
  return slots;
}
function shuffleRace(human, rivals) {
  const slots=startingSlots(rivals.length+1);
  startingPose(human,slots[0]);
  rivals.forEach((car,i)=>startingPose(car,slots[i+1]));
}
function startingPose(car,slot,city=false){
  const lane=slot%2?3:-3, row=slot;
  const progress=city||!row?0:-Math.round(row*3.6/routeSpacing);
  const p=city?{x:lane,z:row*3.6}:offsetPoint(progress,lane);
  const h=city?0:headingAt(progress);
  Object.assign(car,{x:p.x,z:p.z,side:lane,lane,h,dir:h,index:(progress+640)%640,progress});
  if(car.ai) Object.assign(car.ai,{goal:lane,lastProgress:progress});
}
