// World coordinates in metres. The port circuit remains the reference lane
// for the existing Rust tyre/drift solver, never the city's collision map.
const cityId = 9,
  streetStep = 100,
  curb = 12,
  cityEdge = 200,
  legCodes = 71;
const cityPlaces = [
  ["Karaköy", "Günlük ralli", 0, 0, "#61fff1"],
  ["Galata", "Garaj", 0, 100, "#ffab60"],
  ["Ortaköy", "Kulüp yarışı", -200, 0, "#ffa9dc"],
  ["Haliç", "Rakiplere karşı", -100, -100, "#fac66b"],
  ["Yeşilköy", "Havalimanı", 0, -200, "#a8e989"],
  ["Maslak", "Kariyer", 200, 100, "#c5a0ff"],
];
function cityGates(day) {
  const sign = day % 2 ? 1 : -1;
  const near = day % 3 === 0 ? 1 : 2;
  return [
    [0, -1],
    [sign, -1],
    [sign, -2],
    [2 * sign, -2],
    [2 * sign, 0],
    [sign, 0],
    [sign, near],
    [0, near],
    [0, 0],
  ].map(([x, z]) => [100 * x, 100 * z]);
}
const streetCenter = (x) => xe(Math.round(x / streetStep) * streetStep, -cityEdge, cityEdge);
function inStreet(x, z, width = curb - 1.6) {
  return (
    Math.abs(x) <= cityEdge + width &&
    Math.abs(z) <= cityEdge + width &&
    (Math.abs(x - streetCenter(x)) <= width || Math.abs(z - streetCenter(z)) <= width)
  );
}
function cityHit(car, axis, normal) {
  if (car.hit > 0) return;
  car.hit = 0.36;
  car.crashes++;
  if (car.dynamics) resolveRail(car,axis==="x"?0:Math.PI/2,-normal);
  else car.speed *= 0.56;
  const angle = car.dir;
  const dx = Math.sin(angle),
    dz = -Math.cos(angle);
  if (!car.dynamics) car.h = car.dir = axis === "x" ? Math.atan2(normal * 0.42, -dz) : Math.atan2(dx, -normal * 0.42);
  if (!car.dynamics) car.slip = car.yaw = 0;
  car.chain = car.points = 0;
  car.multi = 1;
  car.flash = 0.6;
  car.lock = 0.5;
  car.message = -1;
  car.notice = "BARİYER";
}
function cityDrive(car, controls, ticks) {
  const x = car.x,
    z = car.z,
    progress = car.progress;
  car.x = 0;
  car.z = -22;
  car.side = 0;
  car.index = 14;
  car.progress = 0;
  const used = stepPhysics(car, solo, controls, 1 / 120, 0, ticks);
  car.x += x;
  car.z += z + 22;
  car.progress = progress;
  // Resolve a corner by sliding along the free axis. Substeps move at most
  // a small fraction of a street width, so walls cannot be tunnelled through.
  if (!inStreet(car.x, car.z)) {
    if (inStreet(x, car.z)) {
      cityHit(car, "x", Math.sign(x - car.x));
      car.x = x;
    } else if (inStreet(car.x, z)) {
      cityHit(car, "z", Math.sign(z - car.z));
      car.z = z;
    } else {
      cityHit(car, "x", Math.sign(x - car.x) || 1);
      car.x = x;
      car.z = z;
    }
  }
  if (car.gates) {
    const next = car.gates[car.gate];
    if (next && (car.x - next[0]) ** 2 + (car.z - next[1]) ** 2 <= 15 ** 2) car.gate++;
    // Reserve 71 integer progress codes per leg. The final code (640)
    // requires a real crossing. This also fits the original 20-byte snapshot.
    const goal = car.gates[car.gate];
    if (!goal) car.progress = 640;
    else {
      const previous = car.gates[car.gate - 1];
      const dx = goal[0] - (previous?.[0] || 0),
        dz = goal[1] - (previous?.[1] || 0);
      const fraction = 1 - Math.hypot(goal[0] - car.x, goal[1] - car.z) / Math.hypot(dx, dz);
      car.progress = legCodes * car.gate + Math.floor(xe(fraction, 0, 1) * (legCodes - 1));
    }
  }
  return used;
}
function cityTraffic(count=4) {
  // A bounded pool of lane-following cars. Sample the paths once and
  // yield to crossing traffic and the player instead of replaying transforms.
  return [
    [-200, -200, 0, 100],
    [0, -100, 200, 200],
    [-100, -100, 100, 200],
    [-200, 0, 200, 200],
    [-100,-200,200,100],
    [-200,-100,100,200],
    [0,-200,200,100],
    [-200,-200,100,0],
  ].slice(0,xe(count|0,0,8)).map(([l, t, r, b], i) => {
    const a = l + 4,
      d = r - 4,
      h = t + 4,
      j = b - 4;
    const path = new Aw(
      [
        [a, h + 23],
        [a, h + 10],
        [a + 3, h + 3],
        [a + 10, h],
        [a + 23, h],
        [d - 23, h],
        [d - 10, h],
        [d - 3, h + 3],
        [d, h + 10],
        [d, h + 23],
        [d, j - 23],
        [d, j - 10],
        [d - 3, j - 3],
        [d - 10, j],
        [d - 23, j],
        [a + 23, j],
        [a + 10, j],
        [a + 3, j - 3],
        [a, j - 10],
        [a, j - 23],
      ].map(([x, z]) => new W(x, 0, z)),
      true,
    );
    const length = path.getLength(),
      line = path.getSpacedPoints(Math.ceil(length));
    const car = newDriver();
    return Object.assign(car, {
      line,
      commuter: true,
      cursor: (i * 0.246 + 0.03) * length,
      cruise: 12 + i * 1.3,
    });
  });
}
function cityTrafficStep(cars, driver, dt) {
  for (const car of cars) {
    const { line, cursor } = car,
      n = line.length - 1,
      k = Math.floor(cursor);
    const a = line[k],
      b = line[k + 1],
      c = line[(k + 8) % n];
    car.x = a.x + (b.x - a.x) * (cursor - k);
    car.z = a.z + (b.z - a.z) * (cursor - k);
    const heading=Math.atan2(b.x-a.x,a.z-b.z);
    const next=line[(k+2)%n];
    const yaw=ka(Math.atan2(next.x-b.x,b.z-next.z)-heading);
    car.dir=car.h=heading+yaw*(cursor-k);
    car.yaw=yaw*car.speed;
    car.steer=xe(yaw*2.87/.34,-1,1);
    let goal = car.cruise / (1 + 2 * Math.abs(ka(Math.atan2(c.x - a.x, a.z - c.z) - car.h)));
    const sin = Math.sin(car.h),
      cos = Math.cos(car.h);
    for (let j = -1; j < cars.length; j++) {
      const other = j < 0 ? driver : cars[j];
      if (car === other) continue;
      const x = other.x - car.x,
        z = other.z - car.z,
        gap = x * sin - z * cos;
      if (gap > 0 && gap < 17 && Math.abs(x * cos + z * sin) < 3.7)
        goal = Math.min(goal, Math.max(0, (gap - 5) * 1.2));
    }
    car.braking = Number(goal < car.speed - 0.3);
    car.speed += xe(goal - car.speed, -8 * dt, 4 * dt);
    car.cursor = (cursor + car.speed * dt) % n;
    car.elapsed += dt;
    if (dt && driver.hit <= 0 && (driver.x - car.x) ** 2 + (driver.z - car.z) ** 2 < 8.4 && driver.speed > 3) {
      driver.speed *= 0.55;
      driver.hit = 0.35;
      driver.points = driver.chain = 0;
      driver.multi = 1;
      driver.lock = 0.5;
      driver.crashes++;
    }
  }
}

// Free roam has no 12-second finish reel. Keep the 30 Hz input cadence
// without a replay ring that would become invalid on a traffic toggle.
function cityClock() {
  let ticks = 0;
  return {
    untilSample: () => 4 - ticks,
    record: (_, n) => {
      ticks = (ticks + n) % 4;
    },
  };
}
