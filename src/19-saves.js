// Keep the original gv-career object readable by older releases. New fields
// are optional on disk. File transfers always carry an explicit schema.
const saveLimit = 512 * 1024;
const saveFields = "cash xp completed active garage metro stamps liveSlot season records schema tracks";
const plainFields = (v, names) =>
  v &&
  typeof v === "object" &&
  !Array.isArray(v) &&
  Object.keys(v).every((k) => names.split(" ").includes(k));
function validGarageItem(g) {
  if (g === null) return true;
  if (
    !plainFields(g, "color levels plate drive coat light rims wing kit exhaust stance camber") ||
    typeof g.color !== "string" ||
    !/^#[0-9a-f]{6}$/i.test(g.color) ||
    !Array.isArray(g.levels) ||
    g.levels.length !== 4 ||
    !g.levels.every((n) => wifiInt(n, 3)) ||
    ("plate" in g && (typeof g.plate !== "string" || !/^[A-Z0-9 ]{1,10}$/.test(g.plate)))
  )
    return false;
  return Object.entries({
    drive: 3,
    coat: 2,
    light: 5,
    rims: 2,
    wing: 2,
    kit: 1,
    exhaust: 2,
    stance: 2,
    camber: 2,
  }).every(([k, max]) => !(k in g) || wifiInt(g[k], max));
}
function validDistrict(m) {
  if (
    !plainFields(m, "x z h score pin run") ||
    ![m.x, m.z, m.h].every(Number.isFinite) ||
    !inStreet(m.x, m.z) ||
    Math.abs(m.h) > 1e6 ||
    ("score" in m && !wifiInt(m.score, 1e9)) ||
    (m.pin != null && !wifiInt(m.pin, cityPlaces.length - 1))
  )
    return false;
  const r = m.run;
  return (
    !("run" in m) ||
    (plainFields(r, "day gate left") &&
      wifiInt(r.day, 100000) &&
      wifiInt(r.gate, 8) &&
      Number.isFinite(r.left) &&
      r.left > 0 &&
      r.left <= 90)
  );
}
function validCareer(s) {
  if (
    !plainFields(s, saveFields) ||
    ("schema" in s && s.schema !== 1) ||
    ![s.cash, s.xp].every((n) => wifiInt(n, Number.MAX_SAFE_INTEGER)) ||
    !wifiInt(s.completed, missions.length) ||
    !wifiInt(s.active, cars.length - 1) ||
    !Array.isArray(s.garage) ||
    s.garage.length !== cars.length ||
    !s.garage[s.active] ||
    !s.garage.every(validGarageItem) ||
    ("tracks" in s && !wifiInt(s.tracks, 63)) ||
    ("stamps" in s && !wifiInt(s.stamps, 63)) ||
    ("liveSlot" in s && !wifiInt(s.liveSlot, 1e8)) ||
    ("metro" in s && !validDistrict(s.metro))
  )
    return false;
  const w = s.season;
  if (
    "season" in s &&
    !(
      plainFields(w, "week points day best") &&
      wifiInt(w.week, 1e5) &&
      wifiInt(w.points, 1e7) &&
      (!("day" in w || "best" in w) ||
        (wifiInt(w.day, 1e5) && Number.isFinite(w.best) && w.best > 0 && w.best <= 90))
    )
  )
    return false;
  const r = s.records;
  return (
    !("records" in s) ||
    (r &&
      typeof r === "object" &&
      !Array.isArray(r) &&
      Object.entries(r).every(
        ([key, value]) => validRecordKey(key) && Number.isFinite(value) && value > 0 && value <= 1e9,
      ))
  );
}
function expandGarage(s) {
  if (Array.isArray(s?.garage) && [4, 5, 9].includes(s.garage.length)) {
    while (s.garage.length < cars.length) s.garage.push(s.garage.length===4 ? stockSpec(4) : null);
  }
}
function readCareer(raw) {
  try {
    if (!raw || raw.length > saveLimit) return;
    const s = JSON.parse(raw);
    expandGarage(s);
    if (validCareer(s)) return s;
  } catch {}
}
// Free only our own expendable reserve on a full device. A localStorage
// setItem is atomic, so a second failure leaves the last good save intact.
function reserveSpace() {
  if (!getSetting("gv-spare", null)) saveSetting("gv-spare", " ".repeat(16384));
}
function storeCareer(raw) {
  function write() {
    localStorage.setItem(ossStorageKey("gv-career"), raw);
    return localStorage.getItem(ossStorageKey("gv-career")) === raw;
  }
  if (!readCareer(raw)) return false;
  try {
    return write();
  } catch {
    try {
      localStorage.removeItem(ossStorageKey("gv-spare"));
      localStorage.removeItem(ossStorageKey("gv-lastStats"));
      return write();
    } catch {
      return false;
    }
  }
}
function bindTransfer(onImport) {
  const box = byId("transfer"),
    code = byId("saveText"),
    file = byId("saveFile"),
    info = byId("fileInfo");
  const apply = byId("applyFile");
  let pending,
    revision = 0;
  function inspect() {
    revision++;
    pending = null;
    if (code.value.length <= saveLimit + 128)
      try {
        const doc = JSON.parse(code.value);
        expandGarage(doc?.career);
        if (
          plainFields(doc, "game version career") &&
          doc.game === "Gece Virajı" &&
          doc.version === 1 &&
          validCareer(doc.career)
        )
          pending = JSON.stringify(doc.career);
      } catch {}
    apply.disabled = !pending;
    apply.textContent = "İçe aktar";
    info.textContent = pending
      ? "Doğrulandı · " + JSON.parse(pending).cash + " TL · " + JSON.parse(pending).xp + " XP"
      : "Dosya geçersiz veya farklı sürümde. Kayıt değişmedi.";
  }
  byId("transferOpen").onclick = () => {
    revision++;
    file.value = code.value = "";
    pending = null;
    apply.disabled = true;
    info.textContent = "Kariyer, garaj, şehir ve yeni rekorlar. Wi-Fi profili dışarıda kalır.";
    box.showModal();
  };
  byId("saveExport").onclick = () => {
    code.value = JSON.stringify({ game: "Gece Virajı", version: 1, career: { ...career, schema: 1 } });
    inspect();
    if (!pending) return;
    code.focus();
    code.select();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([code.value], { type: "application/json" }));
    link.download = "Gece-Viraji-" + new Date().toISOString().slice(0, 10) + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    info.textContent = "İndirme açılmazsa seçili metni kopyalayıp sakla.";
  };
  code.oninput = inspect;
  file.onchange = async () => {
    const selected = file.files[0],
      id = ++revision;
    pending = null;
    apply.disabled = true;
    code.value = "";
    try {
      const raw = selected && selected.size <= saveLimit + 128 ? await selected.text() : "";
      if (id !== revision) return;
      code.value = raw;
    } catch {}
    if (id === revision) inspect();
  };
  apply.onclick = () => {
    if (!pending) return;
    if (apply.textContent !== "Onayla") {
      apply.textContent = "Onayla";
      info.textContent = "Mevcut kariyer değişecek. Önce yerel yedek alınacak.";
      return;
    }
    const previous = JSON.stringify(career);
    saveSetting("gv-checkpoint", previous);
    if (getSetting("gv-checkpoint", null) !== previous || !storeCareer(pending)) {
      info.textContent = "Yeterli alan yok. Mevcut kariyer korundu.";
      return;
    }
    onImport();
  };
}
