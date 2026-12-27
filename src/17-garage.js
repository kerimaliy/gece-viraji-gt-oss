const zC = [
    "#fc7604",
    "#ffd130",
    "#f1343a",
    "#a11243",
    "#c447d4",
    "#7767fb",
    "#1165ec",
    "#0cb9bd",
    "#67d544",
    "#c0c7dc",
    "#ffffff",
    "#19192a",
  ],
  Zp = [
    ["coat", "Boya", "Metalik|Mat|Krom"],
    ["light", "Neon", "Kapalı|Buz mavisi|Pembe|Limon|Mor|Kehribar"],
    ["rims", "Jant", "Grafit • 10|Bronz • 5|Gümüş • 15"],
  ],
  Jp = [
    ["wing", "Kanat", "Düz|GT|Çift kat"],
    ["kit", "Tampon", "Standart|Yarış kiti"],
    ["exhaust", "Egzoz", "Dörtlü|İkili|Merkez"],
    ["stance", "Süspansiyon", "Alçak|Standart|Yüksek"],
    ["camber", "Kamber", "0°|−3°|−6°"],
  ];
function createGarage(s, A, e, t) {
  let n, a, g;
  const i = byId("options"),
    r = document.createElement("div");
  r.id = "swatches";
  function f(d, M) {
    ((a[d] = M), B());
  }
  for (const d of zC) {
    const M = document.createElement("button");
    ((M.style.background = d),
      M.setAttribute("aria-label", d),
      (M.onclick = () => f("color", d)),
      r.append(M));
  }
  function I(d, M) {
    const Q = document.createElement("label");
    return ((Q.className = "field"), Q.append(d, M), Q);
  }
  const C = new Map();
  function o([d, M, Q]) {
    const m = document.createElement("div"),
      N = document.createElement("div");
    ((m.className = "parts"),
      (N.id = "part-" + d),
      N.setAttribute("role", "group"),
      N.setAttribute("aria-label", M));
    const P = document.createElement("span");
    m.append(P, N);
    const E = Q.split("|").map((h, S) => {
      const X = document.createElement("button");
      return (
        X.setAttribute("aria-label", h),
        d === "light"
          ? S
            ? X.style.setProperty(
                "--bulb",
                "#" + ni[S].toString(16).padStart(6, "0"),
              )
            : (X.textContent = "×")
          : (X.textContent = h),
        (X.onclick = () => {
          a[d] !== S && f(d, S);
        }),
        N.append(X),
        X
      );
    });
    return (
      C.set(d, (h) => {
        ((P.textContent = d === "light" ? M + " · " + E[h].ariaLabel : M),
          E.forEach((S, X) => S.setAttribute("aria-pressed", X === h)));
      }),
      m
    );
  }
  const c = DC.map((d, M) => {
      const Q = document.createElement("button");
      return (
        (Q.onclick = () => {
          purchase(s, n, M) && B();
        }),
        I(d, Q)
      );
    }),
    l = [
      [r, ...Zp.map(o)],
      Jp.map(o),
      [o(["drive", "Çekiş", "Seri|FWD|RWD|AWD"]), ...c],
    ],
    v = bf("sections", w);
  function w(d) {
    (v(d), i.replaceChildren(...l[d]), (i.scrollTop = 0));
  }
  const plate = byId("plate");
  byId("editPlate").onclick = () => {
    plate.value = a.plate || plateDefaults[n];
    byId("plateForm").showModal();
    plate.select();
  };
  byId("plateSave").onsubmit = (event) => {
    event.preventDefault();
    const text = plate.value.trim().toUpperCase().replace(/ +/g, " ");
    if (!/^[A-Z0-9 ]{1,10}$/.test(text)) return plate.focus();
    a.plate = text;
    B();
    byId("plateForm").close();
  };
  function B() {
    const d = !!s.garage[n],
      M = cars[n];
    ((byId("model").textContent = M.name),
      (byId("type").textContent =
        `${M.style} · ${garageOrder.indexOf(n) + 1}/${cars.length}`),
      (byId("funds").textContent = s.cash.toLocaleString("tr-TR") + " TL"),
      (byId("buy").disabled = !d && s.cash < M.price),
      (byId("buy").textContent = d
        ? "Aracı seç"
        : (byId("buy").disabled ? "Yetersiz • " : "Satın al • ") +
          M.price.toLocaleString("tr-TR") +
          " TL"));
    byId("editPlate").textContent = "Plaka · " + (a.plate || plateDefaults[n]);
    const {
      top: Q,
      power: m,
      grip: N,
    } = tunedProfile(handlingProfiles[0], n, a, byId("classic").checked);
    byId("meters").innerHTML = [
      ["Hız", Q / 66],
      ["Güç", m / 28],
      ["Tutuş", N / 10],
    ]
      .map(
        ([P, E]) =>
          `<span>${P}<i style="--amt:${Math.min(100, Math.round(E * 100))}%"></i></span>`,
      )
      .join("");
    for (const [P, E] of C) E(a[P] ?? 0);
    (Array.from(r.children).forEach((P, E) =>
      P.setAttribute("aria-pressed", a.color === zC[E]),
    ),
      c.forEach((P, E) => {
        const h = a.levels[E],
          S = zo(h, n),
          X = P.lastChild;
        ((P.firstChild.data = `${DC[E]} · ${h}/3`),
          (X.textContent = d
            ? h === 3
              ? "Maksimum"
              : "+ " + S + " TL"
            : "Kilitli"),
          (X.disabled = !d || h === 3 || s.cash < S));
      }),
      A.vehicle(n, a),
      d && e());
  }
  function z(d) {
    shiftLabel(byId("model"), d === garageOrder[(garageOrder.indexOf(n) + 1) % cars.length] ? 1 : -1);
    ((n = (d + cars.length) % cars.length),
      (a = s.garage[n] || stockSpec(n)),
      B(),
      A.orbit());
  }
  ((byId("prevCar").onclick = () =>
    z(garageOrder[(garageOrder.indexOf(n) + cars.length - 1) % cars.length])),
    (byId("nextCar").onclick = () =>
      z(garageOrder[(garageOrder.indexOf(n) + 1) % cars.length])),
    (byId("buy").onclick = () => {
      purchase(s, n) && ((s.garage[n] = a), e(), t());
    }),
    (byId("leaveGarage").onclick = t));
  const redeem=byId("redeem"), code=byId("bonusCode"), result=byId("bonusResult");
  byId("bonus").onclick=()=>{
    code.value="";
    result.textContent="Yalnızca bu cihazın garaj bakiyesi değişir.";
    redeem.showModal();
    code.focus();
  };
  redeem.querySelector("form").onsubmit=(event)=>{
    event.preventDefault();
    if(code.value.trim().toUpperCase().replace("İ","I")!=="VIRAJ100"){
      result.textContent="Geçersiz kod.";
      return;
    }
    if(s.cash>Number.MAX_SAFE_INTEGER-100000) return;
    s.cash+=100000;
    e();
    B();
    code.value="";
    result.textContent="+100.000 TL · Bakiye "+s.cash.toLocaleString("tr-TR")+" TL";
  };
  const p = byId("turntable");
  return (
    (p.onpointerdown = (d) => {
      (p.setPointerCapture(d.pointerId), (g = d.clientX));
    }),
    (p.onpointermove = (d) => {
      p.hasPointerCapture(d.pointerId) &&
        (A.orbit(((d.clientX - g) * 7) / innerWidth), (g = d.clientX));
    }),
    () => {
      (w(0), z(s.active));
    }
  );
}
const EC = {
    turn: "Çubuk",
    wheel: "Çark",
    left: "Sol",
    right: "Sağ",
    stick: "Joystick",
    tilt: "Eğim",
    gas: "Gaz",
    brake: "Fren",
    hand: "El freni",
    camera: "Kamera",
    lever: "Vites kolu",
    nitro: "Nitro",
    down: "Vites düşür",
    up: "Vites yükselt",
  },
  MC = {
    left: "KeyA",
    right: "KeyD",
    gas: "KeyW",
    brake: "KeyS",
    hand: "Space",
    camera: "KeyC",
    down: "KeyQ",
    up: "KeyE",
  },
  PC = /^(Key[A-Z]|Digit[0-9]|Space|ShiftLeft|ShiftRight)$/,
  Gp = (s) => (s === "Space" ? "Boşluk" : s.replace(/^(Key|Digit)/, "")),
  Ct = (s) => s.dataset.control || s.dataset.shift || "tilt",
  Op = "Bir tuşu seçip sürükle. Boyutunu üstten değiştir.",
  _i =
    "İşlevi seçip bir tuşa bas. Çakışan atamalar yer değiştirir. Yön tuşları sabit.";
