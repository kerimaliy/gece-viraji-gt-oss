// Fixed order, locale-independent numeric fields. Cosmetic choices don't
// split boards. Old scores carry no car or weather, so stay in history.
function recordKey() {
  const g = career.garage[career.active],
    race = eventType === 2;
  const aids = ["abs", "tcs", "esp"].reduce((bits, id) => bits * 2 + Number(byId(id).checked), 0);
  const classic = Number(byId("classic").checked);
  const group = !classic && aids === 7 && !g.drive && !g.levels.some(Boolean) ? "S" : "F";
  const key = [
    group,
    chosenRoute,
    eventType,
    mission() ? stageIndex : 0,
    race && !raceFormat.seconds ? raceFormat.laps : 0,
    race ? raceFormat.seconds : eventType === 0 ? driftFormat.seconds : 0,
    career.active,
    g.levels.join(""),
    g.drive || 0,
    classic,
    aids,
    manualMode(),
    handlingIndex,
    mo(),
    hourChoice(),
    obstacleMode,
    +trafficOn,
    race ? rivalStyle + 1 : 0,
    race ? +adaptiveRace : 0,
  ].join(".") + ((race && opponentCount !== 3) || (trafficOn && streetCount !== 4)
    ? "."+(race ? opponentCount : 0)+"."+(trafficOn ? streetCount : 0) : "");
  return key + ".110";
}
function validRecordKey(key) {
  if (key.endsWith(".120") || key.endsWith(".110")) key = key.slice(0, -4);
  if (
    !/^[SF]\.[0-8]\.[023]\.[0-5]\.(?:10|\d)\.\d{1,3}\.(?:10|[0-9])\.[0-3]{4}\.[0-3]\.[01]\.[0-7]\.[01]\.[0-2]\.[0-8]\.[0-3]\.[0-2]\.[01]\.[0-7]\.[01](?:\.[0-6]\.[0-8])?$/.test(
      key,
    )
  )
    return false;
  const fields = key.split(".");
  const [group, , kind, stage, laps, seconds, , levels, drive, classic, aids] = fields;
  if(fields.length>19 && ((kind==="2")!== (+fields[19]>0) || +fields[16]!==Number(+fields[20]>0))) return false;
  const stock = levels === "0000" && drive === "0" && classic === "0" && aids === "7";
  if ((group === "S") !== stock || (kind !== "3" && stage !== "0")) return false;
  if (kind === "2") return laps === "0" ? legalDuration(+seconds) : seconds === "0";
  return laps === "0" && (kind === "3" ? seconds === "0" : legalDuration(+seconds));
}
function showRecords() {
  const box = byId("boards"),
    table = byId("boardRows");
  const current = recordKey().split(".");
  byId("boardTitle").textContent = routeNames[chosenRoute] + " · " + byId("eventLabel").textContent;
  function list(group) {
    table.replaceChildren();
    function row(name, value) {
      const node = document.createElement("div"),
        b = document.createElement("b");
      b.textContent = value;
      node.append(name, b);
      table.append(node);
    }
    if (group === "H") {
      for (const [key, value] of Object.entries(career.records || {})) {
        if (key.endsWith(".110")) continue;
        const [, map, kind, stage, , seconds, model] = key.split(".");
        const timed = kind === "2" && +seconds > 0;
        const lap = kind === "2" || (kind === "3" && missions[stage]?.rank);
        row(routeNames[map] + " · " + cars[model].name + (key.endsWith(".120") ? " · 6.2.0.2" : " · 6.2.0.1 ve öncesi"),
          timed ? courseDistance(value) : lap ? value.toFixed(2) + " sn" : value + " puan");
      }
      try {
        for (const key of Object.keys(localStorage).filter(k=>k.startsWith("gv-oss3d:")).map(k=>k.slice(9)).sort()) {
          if (
            !/^gv-best(?:-\d+)?(?:-map\d+)?(?:-lap)?(?:-bar\d+)?(?:-traffic)?(?:-grid-?\d+(?:-dynamic)?)?$/.test(
              key,
            )
          )
            continue;
          const id = Number(key.match(/-map(\d+)/)?.[1] || 0),
            score = Number(getSetting(key, 0));
          if (Number.isFinite(score) && score > 0)
            row(
              (routeNames[id] || "Eski rota") + " · " + key.slice(7),
              key.includes("-lap") ? score.toFixed(2) + " sn" : score + " puan",
            );
        }
      } catch {}
    } else {
      const entries = Object.entries(career.records || {}).filter(([key]) => {
        const parts = key.split(".");
        return (
          group === parts[0] && current.length===parts.length && parts.every((v, i) => i === 0 || (i >= 6 && i <= 11) || v === current[i])
        );
      });
      const fastest = isRace() && !timedGrid();
      entries.sort((a, b) => (fastest ? a[1] - b[1] : b[1] - a[1]));
      for (const [key, v] of entries) {
        const k = key.split(".");
        const title =
          cars[k[6]].name +
          " · " +
          (k[11] === "1" ? "Manuel" : "Otomatik") +
          (group === "F"
            ? " · " +
              k[7] +
              " · " +
              ["Seri", "FWD", "RWD", "AWD"][k[8]] +
              " · " +
              (k[9] === "1"
                ? "Klasik"
                : ["ABS", "TCS", "ESP"].filter((_, i) => k[10] & (4 >> i)).join(" ") || "Yardımsız")
            : "");
        row(title, fastest ? v.toFixed(2) + " sn" : timedGrid() ? courseDistance(v) : v + " puan");
      }
    }
    if (!table.childElementCount) table.textContent = "Henüz kayıt yok.";
    byId("boardHint").textContent =
      group === "H"
        ? "Önceki pistler · Geçmiş sürümlerdeki sonuçlar"
        : (group === "S"
            ? "Seri araç · Tüm yardımlar açık"
            : "Modifiyeli araç, özel çekiş, yardım veya klasik fizik") +
          " · " +
          byId("seasons").children[mo()].textContent +
          " · " +
          handlingProfiles[handlingIndex].name;
    for (const button of byId("boardTabs").children)
      button.setAttribute("aria-pressed", button.value === group);
  }
  for (const button of byId("boardTabs").children) button.onclick = () => list(button.value);
  list(current[0]);
  box.showModal();
}
