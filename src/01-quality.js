const qualityPresets = {
  eco: { dpr: 0.9, pixels: 48e4, mirror: 192, stride: 6, distance: 80 },
  low: { dpr: 1.02, pixels: 74e4, mirror: 256, stride: 4, distance: 80 },
  medium: { dpr: 1.32, pixels: 109e4, mirror: 384, stride: 3, distance: 100 },
  high: { dpr: 1.65, pixels: 158e4, mirror: 512, stride: 2, distance: 130 },
  ultra: { dpr: 2, pixels: 218e4, mirror: 704, stride: 2, distance: 160 },
};
function createAdaptiveQuality() {
  let s = 0,
    A = 0,
    e = 0,
    t = 0,
    n = 0;
  function a(i = 0) {
    ((s = A = e = t = 0), (n = i));
  }
  function g(i, r, protectedMode = false) {
    if (!(i > 0) || i > 0.5 || ((s += i), A++, s < 0.8)) return n;
    const f = A / (s * r);
    return (
      (e = !protectedMode && f > 0.958 ? e + 1 : 0),
      (t = f < 0.855 ? t + 1 : 0),
      (A = s = 0),
      t >= 2 && n < 4 && a(n + 1),
      e >= 7 && n > 0 && a(n - 1),
      n
    );
  }
  return { reset: a, sample: g };
}
function createRefreshProbe() {
  let s = 0,
    A = 0,
    e = 0;
  const t = new Float32Array(32);
  return (n, a) => {
    const g = n - s;
    if (((s = n), !a || g < 4 || g > 40)) A = 0;
    else if (A < t.length && ((t[A++] = g), A === t.length)) {
      t.sort();
      const i = t[8];
      // Re-sample after switching display modes. A stale 60 Hz menu
      // estimate must not control an entire 144 Hz race.
      if (t[23] - i < 1.5) e = Math.round(1e3 / t[15]);
      A = 0;
    }
    return e;
  };
}
function createThermalLimiter() {
  let s = 144,
    A = 0;
  return (e, t) => {
    const n = e >= 4 ? 30 : e >= 3 || t ? 60 : e >= 2 ? 90 : 144;
    return ((n <= s || ++A >= 3) && ((s = n), (A = 0)), s);
  };
}
// Diagnostic mode only. Never wait for the GPU, never present a CPU duration
// as GPU time. Input latency ends at draw submission, before panel scanout.
function createFrameStats(canvas) {
  const bins = new Uint32Array(10001),
    gl = canvas.getContext("webgl2");
  let frames, elapsed, peak, cpu, inputTotal, events, inputAt, began, ext, query, open, next, gpu, samples;
  function capture(e) {
    if (!inputAt && !byId("fps").hidden && document.body.dataset.mode === "play") inputAt = e.timeStamp;
  }
  for (const name of ["pointerdown", "pointermove", "keydown"])
    window.addEventListener(name, capture, { passive: true, capture: true });
  function reset() {
    bins.fill(0);
    if (query && !gl.isContextLost()) gl.deleteQuery(query);
    query = null;
    frames = elapsed = peak = cpu = inputTotal = events = inputAt = next = gpu = samples = 0;
    open = false;
  }
  reset();
  canvas.addEventListener("webglcontextlost", () => {
    ext = undefined;
    reset();
  });
  function percentile(q) {
    let count = Math.ceil(frames * q),
      i = 0;
    while (count > bins[i]) count -= bins[i++];
    return i === 10000 ? "1000+" : (i / 10).toFixed(1);
  }
  return {
    reset,
    begin(dt) {
      began = performance.now();
      if (dt <= 0) return;
      bins[Math.min(10000, Math.round(dt * 1e4))]++;
      frames++;
      peak = Math.max(peak, dt);
      elapsed += dt;
    },
    beforeDraw() {
      if (began < next || gl.isContextLost()) return;
      if (ext === undefined) ext = gl.getExtension("EXT_disjoint_timer_query_webgl2");
      if (!ext) return;
      if (query) {
        const disjoint = gl.getParameter(ext.GPU_DISJOINT_EXT);
        if (!disjoint && !gl.getQueryParameter(query, gl.QUERY_RESULT_AVAILABLE)) {
          next = began + 80;
          return;
        }
        if (!disjoint) {
          gpu += gl.getQueryParameter(query, gl.QUERY_RESULT) / 1e6;
          samples++;
        }
        gl.deleteQuery(query);
      }
      query = gl.createQuery();
      if (query) {
        gl.beginQuery(ext.TIME_ELAPSED_EXT, query);
        open = true;
      }
      next = began + 500;
    },
    submitted() {
      if (open) {
        gl.endQuery(ext.TIME_ELAPSED_EXT);
        open = false;
      }
      const end = performance.now();
      cpu += end - began;
      if (inputAt && end >= inputAt) {
        inputTotal += end - inputAt;
        events++;
        inputAt = 0;
      }
    },
    summary() {
      if (!frames) return "";
      const [calls, , geometries, textures] = window.gvStats();
      const avg = (sum, n) => (n ? (sum / n).toFixed(1) + " ms" : "—");
      const memory = performance.memory?.usedJSHeapSize;
      return (
        Math.round(frames / elapsed) +
        " FPS · P50/95/99 " +
        [0.5, 0.95, 0.99].map(percentile).join("/") +
        " ms · En uzun " +
        Math.round(peak * 1000) +
        " ms\nCPU " +
        avg(cpu, frames) +
        " · GPU " +
        avg(gpu, samples) +
        " · Girdi → çizim " +
        avg(inputTotal, events) +
        "\n" +
        calls +
        " çizim · " +
        geometries +
        " geometri · " +
        textures +
        " doku" +
        (memory ? " · JS " + Math.round(memory / 1048576) + " MB" : "")
      );
    },
  };
}
