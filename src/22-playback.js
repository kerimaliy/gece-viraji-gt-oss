let en,
  Wt = 0,
  ht = !1,
  Ba = 0.5,
  Yn = 0,
  Ng,
  an,
  Jo,
  En;
const $r = [2, 4, 3, 0, 1];
function showReplay(s) {
  (enableAudio(), We && $n.cue(We, Nf(), qn), (en = s), (Ng = screenState.mode));
  const A = s.info;
  (Lo(A.route, A.apron),
    renderer.vehicle(A.id, A.spec),
    renderer.racers(A.id, s.actors - 1),
    renderer.select(A.view, A.weather, A.sky ?? { hour: 0, exposure: 1 }),
    renderer.course(A.obstacles ?? 0),
    (an = Array.from({ length: s.actors }, () => newDriver())),
    (Jo = an.slice(1)),
    (screenState.mode = "film"),
    (byId("clipTitle").textContent = cars[A.id].name + " • " + (s.score ? s.score + " puan" : "Son bölüm")),
    (byId("videoStatus").textContent = ""),
    (byId("export").hidden = !window.MediaRecorder || !byId("stage").captureStream),
    (byId("shot").textContent = "Otomatik"),
    (Yn = 0),
    Wf());
}
function Wf() {
  ((bs = 0),
    (lastFrameTime = performance.now()),
    (Wt = 0),
    (ht = !1),
    (byId("scrub").value = 0),
    (byId("hold").textContent = "Duraklat"),
    Qf(en, 0, an),
    renderer.seek(an[0]));
}
byId("watch").onclick = () => showReplay(Jn);
byId("bestFilm").onclick = () => showReplay(jn);
byId("hold").onclick = () => {
  ((ht = !ht), ht ? We?.suspend() : We?.resume(), (byId("hold").textContent = ht ? "Devam" : "Duraklat"));
};
byId("slow").onclick = () => {
  ((Ba = Ba === 1 ? 0.25 : Ba * 2), (byId("slow").textContent = String(Ba).replace(".", ",") + "×"));
};
byId("shot").onclick = () => {
  ((Yn = (Yn + 1) % ($r.length + 1)), (byId("shot").textContent = Yn ? yo[$r[Yn - 1]] : "Otomatik"));
};
byId("scrub").oninput = () => {
  ((Wt = ((Number(byId("scrub").value) / 1e3) * (en.length - 1)) / en.rate),
    Qf(en, Wt, an),
    renderer.seek(an[0]));
};
byId("exitFilm").onclick = () => {
  if (En) return Vf(!0);
  ($n.pause(),
    updateSound(),
    Ng === "menu"
      ? showMenu()
      : (renderer.camera(On),
        (screenState.mode = Ng),
        renderer.seek(player),
        renderer.draw(player, Ng, 0, roadUsers)));
};
byId("export").onclick = () => {
  try {
    ((En = qp(byId("stage"), qn)),
      We?.resume(),
      byId("film").classList.add("recording"),
      (byId("videoStatus").textContent = "Video kaydediliyor…"),
      (byId("exitFilm").textContent = "İptal"),
      Wf());
  } catch {
    byId("videoStatus").textContent = "Video desteği yok";
  }
};
async function Vf(s = !1) {
  const A = En;
  ((En = null),
    (byId("exitFilm").disabled = byId("export").disabled = !0),
    (ht = !0),
    (byId("hold").textContent = "Devam"));
  try {
    const e = await A.stop(s);
    if (s) {
      byId("videoStatus").textContent = "Kayıt iptal edildi";
      return;
    }
    (await Rp(e),
      (byId("videoStatus").textContent = window.GV
        ? "Filmler / GeceViraji klasörüne kaydedildi"
        : "Video indirildi"));
  } catch (e) {
    (console.warn("WebM", e), (byId("videoStatus").textContent = "Video kaydedilemedi"));
  } finally {
    (We?.suspend(),
      byId("film").classList.remove("recording"),
      (byId("exitFilm").textContent = "Kapat ×"),
      (byId("exitFilm").disabled = byId("export").disabled = !1));
  }
}
function advanceReplay(s) {
  const A = (en.length - 1) / en.rate,
    e = ht ? 0 : Math.min(0.15, s) * Ba;
  Wt += e;
  const t = !ht && Wt >= A;
  (t && (En ? (Wt = A) : Wf()), ht || (byId("scrub").value = (1e3 * Wt) / A), Qf(en, Wt, an));
  const n = Yn ? $r[Yn - 1] : [2, 3, 4, 0][Math.min(3, Math.floor((Wt / A) * 4))];
  (renderer.camera(n, Wt),
    renderer.draw(an[0], "film", e, Jo),
    ht || Lf?.(an[0], en.info.id, !Ps),
    En?.frame(s),
    t && En && Vf());
}
let bs = 0;
