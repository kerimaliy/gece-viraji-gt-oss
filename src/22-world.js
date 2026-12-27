const cityDay = () => Math.floor(Date.now() / 86400000),
  cityWeek = () => Math.floor((cityDay() + 3) / 7);
const cityHour = () => Math.floor(Date.now() / 3600000);
const cityClubs = ["Boğaz", "Poyraz"],
  clubPoints = (place) => [0, 40, 30, 20, 10][place] ?? 5;

// Career currency stays local. Club points contribute to the weekly title,
// but a host cannot mint offline credits or edit a guest's garage.
function createWorld() {
  const atlas = byId("atlas"),
    commute = byId("commute"),
    chart = byId("chart");
  let active = false,
    returning = false,
    before,
    selected = 0,
    route = null,
    saveAt = 0,
    news = "",
    expires = 0,
    near = -1,
    lastGate = 0;
  const locations = cityPlaces.map((row) => row.slice(2, 4));
  const club = () => Number(getSetting("gv-club", "0") === "1");
  const position = () => {
    const m = career.metro;
    if (!m || !Number.isFinite(m.x) || !Number.isFinite(m.z) || !inStreet(m.x, m.z) || !Number.isFinite(m.h))
      return { x: 3, z: 65, h: 0 };
    if (m.run && m.run.day !== cityDay()) delete m.run;
    if (m.pin != null && !wifiInt(m.pin, cityPlaces.length - 1)) m.pin = null;
    return m;
  };
  const weekly = () => {
    const s = career.season,
      week = cityWeek();
    return s?.week === week && wifiInt(s.points, 1e7) ? s : { week, points: 0 };
  };
  function award(points) {
    const s = (career.season = weekly());
    let cash = 0;
    for (const threshold of [75, 150, 300])
      if (s.points < threshold && s.points + points >= threshold) cash += threshold * 2;
    s.points += points;
    career.cash += cash;
    return " · +" + points + " SP" + (cash ? " · +" + cash + " TL" : "");
  }
  function park() {
    if (!active) return;
    const m = (career.metro = { x: player.x, z: player.z, h: player.h, score: player.score, pin: route });
    if (player.gates) m.run = { day: player.day, gate: player.gate, left: player.limit - player.elapsed };
    saveCareer();
  }
  function leave() {
    byId("toCity").hidden = true;
    byId("cityToast").hidden = true;
    if (!active) return;
    park();
    active = false;
    near = -1;
    [eventType, trafficOn, obstacleMode, openApron] = before;
    byId("stopFree").textContent = "Sürüşü bitir";
  }
  function enter(rally = false, pin = position().pin) {
    commute.checked = getSetting("gv-city-traffic", "1") === "1";
    citySize();
    if (active) {
      park();
      if (!rally) {
        route = pin ?? null;
        if ((commute.checked ? citySize() : 0) !== roadUsers.length) {
          roadUsers = commute.checked ? cityTraffic(citySize()) : [];
          cityTrafficStep(roadUsers, player, 0);
        }
        renderer.racers(career.active, roadUsers.length);
        park();
        startGame();
        return;
      }
    } else {
      before = [eventType, trafficOn, obstacleMode, openApron];
      eventType = 1;
      trafficOn = openApron = false;
      obstacleMode = 0;
    }
    if (rally) {
      const day = cityDay();
      career.metro = { x: 3, z: 0, h: 0, score: position().score, run: { day, gate: 0, left: 90 } };
    }
    active = true;
    route = wifiInt(pin, cityPlaces.length - 1) && !rally ? pin : null;
    screenState.city = "1";
    screenState.mode = "menu";
    Lo(cityId);
    // Rebind the sky after leaving the menu. The port backdrop and the
    // old bridge otherwise intersect the airfield in some lighting presets.
    kf();
    byId("stopFree").textContent = "Şehirden çık";
    byId("toCity").hidden = true;
    startGame();
    park();
  }
  function spawn() {
    const { x, z, h, score, run } = position();
    Object.assign(player, { x, z, h, dir: h, score: wifiInt(score, 1e9) ? score : 0 });
    if (run?.day === cityDay() && run.left > 0 && run.left <= 90 && wifiInt(run.gate, 8)) {
      Object.assign(player, { gates: cityGates(run.day), day: run.day, gate: run.gate, limit: run.left });
    }
    saveAt = 5;
    lastGate = player.gate || 0;
    expires = 0;
    near = -1;
    roadUsers = commute.checked ? cityTraffic(citySize()) : [];
    cityTrafficStep(roadUsers, player, 0);
  }
  function toast(text) {
    news = text;
    expires = player.elapsed + 4;
  }
  function step(dt) {
    cityTrafficStep(roadUsers, player, dt);
    if (player.elapsed >= saveAt) {
      saveAt = player.elapsed + 5;
      park();
    }
    if (player.gates) {
      if (player.elapsed >= player.limit || player.gate === player.gates.length) {
        const time = 90 - player.limit + player.elapsed;
        let message = "Süre doldu · Haritadan tekrar dene";
        if (player.gate === 9 && time <= 90) {
          const s = weekly();
          const first = s.day !== player.day;
          const best = first || time < s.best;
          message = (best ? "Rekor · " : "Finiş · ") + time.toFixed(2) + " sn";
          if (first) {
            career.cash += 200;
            career.xp += 40;
            message += " · +200 TL" + award(50);
          }
          if (best) {
            career.season.day = player.day;
            career.season.best = time;
          }
        }
        player.gates = null;
        player.progress = 0;
        route = null;
        toast(message);
        park();
      } else if (lastGate !== player.gate) {
        lastGate = player.gate;
        park();
      }
      return;
    }
    near = locations.findIndex(([x, z]) => (x - player.x) ** 2 + (z - player.z) ** 2 < 14 ** 2);
    if (near < 0) return;
    if (route === near) route = null;
    const bit = 1 << near;
    // Rotating live stop. No timer, polling or downloads when not driving.
    const slot = cityHour();
    if (near === 1 + (slot % 5) && career.liveSlot !== slot) {
      career.liveSlot = slot;
      toast("Saatlik durak · " + cityPlaces[near][0] + award(15));
      park();
    }
    if (!(career.stamps & bit)) {
      career.stamps = (career.stamps || 0) | bit;
      let note = cityPlaces[near][0] + " · Yeni damga" + award(10);
      if (career.stamps === 63) {
        career.cash += 350;
        note += " · +350 TL";
      }
      if (player.elapsed >= expires) toast(note);
      park();
    }
  }
  function target() {
    return player.gates ? player.gates[player.gate] : active ? locations[route] : null;
  }
  function recover() {
    const x = streetCenter(player.x),
      z = streetCenter(player.z);
    const vertical = Math.abs(x - player.x) <= Math.abs(z - player.z);
    const h = vertical ? (player.z <= -190 ? Math.PI : 0) : player.x >= 190 ? -Math.PI / 2 : Math.PI / 2;
    Object.assign(player, {
      x: vertical ? x : player.x,
      z: vertical ? player.z : z,
      dir: h,
      h,
      speed: 0,
      yaw: 0,
      slip: 0,
      steer: 0,
      points: 0,
      multi: 1,
      chain: 0,
    });
    if (player.dynamics) player.dynamics.speed = 0;
    renderer.seek(player);
    startGame();
  }
  // Draw the same network on the big chart and the HUD. Route to a junction
  // on the current street first, so the line never cuts through a building.
  function drawMap(ctx, big, here, point) {
    const { x, z } = here;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    if (big) ctx.setTransform(1, 0, 0, 1, 340, 260);
    else ctx.setTransform(0.46, 0, 0, 0.46, 110, 115);
    ctx.fillStyle = big ? "#151b22" : "#02101fcd";
    ctx.fillRect(-220, -220, 440, 440);
    if (big) {
      ctx.fillStyle = "#143144";
      ctx.fillRect(-340, -260, 112, 520);
      ctx.fillStyle = "#71acc2";
      ctx.font = "bold 17px sans-serif";
      ctx.textAlign = "center";
      ctx.save();
      ctx.rotate(-Math.PI / 2);
      ctx.fillText("B O Ğ A Z", 0, -280);
      ctx.restore();
      ctx.fillText("K ↑", 271, -190);
      for (let i = -200; i < 200; i += 100)
        for (let j = -200; j < 200; j += 100) {
          ctx.fillStyle = "#242c35";
          ctx.fillRect(i + 16, j + 16, 68, 68);
          ctx.fillStyle = "#303c45";
          ctx.fillRect(i + 20, j + 20, 29, 37);
        }
    }
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = big ? "#677584" : "#81a2b6";
    ctx.lineWidth = big ? 9 : 10;
    ctx.beginPath();
    for (let k = -200; k <= 200; k += 100) {
      ctx.moveTo(k, -200);
      ctx.lineTo(k, 200);
      ctx.moveTo(-200, k);
      ctx.lineTo(200, k);
    }
    ctx.stroke();
    const path =
      big && selected === 0
        ? [[0, 0], ...cityGates(cityDay())]
        : player.gates
          ? player.gates.slice(player.gate)
          : null;
    if (path?.length) {
      ctx.beginPath();
      for (const gate of path) ctx.lineTo(...gate);
      ctx.strokeStyle = "#dbff41bb";
      ctx.lineWidth = big ? 8 : 6;
      ctx.stroke();
    }
    if (point && !(big && selected === 0)) {
      const [u, v] = point;
      ctx.strokeStyle = "#dbff41";
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(x, z);
      if (Math.abs(streetCenter(x) - x) < 12) ctx.lineTo(streetCenter(x), v);
      else ctx.lineTo(u, streetCenter(z));
      ctx.lineTo(u, v);
      ctx.stroke();
    }
    function dot(x, z, r, color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, z, r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!big) for (const car of roadUsers) dot(car.x, car.z, 10, car.commuter ? "#ffd581" : "#ff4668");
    if (big || !player.gates)
      cityPlaces.forEach(([, , u, v, color], i) => {
        if (big && i === selected) dot(u, v, 39, color + "44");
        dot(u, v, big ? 25 : 13, color);
        if (big) {
          ctx.fillStyle = "#051329";
          ctx.font = "bold 29px sans-serif";
          ctx.fillText(String(i + 1), u, v + 10);
        }
      });
    if (!big && point) dot(...point, 23, "#fdda67");
    ctx.translate(x, z);
    ctx.rotate(here.h);
    ctx.fillStyle = "white";
    ctx.strokeStyle = "#05323a";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.lineTo(18, 20);
    ctx.lineTo(0, 12);
    ctx.lineTo(-18, 20);
    ctx.closePath();
    ctx.stroke();
    ctx.fill();
    if (!big && active) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = "white";
      ctx.textAlign = "center";
      ctx.font = "bold 29px sans-serif";
      ctx.fillText("HARİTA", 110, 254);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
  function hud() {
    const point = target();
    const gate = player.gates;
    let text =
      gate && !point
        ? "Finiş · Sonuç bekleniyor"
        : near >= 0
          ? cityPlaces[near][0] + " · " + cityPlaces[near][1]
          : "İstanbul · Serbest";
    if (point) {
      const x = point[0] - player.x,
        z = point[1] - player.z;
      const arrow = "↑↗→↘↓↙←↖"[(Math.round((ka(Math.atan2(x, -z) - player.h) * 4) / Math.PI) + 8) % 8];
      text =
        (gate ? "Kapı " + (player.gate + 1) + "/9" : cityPlaces[route][0]) +
        "  " +
        arrow +
        " " +
        Math.round(Math.hypot(x, z)) +
        " m";
      if (gate && active) text += " · " + Math.ceil(player.limit - player.elapsed) + " sn";
    }
    if (lan?.race) text = lapLabel(lan.race.config) + "  ·  " + text;
    updateLabel(byId("mission"), text);
    const toastBox = byId("cityToast");
    setHidden(toastBox, !active || expires <= player.elapsed);
    if (!toastBox.hidden && toastBox.textContent !== news) {
      updateLabel(toastBox, news);
      animateHud(toastBox);
    }
    drawMap(nt, false, player, point);
  }
  function select(i) {
    selected = i;
    [...byId("stops").children].forEach((el, j) => {
      el.setAttribute("aria-pressed", i === j);
      el.classList.toggle("stamped", !!(career.stamps & (1 << j)));
    });
    drawMap(chart.getContext("2d"), true, position(), locations[i]);
    const s = weekly();
    const live = cityHour();
    const notes = [
      s.day === cityDay() && Number.isFinite(s.best)
        ? "Bugünkü rekorun " + s.best.toFixed(2) + " sn · Rota 00.00 UTC’de yenilenir."
        : "90 saniyede 9 kapı · İlk finiş +200 TL, +40 XP, +50 SP.",
      "Aracını seç ve aynı noktadan sürüşe dön.",
      "Aynı Wi-Fi’da 2–4 sürücü · 9 kapı. Üstten kulübünü değiştir.",
      "Boğaz parkuru · " + formatLabel(raceFormat) + " · Seçili rakip zorluğu",
      "Pistte serbest ölçüm · 0–100 ve fren mesafesi.",
      "Görev " +
        Math.min(career.completed + 1, missions.length) +
        " / " +
        missions.length +
        " · " +
        missions[Math.min(career.completed, missions.length - 1)].title,
    ];
    byId("cityNote").textContent = notes[i];
    const pulse = byId("liveStop");
    pulse.textContent =
      (career.liveSlot === live ? "✓ " : "● ") +
      cityPlaces[1 + (live % 5)][0] +
      (career.liveSlot === live ? " · Alındı" : " · +15 SP");
    pulse.onclick = () => {
      select(1 + (cityHour() % 5));
      byId("cityNote").textContent =
        "Saat başı değişen durağa serbest sürüşte ulaş. Her saatte bir kez +15 SP.";
    };
    byId("visit").textContent = [
      "Ralliyi başlat",
      "Garajı aç",
      "Wi-Fi odaları",
      "Yarışa gir",
      "Piste git",
      "Göreve gir",
    ][i];
    byId("pinStop").textContent = position().run ? "Ralliyi bırak" : "Rota çiz";
  }
  cityPlaces.forEach(([name, label, , , color], i) => {
    const b = document.createElement("button");
    b.style.setProperty("--pin", color);
    b.innerHTML = "<b>" + (i + 1) + "</b><span>" + name + "<small>" + label + "</small></span>";
    b.onclick = () => select(i);
    byId("stops").append(b);
  });
  chart.onclick = (e) => {
    const box = chart.getBoundingClientRect();
    const x = ((e.clientX - box.left) * 680) / box.width - 340,
      z = ((e.clientY - box.top) * 520) / box.height - 260;
    const i = locations.findIndex(([u, v]) => Math.hypot(u - x, v - z) < 49);
    if (i >= 0) select(i);
  };
  function show() {
    if (active && screenState.mode === "play") pauseGame();
    const s = weekly(),
      online = wifiWallet().season;
    const total = s.points + (online?.week === s.week ? online.points : 0);
    const next = [75, 150, 300].find((n) => s.points < n);
    const date = new Date((s.week * 7 - 3) * 86400000);
    byId("cityWeek").textContent =
      date
        .toLocaleDateString("tr-TR", { day: "numeric", month: "short", timeZone: "UTC" })
        .toLocaleUpperCase("tr") + "  /  GT 6.2.0.5";
    byId("seasonTotal").textContent =
      total + " SP · " + (total >= 300 ? "Altın" : total >= 150 ? "Gümüş" : total >= 75 ? "Bronz" : "Çaylak");
    byId("seasonProgress").value = total;
    byId("seasonNext").textContent = next
      ? next - s.points + " solo SP → " + 2 * next + " TL"
      : "Tüm ödüller alındı";
    byId("cityClub").textContent = cityClubs[club()] + " ⇄";
    byId("stamps").textContent =
      locations.filter((_, i) => career.stamps & (1 << i)).length + "/6 damga · 350 TL";
    commute.checked = getSetting("gv-city-traffic", "1") === "1";
    citySize();
    select(active && near >= 0 ? near : (position().pin ?? selected));
    byId("explore").textContent = active || career.metro ? "Sürüşe dön →" : "Şehre gir →";
    atlas.showModal();
  }
  commute.onchange = () => saveSetting("gv-city-traffic", Number(commute.checked));
  byId("cityClub").onclick = () => {
    saveSetting("gv-club", 1 - club());
    byId("cityClub").textContent = cityClubs[club()] + " ⇄";
    select(2);
  };
  byId("cityBtn").onclick = show;
  byId("map").onclick = byId("mission").onclick = () => {
    if (active) show();
  };
  window.addEventListener("keydown", (e) => {
    if (active && !e.repeat && e.code === "KeyM" && screenState.mode === "play") show();
  });
  window.addEventListener("pagehide", park);
  function close() {
    atlas.close();
    if (active) startGame();
  }
  atlas.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  byId("cityClose").onclick = close;
  byId("explore").onclick = () => {
    atlas.close();
    enter();
  };
  byId("pinStop").onclick = () => {
    if (position().run) {
      delete career.metro.run;
      if (active) {
        player.gates = null;
        player.progress = 0;
      }
    }
    atlas.close();
    enter(false, selected);
  };
  byId("visit").onclick = () => {
    atlas.close();
    if (selected === 0) return enter(true);
    if (active) showMenu();
    else if (!career.metro) {
      career.metro = position();
      saveCareer();
    }
    if (selected === 1) {
      returning = true;
      byId("garageBtn").click();
      return;
    }
    if (selected === 2) {
      byId("lanClub").checked = true;
      byId("wifi").click();
      return;
    }
    byId("traffic").checked = byId("apron").checked = false;
    byId("adaptRace").checked = adaptiveRace;
    Ke = {
      race: raceFormat,
      kind: [2, 1, 3][selected - 3],
      stage: Math.min(career.completed, missions.length - 1),
      route: selected === 4 ? 3 : 1,
      style: rivalStyle,
      obstacles: 0,
    };
    xo();
    startGame();
  };
  byId("toCity").onclick = () => {
    showMenu();
    enter();
  };
  byId("lanCity").onclick = () => {
    lan.leave();
    enter();
  };

  // Explicit local checkpoint is independent of the crash recovery slot.
  const saves = byId("citySaves");
  let confirm = "";
  function reloadSave() {
    active = false;
    location.reload();
  }
  bindTransfer(reloadSave);
  byId("cityBackup").onclick = () => {
    const saved = readCareer(getSetting("gv-checkpoint", null));
    byId("loadSave").disabled = !saved;
    byId("saveInfo").textContent = saved
      ? "Yedek · " + saved.cash + " TL / " + saved.xp + " XP"
      : "Henüz elle alınmış yedek yok.";
    confirm = "";
    saves.showModal();
  };
  byId("backSave").onclick = () => saves.close();
  for (const action of ["keepSave", "loadSave"])
    byId(action).onclick = () => {
      const raw = getSetting("gv-checkpoint", null),
        keep = action === "keepSave";
      if (confirm !== action && readCareer(raw)) {
        confirm = action;
        byId("saveInfo").textContent =
          (keep ? "Yedek değişecek." : "Mevcut kariyer değişecek.") + " Onay için tekrar dokun.";
        return;
      }
      if (keep) {
        const data = JSON.stringify(career);
        saveSetting("gv-checkpoint", data);
        byId("saveInfo").textContent =
          getSetting("gv-checkpoint", null) === data ? "Yedeklendi." : "Yedeklenemedi.";
        byId("loadSave").disabled = !readCareer(getSetting("gv-checkpoint", null));
        confirm = "";
      } else if (readCareer(raw)) {
        if (storeCareer(raw)) reloadSave();
        else byId("saveInfo").textContent = "Yüklenemedi.";
      }
    };
  if (fallbackSave) byId("cityBtn").title = "Önceki kayıt kurtarıldı";
  return {
    enter,
    leave,
    park,
    spawn,
    step,
    target,
    recover,
    hud,
    club,
    award,
    afterGarage() {
      if (returning) {
        returning = false;
        enter();
      }
    },
  };
}
world = createWorld();
