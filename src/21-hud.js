const quietHud=matchMedia("(prefers-reduced-motion: reduce)");
const hudPulse=new WeakMap();
// Discrete selections only. A rapid reversal supersedes the previous step.
function shiftLabel(node, direction) {
  if (quietHud.matches) return;
  hudPulse.get(node)?.cancel();
  hudPulse.set(node, node.animate(
    [{ opacity: .35, transform: `translateX(${Math.sign(direction) * 16}px)` },
     { opacity: 1, transform: "none" }],
    { duration: 175, easing: "cubic-bezier(.18,.78,.22,1)" },
  ));
}
function animateHud(node) {
  if (quietHud.matches) return;
  const pulse=hudPulse.get(node);
  if(pulse?.playState==="running")return;
  hudPulse.set(node,node.animate(
    [
      { opacity: 0.7, scale: "1.08" },
      { opacity: 1, scale: ".99", offset: 0.62 },
      { opacity: 1, scale: "1" },
    ],
    { duration: 160, easing: "ease-out" },
  ));
}
function setHidden(element, hidden) {
  if (element.hidden !== hidden) element.hidden = hidden;
}
function updateLabel(element, value) {
  const text = String(value);
  if (element.textContent !== text) {
    element.textContent = text;
    if (text && (element.id==="multi"||element.id==="notice")) animateHud(element);
  }
}
function lapLabel(rule) {
  const completed = Math.max(0, Math.floor(player.progress / 640));
  return rule.seconds
    ? "TUR " + (completed + 1) + " · %" + Math.floor(((Math.max(0, player.progress) % 640) * 100) / 640)
    : "TUR " + Math.min(rule.laps, completed + 1) + "/" + rule.laps;
}
const hudSpeed=byId("speed"),speedDigits=hudSpeed.querySelector("strong"),speedBar=hudSpeed.querySelector("i");
let barWidth=-1;
const boostPad=byId("nitro"),boostFill=boostPad.querySelector("em"),boostValue=boostPad.querySelector("output"),
      boostTitle=boostPad.querySelector("b"),boostNote=boostPad.querySelector("small");
