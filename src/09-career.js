const cars = [
    {
      name: "Kıvılcım R",
      style: "Spor coupé",
      price: 0,
      color: "#fc7604",
      power: 1.04,
      speed: 1.06,
      grip: 1.03,
    },
    {
      name: "Poyraz RS",
      style: "Ralli hatchback",
      price: 3100,
      color: "#0cb9bd",
      power: 1.06,
      speed: 0.95,
      grip: 1.21,
    },
    {
      name: "Bora V8",
      style: "Klasik GT",
      price: 8900,
      color: "#b62342",
      power: 1.25,
      speed: 1.12,
      grip: 0.91,
    },
    {
      name: "Şimşek X",
      style: "Süper spor",
      price: 29500,
      color: "#c0c7dc",
      power: 1.53,
      speed: 1.275,
      grip: 1.09,
    },
    {
      name: "Anka S",
      style: "Klasik sedan · Arkadan itiş",
      price: 0,
      color: "#e5e9df",
      power: 0.90,
      speed: 0.91,
      grip: 0.87,
    },
    {
      name: "Kuzgun GT",
      style: "Kaslı coupé · Mavi",
      price: 11300,
      color: "#1653bd",
      power: 1.32,
      speed: 1.18,
      grip: 0.98,
    },
    {
      name: "Yıldırım S",
      style: "Performans sedan · AWD",
      price: 22400,
      color: "#61738a",
      power: 1.46,
      speed: 1.265,
      grip: 1.15,
    },
    {
      name: "Fırtına R",
      style: "Ralli sedan · AWD",
      price: 7300,
      color: "#ca2526",
      power: 1.19,
      speed: 1.04,
      grip: 1.26,
    },
    {
      name: "Atlas 500",
      style: "Lüks sedan · V8",
      price: 5800,
      color: "#292c38",
      power: 1.15,
      speed: 1.13,
      grip: 0.93,
    },
    {
      name: "Vega 330",
      style: "GT sedan · Sıralı altı",
      color: "#2164a6",
      price: 4500,
      power: 1.11,
      speed: 1.08,
      grip: 1.07,
    },
    {
      name: "Rüzgar R6",
      style: "Sportif wagon · AWD",
      color: "#818e98",
      price: 17400,
      power: 1.4,
      speed: 1.22,
      grip: 1.2,
    },
  ],
  missions = [
    { title: "İlk kıvılcım", map: 0, goal: 100, bonus: 450 },
    { title: "Sahil hattı", map: 1, rank: 3, pace: 0.76, bonus: 600 },
    { title: "Fenerler", map: 2, goal: 380, bonus: 700 },
    { title: "Vardiya sonu", map: 0, rank: 2, pace: 0.88, bonus: 750 },
    { title: "Köprü altı", map: 1, goal: 850, bonus: 950 },
    { title: "Zirve", map: 2, rank: 1, pace: 1, bonus: 1500 },
  ],
  eventNames = ["Drift", "Serbest sürüş", "Rakiplere karşı", "Kariyer"],
  DC = ["Motor", "Turbo", "Lastik", "Şanzıman"];
// For high-powered cars seed the strongest opponents first.
// Larger grids include the new cars. Replay and physics use the same order.
function gridModel(playerId, slot) {
  if (cars[playerId].power >= 1.3) {
    const rank = garageOrder.indexOf(playerId);
    const j = slot % cars.length;
    if (j === cars.length - 1) return playerId;
    const i = cars.length - 1 - j;
    return garageOrder[i <= rank ? i - 1 : i];
  }
  if (playerId >= 5) return (playerId + slot + 1) % cars.length;
  const j = slot % cars.length;
  if (j < 3) return (playerId + j + 1) % 5;
  if (j < cars.length - 2) return j + 2;
  return j === cars.length - 1 ? playerId : (playerId + 4) % 5;
}
function stockSpec(carIndex) {
  return {
    color: cars[carIndex].color,
    drive: 0,
    coat: 0,
    rims: carIndex === 10 ? 2 : carIndex % 3,
    wing: [1, 0, 0, 2, 0, 0, 0, 1, 0, 0, 0][carIndex],
    light: carIndex >= 4 ? 0 : 1,
    camber: 0,
    stance: 1,
    exhaust: carIndex === 4 || carIndex >= 7 ? 1 : 0,
    kit: 0,
    levels: [0, 0, 0, 0],
  };
}
function newCareer() {
  return {
    cash: 950,
    xp: 0,
    active: 0,
    completed: 0,
    garage: cars.map((car, id) => (car.price ? null : stockSpec(id))),
  };
}
function purchase(save, carIndex, upgrade) {
  const t = save.garage[carIndex];
  if (upgrade === void 0) {
    if (!t) {
      if (save.cash < cars[carIndex].price) return !1;
      ((save.cash -= cars[carIndex].price),
        (save.garage[carIndex] = stockSpec(carIndex)));
    }
    save.active = carIndex;
  } else {
    if (!t || !(upgrade in t.levels) || t.levels[upgrade] >= 3) return !1;
    const n = zo(t.levels[upgrade], carIndex);
    if (save.cash < n) return !1;
    ((save.cash -= n), t.levels[upgrade]++);
  }
  return !0;
}
const garageOrder = cars
  .map((_, i) => i)
  .sort((a, b) => cars[a].power - cars[b].power);
