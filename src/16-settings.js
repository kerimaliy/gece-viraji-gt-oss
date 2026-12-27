const ossStorageKey = s => "gv-oss3d:" + s;
const byId = (s) => document.getElementById(s);
function getSetting(s, A) {
  try {
    return localStorage.getItem(ossStorageKey(s)) ?? A;
  } catch {
    return A;
  }
}
function saveSetting(s, A) {
  try {
    localStorage.setItem(ossStorageKey(s), A);
  } catch {}
}
function bf(s, A, e) {
  const t = byId(s);
  if (e)
    for (const a of e) {
      const g = document.createElement("button");
      ((g.textContent = a), t.append(g));
    }
  const n = Array.from(t.children);
  return (
    n.forEach((a, g) => (a.onclick = () => A(g))),
    (a) => n.forEach((g, i) => g.setAttribute("aria-pressed", i === a))
  );
}
function bindChoices(s, A, e, t = 0) {
  let n = Number(getSetting(A, t));
  byId(s).children[n] || (n = t);
  const a = bf(s, (g) => {
    (saveSetting(A, g), a((n = g)), e(g));
  });
  return (a(n), () => n);
}
function Xa(s, A, e = !0) {
  const t = byId(s);
  ((t.checked = getSetting("gv-" + s, Number(e).toString()) === "1"),
    (t.onchange = () => {
      (saveSetting("gv-" + s, Number(t.checked)), A?.());
    }));
}
function mg(s, A, e, t, n = 100) {
  const a = byId(s);
  ((a.value = getSetting(e, n)),
    (a.oninput = () => {
      ((byId(A).textContent = "%" + a.value), saveSetting(e, a.value), t(a.valueAsNumber / 100));
    }),
    a.oninput());
}
