// Decode embedded binary assets without creating a URL, Request and Response per file.
function unpack(data) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(data);
  const bytes = atob(data),
    result = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; ++i) result[i] = bytes.charCodeAt(i);
  return result;
}
// All binary simulation modules are compiled from the included Rust sources.
const driving = (await WebAssembly.instantiate(unpack("@@drive.wasm@@"), {})).instance.exports;
const driveData = new Float64Array(driving.memory.buffer, driving.buffer(), 1281);
const driveRow = driveData.subarray(0,39);
const replayFields = "x z h dir speed slip yaw steer side hit elapsed index drift braking throttle finished".split(" "),
  stateFields = replayFields.concat("progress bestSlide crashes score points multi chain time straight gap lock flash message lane target pace".split(" ")),
  stateStride = stateFields.length + 7;
function sendRoute(points, step) {
  for (const [i,p] of points.entries()) { driveData[i*2]=p.x; driveData[i*2+1]=p.z; }
  driveData[1280]=step;
  driving.route();
}
const fieldAccessors = Object.fromEntries(
  stateFields.map((s, A) => [
    s,
    {
      enumerable: !0,
      get() {
        return this.values[A];
      },
      set(e) {
        this.values[A] = e;
      },
    },
  ]),
);
function attachVehicleState(driver) {
  const A = driver.profile,
    e = new Float64Array(stateStride);
  return (
    stateFields.forEach((t, n) => (e[n] = Number(driver[t]) || 0)),
    e.set([A.power, A.grip, A.slide, A.response, A.lock, A.top, A.drag ?? 0.007], stateFields.length),
    Object.defineProperties(driver, {
      values: { value: e },
      replayRow: { value: e.subarray(0, replayFields.length) },
    }),
    Object.defineProperties(driver, fieldAccessors)
  );
}
// Reverse uses the same road projection and wall resolution as forward motion.
function reverseStep(car, controls, ticks) {
  const pedal = controls.brake ? 1 : -(controls.pedal || 0);
  if (car.speed > 0 || controls.gas || controls.hand || pedal <= .15 || car.dynamics?.air) {
    car.reverseTicks = car.reverseSpeed = 0;
    return;
  }
  for (let i = 0; i < ticks; i++) {
    car.reverseTicks = (car.reverseTicks || 0) + 1;
    if (car.reverseTicks <= 36) continue;
    const speed = car.reverseSpeed = Math.min(7, (car.reverseSpeed || 0) + pedal * 5 / 120);
    car.dir -= (controls.turn || 0) * speed / 600;
    car.h = car.dir;
    car.x -= Math.sin(car.dir) * speed / 120;
    car.z += Math.cos(car.dir) * speed / 120;
  }
}
function stepPhysics(driver, opponents, controls, dtSeconds, raceFlag, ticks = 1) {
  // Resolve contact at 120 Hz even when a slow display batches several ticks.
  const lanes = jumpLanes[routeIndex];
  if (ticks > 1 && ((driver.canReverse && driver.speed <= 1 && (controls.brake || controls.pedal < 0)) ||
      (lanes && driver.dynamics && lanes.some(lane => Math.abs(driver.index-lane.index)*routeSpacing < 30*trackScale)))) {
    let used = 0;
    while (used < ticks && driver.time > 0) {
      used += runPhysics(driver, opponents, controls, dtSeconds, raceFlag, 1);
    }
    return used;
  }
  return runPhysics(driver, opponents, controls, dtSeconds, raceFlag, ticks);
}
function runPhysics(driver, opponents, controls, dtSeconds, raceFlag, ticks) {
  const oldX = driver.x, oldZ = driver.z;
  if (driver.canReverse) reverseStep(driver, controls, ticks);
  const g =
      (controls.gas ? 1 : 0) |
      (controls.brake ? 2 : 0) |
      (controls.hand ? 4 : 0) |
      (Math.round(Math.max(0, controls.pedal || 0) * 255) << 8) |
      (Math.round(Math.max(0, -controls.pedal || 0) * 255) << 16),
    i = controls.turn || 0;
  if (!opponents.length) {
    if (!driver.values) attachVehicleState(driver);
    driveData.set(driver.values);
    const n = driving.run(!!driver.dynamics, i, g, dtSeconds, ticks, 9.45 * (trackScale - 1));
    driver.values.set(driveRow);
    if (driver.dynamics && jumpLanes[routeIndex] && (driver.x !== oldX || driver.z !== oldZ)) guardRamp(driver, oldX, oldZ);
    driver.notice = driver.message < 0 ? "BARİYER" : driver.message ? "+" + driver.message + "  PUAN" : "";
    return n;
  }
  // The original game already steps the human and AI independently in
  // stepGrid and applies carContact in JavaScript. Never load the missing
  // legacy multi-car binary or silently emulate its undocumented ABI.
  throw Error("Use independent driver steps and the source collision resolver");
}
