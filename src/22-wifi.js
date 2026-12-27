function wifiSession() {
  const el = (id) => byId("lan" + id),
    panel = el("Panel"),
    now = () => performance.now(),
    native = window.GVLan;
  const set = (id, text) => updateLabel(el(id), text);
  const status = (text) => set("Status", text);
  let room = null,
    race = null,
    host = false,
    wire = null,
    connected = false,
    batchRelay = false,
    ip = "",
    pin = "",
    ticket = "",
    seat = -1,
    phase = "",
    generation = 0,
    cycle,
    retry,
    timeout,
    lastSeen = 0,
    retryFrom = 0,
    lastPing = 0,
    offset = 0,
    rtt = 0,
    jitter = 0,
    sent = 0,
    received = 0,
    ready = false,
    found = 0,
    own = null;
  let style = rivalStyle,
    currentRound = "";
  const styleName = (s) => driverStyles[s]?.name ?? "Karma";
  el("Bots").oninput = () => {
    set("Count", el("Bots").value);
    el("Style").hidden = !+el("Bots").value;
    set("Style", "Rakip tarzı · " + styleName(style) + "  ›");
  };
  el("Style").onclick = () => {
    style = style === driverStyles.length - 1 ? -1 : style + 1;
    el("Bots").oninput();
  };
  const tuning = el("Tuning"), rivals = el("Rivals");
  let lobby, seats, draft, revision = 0;
  function updateCapacity() {
    rivals.max = 15 - seats;
    set("Amount", rivals.value);
    set("Cars", seats + " oyuncu · " + (seats + +rivals.value) + "/15 araç");
    el("Step").firstElementChild.disabled = +rivals.value === 0;
    el("Step").lastElementChild.disabled = rivals.value === rivals.max;
  }
  rivals.oninput = updateCapacity;
  el("Step").firstElementChild.onclick = () => { rivals.stepDown(); updateCapacity(); };
  el("Step").lastElementChild.onclick = () => { rivals.stepUp(); updateCapacity(); };
  // Reuse the nine real circuit outlines and labels. Build on first edit only.
  const selectors = [];
  el("Edit").onclick = () => {
    if (!host || phase !== "lobby") return;
    if (!selectors.length) {
      for (const [id, source] of [["lanTracks", "routes"], ["lanSky", "seasons"], ["lanHours", "hours"]]) {
        const group = byId(id);
        for (const button of byId(source).children) group.append(button.cloneNode(true));
        if (source === "routes") {
          const city = document.createElement("button");
          city.textContent = "İstanbul · Kulüp yarışı · 9 kapı";
          group.append(city);
        }
        const index = selectors.length;
        const setChoice = value => select(draft[index] = value);
        const select = bf(id, source === "routes" ? value => chooseTrack(value, setChoice) : setChoice);
        selectors.push(select);
      }
    }
    draft = [lobby.club ? cityId : lobby.route, lobby.weather, lobby.hour];
    selectors.forEach((select, i) => select(draft[i]));
    rivals.max = 15 - seats;
    rivals.value = lobby.bots;
    updateCapacity();
    markTracks();
    tuning.showModal();
  };
  el("Apply").onclick = () => {
    if (host && phase === "lobby" && tuning.open) room.configure(...draft, +rivals.value);
    tuning.close();
  };
  const encoder = new TextEncoder();
  const size = (s) => {
    const n = /[^\x00-\x7f]/.test(s) ? encoder.encode(s).length : s.length;
    return n + (n < 126 ? 2 : 4);
  };
  const serverTime = () => now() + (host ? 0 : offset);
  const validIP = (s) =>
    /^(127\.0\.0\.1|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})$/.test(
      s,
    ) && s.split(".").every((x) => String(+x) === x && +x < 256);
  // A local address fits in seven base-36 characters. No lookup server required.
  function roomKey(address) {
    if (!validIP(address)) return "";
    const number = address.split(".").reduce((value, octet) => value * 256 + Number(octet), 0);
    return "GV-" + number.toString(36).toUpperCase();
  }
  function readInvite(value) {
    const match = /(?:^|\s)GV-([0-9a-z]{1,7})(?:-(\d{6}))?(?:$|\s)/i.exec(value);
    if (!match) return value;
    const number = parseInt(match[1], 36);
    if (number > 0xffffffff) return "";
    if (match[2]) el("Pin").value = match[2];
    return [24,16,8,0].map(shift => (number >>> shift) & 255).join(".");
  }
  const validGame = (g) =>
    g &&
    g.version === 6205 &&
    wifiInt(g.bots, 14) &&
    (g.style === -1 || wifiInt(g.style, driverStyles.length - 1)) &&
    wifiInt(g.laps, 10) &&
    g.laps > 0 &&
    (g.seconds === 0 || legalDuration(g.seconds)) &&
    typeof g.club === "boolean" &&
    wifiInt(g.day, 100000) &&
    wifiInt(g.route, 8) &&
    wifiInt(g.weather, byId("seasons").children.length - 1) &&
    wifiInt(g.hour, 3) &&
    wifiInt(g.view, 3);
  function screen(name) {
    for (const id of ["Setup", "Lobby", "Account"]) el(id).hidden = id !== name;
    el("City").hidden = !career.metro || name === "Account";
    if (!panel.open) panel.showModal();
  }
  function resetTrack() {
    if (!race) return;
    if (!screenState.flag) Xo();
    race = null;
    el("Finish").hidden = true;
    delete screenState.flag;
    delete screenState.online;
    el("Tags").replaceChildren();
    el("Meter").hidden = true;
    launchRemaining = 0;
    vn.hidden = true;
    clearInput();
    $n.pause();
    showMenu();
    updateSound();
  }
  function dispose() {
    tuning.close();
    revision = 0;
    generation++;
    connected = false;
    clearTimeout(timeout);
    clearTimeout(retry);
    clearTimeout(cycle);
    if (native) native.close();
    else wire?.close();
    wire = room = null;
    ticket = "";
    retryFrom = 0;
    seat = -1;
    resetTrack();
  }
  function leave() {
    dispose();
    phase = "";
    panel.close();
  }
  function setup(msg) {
    dispose();
    phase = "setup";
    screen("Setup");
    set("Title", "Wi-Fi yarışı");
    el("Host").disabled = el("Join").disabled = false;
    el("Find").hidden = !native;
    el("Find").disabled = false;
    el("Found").replaceChildren();
    set("Garage", cars[career.active].name + " · " + handlingProfiles[handlingIndex].name);
    el("Club").onchange = () =>
      set(
        "Route",
        el("Club").checked
          ? "İstanbul · 9 kapı"
          : routeNames[chosenRoute] + " · " + byId("seasons").children[mo()].textContent,
      );
    el("Club").onchange();
    el("Bots").oninput();
    status(
      msg ||
        (native
          ? "Aynı Wi-Fi’da 10 oyuncu, rakiplerle toplam 15 araç. Oda sahibinin haritası ve havası geçerli."
          : "Bilgisayarda oda için LAN.jar’ı aç. Oda anahtarını gir veya daveti yapıştır."),
    );
  }
  // A full grid can burst past 12 KB. Only superseded snapshots and controls may be dropped.
  function sendRaw(text, replaceable = false) {
    if (!connected) return;
    if (native) native.send(text);
    else if (wire?.readyState === 1 && (!replaceable || wire.bufferedAmount < 12000)) wire.send(text);
    else return;
    sent += size(text) + 4;
  }
  function send(packet) {
    if (host) room?.receive("0", packet);
    else sendRaw(JSON.stringify(packet), packet[0] === "i");
  }
  function fromHost(id, packet) {
    if (id === "0") {
      receive(packet);
      return;
    }
    sendRaw(id + ":" + JSON.stringify(packet));
    if (packet[0] === "reject") sendRaw(id + ":");
  }
  // Copy before the next pump overwrites the host buffer. Remote clients
  // still receive one ordinary 6205 snapshot each, including on old relays.
  const recipients = [];
  function sendState(members, tick, rows, bytes) {
    race?.acceptState(tick, rows.slice());
    recipients.length = 0;
    for (let i = 1; i < members.length; i++) {
      const id = members[i].id;
      if (id) recipients.push(id);
    }
    if (!recipients.length) return;
    const encoded = bytes.toBase64 ? bytes.toBase64() : btoa(String.fromCharCode(...bytes));
    const packet = ":" + JSON.stringify(["s", tick, encoded]);
    if (batchRelay) sendRaw(recipients.join(",") + packet, true);
    else for (const id of recipients) sendRaw(id + packet, true);
  }
  function row(d, i, right, sub) {
    const div = document.createElement("div");
    div.className = "lanRow";
    div.style.setProperty("--driver", driverTint[i]);
    for (const [tag, txt] of [
      ["b", d.name + (i === seat ? " · SEN" : "")],
      ["span", sub],
      ["strong", right],
    ]) {
      const child = document.createElement(tag);
      child.textContent = txt;
      div.append(child);
    }
    div.dataset.index = i;
    div.dataset.detail = sub;
    el("Roster").append(div);
    return div;
  }
  function receive(packet) {
    if (!Array.isArray(packet)) return;
    const [op, a, b, c, d] = packet;
    if (op === "reject") return setup(String(a).slice(0, 60));
    if (op === "seat") {
      if (!wifiInt(a, 9) || typeof b !== "string" || !Number.isFinite(c)) return;
      seat = a;
      ticket = b;
      if (retryFrom) status("Bağlantı geri geldi.");
      offset = c - now();
      retryFrom = 0;
      clearTimeout(timeout);
      if (!host) send(["ping", (lastPing = now()), Math.round(rtt)]);
      return;
    }
    if (op === "pong" && Number.isFinite(a) && Number.isFinite(b)) {
      const elapsed = now() - a;
      if (elapsed < 0 || elapsed > 5000) return;
      jitter = rtt ? jitter * 0.75 + Math.abs(elapsed - rtt) * 0.25 : 0;
      rtt = rtt ? rtt * 0.7 + elapsed * 0.3 : elapsed;
      const estimate = b + elapsed / 2 - now();
      offset += phase === "race" ? xe(estimate - offset, -30, 30) * 0.4 : (estimate - offset) * 0.75;
      return;
    }
    if (seat < 0) return;
    if ((op === "lobby" && a?.version !== 6205) || (op === "grid" && b?.version !== 6205))
      return setup("Oda uyumsuz. İki cihazda da GT 6.2.0.5 aç.");
    if (op === "lobby") {
      if (
        !validGame(a) ||
        !Array.isArray(b) ||
        !b[seat] ||
        b.length > 10 ||
        b.length + a.bots > 15 ||
        b.some((x) => !Array.isArray(x) || !wifiDriver(x[0]))
      )
        return;
      resetTrack();
      phase = "lobby";
      screen("Lobby");
      const changed = revision !== (a.revision || 0);
      revision = a.revision || 0;
      lobby = a;
      seats = b.length;
      if (tuning.open) updateCapacity();
      el("Edit").hidden = !host;
      set("Title", (a.club ? "İstanbul · Kulüp" : routeNames[a.route]) + " · " + b.length + "/10");
      set(
        "Field",
        a.bots +
          " rakip" +
          (a.bots ? " · " + styleName(a.style) : "") +
          "  /  " +
          (b.length + a.bots) +
          " araç · " + byId("seasons").children[a.weather].textContent + " · " +
          byId("hours").children[a.hour].textContent,
      );
      set("Room", formatLabel(a) + "  ·  " + (roomKey(ip) || ip) + "  ·  " + (pin ? "Kod " + pin : "Açık oda"));
      el("Copy").hidden = !host;
      if (changed) shiftLabel(el("Field"), 1);
      el("Roster").replaceChildren();
      ready = !!b[seat][1];
      b.forEach(([driver, r, online], i) =>
        row(
          driver,
          i,
          !online ? "Koptu" : i === 0 ? "Ev sahibi" : r ? "Hazır" : "Bekliyor",
          cars[driver.car].name +
            " · " +
            (a.club ? cityClubs[driver.club ?? 0] : handlingProfiles[driver.mode].name),
        ),
      );
      if (host)
        Array.from(el("Roster").children).forEach((node, i) => {
          if (i) node.append(kickButton(i, currentRound, send));
        });
      set("Action", host ? "Yarışı başlat" : ready ? "Hazır değilim" : "Hazırım");
      el("Action").disabled = host && (b.length + a.bots < 2 || b.some((x) => !x[1] || !x[2]));
      status(
        changed && seats > 1
          ? host ? "Ayarlar güncellendi · Sürücülerin onayı bekleniyor" : "Yarış değişti · Hazırsan tekrar onayla"
          : (a.club ? "Tur başına 9 kapı" : "Rastgele kalkış") + " · Temassız yarış · Otomatik vites",
      );
    }
    if (op === "grid") {
      if (
        typeof a !== "string" ||
        !/^[0-9a-f]{32}$/.test(a) ||
        !validGame(b) ||
        !Array.isArray(c) ||
        c.length < 2 ||
        c.length > 15 ||
        c.length - b.bots > 10 ||
        seat >= c.length - b.bots ||
        !Array.isArray(b.slots) ||
        b.slots.length !== c.length ||
        new Set(b.slots).size !== c.length ||
        !b.slots.every((x) => wifiInt(x, c.length - 1)) ||
        !c[seat] ||
        !c.every(wifiDriver)
      )
        return;
      currentRound = a;
      phase = "race";
      panel.close();
      if (race?.round !== a) {
        resetTrack();
        race = onlineDrive(c.map(wifiDriver), seat, b, a, send);
      }
      send(["loaded", a]);
    }
    if (op === "go" && race?.round === a && Number.isFinite(b)) race.go(b);
    if (op === "flag" && race?.round === a) race.flag(b, c, d);
    if (op === "presence" && host && a === currentRound) {
      race?.presence(b);
      if (phase === "result") {
        for (const node of el("Roster").children) {
          const i = +node.dataset.index;
          if (b[i] === 2) {
            node.querySelector("button")?.remove();
            node.querySelector("span").textContent = "Çıkarıldı";
          } else if (node.querySelector("button"))
            node.querySelector("span").textContent = b[i] === 1 ? "Bağlantı koptu" : node.dataset.detail;
        }
      }
    }
    if (op === "s") race?.snapshot(a, b);
    if (
      op === "result" &&
      race &&
      race.round === a &&
      Array.isArray(b) &&
      b.length === race.drivers.length &&
      b.every((x) => wifiInt(x, wifiLimit))
    ) {
      const drivers = race.drivers,
        humanCount = drivers.length - race.config.bots,
        timed = race.config.seconds,
        club = routeIndex === cityId;
      resetTrack();
      phase = "result";
      screen("Lobby");
      const rank = (i) => (b[i] ? 1 + b.filter((x) => x && (timed ? x > b[i] : x < b[i])).length : 0);
      const earned = wifiAward(a, rank(seat), club);
      set("Title", rank(seat) ? rank(seat) + ". sıra · +" + earned + " Wi-Fi TL" : "Yarış bitti");
      set("Field", "");
      set("Room", "Sonuçlar · " + drivers.length + " sürücü");
      el("Edit").hidden = el("Copy").hidden = true;
      el("Roster").replaceChildren();
      drivers
        .map((_, i) => i)
        .sort((i, j) => (timed ? b[j] - b[i] : (b[i] || Infinity) - (b[j] || Infinity)))
        .forEach((i) => {
          const node = row(
            drivers[i],
            i,
            b[i] ? (timed ? courseDistance(b[i]) : (b[i] / 30).toFixed(2) + " sn") : "Bitirmedi",
            cars[drivers[i].car].name,
          );
          if (host && i > 0 && i < humanCount) node.append(kickButton(i, a, send));
        });
      el("Action").disabled = !host;
      set("Action", host ? "Rövanş" : "Ev sahibi bekleniyor");
      if (club) {
        const table = [0, 0];
        drivers.forEach((driver, i) => (table[driver.club ?? 0] += clubPoints(rank(i))));
        status(
          cityClubs[0] +
            " " +
            table[0] +
            "  /  " +
            cityClubs[1] +
            " " +
            table[1] +
            (earned ? "  ·  +" + clubPoints(rank(seat)) + " SP" : ""),
        );
      } else status("Wi-Fi bakiyesi · " + wifiWallet().coins + " TL");
    }
  }
  function disconnect() {
    if (!connected && retry) return;
    connected = false;
    clearTimeout(timeout);
    if (host || !ticket) return setup("Bağlantı kurulamadı. Aynı Wi-Fi’ı ve oda adresini kontrol et.");
    retryFrom ||= now();
    if (now() - retryFrom >= 16000) return setup("Odaya dönülemedi. Ev sahibinin bağlantısını kontrol et.");
    status("Yeniden bağlanılıyor…");
    retry = setTimeout(() => {
      retry = 0;
      connect();
    }, 950);
  }
  function incoming(text) {
    if (text.startsWith("OK") && !connected) {
      connected = true;
      lastSeen = now();
      if (host) {
        if (!native) ip = text.slice(3) || "127.0.0.1";
        room = wifiRoom(
          own,
          {
            version: 6205,
            ...lanFormat,
            bots: +el("Bots").value,
            style,
            club: el("Club").checked,
            day: cityDay(),
            route: chosenRoute,
            weather: mo(),
            view: ho(),
            hour: hourChoice(),
          },
          pin,
          fromHost,
          now,
          sendState,
        );
        batchRelay = false;
        sendRaw("0:batch");
        room.open();
      } else send(["join", pin, own, ticket, 6205]);
      return;
    }
    if (!connected || text.length > 3700) return;
    lastSeen = now();
    received += size(text);
    let id;
    if (host) {
      if (text === "0:batch") {
        batchRelay = true;
        return;
      }
      const pos = text.indexOf(":");
      id = text.slice(0, pos);
      if (!/^[1-9]\d{0,9}$/.test(id)) return;
      text = text.slice(pos + 1);
      if (!text) return room.receive(id, null);
    }
    let msg;
    try {
      msg = JSON.parse(text);
    } catch {
      return;
    }
    if (host) room.receive(id, msg);
    else receive(msg);
  }
  function connect() {
    const id = ++generation;
    connected = false;
    clearTimeout(timeout);
    timeout = setTimeout(disconnect, 6500);
    if (native) {
      native.open(host ? "" : ip, host && !pin);
      return;
    }
    wire?.close();
    try {
      wire = new WebSocket("ws://" + (host ? "127.0.0.1" : ip) + ":5959/" + (host ? "host" : "join"));
      wire.onmessage = (e) => {
        if (generation === id && typeof e.data === "string") incoming(e.data);
      };
      wire.onclose = () => {
        if (generation === id) disconnect();
      };
    } catch {
      disconnect();
    }
  }
  function stats() {
    const node = race ? "Meter" : "Info";
    const latency = host ? room?.maxPing() : Math.round(rtt);
    const poor = !connected || latency > 110 || jitter > 45;
    el(node).dataset.poor = poor;
    const total = sent + received;
    const rate = (((total - lastTotal) * 1000) / 1024 / Math.max(1, now() - lastStats)).toFixed(1);
    lastTotal = total;
    const label = host
      ? latency
        ? "En yüksek " + latency + " ms"
        : "Ev sahibi"
      : latency
        ? latency + " ms · ±" + Math.round(jitter)
        : "Ping…";
    set(
      node,
      connected ? label + " · " + rate + " KB/sn · " + (total / 1024).toFixed(1) + " KB" : "Bağlanıyor…",
    );
  }
  function join(create) {
    const s = career.garage[career.active];
    own = wifiDriver({
      club: world.club(),
      name: el("Name").value.trim(),
      car: career.active,
      mode: handlingIndex,
      levels: s.levels,
      drive: s.drive ?? 0,
      wing: s.wing,
      rims: s.rims,
      color: s.color,
    });
    if (!own) return status("Adın 1–14 harf, sayı, boşluk, - veya _ içerebilir.");
    ip = create ? "" : readInvite(el("IP").value.trim());
    if (!create && !validIP(ip)) return status("Oda anahtarını veya yerel IP adresini gir.");
    host = create;
    pin = create
      ? el("Public").checked
        ? ""
        : String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000))
      : el("Pin").value.trim();
    if (pin && !/^\d{6}$/.test(pin)) return status("Özel oda için altı haneli kod gir.");
    ticket = "";
    ready = false;
    lastStats = now();
    lastTotal = sent = received = rtt = jitter = retry = 0;
    seat = -1;
    el("Host").disabled = el("Join").disabled = true;
    status("Oda bağlantısı kuruluyor…");
    enableAudio();
    saveSetting("gv-lan-name", own.name);
    phase = "connect";
    connect();
    function service() {
      if (!phase || phase === "setup") return;
      if (host) room?.pump();
      if (!host && connected && now() - lastPing > 1800) send(["ping", (lastPing = now()), Math.round(rtt)]);
      if (!host && connected && now() - lastSeen > 6000) disconnect();
      if (now() - lastStats > 700) {
        stats();
        lastStats = now();
      }
      cycle = setTimeout(service, host && phase === "race" ? 33 : 225);
    }
    service();
  }
  let lastStats = 0,
    lastTotal = 0;
  window.gvLanEvent = (event, data) => {
    if (event === "address") ip = data;
    if (event === "data") incoming(data);
    if (event === "close" && phase !== "setup" && phase) disconnect();
    if (phase !== "setup") return;
    if (
      (event === "found" || event === "openRoom") &&
      validIP(data) &&
      found < 4 &&
      !Array.from(el("Found").children).some((b) => b.dataset.ip === data)
    ) {
      const btn = document.createElement("button"),
        quick = event === "openRoom";
      btn.dataset.ip = data;
      btn.textContent = data + (quick ? " · Hemen katıl" : " · Özel");
      btn.onclick = () => {
        el("IP").value = data;
        if (quick) {
          el("Pin").value = "";
          join(false);
        } else el("Pin").focus();
      };
      el("Found").append(btn);
      if (!found++) el("IP").value = data;
      status("Açık odaya dokunarak katıl. Özel oda için kodu gir.");
    }
    if (event === "done") {
      el("Find").disabled = false;
      if (!found) status("Oda bulunamadı. IP adresini elle girebilirsin.");
    }
  };
  byId("wifi").onclick = () => {
    el("Name").value = getSetting(
      "gv-lan-name",
      "Pilot" + (100 + (crypto.getRandomValues(new Uint16Array(1))[0] % 900)),
    );
    setup();
    if (native?.discover) el("Find").click();
  };
  el("Find").onclick = () => {
    found = 0;
    el("Found").replaceChildren();
    el("Find").disabled = true;
    status("Yerel ağ aranıyor…");
    native.discover();
  };
  el("Host").onclick = () => join(true);
  el("Join").onclick = () => join(false);
  el("Action").onclick = () => {
    enableAudio();
    if (host) {
      if (phase === "lobby") Lo(lobby.club ? cityId : lobby.route);
      send([phase === "result" ? "rematch" : "start"]);
    } else send(["ready", !ready, revision]);
  };
  el("Exit").onclick = leave;
  el("Copy").onclick = async () => {
    if (!roomKey(ip)) return status("Oda adresi bekleniyor.");
    const invite = roomKey(ip) + (pin ? "-" + pin : "");
    try {
      await navigator.clipboard.writeText(invite);
      status("Davet kopyalandı.");
    } catch {
      status(invite);
    }
  };
  panel.onclose = () => {
    if (phase !== "race" && !panel.open) leave();
  };
  window.addEventListener("pagehide", leave);
  wifiAccount(screen, status);
  return {
    get race() {
      return race;
    },
    leave,
    frame() {
      race?.frame(serverTime(), rtt, jitter);
    },
  };
}
lan = wifiSession();
