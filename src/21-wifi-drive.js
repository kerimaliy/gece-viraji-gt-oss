const driverTint = [
  "#62f8f2",
  "#ffb361",
  "#ed91fe",
  "#a1f189",
  "#a7bbff",
  "#ff969b",
  "#ffe09e",
  "#62dcad",
  "#edb7ca",
  "#b3e1ff",
  "#cdccfc",
  "#ffcaac",
  "#e3ffa7",
  "#8ae1d5",
  "#e4ccff",
];
function kickButton(index, round, send) {
  const button = document.createElement("button");
  button.className = "kick";
  button.textContent = "Çıkar";
  button.onclick = () => {
    if (button.textContent === "Onayla") send(["kick", index, round]);
    else {
      button.textContent = "Onayla";
      setTimeout(() => (button.textContent = "Çıkar"), 3000);
    }
  };
  return button;
}
function onlineDrive(drivers, seat, config, round, transmit) {
  const limit = roomTicks(config);
  Lo(config.club ? cityId : config.route);
  if (config.club) screenState.city = "1";
  const stage = drivers.map((d, i) => wifiCar(d, i, drivers.length, config.weather, config));
  const history = Array.from({ length: 32 }, () => ({ tick: -1 })),
    samples = [];
  let step = 0,
    lastSent = -10,
    key = -1,
    latest = 0,
    start = Infinity,
    nextHud = 0;
  const tags = byId("lanTags"),
    projected = new W();
  const nodes = drivers.map((d, i) => {
    const el = document.createElement("b");
    el.style.setProperty("--driver", driverTint[i]);
    el.dataset.seat = String(i + 1).padStart(2, "0");
    el.textContent = d.name + (i === seat ? " · SEN" : "");
    tags.append(el);
    return el;
  });
  const others = drivers.filter((_, i) => i !== seat);
  renderer.course(0);
  renderer.select(config.view, config.weather, { hour: config.hour, exposure: skySetup().exposure });
  renderer.racers(career.active, others.length, others);
  player = stage[seat];
  input.nitro=0;
  if(We) $n.cue(We,Nf(),qn);
  const display = newDriver(player.profile);
  display.dynamics = player.dynamics;
  display.values.set(player.values);
  roadUsers = rivals = stage.filter((c) => c !== player);
  renderer.reset();
  if (config.club) renderer.seek(player);
  renderer.camera((On = 0));
  screenState.online = "1";
  screenState.mode = "play";
  byId("scoreTitle").textContent = "SIRA";
  byId("clockTitle").textContent = "SÜRE";
  byId("mission").textContent = config.club
    ? "9 KAPI · " + cityClubs[drivers[seat].club ?? 0]
    : formatLabel(config) + " · Wi-Fi";
  if (config.club) world.hud();
  byId("gearInfo").hidden = false;
  byId("transmission").hidden = false;
  byId("transmission").classList.add("auto");
  byId("pads").classList.remove("manual");
  byId("viewTitle").textContent = "";
  byId("speed").hidden = false;
  byId("lanMeter").hidden = false;
  Zt.hidden = !byId("meter").checked;
  Zt.textContent = "FPS …";
  ln = zs = bs = 0;
  Xf.reset();
  clearInput();
  Au();
  _p();
  launchRemaining = 0;
  lastFrameTime = performance.now();
  countdown("…", "start");
  renderer.draw(player, "play", 0.01, roadUsers);
  function restore(c, a, j, tick) {
    const i = j * 10;
    c.x = a[i] / 32;
    c.z = a[i + 1] / 32;
    c.h = a[i + 2] / 8000;
    c.dir = a[i + 3] / 8000;
    const velocity = a[i + 4] & 16383;
    c.reverseSpeed = Math.max(0, velocity - 9000) / 100;
    if (c.reverseSpeed) c.reverseTicks = 36;
    c.speed = c.reverseSpeed ? 0 : velocity / 100;
    c.index = a[i + 5];
    c.progress = a[i + 6];
    if (c.gates) c.gate = c.progress >= c.finishAt ? 9 : Math.floor((c.progress % 640) / legCodes);
    c.slip = a[i + 7] / 4000;
    c.yaw = a[i + 8] / 3000;
    c.finished = a[i + 9] & 1;
    c.braking = Number(!!(a[i + 9] & 2));
    c.hit = a[i + 9] & 4 ? 0.1 : 0;
    const n=c.dynamics.nitro;
    n.fuel=Math.min(100,(a[i+9]>>>3)&127);
    n.phase=Math.min(4,(a[i+9]>>>10)&7);
    c.dynamics.lift=(((a[i+9]>>>13)&7)|(((a[i+4]>>>14)&3)<<3))/2;
    c.dynamics.roof=c.dynamics.lift>5 && aboveTunnel(c.index,c.z);
    c.elapsed = tick / 30;
    const h = headingAt(c.index),
      p = routePoint(c.index);
    c.side = (c.x - p.x) * Math.cos(h) + (c.z - p.z) * Math.sin(h);
  }
  function snapshot(tick, encoded) {
    if (
      !wifiInt(tick, limit) ||
      tick <= latest ||
      typeof encoded !== "string" ||
      encoded.length > 400 ||
      !/^([a-zA-Z0-9+/]{4})*([a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(encoded)
    )
      return;
    const bytes = unpack(encoded);
    if (bytes.length !== stage.length * 20) return;
    acceptState(tick, new Int16Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 2));
  }
  // The local authority already holds the same quantised rows in memory.
  function acceptState(tick, a) {
    for (let i = 0; i < a.length; i += 10)
      if (
        (config.club && !wifiInt(a[i + 6], 32767)) ||
        !wifiInt(a[i + 5], 639) ||
        (a[i + 4]&16383) > 9700 ||
        (!config.seconds && a[i + 6] > config.laps * 640 + 10)
      )
        return;
    latest = tick;
    samples.push({ tick, a });
    if (samples.length > 7) samples.shift();
    // Compare the official state to prediction at the same tick, not to today's pose.
    const past = history[tick % 32],
      i = seat * 10;
    if (
      past.tick !== tick ||
      Math.abs(past.fuel-((a[i+9]>>>3)&127))>1.5 || past.phase!==((a[i+9]>>>10)&7) ||
      (player.gates && past.progress !== a[i + 6]) ||
      a[i + 9] & 1 ||
      Math.hypot(past.x - a[i] / 32, past.z - a[i + 1] / 32) > 0.55 ||
      Math.abs(past.v - (a[i + 4]&16383) / 100) > 1.2 ||
      Math.abs(ka(past.h - a[i + 2] / 8000)) > 0.08
    ) {
      const to = step;
      restore(player, a, seat, tick);
      player.dynamics.speed = player.speed;
      const nitro=player.dynamics.nitro;
      nitro.press=past.nitro||0;
      nitro.age=past.phase===nitro.phase ? past.age : 0;
      step = tick;
      if (to - tick < 32) while (step < to && !player.finished) predict(history[(step + 1) % 32]);
    }
  }
  function predict(h) {
    wifiDrive(player, h, sampleWeather(config.weather, step / 30), roadUsers);
    h.fuel=player.dynamics.nitro.fuel;
    h.phase=player.dynamics.nitro.phase;
    h.age=player.dynamics.nitro.age;
    h.tick = ++step;
    h.x = player.x;
    h.z = player.z;
    h.h = player.h;
    h.v = player.reverseSpeed ? 90 + player.reverseSpeed : player.speed;
    h.progress = player.progress;
  }
  // At 120 Hz several frames use the same pair of 15 Hz snapshots.
  // Only interpolation and extrapolation depend on the render timestamp.
  let lastLow, lastHigh;
  const headingDelta = new Float64Array(stage.length);
  const forwardX = new Float64Array(stage.length), forwardZ = new Float64Array(stage.length);
  function remote(time) {
    if (!samples.length) return;
    while (samples.length > 2 && samples[1].tick <= time) samples.shift();
    const lo = samples[0],
      hi = samples[1] || lo;
    const changed = lo !== lastLow || hi !== lastHigh;
    lastLow = lo;
    lastHigh = hi;
    const alpha = xe((time - lo.tick) / Math.max(1, hi.tick - lo.tick), 0, 1);
    const ahead = xe(time - hi.tick, 0, 3) / 30;
    for (let j = 0; j < stage.length; j++) {
      if (j === seat) continue;
      const c = stage[j],
        i = j * 10;
      if (changed) {
        restore(c, hi.a, j, hi.tick);
        headingDelta[j] = ka(lo.a[i + 2] / 8000 - c.h);
        forwardX[j] = Math.sin(c.dir);
        forwardZ[j] = Math.cos(c.dir);
      }
      const extra = c.finished ? 0 : ahead * (c.speed - (c.reverseSpeed || 0));
      c.x = (lo.a[i] * (1 - alpha) + hi.a[i] * alpha) / 32 + forwardX[j] * extra;
      c.z = (lo.a[i + 1] * (1 - alpha) + hi.a[i + 1] * alpha) / 32 - forwardZ[j] * extra;
      c.h = hi.a[i + 2] / 8000 + headingDelta[j] * (1 - alpha);
    }
  }
  let interpolationTicks = 6,
    finishDeadline = 0;
  // Only the host can flag a finish. No additional position stream is needed.
  function flag(tick, rank, deadline) {
    if (
      finishDeadline ||
      config.seconds ||
      !wifiInt(tick, limit) ||
      !tick ||
      !wifiInt(rank, drivers.length) ||
      rank < 1 ||
      !Number.isFinite(deadline)
    )
      return;
    finishDeadline = deadline;
    byId("finishBoard").replaceChildren();
    player.finished = 1;
    clearInput();
    screenState.flag = "1";
    $n.pause();
    Lf?.(player, career.active, false);
    Xo();
    countdown(null, "");
    byId("finishTitle").textContent = rank + ". sıra  /  " + (tick / 30).toFixed(2) + " sn";
    byId("lanFinish").hidden = false;
    nextHud = 0;
    standings(start + tick * wifiStep);
  }
  let presence = [];
  function standings(now) {
    if (now < nextHud) return;
    nextHud = now + 200;
    const last = samples.at(-1)?.a;
    const rows = drivers.map((d, i) => ({
      i,
      done: i === seat || last?.[i * 10 + 9] & 1,
      distance: last?.[i * 10 + 6] || 0,
    }));
    rows.sort((a, b) => b.done - a.done || (a.done ? 0 : b.distance - a.distance));
    const board = byId("finishBoard");
    if (!board.children.length)
      drivers.forEach((d, i) => {
        const node = document.createElement("div"),
          name = document.createElement("b");
        node.style.setProperty("--driver", driverTint[i]);
        name.textContent = d.name + (i === seat ? " · SEN" : "");
        node.append(name, document.createElement("span"));
        if (!seat && i && i < drivers.length - config.bots) node.append(kickButton(i, round, transmit));
        board.append(node);
      });
    rows.forEach(({ i, done, distance }, order) => {
      const node = board.children[i],
        button = node.querySelector("button");
      node.style.order = order;
      if (button) button.hidden = !!done || presence[i] === 2;
      updateLabel(
        node.children[1],
        presence[i] === 2
          ? "Çıkarıldı"
          : done
            ? "Finiş ✓"
            : presence[i] === 1
              ? "Bağlantı koptu"
              : courseDistance(distance),
      );
    });
    updateLabel(
      byId("finishWait"),
      "Diğer sürücüler bekleniyor  ·  " + Math.max(0, Math.ceil((finishDeadline - now) / 1000)) + " sn",
    );
  }
  function frame(now, rtt, jitter) {
    if (!Number.isFinite(start)) return;
    if (finishDeadline) return standings(now);
    const seconds = (now - start) / 1000;
    launchRemaining = Math.max(0, -seconds);
    if (seconds < 0) {
      countdown(xe(4 - Math.ceil(-seconds), 1, 3), "start");
      return;
    }
    const until = Math.min(limit, Math.floor(seconds * 30));
    if (!player.finished && until - step < 32) {
      for (let count = 0; step < until && count < 12; count++) {
        const turn = Math.round(input.turn * 100);
        const pedal = Math.round((input.brake ? -1 : input.gas ? 1 : input.pedal || 0) * 100);
        const hand = Number(!!input.hand) | (input.nitro<<1);
        const bits = (turn + 100) * 1608 + (pedal + 100) * 8 + hand;
        if ((key !== bits || step - lastSent >= 6) && step >= until - 3) {
          transmit(["i", round.slice(0, 8), step + 1, turn, pedal, hand]);
          key = bits;
          lastSent = step;
        }
        const h = history[(step + 1) % 32];
        h.turn = turn / 100;
        h.pedal = pedal / 100;
        h.hand = !!(hand&1);
        h.nitro = input.nitro;
        predict(h);
      }
    }
    // Fill sub-tick frames on high refresh screens without advancing physics.
    display.values.set(player.values);
    const dt = player.finished ? 0 : xe(seconds * 30 - step, 0, 1) / 30;
    const travel = (player.speed - (player.reverseSpeed || 0)) * dt;
    display.x += Math.sin(player.dir) * travel;
    display.z -= Math.cos(player.dir) * travel;
    display.h += player.yaw * dt;
    // Buffer slightly more state on jittery links without delaying local input.
    const target = xe(5.5 + (rtt * 0.5 + 2 * jitter) / wifiStep, 5.5, 10);
    interpolationTicks += xe(target - interpolationTicks, -0.045, 0.045);
    remote(seconds * 30 - interpolationTicks);
    if (now >= nextHud) {
      if (config.seconds) player.time = Math.max(0, config.seconds - seconds);
      updateHUD();
      updateSound();
      nextHud = now + 1000 / 30;
      if (player.finished) byId("mission").textContent = "FİNİŞ · Sonuç bekleniyor";
    }
  }
  const order = stage.map((_, i) => i);
  const distance = new Float32Array(stage.length);
  const nearer = (a, b) => distance[a] - distance[b];
  function position(camera, visible) {
    const width = innerWidth, height = innerHeight;
    const gap = Math.max(24, height * 0.045);
    const overlap = Math.max(112, height * 0.23);
    for (let i = 0; i < stage.length; i++)
      distance[i] = i === seat ? -1 : (stage[i].x - display.x) ** 2 + (stage[i].z - display.z) ** 2;
    order.sort(nearer);
    for (let rank = 0; rank < order.length; rank++) {
      const j = order[rank];
      const c = j === seat ? display : stage[j],
        el = nodes[j];
      const self = j === seat;
      if (self ? On === 1 : !visible[j - (j > seat ? 1 : 0)]?.visible) {
        setHidden(el, true);
        continue;
      }
      projected.set(c.x, heightAt(c.z) + 1.95, c.z).project(camera);
      if (projected.z > 1 || projected.z < 0 || Math.abs(projected.x) > 1 || Math.abs(projected.y) > 1) {
        setHidden(el, true);
        continue;
      }
      const x = xe((1 + projected.x) * width * 0.5, 62, width - 62);
      let y = Math.max(56, (1 - projected.y) * height * 0.5);
      // Stack upward, preserving the player's sightline when the field is dense.
      for (let k = 0; k < rank; k++) {
        const prior = nodes[order[k]];
        if (
          !prior.hidden &&
          Math.abs(prior.px - x) < overlap &&
          Math.abs(prior.py - y) < gap
        ) {
          y = prior.py - gap - 1;
          k = -1;
        }
      }
      if (y < 54) {
        setHidden(el, true);
        continue;
      }
      setHidden(el, false);
      const left = Math.round(x), top = Math.round(y);
      if (left !== Math.round(el.px) || top !== Math.round(el.py))
        el.style.transform = "translate3d(" + left + "px," + top + "px,0) translate(-50%,-100%)";
      el.px = x;
      el.py = y;
    }
  }
  return {
    frame,
    flag,
    presence: (state) => {
      presence = state;
      nextHud = 0;
    },
    config,
    display,
    snapshot,
    acceptState,
    position,
    go: (s) => {
      start = s;
    },
    round,
    drivers,
  };
}