let lastImpact=0;
function nitroHud(drive) {
  setHidden(boostPad,!drive || !!player.finished);
  if(boostPad.hidden)return;
  const n=drive.nitro;
  const timing=n.phase===1 && n.age<27;
  const ready=timing && n.age>=11 && n.age<=19;
  const amount=Math.floor(n.fuel);
  const kind=ready ? "hit" : timing ? "aim" : n.phase ? "burn" : amount===100 ? "full":"";
  if(boostPad.dataset.kind!==kind) boostPad.dataset.kind=kind;
  updateLabel(boostTitle,ready?"ŞİMDİ":nitroNames[n.phase|| (amount===100?4:0)]);
  updateLabel(boostValue,amount);
  const fill=timing ? n.age/27 : amount/100;
  if(boostFill.level!==fill) {boostFill.level=fill;boostFill.style.transform="scaleX("+fill+")";}
  const lane=nextRamp(player.index,64);
  const ahead=lane && (lane.index-player.index)*routeSpacing;
  updateLabel(boostNote,drive.air?"HAVADA":n.bonusUntil>player.elapsed ? n.bonus+(n.chain>1?" ×"+n.chain:"") :
    ahead>0 && ahead<64 ? (lane.roof?(lane.side>0?"ÇATI  ›":"‹  ÇATI"):(lane.side>0?"RAMPA  ›":"‹  RAMPA")) : "");
  if(player.crashes>lastImpact && player.hit>0) {
    $p();
    byId("hud").dataset.rail=player.side>0?"right":"left";
  }
  lastImpact=player.crashes;
}
function updateHUD() {
  updateCourseHUD();
  const drive = player.dynamics;
  nitroHud(drive);
  if (drive) {
    const aid =
      drive.relief > 0.025 ? "ABS" : drive.cut > 0.025 ? "TCS" : drive.stabilize > 0.025 ? "ESP" : "";
    if (drive.manual) updateLabel(lever.querySelector("span"), "M" + drive.gear);
    const info = byId("gearInfo");
    setHidden(info, On === 1);
    updateLabel(
      info,
      (player.reverseSpeed ? "R" : (drive.manual ? "M" : "D") + drive.gear) +
        "  ·  " +
        drive.temperature +
        " °C" +
        (aid ? "  ·  " + aid : ""),
    );
    info.classList.toggle("hot", drive.temperature > 100 || drive.rpm > 6800);
  }
  const rule = lan?.race?.config ?? (eventType === 2 ? raceFormat : null);
  if (rule && routeIndex !== cityId) {
    const label = lan?.race
      ? "Wi-Fi"
      : (driverStyles[rivalStyle]?.name ?? "Karma") + (adaptiveRace ? " · Dinamik" : "");
    const split = player.crossedAt && player.elapsed - player.crossedAt < 4;
    updateLabel(
      byId("mission"),
      lapLabel(rule) +
        " · " +
        (split
          ? (player.fastestLap === player.lastLap ? "En iyi " : "Son tur ") +
            player.lastLap.toFixed(2) +
            " sn"
          : label),
    );
  }
  const s =
    !rule?.seconds && (isRace() || eventType === 1)
      ? Math.floor(player.elapsed)
      : Math.max(0, Math.ceil(player.time - 1e-7));
  (launchRemaining > 0
    ? countdown(4 - Math.ceil(launchRemaining), "start")
    : player.time <= 5.0000001
      ? countdown(s, "finish")
      : vn.hidden || countdown(null, ""),
    updateLabel(byId("time"), Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0")),
    (byId("time").style.color = player.time <= 10 ? "#ff7833" : ""),
    updateLabel(
      byId("score"),
      isRace() ? racePosition(player, rivals) + "/" + (1 + rivals.length) : player.score,
    ),
    setHidden(byId("chain"), !player.points || isRace()),
    player.points &&
      !isRace() &&
      (updateLabel(byId("pending"), Math.round(player.points)),
      updateLabel(byId("multi"), "×" + player.multi),
      byId("chain").style.setProperty("--fill", Math.min(100, (player.straight / 0.6) * 100) + "%")),
    updateLabel(
      byId("notice"),
      player.flash > 0 && (player.notice !== "BARİYER" || !drive || Math.abs(player.side)>6.4 || player.hit>0) && (!isRace() || player.notice === "BARİYER") ? player.notice : "",
    ),
    byId("hud").classList.toggle("crash", player.hit > 0),
    updateLabel(speedDigits, Math.round((player.reverseSpeed || player.speed) * 3.6)));
  const width=Math.min(1000,Math.round(player.speed/player.profile.top*1000));
  if(width!==barWidth){
    barWidth=width;
    speedBar.style.width=width*.1+"%";
  }
  if (routeIndex === cityId) return world.hud();
  nt.clearRect(0, 0, mapBase.width, mapBase.height);
  nt.drawImage(mapBase, 0, 0);
  nt.beginPath();
  for (let e = 0; e <= 32; e++) {
    const t = routePoints[(player.index + e) % routePoints.length];
    nt.lineTo(mapX + t.x * mapScale, mapY + t.z * mapScale);
  }
  ((nt.strokeStyle = "#dbff41"), (nt.lineWidth = 10), nt.stroke());
  function A(e, t, n) {
    (nt.beginPath(),
      nt.arc(mapX + e.x * mapScale, mapY + e.z * mapScale, n, 0, Math.PI * 2),
      (nt.fillStyle = t),
      nt.fill());
  }
  for (const e of roadUsers) e.finished || A(e, e.commuter ? "#ffb94f" : "#ff3261", 8);
  A(player, "#39faff", 12);
}
