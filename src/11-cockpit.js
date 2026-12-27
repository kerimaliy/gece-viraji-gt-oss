function createCockpit(s) {
  const A = new Ze(),
    e = new Ze(),
    t = new Ze(),
    n = 527900,
    a = 1450552,
    g = 4478317;
  (Se(e, 0, -0.696, -1.06, 5, 0.44, 0.11, a, Ce), Se(e, 0, -0.69, -1, 5, 0.36, 0.02, n, Ce));
  for (const o of [-1, 1]) {
    // Dash leather seam, grille louvers and curved instrument hood.
    for (let j = 0; j < 34; j++)
      Se(e, o * (0.59 + j * 0.024), -0.518, -0.968, 0.014, 0.002, 0.003, 0x74919a, Ce);
    for (let j = 0; j < 6; j++)
      Se(e, o * (0.725 + j * 0.023), -0.481, -1.012, 0.011, 0.016, 0.083, 0x070c15, Ce);
    Se(e, o * 0.364, -0.484, -0.967, 0.199, 0.007, 0.02, 0x9baab9, Ce).rotation.z = -o * 0.77;
    Se(e, o * 0.427, -0.606, -0.948, 0.113, 0.003, 0.014, 0x778997, Ce);
    Se(e, o * 0.269, -0.415, -0.997, 0.024, 0.12, 0.087, 0x354053, Ce).rotation.z = o * 0.24;
    // Recessed instrument binnacle, brushed trim and shift paddles.
    Se(e, o * 0.255, -0.43, -0.97, 0.018, 0.152, 0.05, 0x172237, Ce);
    Se(e, o * 0.57, -0.483, -1, 0.54, 0.003, 0.01, 0x58cbd1, Ce);
    Se(t, o * 0.231, 0.174, -0.031, 0.048, 0.172, 0.021, 0x617387, Ce).rotation.z = -o * 0.34;
    Se(t, o * 0.231, 0.205, -0.017, 0.026, 0.006, 0.004, 0xf1fbff, Ce);
    if (o > 0) Se(t, o * 0.231, 0.205, -0.017, 0.006, 0.026, 0.004, 0xf1fbff, Ce);
    (Se(e, o * 1.23, -0.499, -1, 1.95, 0.006, 0.01, 3785167, Ce),
      Se(e, o * 0.467, -0.586, -0.981, 0.234, 0.124, 0.018, g, Ce));
    for (let c = 0; c < 6; c++) Se(e, o * 0.46, -0.535 - c * 0.018, -0.965, 0.218, 0.014, 0.016, n, Ce);
    (Se(e, o * 0.461, -0.57, -0.951, 0.05, 0.012, 0.014, 9281204, Ce),
      (Se(e, o * 0.309, -0.481, -0.99, 0.242, 0.061, 0.022, a, Ce).rotation.z = -o * 0.73),
      (Se(e, o * 0.302, -0.454, -0.99, 0.251, 0.007, 0.023, g, Ce).rotation.z = -o * 0.73));
  }
  (Se(e, 0, -0.488, -1, 0.465, 0.251, 0.045, a, Ce),
    Se(e, 0, -0.362, -0.98, 0.455, 0.005, 0.01, g, Ce),
    Se(e, 0, -0.474, -0.967, 0.515, 0.196, 0.024, n, Ce));
  Se(e, 0, -0.351, -0.986, 0.494, 0.016, 0.109, 0x111b2a, Ce);
  Se(e, 0, -0.344, -0.982, 0.488, 0.004, 0.101, 0x576574, Ce);
  for (let k = 0; k < 12; k++)
    Se(e, 0, -0.356 - k * 0.0009, -0.94 - k * 0.008, 0.47, 0.002, 0.005, 0x253149, Ce);
  for (let o = 0; o < 72; o++) {
    const c = (o * Math.PI) / 36;
    ys(t, new hs(0.343, 0.0018, 3, 2, 0.044), 7900578, Ce, 0, 0, 0.039).rotation.z = c;
  }
  for (const [o, c, l] of [
    [0.365, 0.043, 1713464],
    [0.397, 0.003, g],
    [0.34, 0.003, g],
  ])
    ys(t, new hs(o, c, 8, 56), l, Ce, 0, 0, c < 0.01 ? 0.036 : 0);
  ((ys(t, new hs(0.365, 0.044, 10, 4, 0.084), 16742438, Ce).rotation.z = Math.PI / 2 - 0.042),
    mergeCarParts(e),
    mergeCarParts(t),
    t.scale.setScalar(0.84),
    t.position.set(0, -0.767, -0.806));
  const i = document.createElement("canvas");
  ((i.width = 416), (i.height = 140));
  const r = i.getContext("2d"),
    f = new La(i);
  ((f.colorSpace = ve), (f.generateMipmaps = !1), (f.minFilter = me));
  const I = new le(new it(0.471, 0.159), new Ve({ map: f, fog: !1 }));
  (I.position.set(0, -0.446, -0.943), A.add(e, t, I), A.traverse((o) => o.layers.set(1)), s.add(A));
  let C = -1,
    lastHeat = -1;
  const dash = r.createLinearGradient(0, 0, 0, 140);
  dash.addColorStop(0, "#192b3f");
  dash.addColorStop(0.48, "#090f1d");
  dash.addColorStop(1, "#020712");
  const accents = ["#ffac57", "#3bf2d9", "#ff6082", "#70cdff", "#ffc778","#ff9551","#76c6ff","#f35a47","#ffbf68","#69bfff","#ef463e"];
  let model = -1;
  return (o, c, id) => {
    if (((A.visible = o), !o)) return;
    t.rotation.z = -c.steer * 1.88;
    const l = Math.round(c.speed * 3.6),
      v = c.dynamics?.gear ?? Math.min(6, Math.floor(c.speed / 7) + 1),
      revs = c.dynamics ? c.dynamics.rpm / 7400 : l / 180,
      w = (l * 10 + v) * 100 + Math.round(revs * 30) + (c.dynamics?.manual ? 50 : 0);
    const heat = c.dynamics?.temperature ?? 0;
    if (C !== w || lastHeat !== heat || model !== id) {
      model = id;
      lastHeat = heat;
      ((C = w),
        (r.fillStyle = dash),
        r.fillRect(0, 0, 416, 140),
        (r.textAlign = "center"),
        (r.font = "italic 900 98px sans-serif"),
        (r.fillStyle = "#f8ffff"),
        r.fillText(l, 197, 116),
        (r.font = "bold 30px sans-serif"),
        (r.fillStyle = "#9bb2cd"),
        r.fillText("KM/H", 348, 107),
        (r.font = "italic bold 47px sans-serif"),
        (r.fillStyle = accents[id]),
        r.fillText((c.dynamics?.manual ? "M" : "D") + v, 52, 99));
      for (let B = 0; B < 30; B++)
        ((r.fillStyle = B / 30 >= revs ? "#23334c" : B > 24 ? "#ff6426" : accents[id]),
          r.fillRect(14 + B * 13, 9, 10, 16));
      r.fillStyle = accents[id];
      for (let j = 0; j < 31; j += 5) r.fillRect(13 + j * 13, 28, 2, 6);
      r.fillRect(105, 51, 2, 61);
      r.fillRect(288, 51, 2, 61);
      if (c.dynamics) {
        r.font = "bold 20px sans-serif";
        r.fillStyle = heat > 100 ? "#ff8840" : "#9eeeff";
        r.fillText(heat + "°C", 347, 60);
        r.fillText("RPM", 50, 51);
      }
      f.needsUpdate = !0;
    }
  };
}
