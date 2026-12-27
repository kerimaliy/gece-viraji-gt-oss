let renderer, lan, world;
function countPicker(id, fallback, toggle) {
  const control = byId(id), check = toggle && byId(toggle);
  const saved = Number(getSetting("gv-"+id, fallback));
  control.value = Number.isInteger(saved) && saved >= 1 && saved <= +control.max ? saved : fallback;
  function display(){
    control.nextElementSibling.textContent = check && !check.checked ? "0" : control.value;
  }
  control.oninput = () => {
    if(check && !check.checked) check.click();
    display();
  };
  if (id === "citySize") control.onchange = () => saveSetting("gv-"+id, control.valueAsNumber);
  check?.addEventListener("change",display);
  display();
  return () => {display(); return control.valueAsNumber;};
}
const gridSize = countPicker("gridSize",3),
      trafficSize = countPicker("density",4,"traffic"),
      citySize = countPicker("citySize",4,"commute");
let opponentCount = gridSize(), streetCount = trafficSize();
let Ke,
  obstacleMode = 0,
  trafficOn = false,
  openApron = false;
try {
  renderer = createRenderer(byId("stage"));
} catch (s) {
  throw (
    byId("boot").remove(),
    (byId("context").textContent =
      "3B görüntü açılamadı. Chrome ve Android System WebView güncellemelerini kontrol et."),
    (byId("context").hidden = !1),
    s
  );
}
const screenState = document.body.dataset;
let rivalStyle = Number(getSetting("gv-rivalStyle", -1)),
  adaptiveRace = getSetting("gv-adaptiveRace", "0") === "1";
if (!driverStyles[rivalStyle]) rivalStyle = -1;
// Keep 5.x garage records readable and rotate only validated writes.
reserveSpace();
const currentSave = readCareer(getSetting("gv-career", null)),
  fallbackSave = !currentSave && readCareer(getSetting("gv-previous", null));
let career = currentSave || fallbackSave || newCareer();
function saveCareer() {
  const next = JSON.stringify(career),
    previous = getSetting("gv-career", null);
  if (next !== previous) {
    if (readCareer(previous)) saveSetting("gv-previous", previous);
    byId("saveWarning").hidden = storeCareer(next);
  }
  byId("fundsTag").textContent = career.cash.toLocaleString("tr-TR") + " TL";
  byId("levelTag").textContent = "Sv. " + (1 + Math.floor(career.xp / 300)) + " · " + career.xp.toLocaleString("tr-TR") + " XP";
}
saveCareer();
let player = newDriver(),
  rivals = [],
  Et,
  Rr,
  Jn,
  jn,
  recording,
  eventType = 0,
  chosenRoute = 0,
  stageIndex = Math.min(career.completed, missions.length - 1),
  handlingIndex = Number(getSetting("gv-profile", 0));
const mission = () => (eventType === 3 ? missions[stageIndex] : null),
  isRace = () => !!lan?.race || eventType === 2 || !!mission()?.rank,
  bo = (s) =>
    s.goal ? s.goal + " drift puanı" : s.rank === 1 ? "Birinci bitir" : "İlk " + s.rank + " içinde bitir";
function Qo() {
  const s = timedGrid() ? "Mesafe" : isRace() ? "En iyi süre" : "Rekor";
  ((byId("recordName").textContent = s.toLocaleUpperCase("tr")),
    document
      .querySelectorAll(".best")
      .forEach(
        (A) =>
          (A.textContent = isRace()
            ? Et
              ? timedGrid()
                ? courseDistance(Et)
                : Et.toFixed(2) + " sn"
              : "—"
            : Et),
      ));
}
// The selector owns the canonical circuit outlines. Reuse them in the menu.
function refreshGridTitle() {
  const title = byId("modeTitle");
  title.textContent = ["Drift", "Serbest", "Yarış", "Kariyer"][eventType];
  title.dataset.long = eventType === 1 || eventType === 3 ? "1" : "0";
  byId("sessionType").textContent = eventNames[eventType];
  byId("currentCar").textContent = cars[career.active].name;
  const outline = byId("routes").children[chosenRoute]?.querySelector("svg");
  const circuit = byId("circuit");
  if (outline && circuit.dataset.route !== String(chosenRoute)) {
    circuit.dataset.route = chosenRoute;
    circuit.replaceChildren(outline.cloneNode(true));
  }
  byId("eventBtn").setAttribute("aria-label", eventNames[eventType] + " · " + routeNames[chosenRoute] + " · Pist ve mod seç");
}
function mf(s) {
  refreshGridTitle();
  if (s) shiftLabel(byId("profile"), s);
  ((handlingIndex =
    ((handlingProfiles[handlingIndex] ? handlingIndex : 0) + s + handlingProfiles.length) %
    handlingProfiles.length),
    saveSetting("gv-profile", handlingIndex),
    (byId("profile").textContent = handlingProfiles[handlingIndex].name),
    (byId("profilePicker").title = handlingProfiles[handlingIndex].hint),
    (Rr = recordKey()),
    (Et = career.records?.[Rr] || 0),
    (byId("eventLabel").textContent =
      mission()?.title ??
      [driftFormat.seconds + " SN", "SERBEST", formatLabel(raceFormat).toUpperCase()][eventType]),
    (byId("place").textContent = routeNames[chosenRoute]),
    (byId("start").ariaLabel = eventNames[eventType] + " · Başla"),
    Qo());
}
byId("myRecords").onclick = showRecords;
for (const id of ["graphics", "landscape", "steering"])
  byId(id).addEventListener("close", () => {
    if (screenState.mode === "menu") mf(0);
  });
