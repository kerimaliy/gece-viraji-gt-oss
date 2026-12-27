function layoutEditor(s, A, e, t) {
  const n = byId("padSetup"),
    a = [...s.children],
    g = byId("bindings"),
    i = byId("zoomPad");
  let r,
    f,
    I,
    C,
    o,
    c = {};
  try {
    c = JSON.parse(getSetting("gv-controls", "{}")) || {};
  } catch {}
  const l = { ...MC },
    v = Object.keys(l);
  // Keep existing six-key layouts, including bindings already using Q or E.
  if (c.keys && typeof c.keys === "object") {
    for (const k of ["down", "up"])
      c.keys[k] ??= [l[k], "KeyZ", "KeyX", "KeyR", "KeyT", "KeyF", "KeyG", "KeyB"].find(
        (code) => !Object.values(c.keys).includes(code),
      );
  }
  v.every((y) => PC.test(c.keys?.[y])) &&
    new Set(v.map((y) => c.keys[y])).size === v.length &&
    Object.assign(l, c.keys);
  const w = () => "gv-layout-" + document.body.dataset.steer + (padBank() ? "-"+padBank() : "");
  function B() {
    try {
      const y = JSON.parse(getSetting(w(), "{}"));
      if (y && typeof y == "object" && !Array.isArray(y)) {
        if (!y.lever && (y.up || y.down)) {
          const top = y.down || y.up,
            bottom = y.up || y.down;
          y.lever = {
            aspect: top.aspect,
            x: (top.x + bottom.x) / 2,
            y: (top.y + bottom.y) / 2,
            z: (top.z + bottom.z) / 2,
          };
        }
        return y;
      }
    } catch {}
    return {};
  }
  function z() {
    ((byId("lockAngle").value = c.angle ?? 110),
      (byId("lockValue").textContent = "±" + byId("lockAngle").value + "°"),
      (byId("stickGas").checked = c.stick !== !1),
      (byId("startCount").checked = getSetting("gv-startCount", "1") === "1"),
      p());
  }
  function p() {
    v.forEach((y, V) => {
      const R = g.children[V];
      ((R.lastChild.textContent = I === y ? "…" : Gp(l[y])), R.setAttribute("aria-pressed", I === y));
    });
  }
  for (const y of v) {
    const V = document.createElement("button");
    (V.append(EC[y], document.createElement("kbd")),
      (V.onclick = () => {
        ((I = I === y ? null : y), (byId("keyHint").textContent = _i), p());
      }),
      g.append(V));
  }
  n.onkeydown = (y) => {
    if (!(!I || y.altKey || y.ctrlKey || y.metaKey)) {
      if ((y.preventDefault(), y.code !== "Escape")) {
        if (!PC.test(y.code)) {
          byId("keyHint").textContent = "Harf, sayı, Shift veya boşluk tuşunu seç.";
          return;
        }
        const V = v.find((R) => l[R] === y.code);
        (V && (l[V] = l[I]), (l[I] = y.code));
      }
      ((I = null), (byId("keyHint").textContent = _i), p());
    }
  };
  const d = () => a.filter((y) => y.offsetWidth);
  function M(y, V) {
    (y.style.removeProperty("--posX"), y.style.removeProperty("--posY"));
    const R = Number.isFinite(V?.z) ? xe(V.z, 0.75, 1.35) : 1;
    if ((y.style.setProperty("--zoom", R), !V || !y.offsetWidth)) return;
    const F = y.getBoundingClientRect(),
      O = F.x + F.width / 2,
      $ = F.y + F.height / 2,
      AA = V.x < 0.5 ? 0 : 1,
      fA =
        Number.isFinite(V.aspect) && Math.abs(V.x - AA) < 0.32 && Ct(y) !== "stick"
          ? AA * innerWidth + (V.x - AA) * V.aspect * innerHeight
          : V.x * innerWidth,
      QA = xe(Number.isFinite(fA) ? fA : O, F.width / 2, innerWidth - F.width / 2),
      NA = xe(
        Number.isFinite(V.y) ? V.y * innerHeight : $,
        innerHeight * 0.26 + F.height / 2,
        innerHeight - F.height / 2,
      );
    (y.style.setProperty("--posX", QA - O + "px"), y.style.setProperty("--posY", NA - $ + "px"));
  }
  function Q() {
    const y = n.open ? o : B();
    // Measure the saved button even during the countdown.
    const boost = byId("nitro"), hidden = boost.hidden;
    boost.toggleAttribute("data-placed", !!y.nitro);
    boost.hidden = false;
    for (const V of a) M(V, y[Ct(V)]);
    if (!n.open && Object.keys(y).length && E()) for (const V of a) M(V, null);
    boost.hidden = hidden;
  }
  function m(y) {
    (r?.classList.remove("picked"),
      (r = y),
      y.classList.add("picked"),
      (byId("padName").textContent = EC[Ct(y)]),
      (i.value = 100 * (o[Ct(y)]?.z || 1)),
      (byId("padValue").textContent = "%" + i.value));
  }
  function N(y) {
    const V = y.getBoundingClientRect();
    return {
      aspect: innerWidth / innerHeight,
      x: (V.x + V.width / 2) / innerWidth,
      y: (V.y + V.height / 2) / innerHeight,
      z: o[Ct(y)]?.z || 1,
    };
  }
  function P(y, V) {
    (M(y, V), (o[Ct(y)] = N(y)), (o[Ct(y)].z = xe(V.z, 0.75, 1.35)));
  }
  function E() {
    const y = d().map((V) => V.getBoundingClientRect());
    return y.some((V, R) =>
      y
        .slice(R + 1)
        .some(
          (F) =>
            Math.min(V.right, F.right) - Math.max(V.x, F.x) > 1 &&
            Math.min(V.bottom, F.bottom) - Math.max(V.y, F.y) > 1,
        ),
    );
  }
  function h() {
    const y = E();
    ((byId("layoutHint").textContent = y
      ? "Tuşlar çakışıyor. Kaydetmeden önce ayır."
      : C
        ? "Gaz, fren ve direksiyonu birlikte dene."
        : Op),
      (byId("applyLayout").disabled = y));
  }
  (n.addEventListener(
    "pointerdown",
    (y) => {
      const V = y.target.closest("#pads > *");
      if (!V || C || (y.stopPropagation(), f)) return;
      m(V);
      const { x: R, y: F, z: O } = N(V);
      ((f = { dx: R * innerWidth - y.clientX, dy: F * innerHeight - y.clientY, z: O, pointer: y.pointerId }),
        n.setPointerCapture(y.pointerId));
    },
    !0,
  ),
    (n.onpointermove = (y) => {
      f?.pointer === y.pointerId &&
        (P(r, { x: (y.clientX + f.dx) / innerWidth, y: (y.clientY + f.dy) / innerHeight, z: f.z }), h());
    }),
    (n.onlostpointercapture =
      n.onpointercancel =
      n.onpointerup =
        (y) => {
          f?.pointer === y.pointerId && (f = null);
        }),
    (i.oninput = () => {
      (P(r, { ...N(r), z: i.valueAsNumber / 100 }), (byId("padValue").textContent = "%" + i.value), h());
    }),
    (byId("lockAngle").oninput = () => {
      byId("lockValue").textContent = "±" + byId("lockAngle").value + "°";
    }),
    (byId("mirror").onclick = () => {
      const y = d(),
        V = new Map(y.map((R) => [Ct(R), N(R)]));
      for (const R of y) {
        const F = V.get(Ct(R)),
          O = Ct(R) === "left" ? "right" : Ct(R) === "right" ? "left" : Ct(R);
        P(R, { ...F, x: 1 - V.get(O).x });
      }
      h();
    }));
  function S(y) {
    (A(),
      y && t(),
      (C = y),
      (f = null),
      n.classList.toggle("testing", y),
      (byId("tryPads").textContent = y ? "Düzenle" : "Dene"),
      (i.disabled = byId("mirror").disabled = y),
      h());
  }
  byId("tryPads").onclick = () => S(!C);
  function X(y) {
    ((I = null),
      p(),
      byId("layoutTab").setAttribute("aria-pressed", y),
      byId("keysTab").setAttribute("aria-pressed", !y),
      (byId("keyTools").hidden = y),
      (byId("keyHint").textContent = _i),
      (s.hidden = byId("padTools").hidden = byId("layoutHint").hidden = !y),
      S(!1),
      y && (Q(), m(d()[0]), h()));
  }
  ((byId("layoutTab").onclick = () => X(!0)),
    (byId("keysTab").onclick = () => X(!1)),
    (byId("resetLayout").onclick = () => {
      byId("keyTools").hidden
        ? ((o = {}), X(!0))
        : (Object.assign(l, MC),
          (byId("lockAngle").value = 110),
          byId("lockAngle").oninput(),
          (byId("stickGas").checked = byId("startCount").checked = !0),
          X(!1));
    }));
  let J;
  return (
    (byId("editControls").onclick = () => {
      ((J = { ...l }), (o = B()), (byId("nitro").hidden = false), n.append(s), n.showModal(), X(!0));
    }),
    (byId("applyLayout").onclick = () => {
      (s.hidden && X(!0),
        !E() &&
          ((c = { angle: byId("lockAngle").valueAsNumber, stick: byId("stickGas").checked, keys: { ...l } }),
          saveSetting("gv-controls", JSON.stringify(c)),
          saveSetting("gv-startCount", Number(byId("startCount").checked)),
          saveSetting(w(), JSON.stringify(o)),
          (J = { ...l }),
          n.close()));
    }),
    (byId("discard").onclick = () => n.close()),
    (n.onclose = () => {
      (Object.assign(l, J), r.classList.remove("picked"), (s.hidden = !1), byId("testPad").append(s), z(), e());
    }),
    window.addEventListener("resize", () => {
      ((n.open || document.body.dataset.mode === "play") && Q(), n.open && h());
    }),
    z(),
    { keys: l, placePads: Q }
  );
}
function steeringCurve(s, A, e, t) {
  const n = xe((Math.abs(s) - e) / (1 - e), 0, 1),
    a = A === 0 ? n * (0.54 + 0.46 * n * n) : A === 1 ? n : n * (1.48 - 0.48 * n);
  return Math.sign(s) * Math.min(1, a * t);
}
function createControls(s, A) {
  const e = new Map(),
    t = new Set(),
    n = {},
    a = Array.from(document.querySelectorAll("[data-control]")),
    g = byId("steering"),
    i = byId("pads"),
    r = byId("roundWheel"),
    I = byId("steer").querySelector("i"),
    C = byId("stick"),
    o = [
      "Çubuğa dokun ve yatay kaydır. Bıraktığında direksiyon ortalanır.",
      "Çemberi kenarından tutup döndür. Yeniden tutarken açı sıçramaz.",
      "Dönmek için basılı tut. Daha az kırmak için parmağını yukarı kaydır.",
      "Telefonu yatay tut ve yana eğ. Düz konumu değiştirmek için Ortala’ya dokun.",
      "Sol altta dokunduğun yer merkez olur. Parmağını sağa veya sola çek.",
    ];
  let c = 0,
    l = null,
    v = null,
    w = 1,
    B = 0,
    z = -100;
  const p = getSetting("gv-sensitivity", null) !== null && getSetting("gv-dead", null) === null,
    d = bindChoices("response", "gv-curve", h, p ? 1 : 0);
  saveSetting("gv-curve", d());
  const M = bindChoices("steerTypes", "gv-steer", y),
    { keys: Q, placePads: m } = layoutEditor(i, X, y, S),
    N = () => byId("lockAngle").valueAsNumber;
  function P(O = !1) {
    !byId("haptics").checked ||
      (!O && performance.now() - z < 85) ||
      ((z = performance.now()), window.GV?.pulse ? window.GV.pulse() : navigator.vibrate?.(10));
  }
  const E = (O, $) => t.has(Q[O]) || t.has("Arrow" + $);

  let axis = 0,
    trigger = 0,
    hand = false,
    buttons = 0,
    padIndex = -1;
  function pollPad(mode) {
    let pad;
    try {
      const pads = navigator.getGamepads?.();
      if (pads)
        for (const candidate of pads) {
          if (candidate?.connected && candidate.mapping === "standard") {
            pad = candidate;
            break;
          }
        }
    } catch {
      /* Embedded browsers can deny Gamepad access. Clear stale input below. */
    }
    if (!pad && padIndex < 0) return;
    const id = pad?.index ?? -1;
    const pressed = (i) => pad?.buttons[i]?.pressed;
    const flags =
      Number(!!pressed(4)) |
      (Number(!!pressed(5)) * 2) |
      (Number(!!pressed(9)) * 4) |
      (Number(!!pressed(3)) * 8) |
      (Number(!!pressed(0)) * 16) | (Number(!!pressed(2))*32);
    const edge = id === padIndex ? flags & ~buttons : 0;
    buttons = flags;
    padIndex = id;
    const driving = mode === "play" && !!pad;
    const x = driving ? Number(pressed(15) || false) - Number(pressed(14) || false) || pad.axes[0] || 0 : 0;
    const steer = Math.sign(x) * Math.max(0, (Math.abs(x) - 0.12) / 0.88);
    const pedal = driving ? (pad.buttons[7]?.value || 0) - (pad.buttons[6]?.value || 0) : 0;
    const brake = driving && !!(pressed(0) || pressed(1));
    if (axis !== steer || trigger !== pedal || hand !== brake) {
      axis = steer;
      trigger = pedal;
      hand = brake;
      h();
    }
    if (!edge || document.hidden || document.querySelector("dialog[open]")) return;
    if (driving) {
      if (edge & 4) return s();
      if (edge & 1) shiftBy(-1);
      if (edge & 2) shiftBy(1);
      if (edge & 8) A();
      if (edge & 32) fireNitro();
    } else if (edge & 20 && ["menu", "pause", "end"].includes(mode)) startGame();
  }
  function h() {
    const O = n.hand;
    let foot = 0;
    ((n.pedal = trigger),
      (n.gas = E("gas", "Up")),
      (n.brake = E("brake", "Down")),
      (n.hand = hand || t.has(Q.hand)),
      (n.left = n.right = n.wheel = n.slider = n.stick = !1));
    let $ = Number(E("right", "Right")) - Number(E("left", "Left"));
    if (!$) $ = axis;
    M() === 3 && !$ && ($ = c);
    for (const { name: fA, value: QA, pedal: U } of e.values())
      if ((fA === "gas" || fA === "brake") && U !== undefined) {
        if (fA === "brake" || foot >= 0) foot = U;
      } else
        ((n[fA === "turn" ? "slider" : fA] = !0),
          (fA === "turn" || fA === "wheel" || fA === "stick") && ($ = QA),
          fA === "stick" && (n.pedal = U),
          fA === "left" && ($ -= QA),
          fA === "right" && ($ += QA));
    if (foot) n.pedal = foot;
    if (n.pedal && pedalCurve()!==1) n.pedal=steeringCurve(n.pedal,pedalCurve(),0,1);
    const AA = steeringCurve($, d(), B, w);
    if ((e.size && ((!O && n.hand) || (Math.abs(AA) === 1 && Math.abs(n.turn) < 1)) && P(), M() === 4)) {
      const fA = Math.max(1, Math.hypot($, n.pedal));
      (i.style.setProperty("--sx", $ / fA), i.style.setProperty("--sy", n.pedal / fA));
    }
    const oA = (n.wheel ? $ : AA) * N();
    ((r.style.transform = "rotate(" + oA + "deg)"),
      (AA !== n.turn || g.open) &&
        ((n.turn = AA),
        (I.style.left = 50 + AA * 35 + "%"),
        i.style.setProperty("--turn", AA),
        g.open &&
          ((byId("testAngle").value = Math.round(oA) + "°"), byId("travel").style.setProperty("--turn", AA))));
    for (const fA of a) {
      const QA = fA.dataset.control;
      fA.classList.toggle(
        "held",
        !!n[QA === "turn" ? "slider" : QA] || (QA === "gas" && n.pedal > 0) || (QA === "brake" && n.pedal < 0),
      );
    }
  }
  const padToggle = byId("padToggle");
  function showPads(visible) {
    byId("hud").toggleAttribute("data-pads-hidden", !visible);
    padToggle.setAttribute("aria-expanded", visible);
    padToggle.textContent = padToggle.title = visible ? "Tuşları gizle" : "Tuşları göster";
    padToggle.setAttribute("aria-label", padToggle.title);
  }
  showPads(getSetting("gv-pads", matchMedia("(pointer: coarse), (hover: none)").matches ? "1" : "0") !== "0");
  padToggle.onclick = () => {
    const visible = padToggle.getAttribute("aria-expanded") !== "true";
    if (!visible) {
      // Drop only screen contacts. Keyboard, tilt and gamepad stay live.
      releaseLever();
      e.clear();
      h();
    }
    showPads(visible);
    saveSetting("gv-pads", visible ? "1" : "0");
  };
  function S() {
    M() === 3 && window.GV?.setTilt?.(!0);
  }
  function X() {
    releaseLever();
    (window.GV?.setTilt?.(!1),
      t.clear(),
      e.clear(),
      (axis = trigger = 0),
      (hand = false),
      (v = l = null),
      (c = 0),
      h());
  }
  function J(O) {
    if (M() !== 3 || !Number.isFinite(O) || (!g.open && document.body.dataset.mode !== "play")) return;
    ((v = O), (l ??= v));
    const $ = (ka(((v - l) * Math.PI) / 180) * 180) / Math.PI;
    ((c = Math.sign($) * xe((Math.abs($) - 2) / 27, 0, 1)),
      byId("tiltInfo").textContent !== "Eğerek sür" && (byId("tiltInfo").textContent = "Eğerek sür"),
      h());
  }
  ((window.gvTilt = J),
    window.addEventListener("deviceorientation", (O) => {
      !window.GV && O.beta != null && J(O.beta * (screen.orientation?.angle === 270 ? -1 : 1));
    }),
    (byId("calibrate").onclick = () => {
      ((l = v), (c = 0), h());
    }));
  function y() {
    ((document.body.dataset.steer = M()),
      i.classList.toggle("analog", byId("stickGas").checked),
      (byId("steerHint").textContent =
        M() === 4 && byId("stickGas").checked
          ? "Yukarı gaz, aşağı fren. Çapraz kaydırarak aynı anda yön ver."
          : o[M()]),
      (byId("tiltInfo").textContent = "Sensör bekleniyor"),
      X(),
      g.open && S());
  }
  (y(),
    mg("sensitivity", "sValue", "gv-sensitivity", (O) => {
      ((w = O), h());
    }),
    mg(
      "dead",
      "deadValue",
      "gv-dead",
      (O) => {
        ((B = O), h());
      },
      p ? 0 : 3,
    ),
    mg("padSize", "sizeValue", "gv-size", (O) => {
      (i.style.setProperty("--scale", O), R());
    }),
    Xa("haptics", () => P()),
    (byId("haptics").disabled = !(window.GV?.pulse || navigator.vibrate)),
    (byId("resetSteer").onclick = () => {
      byId("response").children[0].click();
      for (const [O, $] of Object.entries({ dead: 3, sensitivity: 100, padSize: 100 }))
        ((byId(O).value = $), byId(O).oninput());
      (byId("haptics").checked || byId("haptics").click(), y());
    }),
    (byId("controls").onclick = () => {
      (byId("testPad").append(i),
        g.showModal(),
        (byId("testAngle").value = "0°"),
        byId("travel").style.setProperty("--turn", 0),
        y());
    }),
    (g.onclose = () => {
      // The dialog close event is queued. A quick start can place the pads
      // before they have moved out of the hidden settings preview.
      byId("hud").append(i);
      X();
      if (document.body.dataset.mode === "play") {
        m();
        S();
      }
    }),
    window.addEventListener("focus", () => {
      g.open && S();
    }));
  function V(O, { clientX: $, clientY: AA }) {
    const { name: oA, rect: fA } = O;
    if ((oA === "gas" || oA === "brake") && byId("pedals").checked) {
      O.pedal = (oA === "gas" ? 1 : -1) * xe(1 - (AA - O.y) / O.travel, 0, 1);
    }
    if (oA === "wheel") {
      const QA = $ - fA.x - fA.width / 2,
        NA = fA.y + fA.height / 2 - AA;
      if (QA * QA + NA * NA < 0.026 * fA.width * fA.width) O.start = null;
      else {
        const U = Math.atan2(QA, NA);
        ((O.value = xe(O.value + (ka(U - (O.start ?? U)) * 180) / (Math.PI * N()), -1, 1)), (O.start = U));
      }
    } else if (oA === "stick") {
      const QA = (O.y - AA) / O.range;
      ((O.pedal = byId("stickGas").checked ? Math.sign(QA) * xe((Math.abs(QA) - 0.18) / 0.82, 0, 1) : 0),
        (O.value = xe(($ - O.x) / O.range, -1, 1)));
    } else
      oA === "left" || oA === "right"
        ? (O.value = xe(1 + (AA - O.y) / fA.height, 0.15, 1))
        : oA === "turn" && (O.value = xe((($ - fA.left) / fA.width - 0.5) / 0.35, -1, 1));
  }
  function R() {
    for (const O of e.values()) O.rect = O.pad.getBoundingClientRect();
  }
  window.addEventListener("resize", R);
  function F(O) {
    e.delete(O.pointerId) && h();
  }
  for (const O of a) {
    const $ = O.dataset.control;
    ((O.onpointerdown = (AA) => {
      for(const active of e.values()) if(active.name===$)return;
      O.setPointerCapture(AA.pointerId);
      const fA = O.getBoundingClientRect(),
        QA = {
          name: $,
          pad: O,
          rect: fA,
          x: AA.clientX,
          y: AA.clientY,
          value: 0,
          travel: fA.height,
        };
      if ($ === "wheel") {
        const NA = new DOMMatrixReadOnly(getComputedStyle(r).transform);
        QA.value = xe((Math.atan2(NA.b, NA.a) * 180) / (Math.PI * N()), -1, 1);
      }
      if ($ === "stick") {
        const NA = fA.width / O.offsetWidth;
        ((QA.range = C.offsetWidth * NA * 0.44),
          (C.style.left = (QA.x - fA.x) / NA + "px"),
          (C.style.top = (QA.y - fA.y) / NA + "px"));
      }
      (e.set(AA.pointerId, QA), V(QA, AA), h());
    }),
      (O.onpointermove = (AA) => {
        const oA = e.get(AA.pointerId);
        if (!oA) return;
        if (["gas", "brake", "hand"].includes($)) {
          const dest = document.elementFromPoint(AA.clientX, AA.clientY)?.closest("[data-control]");
          const key = dest?.dataset.control;
          // One contact owns one pedal. Independent contacts may still chord.
          if (key !== oA.name && ["gas", "brake", "hand"].includes(key)) {
            oA.name = key;
            oA.pad = dest;
            oA.rect = oA.pad.getBoundingClientRect();
            oA.y = AA.clientY;
            oA.travel = oA.rect.height;
            oA.pedal = undefined;
          }
        }
        const fA = $ === "wheel" && AA.getCoalescedEvents?.();
        if (fA?.length) for (const QA of fA) V(oA, QA);
        else V(oA, AA);
        h();
      }),
      (O.onlostpointercapture = O.onpointercancel = O.onpointerup = F));
  }
  return (
    (window.oncontextmenu = (O) => O.preventDefault()),
    (window.onkeydown = (O) => {
      if (
        !(
          byId("padSetup").open ||
          O.ctrlKey ||
          O.altKey ||
          O.metaKey ||
          O.repeat ||
          (!g.open && document.body.dataset.mode !== "play")
        ) &&
        !(
          g.open &&
          (O.target.tagName === "INPUT" || !["ArrowLeft", "ArrowRight", Q.left, Q.right].includes(O.code))
        )
      ) {
        if (player.dynamics?.manual && (O.code === Q.down || O.code === Q.up))
          return shiftBy(O.code === Q.down ? -1 : 1);
        if (O.code === "Escape") return s();
        if(O.code==="KeyN" && !O.repeat && !Object.values(Q).includes(O.code)) return fireNitro();
        if (!(!Object.values(Q).includes(O.code) && !O.code.startsWith("Arrow"))) {
          if ((O.preventDefault(), O.code === Q.camera)) return A();
          (t.add(O.code), h());
        }
      }
    }),
    (window.onkeyup = (O) => {
      t.delete(O.code) && h();
    }),
    { pollPad, input: n, reset: X, enableTilt: S, pulse: P, placePads: m }
  );
}
