const visualPoses = new WeakMap();
function samplePose(car,dt) {
  if (!dt || car.hit || car.finished || car.speed < .1) return car;
  let pose=visualPoses.get(car);
  if (!pose) {
    pose=Object.create(car,{x:{writable:true},z:{writable:true},h:{writable:true}});
    visualPoses.set(car,pose);
  }
  pose.x=car.x+Math.sin(car.dir)*car.speed*dt;
  pose.z=car.z-Math.cos(car.dir)*car.speed*dt;
  pose.h=car.h+car.yaw*dt;
  return pose;
}
const visualCars=[];
function frameLoop(timestamp) {
  requestAnimationFrame(frameLoop);
  if (screenState.flag) {
    lan.frame();
    return;
  }
  pollPad(screenState.mode);
  const A = screenState.mode === "play" || screenState.mode === "film";
  ((bC = Up(timestamp, (A || screenState.mode === "menu") && !document.hidden)),
    A &&
      timestamp >= _r &&
      window.GV?.heat &&
      ((_r = timestamp + 3e3), (Kr = Kp(GV.heat(), GV.savingPower())), setFrameCap(Yg[Ur()])));
  const e = 1e3 / Hg;
  if (A && timestamp < bs - Math.min(.85, e*.1)) return;
  bs = A ? (timestamp - bs > e ? timestamp : bs) + e : 0;
  let t = Math.max(0, timestamp - lastFrameTime) / 1e3;
  if (((lastFrameTime = timestamp), screenState.mode === "film")) {
    advanceReplay(t);
    return;
  }
  const measuring = screenState.mode === "play" && !Zt.hidden;
  if (screenState.mode === "play") {
    // A cold GPU can finish linking on either of the first two swaps.
    // Don't charge that wait to a nearly stationary grid. Blur/visibility
    // still pause immediately and this exception never applies on resume.
    if (!lan?.race && openingFrames) {
      if ((openingFrames < 3 || routeIndex === cityId) && player.elapsed < 0.5 && player.speed < 3 && t > 0.75 && t < (routeIndex === cityId ? 5 : 3)) t = 0;
      openingFrames--;
    }
    if (!lan?.race && t + accumulator >= 1 - 1e-8) {
      pauseGame();
      byId("earnings").textContent = "Uzun kesinti algılandı. Devam edince geri sayım başlar.";
      return;
    }
    if (measuring) Xf.begin(t);
    if (lan?.race) lan.frame();
    else {
      if (launchRemaining > 0) {
        const n = Math.min(launchRemaining, t);
        if (((launchRemaining -= n), (t -= n), launchRemaining > 1e-7)) {
          (countdown(4 - Math.ceil(launchRemaining - 1e-8), "start"),
            renderer.draw(player, "play", 0, roadUsers));
          if (measuring) Xf.submitted();
          return;
        }
        ((launchRemaining = 0), countdown(null, ""), (kg = -100));
      }
      // Carry debt forward, with at most 32 fixed ticks in one browser frame.
      const finishAt = soloFinish();
      let budget = 32;
      for (
        accumulator += Math.min(t, player.time + 0.01),
          player.braking = input.brake || input.hand ? 1 : Math.max(0, -input.pedal),
          player.throttle = input.gas ? 1 : Math.max(0, input.pedal);
        budget > 0 && accumulator + 1e-10 >= 1 / 120 && player.time > 1e-8 && player.progress < finishAt;
      ) {
        const until = recording.untilSample();
        if (until === 4) {
          const weather = sampleWeather(mo(), player.elapsed);
          if (rivals.length) thinkGrid(player, rivals, roadUsers, fixtures, weather);
          if (player.dynamics) {
            player.dynamics.road = weather.grip;
            player.dynamics.ambient = weather.temp;
            nitroStep(player,input,roadUsers);
            applyTraction(player, input);
          }
        }
        const n = Math.min(budget, until, Math.floor(120 * accumulator + 1e-8)),
          a =
            routeIndex === cityId
              ? cityDrive(player, assistedInput(player, input), n)
              : driveCourse(player, solo, assistedInput(player, input), n);
        if (!a) {
          player.time = 0;
          break;
        }
        budget -= a;
        if (player.time < 1e-8) player.time = 0;
        if (rivals.length) {
          stepGrid(player, rivals, a, until === a, finishAt);
          if (eventType === 2) noteCrossing(player);
        }
        courseStep(player, a / 120);
        (recording.record(player, a), (accumulator -= a / 120));
      }
    }
    if (!Zt.hidden && (($i[ln++] = 1e3 * t), (zs += t), zs >= 0.65 || ln === $i.length)) {
      const n = byId("stage");
      if (
        ((Zt.textContent = Math.round(ln / zs) + " FPS  ·  " + ((1e3 * zs) / ln).toFixed(1) + " ms"),
        Zt.getAttribute("aria-expanded") === "true")
      ) {
        const a = $i.subarray(0, ln).sort()[Math.ceil(0.95 * ln) - 1];
        ((Zt.textContent +=
          `
P95  ` +
          a.toFixed(1) +
          ` ms
` +
          n.width +
          " × " +
          n.height +
          "  ·  " +
          Hg +
          " FPS sınırı" + (bC ? " · rAF " + bC + " Hz" : "")),
          (Zt.textContent +=
            `
` +
            renderer.stats() +
            (Kr < Yg[Ur()] ? " · Koruma" : "")));
      }
      ln = zs = 0;
    }
    if (!lan?.race)
      ((timestamp - kg >= 1e3 / 30 || player.time <= 0) && (updateHUD(), updateSound(), (kg = timestamp)),
        (player.time <= 0 || player.progress >= soloFinish()) && finishGame());
  }
  if (measuring) Xf.beforeDraw();
  const phase = A && !lan?.race && Hg>60 && accumulator>1e-6 && accumulator<1/120 ? accumulator : 0;
  if(phase){
    visualCars.length=roadUsers.length;
    for(let j=0;j<roadUsers.length;j++) visualCars[j]=samplePose(roadUsers[j],phase);
  }
  renderer.draw(lan?.race?.display ?? samplePose(player,phase), screenState.mode, A ? t : 0, phase ? visualCars : roadUsers, bC);
  if (measuring) Xf.submitted();
  if (lan?.race && A) renderer.tags(lan.race.position);
}
await renderer.ready;
byId("bootStep").textContent = "Işıklar hazırlanıyor";
renderer.draw(player, "menu", 0);
performance.mark("gv-menu-drawn");
byId("boot").remove();
document.body.classList.add("ignition");
requestAnimationFrame(frameLoop);