const profileList = byId("profileList");
for (const [index, profile] of handlingProfiles.entries()) {
  const button = document.createElement("button");
  const name = document.createElement("strong");
  name.textContent = profile.name;
  button.append(name, profile.hint);
  button.onclick = () => {
    mf(index - handlingIndex);
    profileList.close();
  };
  byId("handlingChoices").append(button);
}
byId("profilePicker").onclick = () => {
  const choices = byId("handlingChoices").children;
  for (let i = 0; i < choices.length; i++)
    choices[i].setAttribute("aria-pressed", String(handlingIndex === i));
  profileList.showModal();
  choices[handlingIndex].focus({ preventScroll: true });
};
byId("pauseControls").onclick = () => byId("controls").click();
byId("prev").onclick = () => mf(-1);
byId("next").onclick = () => mf(1);
const yf = ["auto", "low", "medium", "high", "ultra", "eco", "custom"];
let quality = getSetting("gv-quality", "high");
yf.includes(quality) || (quality = "high");
let bloomEnabled = getSetting("gv-bloom", "1") === "1";
mg("shine", "shineValue", "gv-wet", (s) => renderer.wet(s));
Xa("adaptive", applyQuality);
Xa("cinema", applyQuality);
Xa("meter", null, !1);
const driveSections=byId("drivePanel").querySelectorAll("section");
const driveTabs=bf("driveTabs",i=>{
  driveSections.forEach((page,j)=>page.hidden=i!==j);
  driveTabs(i);
  byId("drivePanel").scrollTop=0;
});
driveTabs(0);
const physicsMode=bindChoices("physicsMode","gv-physics",syncDriveSettings,1);
const pedalCurve=bindChoices("pedalCurve","gv-pedal-curve",()=>{},1);
const padBank=bindChoices("padBank","gv-pad-bank",()=>Au());
mg("realism","realValue","gv-realism",()=>{},65);
mg("padAlpha","alphaValue","gv-pad-alpha",v=>byId("hud").style.setProperty("--pad-alpha",v));
function syncDriveSettings() {
  byId("customDrive").hidden=physicsMode()!==3;
  byId("physicsHint").textContent=[
    "Doğrudan gaz, hafif motor freni. Yardımları ayrı seçebilirsin.",
    "Dengeli turbo tepkisi ve motor freni.",
    "Turbo daha geç dolar. Aşırı ısınan frenler gücünü kaybeder.",
    "Debriyaj, turbo, motor freni ve yere basma etkisini ayarla."
  ][physicsMode()];
  const classic = byId("classic").checked;
  for (const b of document.querySelectorAll("#gearbox button,#abs,#tcs,#esp,#physicsMode button,#realism")) b.disabled = classic;
  byId("gearHint").textContent = classic
    ? "Yeni sürüş ayarları için Kontroller’den klasik fiziği kapat."
    : "Manuel viteste kolu yukarı veya aşağı kaydır. Oklara da dokunabilirsin.";
}
Xa("classic", syncDriveSettings, false);
syncDriveSettings();
Xa("motion", applyQuality, !matchMedia("(prefers-reduced-motion: reduce)").matches);
const effectsBudget = bindChoices("effectsBudget", "gv-fx", applyQuality, 2),
  mirrorBudget = bindChoices("mirrorBudget", "gv-mirror", applyQuality, 2);
