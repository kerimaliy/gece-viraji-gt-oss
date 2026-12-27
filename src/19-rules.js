// A zero duration means the finish line decides the result. A timed race
// measures net course progress, including full laps, at the same tick for all.
const legalDuration = (n) => Number.isInteger(n) && n >= 30 && n <= 600 && n % 15 === 0;
function readFormat(key, drift = false) {
  const laps = +getSetting(key + "-laps", 1),
    seconds = +getSetting(key + "-seconds", 0);
  return {
    laps: Number.isInteger(laps) && laps >= 1 && laps <= 10 ? laps : 1,
    seconds: legalDuration(seconds) ? seconds : drift ? 90 : 0,
  };
}
function saveFormat(key, value) {
  saveSetting(key + "-laps", value.laps);
  saveSetting(key + "-seconds", value.seconds);
}
let raceFormat = readFormat("gv-race"),
  driftFormat = readFormat("gv-drift", true),
  lanFormat = readFormat("gv-lan");
const raceClock = (n) => Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
const formatLabel = (f) =>
  f.seconds ? (f.seconds < 60 ? f.seconds + " sn" : raceClock(f.seconds) + " dk") : f.laps + " tur";
const courseDistance = (n) => (Math.max(0, n) / 640).toFixed(3).replace(".", ",") + " tur";
const timedGrid = () => eventType === 2 && raceFormat.seconds > 0;
const soloFinish = () =>
  eventType === 2
    ? raceFormat.seconds
      ? Infinity
      : 640 * raceFormat.laps
    : mission()?.rank
      ? 640
      : Infinity;
function editFormat(value, drift, commit) {
  const box = byId("rules"),
    range = byId("ruleRange");
  let laps = value.laps,
    seconds = value.seconds || 90,
    timed = !!value.seconds;
  function render() {
    byId("ruleLaps").setAttribute("aria-pressed", !timed);
    byId("ruleTime").setAttribute("aria-pressed", timed);
    Object.assign(
      range,
      timed ? { min: 30, max: 600, step: 15, value: seconds } : { min: 1, max: 10, step: 1, value: laps },
    );
    range.style.setProperty("--fill",100*(range.value-range.min)/(range.max-range.min)+"%");
    byId("ruleValue").textContent = formatLabel({ laps, seconds: timed ? seconds : 0 });
    byId("ruleLess").disabled = range.value === range.min;
    byId("ruleMore").disabled = range.value === range.max;
    byId("ruleHint").textContent = timed
      ? "30 sn – 10 dk  ·  " +
        (drift ? "En yüksek drift puanını topla." : "Süre dolduğunda en ileride olan kazanır.")
      : "1 – 10 tur  ·  Finişe ilk ulaşan kazanır.";
  }
  byId("ruleType").hidden = drift;
  byId("ruleTitle").textContent = drift ? "Drift süresi" : "Yarış formatı";
  byId("ruleLaps").onclick = () => {
    timed = false;
    render();
  };
  byId("ruleTime").onclick = () => {
    timed = true;
    render();
  };
  range.oninput = () => {
    if (timed) seconds = +range.value;
    else laps = +range.value;
    render();
  };
  byId("ruleLess").onclick = () => {
    range.stepDown();
    range.oninput();
  };
  byId("ruleMore").onclick = () => {
    range.stepUp();
    range.oninput();
  };
  byId("ruleDone").onclick = () => {
    box.close();
    commit({ laps, seconds: timed ? seconds : 0 });
  };
  render();
  box.showModal();
}
byId("editFormat").onclick = () => {
  const key = Ke.kind === 0 ? "drift" : "race";
  editFormat(Ke[key], key === "drift", (value) => {
    Ke[key] = value;
    renderEventOptions();
  });
};
function refreshLanFormat() {
  byId("lanFormat").textContent = "Format · " + formatLabel(lanFormat) + "  ›";
}
byId("lanFormat").onclick = () =>
  editFormat(lanFormat, false, (value) => {
    lanFormat = value;
    saveFormat("gv-lan", value);
    refreshLanFormat();
  });
refreshLanFormat();

// Remember each forward crossing once. Reversing over the line cannot
// create a faster split, and pauses never enter the simulation clock.
function noteCrossing(car) {
  const lap = Math.floor(car.progress / 640);
  if (lap <= (car.completedLaps || 0)) return;
  const split = car.elapsed - (car.crossedAt || 0);
  car.completedLaps = lap;
  car.crossedAt = car.elapsed;
  car.lastLap = split;
  car.fastestLap = Math.min(car.fastestLap || Infinity, split);
}
