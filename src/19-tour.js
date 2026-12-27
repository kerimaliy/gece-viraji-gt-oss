const fixtures = [];
function wrongWay(car) {
  return car.speed > 4 && Math.cos(car.dir - headingAt(car.index)) < -0.35;
}
let runway,
  roadUsers = [];
function setCourse(scene, mode) {
  const prev = scene.getObjectByName("testLane");
  if (prev?.userData.mode === mode) return;
  if (prev) {
    scene.remove(prev);
    prev.traverse((m) => {
      if (m.isMesh) {
        m.geometry.dispose();
        m.material.dispose();
        m.dispose();
      }
    });
  }
  fixtures.length = 0;
  if (!mode) return;
  const group = new Ze(),
    { part, flush } = sceneryKit(group,false,trackScale);
  group.name = "testLane";
  group.userData.mode = mode;
  const interval = Math.max(12, Math.round(42 / routeSpacing));
  for (let j = interval, k = 0; j < 620; j += interval, k++) {
    const sign = k % 2 ? 1 : -1;
    const side = mode === 1 ? (k ? sign * 1.8 : 0) : sign * 4.7;
    const p = offsetPoint(j, side);
    const y = heightAt(p.z),
      rotation = -headingAt(j);
    if (mode === 1) {
      part("box", p.x, y + 0.07, p.z, 0.87, 0.14, 0.87, 0x282738, rotation);
      part("cone", p.x, y + 0.67, p.z, 0.42, 1.26, 0.42, 0xfe4c10);
      for(const [dy,width] of [[.52,.277],[.88,.16]])
        part("shaft",p.x,y+dy,p.z,width,.114,width,0xfff1d7,rotation);
      part("box",p.x,y+.144,p.z,.78,.033,.78,0xea5321,rotation);
    } else {
      part("box", p.x, y + 0.6, p.z, 6.8, 1.2, 0.85, 0xe44425, rotation, 0, 0, true);
      part("box",p.x,y+.126,p.z,6.93,.246,1.12,0x2c3341,rotation,0,0,true);
      part("lit",p.x,y+1.225,p.z,6.76,.065,.75,0xffb646,rotation,0,0,true);
      for (let m = -3; m <= 3; m++) {
        const stripe = offsetPoint(j, sign * 4.7 + m);
        part(
          "lit",
          stripe.x,
          heightAt(stripe.z) + 0.62,
          stripe.z,
          0.5,
          0.87,
          0.9,
          0xfff7e1,
          rotation,
          0.28,
          0,
          true,
        );
      }
    }
    fixtures.push({ index: j, side, x: p.x, z: p.z, angle: rotation, width: mode === 1 ? 1.27 : 4.34 });
  }
  flush();
  scene.add(group);
}
function resetRunway() {
  player.lastObject = -1;
  player.contact = null;
  runway = { start: null, hundred: null, two: null, braking: false, meters: 0 };
  byId("runway").hidden = true;
}
function courseStep(car, dt) {
  if (routeIndex === cityId) return world.step(dt);
  if (trafficOn) updateTraffic(dt);
  if (obstacleMode) for (const bot of rivals) if (!bot.finished) checkObjects(bot);
  if (obstacleMode) checkObjects(car);
  measureRunway(car, dt);
}
function checkObjects(car) {
  if (car.dynamics?.lift>1.35) return;
  let contact = -1;
  for (const item of fixtures) {
    if (Math.abs(item.index - car.index) * routeSpacing > 9) continue;
    const dx = car.x - item.x,
      dz = car.z - item.z;
    const x = dx * Math.cos(item.angle) - dz * Math.sin(item.angle);
    const z = dx * Math.sin(item.angle) + dz * Math.cos(item.angle);
    if (Math.abs(x) > item.width || Math.abs(z) > 2.32) continue;
    contact = item.index;
    if (car.lastObject !== contact) {
      car.speed *= obstacleMode === 1 ? 0.79 : 0.34;
      car.notice = "ENGEL";
      car.hit = 0.37;
      car.points = car.chain = 0;
      car.multi = 1;
      car.crashes++;
      car.lock = 0.5;
      car.flash = 0.7;
      car.message = -1;
    }
    break;
  }
  car.lastObject = contact;
}
function measureRunway(car, dt) {
  if (routeIndex !== 3 || eventType !== 1) return;
  const kph = car.speed * 3.6;
  if (runway.start === null && car.throttle > 0) runway.start = car.elapsed - dt;
  if (runway.start !== null) {
    if (kph >= 100) runway.hundred ??= car.elapsed - runway.start;
    if (kph >= 200) runway.two ??= car.elapsed - runway.start;
  }
  if (car.braking && kph > 5 && !runway.braking) {
    runway.braking = true;
    runway.meters = 0;
  }
  if (runway.braking) {
    runway.meters += car.speed * dt;
    if (!car.braking || kph < 1) runway.braking = false;
  }
}
function updateCourseHUD() {
  if (routeIndex === cityId) return;
  const meter = byId("runway"),
    wrong = wrongWay(player);
  setHidden(meter, !wrong && (routeIndex !== 3 || eventType !== 1 || !!lan?.race));
  if (meter.hidden) return;
  const time = (v) => (v === null ? "—" : v.toFixed(2) + " s");
  updateLabel(
    meter,
    wrong
      ? "TERS YÖN"
      : `0–100  ${time(runway.hundred)}    0–200  ${time(runway.two)}    FREN  ${runway.meters.toFixed(1)} m`,
  );
}
byId("recover").onclick = () => {
  if (screenState.mode !== "pause") return;
  if (routeIndex === cityId) return world.recover();
  const i = player.index,
    p = routePoint(i);
  Object.assign(player, {
    x: p.x,
    z: p.z,
    h: headingAt(i),
    dir: headingAt(i),
    speed: 0,
    reverseTicks: 0,
    reverseSpeed: 0,
    yaw: 0,
    slip: 0,
    steer: 0,
    side: 0,
    points: 0,
    chain: 0,
    multi: 1,
  });
  if(player.dynamics){
    Object.assign(player.dynamics,{air:false,roof:false,missed:null,deck:null,launch:null,kick:0,lift:0,vz:0,pitch:0,bank:0,landing:0,speed:0});
    Object.assign(player.dynamics.nitro,{phase:0,thrust:0,clean:false});
  }
  resetRunway();
  renderer.seek(player);
  startGame();
};