byId("pixelBudget").value = getSetting("gv-pixels", 85);
byId("pixelBudget").onchange = () => {
  saveSetting("gv-pixels", byId("pixelBudget").value);
  applyQuality();
};
byId("pixelBudget").oninput = () => (byId("pixelValue").textContent = "%" + byId("pixelBudget").value);
function applyQuality() {
  const custom = quality === "custom",
    eco = quality === "eco";
  byId("customBudget").hidden = !custom;
  byId("pixelBudget").oninput();
  const effects = eco ? "low" : custom ? yf[1 + effectsBudget()] : quality;
  const s = effects === "low";
  const scale = byId("pixelBudget").valueAsNumber / 100;
  const mirror = qualityPresets[yf[1 + mirrorBudget()]];
  const budget = custom
    ? {
        ...qualityPresets[effects],
        dpr: 2 * scale,
        pixels: 218e4 * scale * scale,
        mirror: mirror.mirror,
        stride: mirror.stride,
      }
    : eco
      ? qualityPresets.eco
      : null;
  for (const A of yf) byId(A).setAttribute("aria-pressed", A === quality);
  ((byId("glow").disabled = s),
    byId("glow").setAttribute("aria-checked", !s && bloomEnabled),
    (byId("motion").disabled = byId("cinema").disabled = s || !bloomEnabled),
    (byId("adaptive").disabled = quality === "auto"),
    (byId("adaptive").checked = quality === "auto" || getSetting("gv-adaptive", "1") === "1"),
    (byId("qualityHint").textContent = {
      eco: "Düşük güç · İlk seçimde 30 FPS. Sınırı Performans bölümünden değiştirebilirsin.",
      custom: "Çözünürlük, efektler ve yansıma bağımsız. Kare sınırı bu profile kaydedilir.",
      auto: "Kare hedefine göre çözünürlük, yansıma ve parçacıkları ayarlar.",
      medium: "Daha hafif parlama ve orta çözünürlüklü yansıma.",
      low: "Pil tasarrufu. Seyrek yansıma ve daha az parçacık.",
      high: "Dengeli ışık, duman ve ıslak asfalt yansımaları.",
      ultra: "HDR ışık, metalik boya ve detaylı ıslak asfalt.",
    }[quality]),
    saveSetting("gv-quality", quality),
    saveSetting("gv-bloom", bloomEnabled ? "1" : "0"),
    renderer.configure(
      effects,
      bloomEnabled,
      byId("adaptive").checked,
      byId("cinema").checked,
      byId("motion").checked,
      budget,
    ));
}
for (const s of yf)
  byId(s).onclick = () => {
    ((quality = s), applyQuality(), selectRate());
  };
byId("glow").onclick = () => {
  ((bloomEnabled = !bloomEnabled), applyQuality());
};
const skySetup = () => ({ hour: hourChoice(), exposure: byId("exposure").valueAsNumber / 100 });
const kf = () => {
    const night = hourChoice() === 0;
    byId("views").hidden = byId("viewNote").hidden = !night;
    renderer.select(ho(), mo(), skySetup());
  },
  hourChoice = bindChoices("hours", "gv-hour", kf),
  ho = bindChoices("views", "gv-view", kf, 3),
  mo = bindChoices("seasons", "gv-weather", kf);
mg("exposure", "exposureValue", "gv-exposure", kf);
byId("openSky").onclick = () => byId("landscape").showModal();
const manualMode = bindChoices("gearbox", "gv-gearbox", () => {});
for (const name of ["abs", "tcs", "esp", "pedals"]) Xa(name, null, name !== "pedals");
const shiftBy = (delta) => {
  if (screenState.mode === "play" && player.dynamics?.manual && !launchRemaining) changeGear(player, delta);
};
const lever = byId("lever");
let leverTouch = null;
function releaseLever() {
  leverTouch = null;
  lever.style.removeProperty("--throw");
}
lever.onpointerdown = (e) => {
  if (leverTouch || e.button !== 0) return;
  const box = lever.getBoundingClientRect();
  leverTouch = {
    id: e.pointerId,
    origin: e.clientY,
    travel: box.height * 0.28,
    shifted: false,
    tap:
      Math.sign(box.top + box.height * 0.5 - e.clientY) *
      Number(Math.abs(box.top + box.height * 0.5 - e.clientY) > box.height * 0.19),
  };
  lever.setPointerCapture(e.pointerId);
};
lever.onpointermove = (e) => {
  const touch = leverTouch;
  if (touch?.id !== e.pointerId || touch.shifted) return;
  const amount = xe((touch.origin - e.clientY) / touch.travel, -1, 1);
  lever.style.setProperty("--throw", String(amount));
  if (Math.abs(amount) >= 0.62) {
    shiftBy(Math.sign(amount));
    touch.shifted = true;
  }
};
lever.onpointerup = (e) => {
  const touch = leverTouch;
  if (touch?.id !== e.pointerId) return;
  lever.onpointermove(e);
  if (!touch.shifted && touch.tap) shiftBy(touch.tap);
  releaseLever();
};
lever.onpointercancel = lever.onlostpointercapture = (e) => {
  if (leverTouch?.id === e.pointerId) releaseLever();
};
for (const direction of [-1, 1]) {
  byId(direction === 1 ? "upshift" : "downshift").onclick = (e) => {
    if (!e.detail) shiftBy(direction);
  };
}
const settingTabs = document.querySelectorAll("#categories [aria-controls]");
for (const tab of settingTabs)
  tab.onclick = () => {
    for (const entry of settingTabs) {
      entry.setAttribute("aria-pressed", entry === tab);
      byId(entry.getAttribute("aria-controls")).hidden = entry !== tab;
    }
  };
for (const [s, A] of Object.entries({ settings: "graphics", weather: "landscape", music: "radio" }))
  byId(s).onclick = () => byId(A).showModal();
for (const s of document.querySelectorAll("[data-close]")) s.onclick = () => s.closest("dialog").close();
const $n = createRadio(),
  Nf = bindChoices("songs", "gv-radio", (channel) => {
    if(channel===6) byId("musicFile").click();
    (enableAudio(), We && $n.cue(We, Nf(), qn));
  });
