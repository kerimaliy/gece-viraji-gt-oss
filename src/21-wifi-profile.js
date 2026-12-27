// Local-only by default. A personal backup contains no addresses, room codes or career data.
function wifiWallet() {
  try {
    const w = JSON.parse(getSetting("gv-lan-wallet", "null"));
    if (w && Number.isSafeInteger(w.coins) && w.coins >= 0 && Array.isArray(w.results)) return w;
  } catch {}
  return { coins: 0, results: [] };
}
function wifiAward(round, place, club = false) {
  const w = wifiWallet();
  if (!place || w.results.some((r) => r.id === round)) return 0;
  const earned = [0, 120, 80, 50, 30][place] ?? 15;
  w.coins += earned;
  if (club) {
    const week = cityWeek();
    w.season = { week, points: (w.season?.week === week ? w.season.points : 0) + clubPoints(place) };
  }
  w.results.unshift({ id: round, place });
  w.results.length = Math.min(128, w.results.length);
  saveSetting("gv-lan-wallet", JSON.stringify(w));
  return earned;
}
function wifiAccount(screen, status) {
  const el = (id) => byId("lan" + id);
  const balance = () => setBalance(wifiWallet());
  function setBalance(w) {
    const wins = w.results.filter((r) => r.place === 1).length;
    updateLabel(
      el("Balance"),
      w.coins + " Wi-Fi TL · Son " + w.results.length + " yarışta " + wins + " galibiyet",
    );
  }
  let confirmed = "",
    busy = false;
  function confirmChoice(action, label) {
    if (confirmed === action) {
      confirmed = "";
      return true;
    }
    confirmed = action;
    status(label + " Onaylamak için tekrar dokun.");
    return false;
  }
  const reveal = (show) => {
    el("Key").type = show ? "text" : "password";
    updateLabel(el("Reveal"), show ? "Gizle" : "Göster");
  };
  el("Reveal").onclick = () => reveal(el("Key").type === "password");
  el("Panel").addEventListener("close", () => {
    el("Key").value = "";
    reveal(false);
  });
  el("Profile").onclick = () => {
    reveal(false);
    if (el("Host").disabled) return;
    screen("Account");
    balance();
    confirmed = "";
    status("Bulut kapalı. Yalnızca kendi sunucuna isteğinle bağlanır.");
  };
  el("Back").onclick = () => {
    if (!busy) {
      screen("Setup");
      el("Key").value = "";
      status("");
    }
  };
  el("Clear").onclick = () => {
    if (busy || !confirmChoice("clear", "Bu cihazdaki Wi-Fi hesabı silinecek.")) return;
    for (const key of ["name", "wallet"]) localStorage.removeItem(ossStorageKey("gv-lan-" + key));
    el("Name").value = el("Key").value = "";
    balance();
    status("Yerel Wi-Fi hesabı silindi.");
  };
  async function sync(method) {
    if (busy) return;
    let url;
    try {
      url = new URL(el("Vault").value);
    } catch {
      return status("Önce kendi HTTPS kasa adresini gir.");
    }
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      url.pathname !== "/" ||
      !crypto.subtle
    )
      return status("Güvenli HTTPS alan adı gerekli.");
    const secret = el("Key").value.trim();
    if (!secret && method === "PUT") {
      el("Key").value = wifiToken();
      reveal(true);
      el("Key").select();
      status("Yeni anahtar seçildi. Güvenle sakla ve Yedekle’ye tekrar dokun.");
      return;
    }
    if (!/^[a-f0-9]{32}$/.test(secret)) return status("32 haneli özel kayıt anahtarı gerekli.");
    const encoder = new TextEncoder(),
      subtle = crypto.subtle;
    busy = true;
    try {
      const digest = async (prefix) =>
        new Uint8Array(await subtle.digest("SHA-256", encoder.encode(prefix + secret)));
      const id = Array.from(await digest("slot:"), (b) => b.toString(16).padStart(2, "0")).join("");
      const key = await subtle.importKey("raw", await digest("key:"), "AES-GCM", false, ["encrypt", "decrypt"]);
      const endpoint = url.origin + "/save/" + id;
      const request = (method, opts = {}) =>
        fetch(endpoint, {
          method,
          cache: "no-store",
          credentials: "omit",
          redirect: "error",
          referrerPolicy: "no-referrer",
          signal: AbortSignal.timeout(8000),
          ...opts,
        });
      const previous = await request("GET");
      if (!previous.ok && previous.status !== 404) throw Error();
      const version = previous.headers.get("etag");
      if (previous.ok && !version) throw Error();
      const headers = version ? { "If-Match": version } : { "If-None-Match": "*" };
      if (method === "GET") {
        if (!previous.ok) return status("Bu anahtarda yedek yok.");
        const body = await previous.text();
        if (body.length > 20000) throw Error();
        const bytes = unpack(body);
        const raw = await subtle.decrypt({ name: "AES-GCM", iv: bytes.slice(0, 12) }, key, bytes.slice(12));
        const { name, w } = JSON.parse(new TextDecoder().decode(raw));
        if (
          !Number.isSafeInteger(w.coins) ||
          w.coins < 0 ||
          !Array.isArray(w.results) ||
          w.results.length > 128 ||
          typeof name !== "string" ||
          name.length > 14
        )
          throw Error();
        if (
          !confirmChoice(
            endpoint + method + version,
            "Yedek " + w.coins + " TL. Yerel " + wifiWallet().coins + " TL değişecek.",
          )
        )
          return;
        saveSetting("gv-lan-wallet", JSON.stringify(w));
        el("Name").value = name;
        saveSetting("gv-lan-name", name);
        balance();
      } else {
        if (method === "DELETE" && !version) return status("Silinecek kayıt yok.");
        if (
          version &&
          !confirmChoice(
            endpoint + method + version,
            method === "DELETE" ? "Yedek silinecek." : "Mevcut yedeğin üzerine yazılacak.",
          )
        )
          return;
        let body;
        if (method === "PUT") {
          const iv = crypto.getRandomValues(new Uint8Array(12));
          const raw = encoder.encode(JSON.stringify({ name: el("Name").value, w: wifiWallet() }));
          const cipher = await subtle.encrypt({ name: "AES-GCM", iv }, key, raw);
          body = btoa(String.fromCharCode(...iv, ...new Uint8Array(cipher)));
        }
        const res = await request(method, { headers, body });
        if (res.status === 412) return status("Yedek başka cihazda değişti. Tekrar kontrol et.");
        if (!res.ok) throw Error();
      }
      status(
        method === "GET"
          ? "Yedek geri yüklendi."
          : method === "PUT"
            ? "Şifreli yedek kaydedildi."
            : "Yedek silindi.",
      );
    } catch {
      status("Kasa işlemi başarısız. Adresi, sertifikayı ve anahtarı kontrol et.");
    } finally {
      busy = false;
    }
  }
  el("Push").onclick = () => sync("PUT");
  el("Pull").onclick = () => sync("GET");
  el("Erase").onclick = () => sync("DELETE");
}
