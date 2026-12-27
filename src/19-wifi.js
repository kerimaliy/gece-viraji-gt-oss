// Authoritative lap or timed race. Only the host advances official cars.
// Network commands never contain positions, lap times or rewards.
const wifiStep = 1000 / 30,
  wifiLimit = 54000;
const roomTicks = (config) => (config.seconds ? config.seconds * 30 : 5400 * (config.laps || 1));
const wifiInt = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
function wifiToken() {
  return Array.from(crypto.getRandomValues(new Uint32Array(4)), (n) => n.toString(16).padStart(8, "0")).join(
    "",
  );
}
function wifiDriver(data) {
  if (
    !data ||
    typeof data.name !== "string" ||
    !/^[\p{L}\p{N}_ -]{1,14}$/u.test(data.name) ||
    !data.name.trim() ||
    !wifiInt(data.car, cars.length - 1) ||
    !wifiInt(data.mode, 2) ||
    !Array.isArray(data.levels) ||
    data.levels.length !== 4 ||
    !data.levels.every((n) => wifiInt(n, 3)) ||
    !wifiInt(data.drive, 3) ||
    !wifiInt(data.wing, 2) ||
    !wifiInt(data.rims, 2) ||
    typeof data.color !== "string" ||
    !/^#[0-9a-f]{6}$/i.test(data.color)
  )
    return null;
  const { name, car, mode, levels, drive, color, wing, rims } = data;
  return {
    ...(wifiInt(data.club, 1) ? { club: data.club } : {}),
    name: name.trim(),
    car,
    mode,
    levels,
    drive,
    color,
    wing,
    rims,
  };
}
function wifiSpec(d) {
  return {
    ...stockSpec(d.car),
    levels: d.levels,
    drive: d.drive,
    color: d.color,
    wing: d.wing,
    rims: d.rims,
  };
}
function wifiCar(d, i, count, weather, config) {
  const c = newDriver(tunedProfile(handlingProfiles[d.mode], d.car, wifiSpec(d)));
  startingPose(c, config?.slots?.[i] ?? i, config?.club);
  c.time = 1e6;
  c.dynamics = axleModel(d.car, weather, { abs: true, esp: true, tcs: true, drive: d.drive });
  if (config?.club)
    Object.assign(c, {
      gates: cityGates(config.day),
      gate: 0,
      finishAt: config.seconds ? Infinity : (config.laps || 1) * 640,
    });
  return c;
}
function wifiDrive(c, cmd, w, nearby = solo) {
  c.canReverse = !c.clubBot && !c.ai && !cmd.stale;
  if (!c.canReverse) c.reverseSpeed = c.reverseTicks = 0;
  c.dynamics.road = w.grip;
  c.dynamics.ambient = w.temp;
  c.throttle = Math.max(0, cmd.pedal);
  c.braking = cmd.hand ? 1 : Math.max(0, -cmd.pedal);
  nitroStep(c,cmd,nearby);
  applyTraction(c, cmd);
  if (c.gates) {
    const base = Math.floor(c.progress / 640) * 640;
    cityDrive(c, assistedInput(c, cmd), 4);
    if (c.progress === 640 && base + 640 < c.finishAt) c.gate = 0;
    c.progress += base;
    return;
  }
  stepPhysics(c, solo, assistedInput(c, cmd), 1 / 120, 0, 4);
}
// 20 bytes per car. Fixed-size samples use centimetre-scale positions, no assets.
function wifiSample(c, a, i) {
  a[i] = Math.round(c.x * 32);
  a[i + 1] = Math.round(c.z * 32);
  a[i + 2] = Math.round(ka(c.h) * 8000);
  a[i + 3] = Math.round(ka(c.dir) * 8000);
  const height=Math.min(31,Math.round(c.dynamics.lift*2));
  // Codes above the forward limit carry reverse speed without growing the packet.
  const velocity = c.reverseSpeed ? 9000 + Math.round(c.reverseSpeed * 100) : Math.round(c.speed * 100);
  a[i + 4] = velocity | ((height>>3)<<14);
  a[i + 5] = c.index;
  a[i + 6] = c.progress;
  a[i + 7] = Math.round(c.slip * 4000);
  a[i + 8] = Math.round(c.yaw * 3000);
  a[i + 9] = (c.finished ? 1 : 0) | (c.braking > 0.15 ? 2 : 0) | (c.hit > 0 ? 4 : 0) |
    (Math.round(c.dynamics.nitro.fuel) << 3) | (c.dynamics.nitro.phase << 10) |
    ((height&7) << 13);
}
// A club driver aims for the next intersection, braking before the turn.
function cityRival(c, w, style, i) {
  const [x, z] = c.gates[c.gate],
    angle = ka(Math.atan2(x - c.x, c.z - z) - c.dir);
  const distance = Math.hypot(x - c.x, z - c.z);
  c.clubBot=true;
  const target = Math.abs(angle) > 0.36 ? (style.ultra?12:10) :
    Math.min((22 + (i % 4)) * style.pace * rivalStrength, 6 + distance * (style.ultra?.54:.46));
  const braking = (c.speed > 10 && Math.abs(angle) > 0.55) || (distance < 33 && c.speed > 11);
  const tank=c.dynamics.nitro;
  if(!tank.phase && tank.fuel>=22 && distance>54 && Math.abs(angle)<.1 && c.speed>10 && c.speed<target)
    c.boostPress=((c.boostPress||0)+1)&3;
  wifiDrive(
    c,
    { turn: xe(angle * 2.4, -1, 1), pedal: braking ? -1 : Number(c.speed < target), hand: false, nitro:c.boostPress },
    w,
  );
}
function wifiRoom(owner, config, pin, send, now, sendState) {
  const limit = roomTicks(config);
  let requested = xe(config.bots | 0, 0, 14);
  config.style = wifiInt(config.style, driverStyles.length - 1) ? config.style : -1;
  let competitors=[], field = [],
    traffic = [],
    humans = 1;
  const empty = [];
  function presence() {
    send("0", ["presence", round, members.map((m) => (m.removed ? 2 : m.id || m.bot ? 0 : 1))]);
  }
  const members = [{ id: "0", driver: owner, ready: true }],
    attempts = [];
  let phase = "lobby",
    round = "",
    start = 0,
    tick = 0,
    deadline = 0,
    rows,
    bytes,
    lastSent = 0,
    result;
  function broadcast(msg) {
    for (const m of members) if (m.id) send(m.id, msg);
  }
  function roster() {
    config.bots = Math.min(requested, 15 - members.length);
    broadcast(["lobby", config, members.map((m) => [m.driver, m.ready, !!m.id])]);
  }
  // Host-local API only. No settings command is accepted from the wire.
  function configure(track, weather, hour, bots) {
    if (phase !== "lobby" || !wifiInt(track, 9) || !wifiInt(weather, 8) ||
        !wifiInt(hour, 3) || !wifiInt(bots, 15 - members.length)) return;
    const club = track === 9;
    if (club === config.club && (club || config.route === track) &&
        config.weather === weather && config.hour === hour && config.bots === bots) return;
    if (config.bots !== bots) requested = bots;
    if (!club) config.route = track;
    Object.assign(config, { club, weather, hour, revision: (config.revision || 0) + 1 });
    for (const m of members) m.ready = m.id === "0";
    roster();
  }
  function reseat() {
    delete config.slots;
    for (let j = members.length - 1; j > 0; j--) if (!members[j].id) members.splice(j, 1);
    for (const [i, m] of members.entries()) send(m.id, ["seat", i, m.token || "", now()]);
    roster();
  }
  function brief(m) {
    send(m.id, ["seat", members.indexOf(m), m.token || "", now()]);
    if (phase === "lobby") roster();
    else {
      send(m.id, ["grid", round, config, members.map((b) => b.driver)]);
      if (phase === "race") {
        send(m.id, ["go", round, start]);
        if (m.finish) flag(m);
      }
      if (phase === "result") send(m.id, result);
    }
  }
  function disconnect(m) {
    if (phase === "lobby") {
      members.splice(members.indexOf(m), 1);
      reseat();
    } else {
      m.id = null;
      m.ready = false;
      presence();
    }
  }
  function begin() {
    if (phase !== "lobby" || members.length + config.bots < 2 || members.some((m) => !m.ready || !m.id))
      return;
    phase = "load";
    round = wifiToken();
    tick = lastSent = 0;
    deadline = now() + 30000;
    humans = members.length;
    config.slots = startingSlots(humans + config.bots);
    const model = members.reduce(
      (best, m) => (cars[m.driver.car].power > cars[best].power ? m.driver.car : best),
      owner.car,
    );
    field =
      config.bots && !config.club
        ? makeGrid(model, config.weather, config.style, true, 1, parseInt(round.slice(0, 8), 16), config.bots)
        : [];
    for (let i = 0; i < config.bots; i++) {
      const car = gridModel(model, i),
        spec = stockSpec(car);
      const ultra = driverStyles[config.style]?.ultra;
      const driver = wifiDriver({
        ...spec,
        car,
        name: "CPU " + (i + 1),
        mode: ultra ? 2 : 0,
        club: i % 2,
        levels: ultra ? (cars[model].power >= 1.3 ? [3, 3, 3, 3] : [3, 2, 3, 2]) : spec.levels,
      });
      members.push({ bot: true, driver });
    }
    rows = new Int16Array(members.length * 10);
    bytes = new Uint8Array(rows.buffer);
    for (const [i, m] of members.entries()) {
      Object.assign(m, {
        car: field[i - humans] ?? wifiCar(m.driver, i, members.length, config.weather, config),
        queue: [],
        seq: 0,
        loaded: !!m.bot,
        cmd: { turn: 0, pedal: 0, hand: false },
        last: 0,
        finish: 0,
      });
    }
    for (let i = 0; i < field.length; i++) startingPose(field[i], config.slots[humans + i]);
    competitors=members.map(m=>m.car);
    traffic = competitors.slice(1);
    broadcast(["grid", round, config, members.map((b) => b.driver)]);
  }
  function receive(id, msg) {
    const m = members.find((m) => m.id === id);
    if (!msg) {
      if (m && id !== "0") disconnect(m);
      return;
    }
    if (!Array.isArray(msg) || !id) return;
    const [op, a, b, c, d, e] = msg;
    if (!m) {
      if (op !== "join" || id === "0") return;
      const reject = (reason) => send(id, ["reject", reason]);
      if (config.version && d !== config.version) return reject("Aynı oyun sürümü gerekli · GT 6.2.0.5");
      if (typeof c === "string" && c) {
        const old = members.find((x) => x.token === c);
        if (old) {
          old.id = id;
          brief(old);
          presence();
          return;
        }
      }
      if (phase !== "lobby") return reject("Yarış devam ediyor.");
      if (members.length >= 10) return reject("Oda dolu.");
      while (attempts.length && now() - attempts[0] > 30000) attempts.shift();
      if (attempts.length >= 10) return reject("Çok fazla deneme. 30 sn bekle.");
      if (a !== pin) {
        attempts.push(now());
        return reject("Oda kodunu kontrol et.");
      }
      const driver = wifiDriver(b);
      if (!driver) return reject("Oyuncu bilgisi geçersiz.");
      if (members.some((x) => x.driver.name.toLocaleLowerCase("tr") === driver.name.toLocaleLowerCase("tr")))
        return reject("Bu isim kullanımda.");
      const member = { id, driver, token: wifiToken(), ready: false };
      members.push(member);
      brief(member);
      return;
    }
    if (op === "ping" && Number.isFinite(a)) {
      if (wifiInt(b, 5000)) m.ping = b;
      return send(id, ["pong", a, now()]);
    }
    // Readiness is bound to the setup revision.
    if (op === "ready" && phase === "lobby" && id !== "0" && m.ready !== !!a &&
        (b === undefined || b === (config.revision || 0))) {
      m.ready = !!a;
      roster();
    }
    if (
      op === "kick" &&
      id === "0" &&
      (phase === "lobby" || b === round) &&
      wifiInt(a, members.length - 1) &&
      a > 0
    ) {
      const target = members[a];
      if (target.bot || target.removed) return;
      if (phase === "lobby") {
        const peer = target.id;
        disconnect(target);
        send(peer, ["reject", "Oda sahibi seni çıkardı."]);
      } else if (phase === "result" || (phase === "race" && members[0].finish && !target.finish)) {
        const peer = target.id;
        target.token = target.id = null;
        target.removed = true;
        target.car.finished = 1;
        if (peer) send(peer, ["reject", "Oda sahibi seni çıkardı."]);
        presence();
        if (phase === "race" && members.every((x) => x.finish || x.removed)) finish();
      }
      return;
    }
    if (op === "start" && id === "0") begin();
    if (op === "loaded" && a === round && phase === "load") {
      m.loaded = true;
      if (members.every((x) => x.loaded)) {
        phase = "race";
        start = now() + 3200;
        deadline = start + wifiStep * limit + 1000;
        broadcast(["go", round, start]);
      }
    }
    if (op === "rematch" && phase === "result" && id === "0") {
      phase = "lobby";
      for (const m of members) m.ready = m.id === "0";
      reseat();
    }
    if (
      op !== "i" ||
      phase !== "race" ||
      a !== round.slice(0, 8) ||
      m.finish ||
      !wifiInt(b, limit) ||
      b <= m.seq ||
      b < tick - 6 ||
      b > Math.max(0, Math.ceil((now() - start) / wifiStep)) + 5 ||
      !Number.isInteger(c) ||
      Math.abs(c) > 100 ||
      !Number.isInteger(d) ||
      Math.abs(d) > 100 ||
      !wifiInt(e, 7) ||
      m.queue.length >= 14
    )
      return;
    m.seq = b;
    m.queue.push({ at: b, turn: c / 100, pedal: d / 100, hand: !!(e&1), nitro: e>>1 });
  }
  function flag(m) {
    const rank = 1 + members.filter((x) => x.finish && x.finish < m.finish).length;
    if (m.id === "0") presence();
    if (m.id) send(m.id, ["flag", round, m.finish, rank, deadline]);
  }
  function finish() {
    phase = "result";
    result = [
      "result",
      round,
      members.map((m) => (config.seconds ? Math.max(0, Math.floor(m.car.progress)) : m.finish || 0)),
    ];
    broadcast(result);
    presence();
  }
  function pump() {
    const time = now();
    if (phase === "load" && time > deadline) {
      phase = "lobby";
      for (const m of members) m.ready = m.id === "0";
      reseat();
      return;
    }
    if (phase !== "race" || time < start) return;
    // Three ticks of jitter buffer. A stale throttle automatically decays on loss.
    const target = Math.min(limit, Math.floor((time - start) / wifiStep) - 3, tick + 12);
    while (tick < target) {
      const w = sampleWeather(config.weather, tick / 30);
      tick++;
      if (field.length) {
        thinkGrid(members[0].car, field, traffic, empty, w);
        // All LAN cars are ghosts. Keep track walls, skip all vehicle impulses.
        stepGrid(members[0].car, field, 4, false, config.seconds ? Infinity : 640 * config.laps);
      }
      for (const [i, m] of members.entries()) {
        if (m.finish || m.removed) continue;
        if (m.bot) {
          if (config.club)
            cityRival(
              m.car,
              w,
              driverStyles[config.style] ?? mixedStyles[(i - humans) % mixedStyles.length],
              i - humans,
            );
        } else {
          while (m.queue.length && m.queue[0].at <= tick) {
            m.cmd = m.queue.shift();
            m.last = tick;
          }
          if (tick - m.last > 10) {
            m.cmd.stale = true;
            m.cmd.pedal = -0.5;
            m.cmd.turn = 0;
            m.cmd.hand = false;
          }
          wifiDrive(m.car, m.cmd, w,competitors);
        }
        if (!config.seconds && m.car.progress >= 640 * (config.laps || 1)) {
          m.finish = tick;
          m.car.finished = 1;
          deadline = Math.min(deadline, time + Math.min(60000, 25000 * (config.laps || 1)));
          flag(m);
        }
      }
    }
    const idle = members.every((m) => m.finish || m.car.speed < 0.1);
    if (tick - lastSent >= (idle ? 10 : 2)) {
      lastSent = tick;
      for (let j = 0; j < members.length; j++) wifiSample(members[j].car, rows, j * 10);
      if (sendState) sendState(members, tick, rows, bytes);
      else broadcast(["s", tick, btoa(String.fromCharCode(...bytes))]);
    }
    if (members.every((m) => m.finish || m.removed) || tick >= limit || (!config.seconds && time > deadline))
      finish();
  }
  return {
    receive,
    configure,
    pump,
    maxPing: () => Math.max(...members.map((m) => (m.id && m.ping) || 0)),
    open: () => brief(members[0]),
  };
}