byId("radio").onclose = () => $n.pause();
byId("musicFile").onchange=e=>{
  const file=e.target.files?.[0];
  if(file && Nf()===6){
    $n.choose(file);e.target.value="";
    if(We && byId("radio").open) $n.cue(We,6,qn);
  }
};
byId("music").addEventListener("click",()=>{
  if(Nf()===6 && !byId("musicStatus").textContent)
    byId("musicStatus").textContent="Kişisel dosya için Kendi müziğim’e dokun.";
});
let We,
  Lf,
  qn,
  Ps = !1;
function enableAudio() {
  window.AudioContext &&
    (We ||
      ((We = new AudioContext()),
      (qn = We.createGain()),
      qn.gain.value=Ps?0:1,
      qn.connect(We.destination),
      (Lf = createEngineSound(We, qn))),
    We.resume());
}
function updateSound() {
  if(We && screenState.mode==="play") $n.mix(player);
  Lf?.(player, career.active, !Ps && screenState.mode === "play");
}
byId("sound").onclick = () => {
  ((Ps = !Ps),
    byId("sound")
      .querySelector("use")
      .setAttribute("href", Ps ? "#mute" : "#speaker"),
    screenState.mode === "play" && enableAudio(),
    qn?.gain.setTargetAtTime(Ps?0:1,We.currentTime,.014),
    saveSetting("gv-engine", Ps ? "0" : "1"),
    updateSound());
};
getSetting("gv-engine", "1") === "0" && byId("sound").click();
(window.GV || !document.fullscreenEnabled) && (byId("full").style.display = "none");
byId("full").onclick = async () => {
  document.fullscreenElement
    ? await document.exitFullscreen()
    : await document.documentElement.requestFullscreen();
};
const Yg = [30, 60, 90, 120, 144],
  rateButtons = bf("limits", (index) => {
    saveSetting("gv-rate-" + quality, index);
    selectRate();
  }),
  Up = createRefreshProbe(),
  Kp = createThermalLimiter();
let protectedRate = false,
  Kr = 144,
  Hg = 0,
  _r = 0,
  bC = 0;
function setFrameCap(s) {
  const A = Math.min(s, Kr);
  if (Hg !== A || protectedRate !== Kr < 144) {
    protectedRate = Kr < 144;
    renderer.targetRate((Hg = A));
    window.GVLan?.refresh?.(A);
  }
}
let rateIndex;
const Ur = () => rateIndex;
function selectRate() {
  const initial = quality === "eco" ? 0 : Number(getSetting("gv-fps", 1));
  rateIndex = Number(getSetting("gv-rate-" + quality, initial));
  if (!Number.isInteger(rateIndex) || !Yg[rateIndex]) rateIndex = 1;
  rateButtons(rateIndex);
  setFrameCap(Yg[rateIndex]);
}
applyQuality();
selectRate();
const freeLook=createOrbit(byId("stage"));
let On = 0,
  QC;
const yo = ["Takip", "Kokpit", "Sinematik", "Drone", "Yörünge", "Serbest · Sürükle / Çift dokun ve ortala"];
function ko() {
  freeLook.reset();
  ((On = On === 3 ? 5 : On === 5 ? 0 : On+1),
    renderer.camera(On),
    (byId("speed").hidden = On === 1),
    (byId("viewTitle").textContent = yo[On]),
    clearTimeout(QC),
    (QC = setTimeout(() => (byId("viewTitle").textContent = ""), 1200)));
}
byId("camera").onclick = ko;
const {
    input: input,
    pollPad,
    reset: clearInput,
    enableTilt: _p,
    pulse: $p,
    placePads: Au,
  } = createControls(pauseGame, ko),
  nt = byId("map").getContext("2d");
// Rasterise the 640-point route once per track/apron configuration.
const mapBase = document.createElement("canvas");
mapBase.width = nt.canvas.width;
mapBase.height = nt.canvas.height;
let mapScale, mapX, mapY;
function No() {
  const xs = routePoints.map((v) => v.x),
    zs = routePoints.map((v) => v.z);
  const x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    z0 = Math.min(...zs),
    z1 = Math.max(...zs);
  mapScale = Math.min(188 / (x1 - x0), 248 / (z1 - z0));
  mapX = 110 - ((x0 + x1) * mapScale) / 2;
  mapY = 140 - ((z0 + z1) * mapScale) / 2;
  const yg = new Path2D();
  for (const s of routePoints) yg.lineTo(mapX + s.x * mapScale, mapY + s.z * mapScale);
  yg.closePath();
  if (apronActive) {
    yg.moveTo(mapX, mapY - 45 * mapScale);
    for (const z of [-97, -233, -285]) yg.lineTo(mapX - apronWidth(z) * mapScale, mapY + z * mapScale);
  }
  const ctx = mapBase.getContext("2d");
  ctx.clearRect(0, 0, mapBase.width, mapBase.height);
  ctx.lineWidth = 7;
  ctx.strokeStyle = "#ffffffbb";
  ctx.stroke(yg);
  for(const lane of jumpLanes[routeIndex]||emptyLanes) {
    const p=offsetPoint(lane.index,6*lane.side);
    ctx.save();ctx.translate(mapX+p.x*mapScale,mapY+p.z*mapScale);
    ctx.rotate(headingAt(lane.index));ctx.fillStyle=lane.roof?"#ffc24a":"#48fff3";
    ctx.beginPath();ctx.moveTo(0,-13);ctx.lineTo(10,9);ctx.lineTo(0,5);ctx.lineTo(-10,9);ctx.fill();ctx.restore();
  }
}
No();
function Lo(s, apron = false) {
  (s !== routeIndex || apron !== apronActive) && (buildRoute(s, apron), renderer.rebuild(), No());
}
function showMenu() {
  world?.leave();
  delete screenState.city;
  (clearInput(),
    Lo(chosenRoute, openApron),
    renderer.course(obstacleMode),
    (player = newDriver()),
    (rivals = []),
    (roadUsers = []),
    renderer.racers(career.active, 0),
    renderer.vehicle(career.active, career.garage[career.active]),
    renderer.reset(),
    kf(),
    (screenState.mode = "menu"),
    mf(0));
}
showMenu();
const eu = createGarage(career, renderer, saveCareer, () => {
  showMenu();
  world?.afterGarage();
});
byId("garageBtn").onclick = () => {
  ((screenState.mode = "garage"), eu());
};
const setObstacles = bf("obstacles", (value) => {
  Ke.obstacles = value;
  setObstacles(value);
});

