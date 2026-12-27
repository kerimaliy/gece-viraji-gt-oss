// Shared linear mask. Patches, edge seal, aggregate fractures and inspection covers
// occupy one 32 m tile. Mipmaps keep the fine joints from shimmering in motion.
function asphaltWear() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 1024, 1024);
  let seed = 721;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function line(points, width, color, fill = false) {
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  for (const [x, y, w, h] of [
    [37, 278, 94, 168],
    [724, 81, 173, 87],
    [390, 690, 77, 119],
  ]) {
    const edge = [
      [x, y],
      [x + w, y + 1],
      [x + w + 2, y + h],
      [x - 2, y + h],
    ];
    line(edge, 4, "#666", "#a3a3a3");
    line(edge, 1.8, "#323232", "#9b9b9b");
    for (let i = 0; i < 300; i++) {
      ctx.fillStyle = rnd() > 0.5 ? "#838383" : "#ababab";
      ctx.fillRect(x + w * rnd(), y + h * rnd(), 2, 1.5);
    }
  }
  function split(x, y, angle, n) {
    const points = [[x, y]];
    for (let i = 0; i < n; i++) {
      angle += (rnd() - 0.5) * 0.67;
      x += 6 * Math.cos(angle) + 4 * rnd() - 2;
      y += 6 * Math.sin(angle) + 4 * rnd() - 2;
      if (x < 5 || y < 5 || x > 1019 || y > 1019) break;
      points.push([x, y]);
      if (i % 12 === 5 && n > 20) split(x, y, angle - 1.1, 14);
    }
    line(points, n > 20 ? 3.3 : 1.9, "#696969");
    line(points, n > 20 ? 1.65 : 0.88, "#222");
  }
  for (let i = 0; i < 13; i++) split(70 + 880 * rnd(), 70 + 880 * rnd(), rnd() * 6.28, 35 + 26 * rnd());
  for (const [x, y] of [
    [178, 836],
    [824, 485],
  ]) {
    ctx.save();
    ctx.translate(x, y);
    for (const [r, c] of [
      [15, "#303030"],
      [13, "#e7e7e7"],
      [12, "#343434"],
      [10, "#b5b5b5"],
    ]) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    }
    ctx.clip();
    ctx.fillStyle = "#252525";
    for (let j = -9; j <= 9; j += 3) ctx.fillRect(j, -10, 1.6, 20);
    ctx.restore();
  }
  const rgba = ctx.getImageData(0, 0, 1024, 1024).data;
  const mask = new Uint8Array(1024 * 1024);
  for (let k = 0; k < mask.length; k++) mask[k] = rgba[k * 4];
  const map = new Zg(mask, 1024, 1024, Ug);
  map.generateMipmaps = map.needsUpdate = true;
  map.magFilter = me;
  map.minFilter = bt;
  map.wrapS = map.wrapT = Tt;
  return map;
}
// RGBA8 route atlas. Two pools of indirect light, ambient occlusion and
// rubbed-in rubber. Bake when the route changes, never read pixels from the GPU.
function routeLighting() {
  const size = 256,
    data = new Uint8Array(size * size * 4),
    map = new Zg(data, size, size);
  map.minFilter = map.magFilter = me;
  const transform = new Ae();
  function bake() {
    const city = routeIndex === cityId;
    const extent = routeIndex === 3 ? 824 : city ? 476 : 480,
      dx = extent / 2 - (city ? 0 : 85),
      dz = extent / 2 + (routeIndex === 3 ? 180 : city ? 0 : 26),
      s = size / extent;
    transform.set(dx / extent, dz / extent, 1 / extent, 1 / extent);
    data.fill(0);
    function pool(x, z, r, channel, strength) {
      const a = (x + dx) * s - 0.5,
        b = (z + dz) * s - 0.5,
        d = r * s;
      for (let y = Math.max(0, Math.ceil(b - d)); y <= Math.min(size - 1, b + d); y++) {
        const yy = (y - b) ** 2;
        for (let i = Math.max(0, Math.ceil(a - d)); i <= Math.min(size - 1, a + d); i++) {
          const f = 1 - ((i - a) ** 2 + yy) / (d * d);
          if (f <= 0) continue;
          const k = (y * size + i) * 4 + channel;
          data[k] = Math.min(255, data[k] + strength * f * f);
        }
      }
    }
    if (city) {
      for (let k = -200; k <= 200; k += 100)
        for (let j = -150; j <= 150; j += 100)
          for (const dir of [-1, 1]) {
            pool(k + dir * 9, j, 24, dir > 0 ? 0 : 1, 222);
            pool(j, k + dir * 9, 24, dir > 0 ? 1 : 0, 222);
            for (let a = -30; a <= 30; a += 8) {
              pool(k + dir * 14, j + a, 11, 2, 137);
              pool(j + a, k + dir * 14, 11, 2, 137);
            }
          }
    } else
      for (let j = 0; j < 640; j++) {
        const bend = Math.abs(ka(headingAt(j + 6) - headingAt(j - 6)));
        for (const side of [-1, 1]) {
          if (j % 20 === 0) {
            const p = edgePoint(j, side * 8.6);
            pool(p.x, p.z, 14, side > 0 ? 0 : 1, 214);
          }
          if (j % 2 === 0) {
            const edge = edgePoint(j, side * 10.25);
            pool(edge.x, edge.z, 5, 2, 127);
          }
          if (bend > 0.055) {
            const p = offsetPoint(j, side * 1.34 - 2 * Math.sin(headingAt(j) * 2));
            pool(p.x, p.z, 2.15, 3, Math.min(172, bend * 470));
          }
        }
        if (routeIndex === 5 && j >= 24 && j <= 64 && j % 4 === 0) {
          const p = routePoint(j);
          pool(p.x, p.z, 14, 2, 225);
          pool(p.x, p.z, 8, 1, 116);
        }
      }
    map.needsUpdate = true;
  }
  return { map, transform, bake };
}
const routeGrades = [
  [1, 0.982, 1.048],
  [1.06, 0.99, 0.94],
  [1.04, 0.965, 1.09],
  [0.91, 1.025, 1.08],
  [1.09, 1.025, 0.91],
  [1.058, 1, 0.966],
  [0.895, 1.052, 0.998],
  [1.15, 0.958, 0.828],
  [0.928, 1.006, 1.095],
  [0.97, 0.988, 1.076],
];
function updateProbe(car, garage, dt) {
  const c = routeGrades[routeIndex];
  const shade = garage || (car.dynamics?.lift||car.replayLift||0)>4 ? 0 : shelterAt(car.index,car.z);
  hg.shelter.value = shade;
  // Two adjacent light probes. Interpolate instead of snapping at the midpoint.
  const city = routeIndex === cityId;
  const cross = city ? car.x - streetCenter(car.x) : car.side || 0;
  const period = city ? (car.z - 50) * 0.06283 : car.index * 0.314159;
  const weight = (0.5 + 0.5 * Math.cos(period)) * (1 - 0.76 * hg.daylight.value);
  const right = ba.smoothstep(cross, -7, 7);
  hg.localLight.value.set(
    c[0] * (0.93 + weight * (0.04 + 0.39 * right)),
    c[1] * (0.97 + weight * 0.14),
    c[2] * (0.92 + weight * (0.41 - 0.36 * right)),
  );
  const target = 1 + shade * 0.32;
  hg.adaptation.value += (target - hg.adaptation.value) * (garage || !dt ? 1 : 1 - Math.exp(-dt * 3.8));
}