const zo = (s, id) =>
  Math.round(([650, 1450, 3200, 0][s] * (1 + cars[id].price / 50000)) / 10) *
  10;
// Original 5.1 physics remains selectable with the five release cars.
const classicTune = [
  [1, 1, 1],
  [1.08, 0.97, 1.16],
  [1.21, 1.09, 0.94],
  [1.36, 1.22, 1.08],
  [0.91, 0.94, 0.89],
];
function tunedProfile(profile, carIndex, spec, classic = false) {
  const legacy = classic && classicTune[carIndex];
  const t = cars[carIndex],
    n = driveData;
  return (
    n.set([
      profile.power,
      profile.top,
      profile.grip,
      profile.response,
      ...(legacy || [t.power, t.speed, t.grip]),
      ...spec.levels,
    ]),
    driving.tune(),
    {
      ...profile,
      slide: carIndex === 4 ? profile.slide * 0.85 : profile.slide,
      power: n[0],
      top: n[1],
      grip: n[2],
      response: legacy
        ? n[3]
        : n[3] *
          [1, 1.12, 0.91, 1.08, 0.94, 0.96, 1.03, 1.16, 0.81, 1.09, 0.98][
            carIndex
          ],
      drag: n[4],
    }
  );
}
const payouts = await WebAssembly.instantiate(unpack("@@payout.wasm@@"))
  .then(({ instance }) => instance.exports)
  .catch(() => null);
const creditRow =
  payouts && new Float64Array(payouts.memory.buffer, payouts.buffer(), 4);
function localCredits(score, rank, bonus) {
  // The recovered Rust table only handles positions 1–4. Do not give a
  // late finisher the "drift only" payout in extended single-player grids.
  if (rank > 4) return Math.max(60, 180 - 40 * (rank - 4)) + bonus;
  if (!payouts) throw Error("Source payout module unavailable");
  creditRow[0] = score;
  creditRow[1] = rank;
  creditRow[2] = bonus;
  payouts.payout_batch(1);
  return creditRow[3];
}
function payRewards(save, driver, mode, rank, objective, difficulty = -1) {
  if (mode === 1) return { money: 0, xp: 0 };
  const a =
      !!objective &&
      (objective.goal
        ? driver.score >= objective.goal
        : rank <= objective.rank),
    g = a && save.completed === missions.indexOf(objective);
  g && save.completed++;
  const i = mode === 2 || objective?.rank,
    base = localCredits(driver.score, i ? rank : 0, 0),
    // Short races pay less. A podium in a longer or harder event earns more.
    duration = xe((driver.elapsed || 0) / 90, 0, 2),
    prize =
      rank <= 3 ? (difficulty === 6 ? 0.25 : difficulty === 5 ? 0.12 : 0) : 0,
    earned = i
      ? base * (0.68 + 0.32 * duration + prize)
      : Math.sqrt(base * 120) * (0.75 + 0.25 * duration),
    r = Math.round(earned) + (g ? objective.bonus : 0),
    f = Math.floor(r / 8);
  return (
    (save.cash += r),
    (save.xp += f),
    { money: r, xp: f, passed: a, first: g }
  );
}
function racePosition(driver, field) {
  let rank = 1;
  for (const other of field)
    if (other.finished || other.progress > driver.progress) rank++;
  return rank;
}