const trackPrices = [600, 900, 1200, 1500, 1800, 2100];
function trackCost(id) {
  return career.tracks & (1 << (id - 3)) ? 0 : trackPrices[id - 3] || 0;
}
function markTracks() {
  for (const list of [byId("routes"), byId("lanTracks")]) {
    Array.from(list.children).forEach((button, id) => {
      const price = trackCost(id);
      if (price) button.dataset.cost = price + " TL";
      else delete button.dataset.cost;
    });
  }
}
function chooseTrack(id, select) {
  const price = trackCost(id);
  if (!price) return select(id);
  const dialog = byId("trackSale"), buy = byId("trackBuy");
  byId("trackName").textContent = routeNames[id];
  byId("trackBalance").textContent = "Bakiye " + career.cash + " TL · Pist " + price + " TL";
  buy.disabled = career.cash < price;
  buy.textContent = buy.disabled ? "Bakiye yetersiz" : "Satın al";
  byId("trackCancel").onclick = () => dialog.close();
  buy.onclick = () => {
    if (!dialog.open || !trackCost(id) || career.cash < price) return;
    const next = {...career, cash: career.cash - price, tracks: career.tracks | (1 << (id - 3))};
    if (!storeCareer(JSON.stringify(next))) {
      byId("trackBalance").textContent = "Kayıt yapılamadı. Depolama alanını kontrol et.";
      return;
    }
    Object.assign(career, next);
    saveCareer();
    markTracks();
    dialog.close();
    select(id);
  };
  dialog.showModal();
}
function xf(s, A, e) {
  return bf(
    s,
    (t) => {
      ((Ke[A] = t), renderEventOptions());
    },
    e,
  );
}
const tu = xf("eventChoices", "kind", eventNames),
  nu = bf("routes", id => chooseTrack(id, value => { Ke.route = value; renderEventOptions(); }), routeNames),
  su = xf(
    "careerList",
    "stage",
    missions.map((s) => s.title),
  );