// Only rivals use the per-driver WASM step. Traffic follows lane splines.
function prepareTraffic() {
  if (routeIndex === cityId) return world.spawn();
  roadUsers = rivals.slice();
  if (!trafficOn) return;
  for (let n = 0; n < streetCount; n++) {
    const bot = newDriver();
    Object.assign(bot, { commuter: true, cursor: 45 + n * (620/streetCount), cruise: 12 + n % 4 * 1.5, lane: n % 2 ? 4 : -4 });
    bot.side = bot.lane;
    roadUsers.push(bot);
  }
  updateTraffic(0);
}
function updateTraffic(dt) {
  for (let i = rivals.length; i < roadUsers.length; i++) {
    const bot = roadUsers[i],
      j = Math.floor(bot.cursor);
    const ahead = Math.round(22 / routeSpacing);
    const curve = Math.abs(ka(headingAt(j + ahead) - headingAt(j)));
    let target = bot.cruise / (1 + 0.65 * curve),
      lane = bot.lane;
    if (obstacleMode)
      for (const item of fixtures) {
        if (item.index - j > ahead + 4 || item.index - j < -3) continue;
        const dx = item.x - routePoint(item.index).x,
          dz = item.z - routePoint(item.index).z;
        if (obstacleMode === 2) lane = dx * Math.cos(item.angle) - dz * Math.sin(item.angle) > 0 ? -4 : 4;
        else lane = Math.sign(lane) * 5;
      }
    for (let k = -1; k < roadUsers.length; k++) {
      const other = k === -1 ? player : roadUsers[k];
      if (other === bot || other.finished) continue;
      const gap = ((other.index - j + 640) % 640) * routeSpacing;
      if (gap > 0 && gap < 18 && Math.abs(other.side - bot.side) < 2.7)
        target = Math.min(target, Math.max(0, other.speed + (gap - 9) * 0.65));
    }
    bot.braking = Number(bot.speed > target + 0.4);
    bot.speed += xe(target - bot.speed, -dt * 7, dt * 4);
    bot.strafe = (bot.strafe || 0) + xe(xe((lane-bot.side)*2,-6,6)-(bot.strafe||0),-13*dt,13*dt);
    bot.side += bot.strafe*dt;
    bot.cursor = (bot.cursor + (bot.speed * dt) / routeSpacing) % 640;
    bot.index = Math.floor(bot.cursor);
    const a = routePoint(bot.index),
      b = routePoint(bot.index + 1),
      f = bot.cursor - bot.index;
    const base=headingAt(bot.index);
    const tangent=base+ka(headingAt(bot.index+1)-base)*f;
    const angle=tangent+Math.atan2(bot.strafe,Math.max(8,bot.speed));
    bot.yaw=dt?ka(angle-bot.h)/dt:0;
    bot.steer=xe(bot.yaw*2.87/(.34*Math.max(3,bot.speed)),-1,1);
    bot.h = bot.dir = angle;
    bot.x = a.x + (b.x - a.x) * f + Math.cos(tangent) * bot.side;
    bot.z = a.z + (b.z - a.z) * f + Math.sin(tangent) * bot.side;
    bot.elapsed += dt;
  }
  for (let k = -1; k < rivals.length; k++) {
    const car = k < 0 ? player : rivals[k];
    if (car.finished) continue;
    let contact = null;
    for (let i = rivals.length; i < roadUsers.length; i++) {
      const bot = roadUsers[i],
        dx = car.x - bot.x,
        dz = car.z - bot.z;
      if (dx * dx + dz * dz > 25) continue;
      const c = Math.cos(bot.h),
        s = Math.sin(bot.h);
      if (Math.abs(dx * c + dz * s) > 1.88 || Math.abs(dx * s - dz * c) > 4.1) continue;
      contact = bot;
      if (car.contact !== bot) {
        car.speed = Math.min(car.speed * 0.74, bot.speed * 0.89);
        car.hit = 0.25;
        car.points = car.chain = 0;
        car.multi = 1;
        car.crashes++;
        car.lock = 0.5;
      }
      break;
    }
    car.contact = contact;
  }
}