const styleHints = [
  "Farklı sürüş tarzları aynı yarışta.",
  "Geç fren yapar, dar boşluklarda sollamayı dener.",
  "Viraja erken hazırlanır ve geniş bir güvenlik payı bırakır.",
  "Keskin virajlara kısa el freniyle girer.",
  "Yaklaşan rakibe karşı iç çizgiyi korumaya çalışır.",
  "Daha düşük viraj hızı ve uzun fren mesafesi.",
  "Yüksek viraj hızı ve dengeli takip mesafesi.",
  "Sert kalkış, geç fren, hızlı viraj çıkışı. Sprint ve garaj yükseltmeleri önerilir.",
];
const showStyle = bf(
  "driverList",
  (i) => {
    Ke.style = i - 1;
    refreshStyle();
  },
  ["Karma", ...driverStyles.map((d) => d.name)],
);
function refreshStyle() {
  showStyle(Ke.style + 1);
  byId("driverHint").textContent = styleHints[Ke.style + 1];
  byId("chooseGrid").textContent = "Rakipler · " + (driverStyles[Ke.style]?.name ?? "Karma") + "  ›";
}
byId("chooseGrid").onclick = () => byId("drivers").showModal();
function renderEventOptions() {
  byId("editFormat").hidden = ![0, 2].includes(Ke.kind);
  byId("editFormat").textContent = formatLabel(Ke.kind ? Ke.race : Ke.drift) + "  ›";
  byId("raceSetup").hidden = Ke.kind !== 2;
  byId("objective").hidden = Ke.kind === 2;
  refreshStyle();
  const s = Ke.kind === 3;
  byId("tourSetup").hidden = s;
  byId("apron").parentElement.hidden = Ke.kind !== 1 || Ke.route !== 3;

  setObstacles(Ke.obstacles);
  ((byId("routes").hidden = s),
    (byId("careerList").hidden = !s),
    tu(Ke.kind),
    nu(Ke.route),
    su(Ke.stage),
    missions.forEach((e, t) => {
      const n = byId("careerList").children[t];
      ((n.textContent = (career.completed > t ? "✓ " : t + 1 + ". ") + e.title),
        (n.disabled = t > career.completed),
        n.classList.toggle("selected", t === Ke.stage));
    }));
  const A = missions[Ke.stage];
  byId("objective").textContent = s
    ? routeNames[A.map] +
      " • " +
      bo(A) +
      (career.completed > Ke.stage ? " • Tamamlandı" : " • +" + A.bonus + " TL")
    : [
        "Driftleri bağla. Düz çıkışta puanını al.",
        "Süre sınırı yok. Duraklatınca sürüşü bitirebilirsin.",
        "Rakip sayısını ve süreyi seç.",
      ][Ke.kind];
}
for (const [index, button] of Array.from(byId("routes").children).entries()) {
  button.style.setProperty("--photo", index*12.5+"%");
  const path=new Aw(controlPoints[index].map(([x,y])=>new W(x,0,y)),true);
  const points=path.getSpacedPoints(125).map(p=>[Math.round(p.x),Math.round(p.z)]);
  const xs = points.map((p) => p[0]),
    ys = points.map((p) => p[1]);
  const bounds = [
    Math.min(...xs) - 12,
    Math.min(...ys) - 12,
    Math.max(...xs) - Math.min(...xs) + 24,
    Math.max(...ys) - Math.min(...ys) + 24,
  ];
  button.insertAdjacentHTML(
    "afterbegin",
    `<svg viewBox="${bounds.join(" ")}" aria-hidden="true"><polygon pathLength="1" points="${points.join(" ")}" stroke="currentColor" stroke-linejoin="round" stroke-width="1.65" vector-effect="non-scaling-stroke" fill="none"/><circle cx="0" cy="0" r="${bounds[3]*.066}" fill="#ffa967"/></svg>`,
  );
}
refreshGridTitle();
byId("eventBtn").onclick = () => {
  markTracks();
  byId("adaptRace").checked = adaptiveRace;
  byId("traffic").checked = trafficOn;
  byId("density").value = streetCount;
  byId("gridSize").value = opponentCount;
  trafficSize(); gridSize();
  byId("apron").checked = openApron;
  ((Ke = {
    kind: eventType,
    race: raceFormat,
    drift: driftFormat,
    style: rivalStyle,
    route: chosenRoute,
    stage: stageIndex,
    obstacles: obstacleMode,
  }),
    renderEventOptions(),
    byId("events").showModal());
};
function xo() {
  ((stageIndex = Ke.stage), (eventType = Ke.kind));
  if (eventType === 0 && Ke.drift) saveFormat("gv-drift", (driftFormat = Ke.drift));
  if (eventType === 2) {
    saveFormat("gv-race", (raceFormat = Ke.race));
    rivalStyle = Ke.style;
    adaptiveRace = byId("adaptRace").checked;
    saveSetting("gv-rivalStyle", rivalStyle);
    saveSetting("gv-adaptiveRace", Number(adaptiveRace));
  }
  const s = mission()?.map ?? Ke.route;
  openApron = s === 3 && eventType === 1 && byId("apron").checked;
  obstacleMode = mission() ? 0 : Ke.obstacles;
  streetCount = trafficSize();
  opponentCount = gridSize();
  saveSetting("gv-gridSize", opponentCount);
  saveSetting("gv-density", streetCount);
  trafficOn = !mission() && byId("traffic").checked;
  (chosenRoute !== s && byId("views").children[[3, 1, 2, 0, 2, 0, 2, 3, 2][s]].click(),
    (chosenRoute = s),
    showMenu());
}
byId("eventDone").onclick = () => {
  (byId("events").close(), xo());
};
byId("nextStage").onclick = () => {
  ((Ke = { kind: 3, stage: stageIndex + 1 }), xo(), startGame());
};
function pauseGame() {
  freeLook.cancel();
  if (screenState.flag) return;
  if (screenState.mode === "play") {
    world?.park();
    Xo();
  }
  if (($n.pause(), clearInput(), screenState.mode === "film")) {
    ((ht = !0), (byId("hold").textContent = "Devam"), En && Vf(!0));
    return;
  }
  screenState.mode === "play" &&
    (Xo(),
    (screenState.mode = "pause"),
    (byId("sessionType").textContent = lan?.race ? "Wi-Fi yarışı" : routeIndex === cityId ? "İstanbul" : eventNames[eventType]),
    (byId("stopFree").hidden = eventType !== 1),
    (byId("nextStage").hidden = byId("watch").hidden = !0),
    (byId("earnings").textContent = ""),
    (byId("overlay").querySelector("h2").textContent = "DURAKLATILDI"),
    (byId("again").textContent = "Devam et"),
    (byId("restart").hidden = !!lan?.race || routeIndex===cityId),
    updateSound());
  if (lan?.race) byId("earnings").textContent = "Wi-Fi yarışı sürüyor. Aracın frenliyor.";
}
byId("stage").addEventListener("webglcontextlost", () => {
  (pauseGame(), (byId("context").hidden = !1));
});
byId("stage").addEventListener("webglcontextrestored", () => {
  byId("context").hidden = !0;
});
window.onblur = pauseGame;
document.onvisibilitychange = () => {
  document.hidden && pauseGame();
};
window.addEventListener("resize", () => {
  innerHeight > innerWidth && pauseGame();
});
byId("pause").onclick = pauseGame;
// Secondary touch contacts may finish without a compatibility click in Chrome.
for (const id of ["camera", "sound", "pause"]) {
  const button = byId(id);
  let pointer = null;
  button.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || pointer !== null) return;
    pointer = event.pointerId;
    button.setPointerCapture(pointer);
  });
  button.addEventListener("pointerup", (event) => {
    if (event.pointerId !== pointer) return;
    pointer = null;
    if (button.contains(document.elementFromPoint(event.clientX, event.clientY))) button.click();
  });
  button.onpointercancel = button.onlostpointercapture = (event) => {
    if (event.pointerId === pointer) pointer = null;
  };
  button.addEventListener(
    "click",
    (event) => {
      if (event.detail && (event.pointerType === "touch" || event.sourceCapabilities?.firesTouchEvents))
        event.stopImmediatePropagation();
    },
    true,
  );
}
byId("home").onclick = () => (lan?.race ? lan.leave() : showMenu());
byId("stopFree").onclick = () => (routeIndex === cityId ? showMenu() : finishGame());
const Xf = createFrameStats(byId("stage"));
byId("lastLap").textContent = getSetting("gv-lastStats", "");
function Xo() {
  const s = Xf.summary();
  if (s) {
    byId("lastLap").textContent = "Son sürüş · " + s;
    saveSetting("gv-lastStats", byId("lastLap").textContent);
  }
}
const $i = new Float32Array(180),
  Zt = byId("fps");
Zt.onclick = () => Zt.setAttribute("aria-expanded", Zt.getAttribute("aria-expanded") !== "true");
let kg = 0,
  lastFrameTime = 0,
  openingFrames = 0,
  accumulator = 0,
  zs = 0,
  ln = 0,
  launchRemaining = 0;
const vn = byId("countdown");
vn.onanimationend = () => {
  screenState.mode === "end" && (vn.hidden = !0);
};
function countdown(s, A) {
  (vn.dataset.phase === A && vn.textContent === String(s)) ||
    ((vn.hidden = s == null),
    (vn.dataset.phase = A),
    (vn.textContent = s),
    (vn.dataset.lamps = A === "start" ? s : ""),
    A === "finish" && $p(!0),
    s != null && animateHud(vn));
}
function startGame(restart = false) {
  byId("restart").hidden=true;
  if (lan?.race) {
    screenState.mode = "play";
    clearInput();
    lastFrameTime = performance.now();
    enableAudio();
    if(We)$n.cue(We,Nf(),qn);
    return;
  }
  byId("toCity").hidden = routeIndex === cityId || !career.metro;
  if ((enableAudio(), clearInput(), restart===true || screenState.mode !== "pause")) {
    input.nitro=0;
    // City chunks can finish GPU setup over several swaps on a cold start.
    openingFrames = routeIndex === cityId ? 8 : 3;
    ((launchRemaining = byId("startCount").checked ? 3 : 0), Xf.reset());
    if (routeIndex !== cityId) mf(0);
    const s = career.garage[career.active];
    ((player = newDriver(tunedProfile(handlingProfiles[handlingIndex], career.active, s,byId("classic").checked))),
      (player.canReverse = true),
      (player.dynamics = byId("classic").checked
        ? null
        : axleModel(career.active, mo(), {
            drive: s.drive,
            manual: manualMode(), physics:physicsMode(), realism: byId("realism").valueAsNumber/100,
            abs: byId("abs").checked,
            tcs: byId("tcs").checked,
            esp: byId("esp").checked,
          })),
      (byId("transmission").hidden = !player.dynamics),
      byId("transmission").classList.toggle("auto", !player.dynamics?.manual),
      byId("pads").classList.toggle("manual", !!player.dynamics?.manual),
      (rivals = isRace()
        ? makeGrid(
            career.active,
            mo(),
            mission() ? -1 : rivalStyle,
            !mission() && adaptiveRace,
            mission()?.pace ?? 1,
            mission() ? stageIndex * 1237 : Math.floor(Math.random() * 4294967296),
            mission() ? 3 : opponentCount,
          )
        : []),
      rivals.length && !mission() && shuffleRace(player,rivals),
      renderer.course(obstacleMode),
      prepareTraffic(),
      (player.time =
        eventType === 0
          ? driftFormat.seconds
          : timedGrid()
            ? raceFormat.seconds
            : isRace() || eventType === 1
              ? 1e12
              : player.time),
      (recording =
        routeIndex === cityId
          ? cityClock()
          : replayBuffer(
              {
                route: chosenRoute,
                id: career.active,
                spec: { ...s, levels: [...s.levels] },
                view: ho(),
                weather: mo(),
                apron: openApron,
                sky: skySetup(),
                obstacles: obstacleMode,
              },
              roadUsers,
            )),
      resetRunway(),
      renderer.racers(career.active, roadUsers.length),
      renderer.reset(),
      routeIndex === cityId && renderer.seek(player),
      (On = 0),
      (byId("speed").hidden = !1),
      renderer.camera(0),
      (byId("viewTitle").textContent = ""),
      (byId("overlayTitle").textContent =
        (routeIndex === cityId ? "İstanbul" : routeNames[chosenRoute]) + " • " + cars[career.active].name),
      (byId("clockTitle").textContent = eventType === 1 ? "SÜRÜŞ" : "SÜRE"),
      (byId("scoreTitle").textContent = isRace() ? "SIRA" : "SKOR"),
      (byId("mission").textContent = mission()
        ? bo(mission())
        : isRace()
          ? formatLabel(raceFormat) +
            " · " +
            (driverStyles[rivalStyle]?.name ?? "Karma") +
            (adaptiveRace ? " · Dinamik" : "")
          : ""));
  } else {
    openingFrames = 0;
    launchRemaining = 3;
  }
  (We && $n.cue(We, Nf(), qn),
    (screenState.mode = "play"),
    Au(),
    _p(),
    (bs = _r = 0),
    (lastFrameTime = performance.now()),
    (accumulator = ln = zs = 0),
    (kg = -100),
    (Zt.hidden = !byId("meter").checked),
    (Zt.textContent = "FPS …"),
    updateHUD());
}
byId("start").onclick = byId("again").onclick = () => startGame();
byId("restart").onclick=()=>{
  if(screenState.mode==="pause" && !lan?.race && routeIndex!==cityId)startGame(true);
};
function fireNitro(){
  if(screenState.mode==="play" && !launchRemaining && !screenState.flag && player.dynamics && !player.finished)
    input.nitro=((input.nitro||0)+1)&3;
}
byId("nitro").onpointerdown=e=>{
  if(e.button===0 && screenState.mode==="play"){e.preventDefault();e.stopPropagation();fireNitro();}
};
byId("nitro").onclick=e=>{if(!e.detail) fireNitro();};
function finishGame() {
  ($n.pause(), Xo(), (screenState.mode = "end"), clearInput());
  const idle = timedGrid() && player.progress <= 0;
  const s = racePosition(player, rivals),
    A = payRewards(career, player, idle ? 1 : eventType, s, mission(),mission()?-1:rivalStyle);
  const bonus =
    !idle && eventType !== 1 && (isRace() || player.score > 0)
      ? world.award(A.first ? 40 : isRace() ? Math.max(10, 35 - 5 * s) : 15)
      : "";
  const e = timedGrid()
    ? player.progress > Et
    : isRace()
      ? !Et || player.elapsed < Et
      : eventType !== 1 && player.score > Et;
  if (e) {
    Et = timedGrid() ? player.progress : isRace() ? player.elapsed : player.score;
    (career.records ??= {})[Rr] = Et;
  }
  saveCareer();
  Qo();
  byId("sessionType").textContent = routeIndex === cityId ? "İstanbul" : eventNames[eventType];
  const t = byId("overlay").querySelector("h2");
  (mission()
    ? (t.textContent = A.passed ? "GÖREV TAMAM" : "TEKRAR DENE")
    : isRace()
      ? (t.textContent = s + ". SIRA")
      : (t.textContent = eventType === 1 ? "SÜRÜŞ BİTTİ" : e ? "YENİ REKOR" : "SÜRE DOLDU"),
    (byId("result").textContent = isRace()
      ? timedGrid()
        ? s + "/" + (1+rivals.length) + " • " + courseDistance(player.progress)
        : `${s}/${1+rivals.length} • ${player.elapsed.toFixed(2)} sn  /  Rekor ${Et.toFixed(2)} sn`
      : player.score + " puan" + (eventType === 1 ? "" : "  /  Rekor " + Et)));
  const n = A.first ? "Görev bonusu dahil  •  " : "";
  if (player.completedLaps > 1)
    byId("result").textContent += " · En iyi tur " + player.fastestLap.toFixed(2) + " sn";
  ((byId("earnings").textContent = eventType === 1 ? "" : `${n}+${A.money} TL   +${A.xp} XP${bonus}`),
    (byId("again").textContent = "Tekrar oyna"),
    (byId("nextStage").hidden = !(A.passed && stageIndex + 1 < missions.length)),
    (byId("stopFree").hidden = !0),
    (Jn = recording.clip()),
    (byId("watch").hidden = !Jn),
    Jn &&
      (!jn || Jn.score >= jn.score) &&
      ((jn = Jn),
      (byId("bestFilm").disabled = !1),
      Po(Jn).catch(() => (byId("earnings").textContent += " • Tekrar yalnızca bu oturumda"))),
    updateSound());
}
Po()
  .then((s) => {
    s?.info && s.length > 1 && (!jn || s.score > jn.score) && ((jn = s), (byId("bestFilm").disabled = !1));
  })
  .catch(() => {});
