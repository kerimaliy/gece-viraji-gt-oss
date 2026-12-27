const Af = "180",
  fc = 0,
  Yf = 1,
  Ic = 2,
  yC = 1,
  Cc = 2,
  Ut = 3,
  gn = 0,
  Ye = 1,
  ct = 2,
  pn = 0,
  Hn = 1,
  Pn = 2,
  Hf = 3,
  jf = 4,
  oc = 5,
  Tn = 100,
  cc = 101,
  Bc = 102,
  wc = 103,
  lc = 104,
  dc = 200,
  vc = 201,
  Dc = 202,
  pc = 203,
  Ar = 204,
  er = 205,
  uc = 206,
  zc = 207,
  Ec = 208,
  Mc = 209,
  Pc = 210,
  bc = 211,
  Qc = 212,
  hc = 213,
  mc = 214,
  tr = 0,
  nr = 1,
  sr = 2,
  Ns = 3,
  ar = 4,
  gr = 5,
  ir = 6,
  rr = 7,
  ef = 0,
  yc = 1,
  kc = 2,
  un = 0,
  Nc = 1,
  Lc = 2,
  Sc = 3,
  xc = 4,
  Xc = 5,
  Wc = 6,
  Vc = 7,
  qf = "attached",
  Zc = "detached",
  kC = 300,
  Ls = 301,
  Ss = 302,
  fr = 303,
  Ir = 304,
  Rg = 306,
  Tt = 1e3,
  Dn = 1001,
  xg = 1002,
  He = 1003,
  NC = 1004,
  Ca = 1005,
  me = 1006,
  ug = 1007,
  bt = 1008,
  yt = 1009,
  LC = 1010,
  SC = 1011,
  pa = 1012,
  tf = 1013,
  Rn = 1014,
  Qt = 1015,
  Un = 1016,
  nf = 1017,
  sf = 1018,
  ua = 1020,
  xC = 35902,
  XC = 35899,
  WC = 1021,
  VC = 1022,
  wt = 1023,
  za = 1026,
  Ea = 1027,
  Ug = 1028,
  af = 1029,
  ZC = 1030,
  gf = 1031,
  rf = 1033,
  zg = 33776,
  Eg = 33777,
  Mg = 33778,
  Pg = 33779,
  Cr = 35840,
  or = 35841,
  cr = 35842,
  Br = 35843,
  wr = 36196,
  Xg = 37492,
  lr = 37496,
  dr = 37808,
  vr = 37809,
  Dr = 37810,
  pr = 37811,
  ur = 37812,
  zr = 37813,
  Er = 37814,
  Mr = 37815,
  Pr = 37816,
  br = 37817,
  Qr = 37818,
  hr = 37819,
  mr = 37820,
  yr = 37821,
  kr = 36492,
  Nr = 36494,
  Lr = 36495,
  Sr = 36283,
  xr = 36284,
  Xr = 36285,
  Wr = 36286,
  Ma = 2300,
  Pa = 2301,
  ri = 2302,
  Rf = 2400,
  Uf = 2401,
  Kf = 2402,
  Jc = 2500,
  Tc = 0,
  JC = 1,
  Vr = 2,
  Gc = 3200,
  Oc = 3201,
  ff = 0,
  Fc = 1,
  dn = "",
  ve = "srgb",
  qe = "srgb-linear",
  Wg = "linear",
  ge = "srgb",
  es = 7680,
  _f = 519,
  Yc = 512,
  Hc = 513,
  jc = 514,
  TC = 515,
  qc = 516,
  Rc = 517,
  Uc = 518,
  Kc = 519,
  Zr = 35044,
  _c = 35048,
  $f = "300 es",
  Jt = 2e3,
  Vg = 2001;
class Ts {
  addEventListener(A, e) {
    this._listeners === void 0 && (this._listeners = {});
    const t = this._listeners;
    (t[A] === void 0 && (t[A] = []), t[A].indexOf(e) === -1 && t[A].push(e));
  }
  hasEventListener(A, e) {
    const t = this._listeners;
    return t === void 0 ? !1 : t[A] !== void 0 && t[A].indexOf(e) !== -1;
  }
  removeEventListener(A, e) {
    const t = this._listeners;
    if (t === void 0) return;
    const n = t[A];
    if (n !== void 0) {
      const a = n.indexOf(e);
      a !== -1 && n.splice(a, 1);
    }
  }
  dispatchEvent(A) {
    const e = this._listeners;
    if (e === void 0) return;
    const t = e[A.type];
    if (t !== void 0) {
      A.target = this;
      const n = t.slice(0);
      for (let a = 0, g = n.length; a < g; a++) n[a].call(this, A);
      A.target = null;
    }
  }
}
const Ne = [
  "00",
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "0a",
  "0b",
  "0c",
  "0d",
  "0e",
  "0f",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "1a",
  "1b",
  "1c",
  "1d",
  "1e",
  "1f",
  "20",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "2a",
  "2b",
  "2c",
  "2d",
  "2e",
  "2f",
  "30",
  "31",
  "32",
  "33",
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "3a",
  "3b",
  "3c",
  "3d",
  "3e",
  "3f",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "47",
  "48",
  "49",
  "4a",
  "4b",
  "4c",
  "4d",
  "4e",
  "4f",
  "50",
  "51",
  "52",
  "53",
  "54",
  "55",
  "56",
  "57",
  "58",
  "59",
  "5a",
  "5b",
  "5c",
  "5d",
  "5e",
  "5f",
  "60",
  "61",
  "62",
  "63",
  "64",
  "65",
  "66",
  "67",
  "68",
  "69",
  "6a",
  "6b",
  "6c",
  "6d",
  "6e",
  "6f",
  "70",
  "71",
  "72",
  "73",
  "74",
  "75",
  "76",
  "77",
  "78",
  "79",
  "7a",
  "7b",
  "7c",
  "7d",
  "7e",
  "7f",
  "80",
  "81",
  "82",
  "83",
  "84",
  "85",
  "86",
  "87",
  "88",
  "89",
  "8a",
  "8b",
  "8c",
  "8d",
  "8e",
  "8f",
  "90",
  "91",
  "92",
  "93",
  "94",
  "95",
  "96",
  "97",
  "98",
  "99",
  "9a",
  "9b",
  "9c",
  "9d",
  "9e",
  "9f",
  "a0",
  "a1",
  "a2",
  "a3",
  "a4",
  "a5",
  "a6",
  "a7",
  "a8",
  "a9",
  "aa",
  "ab",
  "ac",
  "ad",
  "ae",
  "af",
  "b0",
  "b1",
  "b2",
  "b3",
  "b4",
  "b5",
  "b6",
  "b7",
  "b8",
  "b9",
  "ba",
  "bb",
  "bc",
  "bd",
  "be",
  "bf",
  "c0",
  "c1",
  "c2",
  "c3",
  "c4",
  "c5",
  "c6",
  "c7",
  "c8",
  "c9",
  "ca",
  "cb",
  "cc",
  "cd",
  "ce",
  "cf",
  "d0",
  "d1",
  "d2",
  "d3",
  "d4",
  "d5",
  "d6",
  "d7",
  "d8",
  "d9",
  "da",
  "db",
  "dc",
  "dd",
  "de",
  "df",
  "e0",
  "e1",
  "e2",
  "e3",
  "e4",
  "e5",
  "e6",
  "e7",
  "e8",
  "e9",
  "ea",
  "eb",
  "ec",
  "ed",
  "ee",
  "ef",
  "f0",
  "f1",
  "f2",
  "f3",
  "f4",
  "f5",
  "f6",
  "f7",
  "f8",
  "f9",
  "fa",
  "fb",
  "fc",
  "fd",
  "fe",
  "ff",
];
let AI = 1234567;
const wa = Math.PI / 180,
  xs = 180 / Math.PI;
function mt() {
  const s = (Math.random() * 4294967295) | 0,
    A = (Math.random() * 4294967295) | 0,
    e = (Math.random() * 4294967295) | 0,
    t = (Math.random() * 4294967295) | 0;
  return (
    Ne[s & 255] +
    Ne[(s >> 8) & 255] +
    Ne[(s >> 16) & 255] +
    Ne[(s >> 24) & 255] +
    "-" +
    Ne[A & 255] +
    Ne[(A >> 8) & 255] +
    "-" +
    Ne[((A >> 16) & 15) | 64] +
    Ne[(A >> 24) & 255] +
    "-" +
    Ne[(e & 63) | 128] +
    Ne[(e >> 8) & 255] +
    "-" +
    Ne[(e >> 16) & 255] +
    Ne[(e >> 24) & 255] +
    Ne[t & 255] +
    Ne[(t >> 8) & 255] +
    Ne[(t >> 16) & 255] +
    Ne[(t >> 24) & 255]
  ).toLowerCase();
}
function HA(s, A, e) {
  return Math.max(A, Math.min(e, s));
}
function If(s, A) {
  return ((s % A) + A) % A;
}
function $c(s, A, e, t, n) {
  return t + ((s - A) * (n - t)) / (e - A);
}
function AB(s, A, e) {
  return s !== A ? (e - s) / (A - s) : 0;
}
function la(s, A, e) {
  return (1 - e) * s + e * A;
}
function eB(s, A, e, t) {
  return la(s, A, 1 - Math.exp(-e * t));
}
function tB(s, A = 1) {
  return A - Math.abs(If(s, A * 2) - A);
}
function nB(s, A, e) {
  return s <= A ? 0 : s >= e ? 1 : ((s = (s - A) / (e - A)), s * s * (3 - 2 * s));
}
function sB(s, A, e) {
  return s <= A ? 0 : s >= e ? 1 : ((s = (s - A) / (e - A)), s * s * s * (s * (s * 6 - 15) + 10));
}
function aB(s, A) {
  return s + Math.floor(Math.random() * (A - s + 1));
}
function gB(s, A) {
  return s + Math.random() * (A - s);
}
function iB(s) {
  return s * (0.5 - Math.random());
}
function rB(s) {
  s !== void 0 && (AI = s);
  let A = (AI += 1831565813);
  return (
    (A = Math.imul(A ^ (A >>> 15), A | 1)),
    (A ^= A + Math.imul(A ^ (A >>> 7), A | 61)),
    ((A ^ (A >>> 14)) >>> 0) / 4294967296
  );
}
function fB(s) {
  return s * wa;
}
function IB(s) {
  return s * xs;
}
function CB(s) {
  return (s & (s - 1)) === 0 && s !== 0;
}
function oB(s) {
  return Math.pow(2, Math.ceil(Math.log(s) / Math.LN2));
}
function cB(s) {
  return Math.pow(2, Math.floor(Math.log(s) / Math.LN2));
}
function BB(s, A, e, t, n) {
  const a = Math.cos,
    g = Math.sin,
    i = a(e / 2),
    r = g(e / 2),
    f = a((A + t) / 2),
    I = g((A + t) / 2),
    C = a((A - t) / 2),
    o = g((A - t) / 2),
    c = a((t - A) / 2),
    l = g((t - A) / 2);
  switch (n) {
    case "XYX":
      s.set(i * I, r * C, r * o, i * f);
      break;
    case "YZY":
      s.set(r * o, i * I, r * C, i * f);
      break;
    case "ZXZ":
      s.set(r * C, r * o, i * I, i * f);
      break;
    case "XZX":
      s.set(i * I, r * l, r * c, i * f);
      break;
    case "YXY":
      s.set(r * c, i * I, r * l, i * f);
      break;
    case "ZYZ":
      s.set(r * l, r * c, i * I, i * f);
      break;
    default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + n);
  }
}
function Pt(s, A) {
  switch (A.constructor) {
    case Float32Array:
      return s;
    case Uint32Array:
      return s / 4294967295;
    case Uint16Array:
      return s / 65535;
    case Uint8Array:
      return s / 255;
    case Int32Array:
      return Math.max(s / 2147483647, -1);
    case Int16Array:
      return Math.max(s / 32767, -1);
    case Int8Array:
      return Math.max(s / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function ee(s, A) {
  switch (A.constructor) {
    case Float32Array:
      return s;
    case Uint32Array:
      return Math.round(s * 4294967295);
    case Uint16Array:
      return Math.round(s * 65535);
    case Uint8Array:
      return Math.round(s * 255);
    case Int32Array:
      return Math.round(s * 2147483647);
    case Int16Array:
      return Math.round(s * 32767);
    case Int8Array:
      return Math.round(s * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const ba = {
  DEG2RAD: wa,
  RAD2DEG: xs,
  generateUUID: mt,
  clamp: HA,
  euclideanModulo: If,
  mapLinear: $c,
  inverseLerp: AB,
  lerp: la,
  damp: eB,
  pingpong: tB,
  smoothstep: nB,
  smootherstep: sB,
  randInt: aB,
  randFloat: gB,
  randFloatSpread: iB,
  seededRandom: rB,
  degToRad: fB,
  radToDeg: IB,
  isPowerOfTwo: CB,
  ceilPowerOfTwo: oB,
  floorPowerOfTwo: cB,
  setQuaternionFromProperEuler: BB,
  normalize: ee,
  denormalize: Pt,
};
class GA {
  constructor(A = 0, e = 0) {
    ((GA.prototype.isVector2 = !0), (this.x = A), (this.y = e));
  }
  get width() {
    return this.x;
  }
  set width(A) {
    this.x = A;
  }
  get height() {
    return this.y;
  }
  set height(A) {
    this.y = A;
  }
  set(A, e) {
    return ((this.x = A), (this.y = e), this);
  }
  setScalar(A) {
    return ((this.x = A), (this.y = A), this);
  }
  setX(A) {
    return ((this.x = A), this);
  }
  setY(A) {
    return ((this.y = A), this);
  }
  setComponent(A, e) {
    switch (A) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + A);
    }
    return this;
  }
  getComponent(A) {
    switch (A) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + A);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(A) {
    return ((this.x = A.x), (this.y = A.y), this);
  }
  add(A) {
    return ((this.x += A.x), (this.y += A.y), this);
  }
  addScalar(A) {
    return ((this.x += A), (this.y += A), this);
  }
  addVectors(A, e) {
    return ((this.x = A.x + e.x), (this.y = A.y + e.y), this);
  }
  addScaledVector(A, e) {
    return ((this.x += A.x * e), (this.y += A.y * e), this);
  }
  sub(A) {
    return ((this.x -= A.x), (this.y -= A.y), this);
  }
  subScalar(A) {
    return ((this.x -= A), (this.y -= A), this);
  }
  subVectors(A, e) {
    return ((this.x = A.x - e.x), (this.y = A.y - e.y), this);
  }
  multiply(A) {
    return ((this.x *= A.x), (this.y *= A.y), this);
  }
  multiplyScalar(A) {
    return ((this.x *= A), (this.y *= A), this);
  }
  divide(A) {
    return ((this.x /= A.x), (this.y /= A.y), this);
  }
  divideScalar(A) {
    return this.multiplyScalar(1 / A);
  }
  applyMatrix3(A) {
    const e = this.x,
      t = this.y,
      n = A.elements;
    return ((this.x = n[0] * e + n[3] * t + n[6]), (this.y = n[1] * e + n[4] * t + n[7]), this);
  }
  min(A) {
    return ((this.x = Math.min(this.x, A.x)), (this.y = Math.min(this.y, A.y)), this);
  }
  max(A) {
    return ((this.x = Math.max(this.x, A.x)), (this.y = Math.max(this.y, A.y)), this);
  }
  clamp(A, e) {
    return ((this.x = HA(this.x, A.x, e.x)), (this.y = HA(this.y, A.y, e.y)), this);
  }
  clampScalar(A, e) {
    return ((this.x = HA(this.x, A, e)), (this.y = HA(this.y, A, e)), this);
  }
  clampLength(A, e) {
    const t = this.length();
    return this.divideScalar(t || 1).multiplyScalar(HA(t, A, e));
  }
  floor() {
    return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this);
  }
  ceil() {
    return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this);
  }
  round() {
    return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this);
  }
  roundToZero() {
    return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), this);
  }
  negate() {
    return ((this.x = -this.x), (this.y = -this.y), this);
  }
  dot(A) {
    return this.x * A.x + this.y * A.y;
  }
  cross(A) {
    return this.x * A.y - this.y * A.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(A) {
    const e = Math.sqrt(this.lengthSq() * A.lengthSq());
    if (e === 0) return Math.PI / 2;
    const t = this.dot(A) / e;
    return Math.acos(HA(t, -1, 1));
  }
  distanceTo(A) {
    return Math.sqrt(this.distanceToSquared(A));
  }
  distanceToSquared(A) {
    const e = this.x - A.x,
      t = this.y - A.y;
    return e * e + t * t;
  }
  manhattanDistanceTo(A) {
    return Math.abs(this.x - A.x) + Math.abs(this.y - A.y);
  }
  setLength(A) {
    return this.normalize().multiplyScalar(A);
  }
  lerp(A, e) {
    return ((this.x += (A.x - this.x) * e), (this.y += (A.y - this.y) * e), this);
  }
  lerpVectors(A, e, t) {
    return ((this.x = A.x + (e.x - A.x) * t), (this.y = A.y + (e.y - A.y) * t), this);
  }
  equals(A) {
    return A.x === this.x && A.y === this.y;
  }
  fromArray(A, e = 0) {
    return ((this.x = A[e]), (this.y = A[e + 1]), this);
  }
  toArray(A = [], e = 0) {
    return ((A[e] = this.x), (A[e + 1] = this.y), A);
  }
  fromBufferAttribute(A, e) {
    return ((this.x = A.getX(e)), (this.y = A.getY(e)), this);
  }
  rotateAround(A, e) {
    const t = Math.cos(e),
      n = Math.sin(e),
      a = this.x - A.x,
      g = this.y - A.y;
    return ((this.x = a * t - g * n + A.x), (this.y = a * n + g * t + A.y), this);
  }
  random() {
    return ((this.x = Math.random()), (this.y = Math.random()), this);
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y);
  }
}
class Qn {
  constructor(A = 0, e = 0, t = 0, n = 1) {
    ((this.isQuaternion = !0), (this._x = A), (this._y = e), (this._z = t), (this._w = n));
  }
  static slerpFlat(A, e, t, n, a, g, i) {
    let r = t[n + 0],
      f = t[n + 1],
      I = t[n + 2],
      C = t[n + 3];
    const o = a[g + 0],
      c = a[g + 1],
      l = a[g + 2],
      v = a[g + 3];
    if (i === 0) {
      ((A[e + 0] = r), (A[e + 1] = f), (A[e + 2] = I), (A[e + 3] = C));
      return;
    }
    if (i === 1) {
      ((A[e + 0] = o), (A[e + 1] = c), (A[e + 2] = l), (A[e + 3] = v));
      return;
    }
    if (C !== v || r !== o || f !== c || I !== l) {
      let w = 1 - i;
      const B = r * o + f * c + I * l + C * v,
        z = B >= 0 ? 1 : -1,
        p = 1 - B * B;
      if (p > Number.EPSILON) {
        const M = Math.sqrt(p),
          Q = Math.atan2(M, B * z);
        ((w = Math.sin(w * Q) / M), (i = Math.sin(i * Q) / M));
      }
      const d = i * z;
      if (((r = r * w + o * d), (f = f * w + c * d), (I = I * w + l * d), (C = C * w + v * d), w === 1 - i)) {
        const M = 1 / Math.sqrt(r * r + f * f + I * I + C * C);
        ((r *= M), (f *= M), (I *= M), (C *= M));
      }
    }
    ((A[e] = r), (A[e + 1] = f), (A[e + 2] = I), (A[e + 3] = C));
  }
  static multiplyQuaternionsFlat(A, e, t, n, a, g) {
    const i = t[n],
      r = t[n + 1],
      f = t[n + 2],
      I = t[n + 3],
      C = a[g],
      o = a[g + 1],
      c = a[g + 2],
      l = a[g + 3];
    return (
      (A[e] = i * l + I * C + r * c - f * o),
      (A[e + 1] = r * l + I * o + f * C - i * c),
      (A[e + 2] = f * l + I * c + i * o - r * C),
      (A[e + 3] = I * l - i * C - r * o - f * c),
      A
    );
  }
  get x() {
    return this._x;
  }
  set x(A) {
    ((this._x = A), this._onChangeCallback());
  }
  get y() {
    return this._y;
  }
  set y(A) {
    ((this._y = A), this._onChangeCallback());
  }
  get z() {
    return this._z;
  }
  set z(A) {
    ((this._z = A), this._onChangeCallback());
  }
  get w() {
    return this._w;
  }
  set w(A) {
    ((this._w = A), this._onChangeCallback());
  }
  set(A, e, t, n) {
    return ((this._x = A), (this._y = e), (this._z = t), (this._w = n), this._onChangeCallback(), this);
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(A) {
    return ((this._x = A.x), (this._y = A.y), (this._z = A.z), (this._w = A.w), this._onChangeCallback(), this);
  }
  setFromEuler(A, e = !0) {
    const t = A._x,
      n = A._y,
      a = A._z,
      g = A._order,
      i = Math.cos,
      r = Math.sin,
      f = i(t / 2),
      I = i(n / 2),
      C = i(a / 2),
      o = r(t / 2),
      c = r(n / 2),
      l = r(a / 2);
    switch (g) {
      case "XYZ":
        ((this._x = o * I * C + f * c * l),
          (this._y = f * c * C - o * I * l),
          (this._z = f * I * l + o * c * C),
          (this._w = f * I * C - o * c * l));
        break;
      case "YXZ":
        ((this._x = o * I * C + f * c * l),
          (this._y = f * c * C - o * I * l),
          (this._z = f * I * l - o * c * C),
          (this._w = f * I * C + o * c * l));
        break;
      case "ZXY":
        ((this._x = o * I * C - f * c * l),
          (this._y = f * c * C + o * I * l),
          (this._z = f * I * l + o * c * C),
          (this._w = f * I * C - o * c * l));
        break;
      case "ZYX":
        ((this._x = o * I * C - f * c * l),
          (this._y = f * c * C + o * I * l),
          (this._z = f * I * l - o * c * C),
          (this._w = f * I * C + o * c * l));
        break;
      case "YZX":
        ((this._x = o * I * C + f * c * l),
          (this._y = f * c * C + o * I * l),
          (this._z = f * I * l - o * c * C),
          (this._w = f * I * C - o * c * l));
        break;
      case "XZY":
        ((this._x = o * I * C - f * c * l),
          (this._y = f * c * C - o * I * l),
          (this._z = f * I * l + o * c * C),
          (this._w = f * I * C + o * c * l));
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + g);
    }
    return (e === !0 && this._onChangeCallback(), this);
  }
  setFromAxisAngle(A, e) {
    const t = e / 2,
      n = Math.sin(t);
    return (
      (this._x = A.x * n),
      (this._y = A.y * n),
      (this._z = A.z * n),
      (this._w = Math.cos(t)),
      this._onChangeCallback(),
      this
    );
  }
  setFromRotationMatrix(A) {
    const e = A.elements,
      t = e[0],
      n = e[4],
      a = e[8],
      g = e[1],
      i = e[5],
      r = e[9],
      f = e[2],
      I = e[6],
      C = e[10],
      o = t + i + C;
    if (o > 0) {
      const c = 0.5 / Math.sqrt(o + 1);
      ((this._w = 0.25 / c), (this._x = (I - r) * c), (this._y = (a - f) * c), (this._z = (g - n) * c));
    } else if (t > i && t > C) {
      const c = 2 * Math.sqrt(1 + t - i - C);
      ((this._w = (I - r) / c), (this._x = 0.25 * c), (this._y = (n + g) / c), (this._z = (a + f) / c));
    } else if (i > C) {
      const c = 2 * Math.sqrt(1 + i - t - C);
      ((this._w = (a - f) / c), (this._x = (n + g) / c), (this._y = 0.25 * c), (this._z = (r + I) / c));
    } else {
      const c = 2 * Math.sqrt(1 + C - t - i);
      ((this._w = (g - n) / c), (this._x = (a + f) / c), (this._y = (r + I) / c), (this._z = 0.25 * c));
    }
    return (this._onChangeCallback(), this);
  }
  setFromUnitVectors(A, e) {
    let t = A.dot(e) + 1;
    return (
      t < 1e-8
        ? ((t = 0),
          Math.abs(A.x) > Math.abs(A.z)
            ? ((this._x = -A.y), (this._y = A.x), (this._z = 0), (this._w = t))
            : ((this._x = 0), (this._y = -A.z), (this._z = A.y), (this._w = t)))
        : ((this._x = A.y * e.z - A.z * e.y),
          (this._y = A.z * e.x - A.x * e.z),
          (this._z = A.x * e.y - A.y * e.x),
          (this._w = t)),
      this.normalize()
    );
  }
  angleTo(A) {
    return 2 * Math.acos(Math.abs(HA(this.dot(A), -1, 1)));
  }
  rotateTowards(A, e) {
    const t = this.angleTo(A);
    if (t === 0) return this;
    const n = Math.min(1, e / t);
    return (this.slerp(A, n), this);
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return ((this._x *= -1), (this._y *= -1), (this._z *= -1), this._onChangeCallback(), this);
  }
  dot(A) {
    return this._x * A._x + this._y * A._y + this._z * A._z + this._w * A._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let A = this.length();
    return (
      A === 0
        ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
        : ((A = 1 / A),
          (this._x = this._x * A),
          (this._y = this._y * A),
          (this._z = this._z * A),
          (this._w = this._w * A)),
      this._onChangeCallback(),
      this
    );
  }
  multiply(A) {
    return this.multiplyQuaternions(this, A);
  }
  premultiply(A) {
    return this.multiplyQuaternions(A, this);
  }
  multiplyQuaternions(A, e) {
    const t = A._x,
      n = A._y,
      a = A._z,
      g = A._w,
      i = e._x,
      r = e._y,
      f = e._z,
      I = e._w;
    return (
      (this._x = t * I + g * i + n * f - a * r),
      (this._y = n * I + g * r + a * i - t * f),
      (this._z = a * I + g * f + t * r - n * i),
      (this._w = g * I - t * i - n * r - a * f),
      this._onChangeCallback(),
      this
    );
  }
  slerp(A, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(A);
    const t = this._x,
      n = this._y,
      a = this._z,
      g = this._w;
    let i = g * A._w + t * A._x + n * A._y + a * A._z;
    if (
      (i < 0
        ? ((this._w = -A._w), (this._x = -A._x), (this._y = -A._y), (this._z = -A._z), (i = -i))
        : this.copy(A),
      i >= 1)
    )
      return ((this._w = g), (this._x = t), (this._y = n), (this._z = a), this);
    const r = 1 - i * i;
    if (r <= Number.EPSILON) {
      const c = 1 - e;
      return (
        (this._w = c * g + e * this._w),
        (this._x = c * t + e * this._x),
        (this._y = c * n + e * this._y),
        (this._z = c * a + e * this._z),
        this.normalize(),
        this
      );
    }
    const f = Math.sqrt(r),
      I = Math.atan2(f, i),
      C = Math.sin((1 - e) * I) / f,
      o = Math.sin(e * I) / f;
    return (
      (this._w = g * C + this._w * o),
      (this._x = t * C + this._x * o),
      (this._y = n * C + this._y * o),
      (this._z = a * C + this._z * o),
      this._onChangeCallback(),
      this
    );
  }
  slerpQuaternions(A, e, t) {
    return this.copy(A).slerp(e, t);
  }
  random() {
    const A = 2 * Math.PI * Math.random(),
      e = 2 * Math.PI * Math.random(),
      t = Math.random(),
      n = Math.sqrt(1 - t),
      a = Math.sqrt(t);
    return this.set(n * Math.sin(A), n * Math.cos(A), a * Math.sin(e), a * Math.cos(e));
  }
  equals(A) {
    return A._x === this._x && A._y === this._y && A._z === this._z && A._w === this._w;
  }
  fromArray(A, e = 0) {
    return (
      (this._x = A[e]),
      (this._y = A[e + 1]),
      (this._z = A[e + 2]),
      (this._w = A[e + 3]),
      this._onChangeCallback(),
      this
    );
  }
  toArray(A = [], e = 0) {
    return ((A[e] = this._x), (A[e + 1] = this._y), (A[e + 2] = this._z), (A[e + 3] = this._w), A);
  }
  fromBufferAttribute(A, e) {
    return (
      (this._x = A.getX(e)),
      (this._y = A.getY(e)),
      (this._z = A.getZ(e)),
      (this._w = A.getW(e)),
      this._onChangeCallback(),
      this
    );
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(A) {
    return ((this._onChangeCallback = A), this);
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    (yield this._x, yield this._y, yield this._z, yield this._w);
  }
}
class W {
  constructor(A = 0, e = 0, t = 0) {
    ((W.prototype.isVector3 = !0), (this.x = A), (this.y = e), (this.z = t));
  }
  set(A, e, t) {
    return (t === void 0 && (t = this.z), (this.x = A), (this.y = e), (this.z = t), this);
  }
  setScalar(A) {
    return ((this.x = A), (this.y = A), (this.z = A), this);
  }
  setX(A) {
    return ((this.x = A), this);
  }
  setY(A) {
    return ((this.y = A), this);
  }
  setZ(A) {
    return ((this.z = A), this);
  }
  setComponent(A, e) {
    switch (A) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + A);
    }
    return this;
  }
  getComponent(A) {
    switch (A) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + A);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(A) {
    return ((this.x = A.x), (this.y = A.y), (this.z = A.z), this);
  }
  add(A) {
    return ((this.x += A.x), (this.y += A.y), (this.z += A.z), this);
  }
  addScalar(A) {
    return ((this.x += A), (this.y += A), (this.z += A), this);
  }
  addVectors(A, e) {
    return ((this.x = A.x + e.x), (this.y = A.y + e.y), (this.z = A.z + e.z), this);
  }
  addScaledVector(A, e) {
    return ((this.x += A.x * e), (this.y += A.y * e), (this.z += A.z * e), this);
  }
  sub(A) {
    return ((this.x -= A.x), (this.y -= A.y), (this.z -= A.z), this);
  }
  subScalar(A) {
    return ((this.x -= A), (this.y -= A), (this.z -= A), this);
  }
  subVectors(A, e) {
    return ((this.x = A.x - e.x), (this.y = A.y - e.y), (this.z = A.z - e.z), this);
  }
  multiply(A) {
    return ((this.x *= A.x), (this.y *= A.y), (this.z *= A.z), this);
  }
  multiplyScalar(A) {
    return ((this.x *= A), (this.y *= A), (this.z *= A), this);
  }
  multiplyVectors(A, e) {
    return ((this.x = A.x * e.x), (this.y = A.y * e.y), (this.z = A.z * e.z), this);
  }
  applyEuler(A) {
    return this.applyQuaternion(eI.setFromEuler(A));
  }
  applyAxisAngle(A, e) {
    return this.applyQuaternion(eI.setFromAxisAngle(A, e));
  }
  applyMatrix3(A) {
    const e = this.x,
      t = this.y,
      n = this.z,
      a = A.elements;
    return (
      (this.x = a[0] * e + a[3] * t + a[6] * n),
      (this.y = a[1] * e + a[4] * t + a[7] * n),
      (this.z = a[2] * e + a[5] * t + a[8] * n),
      this
    );
  }
  applyNormalMatrix(A) {
    return this.applyMatrix3(A).normalize();
  }
  applyMatrix4(A) {
    const e = this.x,
      t = this.y,
      n = this.z,
      a = A.elements,
      g = 1 / (a[3] * e + a[7] * t + a[11] * n + a[15]);
    return (
      (this.x = (a[0] * e + a[4] * t + a[8] * n + a[12]) * g),
      (this.y = (a[1] * e + a[5] * t + a[9] * n + a[13]) * g),
      (this.z = (a[2] * e + a[6] * t + a[10] * n + a[14]) * g),
      this
    );
  }
  applyQuaternion(A) {
    const e = this.x,
      t = this.y,
      n = this.z,
      a = A.x,
      g = A.y,
      i = A.z,
      r = A.w,
      f = 2 * (g * n - i * t),
      I = 2 * (i * e - a * n),
      C = 2 * (a * t - g * e);
    return (
      (this.x = e + r * f + g * C - i * I),
      (this.y = t + r * I + i * f - a * C),
      (this.z = n + r * C + a * I - g * f),
      this
    );
  }
  project(A) {
    return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix);
  }
  unproject(A) {
    return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld);
  }
  transformDirection(A) {
    const e = this.x,
      t = this.y,
      n = this.z,
      a = A.elements;
    return (
      (this.x = a[0] * e + a[4] * t + a[8] * n),
      (this.y = a[1] * e + a[5] * t + a[9] * n),
      (this.z = a[2] * e + a[6] * t + a[10] * n),
      this.normalize()
    );
  }
  divide(A) {
    return ((this.x /= A.x), (this.y /= A.y), (this.z /= A.z), this);
  }
  divideScalar(A) {
    return this.multiplyScalar(1 / A);
  }
  min(A) {
    return (
      (this.x = Math.min(this.x, A.x)),
      (this.y = Math.min(this.y, A.y)),
      (this.z = Math.min(this.z, A.z)),
      this
    );
  }
  max(A) {
    return (
      (this.x = Math.max(this.x, A.x)),
      (this.y = Math.max(this.y, A.y)),
      (this.z = Math.max(this.z, A.z)),
      this
    );
  }
  clamp(A, e) {
    return (
      (this.x = HA(this.x, A.x, e.x)),
      (this.y = HA(this.y, A.y, e.y)),
      (this.z = HA(this.z, A.z, e.z)),
      this
    );
  }
  clampScalar(A, e) {
    return ((this.x = HA(this.x, A, e)), (this.y = HA(this.y, A, e)), (this.z = HA(this.z, A, e)), this);
  }
  clampLength(A, e) {
    const t = this.length();
    return this.divideScalar(t || 1).multiplyScalar(HA(t, A, e));
  }
  floor() {
    return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), (this.z = Math.floor(this.z)), this);
  }
  ceil() {
    return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), (this.z = Math.ceil(this.z)), this);
  }
  round() {
    return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), (this.z = Math.round(this.z)), this);
  }
  roundToZero() {
    return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), (this.z = Math.trunc(this.z)), this);
  }
  negate() {
    return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this);
  }
  dot(A) {
    return this.x * A.x + this.y * A.y + this.z * A.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(A) {
    return this.normalize().multiplyScalar(A);
  }
  lerp(A, e) {
    return ((this.x += (A.x - this.x) * e), (this.y += (A.y - this.y) * e), (this.z += (A.z - this.z) * e), this);
  }
  lerpVectors(A, e, t) {
    return (
      (this.x = A.x + (e.x - A.x) * t),
      (this.y = A.y + (e.y - A.y) * t),
      (this.z = A.z + (e.z - A.z) * t),
      this
    );
  }
  cross(A) {
    return this.crossVectors(this, A);
  }
  crossVectors(A, e) {
    const t = A.x,
      n = A.y,
      a = A.z,
      g = e.x,
      i = e.y,
      r = e.z;
    return ((this.x = n * r - a * i), (this.y = a * g - t * r), (this.z = t * i - n * g), this);
  }
  projectOnVector(A) {
    const e = A.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const t = A.dot(this) / e;
    return this.copy(A).multiplyScalar(t);
  }
  projectOnPlane(A) {
    return (fi.copy(this).projectOnVector(A), this.sub(fi));
  }
  reflect(A) {
    return this.sub(fi.copy(A).multiplyScalar(2 * this.dot(A)));
  }
  angleTo(A) {
    const e = Math.sqrt(this.lengthSq() * A.lengthSq());
    if (e === 0) return Math.PI / 2;
    const t = this.dot(A) / e;
    return Math.acos(HA(t, -1, 1));
  }
  distanceTo(A) {
    return Math.sqrt(this.distanceToSquared(A));
  }
  distanceToSquared(A) {
    const e = this.x - A.x,
      t = this.y - A.y,
      n = this.z - A.z;
    return e * e + t * t + n * n;
  }
  manhattanDistanceTo(A) {
    return Math.abs(this.x - A.x) + Math.abs(this.y - A.y) + Math.abs(this.z - A.z);
  }
  setFromSpherical(A) {
    return this.setFromSphericalCoords(A.radius, A.phi, A.theta);
  }
  setFromSphericalCoords(A, e, t) {
    const n = Math.sin(e) * A;
    return ((this.x = n * Math.sin(t)), (this.y = Math.cos(e) * A), (this.z = n * Math.cos(t)), this);
  }
  setFromCylindrical(A) {
    return this.setFromCylindricalCoords(A.radius, A.theta, A.y);
  }
  setFromCylindricalCoords(A, e, t) {
    return ((this.x = A * Math.sin(e)), (this.y = t), (this.z = A * Math.cos(e)), this);
  }
  setFromMatrixPosition(A) {
    const e = A.elements;
    return ((this.x = e[12]), (this.y = e[13]), (this.z = e[14]), this);
  }
  setFromMatrixScale(A) {
    const e = this.setFromMatrixColumn(A, 0).length(),
      t = this.setFromMatrixColumn(A, 1).length(),
      n = this.setFromMatrixColumn(A, 2).length();
    return ((this.x = e), (this.y = t), (this.z = n), this);
  }
  setFromMatrixColumn(A, e) {
    return this.fromArray(A.elements, e * 4);
  }
  setFromMatrix3Column(A, e) {
    return this.fromArray(A.elements, e * 3);
  }
  setFromEuler(A) {
    return ((this.x = A._x), (this.y = A._y), (this.z = A._z), this);
  }
  setFromColor(A) {
    return ((this.x = A.r), (this.y = A.g), (this.z = A.b), this);
  }
  equals(A) {
    return A.x === this.x && A.y === this.y && A.z === this.z;
  }
  fromArray(A, e = 0) {
    return ((this.x = A[e]), (this.y = A[e + 1]), (this.z = A[e + 2]), this);
  }
  toArray(A = [], e = 0) {
    return ((A[e] = this.x), (A[e + 1] = this.y), (A[e + 2] = this.z), A);
  }
  fromBufferAttribute(A, e) {
    return ((this.x = A.getX(e)), (this.y = A.getY(e)), (this.z = A.getZ(e)), this);
  }
  random() {
    return ((this.x = Math.random()), (this.y = Math.random()), (this.z = Math.random()), this);
  }
  randomDirection() {
    const A = Math.random() * Math.PI * 2,
      e = Math.random() * 2 - 1,
      t = Math.sqrt(1 - e * e);
    return ((this.x = t * Math.cos(A)), (this.y = e), (this.z = t * Math.sin(A)), this);
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y, yield this.z);
  }
}
const fi = new W(),
  eI = new Qn();
class FA {
  constructor(A, e, t, n, a, g, i, r, f) {
    ((FA.prototype.isMatrix3 = !0),
      (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
      A !== void 0 && this.set(A, e, t, n, a, g, i, r, f));
  }
  set(A, e, t, n, a, g, i, r, f) {
    const I = this.elements;
    return (
      (I[0] = A),
      (I[1] = n),
      (I[2] = i),
      (I[3] = e),
      (I[4] = a),
      (I[5] = r),
      (I[6] = t),
      (I[7] = g),
      (I[8] = f),
      this
    );
  }
  identity() {
    return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
  }
  copy(A) {
    const e = this.elements,
      t = A.elements;
    return (
      (e[0] = t[0]),
      (e[1] = t[1]),
      (e[2] = t[2]),
      (e[3] = t[3]),
      (e[4] = t[4]),
      (e[5] = t[5]),
      (e[6] = t[6]),
      (e[7] = t[7]),
      (e[8] = t[8]),
      this
    );
  }
  extractBasis(A, e, t) {
    return (
      A.setFromMatrix3Column(this, 0),
      e.setFromMatrix3Column(this, 1),
      t.setFromMatrix3Column(this, 2),
      this
    );
  }
  setFromMatrix4(A) {
    const e = A.elements;
    return (this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this);
  }
  multiply(A) {
    return this.multiplyMatrices(this, A);
  }
  premultiply(A) {
    return this.multiplyMatrices(A, this);
  }
  multiplyMatrices(A, e) {
    const t = A.elements,
      n = e.elements,
      a = this.elements,
      g = t[0],
      i = t[3],
      r = t[6],
      f = t[1],
      I = t[4],
      C = t[7],
      o = t[2],
      c = t[5],
      l = t[8],
      v = n[0],
      w = n[3],
      B = n[6],
      z = n[1],
      p = n[4],
      d = n[7],
      M = n[2],
      Q = n[5],
      m = n[8];
    return (
      (a[0] = g * v + i * z + r * M),
      (a[3] = g * w + i * p + r * Q),
      (a[6] = g * B + i * d + r * m),
      (a[1] = f * v + I * z + C * M),
      (a[4] = f * w + I * p + C * Q),
      (a[7] = f * B + I * d + C * m),
      (a[2] = o * v + c * z + l * M),
      (a[5] = o * w + c * p + l * Q),
      (a[8] = o * B + c * d + l * m),
      this
    );
  }
  multiplyScalar(A) {
    const e = this.elements;
    return (
      (e[0] *= A),
      (e[3] *= A),
      (e[6] *= A),
      (e[1] *= A),
      (e[4] *= A),
      (e[7] *= A),
      (e[2] *= A),
      (e[5] *= A),
      (e[8] *= A),
      this
    );
  }
  determinant() {
    const A = this.elements,
      e = A[0],
      t = A[1],
      n = A[2],
      a = A[3],
      g = A[4],
      i = A[5],
      r = A[6],
      f = A[7],
      I = A[8];
    return e * g * I - e * i * f - t * a * I + t * i * r + n * a * f - n * g * r;
  }
  invert() {
    const A = this.elements,
      e = A[0],
      t = A[1],
      n = A[2],
      a = A[3],
      g = A[4],
      i = A[5],
      r = A[6],
      f = A[7],
      I = A[8],
      C = I * g - i * f,
      o = i * r - I * a,
      c = f * a - g * r,
      l = e * C + t * o + n * c;
    if (l === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const v = 1 / l;
    return (
      (A[0] = C * v),
      (A[1] = (n * f - I * t) * v),
      (A[2] = (i * t - n * g) * v),
      (A[3] = o * v),
      (A[4] = (I * e - n * r) * v),
      (A[5] = (n * a - i * e) * v),
      (A[6] = c * v),
      (A[7] = (t * r - f * e) * v),
      (A[8] = (g * e - t * a) * v),
      this
    );
  }
  transpose() {
    let A;
    const e = this.elements;
    return (
      (A = e[1]),
      (e[1] = e[3]),
      (e[3] = A),
      (A = e[2]),
      (e[2] = e[6]),
      (e[6] = A),
      (A = e[5]),
      (e[5] = e[7]),
      (e[7] = A),
      this
    );
  }
  getNormalMatrix(A) {
    return this.setFromMatrix4(A).invert().transpose();
  }
  transposeIntoArray(A) {
    const e = this.elements;
    return (
      (A[0] = e[0]),
      (A[1] = e[3]),
      (A[2] = e[6]),
      (A[3] = e[1]),
      (A[4] = e[4]),
      (A[5] = e[7]),
      (A[6] = e[2]),
      (A[7] = e[5]),
      (A[8] = e[8]),
      this
    );
  }
  setUvTransform(A, e, t, n, a, g, i) {
    const r = Math.cos(a),
      f = Math.sin(a);
    return (
      this.set(t * r, t * f, -t * (r * g + f * i) + g + A, -n * f, n * r, -n * (-f * g + r * i) + i + e, 0, 0, 1),
      this
    );
  }
  scale(A, e) {
    return (this.premultiply(Ii.makeScale(A, e)), this);
  }
  rotate(A) {
    return (this.premultiply(Ii.makeRotation(-A)), this);
  }
  translate(A, e) {
    return (this.premultiply(Ii.makeTranslation(A, e)), this);
  }
  makeTranslation(A, e) {
    return (A.isVector2 ? this.set(1, 0, A.x, 0, 1, A.y, 0, 0, 1) : this.set(1, 0, A, 0, 1, e, 0, 0, 1), this);
  }
  makeRotation(A) {
    const e = Math.cos(A),
      t = Math.sin(A);
    return (this.set(e, -t, 0, t, e, 0, 0, 0, 1), this);
  }
  makeScale(A, e) {
    return (this.set(A, 0, 0, 0, e, 0, 0, 0, 1), this);
  }
  equals(A) {
    const e = this.elements,
      t = A.elements;
    for (let n = 0; n < 9; n++) if (e[n] !== t[n]) return !1;
    return !0;
  }
  fromArray(A, e = 0) {
    for (let t = 0; t < 9; t++) this.elements[t] = A[t + e];
    return this;
  }
  toArray(A = [], e = 0) {
    const t = this.elements;
    return (
      (A[e] = t[0]),
      (A[e + 1] = t[1]),
      (A[e + 2] = t[2]),
      (A[e + 3] = t[3]),
      (A[e + 4] = t[4]),
      (A[e + 5] = t[5]),
      (A[e + 6] = t[6]),
      (A[e + 7] = t[7]),
      (A[e + 8] = t[8]),
      A
    );
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const Ii = new FA();
function GC(s) {
  for (let A = s.length - 1; A >= 0; --A) if (s[A] >= 65535) return !0;
  return !1;
}
function Qa(s) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", s);
}
function wB() {
  const s = Qa("canvas");
  return ((s.style.display = "block"), s);
}
const tI = {};
function ha(s) {
  s in tI || ((tI[s] = !0), console.warn(s));
}
function lB(s, A, e) {
  return new Promise(function (t, n) {
    function a() {
      switch (s.clientWaitSync(A, s.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case s.WAIT_FAILED:
          n();
          break;
        case s.TIMEOUT_EXPIRED:
          setTimeout(a, e);
          break;
        default:
          t();
      }
    }
    setTimeout(a, e);
  });
}
const nI = new FA().set(
    0.4123908,
    0.3575843,
    0.1804808,
    0.212639,
    0.7151687,
    0.0721923,
    0.0193308,
    0.1191948,
    0.9505322,
  ),
  sI = new FA().set(
    3.2409699,
    -1.5373832,
    -0.4986108,
    -0.9692436,
    1.8759675,
    0.0415551,
    0.0556301,
    -0.203977,
    1.0569715,
  );
function dB() {
  const s = {
      enabled: !0,
      workingColorSpace: qe,
      spaces: {},
      convert: function (n, a, g) {
        return (
          this.enabled === !1 ||
            a === g ||
            !a ||
            !g ||
            (this.spaces[a].transfer === ge && ((n.r = tn(n.r)), (n.g = tn(n.g)), (n.b = tn(n.b))),
            this.spaces[a].primaries !== this.spaces[g].primaries &&
              (n.applyMatrix3(this.spaces[a].toXYZ), n.applyMatrix3(this.spaces[g].fromXYZ)),
            this.spaces[g].transfer === ge && ((n.r = Qs(n.r)), (n.g = Qs(n.g)), (n.b = Qs(n.b)))),
          n
        );
      },
      workingToColorSpace: function (n, a) {
        return this.convert(n, this.workingColorSpace, a);
      },
      colorSpaceToWorking: function (n, a) {
        return this.convert(n, a, this.workingColorSpace);
      },
      getPrimaries: function (n) {
        return this.spaces[n].primaries;
      },
      getTransfer: function (n) {
        return n === dn ? Wg : this.spaces[n].transfer;
      },
      getToneMappingMode: function (n) {
        return this.spaces[n].outputColorSpaceConfig.toneMappingMode || "standard";
      },
      getLuminanceCoefficients: function (n, a = this.workingColorSpace) {
        return n.fromArray(this.spaces[a].luminanceCoefficients);
      },
      define: function (n) {
        Object.assign(this.spaces, n);
      },
      _getMatrix: function (n, a, g) {
        return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[g].fromXYZ);
      },
      _getDrawingBufferColorSpace: function (n) {
        return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace;
      },
      _getUnpackColorSpace: function (n = this.workingColorSpace) {
        return this.spaces[n].workingColorSpaceConfig.unpackColorSpace;
      },
      fromWorkingColorSpace: function (n, a) {
        return (
          ha("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),
          s.workingToColorSpace(n, a)
        );
      },
      toWorkingColorSpace: function (n, a) {
        return (
          ha("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),
          s.colorSpaceToWorking(n, a)
        );
      },
    },
    A = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
    e = [0.2126, 0.7152, 0.0722],
    t = [0.3127, 0.329];
  return (
    s.define({
      [qe]: {
        primaries: A,
        whitePoint: t,
        transfer: Wg,
        toXYZ: nI,
        fromXYZ: sI,
        luminanceCoefficients: e,
        workingColorSpaceConfig: { unpackColorSpace: ve },
        outputColorSpaceConfig: { drawingBufferColorSpace: ve },
      },
      [ve]: {
        primaries: A,
        whitePoint: t,
        transfer: ge,
        toXYZ: nI,
        fromXYZ: sI,
        luminanceCoefficients: e,
        outputColorSpaceConfig: { drawingBufferColorSpace: ve },
      },
    }),
    s
  );
}
const KA = dB();
function tn(s) {
  return s < 0.04045 ? s * 0.0773993808 : Math.pow(s * 0.9478672986 + 0.0521327014, 2.4);
}
function Qs(s) {
  return s < 0.0031308 ? s * 12.92 : 1.055 * Math.pow(s, 0.41666) - 0.055;
}
let ts;
class vB {
  static getDataURL(A, e = "image/png") {
    if (/^data:/i.test(A.src) || typeof HTMLCanvasElement > "u") return A.src;
    let t;
    if (A instanceof HTMLCanvasElement) t = A;
    else {
      (ts === void 0 && (ts = Qa("canvas")), (ts.width = A.width), (ts.height = A.height));
      const n = ts.getContext("2d");
      (A instanceof ImageData ? n.putImageData(A, 0, 0) : n.drawImage(A, 0, 0, A.width, A.height), (t = ts));
    }
    return t.toDataURL(e);
  }
  static sRGBToLinear(A) {
    if (
      (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement) ||
      (typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement) ||
      (typeof ImageBitmap < "u" && A instanceof ImageBitmap)
    ) {
      const e = Qa("canvas");
      ((e.width = A.width), (e.height = A.height));
      const t = e.getContext("2d");
      t.drawImage(A, 0, 0, A.width, A.height);
      const n = t.getImageData(0, 0, A.width, A.height),
        a = n.data;
      for (let g = 0; g < a.length; g++) a[g] = tn(a[g] / 255) * 255;
      return (t.putImageData(n, 0, 0), e);
    } else if (A.data) {
      const e = A.data.slice(0);
      for (let t = 0; t < e.length; t++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray
          ? (e[t] = Math.floor(tn(e[t] / 255) * 255))
          : (e[t] = tn(e[t]));
      return { data: e, width: A.width, height: A.height };
    } else
      return (
        console.warn(
          "THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.",
        ),
        A
      );
  }
}
let DB = 0;
class Cf {
  constructor(A = null) {
    ((this.isSource = !0),
      Object.defineProperty(this, "id", { value: DB++ }),
      (this.uuid = mt()),
      (this.data = A),
      (this.dataReady = !0),
      (this.version = 0));
  }
  getSize(A) {
    const e = this.data;
    return (
      typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement
        ? A.set(e.videoWidth, e.videoHeight, 0)
        : e instanceof VideoFrame
          ? A.set(e.displayHeight, e.displayWidth, 0)
          : e !== null
            ? A.set(e.width, e.height, e.depth || 0)
            : A.set(0, 0, 0),
      A
    );
  }
  set needsUpdate(A) {
    A === !0 && this.version++;
  }
  toJSON(A) {
    const e = A === void 0 || typeof A == "string";
    if (!e && A.images[this.uuid] !== void 0) return A.images[this.uuid];
    const t = { uuid: this.uuid, url: "" },
      n = this.data;
    if (n !== null) {
      let a;
      if (Array.isArray(n)) {
        a = [];
        for (let g = 0, i = n.length; g < i; g++) n[g].isDataTexture ? a.push(Ci(n[g].image)) : a.push(Ci(n[g]));
      } else a = Ci(n);
      t.url = a;
    }
    return (e || (A.images[this.uuid] = t), t);
  }
}
function Ci(s) {
  return (typeof HTMLImageElement < "u" && s instanceof HTMLImageElement) ||
    (typeof HTMLCanvasElement < "u" && s instanceof HTMLCanvasElement) ||
    (typeof ImageBitmap < "u" && s instanceof ImageBitmap)
    ? vB.getDataURL(s)
    : s.data
      ? { data: Array.from(s.data), width: s.width, height: s.height, type: s.data.constructor.name }
      : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let pB = 0;
const oi = new W();
class pe extends Ts {
  constructor(
    A = pe.DEFAULT_IMAGE,
    e = pe.DEFAULT_MAPPING,
    t = Dn,
    n = Dn,
    a = me,
    g = bt,
    i = wt,
    r = yt,
    f = pe.DEFAULT_ANISOTROPY,
    I = dn,
  ) {
    (super(),
      (this.isTexture = !0),
      Object.defineProperty(this, "id", { value: pB++ }),
      (this.uuid = mt()),
      (this.name = ""),
      (this.source = new Cf(A)),
      (this.mipmaps = []),
      (this.mapping = e),
      (this.channel = 0),
      (this.wrapS = t),
      (this.wrapT = n),
      (this.magFilter = a),
      (this.minFilter = g),
      (this.anisotropy = f),
      (this.format = i),
      (this.internalFormat = null),
      (this.type = r),
      (this.offset = new GA(0, 0)),
      (this.repeat = new GA(1, 1)),
      (this.center = new GA(0, 0)),
      (this.rotation = 0),
      (this.matrixAutoUpdate = !0),
      (this.matrix = new FA()),
      (this.generateMipmaps = !0),
      (this.premultiplyAlpha = !1),
      (this.flipY = !0),
      (this.unpackAlignment = 4),
      (this.colorSpace = I),
      (this.userData = {}),
      (this.updateRanges = []),
      (this.version = 0),
      (this.onUpdate = null),
      (this.renderTarget = null),
      (this.isRenderTargetTexture = !1),
      (this.isArrayTexture = !!(A && A.depth && A.depth > 1)),
      (this.pmremVersion = 0));
  }
  get width() {
    return this.source.getSize(oi).x;
  }
  get height() {
    return this.source.getSize(oi).y;
  }
  get depth() {
    return this.source.getSize(oi).z;
  }
  get image() {
    return this.source.data;
  }
  set image(A = null) {
    this.source.data = A;
  }
  updateMatrix() {
    this.matrix.setUvTransform(
      this.offset.x,
      this.offset.y,
      this.repeat.x,
      this.repeat.y,
      this.rotation,
      this.center.x,
      this.center.y,
    );
  }
  addUpdateRange(A, e) {
    this.updateRanges.push({ start: A, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    return (
      (this.name = A.name),
      (this.source = A.source),
      (this.mipmaps = A.mipmaps.slice(0)),
      (this.mapping = A.mapping),
      (this.channel = A.channel),
      (this.wrapS = A.wrapS),
      (this.wrapT = A.wrapT),
      (this.magFilter = A.magFilter),
      (this.minFilter = A.minFilter),
      (this.anisotropy = A.anisotropy),
      (this.format = A.format),
      (this.internalFormat = A.internalFormat),
      (this.type = A.type),
      this.offset.copy(A.offset),
      this.repeat.copy(A.repeat),
      this.center.copy(A.center),
      (this.rotation = A.rotation),
      (this.matrixAutoUpdate = A.matrixAutoUpdate),
      this.matrix.copy(A.matrix),
      (this.generateMipmaps = A.generateMipmaps),
      (this.premultiplyAlpha = A.premultiplyAlpha),
      (this.flipY = A.flipY),
      (this.unpackAlignment = A.unpackAlignment),
      (this.colorSpace = A.colorSpace),
      (this.renderTarget = A.renderTarget),
      (this.isRenderTargetTexture = A.isRenderTargetTexture),
      (this.isArrayTexture = A.isArrayTexture),
      (this.userData = JSON.parse(JSON.stringify(A.userData))),
      (this.needsUpdate = !0),
      this
    );
  }
  setValues(A) {
    for (const e in A) {
      const t = A[e];
      if (t === void 0) {
        console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);
        continue;
      }
      const n = this[e];
      if (n === void 0) {
        console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);
        continue;
      }
      (n && t && n.isVector2 && t.isVector2) ||
      (n && t && n.isVector3 && t.isVector3) ||
      (n && t && n.isMatrix3 && t.isMatrix3)
        ? n.copy(t)
        : (this[e] = t);
    }
  }
  toJSON(A) {
    const e = A === void 0 || typeof A == "string";
    if (!e && A.textures[this.uuid] !== void 0) return A.textures[this.uuid];
    const t = {
      metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(A).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment,
    };
    return (
      Object.keys(this.userData).length > 0 && (t.userData = this.userData),
      e || (A.textures[this.uuid] = t),
      t
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(A) {
    if (this.mapping !== kC) return A;
    if ((A.applyMatrix3(this.matrix), A.x < 0 || A.x > 1))
      switch (this.wrapS) {
        case Tt:
          A.x = A.x - Math.floor(A.x);
          break;
        case Dn:
          A.x = A.x < 0 ? 0 : 1;
          break;
        case xg:
          Math.abs(Math.floor(A.x) % 2) === 1 ? (A.x = Math.ceil(A.x) - A.x) : (A.x = A.x - Math.floor(A.x));
          break;
      }
    if (A.y < 0 || A.y > 1)
      switch (this.wrapT) {
        case Tt:
          A.y = A.y - Math.floor(A.y);
          break;
        case Dn:
          A.y = A.y < 0 ? 0 : 1;
          break;
        case xg:
          Math.abs(Math.floor(A.y) % 2) === 1 ? (A.y = Math.ceil(A.y) - A.y) : (A.y = A.y - Math.floor(A.y));
          break;
      }
    return (this.flipY && (A.y = 1 - A.y), A);
  }
  set needsUpdate(A) {
    A === !0 && (this.version++, (this.source.needsUpdate = !0));
  }
  set needsPMREMUpdate(A) {
    A === !0 && this.pmremVersion++;
  }
}
pe.DEFAULT_IMAGE = null;
pe.DEFAULT_MAPPING = kC;
pe.DEFAULT_ANISOTROPY = 1;
class Ae {
  constructor(A = 0, e = 0, t = 0, n = 1) {
    ((Ae.prototype.isVector4 = !0), (this.x = A), (this.y = e), (this.z = t), (this.w = n));
  }
  get width() {
    return this.z;
  }
  set width(A) {
    this.z = A;
  }
  get height() {
    return this.w;
  }
  set height(A) {
    this.w = A;
  }
  set(A, e, t, n) {
    return ((this.x = A), (this.y = e), (this.z = t), (this.w = n), this);
  }
  setScalar(A) {
    return ((this.x = A), (this.y = A), (this.z = A), (this.w = A), this);
  }
  setX(A) {
    return ((this.x = A), this);
  }
  setY(A) {
    return ((this.y = A), this);
  }
  setZ(A) {
    return ((this.z = A), this);
  }
  setW(A) {
    return ((this.w = A), this);
  }
  setComponent(A, e) {
    switch (A) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + A);
    }
    return this;
  }
  getComponent(A) {
    switch (A) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + A);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(A) {
    return ((this.x = A.x), (this.y = A.y), (this.z = A.z), (this.w = A.w !== void 0 ? A.w : 1), this);
  }
  add(A) {
    return ((this.x += A.x), (this.y += A.y), (this.z += A.z), (this.w += A.w), this);
  }
  addScalar(A) {
    return ((this.x += A), (this.y += A), (this.z += A), (this.w += A), this);
  }
  addVectors(A, e) {
    return ((this.x = A.x + e.x), (this.y = A.y + e.y), (this.z = A.z + e.z), (this.w = A.w + e.w), this);
  }
  addScaledVector(A, e) {
    return ((this.x += A.x * e), (this.y += A.y * e), (this.z += A.z * e), (this.w += A.w * e), this);
  }
  sub(A) {
    return ((this.x -= A.x), (this.y -= A.y), (this.z -= A.z), (this.w -= A.w), this);
  }
  subScalar(A) {
    return ((this.x -= A), (this.y -= A), (this.z -= A), (this.w -= A), this);
  }
  subVectors(A, e) {
    return ((this.x = A.x - e.x), (this.y = A.y - e.y), (this.z = A.z - e.z), (this.w = A.w - e.w), this);
  }
  multiply(A) {
    return ((this.x *= A.x), (this.y *= A.y), (this.z *= A.z), (this.w *= A.w), this);
  }
  multiplyScalar(A) {
    return ((this.x *= A), (this.y *= A), (this.z *= A), (this.w *= A), this);
  }
  applyMatrix4(A) {
    const e = this.x,
      t = this.y,
      n = this.z,
      a = this.w,
      g = A.elements;
    return (
      (this.x = g[0] * e + g[4] * t + g[8] * n + g[12] * a),
      (this.y = g[1] * e + g[5] * t + g[9] * n + g[13] * a),
      (this.z = g[2] * e + g[6] * t + g[10] * n + g[14] * a),
      (this.w = g[3] * e + g[7] * t + g[11] * n + g[15] * a),
      this
    );
  }
  divide(A) {
    return ((this.x /= A.x), (this.y /= A.y), (this.z /= A.z), (this.w /= A.w), this);
  }
  divideScalar(A) {
    return this.multiplyScalar(1 / A);
  }
  setAxisAngleFromQuaternion(A) {
    this.w = 2 * Math.acos(A.w);
    const e = Math.sqrt(1 - A.w * A.w);
    return (
      e < 1e-4
        ? ((this.x = 1), (this.y = 0), (this.z = 0))
        : ((this.x = A.x / e), (this.y = A.y / e), (this.z = A.z / e)),
      this
    );
  }
  setAxisAngleFromRotationMatrix(A) {
    let e, t, n, a;
    const r = A.elements,
      f = r[0],
      I = r[4],
      C = r[8],
      o = r[1],
      c = r[5],
      l = r[9],
      v = r[2],
      w = r[6],
      B = r[10];
    if (Math.abs(I - o) < 0.01 && Math.abs(C - v) < 0.01 && Math.abs(l - w) < 0.01) {
      if (Math.abs(I + o) < 0.1 && Math.abs(C + v) < 0.1 && Math.abs(l + w) < 0.1 && Math.abs(f + c + B - 3) < 0.1)
        return (this.set(1, 0, 0, 0), this);
      e = Math.PI;
      const p = (f + 1) / 2,
        d = (c + 1) / 2,
        M = (B + 1) / 2,
        Q = (I + o) / 4,
        m = (C + v) / 4,
        N = (l + w) / 4;
      return (
        p > d && p > M
          ? p < 0.01
            ? ((t = 0), (n = 0.707106781), (a = 0.707106781))
            : ((t = Math.sqrt(p)), (n = Q / t), (a = m / t))
          : d > M
            ? d < 0.01
              ? ((t = 0.707106781), (n = 0), (a = 0.707106781))
              : ((n = Math.sqrt(d)), (t = Q / n), (a = N / n))
            : M < 0.01
              ? ((t = 0.707106781), (n = 0.707106781), (a = 0))
              : ((a = Math.sqrt(M)), (t = m / a), (n = N / a)),
        this.set(t, n, a, e),
        this
      );
    }
    let z = Math.sqrt((w - l) * (w - l) + (C - v) * (C - v) + (o - I) * (o - I));
    return (
      Math.abs(z) < 0.001 && (z = 1),
      (this.x = (w - l) / z),
      (this.y = (C - v) / z),
      (this.z = (o - I) / z),
      (this.w = Math.acos((f + c + B - 1) / 2)),
      this
    );
  }
  setFromMatrixPosition(A) {
    const e = A.elements;
    return ((this.x = e[12]), (this.y = e[13]), (this.z = e[14]), (this.w = e[15]), this);
  }
  min(A) {
    return (
      (this.x = Math.min(this.x, A.x)),
      (this.y = Math.min(this.y, A.y)),
      (this.z = Math.min(this.z, A.z)),
      (this.w = Math.min(this.w, A.w)),
      this
    );
  }
  max(A) {
    return (
      (this.x = Math.max(this.x, A.x)),
      (this.y = Math.max(this.y, A.y)),
      (this.z = Math.max(this.z, A.z)),
      (this.w = Math.max(this.w, A.w)),
      this
    );
  }
  clamp(A, e) {
    return (
      (this.x = HA(this.x, A.x, e.x)),
      (this.y = HA(this.y, A.y, e.y)),
      (this.z = HA(this.z, A.z, e.z)),
      (this.w = HA(this.w, A.w, e.w)),
      this
    );
  }
  clampScalar(A, e) {
    return (
      (this.x = HA(this.x, A, e)),
      (this.y = HA(this.y, A, e)),
      (this.z = HA(this.z, A, e)),
      (this.w = HA(this.w, A, e)),
      this
    );
  }
  clampLength(A, e) {
    const t = this.length();
    return this.divideScalar(t || 1).multiplyScalar(HA(t, A, e));
  }
  floor() {
    return (
      (this.x = Math.floor(this.x)),
      (this.y = Math.floor(this.y)),
      (this.z = Math.floor(this.z)),
      (this.w = Math.floor(this.w)),
      this
    );
  }
  ceil() {
    return (
      (this.x = Math.ceil(this.x)),
      (this.y = Math.ceil(this.y)),
      (this.z = Math.ceil(this.z)),
      (this.w = Math.ceil(this.w)),
      this
    );
  }
  round() {
    return (
      (this.x = Math.round(this.x)),
      (this.y = Math.round(this.y)),
      (this.z = Math.round(this.z)),
      (this.w = Math.round(this.w)),
      this
    );
  }
  roundToZero() {
    return (
      (this.x = Math.trunc(this.x)),
      (this.y = Math.trunc(this.y)),
      (this.z = Math.trunc(this.z)),
      (this.w = Math.trunc(this.w)),
      this
    );
  }
  negate() {
    return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), (this.w = -this.w), this);
  }
  dot(A) {
    return this.x * A.x + this.y * A.y + this.z * A.z + this.w * A.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(A) {
    return this.normalize().multiplyScalar(A);
  }
  lerp(A, e) {
    return (
      (this.x += (A.x - this.x) * e),
      (this.y += (A.y - this.y) * e),
      (this.z += (A.z - this.z) * e),
      (this.w += (A.w - this.w) * e),
      this
    );
  }
  lerpVectors(A, e, t) {
    return (
      (this.x = A.x + (e.x - A.x) * t),
      (this.y = A.y + (e.y - A.y) * t),
      (this.z = A.z + (e.z - A.z) * t),
      (this.w = A.w + (e.w - A.w) * t),
      this
    );
  }
  equals(A) {
    return A.x === this.x && A.y === this.y && A.z === this.z && A.w === this.w;
  }
  fromArray(A, e = 0) {
    return ((this.x = A[e]), (this.y = A[e + 1]), (this.z = A[e + 2]), (this.w = A[e + 3]), this);
  }
  toArray(A = [], e = 0) {
    return ((A[e] = this.x), (A[e + 1] = this.y), (A[e + 2] = this.z), (A[e + 3] = this.w), A);
  }
  fromBufferAttribute(A, e) {
    return ((this.x = A.getX(e)), (this.y = A.getY(e)), (this.z = A.getZ(e)), (this.w = A.getW(e)), this);
  }
  random() {
    return (
      (this.x = Math.random()),
      (this.y = Math.random()),
      (this.z = Math.random()),
      (this.w = Math.random()),
      this
    );
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y, yield this.z, yield this.w);
  }
}
class uB extends Ts {
  constructor(A = 1, e = 1, t = {}) {
    (super(),
      (t = Object.assign(
        {
          generateMipmaps: !1,
          internalFormat: null,
          minFilter: me,
          depthBuffer: !0,
          stencilBuffer: !1,
          resolveDepthBuffer: !0,
          resolveStencilBuffer: !0,
          depthTexture: null,
          samples: 0,
          count: 1,
          depth: 1,
          multiview: !1,
        },
        t,
      )),
      (this.isRenderTarget = !0),
      (this.width = A),
      (this.height = e),
      (this.depth = t.depth),
      (this.scissor = new Ae(0, 0, A, e)),
      (this.scissorTest = !1),
      (this.viewport = new Ae(0, 0, A, e)));
    const n = { width: A, height: e, depth: t.depth },
      a = new pe(n);
    this.textures = [];
    const g = t.count;
    for (let i = 0; i < g; i++)
      ((this.textures[i] = a.clone()),
        (this.textures[i].isRenderTargetTexture = !0),
        (this.textures[i].renderTarget = this));
    (this._setTextureOptions(t),
      (this.depthBuffer = t.depthBuffer),
      (this.stencilBuffer = t.stencilBuffer),
      (this.resolveDepthBuffer = t.resolveDepthBuffer),
      (this.resolveStencilBuffer = t.resolveStencilBuffer),
      (this._depthTexture = null),
      (this.depthTexture = t.depthTexture),
      (this.samples = t.samples),
      (this.multiview = t.multiview));
  }
  _setTextureOptions(A = {}) {
    const e = { minFilter: me, generateMipmaps: !1, flipY: !1, internalFormat: null };
    (A.mapping !== void 0 && (e.mapping = A.mapping),
      A.wrapS !== void 0 && (e.wrapS = A.wrapS),
      A.wrapT !== void 0 && (e.wrapT = A.wrapT),
      A.wrapR !== void 0 && (e.wrapR = A.wrapR),
      A.magFilter !== void 0 && (e.magFilter = A.magFilter),
      A.minFilter !== void 0 && (e.minFilter = A.minFilter),
      A.format !== void 0 && (e.format = A.format),
      A.type !== void 0 && (e.type = A.type),
      A.anisotropy !== void 0 && (e.anisotropy = A.anisotropy),
      A.colorSpace !== void 0 && (e.colorSpace = A.colorSpace),
      A.flipY !== void 0 && (e.flipY = A.flipY),
      A.generateMipmaps !== void 0 && (e.generateMipmaps = A.generateMipmaps),
      A.internalFormat !== void 0 && (e.internalFormat = A.internalFormat));
    for (let t = 0; t < this.textures.length; t++) this.textures[t].setValues(e);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(A) {
    this.textures[0] = A;
  }
  set depthTexture(A) {
    (this._depthTexture !== null && (this._depthTexture.renderTarget = null),
      A !== null && (A.renderTarget = this),
      (this._depthTexture = A));
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(A, e, t = 1) {
    if (this.width !== A || this.height !== e || this.depth !== t) {
      ((this.width = A), (this.height = e), (this.depth = t));
      for (let n = 0, a = this.textures.length; n < a; n++)
        ((this.textures[n].image.width = A),
          (this.textures[n].image.height = e),
          (this.textures[n].image.depth = t),
          (this.textures[n].isArrayTexture = this.textures[n].image.depth > 1));
      this.dispose();
    }
    (this.viewport.set(0, 0, A, e), this.scissor.set(0, 0, A, e));
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    ((this.width = A.width),
      (this.height = A.height),
      (this.depth = A.depth),
      this.scissor.copy(A.scissor),
      (this.scissorTest = A.scissorTest),
      this.viewport.copy(A.viewport),
      (this.textures.length = 0));
    for (let e = 0, t = A.textures.length; e < t; e++) {
      ((this.textures[e] = A.textures[e].clone()),
        (this.textures[e].isRenderTargetTexture = !0),
        (this.textures[e].renderTarget = this));
      const n = Object.assign({}, A.textures[e].image);
      this.textures[e].source = new Cf(n);
    }
    return (
      (this.depthBuffer = A.depthBuffer),
      (this.stencilBuffer = A.stencilBuffer),
      (this.resolveDepthBuffer = A.resolveDepthBuffer),
      (this.resolveStencilBuffer = A.resolveStencilBuffer),
      A.depthTexture !== null && (this.depthTexture = A.depthTexture.clone()),
      (this.samples = A.samples),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Gt extends uB {
  constructor(A = 1, e = 1, t = {}) {
    (super(A, e, t), (this.isWebGLRenderTarget = !0));
  }
}
class OC extends pe {
  constructor(A = null, e = 1, t = 1, n = 1) {
    (super(null),
      (this.isDataArrayTexture = !0),
      (this.image = { data: A, width: e, height: t, depth: n }),
      (this.magFilter = He),
      (this.minFilter = He),
      (this.wrapR = Dn),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1),
      (this.layerUpdates = new Set()));
  }
  addLayerUpdate(A) {
    this.layerUpdates.add(A);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class zB extends pe {
  constructor(A = null, e = 1, t = 1, n = 1) {
    (super(null),
      (this.isData3DTexture = !0),
      (this.image = { data: A, width: e, height: t, depth: n }),
      (this.magFilter = He),
      (this.minFilter = He),
      (this.wrapR = Dn),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
}
class rn {
  constructor(A = new W(1 / 0, 1 / 0, 1 / 0), e = new W(-1 / 0, -1 / 0, -1 / 0)) {
    ((this.isBox3 = !0), (this.min = A), (this.max = e));
  }
  set(A, e) {
    return (this.min.copy(A), this.max.copy(e), this);
  }
  setFromArray(A) {
    this.makeEmpty();
    for (let e = 0, t = A.length; e < t; e += 3) this.expandByPoint(pt.fromArray(A, e));
    return this;
  }
  setFromBufferAttribute(A) {
    this.makeEmpty();
    for (let e = 0, t = A.count; e < t; e++) this.expandByPoint(pt.fromBufferAttribute(A, e));
    return this;
  }
  setFromPoints(A) {
    this.makeEmpty();
    for (let e = 0, t = A.length; e < t; e++) this.expandByPoint(A[e]);
    return this;
  }
  setFromCenterAndSize(A, e) {
    const t = pt.copy(e).multiplyScalar(0.5);
    return (this.min.copy(A).sub(t), this.max.copy(A).add(t), this);
  }
  setFromObject(A, e = !1) {
    return (this.makeEmpty(), this.expandByObject(A, e));
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    return (this.min.copy(A.min), this.max.copy(A.max), this);
  }
  makeEmpty() {
    return ((this.min.x = this.min.y = this.min.z = 1 / 0), (this.max.x = this.max.y = this.max.z = -1 / 0), this);
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(A) {
    return this.isEmpty() ? A.set(0, 0, 0) : A.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(A) {
    return this.isEmpty() ? A.set(0, 0, 0) : A.subVectors(this.max, this.min);
  }
  expandByPoint(A) {
    return (this.min.min(A), this.max.max(A), this);
  }
  expandByVector(A) {
    return (this.min.sub(A), this.max.add(A), this);
  }
  expandByScalar(A) {
    return (this.min.addScalar(-A), this.max.addScalar(A), this);
  }
  expandByObject(A, e = !1) {
    A.updateWorldMatrix(!1, !1);
    const t = A.geometry;
    if (t !== void 0) {
      const a = t.getAttribute("position");
      if (e === !0 && a !== void 0 && A.isInstancedMesh !== !0)
        for (let g = 0, i = a.count; g < i; g++)
          (A.isMesh === !0 ? A.getVertexPosition(g, pt) : pt.fromBufferAttribute(a, g),
            pt.applyMatrix4(A.matrixWorld),
            this.expandByPoint(pt));
      else
        (A.boundingBox !== void 0
          ? (A.boundingBox === null && A.computeBoundingBox(), Oa.copy(A.boundingBox))
          : (t.boundingBox === null && t.computeBoundingBox(), Oa.copy(t.boundingBox)),
          Oa.applyMatrix4(A.matrixWorld),
          this.union(Oa));
    }
    const n = A.children;
    for (let a = 0, g = n.length; a < g; a++) this.expandByObject(n[a], e);
    return this;
  }
  containsPoint(A) {
    return (
      A.x >= this.min.x &&
      A.x <= this.max.x &&
      A.y >= this.min.y &&
      A.y <= this.max.y &&
      A.z >= this.min.z &&
      A.z <= this.max.z
    );
  }
  containsBox(A) {
    return (
      this.min.x <= A.min.x &&
      A.max.x <= this.max.x &&
      this.min.y <= A.min.y &&
      A.max.y <= this.max.y &&
      this.min.z <= A.min.z &&
      A.max.z <= this.max.z
    );
  }
  getParameter(A, e) {
    return e.set(
      (A.x - this.min.x) / (this.max.x - this.min.x),
      (A.y - this.min.y) / (this.max.y - this.min.y),
      (A.z - this.min.z) / (this.max.z - this.min.z),
    );
  }
  intersectsBox(A) {
    return (
      A.max.x >= this.min.x &&
      A.min.x <= this.max.x &&
      A.max.y >= this.min.y &&
      A.min.y <= this.max.y &&
      A.max.z >= this.min.z &&
      A.min.z <= this.max.z
    );
  }
  intersectsSphere(A) {
    return (this.clampPoint(A.center, pt), pt.distanceToSquared(A.center) <= A.radius * A.radius);
  }
  intersectsPlane(A) {
    let e, t;
    return (
      A.normal.x > 0
        ? ((e = A.normal.x * this.min.x), (t = A.normal.x * this.max.x))
        : ((e = A.normal.x * this.max.x), (t = A.normal.x * this.min.x)),
      A.normal.y > 0
        ? ((e += A.normal.y * this.min.y), (t += A.normal.y * this.max.y))
        : ((e += A.normal.y * this.max.y), (t += A.normal.y * this.min.y)),
      A.normal.z > 0
        ? ((e += A.normal.z * this.min.z), (t += A.normal.z * this.max.z))
        : ((e += A.normal.z * this.max.z), (t += A.normal.z * this.min.z)),
      e <= -A.constant && t >= -A.constant
    );
  }
  intersectsTriangle(A) {
    if (this.isEmpty()) return !1;
    (this.getCenter(Ks),
      Fa.subVectors(this.max, Ks),
      ns.subVectors(A.a, Ks),
      ss.subVectors(A.b, Ks),
      as.subVectors(A.c, Ks),
      fn.subVectors(ss, ns),
      In.subVectors(as, ss),
      kn.subVectors(ns, as));
    let e = [
      0,
      -fn.z,
      fn.y,
      0,
      -In.z,
      In.y,
      0,
      -kn.z,
      kn.y,
      fn.z,
      0,
      -fn.x,
      In.z,
      0,
      -In.x,
      kn.z,
      0,
      -kn.x,
      -fn.y,
      fn.x,
      0,
      -In.y,
      In.x,
      0,
      -kn.y,
      kn.x,
      0,
    ];
    return !ci(e, ns, ss, as, Fa) || ((e = [1, 0, 0, 0, 1, 0, 0, 0, 1]), !ci(e, ns, ss, as, Fa))
      ? !1
      : (Ya.crossVectors(fn, In), (e = [Ya.x, Ya.y, Ya.z]), ci(e, ns, ss, as, Fa));
  }
  clampPoint(A, e) {
    return e.copy(A).clamp(this.min, this.max);
  }
  distanceToPoint(A) {
    return this.clampPoint(A, pt).distanceTo(A);
  }
  getBoundingSphere(A) {
    return (
      this.isEmpty() ? A.makeEmpty() : (this.getCenter(A.center), (A.radius = this.getSize(pt).length() * 0.5)),
      A
    );
  }
  intersect(A) {
    return (this.min.max(A.min), this.max.min(A.max), this.isEmpty() && this.makeEmpty(), this);
  }
  union(A) {
    return (this.min.min(A.min), this.max.max(A.max), this);
  }
  applyMatrix4(A) {
    return this.isEmpty()
      ? this
      : (Ft[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(A),
        Ft[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(A),
        Ft[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(A),
        Ft[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(A),
        Ft[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(A),
        Ft[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(A),
        Ft[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(A),
        Ft[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(A),
        this.setFromPoints(Ft),
        this);
  }
  translate(A) {
    return (this.min.add(A), this.max.add(A), this);
  }
  equals(A) {
    return A.min.equals(this.min) && A.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(A) {
    return (this.min.fromArray(A.min), this.max.fromArray(A.max), this);
  }
}
const Ft = [new W(), new W(), new W(), new W(), new W(), new W(), new W(), new W()],
  pt = new W(),
  Oa = new rn(),
  ns = new W(),
  ss = new W(),
  as = new W(),
  fn = new W(),
  In = new W(),
  kn = new W(),
  Ks = new W(),
  Fa = new W(),
  Ya = new W(),
  Nn = new W();
function ci(s, A, e, t, n) {
  for (let a = 0, g = s.length - 3; a <= g; a += 3) {
    Nn.fromArray(s, a);
    const i = n.x * Math.abs(Nn.x) + n.y * Math.abs(Nn.y) + n.z * Math.abs(Nn.z),
      r = A.dot(Nn),
      f = e.dot(Nn),
      I = t.dot(Nn);
    if (Math.max(-Math.max(r, f, I), Math.min(r, f, I)) > i) return !1;
  }
  return !0;
}
const EB = new rn(),
  _s = new W(),
  Bi = new W();
class Nt {
  constructor(A = new W(), e = -1) {
    ((this.isSphere = !0), (this.center = A), (this.radius = e));
  }
  set(A, e) {
    return (this.center.copy(A), (this.radius = e), this);
  }
  setFromPoints(A, e) {
    const t = this.center;
    e !== void 0 ? t.copy(e) : EB.setFromPoints(A).getCenter(t);
    let n = 0;
    for (let a = 0, g = A.length; a < g; a++) n = Math.max(n, t.distanceToSquared(A[a]));
    return ((this.radius = Math.sqrt(n)), this);
  }
  copy(A) {
    return (this.center.copy(A.center), (this.radius = A.radius), this);
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return (this.center.set(0, 0, 0), (this.radius = -1), this);
  }
  containsPoint(A) {
    return A.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(A) {
    return A.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(A) {
    const e = this.radius + A.radius;
    return A.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(A) {
    return A.intersectsSphere(this);
  }
  intersectsPlane(A) {
    return Math.abs(A.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(A, e) {
    const t = this.center.distanceToSquared(A);
    return (
      e.copy(A),
      t > this.radius * this.radius &&
        (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)),
      e
    );
  }
  getBoundingBox(A) {
    return this.isEmpty()
      ? (A.makeEmpty(), A)
      : (A.set(this.center, this.center), A.expandByScalar(this.radius), A);
  }
  applyMatrix4(A) {
    return (this.center.applyMatrix4(A), (this.radius = this.radius * A.getMaxScaleOnAxis()), this);
  }
  translate(A) {
    return (this.center.add(A), this);
  }
  expandByPoint(A) {
    if (this.isEmpty()) return (this.center.copy(A), (this.radius = 0), this);
    _s.subVectors(A, this.center);
    const e = _s.lengthSq();
    if (e > this.radius * this.radius) {
      const t = Math.sqrt(e),
        n = (t - this.radius) * 0.5;
      (this.center.addScaledVector(_s, n / t), (this.radius += n));
    }
    return this;
  }
  union(A) {
    return A.isEmpty()
      ? this
      : this.isEmpty()
        ? (this.copy(A), this)
        : (this.center.equals(A.center) === !0
            ? (this.radius = Math.max(this.radius, A.radius))
            : (Bi.subVectors(A.center, this.center).setLength(A.radius),
              this.expandByPoint(_s.copy(A.center).add(Bi)),
              this.expandByPoint(_s.copy(A.center).sub(Bi))),
          this);
  }
  equals(A) {
    return A.center.equals(this.center) && A.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(A) {
    return ((this.radius = A.radius), this.center.fromArray(A.center), this);
  }
}
const Yt = new W(),
  wi = new W(),
  Ha = new W(),
  Cn = new W(),
  li = new W(),
  ja = new W(),
  di = new W();
class Kg {
  constructor(A = new W(), e = new W(0, 0, -1)) {
    ((this.origin = A), (this.direction = e));
  }
  set(A, e) {
    return (this.origin.copy(A), this.direction.copy(e), this);
  }
  copy(A) {
    return (this.origin.copy(A.origin), this.direction.copy(A.direction), this);
  }
  at(A, e) {
    return e.copy(this.origin).addScaledVector(this.direction, A);
  }
  lookAt(A) {
    return (this.direction.copy(A).sub(this.origin).normalize(), this);
  }
  recast(A) {
    return (this.origin.copy(this.at(A, Yt)), this);
  }
  closestPointToPoint(A, e) {
    e.subVectors(A, this.origin);
    const t = e.dot(this.direction);
    return t < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, t);
  }
  distanceToPoint(A) {
    return Math.sqrt(this.distanceSqToPoint(A));
  }
  distanceSqToPoint(A) {
    const e = Yt.subVectors(A, this.origin).dot(this.direction);
    return e < 0
      ? this.origin.distanceToSquared(A)
      : (Yt.copy(this.origin).addScaledVector(this.direction, e), Yt.distanceToSquared(A));
  }
  distanceSqToSegment(A, e, t, n) {
    (wi.copy(A).add(e).multiplyScalar(0.5), Ha.copy(e).sub(A).normalize(), Cn.copy(this.origin).sub(wi));
    const a = A.distanceTo(e) * 0.5,
      g = -this.direction.dot(Ha),
      i = Cn.dot(this.direction),
      r = -Cn.dot(Ha),
      f = Cn.lengthSq(),
      I = Math.abs(1 - g * g);
    let C, o, c, l;
    if (I > 0)
      if (((C = g * r - i), (o = g * i - r), (l = a * I), C >= 0))
        if (o >= -l)
          if (o <= l) {
            const v = 1 / I;
            ((C *= v), (o *= v), (c = C * (C + g * o + 2 * i) + o * (g * C + o + 2 * r) + f));
          } else ((o = a), (C = Math.max(0, -(g * o + i))), (c = -C * C + o * (o + 2 * r) + f));
        else ((o = -a), (C = Math.max(0, -(g * o + i))), (c = -C * C + o * (o + 2 * r) + f));
      else
        o <= -l
          ? ((C = Math.max(0, -(-g * a + i))),
            (o = C > 0 ? -a : Math.min(Math.max(-a, -r), a)),
            (c = -C * C + o * (o + 2 * r) + f))
          : o <= l
            ? ((C = 0), (o = Math.min(Math.max(-a, -r), a)), (c = o * (o + 2 * r) + f))
            : ((C = Math.max(0, -(g * a + i))),
              (o = C > 0 ? a : Math.min(Math.max(-a, -r), a)),
              (c = -C * C + o * (o + 2 * r) + f));
    else ((o = g > 0 ? -a : a), (C = Math.max(0, -(g * o + i))), (c = -C * C + o * (o + 2 * r) + f));
    return (
      t && t.copy(this.origin).addScaledVector(this.direction, C),
      n && n.copy(wi).addScaledVector(Ha, o),
      c
    );
  }
  intersectSphere(A, e) {
    Yt.subVectors(A.center, this.origin);
    const t = Yt.dot(this.direction),
      n = Yt.dot(Yt) - t * t,
      a = A.radius * A.radius;
    if (n > a) return null;
    const g = Math.sqrt(a - n),
      i = t - g,
      r = t + g;
    return r < 0 ? null : i < 0 ? this.at(r, e) : this.at(i, e);
  }
  intersectsSphere(A) {
    return A.radius < 0 ? !1 : this.distanceSqToPoint(A.center) <= A.radius * A.radius;
  }
  distanceToPlane(A) {
    const e = A.normal.dot(this.direction);
    if (e === 0) return A.distanceToPoint(this.origin) === 0 ? 0 : null;
    const t = -(this.origin.dot(A.normal) + A.constant) / e;
    return t >= 0 ? t : null;
  }
  intersectPlane(A, e) {
    const t = this.distanceToPlane(A);
    return t === null ? null : this.at(t, e);
  }
  intersectsPlane(A) {
    const e = A.distanceToPoint(this.origin);
    return e === 0 || A.normal.dot(this.direction) * e < 0;
  }
  intersectBox(A, e) {
    let t, n, a, g, i, r;
    const f = 1 / this.direction.x,
      I = 1 / this.direction.y,
      C = 1 / this.direction.z,
      o = this.origin;
    return (
      f >= 0
        ? ((t = (A.min.x - o.x) * f), (n = (A.max.x - o.x) * f))
        : ((t = (A.max.x - o.x) * f), (n = (A.min.x - o.x) * f)),
      I >= 0
        ? ((a = (A.min.y - o.y) * I), (g = (A.max.y - o.y) * I))
        : ((a = (A.max.y - o.y) * I), (g = (A.min.y - o.y) * I)),
      t > g ||
      a > n ||
      ((a > t || isNaN(t)) && (t = a),
      (g < n || isNaN(n)) && (n = g),
      C >= 0
        ? ((i = (A.min.z - o.z) * C), (r = (A.max.z - o.z) * C))
        : ((i = (A.max.z - o.z) * C), (r = (A.min.z - o.z) * C)),
      t > r || i > n) ||
      ((i > t || t !== t) && (t = i), (r < n || n !== n) && (n = r), n < 0)
        ? null
        : this.at(t >= 0 ? t : n, e)
    );
  }
  intersectsBox(A) {
    return this.intersectBox(A, Yt) !== null;
  }
  intersectTriangle(A, e, t, n, a) {
    (li.subVectors(e, A), ja.subVectors(t, A), di.crossVectors(li, ja));
    let g = this.direction.dot(di),
      i;
    if (g > 0) {
      if (n) return null;
      i = 1;
    } else if (g < 0) ((i = -1), (g = -g));
    else return null;
    Cn.subVectors(this.origin, A);
    const r = i * this.direction.dot(ja.crossVectors(Cn, ja));
    if (r < 0) return null;
    const f = i * this.direction.dot(li.cross(Cn));
    if (f < 0 || r + f > g) return null;
    const I = -i * Cn.dot(di);
    return I < 0 ? null : this.at(I / g, a);
  }
  applyMatrix4(A) {
    return (this.origin.applyMatrix4(A), this.direction.transformDirection(A), this);
  }
  equals(A) {
    return A.origin.equals(this.origin) && A.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class OA {
  constructor(A, e, t, n, a, g, i, r, f, I, C, o, c, l, v, w) {
    ((OA.prototype.isMatrix4 = !0),
      (this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
      A !== void 0 && this.set(A, e, t, n, a, g, i, r, f, I, C, o, c, l, v, w));
  }
  set(A, e, t, n, a, g, i, r, f, I, C, o, c, l, v, w) {
    const B = this.elements;
    return (
      (B[0] = A),
      (B[4] = e),
      (B[8] = t),
      (B[12] = n),
      (B[1] = a),
      (B[5] = g),
      (B[9] = i),
      (B[13] = r),
      (B[2] = f),
      (B[6] = I),
      (B[10] = C),
      (B[14] = o),
      (B[3] = c),
      (B[7] = l),
      (B[11] = v),
      (B[15] = w),
      this
    );
  }
  identity() {
    return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
  }
  clone() {
    return new OA().fromArray(this.elements);
  }
  copy(A) {
    const e = this.elements,
      t = A.elements;
    return (
      (e[0] = t[0]),
      (e[1] = t[1]),
      (e[2] = t[2]),
      (e[3] = t[3]),
      (e[4] = t[4]),
      (e[5] = t[5]),
      (e[6] = t[6]),
      (e[7] = t[7]),
      (e[8] = t[8]),
      (e[9] = t[9]),
      (e[10] = t[10]),
      (e[11] = t[11]),
      (e[12] = t[12]),
      (e[13] = t[13]),
      (e[14] = t[14]),
      (e[15] = t[15]),
      this
    );
  }
  copyPosition(A) {
    const e = this.elements,
      t = A.elements;
    return ((e[12] = t[12]), (e[13] = t[13]), (e[14] = t[14]), this);
  }
  setFromMatrix3(A) {
    const e = A.elements;
    return (this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this);
  }
  extractBasis(A, e, t) {
    return (A.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), t.setFromMatrixColumn(this, 2), this);
  }
  makeBasis(A, e, t) {
    return (this.set(A.x, e.x, t.x, 0, A.y, e.y, t.y, 0, A.z, e.z, t.z, 0, 0, 0, 0, 1), this);
  }
  extractRotation(A) {
    const e = this.elements,
      t = A.elements,
      n = 1 / gs.setFromMatrixColumn(A, 0).length(),
      a = 1 / gs.setFromMatrixColumn(A, 1).length(),
      g = 1 / gs.setFromMatrixColumn(A, 2).length();
    return (
      (e[0] = t[0] * n),
      (e[1] = t[1] * n),
      (e[2] = t[2] * n),
      (e[3] = 0),
      (e[4] = t[4] * a),
      (e[5] = t[5] * a),
      (e[6] = t[6] * a),
      (e[7] = 0),
      (e[8] = t[8] * g),
      (e[9] = t[9] * g),
      (e[10] = t[10] * g),
      (e[11] = 0),
      (e[12] = 0),
      (e[13] = 0),
      (e[14] = 0),
      (e[15] = 1),
      this
    );
  }
  makeRotationFromEuler(A) {
    const e = this.elements,
      t = A.x,
      n = A.y,
      a = A.z,
      g = Math.cos(t),
      i = Math.sin(t),
      r = Math.cos(n),
      f = Math.sin(n),
      I = Math.cos(a),
      C = Math.sin(a);
    if (A.order === "XYZ") {
      const o = g * I,
        c = g * C,
        l = i * I,
        v = i * C;
      ((e[0] = r * I),
        (e[4] = -r * C),
        (e[8] = f),
        (e[1] = c + l * f),
        (e[5] = o - v * f),
        (e[9] = -i * r),
        (e[2] = v - o * f),
        (e[6] = l + c * f),
        (e[10] = g * r));
    } else if (A.order === "YXZ") {
      const o = r * I,
        c = r * C,
        l = f * I,
        v = f * C;
      ((e[0] = o + v * i),
        (e[4] = l * i - c),
        (e[8] = g * f),
        (e[1] = g * C),
        (e[5] = g * I),
        (e[9] = -i),
        (e[2] = c * i - l),
        (e[6] = v + o * i),
        (e[10] = g * r));
    } else if (A.order === "ZXY") {
      const o = r * I,
        c = r * C,
        l = f * I,
        v = f * C;
      ((e[0] = o - v * i),
        (e[4] = -g * C),
        (e[8] = l + c * i),
        (e[1] = c + l * i),
        (e[5] = g * I),
        (e[9] = v - o * i),
        (e[2] = -g * f),
        (e[6] = i),
        (e[10] = g * r));
    } else if (A.order === "ZYX") {
      const o = g * I,
        c = g * C,
        l = i * I,
        v = i * C;
      ((e[0] = r * I),
        (e[4] = l * f - c),
        (e[8] = o * f + v),
        (e[1] = r * C),
        (e[5] = v * f + o),
        (e[9] = c * f - l),
        (e[2] = -f),
        (e[6] = i * r),
        (e[10] = g * r));
    } else if (A.order === "YZX") {
      const o = g * r,
        c = g * f,
        l = i * r,
        v = i * f;
      ((e[0] = r * I),
        (e[4] = v - o * C),
        (e[8] = l * C + c),
        (e[1] = C),
        (e[5] = g * I),
        (e[9] = -i * I),
        (e[2] = -f * I),
        (e[6] = c * C + l),
        (e[10] = o - v * C));
    } else if (A.order === "XZY") {
      const o = g * r,
        c = g * f,
        l = i * r,
        v = i * f;
      ((e[0] = r * I),
        (e[4] = -C),
        (e[8] = f * I),
        (e[1] = o * C + v),
        (e[5] = g * I),
        (e[9] = c * C - l),
        (e[2] = l * C - c),
        (e[6] = i * I),
        (e[10] = v * C + o));
    }
    return ((e[3] = 0), (e[7] = 0), (e[11] = 0), (e[12] = 0), (e[13] = 0), (e[14] = 0), (e[15] = 1), this);
  }
  makeRotationFromQuaternion(A) {
    return this.compose(MB, A, PB);
  }
  lookAt(A, e, t) {
    const n = this.elements;
    return (
      et.subVectors(A, e),
      et.lengthSq() === 0 && (et.z = 1),
      et.normalize(),
      on.crossVectors(t, et),
      on.lengthSq() === 0 &&
        (Math.abs(t.z) === 1 ? (et.x += 1e-4) : (et.z += 1e-4), et.normalize(), on.crossVectors(t, et)),
      on.normalize(),
      qa.crossVectors(et, on),
      (n[0] = on.x),
      (n[4] = qa.x),
      (n[8] = et.x),
      (n[1] = on.y),
      (n[5] = qa.y),
      (n[9] = et.y),
      (n[2] = on.z),
      (n[6] = qa.z),
      (n[10] = et.z),
      this
    );
  }
  multiply(A) {
    return this.multiplyMatrices(this, A);
  }
  premultiply(A) {
    return this.multiplyMatrices(A, this);
  }
  multiplyMatrices(A, e) {
    const t = A.elements,
      n = e.elements,
      a = this.elements,
      g = t[0],
      i = t[4],
      r = t[8],
      f = t[12],
      I = t[1],
      C = t[5],
      o = t[9],
      c = t[13],
      l = t[2],
      v = t[6],
      w = t[10],
      B = t[14],
      z = t[3],
      p = t[7],
      d = t[11],
      M = t[15],
      Q = n[0],
      m = n[4],
      N = n[8],
      P = n[12],
      E = n[1],
      h = n[5],
      S = n[9],
      X = n[13],
      J = n[2],
      y = n[6],
      V = n[10],
      R = n[14],
      F = n[3],
      O = n[7],
      $ = n[11],
      AA = n[15];
    return (
      (a[0] = g * Q + i * E + r * J + f * F),
      (a[4] = g * m + i * h + r * y + f * O),
      (a[8] = g * N + i * S + r * V + f * $),
      (a[12] = g * P + i * X + r * R + f * AA),
      (a[1] = I * Q + C * E + o * J + c * F),
      (a[5] = I * m + C * h + o * y + c * O),
      (a[9] = I * N + C * S + o * V + c * $),
      (a[13] = I * P + C * X + o * R + c * AA),
      (a[2] = l * Q + v * E + w * J + B * F),
      (a[6] = l * m + v * h + w * y + B * O),
      (a[10] = l * N + v * S + w * V + B * $),
      (a[14] = l * P + v * X + w * R + B * AA),
      (a[3] = z * Q + p * E + d * J + M * F),
      (a[7] = z * m + p * h + d * y + M * O),
      (a[11] = z * N + p * S + d * V + M * $),
      (a[15] = z * P + p * X + d * R + M * AA),
      this
    );
  }
  multiplyScalar(A) {
    const e = this.elements;
    return (
      (e[0] *= A),
      (e[4] *= A),
      (e[8] *= A),
      (e[12] *= A),
      (e[1] *= A),
      (e[5] *= A),
      (e[9] *= A),
      (e[13] *= A),
      (e[2] *= A),
      (e[6] *= A),
      (e[10] *= A),
      (e[14] *= A),
      (e[3] *= A),
      (e[7] *= A),
      (e[11] *= A),
      (e[15] *= A),
      this
    );
  }
  determinant() {
    const A = this.elements,
      e = A[0],
      t = A[4],
      n = A[8],
      a = A[12],
      g = A[1],
      i = A[5],
      r = A[9],
      f = A[13],
      I = A[2],
      C = A[6],
      o = A[10],
      c = A[14],
      l = A[3],
      v = A[7],
      w = A[11],
      B = A[15];
    return (
      l * (+a * r * C - n * f * C - a * i * o + t * f * o + n * i * c - t * r * c) +
      v * (+e * r * c - e * f * o + a * g * o - n * g * c + n * f * I - a * r * I) +
      w * (+e * f * C - e * i * c - a * g * C + t * g * c + a * i * I - t * f * I) +
      B * (-n * i * I - e * r * C + e * i * o + n * g * C - t * g * o + t * r * I)
    );
  }
  transpose() {
    const A = this.elements;
    let e;
    return (
      (e = A[1]),
      (A[1] = A[4]),
      (A[4] = e),
      (e = A[2]),
      (A[2] = A[8]),
      (A[8] = e),
      (e = A[6]),
      (A[6] = A[9]),
      (A[9] = e),
      (e = A[3]),
      (A[3] = A[12]),
      (A[12] = e),
      (e = A[7]),
      (A[7] = A[13]),
      (A[13] = e),
      (e = A[11]),
      (A[11] = A[14]),
      (A[14] = e),
      this
    );
  }
  setPosition(A, e, t) {
    const n = this.elements;
    return (
      A.isVector3 ? ((n[12] = A.x), (n[13] = A.y), (n[14] = A.z)) : ((n[12] = A), (n[13] = e), (n[14] = t)),
      this
    );
  }
  invert() {
    const A = this.elements,
      e = A[0],
      t = A[1],
      n = A[2],
      a = A[3],
      g = A[4],
      i = A[5],
      r = A[6],
      f = A[7],
      I = A[8],
      C = A[9],
      o = A[10],
      c = A[11],
      l = A[12],
      v = A[13],
      w = A[14],
      B = A[15],
      z = C * w * f - v * o * f + v * r * c - i * w * c - C * r * B + i * o * B,
      p = l * o * f - I * w * f - l * r * c + g * w * c + I * r * B - g * o * B,
      d = I * v * f - l * C * f + l * i * c - g * v * c - I * i * B + g * C * B,
      M = l * C * r - I * v * r - l * i * o + g * v * o + I * i * w - g * C * w,
      Q = e * z + t * p + n * d + a * M;
    if (Q === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const m = 1 / Q;
    return (
      (A[0] = z * m),
      (A[1] = (v * o * a - C * w * a - v * n * c + t * w * c + C * n * B - t * o * B) * m),
      (A[2] = (i * w * a - v * r * a + v * n * f - t * w * f - i * n * B + t * r * B) * m),
      (A[3] = (C * r * a - i * o * a - C * n * f + t * o * f + i * n * c - t * r * c) * m),
      (A[4] = p * m),
      (A[5] = (I * w * a - l * o * a + l * n * c - e * w * c - I * n * B + e * o * B) * m),
      (A[6] = (l * r * a - g * w * a - l * n * f + e * w * f + g * n * B - e * r * B) * m),
      (A[7] = (g * o * a - I * r * a + I * n * f - e * o * f - g * n * c + e * r * c) * m),
      (A[8] = d * m),
      (A[9] = (l * C * a - I * v * a - l * t * c + e * v * c + I * t * B - e * C * B) * m),
      (A[10] = (g * v * a - l * i * a + l * t * f - e * v * f - g * t * B + e * i * B) * m),
      (A[11] = (I * i * a - g * C * a - I * t * f + e * C * f + g * t * c - e * i * c) * m),
      (A[12] = M * m),
      (A[13] = (I * v * n - l * C * n + l * t * o - e * v * o - I * t * w + e * C * w) * m),
      (A[14] = (l * i * n - g * v * n - l * t * r + e * v * r + g * t * w - e * i * w) * m),
      (A[15] = (g * C * n - I * i * n + I * t * r - e * C * r - g * t * o + e * i * o) * m),
      this
    );
  }
  scale(A) {
    const e = this.elements,
      t = A.x,
      n = A.y,
      a = A.z;
    return (
      (e[0] *= t),
      (e[4] *= n),
      (e[8] *= a),
      (e[1] *= t),
      (e[5] *= n),
      (e[9] *= a),
      (e[2] *= t),
      (e[6] *= n),
      (e[10] *= a),
      (e[3] *= t),
      (e[7] *= n),
      (e[11] *= a),
      this
    );
  }
  getMaxScaleOnAxis() {
    const A = this.elements,
      e = A[0] * A[0] + A[1] * A[1] + A[2] * A[2],
      t = A[4] * A[4] + A[5] * A[5] + A[6] * A[6],
      n = A[8] * A[8] + A[9] * A[9] + A[10] * A[10];
    return Math.sqrt(Math.max(e, t, n));
  }
  makeTranslation(A, e, t) {
    return (
      A.isVector3
        ? this.set(1, 0, 0, A.x, 0, 1, 0, A.y, 0, 0, 1, A.z, 0, 0, 0, 1)
        : this.set(1, 0, 0, A, 0, 1, 0, e, 0, 0, 1, t, 0, 0, 0, 1),
      this
    );
  }
  makeRotationX(A) {
    const e = Math.cos(A),
      t = Math.sin(A);
    return (this.set(1, 0, 0, 0, 0, e, -t, 0, 0, t, e, 0, 0, 0, 0, 1), this);
  }
  makeRotationY(A) {
    const e = Math.cos(A),
      t = Math.sin(A);
    return (this.set(e, 0, t, 0, 0, 1, 0, 0, -t, 0, e, 0, 0, 0, 0, 1), this);
  }
  makeRotationZ(A) {
    const e = Math.cos(A),
      t = Math.sin(A);
    return (this.set(e, -t, 0, 0, t, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
  }
  makeRotationAxis(A, e) {
    const t = Math.cos(e),
      n = Math.sin(e),
      a = 1 - t,
      g = A.x,
      i = A.y,
      r = A.z,
      f = a * g,
      I = a * i;
    return (
      this.set(
        f * g + t,
        f * i - n * r,
        f * r + n * i,
        0,
        f * i + n * r,
        I * i + t,
        I * r - n * g,
        0,
        f * r - n * i,
        I * r + n * g,
        a * r * r + t,
        0,
        0,
        0,
        0,
        1,
      ),
      this
    );
  }
  makeScale(A, e, t) {
    return (this.set(A, 0, 0, 0, 0, e, 0, 0, 0, 0, t, 0, 0, 0, 0, 1), this);
  }
  makeShear(A, e, t, n, a, g) {
    return (this.set(1, t, a, 0, A, 1, g, 0, e, n, 1, 0, 0, 0, 0, 1), this);
  }
  compose(A, e, t) {
    const n = this.elements,
      a = e._x,
      g = e._y,
      i = e._z,
      r = e._w,
      f = a + a,
      I = g + g,
      C = i + i,
      o = a * f,
      c = a * I,
      l = a * C,
      v = g * I,
      w = g * C,
      B = i * C,
      z = r * f,
      p = r * I,
      d = r * C,
      M = t.x,
      Q = t.y,
      m = t.z;
    return (
      (n[0] = (1 - (v + B)) * M),
      (n[1] = (c + d) * M),
      (n[2] = (l - p) * M),
      (n[3] = 0),
      (n[4] = (c - d) * Q),
      (n[5] = (1 - (o + B)) * Q),
      (n[6] = (w + z) * Q),
      (n[7] = 0),
      (n[8] = (l + p) * m),
      (n[9] = (w - z) * m),
      (n[10] = (1 - (o + v)) * m),
      (n[11] = 0),
      (n[12] = A.x),
      (n[13] = A.y),
      (n[14] = A.z),
      (n[15] = 1),
      this
    );
  }
  decompose(A, e, t) {
    const n = this.elements;
    let a = gs.set(n[0], n[1], n[2]).length();
    const g = gs.set(n[4], n[5], n[6]).length(),
      i = gs.set(n[8], n[9], n[10]).length();
    (this.determinant() < 0 && (a = -a), (A.x = n[12]), (A.y = n[13]), (A.z = n[14]), ut.copy(this));
    const f = 1 / a,
      I = 1 / g,
      C = 1 / i;
    return (
      (ut.elements[0] *= f),
      (ut.elements[1] *= f),
      (ut.elements[2] *= f),
      (ut.elements[4] *= I),
      (ut.elements[5] *= I),
      (ut.elements[6] *= I),
      (ut.elements[8] *= C),
      (ut.elements[9] *= C),
      (ut.elements[10] *= C),
      e.setFromRotationMatrix(ut),
      (t.x = a),
      (t.y = g),
      (t.z = i),
      this
    );
  }
  makePerspective(A, e, t, n, a, g, i = Jt, r = !1) {
    const f = this.elements,
      I = (2 * a) / (e - A),
      C = (2 * a) / (t - n),
      o = (e + A) / (e - A),
      c = (t + n) / (t - n);
    let l, v;
    if (r) ((l = a / (g - a)), (v = (g * a) / (g - a)));
    else if (i === Jt) ((l = -(g + a) / (g - a)), (v = (-2 * g * a) / (g - a)));
    else if (i === Vg) ((l = -g / (g - a)), (v = (-g * a) / (g - a)));
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + i);
    return (
      (f[0] = I),
      (f[4] = 0),
      (f[8] = o),
      (f[12] = 0),
      (f[1] = 0),
      (f[5] = C),
      (f[9] = c),
      (f[13] = 0),
      (f[2] = 0),
      (f[6] = 0),
      (f[10] = l),
      (f[14] = v),
      (f[3] = 0),
      (f[7] = 0),
      (f[11] = -1),
      (f[15] = 0),
      this
    );
  }
  makeOrthographic(A, e, t, n, a, g, i = Jt, r = !1) {
    const f = this.elements,
      I = 2 / (e - A),
      C = 2 / (t - n),
      o = -(e + A) / (e - A),
      c = -(t + n) / (t - n);
    let l, v;
    if (r) ((l = 1 / (g - a)), (v = g / (g - a)));
    else if (i === Jt) ((l = -2 / (g - a)), (v = -(g + a) / (g - a)));
    else if (i === Vg) ((l = -1 / (g - a)), (v = -a / (g - a)));
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + i);
    return (
      (f[0] = I),
      (f[4] = 0),
      (f[8] = 0),
      (f[12] = o),
      (f[1] = 0),
      (f[5] = C),
      (f[9] = 0),
      (f[13] = c),
      (f[2] = 0),
      (f[6] = 0),
      (f[10] = l),
      (f[14] = v),
      (f[3] = 0),
      (f[7] = 0),
      (f[11] = 0),
      (f[15] = 1),
      this
    );
  }
  equals(A) {
    const e = this.elements,
      t = A.elements;
    for (let n = 0; n < 16; n++) if (e[n] !== t[n]) return !1;
    return !0;
  }
  fromArray(A, e = 0) {
    for (let t = 0; t < 16; t++) this.elements[t] = A[t + e];
    return this;
  }
  toArray(A = [], e = 0) {
    const t = this.elements;
    return (
      (A[e] = t[0]),
      (A[e + 1] = t[1]),
      (A[e + 2] = t[2]),
      (A[e + 3] = t[3]),
      (A[e + 4] = t[4]),
      (A[e + 5] = t[5]),
      (A[e + 6] = t[6]),
      (A[e + 7] = t[7]),
      (A[e + 8] = t[8]),
      (A[e + 9] = t[9]),
      (A[e + 10] = t[10]),
      (A[e + 11] = t[11]),
      (A[e + 12] = t[12]),
      (A[e + 13] = t[13]),
      (A[e + 14] = t[14]),
      (A[e + 15] = t[15]),
      A
    );
  }
}
const gs = new W(),
  ut = new OA(),
  MB = new W(0, 0, 0),
  PB = new W(1, 1, 1),
  on = new W(),
  qa = new W(),
  et = new W(),
  aI = new OA(),
  gI = new Qn();
class kt {
  constructor(A = 0, e = 0, t = 0, n = kt.DEFAULT_ORDER) {
    ((this.isEuler = !0), (this._x = A), (this._y = e), (this._z = t), (this._order = n));
  }
  get x() {
    return this._x;
  }
  set x(A) {
    ((this._x = A), this._onChangeCallback());
  }
  get y() {
    return this._y;
  }
  set y(A) {
    ((this._y = A), this._onChangeCallback());
  }
  get z() {
    return this._z;
  }
  set z(A) {
    ((this._z = A), this._onChangeCallback());
  }
  get order() {
    return this._order;
  }
  set order(A) {
    ((this._order = A), this._onChangeCallback());
  }
  set(A, e, t, n = this._order) {
    return ((this._x = A), (this._y = e), (this._z = t), (this._order = n), this._onChangeCallback(), this);
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(A) {
    return (
      (this._x = A._x),
      (this._y = A._y),
      (this._z = A._z),
      (this._order = A._order),
      this._onChangeCallback(),
      this
    );
  }
  setFromRotationMatrix(A, e = this._order, t = !0) {
    const n = A.elements,
      a = n[0],
      g = n[4],
      i = n[8],
      r = n[1],
      f = n[5],
      I = n[9],
      C = n[2],
      o = n[6],
      c = n[10];
    switch (e) {
      case "XYZ":
        ((this._y = Math.asin(HA(i, -1, 1))),
          Math.abs(i) < 0.9999999
            ? ((this._x = Math.atan2(-I, c)), (this._z = Math.atan2(-g, a)))
            : ((this._x = Math.atan2(o, f)), (this._z = 0)));
        break;
      case "YXZ":
        ((this._x = Math.asin(-HA(I, -1, 1))),
          Math.abs(I) < 0.9999999
            ? ((this._y = Math.atan2(i, c)), (this._z = Math.atan2(r, f)))
            : ((this._y = Math.atan2(-C, a)), (this._z = 0)));
        break;
      case "ZXY":
        ((this._x = Math.asin(HA(o, -1, 1))),
          Math.abs(o) < 0.9999999
            ? ((this._y = Math.atan2(-C, c)), (this._z = Math.atan2(-g, f)))
            : ((this._y = 0), (this._z = Math.atan2(r, a))));
        break;
      case "ZYX":
        ((this._y = Math.asin(-HA(C, -1, 1))),
          Math.abs(C) < 0.9999999
            ? ((this._x = Math.atan2(o, c)), (this._z = Math.atan2(r, a)))
            : ((this._x = 0), (this._z = Math.atan2(-g, f))));
        break;
      case "YZX":
        ((this._z = Math.asin(HA(r, -1, 1))),
          Math.abs(r) < 0.9999999
            ? ((this._x = Math.atan2(-I, f)), (this._y = Math.atan2(-C, a)))
            : ((this._x = 0), (this._y = Math.atan2(i, c))));
        break;
      case "XZY":
        ((this._z = Math.asin(-HA(g, -1, 1))),
          Math.abs(g) < 0.9999999
            ? ((this._x = Math.atan2(o, f)), (this._y = Math.atan2(i, a)))
            : ((this._x = Math.atan2(-I, c)), (this._y = 0)));
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return ((this._order = e), t === !0 && this._onChangeCallback(), this);
  }
  setFromQuaternion(A, e, t) {
    return (aI.makeRotationFromQuaternion(A), this.setFromRotationMatrix(aI, e, t));
  }
  setFromVector3(A, e = this._order) {
    return this.set(A.x, A.y, A.z, e);
  }
  reorder(A) {
    return (gI.setFromEuler(this), this.setFromQuaternion(gI, A));
  }
  equals(A) {
    return A._x === this._x && A._y === this._y && A._z === this._z && A._order === this._order;
  }
  fromArray(A) {
    return (
      (this._x = A[0]),
      (this._y = A[1]),
      (this._z = A[2]),
      A[3] !== void 0 && (this._order = A[3]),
      this._onChangeCallback(),
      this
    );
  }
  toArray(A = [], e = 0) {
    return ((A[e] = this._x), (A[e + 1] = this._y), (A[e + 2] = this._z), (A[e + 3] = this._order), A);
  }
  _onChange(A) {
    return ((this._onChangeCallback = A), this);
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    (yield this._x, yield this._y, yield this._z, yield this._order);
  }
}
kt.DEFAULT_ORDER = "XYZ";
class FC {
  constructor() {
    this.mask = 1;
  }
  set(A) {
    this.mask = ((1 << A) | 0) >>> 0;
  }
  enable(A) {
    this.mask |= (1 << A) | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(A) {
    this.mask ^= (1 << A) | 0;
  }
  disable(A) {
    this.mask &= ~((1 << A) | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(A) {
    return (this.mask & A.mask) !== 0;
  }
  isEnabled(A) {
    return (this.mask & ((1 << A) | 0)) !== 0;
  }
}
let bB = 0;
const iI = new W(),
  is = new Qn(),
  Ht = new OA(),
  Ra = new W(),
  $s = new W(),
  QB = new W(),
  hB = new Qn(),
  rI = new W(1, 0, 0),
  fI = new W(0, 1, 0),
  II = new W(0, 0, 1),
  CI = { type: "added" },
  mB = { type: "removed" },
  rs = { type: "childadded", child: null },
  vi = { type: "childremoved", child: null };
class ne extends Ts {
  constructor() {
    (super(),
      (this.isObject3D = !0),
      Object.defineProperty(this, "id", { value: bB++ }),
      (this.uuid = mt()),
      (this.name = ""),
      (this.type = "Object3D"),
      (this.parent = null),
      (this.children = []),
      (this.up = ne.DEFAULT_UP.clone()));
    const A = new W(),
      e = new kt(),
      t = new Qn(),
      n = new W(1, 1, 1);
    function a() {
      t.setFromEuler(e, !1);
    }
    function g() {
      e.setFromQuaternion(t, void 0, !1);
    }
    (e._onChange(a),
      t._onChange(g),
      Object.defineProperties(this, {
        position: { configurable: !0, enumerable: !0, value: A },
        rotation: { configurable: !0, enumerable: !0, value: e },
        quaternion: { configurable: !0, enumerable: !0, value: t },
        scale: { configurable: !0, enumerable: !0, value: n },
        modelViewMatrix: { value: new OA() },
        normalMatrix: { value: new FA() },
      }),
      (this.matrix = new OA()),
      (this.matrixWorld = new OA()),
      (this.matrixAutoUpdate = ne.DEFAULT_MATRIX_AUTO_UPDATE),
      (this.matrixWorldAutoUpdate = ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
      (this.matrixWorldNeedsUpdate = !1),
      (this.layers = new FC()),
      (this.visible = !0),
      (this.castShadow = !1),
      (this.receiveShadow = !1),
      (this.frustumCulled = !0),
      (this.renderOrder = 0),
      (this.animations = []),
      (this.customDepthMaterial = void 0),
      (this.customDistanceMaterial = void 0),
      (this.userData = {}));
  }
  onBeforeShadow() {}
  onAfterShadow() {}
  onBeforeRender() {}
  onAfterRender() {}
  applyMatrix4(A) {
    (this.matrixAutoUpdate && this.updateMatrix(),
      this.matrix.premultiply(A),
      this.matrix.decompose(this.position, this.quaternion, this.scale));
  }
  applyQuaternion(A) {
    return (this.quaternion.premultiply(A), this);
  }
  setRotationFromAxisAngle(A, e) {
    this.quaternion.setFromAxisAngle(A, e);
  }
  setRotationFromEuler(A) {
    this.quaternion.setFromEuler(A, !0);
  }
  setRotationFromMatrix(A) {
    this.quaternion.setFromRotationMatrix(A);
  }
  setRotationFromQuaternion(A) {
    this.quaternion.copy(A);
  }
  rotateOnAxis(A, e) {
    return (is.setFromAxisAngle(A, e), this.quaternion.multiply(is), this);
  }
  rotateOnWorldAxis(A, e) {
    return (is.setFromAxisAngle(A, e), this.quaternion.premultiply(is), this);
  }
  rotateX(A) {
    return this.rotateOnAxis(rI, A);
  }
  rotateY(A) {
    return this.rotateOnAxis(fI, A);
  }
  rotateZ(A) {
    return this.rotateOnAxis(II, A);
  }
  translateOnAxis(A, e) {
    return (iI.copy(A).applyQuaternion(this.quaternion), this.position.add(iI.multiplyScalar(e)), this);
  }
  translateX(A) {
    return this.translateOnAxis(rI, A);
  }
  translateY(A) {
    return this.translateOnAxis(fI, A);
  }
  translateZ(A) {
    return this.translateOnAxis(II, A);
  }
  localToWorld(A) {
    return (this.updateWorldMatrix(!0, !1), A.applyMatrix4(this.matrixWorld));
  }
  worldToLocal(A) {
    return (this.updateWorldMatrix(!0, !1), A.applyMatrix4(Ht.copy(this.matrixWorld).invert()));
  }
  lookAt(A, e, t) {
    A.isVector3 ? Ra.copy(A) : Ra.set(A, e, t);
    const n = this.parent;
    (this.updateWorldMatrix(!0, !1),
      $s.setFromMatrixPosition(this.matrixWorld),
      this.isCamera || this.isLight ? Ht.lookAt($s, Ra, this.up) : Ht.lookAt(Ra, $s, this.up),
      this.quaternion.setFromRotationMatrix(Ht),
      n &&
        (Ht.extractRotation(n.matrixWorld),
        is.setFromRotationMatrix(Ht),
        this.quaternion.premultiply(is.invert())));
  }
  add(A) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
      return this;
    }
    return A === this
      ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", A), this)
      : (A && A.isObject3D
          ? (A.removeFromParent(),
            (A.parent = this),
            this.children.push(A),
            A.dispatchEvent(CI),
            (rs.child = A),
            this.dispatchEvent(rs),
            (rs.child = null))
          : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", A),
        this);
  }
  remove(A) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++) this.remove(arguments[t]);
      return this;
    }
    const e = this.children.indexOf(A);
    return (
      e !== -1 &&
        ((A.parent = null),
        this.children.splice(e, 1),
        A.dispatchEvent(mB),
        (vi.child = A),
        this.dispatchEvent(vi),
        (vi.child = null)),
      this
    );
  }
  removeFromParent() {
    const A = this.parent;
    return (A !== null && A.remove(this), this);
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(A) {
    return (
      this.updateWorldMatrix(!0, !1),
      Ht.copy(this.matrixWorld).invert(),
      A.parent !== null && (A.parent.updateWorldMatrix(!0, !1), Ht.multiply(A.parent.matrixWorld)),
      A.applyMatrix4(Ht),
      A.removeFromParent(),
      (A.parent = this),
      this.children.push(A),
      A.updateWorldMatrix(!1, !0),
      A.dispatchEvent(CI),
      (rs.child = A),
      this.dispatchEvent(rs),
      (rs.child = null),
      this
    );
  }
  getObjectById(A) {
    return this.getObjectByProperty("id", A);
  }
  getObjectByName(A) {
    return this.getObjectByProperty("name", A);
  }
  getObjectByProperty(A, e) {
    if (this[A] === e) return this;
    for (let t = 0, n = this.children.length; t < n; t++) {
      const g = this.children[t].getObjectByProperty(A, e);
      if (g !== void 0) return g;
    }
  }
  getObjectsByProperty(A, e, t = []) {
    this[A] === e && t.push(this);
    const n = this.children;
    for (let a = 0, g = n.length; a < g; a++) n[a].getObjectsByProperty(A, e, t);
    return t;
  }
  getWorldPosition(A) {
    return (this.updateWorldMatrix(!0, !1), A.setFromMatrixPosition(this.matrixWorld));
  }
  getWorldQuaternion(A) {
    return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose($s, A, QB), A);
  }
  getWorldScale(A) {
    return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose($s, hB, A), A);
  }
  getWorldDirection(A) {
    this.updateWorldMatrix(!0, !1);
    const e = this.matrixWorld.elements;
    return A.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {}
  traverse(A) {
    A(this);
    const e = this.children;
    for (let t = 0, n = e.length; t < n; t++) e[t].traverse(A);
  }
  traverseVisible(A) {
    if (this.visible === !1) return;
    A(this);
    const e = this.children;
    for (let t = 0, n = e.length; t < n; t++) e[t].traverseVisible(A);
  }
  traverseAncestors(A) {
    const e = this.parent;
    e !== null && (A(e), e.traverseAncestors(A));
  }
  updateMatrix() {
    (this.matrix.compose(this.position, this.quaternion, this.scale), (this.matrixWorldNeedsUpdate = !0));
  }
  updateMatrixWorld(A) {
    (this.matrixAutoUpdate && this.updateMatrix(),
      (this.matrixWorldNeedsUpdate || A) &&
        (this.matrixWorldAutoUpdate === !0 &&
          (this.parent === null
            ? this.matrixWorld.copy(this.matrix)
            : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
        (this.matrixWorldNeedsUpdate = !1),
        (A = !0)));
    const e = this.children;
    for (let t = 0, n = e.length; t < n; t++) e[t].updateMatrixWorld(A);
  }
  updateWorldMatrix(A, e) {
    const t = this.parent;
    if (
      (A === !0 && t !== null && t.updateWorldMatrix(!0, !1),
      this.matrixAutoUpdate && this.updateMatrix(),
      this.matrixWorldAutoUpdate === !0 &&
        (this.parent === null
          ? this.matrixWorld.copy(this.matrix)
          : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
      e === !0)
    ) {
      const n = this.children;
      for (let a = 0, g = n.length; a < g; a++) n[a].updateWorldMatrix(!1, !0);
    }
  }
  toJSON(A) {
    const e = A === void 0 || typeof A == "string",
      t = {};
    e &&
      ((A = {
        geometries: {},
        materials: {},
        textures: {},
        images: {},
        shapes: {},
        skeletons: {},
        animations: {},
        nodes: {},
      }),
      (t.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" }));
    const n = {};
    ((n.uuid = this.uuid),
      (n.type = this.type),
      this.name !== "" && (n.name = this.name),
      this.castShadow === !0 && (n.castShadow = !0),
      this.receiveShadow === !0 && (n.receiveShadow = !0),
      this.visible === !1 && (n.visible = !1),
      this.frustumCulled === !1 && (n.frustumCulled = !1),
      this.renderOrder !== 0 && (n.renderOrder = this.renderOrder),
      Object.keys(this.userData).length > 0 && (n.userData = this.userData),
      (n.layers = this.layers.mask),
      (n.matrix = this.matrix.toArray()),
      (n.up = this.up.toArray()),
      this.matrixAutoUpdate === !1 && (n.matrixAutoUpdate = !1),
      this.isInstancedMesh &&
        ((n.type = "InstancedMesh"),
        (n.count = this.count),
        (n.instanceMatrix = this.instanceMatrix.toJSON()),
        this.instanceColor !== null && (n.instanceColor = this.instanceColor.toJSON())),
      this.isBatchedMesh &&
        ((n.type = "BatchedMesh"),
        (n.perObjectFrustumCulled = this.perObjectFrustumCulled),
        (n.sortObjects = this.sortObjects),
        (n.drawRanges = this._drawRanges),
        (n.reservedRanges = this._reservedRanges),
        (n.geometryInfo = this._geometryInfo.map((i) => ({
          ...i,
          boundingBox: i.boundingBox ? i.boundingBox.toJSON() : void 0,
          boundingSphere: i.boundingSphere ? i.boundingSphere.toJSON() : void 0,
        }))),
        (n.instanceInfo = this._instanceInfo.map((i) => ({ ...i }))),
        (n.availableInstanceIds = this._availableInstanceIds.slice()),
        (n.availableGeometryIds = this._availableGeometryIds.slice()),
        (n.nextIndexStart = this._nextIndexStart),
        (n.nextVertexStart = this._nextVertexStart),
        (n.geometryCount = this._geometryCount),
        (n.maxInstanceCount = this._maxInstanceCount),
        (n.maxVertexCount = this._maxVertexCount),
        (n.maxIndexCount = this._maxIndexCount),
        (n.geometryInitialized = this._geometryInitialized),
        (n.matricesTexture = this._matricesTexture.toJSON(A)),
        (n.indirectTexture = this._indirectTexture.toJSON(A)),
        this._colorsTexture !== null && (n.colorsTexture = this._colorsTexture.toJSON(A)),
        this.boundingSphere !== null && (n.boundingSphere = this.boundingSphere.toJSON()),
        this.boundingBox !== null && (n.boundingBox = this.boundingBox.toJSON())));
    function a(i, r) {
      return (i[r.uuid] === void 0 && (i[r.uuid] = r.toJSON(A)), r.uuid);
    }
    if (this.isScene)
      (this.background &&
        (this.background.isColor
          ? (n.background = this.background.toJSON())
          : this.background.isTexture && (n.background = this.background.toJSON(A).uuid)),
        this.environment &&
          this.environment.isTexture &&
          this.environment.isRenderTargetTexture !== !0 &&
          (n.environment = this.environment.toJSON(A).uuid));
    else if (this.isMesh || this.isLine || this.isPoints) {
      n.geometry = a(A.geometries, this.geometry);
      const i = this.geometry.parameters;
      if (i !== void 0 && i.shapes !== void 0) {
        const r = i.shapes;
        if (Array.isArray(r))
          for (let f = 0, I = r.length; f < I; f++) {
            const C = r[f];
            a(A.shapes, C);
          }
        else a(A.shapes, r);
      }
    }
    if (
      (this.isSkinnedMesh &&
        ((n.bindMode = this.bindMode),
        (n.bindMatrix = this.bindMatrix.toArray()),
        this.skeleton !== void 0 && (a(A.skeletons, this.skeleton), (n.skeleton = this.skeleton.uuid))),
      this.material !== void 0)
    )
      if (Array.isArray(this.material)) {
        const i = [];
        for (let r = 0, f = this.material.length; r < f; r++) i.push(a(A.materials, this.material[r]));
        n.material = i;
      } else n.material = a(A.materials, this.material);
    if (this.children.length > 0) {
      n.children = [];
      for (let i = 0; i < this.children.length; i++) n.children.push(this.children[i].toJSON(A).object);
    }
    if (this.animations.length > 0) {
      n.animations = [];
      for (let i = 0; i < this.animations.length; i++) {
        const r = this.animations[i];
        n.animations.push(a(A.animations, r));
      }
    }
    if (e) {
      const i = g(A.geometries),
        r = g(A.materials),
        f = g(A.textures),
        I = g(A.images),
        C = g(A.shapes),
        o = g(A.skeletons),
        c = g(A.animations),
        l = g(A.nodes);
      (i.length > 0 && (t.geometries = i),
        r.length > 0 && (t.materials = r),
        f.length > 0 && (t.textures = f),
        I.length > 0 && (t.images = I),
        C.length > 0 && (t.shapes = C),
        o.length > 0 && (t.skeletons = o),
        c.length > 0 && (t.animations = c),
        l.length > 0 && (t.nodes = l));
    }
    return ((t.object = n), t);
    function g(i) {
      const r = [];
      for (const f in i) {
        const I = i[f];
        (delete I.metadata, r.push(I));
      }
      return r;
    }
  }
  clone(A) {
    return new this.constructor().copy(this, A);
  }
  copy(A, e = !0) {
    if (
      ((this.name = A.name),
      this.up.copy(A.up),
      this.position.copy(A.position),
      (this.rotation.order = A.rotation.order),
      this.quaternion.copy(A.quaternion),
      this.scale.copy(A.scale),
      this.matrix.copy(A.matrix),
      this.matrixWorld.copy(A.matrixWorld),
      (this.matrixAutoUpdate = A.matrixAutoUpdate),
      (this.matrixWorldAutoUpdate = A.matrixWorldAutoUpdate),
      (this.matrixWorldNeedsUpdate = A.matrixWorldNeedsUpdate),
      (this.layers.mask = A.layers.mask),
      (this.visible = A.visible),
      (this.castShadow = A.castShadow),
      (this.receiveShadow = A.receiveShadow),
      (this.frustumCulled = A.frustumCulled),
      (this.renderOrder = A.renderOrder),
      (this.animations = A.animations.slice()),
      (this.userData = JSON.parse(JSON.stringify(A.userData))),
      e === !0)
    )
      for (let t = 0; t < A.children.length; t++) {
        const n = A.children[t];
        this.add(n.clone());
      }
    return this;
  }
}
ne.DEFAULT_UP = new W(0, 1, 0);
ne.DEFAULT_MATRIX_AUTO_UPDATE = !0;
ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const zt = new W(),
  jt = new W(),
  Di = new W(),
  qt = new W(),
  fs = new W(),
  Is = new W(),
  oI = new W(),
  pi = new W(),
  ui = new W(),
  zi = new W(),
  Ei = new Ae(),
  Mi = new Ae(),
  Pi = new Ae();
class Bt {
  constructor(A = new W(), e = new W(), t = new W()) {
    ((this.a = A), (this.b = e), (this.c = t));
  }
  static getNormal(A, e, t, n) {
    (n.subVectors(t, e), zt.subVectors(A, e), n.cross(zt));
    const a = n.lengthSq();
    return a > 0 ? n.multiplyScalar(1 / Math.sqrt(a)) : n.set(0, 0, 0);
  }
  static getBarycoord(A, e, t, n, a) {
    (zt.subVectors(n, e), jt.subVectors(t, e), Di.subVectors(A, e));
    const g = zt.dot(zt),
      i = zt.dot(jt),
      r = zt.dot(Di),
      f = jt.dot(jt),
      I = jt.dot(Di),
      C = g * f - i * i;
    if (C === 0) return (a.set(0, 0, 0), null);
    const o = 1 / C,
      c = (f * r - i * I) * o,
      l = (g * I - i * r) * o;
    return a.set(1 - c - l, l, c);
  }
  static containsPoint(A, e, t, n) {
    return this.getBarycoord(A, e, t, n, qt) === null ? !1 : qt.x >= 0 && qt.y >= 0 && qt.x + qt.y <= 1;
  }
  static getInterpolation(A, e, t, n, a, g, i, r) {
    return this.getBarycoord(A, e, t, n, qt) === null
      ? ((r.x = 0), (r.y = 0), "z" in r && (r.z = 0), "w" in r && (r.w = 0), null)
      : (r.setScalar(0), r.addScaledVector(a, qt.x), r.addScaledVector(g, qt.y), r.addScaledVector(i, qt.z), r);
  }
  static getInterpolatedAttribute(A, e, t, n, a, g) {
    return (
      Ei.setScalar(0),
      Mi.setScalar(0),
      Pi.setScalar(0),
      Ei.fromBufferAttribute(A, e),
      Mi.fromBufferAttribute(A, t),
      Pi.fromBufferAttribute(A, n),
      g.setScalar(0),
      g.addScaledVector(Ei, a.x),
      g.addScaledVector(Mi, a.y),
      g.addScaledVector(Pi, a.z),
      g
    );
  }
  static isFrontFacing(A, e, t, n) {
    return (zt.subVectors(t, e), jt.subVectors(A, e), zt.cross(jt).dot(n) < 0);
  }
  set(A, e, t) {
    return (this.a.copy(A), this.b.copy(e), this.c.copy(t), this);
  }
  setFromPointsAndIndices(A, e, t, n) {
    return (this.a.copy(A[e]), this.b.copy(A[t]), this.c.copy(A[n]), this);
  }
  setFromAttributeAndIndices(A, e, t, n) {
    return (
      this.a.fromBufferAttribute(A, e),
      this.b.fromBufferAttribute(A, t),
      this.c.fromBufferAttribute(A, n),
      this
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    return (this.a.copy(A.a), this.b.copy(A.b), this.c.copy(A.c), this);
  }
  getArea() {
    return (zt.subVectors(this.c, this.b), jt.subVectors(this.a, this.b), zt.cross(jt).length() * 0.5);
  }
  getMidpoint(A) {
    return A.addVectors(this.a, this.b)
      .add(this.c)
      .multiplyScalar(1 / 3);
  }
  getNormal(A) {
    return Bt.getNormal(this.a, this.b, this.c, A);
  }
  getPlane(A) {
    return A.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(A, e) {
    return Bt.getBarycoord(A, this.a, this.b, this.c, e);
  }
  getInterpolation(A, e, t, n, a) {
    return Bt.getInterpolation(A, this.a, this.b, this.c, e, t, n, a);
  }
  containsPoint(A) {
    return Bt.containsPoint(A, this.a, this.b, this.c);
  }
  isFrontFacing(A) {
    return Bt.isFrontFacing(this.a, this.b, this.c, A);
  }
  intersectsBox(A) {
    return A.intersectsTriangle(this);
  }
  closestPointToPoint(A, e) {
    const t = this.a,
      n = this.b,
      a = this.c;
    let g, i;
    (fs.subVectors(n, t), Is.subVectors(a, t), pi.subVectors(A, t));
    const r = fs.dot(pi),
      f = Is.dot(pi);
    if (r <= 0 && f <= 0) return e.copy(t);
    ui.subVectors(A, n);
    const I = fs.dot(ui),
      C = Is.dot(ui);
    if (I >= 0 && C <= I) return e.copy(n);
    const o = r * C - I * f;
    if (o <= 0 && r >= 0 && I <= 0) return ((g = r / (r - I)), e.copy(t).addScaledVector(fs, g));
    zi.subVectors(A, a);
    const c = fs.dot(zi),
      l = Is.dot(zi);
    if (l >= 0 && c <= l) return e.copy(a);
    const v = c * f - r * l;
    if (v <= 0 && f >= 0 && l <= 0) return ((i = f / (f - l)), e.copy(t).addScaledVector(Is, i));
    const w = I * l - c * C;
    if (w <= 0 && C - I >= 0 && c - l >= 0)
      return (oI.subVectors(a, n), (i = (C - I) / (C - I + (c - l))), e.copy(n).addScaledVector(oI, i));
    const B = 1 / (w + v + o);
    return ((g = v * B), (i = o * B), e.copy(t).addScaledVector(fs, g).addScaledVector(Is, i));
  }
  equals(A) {
    return A.a.equals(this.a) && A.b.equals(this.b) && A.c.equals(this.c);
  }
}
const YC = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  },
  cn = { h: 0, s: 0, l: 0 },
  Ua = { h: 0, s: 0, l: 0 };
function bi(s, A, e) {
  return (
    e < 0 && (e += 1),
    e > 1 && (e -= 1),
    e < 1 / 6 ? s + (A - s) * 6 * e : e < 1 / 2 ? A : e < 2 / 3 ? s + (A - s) * 6 * (2 / 3 - e) : s
  );
}
class hA {
  constructor(A, e, t) {
    return ((this.isColor = !0), (this.r = 1), (this.g = 1), (this.b = 1), this.set(A, e, t));
  }
  set(A, e, t) {
    if (e === void 0 && t === void 0) {
      const n = A;
      n && n.isColor
        ? this.copy(n)
        : typeof n == "number"
          ? this.setHex(n)
          : typeof n == "string" && this.setStyle(n);
    } else this.setRGB(A, e, t);
    return this;
  }
  setScalar(A) {
    return ((this.r = A), (this.g = A), (this.b = A), this);
  }
  setHex(A, e = ve) {
    return (
      (A = Math.floor(A)),
      (this.r = ((A >> 16) & 255) / 255),
      (this.g = ((A >> 8) & 255) / 255),
      (this.b = (A & 255) / 255),
      KA.colorSpaceToWorking(this, e),
      this
    );
  }
  setRGB(A, e, t, n = KA.workingColorSpace) {
    return ((this.r = A), (this.g = e), (this.b = t), KA.colorSpaceToWorking(this, n), this);
  }
  setHSL(A, e, t, n = KA.workingColorSpace) {
    if (((A = If(A, 1)), (e = HA(e, 0, 1)), (t = HA(t, 0, 1)), e === 0)) this.r = this.g = this.b = t;
    else {
      const a = t <= 0.5 ? t * (1 + e) : t + e - t * e,
        g = 2 * t - a;
      ((this.r = bi(g, a, A + 1 / 3)), (this.g = bi(g, a, A)), (this.b = bi(g, a, A - 1 / 3)));
    }
    return (KA.colorSpaceToWorking(this, n), this);
  }
  setStyle(A, e = ve) {
    function t(a) {
      a !== void 0 &&
        parseFloat(a) < 1 &&
        console.warn("THREE.Color: Alpha component of " + A + " will be ignored.");
    }
    let n;
    if ((n = /^(\w+)\(([^\)]*)\)/.exec(A))) {
      let a;
      const g = n[1],
        i = n[2];
      switch (g) {
        case "rgb":
        case "rgba":
          if ((a = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i)))
            return (
              t(a[4]),
              this.setRGB(
                Math.min(255, parseInt(a[1], 10)) / 255,
                Math.min(255, parseInt(a[2], 10)) / 255,
                Math.min(255, parseInt(a[3], 10)) / 255,
                e,
              )
            );
          if ((a = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i)))
            return (
              t(a[4]),
              this.setRGB(
                Math.min(100, parseInt(a[1], 10)) / 100,
                Math.min(100, parseInt(a[2], 10)) / 100,
                Math.min(100, parseInt(a[3], 10)) / 100,
                e,
              )
            );
          break;
        case "hsl":
        case "hsla":
          if ((a = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i)))
            return (
              t(a[4]),
              this.setHSL(parseFloat(a[1]) / 360, parseFloat(a[2]) / 100, parseFloat(a[3]) / 100, e)
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + A);
      }
    } else if ((n = /^\#([A-Fa-f\d]+)$/.exec(A))) {
      const a = n[1],
        g = a.length;
      if (g === 3)
        return this.setRGB(
          parseInt(a.charAt(0), 16) / 15,
          parseInt(a.charAt(1), 16) / 15,
          parseInt(a.charAt(2), 16) / 15,
          e,
        );
      if (g === 6) return this.setHex(parseInt(a, 16), e);
      console.warn("THREE.Color: Invalid hex color " + A);
    } else if (A && A.length > 0) return this.setColorName(A, e);
    return this;
  }
  setColorName(A, e = ve) {
    const t = YC[A.toLowerCase()];
    return (t !== void 0 ? this.setHex(t, e) : console.warn("THREE.Color: Unknown color " + A), this);
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(A) {
    return ((this.r = A.r), (this.g = A.g), (this.b = A.b), this);
  }
  copySRGBToLinear(A) {
    return ((this.r = tn(A.r)), (this.g = tn(A.g)), (this.b = tn(A.b)), this);
  }
  copyLinearToSRGB(A) {
    return ((this.r = Qs(A.r)), (this.g = Qs(A.g)), (this.b = Qs(A.b)), this);
  }
  convertSRGBToLinear() {
    return (this.copySRGBToLinear(this), this);
  }
  convertLinearToSRGB() {
    return (this.copyLinearToSRGB(this), this);
  }
  getHex(A = ve) {
    return (
      KA.workingToColorSpace(Le.copy(this), A),
      Math.round(HA(Le.r * 255, 0, 255)) * 65536 +
        Math.round(HA(Le.g * 255, 0, 255)) * 256 +
        Math.round(HA(Le.b * 255, 0, 255))
    );
  }
  getHexString(A = ve) {
    return ("000000" + this.getHex(A).toString(16)).slice(-6);
  }
  getHSL(A, e = KA.workingColorSpace) {
    KA.workingToColorSpace(Le.copy(this), e);
    const t = Le.r,
      n = Le.g,
      a = Le.b,
      g = Math.max(t, n, a),
      i = Math.min(t, n, a);
    let r, f;
    const I = (i + g) / 2;
    if (i === g) ((r = 0), (f = 0));
    else {
      const C = g - i;
      switch (((f = I <= 0.5 ? C / (g + i) : C / (2 - g - i)), g)) {
        case t:
          r = (n - a) / C + (n < a ? 6 : 0);
          break;
        case n:
          r = (a - t) / C + 2;
          break;
        case a:
          r = (t - n) / C + 4;
          break;
      }
      r /= 6;
    }
    return ((A.h = r), (A.s = f), (A.l = I), A);
  }
  getRGB(A, e = KA.workingColorSpace) {
    return (KA.workingToColorSpace(Le.copy(this), e), (A.r = Le.r), (A.g = Le.g), (A.b = Le.b), A);
  }
  getStyle(A = ve) {
    KA.workingToColorSpace(Le.copy(this), A);
    const e = Le.r,
      t = Le.g,
      n = Le.b;
    return A !== ve
      ? `color(${A} ${e.toFixed(3)} ${t.toFixed(3)} ${n.toFixed(3)})`
      : `rgb(${Math.round(e * 255)},${Math.round(t * 255)},${Math.round(n * 255)})`;
  }
  offsetHSL(A, e, t) {
    return (this.getHSL(cn), this.setHSL(cn.h + A, cn.s + e, cn.l + t));
  }
  add(A) {
    return ((this.r += A.r), (this.g += A.g), (this.b += A.b), this);
  }
  addColors(A, e) {
    return ((this.r = A.r + e.r), (this.g = A.g + e.g), (this.b = A.b + e.b), this);
  }
  addScalar(A) {
    return ((this.r += A), (this.g += A), (this.b += A), this);
  }
  sub(A) {
    return (
      (this.r = Math.max(0, this.r - A.r)),
      (this.g = Math.max(0, this.g - A.g)),
      (this.b = Math.max(0, this.b - A.b)),
      this
    );
  }
  multiply(A) {
    return ((this.r *= A.r), (this.g *= A.g), (this.b *= A.b), this);
  }
  multiplyScalar(A) {
    return ((this.r *= A), (this.g *= A), (this.b *= A), this);
  }
  lerp(A, e) {
    return ((this.r += (A.r - this.r) * e), (this.g += (A.g - this.g) * e), (this.b += (A.b - this.b) * e), this);
  }
  lerpColors(A, e, t) {
    return (
      (this.r = A.r + (e.r - A.r) * t),
      (this.g = A.g + (e.g - A.g) * t),
      (this.b = A.b + (e.b - A.b) * t),
      this
    );
  }
  lerpHSL(A, e) {
    (this.getHSL(cn), A.getHSL(Ua));
    const t = la(cn.h, Ua.h, e),
      n = la(cn.s, Ua.s, e),
      a = la(cn.l, Ua.l, e);
    return (this.setHSL(t, n, a), this);
  }
  setFromVector3(A) {
    return ((this.r = A.x), (this.g = A.y), (this.b = A.z), this);
  }
  applyMatrix3(A) {
    const e = this.r,
      t = this.g,
      n = this.b,
      a = A.elements;
    return (
      (this.r = a[0] * e + a[3] * t + a[6] * n),
      (this.g = a[1] * e + a[4] * t + a[7] * n),
      (this.b = a[2] * e + a[5] * t + a[8] * n),
      this
    );
  }
  equals(A) {
    return A.r === this.r && A.g === this.g && A.b === this.b;
  }
  fromArray(A, e = 0) {
    return ((this.r = A[e]), (this.g = A[e + 1]), (this.b = A[e + 2]), this);
  }
  toArray(A = [], e = 0) {
    return ((A[e] = this.r), (A[e + 1] = this.g), (A[e + 2] = this.b), A);
  }
  fromBufferAttribute(A, e) {
    return ((this.r = A.getX(e)), (this.g = A.getY(e)), (this.b = A.getZ(e)), this);
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    (yield this.r, yield this.g, yield this.b);
  }
}
const Le = new hA();
hA.NAMES = YC;
let yB = 0;
class vt extends Ts {
  constructor() {
    (super(),
      (this.isMaterial = !0),
      Object.defineProperty(this, "id", { value: yB++ }),
      (this.uuid = mt()),
      (this.name = ""),
      (this.type = "Material"),
      (this.blending = Hn),
      (this.side = gn),
      (this.vertexColors = !1),
      (this.opacity = 1),
      (this.transparent = !1),
      (this.alphaHash = !1),
      (this.blendSrc = Ar),
      (this.blendDst = er),
      (this.blendEquation = Tn),
      (this.blendSrcAlpha = null),
      (this.blendDstAlpha = null),
      (this.blendEquationAlpha = null),
      (this.blendColor = new hA(0, 0, 0)),
      (this.blendAlpha = 0),
      (this.depthFunc = Ns),
      (this.depthTest = !0),
      (this.depthWrite = !0),
      (this.stencilWriteMask = 255),
      (this.stencilFunc = _f),
      (this.stencilRef = 0),
      (this.stencilFuncMask = 255),
      (this.stencilFail = es),
      (this.stencilZFail = es),
      (this.stencilZPass = es),
      (this.stencilWrite = !1),
      (this.clippingPlanes = null),
      (this.clipIntersection = !1),
      (this.clipShadows = !1),
      (this.shadowSide = null),
      (this.colorWrite = !0),
      (this.precision = null),
      (this.polygonOffset = !1),
      (this.polygonOffsetFactor = 0),
      (this.polygonOffsetUnits = 0),
      (this.dithering = !1),
      (this.alphaToCoverage = !1),
      (this.premultipliedAlpha = !1),
      (this.forceSinglePass = !1),
      (this.allowOverride = !0),
      (this.visible = !0),
      (this.toneMapped = !0),
      (this.userData = {}),
      (this.version = 0),
      (this._alphaTest = 0));
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(A) {
    (this._alphaTest > 0 != A > 0 && this.version++, (this._alphaTest = A));
  }
  onBeforeRender() {}
  onBeforeCompile() {}
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(A) {
    if (A !== void 0)
      for (const e in A) {
        const t = A[e];
        if (t === void 0) {
          console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
          continue;
        }
        const n = this[e];
        if (n === void 0) {
          console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        n && n.isColor ? n.set(t) : n && n.isVector3 && t && t.isVector3 ? n.copy(t) : (this[e] = t);
      }
  }
  toJSON(A) {
    const e = A === void 0 || typeof A == "string";
    e && (A = { textures: {}, images: {} });
    const t = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    ((t.uuid = this.uuid),
      (t.type = this.type),
      this.name !== "" && (t.name = this.name),
      this.color && this.color.isColor && (t.color = this.color.getHex()),
      this.roughness !== void 0 && (t.roughness = this.roughness),
      this.metalness !== void 0 && (t.metalness = this.metalness),
      this.sheen !== void 0 && (t.sheen = this.sheen),
      this.sheenColor && this.sheenColor.isColor && (t.sheenColor = this.sheenColor.getHex()),
      this.sheenRoughness !== void 0 && (t.sheenRoughness = this.sheenRoughness),
      this.emissive && this.emissive.isColor && (t.emissive = this.emissive.getHex()),
      this.emissiveIntensity !== void 0 &&
        this.emissiveIntensity !== 1 &&
        (t.emissiveIntensity = this.emissiveIntensity),
      this.specular && this.specular.isColor && (t.specular = this.specular.getHex()),
      this.specularIntensity !== void 0 && (t.specularIntensity = this.specularIntensity),
      this.specularColor && this.specularColor.isColor && (t.specularColor = this.specularColor.getHex()),
      this.shininess !== void 0 && (t.shininess = this.shininess),
      this.clearcoat !== void 0 && (t.clearcoat = this.clearcoat),
      this.clearcoatRoughness !== void 0 && (t.clearcoatRoughness = this.clearcoatRoughness),
      this.clearcoatMap && this.clearcoatMap.isTexture && (t.clearcoatMap = this.clearcoatMap.toJSON(A).uuid),
      this.clearcoatRoughnessMap &&
        this.clearcoatRoughnessMap.isTexture &&
        (t.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(A).uuid),
      this.clearcoatNormalMap &&
        this.clearcoatNormalMap.isTexture &&
        ((t.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(A).uuid),
        (t.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
      this.sheenColorMap && this.sheenColorMap.isTexture && (t.sheenColorMap = this.sheenColorMap.toJSON(A).uuid),
      this.sheenRoughnessMap &&
        this.sheenRoughnessMap.isTexture &&
        (t.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(A).uuid),
      this.dispersion !== void 0 && (t.dispersion = this.dispersion),
      this.iridescence !== void 0 && (t.iridescence = this.iridescence),
      this.iridescenceIOR !== void 0 && (t.iridescenceIOR = this.iridescenceIOR),
      this.iridescenceThicknessRange !== void 0 && (t.iridescenceThicknessRange = this.iridescenceThicknessRange),
      this.iridescenceMap &&
        this.iridescenceMap.isTexture &&
        (t.iridescenceMap = this.iridescenceMap.toJSON(A).uuid),
      this.iridescenceThicknessMap &&
        this.iridescenceThicknessMap.isTexture &&
        (t.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(A).uuid),
      this.anisotropy !== void 0 && (t.anisotropy = this.anisotropy),
      this.anisotropyRotation !== void 0 && (t.anisotropyRotation = this.anisotropyRotation),
      this.anisotropyMap && this.anisotropyMap.isTexture && (t.anisotropyMap = this.anisotropyMap.toJSON(A).uuid),
      this.map && this.map.isTexture && (t.map = this.map.toJSON(A).uuid),
      this.matcap && this.matcap.isTexture && (t.matcap = this.matcap.toJSON(A).uuid),
      this.alphaMap && this.alphaMap.isTexture && (t.alphaMap = this.alphaMap.toJSON(A).uuid),
      this.lightMap &&
        this.lightMap.isTexture &&
        ((t.lightMap = this.lightMap.toJSON(A).uuid), (t.lightMapIntensity = this.lightMapIntensity)),
      this.aoMap &&
        this.aoMap.isTexture &&
        ((t.aoMap = this.aoMap.toJSON(A).uuid), (t.aoMapIntensity = this.aoMapIntensity)),
      this.bumpMap &&
        this.bumpMap.isTexture &&
        ((t.bumpMap = this.bumpMap.toJSON(A).uuid), (t.bumpScale = this.bumpScale)),
      this.normalMap &&
        this.normalMap.isTexture &&
        ((t.normalMap = this.normalMap.toJSON(A).uuid),
        (t.normalMapType = this.normalMapType),
        (t.normalScale = this.normalScale.toArray())),
      this.displacementMap &&
        this.displacementMap.isTexture &&
        ((t.displacementMap = this.displacementMap.toJSON(A).uuid),
        (t.displacementScale = this.displacementScale),
        (t.displacementBias = this.displacementBias)),
      this.roughnessMap && this.roughnessMap.isTexture && (t.roughnessMap = this.roughnessMap.toJSON(A).uuid),
      this.metalnessMap && this.metalnessMap.isTexture && (t.metalnessMap = this.metalnessMap.toJSON(A).uuid),
      this.emissiveMap && this.emissiveMap.isTexture && (t.emissiveMap = this.emissiveMap.toJSON(A).uuid),
      this.specularMap && this.specularMap.isTexture && (t.specularMap = this.specularMap.toJSON(A).uuid),
      this.specularIntensityMap &&
        this.specularIntensityMap.isTexture &&
        (t.specularIntensityMap = this.specularIntensityMap.toJSON(A).uuid),
      this.specularColorMap &&
        this.specularColorMap.isTexture &&
        (t.specularColorMap = this.specularColorMap.toJSON(A).uuid),
      this.envMap &&
        this.envMap.isTexture &&
        ((t.envMap = this.envMap.toJSON(A).uuid), this.combine !== void 0 && (t.combine = this.combine)),
      this.envMapRotation !== void 0 && (t.envMapRotation = this.envMapRotation.toArray()),
      this.envMapIntensity !== void 0 && (t.envMapIntensity = this.envMapIntensity),
      this.reflectivity !== void 0 && (t.reflectivity = this.reflectivity),
      this.refractionRatio !== void 0 && (t.refractionRatio = this.refractionRatio),
      this.gradientMap && this.gradientMap.isTexture && (t.gradientMap = this.gradientMap.toJSON(A).uuid),
      this.transmission !== void 0 && (t.transmission = this.transmission),
      this.transmissionMap &&
        this.transmissionMap.isTexture &&
        (t.transmissionMap = this.transmissionMap.toJSON(A).uuid),
      this.thickness !== void 0 && (t.thickness = this.thickness),
      this.thicknessMap && this.thicknessMap.isTexture && (t.thicknessMap = this.thicknessMap.toJSON(A).uuid),
      this.attenuationDistance !== void 0 &&
        this.attenuationDistance !== 1 / 0 &&
        (t.attenuationDistance = this.attenuationDistance),
      this.attenuationColor !== void 0 && (t.attenuationColor = this.attenuationColor.getHex()),
      this.size !== void 0 && (t.size = this.size),
      this.shadowSide !== null && (t.shadowSide = this.shadowSide),
      this.sizeAttenuation !== void 0 && (t.sizeAttenuation = this.sizeAttenuation),
      this.blending !== Hn && (t.blending = this.blending),
      this.side !== gn && (t.side = this.side),
      this.vertexColors === !0 && (t.vertexColors = !0),
      this.opacity < 1 && (t.opacity = this.opacity),
      this.transparent === !0 && (t.transparent = !0),
      this.blendSrc !== Ar && (t.blendSrc = this.blendSrc),
      this.blendDst !== er && (t.blendDst = this.blendDst),
      this.blendEquation !== Tn && (t.blendEquation = this.blendEquation),
      this.blendSrcAlpha !== null && (t.blendSrcAlpha = this.blendSrcAlpha),
      this.blendDstAlpha !== null && (t.blendDstAlpha = this.blendDstAlpha),
      this.blendEquationAlpha !== null && (t.blendEquationAlpha = this.blendEquationAlpha),
      this.blendColor && this.blendColor.isColor && (t.blendColor = this.blendColor.getHex()),
      this.blendAlpha !== 0 && (t.blendAlpha = this.blendAlpha),
      this.depthFunc !== Ns && (t.depthFunc = this.depthFunc),
      this.depthTest === !1 && (t.depthTest = this.depthTest),
      this.depthWrite === !1 && (t.depthWrite = this.depthWrite),
      this.colorWrite === !1 && (t.colorWrite = this.colorWrite),
      this.stencilWriteMask !== 255 && (t.stencilWriteMask = this.stencilWriteMask),
      this.stencilFunc !== _f && (t.stencilFunc = this.stencilFunc),
      this.stencilRef !== 0 && (t.stencilRef = this.stencilRef),
      this.stencilFuncMask !== 255 && (t.stencilFuncMask = this.stencilFuncMask),
      this.stencilFail !== es && (t.stencilFail = this.stencilFail),
      this.stencilZFail !== es && (t.stencilZFail = this.stencilZFail),
      this.stencilZPass !== es && (t.stencilZPass = this.stencilZPass),
      this.stencilWrite === !0 && (t.stencilWrite = this.stencilWrite),
      this.rotation !== void 0 && this.rotation !== 0 && (t.rotation = this.rotation),
      this.polygonOffset === !0 && (t.polygonOffset = !0),
      this.polygonOffsetFactor !== 0 && (t.polygonOffsetFactor = this.polygonOffsetFactor),
      this.polygonOffsetUnits !== 0 && (t.polygonOffsetUnits = this.polygonOffsetUnits),
      this.linewidth !== void 0 && this.linewidth !== 1 && (t.linewidth = this.linewidth),
      this.dashSize !== void 0 && (t.dashSize = this.dashSize),
      this.gapSize !== void 0 && (t.gapSize = this.gapSize),
      this.scale !== void 0 && (t.scale = this.scale),
      this.dithering === !0 && (t.dithering = !0),
      this.alphaTest > 0 && (t.alphaTest = this.alphaTest),
      this.alphaHash === !0 && (t.alphaHash = !0),
      this.alphaToCoverage === !0 && (t.alphaToCoverage = !0),
      this.premultipliedAlpha === !0 && (t.premultipliedAlpha = !0),
      this.forceSinglePass === !0 && (t.forceSinglePass = !0),
      this.wireframe === !0 && (t.wireframe = !0),
      this.wireframeLinewidth > 1 && (t.wireframeLinewidth = this.wireframeLinewidth),
      this.wireframeLinecap !== "round" && (t.wireframeLinecap = this.wireframeLinecap),
      this.wireframeLinejoin !== "round" && (t.wireframeLinejoin = this.wireframeLinejoin),
      this.flatShading === !0 && (t.flatShading = !0),
      this.visible === !1 && (t.visible = !1),
      this.toneMapped === !1 && (t.toneMapped = !1),
      this.fog === !1 && (t.fog = !1),
      Object.keys(this.userData).length > 0 && (t.userData = this.userData));
    function n(a) {
      const g = [];
      for (const i in a) {
        const r = a[i];
        (delete r.metadata, g.push(r));
      }
      return g;
    }
    if (e) {
      const a = n(A.textures),
        g = n(A.images);
      (a.length > 0 && (t.textures = a), g.length > 0 && (t.images = g));
    }
    return t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    ((this.name = A.name),
      (this.blending = A.blending),
      (this.side = A.side),
      (this.vertexColors = A.vertexColors),
      (this.opacity = A.opacity),
      (this.transparent = A.transparent),
      (this.blendSrc = A.blendSrc),
      (this.blendDst = A.blendDst),
      (this.blendEquation = A.blendEquation),
      (this.blendSrcAlpha = A.blendSrcAlpha),
      (this.blendDstAlpha = A.blendDstAlpha),
      (this.blendEquationAlpha = A.blendEquationAlpha),
      this.blendColor.copy(A.blendColor),
      (this.blendAlpha = A.blendAlpha),
      (this.depthFunc = A.depthFunc),
      (this.depthTest = A.depthTest),
      (this.depthWrite = A.depthWrite),
      (this.stencilWriteMask = A.stencilWriteMask),
      (this.stencilFunc = A.stencilFunc),
      (this.stencilRef = A.stencilRef),
      (this.stencilFuncMask = A.stencilFuncMask),
      (this.stencilFail = A.stencilFail),
      (this.stencilZFail = A.stencilZFail),
      (this.stencilZPass = A.stencilZPass),
      (this.stencilWrite = A.stencilWrite));
    const e = A.clippingPlanes;
    let t = null;
    if (e !== null) {
      const n = e.length;
      t = new Array(n);
      for (let a = 0; a !== n; ++a) t[a] = e[a].clone();
    }
    return (
      (this.clippingPlanes = t),
      (this.clipIntersection = A.clipIntersection),
      (this.clipShadows = A.clipShadows),
      (this.shadowSide = A.shadowSide),
      (this.colorWrite = A.colorWrite),
      (this.precision = A.precision),
      (this.polygonOffset = A.polygonOffset),
      (this.polygonOffsetFactor = A.polygonOffsetFactor),
      (this.polygonOffsetUnits = A.polygonOffsetUnits),
      (this.dithering = A.dithering),
      (this.alphaTest = A.alphaTest),
      (this.alphaHash = A.alphaHash),
      (this.alphaToCoverage = A.alphaToCoverage),
      (this.premultipliedAlpha = A.premultipliedAlpha),
      (this.forceSinglePass = A.forceSinglePass),
      (this.visible = A.visible),
      (this.toneMapped = A.toneMapped),
      (this.userData = JSON.parse(JSON.stringify(A.userData))),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(A) {
    A === !0 && this.version++;
  }
}
class Ve extends vt {
  constructor(A) {
    (super(),
      (this.isMeshBasicMaterial = !0),
      (this.type = "MeshBasicMaterial"),
      (this.color = new hA(16777215)),
      (this.map = null),
      (this.lightMap = null),
      (this.lightMapIntensity = 1),
      (this.aoMap = null),
      (this.aoMapIntensity = 1),
      (this.specularMap = null),
      (this.alphaMap = null),
      (this.envMap = null),
      (this.envMapRotation = new kt()),
      (this.combine = ef),
      (this.reflectivity = 1),
      (this.refractionRatio = 0.98),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.wireframeLinecap = "round"),
      (this.wireframeLinejoin = "round"),
      (this.fog = !0),
      this.setValues(A));
  }
  copy(A) {
    return (
      super.copy(A),
      this.color.copy(A.color),
      (this.map = A.map),
      (this.lightMap = A.lightMap),
      (this.lightMapIntensity = A.lightMapIntensity),
      (this.aoMap = A.aoMap),
      (this.aoMapIntensity = A.aoMapIntensity),
      (this.specularMap = A.specularMap),
      (this.alphaMap = A.alphaMap),
      (this.envMap = A.envMap),
      this.envMapRotation.copy(A.envMapRotation),
      (this.combine = A.combine),
      (this.reflectivity = A.reflectivity),
      (this.refractionRatio = A.refractionRatio),
      (this.wireframe = A.wireframe),
      (this.wireframeLinewidth = A.wireframeLinewidth),
      (this.wireframeLinecap = A.wireframeLinecap),
      (this.wireframeLinejoin = A.wireframeLinejoin),
      (this.fog = A.fog),
      this
    );
  }
}
const ue = new W(),
  Ka = new GA();
let kB = 0;
class Ee {
  constructor(A, e, t = !1) {
    if (Array.isArray(A)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    ((this.isBufferAttribute = !0),
      Object.defineProperty(this, "id", { value: kB++ }),
      (this.name = ""),
      (this.array = A),
      (this.itemSize = e),
      (this.count = A !== void 0 ? A.length / e : 0),
      (this.normalized = t),
      (this.usage = Zr),
      (this.updateRanges = []),
      (this.gpuType = Qt),
      (this.version = 0));
  }
  onUploadCallback() {}
  set needsUpdate(A) {
    A === !0 && this.version++;
  }
  setUsage(A) {
    return ((this.usage = A), this);
  }
  addUpdateRange(A, e) {
    this.updateRanges.push({ start: A, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(A) {
    return (
      (this.name = A.name),
      (this.array = new A.array.constructor(A.array)),
      (this.itemSize = A.itemSize),
      (this.count = A.count),
      (this.normalized = A.normalized),
      (this.usage = A.usage),
      (this.gpuType = A.gpuType),
      this
    );
  }
  copyAt(A, e, t) {
    ((A *= this.itemSize), (t *= e.itemSize));
    for (let n = 0, a = this.itemSize; n < a; n++) this.array[A + n] = e.array[t + n];
    return this;
  }
  copyArray(A) {
    return (this.array.set(A), this);
  }
  applyMatrix3(A) {
    if (this.itemSize === 2)
      for (let e = 0, t = this.count; e < t; e++)
        (Ka.fromBufferAttribute(this, e), Ka.applyMatrix3(A), this.setXY(e, Ka.x, Ka.y));
    else if (this.itemSize === 3)
      for (let e = 0, t = this.count; e < t; e++)
        (ue.fromBufferAttribute(this, e), ue.applyMatrix3(A), this.setXYZ(e, ue.x, ue.y, ue.z));
    return this;
  }
  applyMatrix4(A) {
    for (let e = 0, t = this.count; e < t; e++)
      (ue.fromBufferAttribute(this, e), ue.applyMatrix4(A), this.setXYZ(e, ue.x, ue.y, ue.z));
    return this;
  }
  applyNormalMatrix(A) {
    for (let e = 0, t = this.count; e < t; e++)
      (ue.fromBufferAttribute(this, e), ue.applyNormalMatrix(A), this.setXYZ(e, ue.x, ue.y, ue.z));
    return this;
  }
  transformDirection(A) {
    for (let e = 0, t = this.count; e < t; e++)
      (ue.fromBufferAttribute(this, e), ue.transformDirection(A), this.setXYZ(e, ue.x, ue.y, ue.z));
    return this;
  }
  set(A, e = 0) {
    return (this.array.set(A, e), this);
  }
  getComponent(A, e) {
    let t = this.array[A * this.itemSize + e];
    return (this.normalized && (t = Pt(t, this.array)), t);
  }
  setComponent(A, e, t) {
    return (this.normalized && (t = ee(t, this.array)), (this.array[A * this.itemSize + e] = t), this);
  }
  getX(A) {
    let e = this.array[A * this.itemSize];
    return (this.normalized && (e = Pt(e, this.array)), e);
  }
  setX(A, e) {
    return (this.normalized && (e = ee(e, this.array)), (this.array[A * this.itemSize] = e), this);
  }
  getY(A) {
    let e = this.array[A * this.itemSize + 1];
    return (this.normalized && (e = Pt(e, this.array)), e);
  }
  setY(A, e) {
    return (this.normalized && (e = ee(e, this.array)), (this.array[A * this.itemSize + 1] = e), this);
  }
  getZ(A) {
    let e = this.array[A * this.itemSize + 2];
    return (this.normalized && (e = Pt(e, this.array)), e);
  }
  setZ(A, e) {
    return (this.normalized && (e = ee(e, this.array)), (this.array[A * this.itemSize + 2] = e), this);
  }
  getW(A) {
    let e = this.array[A * this.itemSize + 3];
    return (this.normalized && (e = Pt(e, this.array)), e);
  }
  setW(A, e) {
    return (this.normalized && (e = ee(e, this.array)), (this.array[A * this.itemSize + 3] = e), this);
  }
  setXY(A, e, t) {
    return (
      (A *= this.itemSize),
      this.normalized && ((e = ee(e, this.array)), (t = ee(t, this.array))),
      (this.array[A + 0] = e),
      (this.array[A + 1] = t),
      this
    );
  }
  setXYZ(A, e, t, n) {
    return (
      (A *= this.itemSize),
      this.normalized && ((e = ee(e, this.array)), (t = ee(t, this.array)), (n = ee(n, this.array))),
      (this.array[A + 0] = e),
      (this.array[A + 1] = t),
      (this.array[A + 2] = n),
      this
    );
  }
  setXYZW(A, e, t, n, a) {
    return (
      (A *= this.itemSize),
      this.normalized &&
        ((e = ee(e, this.array)), (t = ee(t, this.array)), (n = ee(n, this.array)), (a = ee(a, this.array))),
      (this.array[A + 0] = e),
      (this.array[A + 1] = t),
      (this.array[A + 2] = n),
      (this.array[A + 3] = a),
      this
    );
  }
  onUpload(A) {
    return ((this.onUploadCallback = A), this);
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const A = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized,
    };
    return (this.name !== "" && (A.name = this.name), this.usage !== Zr && (A.usage = this.usage), A);
  }
}
class HC extends Ee {
  constructor(A, e, t) {
    super(new Uint16Array(A), e, t);
  }
}
class jC extends Ee {
  constructor(A, e, t) {
    super(new Uint32Array(A), e, t);
  }
}
class ye extends Ee {
  constructor(A, e, t) {
    super(new Float32Array(A), e, t);
  }
}
let NB = 0;
const It = new OA(),
  Qi = new ne(),
  Cs = new W(),
  tt = new rn(),
  Aa = new rn(),
  he = new W();
class ke extends Ts {
  constructor() {
    (super(),
      (this.isBufferGeometry = !0),
      Object.defineProperty(this, "id", { value: NB++ }),
      (this.uuid = mt()),
      (this.name = ""),
      (this.type = "BufferGeometry"),
      (this.index = null),
      (this.indirect = null),
      (this.attributes = {}),
      (this.morphAttributes = {}),
      (this.morphTargetsRelative = !1),
      (this.groups = []),
      (this.boundingBox = null),
      (this.boundingSphere = null),
      (this.drawRange = { start: 0, count: 1 / 0 }),
      (this.userData = {}));
  }
  getIndex() {
    return this.index;
  }
  setIndex(A) {
    return (Array.isArray(A) ? (this.index = new (GC(A) ? jC : HC)(A, 1)) : (this.index = A), this);
  }
  setIndirect(A) {
    return ((this.indirect = A), this);
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(A) {
    return this.attributes[A];
  }
  setAttribute(A, e) {
    return ((this.attributes[A] = e), this);
  }
  deleteAttribute(A) {
    return (delete this.attributes[A], this);
  }
  hasAttribute(A) {
    return this.attributes[A] !== void 0;
  }
  addGroup(A, e, t = 0) {
    this.groups.push({ start: A, count: e, materialIndex: t });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(A, e) {
    ((this.drawRange.start = A), (this.drawRange.count = e));
  }
  applyMatrix4(A) {
    const e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(A), (e.needsUpdate = !0));
    const t = this.attributes.normal;
    if (t !== void 0) {
      const a = new FA().getNormalMatrix(A);
      (t.applyNormalMatrix(a), (t.needsUpdate = !0));
    }
    const n = this.attributes.tangent;
    return (
      n !== void 0 && (n.transformDirection(A), (n.needsUpdate = !0)),
      this.boundingBox !== null && this.computeBoundingBox(),
      this.boundingSphere !== null && this.computeBoundingSphere(),
      this
    );
  }
  applyQuaternion(A) {
    return (It.makeRotationFromQuaternion(A), this.applyMatrix4(It), this);
  }
  rotateX(A) {
    return (It.makeRotationX(A), this.applyMatrix4(It), this);
  }
  rotateY(A) {
    return (It.makeRotationY(A), this.applyMatrix4(It), this);
  }
  rotateZ(A) {
    return (It.makeRotationZ(A), this.applyMatrix4(It), this);
  }
  translate(A, e, t) {
    return (It.makeTranslation(A, e, t), this.applyMatrix4(It), this);
  }
  scale(A, e, t) {
    return (It.makeScale(A, e, t), this.applyMatrix4(It), this);
  }
  lookAt(A) {
    return (Qi.lookAt(A), Qi.updateMatrix(), this.applyMatrix4(Qi.matrix), this);
  }
  center() {
    return (
      this.computeBoundingBox(),
      this.boundingBox.getCenter(Cs).negate(),
      this.translate(Cs.x, Cs.y, Cs.z),
      this
    );
  }
  setFromPoints(A) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const t = [];
      for (let n = 0, a = A.length; n < a; n++) {
        const g = A[n];
        t.push(g.x, g.y, g.z || 0);
      }
      this.setAttribute("position", new ye(t, 3));
    } else {
      const t = Math.min(A.length, e.count);
      for (let n = 0; n < t; n++) {
        const a = A[n];
        e.setXYZ(n, a.x, a.y, a.z || 0);
      }
      (A.length > e.count &&
        console.warn(
          "THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.",
        ),
        (e.needsUpdate = !0));
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new rn());
    const A = this.attributes.position,
      e = this.morphAttributes.position;
    if (A && A.isGLBufferAttribute) {
      (console.error(
        "THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",
        this,
      ),
        this.boundingBox.set(new W(-1 / 0, -1 / 0, -1 / 0), new W(1 / 0, 1 / 0, 1 / 0)));
      return;
    }
    if (A !== void 0) {
      if ((this.boundingBox.setFromBufferAttribute(A), e))
        for (let t = 0, n = e.length; t < n; t++) {
          const a = e[t];
          (tt.setFromBufferAttribute(a),
            this.morphTargetsRelative
              ? (he.addVectors(this.boundingBox.min, tt.min),
                this.boundingBox.expandByPoint(he),
                he.addVectors(this.boundingBox.max, tt.max),
                this.boundingBox.expandByPoint(he))
              : (this.boundingBox.expandByPoint(tt.min), this.boundingBox.expandByPoint(tt.max)));
        }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) &&
      console.error(
        'THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
        this,
      );
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Nt());
    const A = this.attributes.position,
      e = this.morphAttributes.position;
    if (A && A.isGLBufferAttribute) {
      (console.error(
        "THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",
        this,
      ),
        this.boundingSphere.set(new W(), 1 / 0));
      return;
    }
    if (A) {
      const t = this.boundingSphere.center;
      if ((tt.setFromBufferAttribute(A), e))
        for (let a = 0, g = e.length; a < g; a++) {
          const i = e[a];
          (Aa.setFromBufferAttribute(i),
            this.morphTargetsRelative
              ? (he.addVectors(tt.min, Aa.min),
                tt.expandByPoint(he),
                he.addVectors(tt.max, Aa.max),
                tt.expandByPoint(he))
              : (tt.expandByPoint(Aa.min), tt.expandByPoint(Aa.max)));
        }
      tt.getCenter(t);
      let n = 0;
      for (let a = 0, g = A.count; a < g; a++)
        (he.fromBufferAttribute(A, a), (n = Math.max(n, t.distanceToSquared(he))));
      if (e)
        for (let a = 0, g = e.length; a < g; a++) {
          const i = e[a],
            r = this.morphTargetsRelative;
          for (let f = 0, I = i.count; f < I; f++)
            (he.fromBufferAttribute(i, f),
              r && (Cs.fromBufferAttribute(A, f), he.add(Cs)),
              (n = Math.max(n, t.distanceToSquared(he))));
        }
      ((this.boundingSphere.radius = Math.sqrt(n)),
        isNaN(this.boundingSphere.radius) &&
          console.error(
            'THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
            this,
          ));
    }
  }
  computeTangents() {
    const A = this.index,
      e = this.attributes;
    if (A === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error(
        "THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)",
      );
      return;
    }
    const t = e.position,
      n = e.normal,
      a = e.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new Ee(new Float32Array(4 * t.count), 4));
    const g = this.getAttribute("tangent"),
      i = [],
      r = [];
    for (let N = 0; N < t.count; N++) ((i[N] = new W()), (r[N] = new W()));
    const f = new W(),
      I = new W(),
      C = new W(),
      o = new GA(),
      c = new GA(),
      l = new GA(),
      v = new W(),
      w = new W();
    function B(N, P, E) {
      (f.fromBufferAttribute(t, N),
        I.fromBufferAttribute(t, P),
        C.fromBufferAttribute(t, E),
        o.fromBufferAttribute(a, N),
        c.fromBufferAttribute(a, P),
        l.fromBufferAttribute(a, E),
        I.sub(f),
        C.sub(f),
        c.sub(o),
        l.sub(o));
      const h = 1 / (c.x * l.y - l.x * c.y);
      isFinite(h) &&
        (v.copy(I).multiplyScalar(l.y).addScaledVector(C, -c.y).multiplyScalar(h),
        w.copy(C).multiplyScalar(c.x).addScaledVector(I, -l.x).multiplyScalar(h),
        i[N].add(v),
        i[P].add(v),
        i[E].add(v),
        r[N].add(w),
        r[P].add(w),
        r[E].add(w));
    }
    let z = this.groups;
    z.length === 0 && (z = [{ start: 0, count: A.count }]);
    for (let N = 0, P = z.length; N < P; ++N) {
      const E = z[N],
        h = E.start,
        S = E.count;
      for (let X = h, J = h + S; X < J; X += 3) B(A.getX(X + 0), A.getX(X + 1), A.getX(X + 2));
    }
    const p = new W(),
      d = new W(),
      M = new W(),
      Q = new W();
    function m(N) {
      (M.fromBufferAttribute(n, N), Q.copy(M));
      const P = i[N];
      (p.copy(P), p.sub(M.multiplyScalar(M.dot(P))).normalize(), d.crossVectors(Q, P));
      const h = d.dot(r[N]) < 0 ? -1 : 1;
      g.setXYZW(N, p.x, p.y, p.z, h);
    }
    for (let N = 0, P = z.length; N < P; ++N) {
      const E = z[N],
        h = E.start,
        S = E.count;
      for (let X = h, J = h + S; X < J; X += 3) (m(A.getX(X + 0)), m(A.getX(X + 1)), m(A.getX(X + 2)));
    }
  }
  computeVertexNormals() {
    const A = this.index,
      e = this.getAttribute("position");
    if (e !== void 0) {
      let t = this.getAttribute("normal");
      if (t === void 0) ((t = new Ee(new Float32Array(e.count * 3), 3)), this.setAttribute("normal", t));
      else for (let o = 0, c = t.count; o < c; o++) t.setXYZ(o, 0, 0, 0);
      const n = new W(),
        a = new W(),
        g = new W(),
        i = new W(),
        r = new W(),
        f = new W(),
        I = new W(),
        C = new W();
      if (A)
        for (let o = 0, c = A.count; o < c; o += 3) {
          const l = A.getX(o + 0),
            v = A.getX(o + 1),
            w = A.getX(o + 2);
          (n.fromBufferAttribute(e, l),
            a.fromBufferAttribute(e, v),
            g.fromBufferAttribute(e, w),
            I.subVectors(g, a),
            C.subVectors(n, a),
            I.cross(C),
            i.fromBufferAttribute(t, l),
            r.fromBufferAttribute(t, v),
            f.fromBufferAttribute(t, w),
            i.add(I),
            r.add(I),
            f.add(I),
            t.setXYZ(l, i.x, i.y, i.z),
            t.setXYZ(v, r.x, r.y, r.z),
            t.setXYZ(w, f.x, f.y, f.z));
        }
      else
        for (let o = 0, c = e.count; o < c; o += 3)
          (n.fromBufferAttribute(e, o + 0),
            a.fromBufferAttribute(e, o + 1),
            g.fromBufferAttribute(e, o + 2),
            I.subVectors(g, a),
            C.subVectors(n, a),
            I.cross(C),
            t.setXYZ(o + 0, I.x, I.y, I.z),
            t.setXYZ(o + 1, I.x, I.y, I.z),
            t.setXYZ(o + 2, I.x, I.y, I.z));
      (this.normalizeNormals(), (t.needsUpdate = !0));
    }
  }
  normalizeNormals() {
    const A = this.attributes.normal;
    for (let e = 0, t = A.count; e < t; e++)
      (he.fromBufferAttribute(A, e), he.normalize(), A.setXYZ(e, he.x, he.y, he.z));
  }
  toNonIndexed() {
    function A(i, r) {
      const f = i.array,
        I = i.itemSize,
        C = i.normalized,
        o = new f.constructor(r.length * I);
      let c = 0,
        l = 0;
      for (let v = 0, w = r.length; v < w; v++) {
        i.isInterleavedBufferAttribute ? (c = r[v] * i.data.stride + i.offset) : (c = r[v] * I);
        for (let B = 0; B < I; B++) o[l++] = f[c++];
      }
      return new Ee(o, I, C);
    }
    if (this.index === null)
      return (console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this);
    const e = new ke(),
      t = this.index.array,
      n = this.attributes;
    for (const i in n) {
      const r = n[i],
        f = A(r, t);
      e.setAttribute(i, f);
    }
    const a = this.morphAttributes;
    for (const i in a) {
      const r = [],
        f = a[i];
      for (let I = 0, C = f.length; I < C; I++) {
        const o = f[I],
          c = A(o, t);
        r.push(c);
      }
      e.morphAttributes[i] = r;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const g = this.groups;
    for (let i = 0, r = g.length; i < r; i++) {
      const f = g[i];
      e.addGroup(f.start, f.count, f.materialIndex);
    }
    return e;
  }
  toJSON() {
    const A = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (
      ((A.uuid = this.uuid),
      (A.type = this.type),
      this.name !== "" && (A.name = this.name),
      Object.keys(this.userData).length > 0 && (A.userData = this.userData),
      this.parameters !== void 0)
    ) {
      const r = this.parameters;
      for (const f in r) r[f] !== void 0 && (A[f] = r[f]);
      return A;
    }
    A.data = { attributes: {} };
    const e = this.index;
    e !== null && (A.data.index = { type: e.array.constructor.name, array: Array.prototype.slice.call(e.array) });
    const t = this.attributes;
    for (const r in t) {
      const f = t[r];
      A.data.attributes[r] = f.toJSON(A.data);
    }
    const n = {};
    let a = !1;
    for (const r in this.morphAttributes) {
      const f = this.morphAttributes[r],
        I = [];
      for (let C = 0, o = f.length; C < o; C++) {
        const c = f[C];
        I.push(c.toJSON(A.data));
      }
      I.length > 0 && ((n[r] = I), (a = !0));
    }
    a && ((A.data.morphAttributes = n), (A.data.morphTargetsRelative = this.morphTargetsRelative));
    const g = this.groups;
    g.length > 0 && (A.data.groups = JSON.parse(JSON.stringify(g)));
    const i = this.boundingSphere;
    return (i !== null && (A.data.boundingSphere = i.toJSON()), A);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    ((this.index = null),
      (this.attributes = {}),
      (this.morphAttributes = {}),
      (this.groups = []),
      (this.boundingBox = null),
      (this.boundingSphere = null));
    const e = {};
    this.name = A.name;
    const t = A.index;
    t !== null && this.setIndex(t.clone());
    const n = A.attributes;
    for (const f in n) {
      const I = n[f];
      this.setAttribute(f, I.clone(e));
    }
    const a = A.morphAttributes;
    for (const f in a) {
      const I = [],
        C = a[f];
      for (let o = 0, c = C.length; o < c; o++) I.push(C[o].clone(e));
      this.morphAttributes[f] = I;
    }
    this.morphTargetsRelative = A.morphTargetsRelative;
    const g = A.groups;
    for (let f = 0, I = g.length; f < I; f++) {
      const C = g[f];
      this.addGroup(C.start, C.count, C.materialIndex);
    }
    const i = A.boundingBox;
    i !== null && (this.boundingBox = i.clone());
    const r = A.boundingSphere;
    return (
      r !== null && (this.boundingSphere = r.clone()),
      (this.drawRange.start = A.drawRange.start),
      (this.drawRange.count = A.drawRange.count),
      (this.userData = A.userData),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const cI = new OA(),
  Ln = new Kg(),
  _a = new Nt(),
  BI = new W(),
  $a = new W(),
  Ag = new W(),
  eg = new W(),
  hi = new W(),
  tg = new W(),
  wI = new W(),
  ng = new W();
class le extends ne {
  constructor(A = new ke(), e = new Ve()) {
    (super(),
      (this.isMesh = !0),
      (this.type = "Mesh"),
      (this.geometry = A),
      (this.material = e),
      (this.morphTargetDictionary = void 0),
      (this.morphTargetInfluences = void 0),
      (this.count = 1),
      this.updateMorphTargets());
  }
  copy(A, e) {
    return (
      super.copy(A, e),
      A.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = A.morphTargetInfluences.slice()),
      A.morphTargetDictionary !== void 0 &&
        (this.morphTargetDictionary = Object.assign({}, A.morphTargetDictionary)),
      (this.material = Array.isArray(A.material) ? A.material.slice() : A.material),
      (this.geometry = A.geometry),
      this
    );
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes,
      t = Object.keys(e);
    if (t.length > 0) {
      const n = e[t[0]];
      if (n !== void 0) {
        ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
        for (let a = 0, g = n.length; a < g; a++) {
          const i = n[a].name || String(a);
          (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[i] = a));
        }
      }
    }
  }
  getVertexPosition(A, e) {
    const t = this.geometry,
      n = t.attributes.position,
      a = t.morphAttributes.position,
      g = t.morphTargetsRelative;
    e.fromBufferAttribute(n, A);
    const i = this.morphTargetInfluences;
    if (a && i) {
      tg.set(0, 0, 0);
      for (let r = 0, f = a.length; r < f; r++) {
        const I = i[r],
          C = a[r];
        I !== 0 &&
          (hi.fromBufferAttribute(C, A), g ? tg.addScaledVector(hi, I) : tg.addScaledVector(hi.sub(e), I));
      }
      e.add(tg);
    }
    return e;
  }
  raycast(A, e) {
    const t = this.geometry,
      n = this.material,
      a = this.matrixWorld;
    n !== void 0 &&
      (t.boundingSphere === null && t.computeBoundingSphere(),
      _a.copy(t.boundingSphere),
      _a.applyMatrix4(a),
      Ln.copy(A.ray).recast(A.near),
      !(
        _a.containsPoint(Ln.origin) === !1 &&
        (Ln.intersectSphere(_a, BI) === null || Ln.origin.distanceToSquared(BI) > (A.far - A.near) ** 2)
      ) &&
        (cI.copy(a).invert(),
        Ln.copy(A.ray).applyMatrix4(cI),
        !(t.boundingBox !== null && Ln.intersectsBox(t.boundingBox) === !1) &&
          this._computeIntersections(A, e, Ln)));
  }
  _computeIntersections(A, e, t) {
    let n;
    const a = this.geometry,
      g = this.material,
      i = a.index,
      r = a.attributes.position,
      f = a.attributes.uv,
      I = a.attributes.uv1,
      C = a.attributes.normal,
      o = a.groups,
      c = a.drawRange;
    if (i !== null)
      if (Array.isArray(g))
        for (let l = 0, v = o.length; l < v; l++) {
          const w = o[l],
            B = g[w.materialIndex],
            z = Math.max(w.start, c.start),
            p = Math.min(i.count, Math.min(w.start + w.count, c.start + c.count));
          for (let d = z, M = p; d < M; d += 3) {
            const Q = i.getX(d),
              m = i.getX(d + 1),
              N = i.getX(d + 2);
            ((n = sg(this, B, A, t, f, I, C, Q, m, N)),
              n && ((n.faceIndex = Math.floor(d / 3)), (n.face.materialIndex = w.materialIndex), e.push(n)));
          }
        }
      else {
        const l = Math.max(0, c.start),
          v = Math.min(i.count, c.start + c.count);
        for (let w = l, B = v; w < B; w += 3) {
          const z = i.getX(w),
            p = i.getX(w + 1),
            d = i.getX(w + 2);
          ((n = sg(this, g, A, t, f, I, C, z, p, d)), n && ((n.faceIndex = Math.floor(w / 3)), e.push(n)));
        }
      }
    else if (r !== void 0)
      if (Array.isArray(g))
        for (let l = 0, v = o.length; l < v; l++) {
          const w = o[l],
            B = g[w.materialIndex],
            z = Math.max(w.start, c.start),
            p = Math.min(r.count, Math.min(w.start + w.count, c.start + c.count));
          for (let d = z, M = p; d < M; d += 3) {
            const Q = d,
              m = d + 1,
              N = d + 2;
            ((n = sg(this, B, A, t, f, I, C, Q, m, N)),
              n && ((n.faceIndex = Math.floor(d / 3)), (n.face.materialIndex = w.materialIndex), e.push(n)));
          }
        }
      else {
        const l = Math.max(0, c.start),
          v = Math.min(r.count, c.start + c.count);
        for (let w = l, B = v; w < B; w += 3) {
          const z = w,
            p = w + 1,
            d = w + 2;
          ((n = sg(this, g, A, t, f, I, C, z, p, d)), n && ((n.faceIndex = Math.floor(w / 3)), e.push(n)));
        }
      }
  }
}
function LB(s, A, e, t, n, a, g, i) {
  let r;
  if (
    (A.side === Ye
      ? (r = t.intersectTriangle(g, a, n, !0, i))
      : (r = t.intersectTriangle(n, a, g, A.side === gn, i)),
    r === null)
  )
    return null;
  (ng.copy(i), ng.applyMatrix4(s.matrixWorld));
  const f = e.ray.origin.distanceTo(ng);
  return f < e.near || f > e.far ? null : { distance: f, point: ng.clone(), object: s };
}
function sg(s, A, e, t, n, a, g, i, r, f) {
  (s.getVertexPosition(i, $a), s.getVertexPosition(r, Ag), s.getVertexPosition(f, eg));
  const I = LB(s, A, e, t, $a, Ag, eg, wI);
  if (I) {
    const C = new W();
    (Bt.getBarycoord(wI, $a, Ag, eg, C),
      n && (I.uv = Bt.getInterpolatedAttribute(n, i, r, f, C, new GA())),
      a && (I.uv1 = Bt.getInterpolatedAttribute(a, i, r, f, C, new GA())),
      g &&
        ((I.normal = Bt.getInterpolatedAttribute(g, i, r, f, C, new W())),
        I.normal.dot(t.direction) > 0 && I.normal.multiplyScalar(-1)));
    const o = { a: i, b: r, c: f, normal: new W(), materialIndex: 0 };
    (Bt.getNormal($a, Ag, eg, o.normal), (I.face = o), (I.barycoord = C));
  }
  return I;
}
class hn extends ke {
  constructor(A = 1, e = 1, t = 1, n = 1, a = 1, g = 1) {
    (super(),
      (this.type = "BoxGeometry"),
      (this.parameters = {
        width: A,
        height: e,
        depth: t,
        widthSegments: n,
        heightSegments: a,
        depthSegments: g,
      }));
    const i = this;
    ((n = Math.floor(n)), (a = Math.floor(a)), (g = Math.floor(g)));
    const r = [],
      f = [],
      I = [],
      C = [];
    let o = 0,
      c = 0;
    (l("z", "y", "x", -1, -1, t, e, A, g, a, 0),
      l("z", "y", "x", 1, -1, t, e, -A, g, a, 1),
      l("x", "z", "y", 1, 1, A, t, e, n, g, 2),
      l("x", "z", "y", 1, -1, A, t, -e, n, g, 3),
      l("x", "y", "z", 1, -1, A, e, t, n, a, 4),
      l("x", "y", "z", -1, -1, A, e, -t, n, a, 5),
      this.setIndex(r),
      this.setAttribute("position", new ye(f, 3)),
      this.setAttribute("normal", new ye(I, 3)),
      this.setAttribute("uv", new ye(C, 2)));
    function l(v, w, B, z, p, d, M, Q, m, N, P) {
      const E = d / m,
        h = M / N,
        S = d / 2,
        X = M / 2,
        J = Q / 2,
        y = m + 1,
        V = N + 1;
      let R = 0,
        F = 0;
      const O = new W();
      for (let $ = 0; $ < V; $++) {
        const AA = $ * h - X;
        for (let oA = 0; oA < y; oA++) {
          const fA = oA * E - S;
          ((O[v] = fA * z),
            (O[w] = AA * p),
            (O[B] = J),
            f.push(O.x, O.y, O.z),
            (O[v] = 0),
            (O[w] = 0),
            (O[B] = Q > 0 ? 1 : -1),
            I.push(O.x, O.y, O.z),
            C.push(oA / m),
            C.push(1 - $ / N),
            (R += 1));
        }
      }
      for (let $ = 0; $ < N; $++)
        for (let AA = 0; AA < m; AA++) {
          const oA = o + AA + y * $,
            fA = o + AA + y * ($ + 1),
            QA = o + (AA + 1) + y * ($ + 1),
            NA = o + (AA + 1) + y * $;
          (r.push(oA, fA, NA), r.push(fA, QA, NA), (F += 6));
        }
      (i.addGroup(c, F, P), (c += F), (o += R));
    }
  }
  copy(A) {
    return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
  }
  static fromJSON(A) {
    return new hn(A.width, A.height, A.depth, A.widthSegments, A.heightSegments, A.depthSegments);
  }
}
function Xs(s) {
  const A = {};
  for (const e in s) {
    A[e] = {};
    for (const t in s[e]) {
      const n = s[e][t];
      n &&
      (n.isColor ||
        n.isMatrix3 ||
        n.isMatrix4 ||
        n.isVector2 ||
        n.isVector3 ||
        n.isVector4 ||
        n.isTexture ||
        n.isQuaternion)
        ? n.isRenderTargetTexture
          ? (console.warn(
              "UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().",
            ),
            (A[e][t] = null))
          : (A[e][t] = n.clone())
        : Array.isArray(n)
          ? (A[e][t] = n.slice())
          : (A[e][t] = n);
    }
  }
  return A;
}
function Oe(s) {
  const A = {};
  for (let e = 0; e < s.length; e++) {
    const t = Xs(s[e]);
    for (const n in t) A[n] = t[n];
  }
  return A;
}
function SB(s) {
  const A = [];
  for (let e = 0; e < s.length; e++) A.push(s[e].clone());
  return A;
}
function qC(s) {
  const A = s.getRenderTarget();
  return A === null ? s.outputColorSpace : A.isXRRenderTarget === !0 ? A.texture.colorSpace : KA.workingColorSpace;
}
const xB = { clone: Xs, merge: Oe };
var XB = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
  WB = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Dt extends vt {
  constructor(A) {
    (super(),
      (this.isShaderMaterial = !0),
      (this.type = "ShaderMaterial"),
      (this.defines = {}),
      (this.uniforms = {}),
      (this.uniformsGroups = []),
      (this.vertexShader = XB),
      (this.fragmentShader = WB),
      (this.linewidth = 1),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.fog = !1),
      (this.lights = !1),
      (this.clipping = !1),
      (this.forceSinglePass = !0),
      (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
      (this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }),
      (this.index0AttributeName = void 0),
      (this.uniformsNeedUpdate = !1),
      (this.glslVersion = null),
      A !== void 0 && this.setValues(A));
  }
  copy(A) {
    return (
      super.copy(A),
      (this.fragmentShader = A.fragmentShader),
      (this.vertexShader = A.vertexShader),
      (this.uniforms = Xs(A.uniforms)),
      (this.uniformsGroups = SB(A.uniformsGroups)),
      (this.defines = Object.assign({}, A.defines)),
      (this.wireframe = A.wireframe),
      (this.wireframeLinewidth = A.wireframeLinewidth),
      (this.fog = A.fog),
      (this.lights = A.lights),
      (this.clipping = A.clipping),
      (this.extensions = Object.assign({}, A.extensions)),
      (this.glslVersion = A.glslVersion),
      this
    );
  }
  toJSON(A) {
    const e = super.toJSON(A);
    ((e.glslVersion = this.glslVersion), (e.uniforms = {}));
    for (const n in this.uniforms) {
      const g = this.uniforms[n].value;
      g && g.isTexture
        ? (e.uniforms[n] = { type: "t", value: g.toJSON(A).uuid })
        : g && g.isColor
          ? (e.uniforms[n] = { type: "c", value: g.getHex() })
          : g && g.isVector2
            ? (e.uniforms[n] = { type: "v2", value: g.toArray() })
            : g && g.isVector3
              ? (e.uniforms[n] = { type: "v3", value: g.toArray() })
              : g && g.isVector4
                ? (e.uniforms[n] = { type: "v4", value: g.toArray() })
                : g && g.isMatrix3
                  ? (e.uniforms[n] = { type: "m3", value: g.toArray() })
                  : g && g.isMatrix4
                    ? (e.uniforms[n] = { type: "m4", value: g.toArray() })
                    : (e.uniforms[n] = { value: g });
    }
    (Object.keys(this.defines).length > 0 && (e.defines = this.defines),
      (e.vertexShader = this.vertexShader),
      (e.fragmentShader = this.fragmentShader),
      (e.lights = this.lights),
      (e.clipping = this.clipping));
    const t = {};
    for (const n in this.extensions) this.extensions[n] === !0 && (t[n] = !0);
    return (Object.keys(t).length > 0 && (e.extensions = t), e);
  }
}
class RC extends ne {
  constructor() {
    (super(),
      (this.isCamera = !0),
      (this.type = "Camera"),
      (this.matrixWorldInverse = new OA()),
      (this.projectionMatrix = new OA()),
      (this.projectionMatrixInverse = new OA()),
      (this.coordinateSystem = Jt),
      (this._reversedDepth = !1));
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(A, e) {
    return (
      super.copy(A, e),
      this.matrixWorldInverse.copy(A.matrixWorldInverse),
      this.projectionMatrix.copy(A.projectionMatrix),
      this.projectionMatrixInverse.copy(A.projectionMatrixInverse),
      (this.coordinateSystem = A.coordinateSystem),
      this
    );
  }
  getWorldDirection(A) {
    return super.getWorldDirection(A).negate();
  }
  updateMatrixWorld(A) {
    (super.updateMatrixWorld(A), this.matrixWorldInverse.copy(this.matrixWorld).invert());
  }
  updateWorldMatrix(A, e) {
    (super.updateWorldMatrix(A, e), this.matrixWorldInverse.copy(this.matrixWorld).invert());
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Bn = new W(),
  lI = new GA(),
  dI = new GA();
class Xe extends RC {
  constructor(A = 50, e = 1, t = 0.1, n = 2e3) {
    (super(),
      (this.isPerspectiveCamera = !0),
      (this.type = "PerspectiveCamera"),
      (this.fov = A),
      (this.zoom = 1),
      (this.near = t),
      (this.far = n),
      (this.focus = 10),
      (this.aspect = e),
      (this.view = null),
      (this.filmGauge = 35),
      (this.filmOffset = 0),
      this.updateProjectionMatrix());
  }
  copy(A, e) {
    return (
      super.copy(A, e),
      (this.fov = A.fov),
      (this.zoom = A.zoom),
      (this.near = A.near),
      (this.far = A.far),
      (this.focus = A.focus),
      (this.aspect = A.aspect),
      (this.view = A.view === null ? null : Object.assign({}, A.view)),
      (this.filmGauge = A.filmGauge),
      (this.filmOffset = A.filmOffset),
      this
    );
  }
  setFocalLength(A) {
    const e = (0.5 * this.getFilmHeight()) / A;
    ((this.fov = xs * 2 * Math.atan(e)), this.updateProjectionMatrix());
  }
  getFocalLength() {
    const A = Math.tan(wa * 0.5 * this.fov);
    return (0.5 * this.getFilmHeight()) / A;
  }
  getEffectiveFOV() {
    return xs * 2 * Math.atan(Math.tan(wa * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(A, e, t) {
    (Bn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
      e.set(Bn.x, Bn.y).multiplyScalar(-A / Bn.z),
      Bn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
      t.set(Bn.x, Bn.y).multiplyScalar(-A / Bn.z));
  }
  getViewSize(A, e) {
    return (this.getViewBounds(A, lI, dI), e.subVectors(dI, lI));
  }
  setViewOffset(A, e, t, n, a, g) {
    ((this.aspect = A / e),
      this.view === null &&
        (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
      (this.view.enabled = !0),
      (this.view.fullWidth = A),
      (this.view.fullHeight = e),
      (this.view.offsetX = t),
      (this.view.offsetY = n),
      (this.view.width = a),
      (this.view.height = g),
      this.updateProjectionMatrix());
  }
  clearViewOffset() {
    (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
  }
  updateProjectionMatrix() {
    const A = this.near;
    let e = (A * Math.tan(wa * 0.5 * this.fov)) / this.zoom,
      t = 2 * e,
      n = this.aspect * t,
      a = -0.5 * n;
    const g = this.view;
    if (this.view !== null && this.view.enabled) {
      const r = g.fullWidth,
        f = g.fullHeight;
      ((a += (g.offsetX * n) / r), (e -= (g.offsetY * t) / f), (n *= g.width / r), (t *= g.height / f));
    }
    const i = this.filmOffset;
    (i !== 0 && (a += (A * i) / this.getFilmWidth()),
      this.projectionMatrix.makePerspective(
        a,
        a + n,
        e,
        e - t,
        A,
        this.far,
        this.coordinateSystem,
        this.reversedDepth,
      ),
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
  }
  toJSON(A) {
    const e = super.toJSON(A);
    return (
      (e.object.fov = this.fov),
      (e.object.zoom = this.zoom),
      (e.object.near = this.near),
      (e.object.far = this.far),
      (e.object.focus = this.focus),
      (e.object.aspect = this.aspect),
      this.view !== null && (e.object.view = Object.assign({}, this.view)),
      (e.object.filmGauge = this.filmGauge),
      (e.object.filmOffset = this.filmOffset),
      e
    );
  }
}
const os = -90,
  cs = 1;
class VB extends ne {
  constructor(A, e, t) {
    (super(),
      (this.type = "CubeCamera"),
      (this.renderTarget = t),
      (this.coordinateSystem = null),
      (this.activeMipmapLevel = 0));
    const n = new Xe(os, cs, A, e);
    ((n.layers = this.layers), this.add(n));
    const a = new Xe(os, cs, A, e);
    ((a.layers = this.layers), this.add(a));
    const g = new Xe(os, cs, A, e);
    ((g.layers = this.layers), this.add(g));
    const i = new Xe(os, cs, A, e);
    ((i.layers = this.layers), this.add(i));
    const r = new Xe(os, cs, A, e);
    ((r.layers = this.layers), this.add(r));
    const f = new Xe(os, cs, A, e);
    ((f.layers = this.layers), this.add(f));
  }
  updateCoordinateSystem() {
    const A = this.coordinateSystem,
      e = this.children.concat(),
      [t, n, a, g, i, r] = e;
    for (const f of e) this.remove(f);
    if (A === Jt)
      (t.up.set(0, 1, 0),
        t.lookAt(1, 0, 0),
        n.up.set(0, 1, 0),
        n.lookAt(-1, 0, 0),
        a.up.set(0, 0, -1),
        a.lookAt(0, 1, 0),
        g.up.set(0, 0, 1),
        g.lookAt(0, -1, 0),
        i.up.set(0, 1, 0),
        i.lookAt(0, 0, 1),
        r.up.set(0, 1, 0),
        r.lookAt(0, 0, -1));
    else if (A === Vg)
      (t.up.set(0, -1, 0),
        t.lookAt(-1, 0, 0),
        n.up.set(0, -1, 0),
        n.lookAt(1, 0, 0),
        a.up.set(0, 0, 1),
        a.lookAt(0, 1, 0),
        g.up.set(0, 0, -1),
        g.lookAt(0, -1, 0),
        i.up.set(0, -1, 0),
        i.lookAt(0, 0, 1),
        r.up.set(0, -1, 0),
        r.lookAt(0, 0, -1));
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + A);
    for (const f of e) (this.add(f), f.updateMatrixWorld());
  }
  update(A, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: t, activeMipmapLevel: n } = this;
    this.coordinateSystem !== A.coordinateSystem &&
      ((this.coordinateSystem = A.coordinateSystem), this.updateCoordinateSystem());
    const [a, g, i, r, f, I] = this.children,
      C = A.getRenderTarget(),
      o = A.getActiveCubeFace(),
      c = A.getActiveMipmapLevel(),
      l = A.xr.enabled;
    A.xr.enabled = !1;
    const v = t.texture.generateMipmaps;
    ((t.texture.generateMipmaps = !1),
      A.setRenderTarget(t, 0, n),
      A.render(e, a),
      A.setRenderTarget(t, 1, n),
      A.render(e, g),
      A.setRenderTarget(t, 2, n),
      A.render(e, i),
      A.setRenderTarget(t, 3, n),
      A.render(e, r),
      A.setRenderTarget(t, 4, n),
      A.render(e, f),
      (t.texture.generateMipmaps = v),
      A.setRenderTarget(t, 5, n),
      A.render(e, I),
      A.setRenderTarget(C, o, c),
      (A.xr.enabled = l),
      (t.texture.needsPMREMUpdate = !0));
  }
}
class UC extends pe {
  constructor(A = [], e = Ls, t, n, a, g, i, r, f, I) {
    (super(A, e, t, n, a, g, i, r, f, I), (this.isCubeTexture = !0), (this.flipY = !1));
  }
  get images() {
    return this.image;
  }
  set images(A) {
    this.image = A;
  }
}
class ZB extends Gt {
  constructor(A = 1, e = {}) {
    (super(A, A, e), (this.isWebGLCubeRenderTarget = !0));
    const t = { width: A, height: A, depth: 1 },
      n = [t, t, t, t, t, t];
    ((this.texture = new UC(n)), this._setTextureOptions(e), (this.texture.isRenderTargetTexture = !0));
  }
  fromEquirectangularTexture(A, e) {
    ((this.texture.type = e.type),
      (this.texture.colorSpace = e.colorSpace),
      (this.texture.generateMipmaps = e.generateMipmaps),
      (this.texture.minFilter = e.minFilter),
      (this.texture.magFilter = e.magFilter));
    const t = {
        uniforms: { tEquirect: { value: null } },
        vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
        fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
      },
      n = new hn(5, 5, 5),
      a = new Dt({
        name: "CubemapFromEquirect",
        uniforms: Xs(t.uniforms),
        vertexShader: t.vertexShader,
        fragmentShader: t.fragmentShader,
        side: Ye,
        blending: pn,
      });
    a.uniforms.tEquirect.value = e;
    const g = new le(n, a),
      i = e.minFilter;
    return (
      e.minFilter === bt && (e.minFilter = me),
      new VB(1, 10, this).update(A, g),
      (e.minFilter = i),
      g.geometry.dispose(),
      g.material.dispose(),
      this
    );
  }
  clear(A, e = !0, t = !0, n = !0) {
    const a = A.getRenderTarget();
    for (let g = 0; g < 6; g++) (A.setRenderTarget(this, g), A.clear(e, t, n));
    A.setRenderTarget(a);
  }
}
class Ze extends ne {
  constructor() {
    (super(), (this.isGroup = !0), (this.type = "Group"));
  }
}
const JB = { type: "move" };
class mi {
  constructor() {
    ((this._targetRay = null), (this._grip = null), (this._hand = null));
  }
  getHandSpace() {
    return (
      this._hand === null &&
        ((this._hand = new Ze()),
        (this._hand.matrixAutoUpdate = !1),
        (this._hand.visible = !1),
        (this._hand.joints = {}),
        (this._hand.inputState = { pinching: !1 })),
      this._hand
    );
  }
  getTargetRaySpace() {
    return (
      this._targetRay === null &&
        ((this._targetRay = new Ze()),
        (this._targetRay.matrixAutoUpdate = !1),
        (this._targetRay.visible = !1),
        (this._targetRay.hasLinearVelocity = !1),
        (this._targetRay.linearVelocity = new W()),
        (this._targetRay.hasAngularVelocity = !1),
        (this._targetRay.angularVelocity = new W())),
      this._targetRay
    );
  }
  getGripSpace() {
    return (
      this._grip === null &&
        ((this._grip = new Ze()),
        (this._grip.matrixAutoUpdate = !1),
        (this._grip.visible = !1),
        (this._grip.hasLinearVelocity = !1),
        (this._grip.linearVelocity = new W()),
        (this._grip.hasAngularVelocity = !1),
        (this._grip.angularVelocity = new W())),
      this._grip
    );
  }
  dispatchEvent(A) {
    return (
      this._targetRay !== null && this._targetRay.dispatchEvent(A),
      this._grip !== null && this._grip.dispatchEvent(A),
      this._hand !== null && this._hand.dispatchEvent(A),
      this
    );
  }
  connect(A) {
    if (A && A.hand) {
      const e = this._hand;
      if (e) for (const t of A.hand.values()) this._getHandJoint(e, t);
    }
    return (this.dispatchEvent({ type: "connected", data: A }), this);
  }
  disconnect(A) {
    return (
      this.dispatchEvent({ type: "disconnected", data: A }),
      this._targetRay !== null && (this._targetRay.visible = !1),
      this._grip !== null && (this._grip.visible = !1),
      this._hand !== null && (this._hand.visible = !1),
      this
    );
  }
  update(A, e, t) {
    let n = null,
      a = null,
      g = null;
    const i = this._targetRay,
      r = this._grip,
      f = this._hand;
    if (A && e.session.visibilityState !== "visible-blurred") {
      if (f && A.hand) {
        g = !0;
        for (const v of A.hand.values()) {
          const w = e.getJointPose(v, t),
            B = this._getHandJoint(f, v);
          (w !== null &&
            (B.matrix.fromArray(w.transform.matrix),
            B.matrix.decompose(B.position, B.rotation, B.scale),
            (B.matrixWorldNeedsUpdate = !0),
            (B.jointRadius = w.radius)),
            (B.visible = w !== null));
        }
        const I = f.joints["index-finger-tip"],
          C = f.joints["thumb-tip"],
          o = I.position.distanceTo(C.position),
          c = 0.02,
          l = 0.005;
        f.inputState.pinching && o > c + l
          ? ((f.inputState.pinching = !1),
            this.dispatchEvent({ type: "pinchend", handedness: A.handedness, target: this }))
          : !f.inputState.pinching &&
            o <= c - l &&
            ((f.inputState.pinching = !0),
            this.dispatchEvent({ type: "pinchstart", handedness: A.handedness, target: this }));
      } else
        r !== null &&
          A.gripSpace &&
          ((a = e.getPose(A.gripSpace, t)),
          a !== null &&
            (r.matrix.fromArray(a.transform.matrix),
            r.matrix.decompose(r.position, r.rotation, r.scale),
            (r.matrixWorldNeedsUpdate = !0),
            a.linearVelocity
              ? ((r.hasLinearVelocity = !0), r.linearVelocity.copy(a.linearVelocity))
              : (r.hasLinearVelocity = !1),
            a.angularVelocity
              ? ((r.hasAngularVelocity = !0), r.angularVelocity.copy(a.angularVelocity))
              : (r.hasAngularVelocity = !1)));
      i !== null &&
        ((n = e.getPose(A.targetRaySpace, t)),
        n === null && a !== null && (n = a),
        n !== null &&
          (i.matrix.fromArray(n.transform.matrix),
          i.matrix.decompose(i.position, i.rotation, i.scale),
          (i.matrixWorldNeedsUpdate = !0),
          n.linearVelocity
            ? ((i.hasLinearVelocity = !0), i.linearVelocity.copy(n.linearVelocity))
            : (i.hasLinearVelocity = !1),
          n.angularVelocity
            ? ((i.hasAngularVelocity = !0), i.angularVelocity.copy(n.angularVelocity))
            : (i.hasAngularVelocity = !1),
          this.dispatchEvent(JB)));
    }
    return (
      i !== null && (i.visible = n !== null),
      r !== null && (r.visible = a !== null),
      f !== null && (f.visible = g !== null),
      this
    );
  }
  _getHandJoint(A, e) {
    if (A.joints[e.jointName] === void 0) {
      const t = new Ze();
      ((t.matrixAutoUpdate = !1), (t.visible = !1), (A.joints[e.jointName] = t), A.add(t));
    }
    return A.joints[e.jointName];
  }
}
class of {
  constructor(A, e = 25e-5) {
    ((this.isFogExp2 = !0), (this.name = ""), (this.color = new hA(A)), (this.density = e));
  }
  clone() {
    return new of(this.color, this.density);
  }
  toJSON() {
    return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
  }
}
class TB extends ne {
  constructor() {
    (super(),
      (this.isScene = !0),
      (this.type = "Scene"),
      (this.background = null),
      (this.environment = null),
      (this.fog = null),
      (this.backgroundBlurriness = 0),
      (this.backgroundIntensity = 1),
      (this.backgroundRotation = new kt()),
      (this.environmentIntensity = 1),
      (this.environmentRotation = new kt()),
      (this.overrideMaterial = null),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
  }
  copy(A, e) {
    return (
      super.copy(A, e),
      A.background !== null && (this.background = A.background.clone()),
      A.environment !== null && (this.environment = A.environment.clone()),
      A.fog !== null && (this.fog = A.fog.clone()),
      (this.backgroundBlurriness = A.backgroundBlurriness),
      (this.backgroundIntensity = A.backgroundIntensity),
      this.backgroundRotation.copy(A.backgroundRotation),
      (this.environmentIntensity = A.environmentIntensity),
      this.environmentRotation.copy(A.environmentRotation),
      A.overrideMaterial !== null && (this.overrideMaterial = A.overrideMaterial.clone()),
      (this.matrixAutoUpdate = A.matrixAutoUpdate),
      this
    );
  }
  toJSON(A) {
    const e = super.toJSON(A);
    return (
      this.fog !== null && (e.object.fog = this.fog.toJSON()),
      this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness),
      this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity),
      (e.object.backgroundRotation = this.backgroundRotation.toArray()),
      this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity),
      (e.object.environmentRotation = this.environmentRotation.toArray()),
      e
    );
  }
}
class KC {
  constructor(A, e) {
    ((this.isInterleavedBuffer = !0),
      (this.array = A),
      (this.stride = e),
      (this.count = A !== void 0 ? A.length / e : 0),
      (this.usage = Zr),
      (this.updateRanges = []),
      (this.version = 0),
      (this.uuid = mt()));
  }
  onUploadCallback() {}
  set needsUpdate(A) {
    A === !0 && this.version++;
  }
  setUsage(A) {
    return ((this.usage = A), this);
  }
  addUpdateRange(A, e) {
    this.updateRanges.push({ start: A, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(A) {
    return (
      (this.array = new A.array.constructor(A.array)),
      (this.count = A.count),
      (this.stride = A.stride),
      (this.usage = A.usage),
      this
    );
  }
  copyAt(A, e, t) {
    ((A *= this.stride), (t *= e.stride));
    for (let n = 0, a = this.stride; n < a; n++) this.array[A + n] = e.array[t + n];
    return this;
  }
  set(A, e = 0) {
    return (this.array.set(A, e), this);
  }
  clone(A) {
    (A.arrayBuffers === void 0 && (A.arrayBuffers = {}),
      this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = mt()),
      A.arrayBuffers[this.array.buffer._uuid] === void 0 &&
        (A.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer));
    const e = new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),
      t = new this.constructor(e, this.stride);
    return (t.setUsage(this.usage), t);
  }
  onUpload(A) {
    return ((this.onUploadCallback = A), this);
  }
  toJSON(A) {
    return (
      A.arrayBuffers === void 0 && (A.arrayBuffers = {}),
      this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = mt()),
      A.arrayBuffers[this.array.buffer._uuid] === void 0 &&
        (A.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))),
      { uuid: this.uuid, buffer: this.array.buffer._uuid, type: this.array.constructor.name, stride: this.stride }
    );
  }
}
const Te = new W();
class ma {
  constructor(A, e, t, n = !1) {
    ((this.isInterleavedBufferAttribute = !0),
      (this.name = ""),
      (this.data = A),
      (this.itemSize = e),
      (this.offset = t),
      (this.normalized = n));
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(A) {
    this.data.needsUpdate = A;
  }
  applyMatrix4(A) {
    for (let e = 0, t = this.data.count; e < t; e++)
      (Te.fromBufferAttribute(this, e), Te.applyMatrix4(A), this.setXYZ(e, Te.x, Te.y, Te.z));
    return this;
  }
  applyNormalMatrix(A) {
    for (let e = 0, t = this.count; e < t; e++)
      (Te.fromBufferAttribute(this, e), Te.applyNormalMatrix(A), this.setXYZ(e, Te.x, Te.y, Te.z));
    return this;
  }
  transformDirection(A) {
    for (let e = 0, t = this.count; e < t; e++)
      (Te.fromBufferAttribute(this, e), Te.transformDirection(A), this.setXYZ(e, Te.x, Te.y, Te.z));
    return this;
  }
  getComponent(A, e) {
    let t = this.array[A * this.data.stride + this.offset + e];
    return (this.normalized && (t = Pt(t, this.array)), t);
  }
  setComponent(A, e, t) {
    return (
      this.normalized && (t = ee(t, this.array)),
      (this.data.array[A * this.data.stride + this.offset + e] = t),
      this
    );
  }
  setX(A, e) {
    return (
      this.normalized && (e = ee(e, this.array)),
      (this.data.array[A * this.data.stride + this.offset] = e),
      this
    );
  }
  setY(A, e) {
    return (
      this.normalized && (e = ee(e, this.array)),
      (this.data.array[A * this.data.stride + this.offset + 1] = e),
      this
    );
  }
  setZ(A, e) {
    return (
      this.normalized && (e = ee(e, this.array)),
      (this.data.array[A * this.data.stride + this.offset + 2] = e),
      this
    );
  }
  setW(A, e) {
    return (
      this.normalized && (e = ee(e, this.array)),
      (this.data.array[A * this.data.stride + this.offset + 3] = e),
      this
    );
  }
  getX(A) {
    let e = this.data.array[A * this.data.stride + this.offset];
    return (this.normalized && (e = Pt(e, this.array)), e);
  }
  getY(A) {
    let e = this.data.array[A * this.data.stride + this.offset + 1];
    return (this.normalized && (e = Pt(e, this.array)), e);
  }
  getZ(A) {
    let e = this.data.array[A * this.data.stride + this.offset + 2];
    return (this.normalized && (e = Pt(e, this.array)), e);
  }
  getW(A) {
    let e = this.data.array[A * this.data.stride + this.offset + 3];
    return (this.normalized && (e = Pt(e, this.array)), e);
  }
  setXY(A, e, t) {
    return (
      (A = A * this.data.stride + this.offset),
      this.normalized && ((e = ee(e, this.array)), (t = ee(t, this.array))),
      (this.data.array[A + 0] = e),
      (this.data.array[A + 1] = t),
      this
    );
  }
  setXYZ(A, e, t, n) {
    return (
      (A = A * this.data.stride + this.offset),
      this.normalized && ((e = ee(e, this.array)), (t = ee(t, this.array)), (n = ee(n, this.array))),
      (this.data.array[A + 0] = e),
      (this.data.array[A + 1] = t),
      (this.data.array[A + 2] = n),
      this
    );
  }
  setXYZW(A, e, t, n, a) {
    return (
      (A = A * this.data.stride + this.offset),
      this.normalized &&
        ((e = ee(e, this.array)), (t = ee(t, this.array)), (n = ee(n, this.array)), (a = ee(a, this.array))),
      (this.data.array[A + 0] = e),
      (this.data.array[A + 1] = t),
      (this.data.array[A + 2] = n),
      (this.data.array[A + 3] = a),
      this
    );
  }
  clone(A) {
    if (A === void 0) {
      console.log(
        "THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.",
      );
      const e = [];
      for (let t = 0; t < this.count; t++) {
        const n = t * this.data.stride + this.offset;
        for (let a = 0; a < this.itemSize; a++) e.push(this.data.array[n + a]);
      }
      return new Ee(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return (
        A.interleavedBuffers === void 0 && (A.interleavedBuffers = {}),
        A.interleavedBuffers[this.data.uuid] === void 0 &&
          (A.interleavedBuffers[this.data.uuid] = this.data.clone(A)),
        new ma(A.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized)
      );
  }
  toJSON(A) {
    if (A === void 0) {
      console.log(
        "THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.",
      );
      const e = [];
      for (let t = 0; t < this.count; t++) {
        const n = t * this.data.stride + this.offset;
        for (let a = 0; a < this.itemSize; a++) e.push(this.data.array[n + a]);
      }
      return { itemSize: this.itemSize, type: this.array.constructor.name, array: e, normalized: this.normalized };
    } else
      return (
        A.interleavedBuffers === void 0 && (A.interleavedBuffers = {}),
        A.interleavedBuffers[this.data.uuid] === void 0 &&
          (A.interleavedBuffers[this.data.uuid] = this.data.toJSON(A)),
        {
          isInterleavedBufferAttribute: !0,
          itemSize: this.itemSize,
          data: this.data.uuid,
          offset: this.offset,
          normalized: this.normalized,
        }
      );
  }
}
class _C extends vt {
  constructor(A) {
    (super(),
      (this.isSpriteMaterial = !0),
      (this.type = "SpriteMaterial"),
      (this.color = new hA(16777215)),
      (this.map = null),
      (this.alphaMap = null),
      (this.rotation = 0),
      (this.sizeAttenuation = !0),
      (this.transparent = !0),
      (this.fog = !0),
      this.setValues(A));
  }
  copy(A) {
    return (
      super.copy(A),
      this.color.copy(A.color),
      (this.map = A.map),
      (this.alphaMap = A.alphaMap),
      (this.rotation = A.rotation),
      (this.sizeAttenuation = A.sizeAttenuation),
      (this.fog = A.fog),
      this
    );
  }
}
let Bs;
const ea = new W(),
  ws = new W(),
  ls = new W(),
  ds = new GA(),
  ta = new GA(),
  $C = new OA(),
  ag = new W(),
  na = new W(),
  gg = new W(),
  vI = new GA(),
  yi = new GA(),
  DI = new GA();
class GB extends ne {
  constructor(A = new _C()) {
    if ((super(), (this.isSprite = !0), (this.type = "Sprite"), Bs === void 0)) {
      Bs = new ke();
      const e = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]),
        t = new KC(e, 5);
      (Bs.setIndex([0, 1, 2, 0, 2, 3]),
        Bs.setAttribute("position", new ma(t, 3, 0, !1)),
        Bs.setAttribute("uv", new ma(t, 2, 3, !1)));
    }
    ((this.geometry = Bs), (this.material = A), (this.center = new GA(0.5, 0.5)), (this.count = 1));
  }
  raycast(A, e) {
    (A.camera === null &&
      console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),
      ws.setFromMatrixScale(this.matrixWorld),
      $C.copy(A.camera.matrixWorld),
      this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse, this.matrixWorld),
      ls.setFromMatrixPosition(this.modelViewMatrix),
      A.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && ws.multiplyScalar(-ls.z));
    const t = this.material.rotation;
    let n, a;
    t !== 0 && ((a = Math.cos(t)), (n = Math.sin(t)));
    const g = this.center;
    (ig(ag.set(-0.5, -0.5, 0), ls, g, ws, n, a),
      ig(na.set(0.5, -0.5, 0), ls, g, ws, n, a),
      ig(gg.set(0.5, 0.5, 0), ls, g, ws, n, a),
      vI.set(0, 0),
      yi.set(1, 0),
      DI.set(1, 1));
    let i = A.ray.intersectTriangle(ag, na, gg, !1, ea);
    if (
      i === null &&
      (ig(na.set(-0.5, 0.5, 0), ls, g, ws, n, a),
      yi.set(0, 1),
      (i = A.ray.intersectTriangle(ag, gg, na, !1, ea)),
      i === null)
    )
      return;
    const r = A.ray.origin.distanceTo(ea);
    r < A.near ||
      r > A.far ||
      e.push({
        distance: r,
        point: ea.clone(),
        uv: Bt.getInterpolation(ea, ag, na, gg, vI, yi, DI, new GA()),
        face: null,
        object: this,
      });
  }
  copy(A, e) {
    return (
      super.copy(A, e),
      A.center !== void 0 && this.center.copy(A.center),
      (this.material = A.material),
      this
    );
  }
}
function ig(s, A, e, t, n, a) {
  (ds.subVectors(s, e).addScalar(0.5).multiply(t),
    n !== void 0 ? ((ta.x = a * ds.x - n * ds.y), (ta.y = n * ds.x + a * ds.y)) : ta.copy(ds),
    s.copy(A),
    (s.x += ta.x),
    (s.y += ta.y),
    s.applyMatrix4($C));
}
const pI = new W(),
  uI = new Ae(),
  zI = new Ae(),
  OB = new W(),
  EI = new OA(),
  rg = new W(),
  ki = new Nt(),
  MI = new OA(),
  Ni = new Kg();
class FB extends le {
  constructor(A, e) {
    (super(A, e),
      (this.isSkinnedMesh = !0),
      (this.type = "SkinnedMesh"),
      (this.bindMode = qf),
      (this.bindMatrix = new OA()),
      (this.bindMatrixInverse = new OA()),
      (this.boundingBox = null),
      (this.boundingSphere = null));
  }
  computeBoundingBox() {
    const A = this.geometry;
    (this.boundingBox === null && (this.boundingBox = new rn()), this.boundingBox.makeEmpty());
    const e = A.getAttribute("position");
    for (let t = 0; t < e.count; t++) (this.getVertexPosition(t, rg), this.boundingBox.expandByPoint(rg));
  }
  computeBoundingSphere() {
    const A = this.geometry;
    (this.boundingSphere === null && (this.boundingSphere = new Nt()), this.boundingSphere.makeEmpty());
    const e = A.getAttribute("position");
    for (let t = 0; t < e.count; t++) (this.getVertexPosition(t, rg), this.boundingSphere.expandByPoint(rg));
  }
  copy(A, e) {
    return (
      super.copy(A, e),
      (this.bindMode = A.bindMode),
      this.bindMatrix.copy(A.bindMatrix),
      this.bindMatrixInverse.copy(A.bindMatrixInverse),
      (this.skeleton = A.skeleton),
      A.boundingBox !== null && (this.boundingBox = A.boundingBox.clone()),
      A.boundingSphere !== null && (this.boundingSphere = A.boundingSphere.clone()),
      this
    );
  }
  raycast(A, e) {
    const t = this.material,
      n = this.matrixWorld;
    t !== void 0 &&
      (this.boundingSphere === null && this.computeBoundingSphere(),
      ki.copy(this.boundingSphere),
      ki.applyMatrix4(n),
      A.ray.intersectsSphere(ki) !== !1 &&
        (MI.copy(n).invert(),
        Ni.copy(A.ray).applyMatrix4(MI),
        !(this.boundingBox !== null && Ni.intersectsBox(this.boundingBox) === !1) &&
          this._computeIntersections(A, e, Ni)));
  }
  getVertexPosition(A, e) {
    return (super.getVertexPosition(A, e), this.applyBoneTransform(A, e), e);
  }
  bind(A, e) {
    ((this.skeleton = A),
      e === void 0 && (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), (e = this.matrixWorld)),
      this.bindMatrix.copy(e),
      this.bindMatrixInverse.copy(e).invert());
  }
  pose() {
    this.skeleton.pose();
  }
  normalizeSkinWeights() {
    const A = new Ae(),
      e = this.geometry.attributes.skinWeight;
    for (let t = 0, n = e.count; t < n; t++) {
      A.fromBufferAttribute(e, t);
      const a = 1 / A.manhattanLength();
      (a !== 1 / 0 ? A.multiplyScalar(a) : A.set(1, 0, 0, 0), e.setXYZW(t, A.x, A.y, A.z, A.w));
    }
  }
  updateMatrixWorld(A) {
    (super.updateMatrixWorld(A),
      this.bindMode === qf
        ? this.bindMatrixInverse.copy(this.matrixWorld).invert()
        : this.bindMode === Zc
          ? this.bindMatrixInverse.copy(this.bindMatrix).invert()
          : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode));
  }
  applyBoneTransform(A, e) {
    const t = this.skeleton,
      n = this.geometry;
    (uI.fromBufferAttribute(n.attributes.skinIndex, A),
      zI.fromBufferAttribute(n.attributes.skinWeight, A),
      pI.copy(e).applyMatrix4(this.bindMatrix),
      e.set(0, 0, 0));
    for (let a = 0; a < 4; a++) {
      const g = zI.getComponent(a);
      if (g !== 0) {
        const i = uI.getComponent(a);
        (EI.multiplyMatrices(t.bones[i].matrixWorld, t.boneInverses[i]),
          e.addScaledVector(OB.copy(pI).applyMatrix4(EI), g));
      }
    }
    return e.applyMatrix4(this.bindMatrixInverse);
  }
}
class Ao extends ne {
  constructor() {
    (super(), (this.isBone = !0), (this.type = "Bone"));
  }
}
class Zg extends pe {
  constructor(A = null, e = 1, t = 1, n, a, g, i, r, f = He, I = He, C, o) {
    (super(null, g, i, r, f, I, n, a, C, o),
      (this.isDataTexture = !0),
      (this.image = { data: A, width: e, height: t }),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
}
const PI = new OA(),
  YB = new OA();
class cf {
  constructor(A = [], e = []) {
    ((this.uuid = mt()),
      (this.bones = A.slice(0)),
      (this.boneInverses = e),
      (this.boneMatrices = null),
      (this.boneTexture = null),
      this.init());
  }
  init() {
    const A = this.bones,
      e = this.boneInverses;
    if (((this.boneMatrices = new Float32Array(A.length * 16)), e.length === 0)) this.calculateInverses();
    else if (A.length !== e.length) {
      (console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),
        (this.boneInverses = []));
      for (let t = 0, n = this.bones.length; t < n; t++) this.boneInverses.push(new OA());
    }
  }
  calculateInverses() {
    this.boneInverses.length = 0;
    for (let A = 0, e = this.bones.length; A < e; A++) {
      const t = new OA();
      (this.bones[A] && t.copy(this.bones[A].matrixWorld).invert(), this.boneInverses.push(t));
    }
  }
  pose() {
    for (let A = 0, e = this.bones.length; A < e; A++) {
      const t = this.bones[A];
      t && t.matrixWorld.copy(this.boneInverses[A]).invert();
    }
    for (let A = 0, e = this.bones.length; A < e; A++) {
      const t = this.bones[A];
      t &&
        (t.parent && t.parent.isBone
          ? (t.matrix.copy(t.parent.matrixWorld).invert(), t.matrix.multiply(t.matrixWorld))
          : t.matrix.copy(t.matrixWorld),
        t.matrix.decompose(t.position, t.quaternion, t.scale));
    }
  }
  update() {
    const A = this.bones,
      e = this.boneInverses,
      t = this.boneMatrices,
      n = this.boneTexture;
    for (let a = 0, g = A.length; a < g; a++) {
      const i = A[a] ? A[a].matrixWorld : YB;
      (PI.multiplyMatrices(i, e[a]), PI.toArray(t, a * 16));
    }
    n !== null && (n.needsUpdate = !0);
  }
  clone() {
    return new cf(this.bones, this.boneInverses);
  }
  computeBoneTexture() {
    let A = Math.sqrt(this.bones.length * 4);
    ((A = Math.ceil(A / 4) * 4), (A = Math.max(A, 4)));
    const e = new Float32Array(A * A * 4);
    e.set(this.boneMatrices);
    const t = new Zg(e, A, A, wt, Qt);
    return ((t.needsUpdate = !0), (this.boneMatrices = e), (this.boneTexture = t), this);
  }
  getBoneByName(A) {
    for (let e = 0, t = this.bones.length; e < t; e++) {
      const n = this.bones[e];
      if (n.name === A) return n;
    }
  }
  dispose() {
    this.boneTexture !== null && (this.boneTexture.dispose(), (this.boneTexture = null));
  }
  fromJSON(A, e) {
    this.uuid = A.uuid;
    for (let t = 0, n = A.bones.length; t < n; t++) {
      const a = A.bones[t];
      let g = e[a];
      (g === void 0 && (console.warn("THREE.Skeleton: No bone found with UUID:", a), (g = new Ao())),
        this.bones.push(g),
        this.boneInverses.push(new OA().fromArray(A.boneInverses[t])));
    }
    return (this.init(), this);
  }
  toJSON() {
    const A = {
      metadata: { version: 4.7, type: "Skeleton", generator: "Skeleton.toJSON" },
      bones: [],
      boneInverses: [],
    };
    A.uuid = this.uuid;
    const e = this.bones,
      t = this.boneInverses;
    for (let n = 0, a = e.length; n < a; n++) {
      const g = e[n];
      A.bones.push(g.uuid);
      const i = t[n];
      A.boneInverses.push(i.toArray());
    }
    return A;
  }
}
class Jr extends Ee {
  constructor(A, e, t, n = 1) {
    (super(A, e, t), (this.isInstancedBufferAttribute = !0), (this.meshPerAttribute = n));
  }
  copy(A) {
    return (super.copy(A), (this.meshPerAttribute = A.meshPerAttribute), this);
  }
  toJSON() {
    const A = super.toJSON();
    return ((A.meshPerAttribute = this.meshPerAttribute), (A.isInstancedBufferAttribute = !0), A);
  }
}
const vs = new OA(),
  bI = new OA(),
  fg = [],
  QI = new rn(),
  HB = new OA(),
  sa = new le(),
  aa = new Nt();
class Gs extends le {
  constructor(A, e, t) {
    (super(A, e),
      (this.isInstancedMesh = !0),
      (this.instanceMatrix = new Jr(new Float32Array(t * 16), 16)),
      (this.instanceColor = null),
      (this.morphTexture = null),
      (this.count = t),
      (this.boundingBox = null),
      (this.boundingSphere = null));
    for (let n = 0; n < t; n++) this.setMatrixAt(n, HB);
  }
  computeBoundingBox() {
    const A = this.geometry,
      e = this.count;
    (this.boundingBox === null && (this.boundingBox = new rn()),
      A.boundingBox === null && A.computeBoundingBox(),
      this.boundingBox.makeEmpty());
    for (let t = 0; t < e; t++)
      (this.getMatrixAt(t, vs), QI.copy(A.boundingBox).applyMatrix4(vs), this.boundingBox.union(QI));
  }
  computeBoundingSphere() {
    const A = this.geometry,
      e = this.count;
    (this.boundingSphere === null && (this.boundingSphere = new Nt()),
      A.boundingSphere === null && A.computeBoundingSphere(),
      this.boundingSphere.makeEmpty());
    for (let t = 0; t < e; t++)
      (this.getMatrixAt(t, vs), aa.copy(A.boundingSphere).applyMatrix4(vs), this.boundingSphere.union(aa));
  }
  copy(A, e) {
    return (
      super.copy(A, e),
      this.instanceMatrix.copy(A.instanceMatrix),
      A.morphTexture !== null && (this.morphTexture = A.morphTexture.clone()),
      A.instanceColor !== null && (this.instanceColor = A.instanceColor.clone()),
      (this.count = A.count),
      A.boundingBox !== null && (this.boundingBox = A.boundingBox.clone()),
      A.boundingSphere !== null && (this.boundingSphere = A.boundingSphere.clone()),
      this
    );
  }
  getColorAt(A, e) {
    e.fromArray(this.instanceColor.array, A * 3);
  }
  getMatrixAt(A, e) {
    e.fromArray(this.instanceMatrix.array, A * 16);
  }
  getMorphAt(A, e) {
    const t = e.morphTargetInfluences,
      n = this.morphTexture.source.data.data,
      a = t.length + 1,
      g = A * a + 1;
    for (let i = 0; i < t.length; i++) t[i] = n[g + i];
  }
  raycast(A, e) {
    const t = this.matrixWorld,
      n = this.count;
    if (
      ((sa.geometry = this.geometry),
      (sa.material = this.material),
      sa.material !== void 0 &&
        (this.boundingSphere === null && this.computeBoundingSphere(),
        aa.copy(this.boundingSphere),
        aa.applyMatrix4(t),
        A.ray.intersectsSphere(aa) !== !1))
    )
      for (let a = 0; a < n; a++) {
        (this.getMatrixAt(a, vs), bI.multiplyMatrices(t, vs), (sa.matrixWorld = bI), sa.raycast(A, fg));
        for (let g = 0, i = fg.length; g < i; g++) {
          const r = fg[g];
          ((r.instanceId = a), (r.object = this), e.push(r));
        }
        fg.length = 0;
      }
  }
  setColorAt(A, e) {
    (this.instanceColor === null &&
      (this.instanceColor = new Jr(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)),
      e.toArray(this.instanceColor.array, A * 3));
  }
  setMatrixAt(A, e) {
    e.toArray(this.instanceMatrix.array, A * 16);
  }
  setMorphAt(A, e) {
    const t = e.morphTargetInfluences,
      n = t.length + 1;
    this.morphTexture === null &&
      (this.morphTexture = new Zg(new Float32Array(n * this.count), n, this.count, Ug, Qt));
    const a = this.morphTexture.source.data.data;
    let g = 0;
    for (let f = 0; f < t.length; f++) g += t[f];
    const i = this.geometry.morphTargetsRelative ? 1 : 1 - g,
      r = n * A;
    ((a[r] = i), a.set(t, r + 1));
  }
  updateMorphTargets() {}
  dispose() {
    (this.dispatchEvent({ type: "dispose" }),
      this.morphTexture !== null && (this.morphTexture.dispose(), (this.morphTexture = null)));
  }
}
const Li = new W(),
  jB = new W(),
  qB = new FA();
class Vn {
  constructor(A = new W(1, 0, 0), e = 0) {
    ((this.isPlane = !0), (this.normal = A), (this.constant = e));
  }
  set(A, e) {
    return (this.normal.copy(A), (this.constant = e), this);
  }
  setComponents(A, e, t, n) {
    return (this.normal.set(A, e, t), (this.constant = n), this);
  }
  setFromNormalAndCoplanarPoint(A, e) {
    return (this.normal.copy(A), (this.constant = -e.dot(this.normal)), this);
  }
  setFromCoplanarPoints(A, e, t) {
    const n = Li.subVectors(t, e).cross(jB.subVectors(A, e)).normalize();
    return (this.setFromNormalAndCoplanarPoint(n, A), this);
  }
  copy(A) {
    return (this.normal.copy(A.normal), (this.constant = A.constant), this);
  }
  normalize() {
    const A = 1 / this.normal.length();
    return (this.normal.multiplyScalar(A), (this.constant *= A), this);
  }
  negate() {
    return ((this.constant *= -1), this.normal.negate(), this);
  }
  distanceToPoint(A) {
    return this.normal.dot(A) + this.constant;
  }
  distanceToSphere(A) {
    return this.distanceToPoint(A.center) - A.radius;
  }
  projectPoint(A, e) {
    return e.copy(A).addScaledVector(this.normal, -this.distanceToPoint(A));
  }
  intersectLine(A, e) {
    const t = A.delta(Li),
      n = this.normal.dot(t);
    if (n === 0) return this.distanceToPoint(A.start) === 0 ? e.copy(A.start) : null;
    const a = -(A.start.dot(this.normal) + this.constant) / n;
    return a < 0 || a > 1 ? null : e.copy(A.start).addScaledVector(t, a);
  }
  intersectsLine(A) {
    const e = this.distanceToPoint(A.start),
      t = this.distanceToPoint(A.end);
    return (e < 0 && t > 0) || (t < 0 && e > 0);
  }
  intersectsBox(A) {
    return A.intersectsPlane(this);
  }
  intersectsSphere(A) {
    return A.intersectsPlane(this);
  }
  coplanarPoint(A) {
    return A.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(A, e) {
    const t = e || qB.getNormalMatrix(A),
      n = this.coplanarPoint(Li).applyMatrix4(A),
      a = this.normal.applyMatrix3(t).normalize();
    return ((this.constant = -n.dot(a)), this);
  }
  translate(A) {
    return ((this.constant -= A.dot(this.normal)), this);
  }
  equals(A) {
    return A.normal.equals(this.normal) && A.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Sn = new Nt(),
  RB = new GA(0.5, 0.5),
  Ig = new W();
class ya {
  constructor(A = new Vn(), e = new Vn(), t = new Vn(), n = new Vn(), a = new Vn(), g = new Vn()) {
    this.planes = [A, e, t, n, a, g];
  }
  set(A, e, t, n, a, g) {
    const i = this.planes;
    return (i[0].copy(A), i[1].copy(e), i[2].copy(t), i[3].copy(n), i[4].copy(a), i[5].copy(g), this);
  }
  copy(A) {
    const e = this.planes;
    for (let t = 0; t < 6; t++) e[t].copy(A.planes[t]);
    return this;
  }
  setFromProjectionMatrix(A, e = Jt, t = !1) {
    const n = this.planes,
      a = A.elements,
      g = a[0],
      i = a[1],
      r = a[2],
      f = a[3],
      I = a[4],
      C = a[5],
      o = a[6],
      c = a[7],
      l = a[8],
      v = a[9],
      w = a[10],
      B = a[11],
      z = a[12],
      p = a[13],
      d = a[14],
      M = a[15];
    if (
      (n[0].setComponents(f - g, c - I, B - l, M - z).normalize(),
      n[1].setComponents(f + g, c + I, B + l, M + z).normalize(),
      n[2].setComponents(f + i, c + C, B + v, M + p).normalize(),
      n[3].setComponents(f - i, c - C, B - v, M - p).normalize(),
      t)
    )
      (n[4].setComponents(r, o, w, d).normalize(), n[5].setComponents(f - r, c - o, B - w, M - d).normalize());
    else if ((n[4].setComponents(f - r, c - o, B - w, M - d).normalize(), e === Jt))
      n[5].setComponents(f + r, c + o, B + w, M + d).normalize();
    else if (e === Vg) n[5].setComponents(r, o, w, d).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(A) {
    if (A.boundingSphere !== void 0)
      (A.boundingSphere === null && A.computeBoundingSphere(),
        Sn.copy(A.boundingSphere).applyMatrix4(A.matrixWorld));
    else {
      const e = A.geometry;
      (e.boundingSphere === null && e.computeBoundingSphere(),
        Sn.copy(e.boundingSphere).applyMatrix4(A.matrixWorld));
    }
    return this.intersectsSphere(Sn);
  }
  intersectsSprite(A) {
    Sn.center.set(0, 0, 0);
    const e = RB.distanceTo(A.center);
    return ((Sn.radius = 0.7071067811865476 + e), Sn.applyMatrix4(A.matrixWorld), this.intersectsSphere(Sn));
  }
  intersectsSphere(A) {
    const e = this.planes,
      t = A.center,
      n = -A.radius;
    for (let a = 0; a < 6; a++) if (e[a].distanceToPoint(t) < n) return !1;
    return !0;
  }
  intersectsBox(A) {
    const e = this.planes;
    for (let t = 0; t < 6; t++) {
      const n = e[t];
      if (
        ((Ig.x = n.normal.x > 0 ? A.max.x : A.min.x),
        (Ig.y = n.normal.y > 0 ? A.max.y : A.min.y),
        (Ig.z = n.normal.z > 0 ? A.max.z : A.min.z),
        n.distanceToPoint(Ig) < 0)
      )
        return !1;
    }
    return !0;
  }
  containsPoint(A) {
    const e = this.planes;
    for (let t = 0; t < 6; t++) if (e[t].distanceToPoint(A) < 0) return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class eo extends vt {
  constructor(A) {
    (super(),
      (this.isLineBasicMaterial = !0),
      (this.type = "LineBasicMaterial"),
      (this.color = new hA(16777215)),
      (this.map = null),
      (this.linewidth = 1),
      (this.linecap = "round"),
      (this.linejoin = "round"),
      (this.fog = !0),
      this.setValues(A));
  }
  copy(A) {
    return (
      super.copy(A),
      this.color.copy(A.color),
      (this.map = A.map),
      (this.linewidth = A.linewidth),
      (this.linecap = A.linecap),
      (this.linejoin = A.linejoin),
      (this.fog = A.fog),
      this
    );
  }
}
const Jg = new W(),
  Tg = new W(),
  hI = new OA(),
  ga = new Kg(),
  Cg = new Nt(),
  Si = new W(),
  mI = new W();
class Bf extends ne {
  constructor(A = new ke(), e = new eo()) {
    (super(),
      (this.isLine = !0),
      (this.type = "Line"),
      (this.geometry = A),
      (this.material = e),
      (this.morphTargetDictionary = void 0),
      (this.morphTargetInfluences = void 0),
      this.updateMorphTargets());
  }
  copy(A, e) {
    return (
      super.copy(A, e),
      (this.material = Array.isArray(A.material) ? A.material.slice() : A.material),
      (this.geometry = A.geometry),
      this
    );
  }
  computeLineDistances() {
    const A = this.geometry;
    if (A.index === null) {
      const e = A.attributes.position,
        t = [0];
      for (let n = 1, a = e.count; n < a; n++)
        (Jg.fromBufferAttribute(e, n - 1),
          Tg.fromBufferAttribute(e, n),
          (t[n] = t[n - 1]),
          (t[n] += Jg.distanceTo(Tg)));
      A.setAttribute("lineDistance", new ye(t, 1));
    } else
      console.warn(
        "THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.",
      );
    return this;
  }
  raycast(A, e) {
    const t = this.geometry,
      n = this.matrixWorld,
      a = A.params.Line.threshold,
      g = t.drawRange;
    if (
      (t.boundingSphere === null && t.computeBoundingSphere(),
      Cg.copy(t.boundingSphere),
      Cg.applyMatrix4(n),
      (Cg.radius += a),
      A.ray.intersectsSphere(Cg) === !1)
    )
      return;
    (hI.copy(n).invert(), ga.copy(A.ray).applyMatrix4(hI));
    const i = a / ((this.scale.x + this.scale.y + this.scale.z) / 3),
      r = i * i,
      f = this.isLineSegments ? 2 : 1,
      I = t.index,
      o = t.attributes.position;
    if (I !== null) {
      const c = Math.max(0, g.start),
        l = Math.min(I.count, g.start + g.count);
      for (let v = c, w = l - 1; v < w; v += f) {
        const B = I.getX(v),
          z = I.getX(v + 1),
          p = og(this, A, ga, r, B, z, v);
        p && e.push(p);
      }
      if (this.isLineLoop) {
        const v = I.getX(l - 1),
          w = I.getX(c),
          B = og(this, A, ga, r, v, w, l - 1);
        B && e.push(B);
      }
    } else {
      const c = Math.max(0, g.start),
        l = Math.min(o.count, g.start + g.count);
      for (let v = c, w = l - 1; v < w; v += f) {
        const B = og(this, A, ga, r, v, v + 1, v);
        B && e.push(B);
      }
      if (this.isLineLoop) {
        const v = og(this, A, ga, r, l - 1, c, l - 1);
        v && e.push(v);
      }
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes,
      t = Object.keys(e);
    if (t.length > 0) {
      const n = e[t[0]];
      if (n !== void 0) {
        ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
        for (let a = 0, g = n.length; a < g; a++) {
          const i = n[a].name || String(a);
          (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[i] = a));
        }
      }
    }
  }
}
function og(s, A, e, t, n, a, g) {
  const i = s.geometry.attributes.position;
  if ((Jg.fromBufferAttribute(i, n), Tg.fromBufferAttribute(i, a), e.distanceSqToSegment(Jg, Tg, Si, mI) > t))
    return;
  Si.applyMatrix4(s.matrixWorld);
  const f = A.ray.origin.distanceTo(Si);
  if (!(f < A.near || f > A.far))
    return {
      distance: f,
      point: mI.clone().applyMatrix4(s.matrixWorld),
      index: g,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: s,
    };
}
const yI = new W(),
  kI = new W();
class UB extends Bf {
  constructor(A, e) {
    (super(A, e), (this.isLineSegments = !0), (this.type = "LineSegments"));
  }
  computeLineDistances() {
    const A = this.geometry;
    if (A.index === null) {
      const e = A.attributes.position,
        t = [];
      for (let n = 0, a = e.count; n < a; n += 2)
        (yI.fromBufferAttribute(e, n),
          kI.fromBufferAttribute(e, n + 1),
          (t[n] = n === 0 ? 0 : t[n - 1]),
          (t[n + 1] = t[n] + yI.distanceTo(kI)));
      A.setAttribute("lineDistance", new ye(t, 1));
    } else
      console.warn(
        "THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.",
      );
    return this;
  }
}
class KB extends Bf {
  constructor(A, e) {
    (super(A, e), (this.isLineLoop = !0), (this.type = "LineLoop"));
  }
}
class to extends vt {
  constructor(A) {
    (super(),
      (this.isPointsMaterial = !0),
      (this.type = "PointsMaterial"),
      (this.color = new hA(16777215)),
      (this.map = null),
      (this.alphaMap = null),
      (this.size = 1),
      (this.sizeAttenuation = !0),
      (this.fog = !0),
      this.setValues(A));
  }
  copy(A) {
    return (
      super.copy(A),
      this.color.copy(A.color),
      (this.map = A.map),
      (this.alphaMap = A.alphaMap),
      (this.size = A.size),
      (this.sizeAttenuation = A.sizeAttenuation),
      (this.fog = A.fog),
      this
    );
  }
}
const NI = new OA(),
  Tr = new Kg(),
  cg = new Nt(),
  Bg = new W();
class no extends ne {
  constructor(A = new ke(), e = new to()) {
    (super(),
      (this.isPoints = !0),
      (this.type = "Points"),
      (this.geometry = A),
      (this.material = e),
      (this.morphTargetDictionary = void 0),
      (this.morphTargetInfluences = void 0),
      this.updateMorphTargets());
  }
  copy(A, e) {
    return (
      super.copy(A, e),
      (this.material = Array.isArray(A.material) ? A.material.slice() : A.material),
      (this.geometry = A.geometry),
      this
    );
  }
  raycast(A, e) {
    const t = this.geometry,
      n = this.matrixWorld,
      a = A.params.Points.threshold,
      g = t.drawRange;
    if (
      (t.boundingSphere === null && t.computeBoundingSphere(),
      cg.copy(t.boundingSphere),
      cg.applyMatrix4(n),
      (cg.radius += a),
      A.ray.intersectsSphere(cg) === !1)
    )
      return;
    (NI.copy(n).invert(), Tr.copy(A.ray).applyMatrix4(NI));
    const i = a / ((this.scale.x + this.scale.y + this.scale.z) / 3),
      r = i * i,
      f = t.index,
      C = t.attributes.position;
    if (f !== null) {
      const o = Math.max(0, g.start),
        c = Math.min(f.count, g.start + g.count);
      for (let l = o, v = c; l < v; l++) {
        const w = f.getX(l);
        (Bg.fromBufferAttribute(C, w), LI(Bg, w, r, n, A, e, this));
      }
    } else {
      const o = Math.max(0, g.start),
        c = Math.min(C.count, g.start + g.count);
      for (let l = o, v = c; l < v; l++) (Bg.fromBufferAttribute(C, l), LI(Bg, l, r, n, A, e, this));
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes,
      t = Object.keys(e);
    if (t.length > 0) {
      const n = e[t[0]];
      if (n !== void 0) {
        ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
        for (let a = 0, g = n.length; a < g; a++) {
          const i = n[a].name || String(a);
          (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[i] = a));
        }
      }
    }
  }
}
function LI(s, A, e, t, n, a, g) {
  const i = Tr.distanceSqToPoint(s);
  if (i < e) {
    const r = new W();
    (Tr.closestPointToPoint(s, r), r.applyMatrix4(t));
    const f = n.ray.origin.distanceTo(r);
    if (f < n.near || f > n.far) return;
    a.push({
      distance: f,
      distanceToRay: Math.sqrt(i),
      point: r,
      index: A,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: g,
    });
  }
}
class _B extends pe {
  constructor(A, e, t, n, a, g, i, r, f, I, C, o) {
    (super(null, g, i, r, f, I, n, a, C, o),
      (this.isCompressedTexture = !0),
      (this.image = { width: e, height: t }),
      (this.mipmaps = A),
      (this.flipY = !1),
      (this.generateMipmaps = !1));
  }
}
class La extends pe {
  constructor(A, e, t, n, a, g, i, r, f) {
    (super(A, e, t, n, a, g, i, r, f), (this.isCanvasTexture = !0), (this.needsUpdate = !0));
  }
}
class so extends pe {
  constructor(A, e, t = Rn, n, a, g, i = He, r = He, f, I = za, C = 1) {
    if (I !== za && I !== Ea)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    const o = { width: A, height: e, depth: C };
    (super(o, n, a, g, i, r, I, t, f),
      (this.isDepthTexture = !0),
      (this.flipY = !1),
      (this.generateMipmaps = !1),
      (this.compareFunction = null));
  }
  copy(A) {
    return (
      super.copy(A),
      (this.source = new Cf(Object.assign({}, A.image))),
      (this.compareFunction = A.compareFunction),
      this
    );
  }
  toJSON(A) {
    const e = super.toJSON(A);
    return (this.compareFunction !== null && (e.compareFunction = this.compareFunction), e);
  }
}
class ao extends pe {
  constructor(A = null) {
    (super(), (this.sourceTexture = A), (this.isExternalTexture = !0));
  }
  copy(A) {
    return (super.copy(A), (this.sourceTexture = A.sourceTexture), this);
  }
}
class wf extends ke {
  constructor(A = 1, e = 1, t = 1, n = 32, a = 1, g = !1, i = 0, r = Math.PI * 2) {
    (super(),
      (this.type = "CylinderGeometry"),
      (this.parameters = {
        radiusTop: A,
        radiusBottom: e,
        height: t,
        radialSegments: n,
        heightSegments: a,
        openEnded: g,
        thetaStart: i,
        thetaLength: r,
      }));
    const f = this;
    ((n = Math.floor(n)), (a = Math.floor(a)));
    const I = [],
      C = [],
      o = [],
      c = [];
    let l = 0;
    const v = [],
      w = t / 2;
    let B = 0;
    (z(),
      g === !1 && (A > 0 && p(!0), e > 0 && p(!1)),
      this.setIndex(I),
      this.setAttribute("position", new ye(C, 3)),
      this.setAttribute("normal", new ye(o, 3)),
      this.setAttribute("uv", new ye(c, 2)));
    function z() {
      const d = new W(),
        M = new W();
      let Q = 0;
      const m = (e - A) / t;
      for (let N = 0; N <= a; N++) {
        const P = [],
          E = N / a,
          h = E * (e - A) + A;
        for (let S = 0; S <= n; S++) {
          const X = S / n,
            J = X * r + i,
            y = Math.sin(J),
            V = Math.cos(J);
          ((M.x = h * y),
            (M.y = -E * t + w),
            (M.z = h * V),
            C.push(M.x, M.y, M.z),
            d.set(y, m, V).normalize(),
            o.push(d.x, d.y, d.z),
            c.push(X, 1 - E),
            P.push(l++));
        }
        v.push(P);
      }
      for (let N = 0; N < n; N++)
        for (let P = 0; P < a; P++) {
          const E = v[P][N],
            h = v[P + 1][N],
            S = v[P + 1][N + 1],
            X = v[P][N + 1];
          ((A > 0 || P !== 0) && (I.push(E, h, X), (Q += 3)),
            (e > 0 || P !== a - 1) && (I.push(h, S, X), (Q += 3)));
        }
      (f.addGroup(B, Q, 0), (B += Q));
    }
    function p(d) {
      const M = l,
        Q = new GA(),
        m = new W();
      let N = 0;
      const P = d === !0 ? A : e,
        E = d === !0 ? 1 : -1;
      for (let S = 1; S <= n; S++) (C.push(0, w * E, 0), o.push(0, E, 0), c.push(0.5, 0.5), l++);
      const h = l;
      for (let S = 0; S <= n; S++) {
        const J = (S / n) * r + i,
          y = Math.cos(J),
          V = Math.sin(J);
        ((m.x = P * V),
          (m.y = w * E),
          (m.z = P * y),
          C.push(m.x, m.y, m.z),
          o.push(0, E, 0),
          (Q.x = y * 0.5 + 0.5),
          (Q.y = V * 0.5 * E + 0.5),
          c.push(Q.x, Q.y),
          l++);
      }
      for (let S = 0; S < n; S++) {
        const X = M + S,
          J = h + S;
        (d === !0 ? I.push(J, J + 1, X) : I.push(J + 1, J, X), (N += 3));
      }
      (f.addGroup(B, N, d === !0 ? 1 : 2), (B += N));
    }
  }
  copy(A) {
    return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
  }
  static fromJSON(A) {
    return new wf(
      A.radiusTop,
      A.radiusBottom,
      A.height,
      A.radialSegments,
      A.heightSegments,
      A.openEnded,
      A.thetaStart,
      A.thetaLength,
    );
  }
}
class $B {
  constructor() {
    ((this.type = "Curve"),
      (this.arcLengthDivisions = 200),
      (this.needsUpdate = !1),
      (this.cacheArcLengths = null));
  }
  getPoint() {
    console.warn("THREE.Curve: .getPoint() not implemented.");
  }
  getPointAt(A, e) {
    const t = this.getUtoTmapping(A);
    return this.getPoint(t, e);
  }
  getPoints(A = 5) {
    const e = [];
    for (let t = 0; t <= A; t++) e.push(this.getPoint(t / A));
    return e;
  }
  getSpacedPoints(A = 5) {
    const e = [];
    for (let t = 0; t <= A; t++) e.push(this.getPointAt(t / A));
    return e;
  }
  getLength() {
    const A = this.getLengths();
    return A[A.length - 1];
  }
  getLengths(A = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === A + 1 && !this.needsUpdate)
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const e = [];
    let t,
      n = this.getPoint(0),
      a = 0;
    e.push(0);
    for (let g = 1; g <= A; g++) ((t = this.getPoint(g / A)), (a += t.distanceTo(n)), e.push(a), (n = t));
    return ((this.cacheArcLengths = e), e);
  }
  updateArcLengths() {
    ((this.needsUpdate = !0), this.getLengths());
  }
  getUtoTmapping(A, e = null) {
    const t = this.getLengths();
    let n = 0;
    const a = t.length;
    let g;
    e ? (g = e) : (g = A * t[a - 1]);
    let i = 0,
      r = a - 1,
      f;
    for (; i <= r;)
      if (((n = Math.floor(i + (r - i) / 2)), (f = t[n] - g), f < 0)) i = n + 1;
      else if (f > 0) r = n - 1;
      else {
        r = n;
        break;
      }
    if (((n = r), t[n] === g)) return n / (a - 1);
    const I = t[n],
      o = t[n + 1] - I,
      c = (g - I) / o;
    return (n + c) / (a - 1);
  }
  getTangent(A, e) {
    let n = A - 1e-4,
      a = A + 1e-4;
    (n < 0 && (n = 0), a > 1 && (a = 1));
    const g = this.getPoint(n),
      i = this.getPoint(a),
      r = e || (g.isVector2 ? new GA() : new W());
    return (r.copy(i).sub(g).normalize(), r);
  }
  getTangentAt(A, e) {
    const t = this.getUtoTmapping(A);
    return this.getTangent(t, e);
  }
  computeFrenetFrames(A, e = !1) {
    const t = new W(),
      n = [],
      a = [],
      g = [],
      i = new W(),
      r = new OA();
    for (let c = 0; c <= A; c++) {
      const l = c / A;
      n[c] = this.getTangentAt(l, new W());
    }
    ((a[0] = new W()), (g[0] = new W()));
    let f = Number.MAX_VALUE;
    const I = Math.abs(n[0].x),
      C = Math.abs(n[0].y),
      o = Math.abs(n[0].z);
    (I <= f && ((f = I), t.set(1, 0, 0)),
      C <= f && ((f = C), t.set(0, 1, 0)),
      o <= f && t.set(0, 0, 1),
      i.crossVectors(n[0], t).normalize(),
      a[0].crossVectors(n[0], i),
      g[0].crossVectors(n[0], a[0]));
    for (let c = 1; c <= A; c++) {
      if (
        ((a[c] = a[c - 1].clone()),
        (g[c] = g[c - 1].clone()),
        i.crossVectors(n[c - 1], n[c]),
        i.length() > Number.EPSILON)
      ) {
        i.normalize();
        const l = Math.acos(HA(n[c - 1].dot(n[c]), -1, 1));
        a[c].applyMatrix4(r.makeRotationAxis(i, l));
      }
      g[c].crossVectors(n[c], a[c]);
    }
    if (e === !0) {
      let c = Math.acos(HA(a[0].dot(a[A]), -1, 1));
      ((c /= A), n[0].dot(i.crossVectors(a[0], a[A])) > 0 && (c = -c));
      for (let l = 1; l <= A; l++)
        (a[l].applyMatrix4(r.makeRotationAxis(n[l], c * l)), g[l].crossVectors(n[l], a[l]));
    }
    return { tangents: n, normals: a, binormals: g };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    return ((this.arcLengthDivisions = A.arcLengthDivisions), this);
  }
  toJSON() {
    const A = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
    return ((A.arcLengthDivisions = this.arcLengthDivisions), (A.type = this.type), A);
  }
  fromJSON(A) {
    return ((this.arcLengthDivisions = A.arcLengthDivisions), this);
  }
}
function lf() {
  let s = 0,
    A = 0,
    e = 0,
    t = 0;
  function n(a, g, i, r) {
    ((s = a), (A = i), (e = -3 * a + 3 * g - 2 * i - r), (t = 2 * a - 2 * g + i + r));
  }
  return {
    initCatmullRom: function (a, g, i, r, f) {
      n(g, i, f * (i - a), f * (r - g));
    },
    initNonuniformCatmullRom: function (a, g, i, r, f, I, C) {
      let o = (g - a) / f - (i - a) / (f + I) + (i - g) / I,
        c = (i - g) / I - (r - g) / (I + C) + (r - i) / C;
      ((o *= I), (c *= I), n(g, i, o, c));
    },
    calc: function (a) {
      const g = a * a,
        i = g * a;
      return s + A * a + e * g + t * i;
    },
  };
}
const wg = new W(),
  xi = new lf(),
  Xi = new lf(),
  Wi = new lf();
class Aw extends $B {
  constructor(A = [], e = !1, t = "centripetal", n = 0.5) {
    (super(),
      (this.isCatmullRomCurve3 = !0),
      (this.type = "CatmullRomCurve3"),
      (this.points = A),
      (this.closed = e),
      (this.curveType = t),
      (this.tension = n));
  }
  getPoint(A, e = new W()) {
    const t = e,
      n = this.points,
      a = n.length,
      g = (a - (this.closed ? 0 : 1)) * A;
    let i = Math.floor(g),
      r = g - i;
    this.closed
      ? (i += i > 0 ? 0 : (Math.floor(Math.abs(i) / a) + 1) * a)
      : r === 0 && i === a - 1 && ((i = a - 2), (r = 1));
    let f, I;
    this.closed || i > 0 ? (f = n[(i - 1) % a]) : (wg.subVectors(n[0], n[1]).add(n[0]), (f = wg));
    const C = n[i % a],
      o = n[(i + 1) % a];
    if (
      (this.closed || i + 2 < a
        ? (I = n[(i + 2) % a])
        : (wg.subVectors(n[a - 1], n[a - 2]).add(n[a - 1]), (I = wg)),
      this.curveType === "centripetal" || this.curveType === "chordal")
    ) {
      const c = this.curveType === "chordal" ? 0.5 : 0.25;
      let l = Math.pow(f.distanceToSquared(C), c),
        v = Math.pow(C.distanceToSquared(o), c),
        w = Math.pow(o.distanceToSquared(I), c);
      (v < 1e-4 && (v = 1),
        l < 1e-4 && (l = v),
        w < 1e-4 && (w = v),
        xi.initNonuniformCatmullRom(f.x, C.x, o.x, I.x, l, v, w),
        Xi.initNonuniformCatmullRom(f.y, C.y, o.y, I.y, l, v, w),
        Wi.initNonuniformCatmullRom(f.z, C.z, o.z, I.z, l, v, w));
    } else
      this.curveType === "catmullrom" &&
        (xi.initCatmullRom(f.x, C.x, o.x, I.x, this.tension),
        Xi.initCatmullRom(f.y, C.y, o.y, I.y, this.tension),
        Wi.initCatmullRom(f.z, C.z, o.z, I.z, this.tension));
    return (t.set(xi.calc(r), Xi.calc(r), Wi.calc(r)), t);
  }
  copy(A) {
    (super.copy(A), (this.points = []));
    for (let e = 0, t = A.points.length; e < t; e++) {
      const n = A.points[e];
      this.points.push(n.clone());
    }
    return ((this.closed = A.closed), (this.curveType = A.curveType), (this.tension = A.tension), this);
  }
  toJSON() {
    const A = super.toJSON();
    A.points = [];
    for (let e = 0, t = this.points.length; e < t; e++) {
      const n = this.points[e];
      A.points.push(n.toArray());
    }
    return ((A.closed = this.closed), (A.curveType = this.curveType), (A.tension = this.tension), A);
  }
  fromJSON(A) {
    (super.fromJSON(A), (this.points = []));
    for (let e = 0, t = A.points.length; e < t; e++) {
      const n = A.points[e];
      this.points.push(new W().fromArray(n));
    }
    return ((this.closed = A.closed), (this.curveType = A.curveType), (this.tension = A.tension), this);
  }
}
class it extends ke {
  constructor(A = 1, e = 1, t = 1, n = 1) {
    (super(),
      (this.type = "PlaneGeometry"),
      (this.parameters = { width: A, height: e, widthSegments: t, heightSegments: n }));
    const a = A / 2,
      g = e / 2,
      i = Math.floor(t),
      r = Math.floor(n),
      f = i + 1,
      I = r + 1,
      C = A / i,
      o = e / r,
      c = [],
      l = [],
      v = [],
      w = [];
    for (let B = 0; B < I; B++) {
      const z = B * o - g;
      for (let p = 0; p < f; p++) {
        const d = p * C - a;
        (l.push(d, -z, 0), v.push(0, 0, 1), w.push(p / i), w.push(1 - B / r));
      }
    }
    for (let B = 0; B < r; B++)
      for (let z = 0; z < i; z++) {
        const p = z + f * B,
          d = z + f * (B + 1),
          M = z + 1 + f * (B + 1),
          Q = z + 1 + f * B;
        (c.push(p, d, Q), c.push(d, M, Q));
      }
    (this.setIndex(c),
      this.setAttribute("position", new ye(l, 3)),
      this.setAttribute("normal", new ye(v, 3)),
      this.setAttribute("uv", new ye(w, 2)));
  }
  copy(A) {
    return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
  }
  static fromJSON(A) {
    return new it(A.width, A.height, A.widthSegments, A.heightSegments);
  }
}
class df extends ke {
  constructor(A = 1, e = 32, t = 16, n = 0, a = Math.PI * 2, g = 0, i = Math.PI) {
    (super(),
      (this.type = "SphereGeometry"),
      (this.parameters = {
        radius: A,
        widthSegments: e,
        heightSegments: t,
        phiStart: n,
        phiLength: a,
        thetaStart: g,
        thetaLength: i,
      }),
      (e = Math.max(3, Math.floor(e))),
      (t = Math.max(2, Math.floor(t))));
    const r = Math.min(g + i, Math.PI);
    let f = 0;
    const I = [],
      C = new W(),
      o = new W(),
      c = [],
      l = [],
      v = [],
      w = [];
    for (let B = 0; B <= t; B++) {
      const z = [],
        p = B / t;
      let d = 0;
      B === 0 && g === 0 ? (d = 0.5 / e) : B === t && r === Math.PI && (d = -0.5 / e);
      for (let M = 0; M <= e; M++) {
        const Q = M / e;
        ((C.x = -A * Math.cos(n + Q * a) * Math.sin(g + p * i)),
          (C.y = A * Math.cos(g + p * i)),
          (C.z = A * Math.sin(n + Q * a) * Math.sin(g + p * i)),
          l.push(C.x, C.y, C.z),
          o.copy(C).normalize(),
          v.push(o.x, o.y, o.z),
          w.push(Q + d, 1 - p),
          z.push(f++));
      }
      I.push(z);
    }
    for (let B = 0; B < t; B++)
      for (let z = 0; z < e; z++) {
        const p = I[B][z + 1],
          d = I[B][z],
          M = I[B + 1][z],
          Q = I[B + 1][z + 1];
        ((B !== 0 || g > 0) && c.push(p, d, Q), (B !== t - 1 || r < Math.PI) && c.push(d, M, Q));
      }
    (this.setIndex(c),
      this.setAttribute("position", new ye(l, 3)),
      this.setAttribute("normal", new ye(v, 3)),
      this.setAttribute("uv", new ye(w, 2)));
  }
  copy(A) {
    return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
  }
  static fromJSON(A) {
    return new df(
      A.radius,
      A.widthSegments,
      A.heightSegments,
      A.phiStart,
      A.phiLength,
      A.thetaStart,
      A.thetaLength,
    );
  }
}
class hs extends ke {
  constructor(A = 1, e = 0.4, t = 12, n = 48, a = Math.PI * 2) {
    (super(),
      (this.type = "TorusGeometry"),
      (this.parameters = { radius: A, tube: e, radialSegments: t, tubularSegments: n, arc: a }),
      (t = Math.floor(t)),
      (n = Math.floor(n)));
    const g = [],
      i = [],
      r = [],
      f = [],
      I = new W(),
      C = new W(),
      o = new W();
    for (let c = 0; c <= t; c++)
      for (let l = 0; l <= n; l++) {
        const v = (l / n) * a,
          w = (c / t) * Math.PI * 2;
        ((C.x = (A + e * Math.cos(w)) * Math.cos(v)),
          (C.y = (A + e * Math.cos(w)) * Math.sin(v)),
          (C.z = e * Math.sin(w)),
          i.push(C.x, C.y, C.z),
          (I.x = A * Math.cos(v)),
          (I.y = A * Math.sin(v)),
          o.subVectors(C, I).normalize(),
          r.push(o.x, o.y, o.z),
          f.push(l / n),
          f.push(c / t));
      }
    for (let c = 1; c <= t; c++)
      for (let l = 1; l <= n; l++) {
        const v = (n + 1) * c + l - 1,
          w = (n + 1) * (c - 1) + l - 1,
          B = (n + 1) * (c - 1) + l,
          z = (n + 1) * c + l;
        (g.push(v, w, z), g.push(w, B, z));
      }
    (this.setIndex(g),
      this.setAttribute("position", new ye(i, 3)),
      this.setAttribute("normal", new ye(r, 3)),
      this.setAttribute("uv", new ye(f, 2)));
  }
  copy(A) {
    return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
  }
  static fromJSON(A) {
    return new hs(A.radius, A.tube, A.radialSegments, A.tubularSegments, A.arc);
  }
}
class _g extends vt {
  constructor(A) {
    (super(),
      (this.isMeshStandardMaterial = !0),
      (this.type = "MeshStandardMaterial"),
      (this.defines = { STANDARD: "" }),
      (this.color = new hA(16777215)),
      (this.roughness = 1),
      (this.metalness = 0),
      (this.map = null),
      (this.lightMap = null),
      (this.lightMapIntensity = 1),
      (this.aoMap = null),
      (this.aoMapIntensity = 1),
      (this.emissive = new hA(0)),
      (this.emissiveIntensity = 1),
      (this.emissiveMap = null),
      (this.bumpMap = null),
      (this.bumpScale = 1),
      (this.normalMap = null),
      (this.normalMapType = ff),
      (this.normalScale = new GA(1, 1)),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      (this.roughnessMap = null),
      (this.metalnessMap = null),
      (this.alphaMap = null),
      (this.envMap = null),
      (this.envMapRotation = new kt()),
      (this.envMapIntensity = 1),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.wireframeLinecap = "round"),
      (this.wireframeLinejoin = "round"),
      (this.flatShading = !1),
      (this.fog = !0),
      this.setValues(A));
  }
  copy(A) {
    return (
      super.copy(A),
      (this.defines = { STANDARD: "" }),
      this.color.copy(A.color),
      (this.roughness = A.roughness),
      (this.metalness = A.metalness),
      (this.map = A.map),
      (this.lightMap = A.lightMap),
      (this.lightMapIntensity = A.lightMapIntensity),
      (this.aoMap = A.aoMap),
      (this.aoMapIntensity = A.aoMapIntensity),
      this.emissive.copy(A.emissive),
      (this.emissiveMap = A.emissiveMap),
      (this.emissiveIntensity = A.emissiveIntensity),
      (this.bumpMap = A.bumpMap),
      (this.bumpScale = A.bumpScale),
      (this.normalMap = A.normalMap),
      (this.normalMapType = A.normalMapType),
      this.normalScale.copy(A.normalScale),
      (this.displacementMap = A.displacementMap),
      (this.displacementScale = A.displacementScale),
      (this.displacementBias = A.displacementBias),
      (this.roughnessMap = A.roughnessMap),
      (this.metalnessMap = A.metalnessMap),
      (this.alphaMap = A.alphaMap),
      (this.envMap = A.envMap),
      this.envMapRotation.copy(A.envMapRotation),
      (this.envMapIntensity = A.envMapIntensity),
      (this.wireframe = A.wireframe),
      (this.wireframeLinewidth = A.wireframeLinewidth),
      (this.wireframeLinecap = A.wireframeLinecap),
      (this.wireframeLinejoin = A.wireframeLinejoin),
      (this.flatShading = A.flatShading),
      (this.fog = A.fog),
      this
    );
  }
}
class Ot extends _g {
  constructor(A) {
    (super(),
      (this.isMeshPhysicalMaterial = !0),
      (this.defines = { STANDARD: "", PHYSICAL: "" }),
      (this.type = "MeshPhysicalMaterial"),
      (this.anisotropyRotation = 0),
      (this.anisotropyMap = null),
      (this.clearcoatMap = null),
      (this.clearcoatRoughness = 0),
      (this.clearcoatRoughnessMap = null),
      (this.clearcoatNormalScale = new GA(1, 1)),
      (this.clearcoatNormalMap = null),
      (this.ior = 1.5),
      Object.defineProperty(this, "reflectivity", {
        get: function () {
          return HA((2.5 * (this.ior - 1)) / (this.ior + 1), 0, 1);
        },
        set: function (e) {
          this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
        },
      }),
      (this.iridescenceMap = null),
      (this.iridescenceIOR = 1.3),
      (this.iridescenceThicknessRange = [100, 400]),
      (this.iridescenceThicknessMap = null),
      (this.sheenColor = new hA(0)),
      (this.sheenColorMap = null),
      (this.sheenRoughness = 1),
      (this.sheenRoughnessMap = null),
      (this.transmissionMap = null),
      (this.thickness = 0),
      (this.thicknessMap = null),
      (this.attenuationDistance = 1 / 0),
      (this.attenuationColor = new hA(1, 1, 1)),
      (this.specularIntensity = 1),
      (this.specularIntensityMap = null),
      (this.specularColor = new hA(1, 1, 1)),
      (this.specularColorMap = null),
      (this._anisotropy = 0),
      (this._clearcoat = 0),
      (this._dispersion = 0),
      (this._iridescence = 0),
      (this._sheen = 0),
      (this._transmission = 0),
      this.setValues(A));
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(A) {
    (this._anisotropy > 0 != A > 0 && this.version++, (this._anisotropy = A));
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(A) {
    (this._clearcoat > 0 != A > 0 && this.version++, (this._clearcoat = A));
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(A) {
    (this._iridescence > 0 != A > 0 && this.version++, (this._iridescence = A));
  }
  get dispersion() {
    return this._dispersion;
  }
  set dispersion(A) {
    (this._dispersion > 0 != A > 0 && this.version++, (this._dispersion = A));
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(A) {
    (this._sheen > 0 != A > 0 && this.version++, (this._sheen = A));
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(A) {
    (this._transmission > 0 != A > 0 && this.version++, (this._transmission = A));
  }
  copy(A) {
    return (
      super.copy(A),
      (this.defines = { STANDARD: "", PHYSICAL: "" }),
      (this.anisotropy = A.anisotropy),
      (this.anisotropyRotation = A.anisotropyRotation),
      (this.anisotropyMap = A.anisotropyMap),
      (this.clearcoat = A.clearcoat),
      (this.clearcoatMap = A.clearcoatMap),
      (this.clearcoatRoughness = A.clearcoatRoughness),
      (this.clearcoatRoughnessMap = A.clearcoatRoughnessMap),
      (this.clearcoatNormalMap = A.clearcoatNormalMap),
      this.clearcoatNormalScale.copy(A.clearcoatNormalScale),
      (this.dispersion = A.dispersion),
      (this.ior = A.ior),
      (this.iridescence = A.iridescence),
      (this.iridescenceMap = A.iridescenceMap),
      (this.iridescenceIOR = A.iridescenceIOR),
      (this.iridescenceThicknessRange = [...A.iridescenceThicknessRange]),
      (this.iridescenceThicknessMap = A.iridescenceThicknessMap),
      (this.sheen = A.sheen),
      this.sheenColor.copy(A.sheenColor),
      (this.sheenColorMap = A.sheenColorMap),
      (this.sheenRoughness = A.sheenRoughness),
      (this.sheenRoughnessMap = A.sheenRoughnessMap),
      (this.transmission = A.transmission),
      (this.transmissionMap = A.transmissionMap),
      (this.thickness = A.thickness),
      (this.thicknessMap = A.thicknessMap),
      (this.attenuationDistance = A.attenuationDistance),
      this.attenuationColor.copy(A.attenuationColor),
      (this.specularIntensity = A.specularIntensity),
      (this.specularIntensityMap = A.specularIntensityMap),
      this.specularColor.copy(A.specularColor),
      (this.specularColorMap = A.specularColorMap),
      this
    );
  }
}
class go extends vt {
  constructor(A) {
    (super(),
      (this.isMeshPhongMaterial = !0),
      (this.type = "MeshPhongMaterial"),
      (this.color = new hA(16777215)),
      (this.specular = new hA(1118481)),
      (this.shininess = 30),
      (this.map = null),
      (this.lightMap = null),
      (this.lightMapIntensity = 1),
      (this.aoMap = null),
      (this.aoMapIntensity = 1),
      (this.emissive = new hA(0)),
      (this.emissiveIntensity = 1),
      (this.emissiveMap = null),
      (this.bumpMap = null),
      (this.bumpScale = 1),
      (this.normalMap = null),
      (this.normalMapType = ff),
      (this.normalScale = new GA(1, 1)),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      (this.specularMap = null),
      (this.alphaMap = null),
      (this.envMap = null),
      (this.envMapRotation = new kt()),
      (this.combine = ef),
      (this.reflectivity = 1),
      (this.refractionRatio = 0.98),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.wireframeLinecap = "round"),
      (this.wireframeLinejoin = "round"),
      (this.flatShading = !1),
      (this.fog = !0),
      this.setValues(A));
  }
  copy(A) {
    return (
      super.copy(A),
      this.color.copy(A.color),
      this.specular.copy(A.specular),
      (this.shininess = A.shininess),
      (this.map = A.map),
      (this.lightMap = A.lightMap),
      (this.lightMapIntensity = A.lightMapIntensity),
      (this.aoMap = A.aoMap),
      (this.aoMapIntensity = A.aoMapIntensity),
      this.emissive.copy(A.emissive),
      (this.emissiveMap = A.emissiveMap),
      (this.emissiveIntensity = A.emissiveIntensity),
      (this.bumpMap = A.bumpMap),
      (this.bumpScale = A.bumpScale),
      (this.normalMap = A.normalMap),
      (this.normalMapType = A.normalMapType),
      this.normalScale.copy(A.normalScale),
      (this.displacementMap = A.displacementMap),
      (this.displacementScale = A.displacementScale),
      (this.displacementBias = A.displacementBias),
      (this.specularMap = A.specularMap),
      (this.alphaMap = A.alphaMap),
      (this.envMap = A.envMap),
      this.envMapRotation.copy(A.envMapRotation),
      (this.combine = A.combine),
      (this.reflectivity = A.reflectivity),
      (this.refractionRatio = A.refractionRatio),
      (this.wireframe = A.wireframe),
      (this.wireframeLinewidth = A.wireframeLinewidth),
      (this.wireframeLinecap = A.wireframeLinecap),
      (this.wireframeLinejoin = A.wireframeLinejoin),
      (this.flatShading = A.flatShading),
      (this.fog = A.fog),
      this
    );
  }
}
class ew extends vt {
  constructor(A) {
    (super(),
      (this.isMeshDepthMaterial = !0),
      (this.type = "MeshDepthMaterial"),
      (this.depthPacking = Gc),
      (this.map = null),
      (this.alphaMap = null),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      this.setValues(A));
  }
  copy(A) {
    return (
      super.copy(A),
      (this.depthPacking = A.depthPacking),
      (this.map = A.map),
      (this.alphaMap = A.alphaMap),
      (this.displacementMap = A.displacementMap),
      (this.displacementScale = A.displacementScale),
      (this.displacementBias = A.displacementBias),
      (this.wireframe = A.wireframe),
      (this.wireframeLinewidth = A.wireframeLinewidth),
      this
    );
  }
}
class tw extends vt {
  constructor(A) {
    (super(),
      (this.isMeshDistanceMaterial = !0),
      (this.type = "MeshDistanceMaterial"),
      (this.map = null),
      (this.alphaMap = null),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      this.setValues(A));
  }
  copy(A) {
    return (
      super.copy(A),
      (this.map = A.map),
      (this.alphaMap = A.alphaMap),
      (this.displacementMap = A.displacementMap),
      (this.displacementScale = A.displacementScale),
      (this.displacementBias = A.displacementBias),
      this
    );
  }
}
function lg(s, A) {
  return !s || s.constructor === A
    ? s
    : typeof A.BYTES_PER_ELEMENT == "number"
      ? new A(s)
      : Array.prototype.slice.call(s);
}
function nw(s) {
  return ArrayBuffer.isView(s) && !(s instanceof DataView);
}
function sw(s) {
  function A(n, a) {
    return s[n] - s[a];
  }
  const e = s.length,
    t = new Array(e);
  for (let n = 0; n !== e; ++n) t[n] = n;
  return (t.sort(A), t);
}
function SI(s, A, e) {
  const t = s.length,
    n = new s.constructor(t);
  for (let a = 0, g = 0; g !== t; ++a) {
    const i = e[a] * A;
    for (let r = 0; r !== A; ++r) n[g++] = s[i + r];
  }
  return n;
}
function io(s, A, e, t) {
  let n = 1,
    a = s[0];
  for (; a !== void 0 && a[t] === void 0;) a = s[n++];
  if (a === void 0) return;
  let g = a[t];
  if (g !== void 0)
    if (Array.isArray(g))
      do ((g = a[t]), g !== void 0 && (A.push(a.time), e.push(...g)), (a = s[n++]));
      while (a !== void 0);
    else if (g.toArray !== void 0)
      do ((g = a[t]), g !== void 0 && (A.push(a.time), g.toArray(e, e.length)), (a = s[n++]));
      while (a !== void 0);
    else
      do ((g = a[t]), g !== void 0 && (A.push(a.time), e.push(g)), (a = s[n++]));
      while (a !== void 0);
}
class Sa {
  constructor(A, e, t, n) {
    ((this.parameterPositions = A),
      (this._cachedIndex = 0),
      (this.resultBuffer = n !== void 0 ? n : new e.constructor(t)),
      (this.sampleValues = e),
      (this.valueSize = t),
      (this.settings = null),
      (this.DefaultSettings_ = {}));
  }
  evaluate(A) {
    const e = this.parameterPositions;
    let t = this._cachedIndex,
      n = e[t],
      a = e[t - 1];
    t: {
      A: {
        let g;
        e: {
          n: if (!(A < n)) {
            for (let i = t + 2; ;) {
              if (n === void 0) {
                if (A < a) break n;
                return ((t = e.length), (this._cachedIndex = t), this.copySampleValue_(t - 1));
              }
              if (t === i) break;
              if (((a = n), (n = e[++t]), A < n)) break A;
            }
            g = e.length;
            break e;
          }
          if (!(A >= a)) {
            const i = e[1];
            A < i && ((t = 2), (a = i));
            for (let r = t - 2; ;) {
              if (a === void 0) return ((this._cachedIndex = 0), this.copySampleValue_(0));
              if (t === r) break;
              if (((n = a), (a = e[--t - 1]), A >= a)) break A;
            }
            ((g = t), (t = 0));
            break e;
          }
          break t;
        }
        for (; t < g;) {
          const i = (t + g) >>> 1;
          A < e[i] ? (g = i) : (t = i + 1);
        }
        if (((n = e[t]), (a = e[t - 1]), a === void 0)) return ((this._cachedIndex = 0), this.copySampleValue_(0));
        if (n === void 0) return ((t = e.length), (this._cachedIndex = t), this.copySampleValue_(t - 1));
      }
      ((this._cachedIndex = t), this.intervalChanged_(t, a, n));
    }
    return this.interpolate_(t, a, A, n);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(A) {
    const e = this.resultBuffer,
      t = this.sampleValues,
      n = this.valueSize,
      a = A * n;
    for (let g = 0; g !== n; ++g) e[g] = t[a + g];
    return e;
  }
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {}
}
class aw extends Sa {
  constructor(A, e, t, n) {
    (super(A, e, t, n),
      (this._weightPrev = -0),
      (this._offsetPrev = -0),
      (this._weightNext = -0),
      (this._offsetNext = -0),
      (this.DefaultSettings_ = { endingStart: Rf, endingEnd: Rf }));
  }
  intervalChanged_(A, e, t) {
    const n = this.parameterPositions;
    let a = A - 2,
      g = A + 1,
      i = n[a],
      r = n[g];
    if (i === void 0)
      switch (this.getSettings_().endingStart) {
        case Uf:
          ((a = A), (i = 2 * e - t));
          break;
        case Kf:
          ((a = n.length - 2), (i = e + n[a] - n[a + 1]));
          break;
        default:
          ((a = A), (i = t));
      }
    if (r === void 0)
      switch (this.getSettings_().endingEnd) {
        case Uf:
          ((g = A), (r = 2 * t - e));
          break;
        case Kf:
          ((g = 1), (r = t + n[1] - n[0]));
          break;
        default:
          ((g = A - 1), (r = e));
      }
    const f = (t - e) * 0.5,
      I = this.valueSize;
    ((this._weightPrev = f / (e - i)),
      (this._weightNext = f / (r - t)),
      (this._offsetPrev = a * I),
      (this._offsetNext = g * I));
  }
  interpolate_(A, e, t, n) {
    const a = this.resultBuffer,
      g = this.sampleValues,
      i = this.valueSize,
      r = A * i,
      f = r - i,
      I = this._offsetPrev,
      C = this._offsetNext,
      o = this._weightPrev,
      c = this._weightNext,
      l = (t - e) / (n - e),
      v = l * l,
      w = v * l,
      B = -o * w + 2 * o * v - o * l,
      z = (1 + o) * w + (-1.5 - 2 * o) * v + (-0.5 + o) * l + 1,
      p = (-1 - c) * w + (1.5 + c) * v + 0.5 * l,
      d = c * w - c * v;
    for (let M = 0; M !== i; ++M) a[M] = B * g[I + M] + z * g[f + M] + p * g[r + M] + d * g[C + M];
    return a;
  }
}
class gw extends Sa {
  constructor(A, e, t, n) {
    super(A, e, t, n);
  }
  interpolate_(A, e, t, n) {
    const a = this.resultBuffer,
      g = this.sampleValues,
      i = this.valueSize,
      r = A * i,
      f = r - i,
      I = (t - e) / (n - e),
      C = 1 - I;
    for (let o = 0; o !== i; ++o) a[o] = g[f + o] * C + g[r + o] * I;
    return a;
  }
}
class iw extends Sa {
  constructor(A, e, t, n) {
    super(A, e, t, n);
  }
  interpolate_(A) {
    return this.copySampleValue_(A - 1);
  }
}
class Lt {
  constructor(A, e, t, n) {
    if (A === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + A);
    ((this.name = A),
      (this.times = lg(e, this.TimeBufferType)),
      (this.values = lg(t, this.ValueBufferType)),
      this.setInterpolation(n || this.DefaultInterpolation));
  }
  static toJSON(A) {
    const e = A.constructor;
    let t;
    if (e.toJSON !== this.toJSON) t = e.toJSON(A);
    else {
      t = { name: A.name, times: lg(A.times, Array), values: lg(A.values, Array) };
      const n = A.getInterpolation();
      n !== A.DefaultInterpolation && (t.interpolation = n);
    }
    return ((t.type = A.ValueTypeName), t);
  }
  InterpolantFactoryMethodDiscrete(A) {
    return new iw(this.times, this.values, this.getValueSize(), A);
  }
  InterpolantFactoryMethodLinear(A) {
    return new gw(this.times, this.values, this.getValueSize(), A);
  }
  InterpolantFactoryMethodSmooth(A) {
    return new aw(this.times, this.values, this.getValueSize(), A);
  }
  setInterpolation(A) {
    let e;
    switch (A) {
      case Ma:
        e = this.InterpolantFactoryMethodDiscrete;
        break;
      case Pa:
        e = this.InterpolantFactoryMethodLinear;
        break;
      case ri:
        e = this.InterpolantFactoryMethodSmooth;
        break;
    }
    if (e === void 0) {
      const t = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0)
        if (A !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
        else throw new Error(t);
      return (console.warn("THREE.KeyframeTrack:", t), this);
    }
    return ((this.createInterpolant = e), this);
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return Ma;
      case this.InterpolantFactoryMethodLinear:
        return Pa;
      case this.InterpolantFactoryMethodSmooth:
        return ri;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(A) {
    if (A !== 0) {
      const e = this.times;
      for (let t = 0, n = e.length; t !== n; ++t) e[t] += A;
    }
    return this;
  }
  scale(A) {
    if (A !== 1) {
      const e = this.times;
      for (let t = 0, n = e.length; t !== n; ++t) e[t] *= A;
    }
    return this;
  }
  trim(A, e) {
    const t = this.times,
      n = t.length;
    let a = 0,
      g = n - 1;
    for (; a !== n && t[a] < A;) ++a;
    for (; g !== -1 && t[g] > e;) --g;
    if ((++g, a !== 0 || g !== n)) {
      a >= g && ((g = Math.max(g, 1)), (a = g - 1));
      const i = this.getValueSize();
      ((this.times = t.slice(a, g)), (this.values = this.values.slice(a * i, g * i)));
    }
    return this;
  }
  validate() {
    let A = !0;
    const e = this.getValueSize();
    e - Math.floor(e) !== 0 &&
      (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), (A = !1));
    const t = this.times,
      n = this.values,
      a = t.length;
    a === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), (A = !1));
    let g = null;
    for (let i = 0; i !== a; i++) {
      const r = t[i];
      if (typeof r == "number" && isNaN(r)) {
        (console.error("THREE.KeyframeTrack: Time is not a valid number.", this, i, r), (A = !1));
        break;
      }
      if (g !== null && g > r) {
        (console.error("THREE.KeyframeTrack: Out of order keys.", this, i, r, g), (A = !1));
        break;
      }
      g = r;
    }
    if (n !== void 0 && nw(n))
      for (let i = 0, r = n.length; i !== r; ++i) {
        const f = n[i];
        if (isNaN(f)) {
          (console.error("THREE.KeyframeTrack: Value is not a valid number.", this, i, f), (A = !1));
          break;
        }
      }
    return A;
  }
  optimize() {
    const A = this.times.slice(),
      e = this.values.slice(),
      t = this.getValueSize(),
      n = this.getInterpolation() === ri,
      a = A.length - 1;
    let g = 1;
    for (let i = 1; i < a; ++i) {
      let r = !1;
      const f = A[i],
        I = A[i + 1];
      if (f !== I && (i !== 1 || f !== A[0]))
        if (n) r = !0;
        else {
          const C = i * t,
            o = C - t,
            c = C + t;
          for (let l = 0; l !== t; ++l) {
            const v = e[C + l];
            if (v !== e[o + l] || v !== e[c + l]) {
              r = !0;
              break;
            }
          }
        }
      if (r) {
        if (i !== g) {
          A[g] = A[i];
          const C = i * t,
            o = g * t;
          for (let c = 0; c !== t; ++c) e[o + c] = e[C + c];
        }
        ++g;
      }
    }
    if (a > 0) {
      A[g] = A[a];
      for (let i = a * t, r = g * t, f = 0; f !== t; ++f) e[r + f] = e[i + f];
      ++g;
    }
    return (
      g !== A.length
        ? ((this.times = A.slice(0, g)), (this.values = e.slice(0, g * t)))
        : ((this.times = A), (this.values = e)),
      this
    );
  }
  clone() {
    const A = this.times.slice(),
      e = this.values.slice(),
      t = this.constructor,
      n = new t(this.name, A, e);
    return ((n.createInterpolant = this.createInterpolant), n);
  }
}
Lt.prototype.ValueTypeName = "";
Lt.prototype.TimeBufferType = Float32Array;
Lt.prototype.ValueBufferType = Float32Array;
Lt.prototype.DefaultInterpolation = Pa;
class Os extends Lt {
  constructor(A, e, t) {
    super(A, e, t);
  }
}
Os.prototype.ValueTypeName = "bool";
Os.prototype.ValueBufferType = Array;
Os.prototype.DefaultInterpolation = Ma;
Os.prototype.InterpolantFactoryMethodLinear = void 0;
Os.prototype.InterpolantFactoryMethodSmooth = void 0;
class ro extends Lt {
  constructor(A, e, t, n) {
    super(A, e, t, n);
  }
}
ro.prototype.ValueTypeName = "color";
class Ws extends Lt {
  constructor(A, e, t, n) {
    super(A, e, t, n);
  }
}
Ws.prototype.ValueTypeName = "number";
class rw extends Sa {
  constructor(A, e, t, n) {
    super(A, e, t, n);
  }
  interpolate_(A, e, t, n) {
    const a = this.resultBuffer,
      g = this.sampleValues,
      i = this.valueSize,
      r = (t - e) / (n - e);
    let f = A * i;
    for (let I = f + i; f !== I; f += 4) Qn.slerpFlat(a, 0, g, f - i, g, f, r);
    return a;
  }
}
class Vs extends Lt {
  constructor(A, e, t, n) {
    super(A, e, t, n);
  }
  InterpolantFactoryMethodLinear(A) {
    return new rw(this.times, this.values, this.getValueSize(), A);
  }
}
Vs.prototype.ValueTypeName = "quaternion";
Vs.prototype.InterpolantFactoryMethodSmooth = void 0;
class Fs extends Lt {
  constructor(A, e, t) {
    super(A, e, t);
  }
}
Fs.prototype.ValueTypeName = "string";
Fs.prototype.ValueBufferType = Array;
Fs.prototype.DefaultInterpolation = Ma;
Fs.prototype.InterpolantFactoryMethodLinear = void 0;
Fs.prototype.InterpolantFactoryMethodSmooth = void 0;
class Zs extends Lt {
  constructor(A, e, t, n) {
    super(A, e, t, n);
  }
}
Zs.prototype.ValueTypeName = "vector";
class fw {
  constructor(A = "", e = -1, t = [], n = Jc) {
    ((this.name = A),
      (this.tracks = t),
      (this.duration = e),
      (this.blendMode = n),
      (this.uuid = mt()),
      (this.userData = {}),
      this.duration < 0 && this.resetDuration());
  }
  static parse(A) {
    const e = [],
      t = A.tracks,
      n = 1 / (A.fps || 1);
    for (let g = 0, i = t.length; g !== i; ++g) e.push(Cw(t[g]).scale(n));
    const a = new this(A.name, A.duration, e, A.blendMode);
    return ((a.uuid = A.uuid), (a.userData = JSON.parse(A.userData || "{}")), a);
  }
  static toJSON(A) {
    const e = [],
      t = A.tracks,
      n = {
        name: A.name,
        duration: A.duration,
        tracks: e,
        uuid: A.uuid,
        blendMode: A.blendMode,
        userData: JSON.stringify(A.userData),
      };
    for (let a = 0, g = t.length; a !== g; ++a) e.push(Lt.toJSON(t[a]));
    return n;
  }
  static CreateFromMorphTargetSequence(A, e, t, n) {
    const a = e.length,
      g = [];
    for (let i = 0; i < a; i++) {
      let r = [],
        f = [];
      (r.push((i + a - 1) % a, i, (i + 1) % a), f.push(0, 1, 0));
      const I = sw(r);
      ((r = SI(r, 1, I)),
        (f = SI(f, 1, I)),
        !n && r[0] === 0 && (r.push(a), f.push(f[0])),
        g.push(new Ws(".morphTargetInfluences[" + e[i].name + "]", r, f).scale(1 / t)));
    }
    return new this(A, -1, g);
  }
  static findByName(A, e) {
    let t = A;
    if (!Array.isArray(A)) {
      const n = A;
      t = (n.geometry && n.geometry.animations) || n.animations;
    }
    for (let n = 0; n < t.length; n++) if (t[n].name === e) return t[n];
    return null;
  }
  static CreateClipsFromMorphTargetSequences(A, e, t) {
    const n = {},
      a = /^([\w-]*?)([\d]+)$/;
    for (let i = 0, r = A.length; i < r; i++) {
      const f = A[i],
        I = f.name.match(a);
      if (I && I.length > 1) {
        const C = I[1];
        let o = n[C];
        (o || (n[C] = o = []), o.push(f));
      }
    }
    const g = [];
    for (const i in n) g.push(this.CreateFromMorphTargetSequence(i, n[i], e, t));
    return g;
  }
  static parseAnimation(A, e) {
    if ((console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"), !A))
      return (console.error("THREE.AnimationClip: No animation in JSONLoader data."), null);
    const t = function (C, o, c, l, v) {
        if (c.length !== 0) {
          const w = [],
            B = [];
          (io(c, w, B, l), w.length !== 0 && v.push(new C(o, w, B)));
        }
      },
      n = [],
      a = A.name || "default",
      g = A.fps || 30,
      i = A.blendMode;
    let r = A.length || -1;
    const f = A.hierarchy || [];
    for (let C = 0; C < f.length; C++) {
      const o = f[C].keys;
      if (!(!o || o.length === 0))
        if (o[0].morphTargets) {
          const c = {};
          let l;
          for (l = 0; l < o.length; l++)
            if (o[l].morphTargets) for (let v = 0; v < o[l].morphTargets.length; v++) c[o[l].morphTargets[v]] = -1;
          for (const v in c) {
            const w = [],
              B = [];
            for (let z = 0; z !== o[l].morphTargets.length; ++z) {
              const p = o[l];
              (w.push(p.time), B.push(p.morphTarget === v ? 1 : 0));
            }
            n.push(new Ws(".morphTargetInfluence[" + v + "]", w, B));
          }
          r = c.length * g;
        } else {
          const c = ".bones[" + e[C].name + "]";
          (t(Zs, c + ".position", o, "pos", n),
            t(Vs, c + ".quaternion", o, "rot", n),
            t(Zs, c + ".scale", o, "scl", n));
        }
    }
    return n.length === 0 ? null : new this(a, r, n, i);
  }
  resetDuration() {
    const A = this.tracks;
    let e = 0;
    for (let t = 0, n = A.length; t !== n; ++t) {
      const a = this.tracks[t];
      e = Math.max(e, a.times[a.times.length - 1]);
    }
    return ((this.duration = e), this);
  }
  trim() {
    for (let A = 0; A < this.tracks.length; A++) this.tracks[A].trim(0, this.duration);
    return this;
  }
  validate() {
    let A = !0;
    for (let e = 0; e < this.tracks.length; e++) A = A && this.tracks[e].validate();
    return A;
  }
  optimize() {
    for (let A = 0; A < this.tracks.length; A++) this.tracks[A].optimize();
    return this;
  }
  clone() {
    const A = [];
    for (let t = 0; t < this.tracks.length; t++) A.push(this.tracks[t].clone());
    const e = new this.constructor(this.name, this.duration, A, this.blendMode);
    return ((e.userData = JSON.parse(JSON.stringify(this.userData))), e);
  }
  toJSON() {
    return this.constructor.toJSON(this);
  }
}
function Iw(s) {
  switch (s.toLowerCase()) {
    case "scalar":
    case "double":
    case "float":
    case "number":
    case "integer":
      return Ws;
    case "vector":
    case "vector2":
    case "vector3":
    case "vector4":
      return Zs;
    case "color":
      return ro;
    case "quaternion":
      return Vs;
    case "bool":
    case "boolean":
      return Os;
    case "string":
      return Fs;
  }
  throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + s);
}
function Cw(s) {
  if (s.type === void 0) throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
  const A = Iw(s.type);
  if (s.times === void 0) {
    const e = [],
      t = [];
    (io(s.keys, e, t, "value"), (s.times = e), (s.values = t));
  }
  return A.parse !== void 0 ? A.parse(s) : new A(s.name, s.times, s.values, s.interpolation);
}
const An = {
  enabled: !1,
  files: {},
  add: function (s, A) {
    this.enabled !== !1 && (this.files[s] = A);
  },
  get: function (s) {
    if (this.enabled !== !1) return this.files[s];
  },
  remove: function (s) {
    delete this.files[s];
  },
  clear: function () {
    this.files = {};
  },
};
class ow {
  constructor(A, e, t) {
    const n = this;
    let a = !1,
      g = 0,
      i = 0,
      r;
    const f = [];
    ((this.onStart = void 0),
      (this.onLoad = A),
      (this.onProgress = e),
      (this.onError = t),
      (this.abortController = new AbortController()),
      (this.itemStart = function (I) {
        (i++, a === !1 && n.onStart !== void 0 && n.onStart(I, g, i), (a = !0));
      }),
      (this.itemEnd = function (I) {
        (g++,
          n.onProgress !== void 0 && n.onProgress(I, g, i),
          g === i && ((a = !1), n.onLoad !== void 0 && n.onLoad()));
      }),
      (this.itemError = function (I) {
        n.onError !== void 0 && n.onError(I);
      }),
      (this.resolveURL = function (I) {
        return r ? r(I) : I;
      }),
      (this.setURLModifier = function (I) {
        return ((r = I), this);
      }),
      (this.addHandler = function (I, C) {
        return (f.push(I, C), this);
      }),
      (this.removeHandler = function (I) {
        const C = f.indexOf(I);
        return (C !== -1 && f.splice(C, 2), this);
      }),
      (this.getHandler = function (I) {
        for (let C = 0, o = f.length; C < o; C += 2) {
          const c = f[C],
            l = f[C + 1];
          if ((c.global && (c.lastIndex = 0), c.test(I))) return l;
        }
        return null;
      }),
      (this.abort = function () {
        return (this.abortController.abort(), (this.abortController = new AbortController()), this);
      }));
  }
}
const cw = new ow();
class Ys {
  constructor(A) {
    ((this.manager = A !== void 0 ? A : cw),
      (this.crossOrigin = "anonymous"),
      (this.withCredentials = !1),
      (this.path = ""),
      (this.resourcePath = ""),
      (this.requestHeader = {}));
  }
  load() {}
  loadAsync(A, e) {
    const t = this;
    return new Promise(function (n, a) {
      t.load(A, n, e, a);
    });
  }
  parse() {}
  setCrossOrigin(A) {
    return ((this.crossOrigin = A), this);
  }
  setWithCredentials(A) {
    return ((this.withCredentials = A), this);
  }
  setPath(A) {
    return ((this.path = A), this);
  }
  setResourcePath(A) {
    return ((this.resourcePath = A), this);
  }
  setRequestHeader(A) {
    return ((this.requestHeader = A), this);
  }
  abort() {
    return this;
  }
}
Ys.DEFAULT_MATERIAL_NAME = "__DEFAULT";
const Rt = {};
class Bw extends Error {
  constructor(A, e) {
    (super(A), (this.response = e));
  }
}
class fo extends Ys {
  constructor(A) {
    (super(A), (this.mimeType = ""), (this.responseType = ""), (this._abortController = new AbortController()));
  }
  load(A, e, t, n) {
    (A === void 0 && (A = ""), this.path !== void 0 && (A = this.path + A), (A = this.manager.resolveURL(A)));
    const a = An.get(`file:${A}`);
    if (a !== void 0)
      return (
        this.manager.itemStart(A),
        setTimeout(() => {
          (e && e(a), this.manager.itemEnd(A));
        }, 0),
        a
      );
    if (Rt[A] !== void 0) {
      Rt[A].push({ onLoad: e, onProgress: t, onError: n });
      return;
    }
    ((Rt[A] = []), Rt[A].push({ onLoad: e, onProgress: t, onError: n }));
    const g = new Request(A, {
        headers: new Headers(this.requestHeader),
        credentials: this.withCredentials ? "include" : "same-origin",
        signal:
          typeof AbortSignal.any == "function"
            ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal])
            : this._abortController.signal,
      }),
      i = this.mimeType,
      r = this.responseType;
    (fetch(g)
      .then((f) => {
        if (f.status === 200 || f.status === 0) {
          if (
            (f.status === 0 && console.warn("THREE.FileLoader: HTTP Status 0 received."),
            typeof ReadableStream > "u" || f.body === void 0 || f.body.getReader === void 0)
          )
            return f;
          const I = Rt[A],
            C = f.body.getReader(),
            o = f.headers.get("X-File-Size") || f.headers.get("Content-Length"),
            c = o ? parseInt(o) : 0,
            l = c !== 0;
          let v = 0;
          const w = new ReadableStream({
            start(B) {
              z();
              function z() {
                C.read().then(
                  ({ done: p, value: d }) => {
                    if (p) B.close();
                    else {
                      v += d.byteLength;
                      const M = new ProgressEvent("progress", { lengthComputable: l, loaded: v, total: c });
                      for (let Q = 0, m = I.length; Q < m; Q++) {
                        const N = I[Q];
                        N.onProgress && N.onProgress(M);
                      }
                      (B.enqueue(d), z());
                    }
                  },
                  (p) => {
                    B.error(p);
                  },
                );
              }
            },
          });
          return new Response(w);
        } else throw new Bw(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`, f);
      })
      .then((f) => {
        switch (r) {
          case "arraybuffer":
            return f.arrayBuffer();
          case "blob":
            return f.blob();
          case "document":
            return f.text().then((I) => new DOMParser().parseFromString(I, i));
          case "json":
            return f.json();
          default:
            if (i === "") return f.text();
            {
              const C = /charset="?([^;"\s]*)"?/i.exec(i),
                o = C && C[1] ? C[1].toLowerCase() : void 0,
                c = new TextDecoder(o);
              return f.arrayBuffer().then((l) => c.decode(l));
            }
        }
      })
      .then((f) => {
        An.add(`file:${A}`, f);
        const I = Rt[A];
        delete Rt[A];
        for (let C = 0, o = I.length; C < o; C++) {
          const c = I[C];
          c.onLoad && c.onLoad(f);
        }
      })
      .catch((f) => {
        const I = Rt[A];
        if (I === void 0) throw (this.manager.itemError(A), f);
        delete Rt[A];
        for (let C = 0, o = I.length; C < o; C++) {
          const c = I[C];
          c.onError && c.onError(f);
        }
        this.manager.itemError(A);
      })
      .finally(() => {
        this.manager.itemEnd(A);
      }),
      this.manager.itemStart(A));
  }
  setResponseType(A) {
    return ((this.responseType = A), this);
  }
  setMimeType(A) {
    return ((this.mimeType = A), this);
  }
  abort() {
    return (this._abortController.abort(), (this._abortController = new AbortController()), this);
  }
}
const Ds = new WeakMap();
class ww extends Ys {
  constructor(A) {
    super(A);
  }
  load(A, e, t, n) {
    (this.path !== void 0 && (A = this.path + A), (A = this.manager.resolveURL(A)));
    const a = this,
      g = An.get(`image:${A}`);
    if (g !== void 0) {
      if (g.complete === !0)
        (a.manager.itemStart(A),
          setTimeout(function () {
            (e && e(g), a.manager.itemEnd(A));
          }, 0));
      else {
        let C = Ds.get(g);
        (C === void 0 && ((C = []), Ds.set(g, C)), C.push({ onLoad: e, onError: n }));
      }
      return g;
    }
    const i = Qa("img");
    function r() {
      (I(), e && e(this));
      const C = Ds.get(this) || [];
      for (let o = 0; o < C.length; o++) {
        const c = C[o];
        c.onLoad && c.onLoad(this);
      }
      (Ds.delete(this), a.manager.itemEnd(A));
    }
    function f(C) {
      (I(), n && n(C), An.remove(`image:${A}`));
      const o = Ds.get(this) || [];
      for (let c = 0; c < o.length; c++) {
        const l = o[c];
        l.onError && l.onError(C);
      }
      (Ds.delete(this), a.manager.itemError(A), a.manager.itemEnd(A));
    }
    function I() {
      (i.removeEventListener("load", r, !1), i.removeEventListener("error", f, !1));
    }
    return (
      i.addEventListener("load", r, !1),
      i.addEventListener("error", f, !1),
      A.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (i.crossOrigin = this.crossOrigin),
      An.add(`image:${A}`, i),
      a.manager.itemStart(A),
      (i.src = A),
      i
    );
  }
}
class vf extends Ys {
  constructor(A) {
    super(A);
  }
  load(A, e, t, n) {
    const a = new pe(),
      g = new ww(this.manager);
    return (
      g.setCrossOrigin(this.crossOrigin),
      g.setPath(this.path),
      g.load(
        A,
        function (i) {
          ((a.image = i), (a.needsUpdate = !0), e !== void 0 && e(a));
        },
        t,
        n,
      ),
      a
    );
  }
}
class $g extends ne {
  constructor(A, e = 1) {
    (super(), (this.isLight = !0), (this.type = "Light"), (this.color = new hA(A)), (this.intensity = e));
  }
  dispose() {}
  copy(A, e) {
    return (super.copy(A, e), this.color.copy(A.color), (this.intensity = A.intensity), this);
  }
  toJSON(A) {
    const e = super.toJSON(A);
    return (
      (e.object.color = this.color.getHex()),
      (e.object.intensity = this.intensity),
      this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()),
      this.distance !== void 0 && (e.object.distance = this.distance),
      this.angle !== void 0 && (e.object.angle = this.angle),
      this.decay !== void 0 && (e.object.decay = this.decay),
      this.penumbra !== void 0 && (e.object.penumbra = this.penumbra),
      this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()),
      this.target !== void 0 && (e.object.target = this.target.uuid),
      e
    );
  }
}
class lw extends $g {
  constructor(A, e, t) {
    (super(A, t),
      (this.isHemisphereLight = !0),
      (this.type = "HemisphereLight"),
      this.position.copy(ne.DEFAULT_UP),
      this.updateMatrix(),
      (this.groundColor = new hA(e)));
  }
  copy(A, e) {
    return (super.copy(A, e), this.groundColor.copy(A.groundColor), this);
  }
}
const Vi = new OA(),
  xI = new W(),
  XI = new W();
class Df {
  constructor(A) {
    ((this.camera = A),
      (this.intensity = 1),
      (this.bias = 0),
      (this.normalBias = 0),
      (this.radius = 1),
      (this.blurSamples = 8),
      (this.mapSize = new GA(512, 512)),
      (this.mapType = yt),
      (this.map = null),
      (this.mapPass = null),
      (this.matrix = new OA()),
      (this.autoUpdate = !0),
      (this.needsUpdate = !1),
      (this._frustum = new ya()),
      (this._frameExtents = new GA(1, 1)),
      (this._viewportCount = 1),
      (this._viewports = [new Ae(0, 0, 1, 1)]));
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(A) {
    const e = this.camera,
      t = this.matrix;
    (xI.setFromMatrixPosition(A.matrixWorld),
      e.position.copy(xI),
      XI.setFromMatrixPosition(A.target.matrixWorld),
      e.lookAt(XI),
      e.updateMatrixWorld(),
      Vi.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
      this._frustum.setFromProjectionMatrix(Vi, e.coordinateSystem, e.reversedDepth),
      e.reversedDepth
        ? t.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1)
        : t.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
      t.multiply(Vi));
  }
  getViewport(A) {
    return this._viewports[A];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    (this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose());
  }
  copy(A) {
    return (
      (this.camera = A.camera.clone()),
      (this.intensity = A.intensity),
      (this.bias = A.bias),
      (this.radius = A.radius),
      (this.autoUpdate = A.autoUpdate),
      (this.needsUpdate = A.needsUpdate),
      (this.normalBias = A.normalBias),
      (this.blurSamples = A.blurSamples),
      this.mapSize.copy(A.mapSize),
      this
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const A = {};
    return (
      this.intensity !== 1 && (A.intensity = this.intensity),
      this.bias !== 0 && (A.bias = this.bias),
      this.normalBias !== 0 && (A.normalBias = this.normalBias),
      this.radius !== 1 && (A.radius = this.radius),
      (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (A.mapSize = this.mapSize.toArray()),
      (A.camera = this.camera.toJSON(!1).object),
      delete A.camera.matrix,
      A
    );
  }
}
class dw extends Df {
  constructor() {
    (super(new Xe(50, 1, 0.5, 500)), (this.isSpotLightShadow = !0), (this.focus = 1), (this.aspect = 1));
  }
  updateMatrices(A) {
    const e = this.camera,
      t = xs * 2 * A.angle * this.focus,
      n = (this.mapSize.width / this.mapSize.height) * this.aspect,
      a = A.distance || e.far;
    ((t !== e.fov || n !== e.aspect || a !== e.far) &&
      ((e.fov = t), (e.aspect = n), (e.far = a), e.updateProjectionMatrix()),
      super.updateMatrices(A));
  }
  copy(A) {
    return (super.copy(A), (this.focus = A.focus), this);
  }
}
class vw extends $g {
  constructor(A, e, t = 0, n = Math.PI / 3, a = 0, g = 2) {
    (super(A, e),
      (this.isSpotLight = !0),
      (this.type = "SpotLight"),
      this.position.copy(ne.DEFAULT_UP),
      this.updateMatrix(),
      (this.target = new ne()),
      (this.distance = t),
      (this.angle = n),
      (this.penumbra = a),
      (this.decay = g),
      (this.map = null),
      (this.shadow = new dw()));
  }
  get power() {
    return this.intensity * Math.PI;
  }
  set power(A) {
    this.intensity = A / Math.PI;
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(A, e) {
    return (
      super.copy(A, e),
      (this.distance = A.distance),
      (this.angle = A.angle),
      (this.penumbra = A.penumbra),
      (this.decay = A.decay),
      (this.target = A.target.clone()),
      (this.shadow = A.shadow.clone()),
      this
    );
  }
}
const WI = new OA(),
  ia = new W(),
  Zi = new W();
class Dw extends Df {
  constructor() {
    (super(new Xe(90, 1, 0.5, 500)),
      (this.isPointLightShadow = !0),
      (this._frameExtents = new GA(4, 2)),
      (this._viewportCount = 6),
      (this._viewports = [
        new Ae(2, 1, 1, 1),
        new Ae(0, 1, 1, 1),
        new Ae(3, 1, 1, 1),
        new Ae(1, 1, 1, 1),
        new Ae(3, 0, 1, 1),
        new Ae(1, 0, 1, 1),
      ]),
      (this._cubeDirections = [
        new W(1, 0, 0),
        new W(-1, 0, 0),
        new W(0, 0, 1),
        new W(0, 0, -1),
        new W(0, 1, 0),
        new W(0, -1, 0),
      ]),
      (this._cubeUps = [
        new W(0, 1, 0),
        new W(0, 1, 0),
        new W(0, 1, 0),
        new W(0, 1, 0),
        new W(0, 0, 1),
        new W(0, 0, -1),
      ]));
  }
  updateMatrices(A, e = 0) {
    const t = this.camera,
      n = this.matrix,
      a = A.distance || t.far;
    (a !== t.far && ((t.far = a), t.updateProjectionMatrix()),
      ia.setFromMatrixPosition(A.matrixWorld),
      t.position.copy(ia),
      Zi.copy(t.position),
      Zi.add(this._cubeDirections[e]),
      t.up.copy(this._cubeUps[e]),
      t.lookAt(Zi),
      t.updateMatrixWorld(),
      n.makeTranslation(-ia.x, -ia.y, -ia.z),
      WI.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse),
      this._frustum.setFromProjectionMatrix(WI, t.coordinateSystem, t.reversedDepth));
  }
}
class pw extends $g {
  constructor(A, e, t = 0, n = 2) {
    (super(A, e),
      (this.isPointLight = !0),
      (this.type = "PointLight"),
      (this.distance = t),
      (this.decay = n),
      (this.shadow = new Dw()));
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(A) {
    this.intensity = A / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(A, e) {
    return (
      super.copy(A, e),
      (this.distance = A.distance),
      (this.decay = A.decay),
      (this.shadow = A.shadow.clone()),
      this
    );
  }
}
class Ai extends RC {
  constructor(A = -1, e = 1, t = 1, n = -1, a = 0.1, g = 2e3) {
    (super(),
      (this.isOrthographicCamera = !0),
      (this.type = "OrthographicCamera"),
      (this.zoom = 1),
      (this.view = null),
      (this.left = A),
      (this.right = e),
      (this.top = t),
      (this.bottom = n),
      (this.near = a),
      (this.far = g),
      this.updateProjectionMatrix());
  }
  copy(A, e) {
    return (
      super.copy(A, e),
      (this.left = A.left),
      (this.right = A.right),
      (this.top = A.top),
      (this.bottom = A.bottom),
      (this.near = A.near),
      (this.far = A.far),
      (this.zoom = A.zoom),
      (this.view = A.view === null ? null : Object.assign({}, A.view)),
      this
    );
  }
  setViewOffset(A, e, t, n, a, g) {
    (this.view === null &&
      (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
      (this.view.enabled = !0),
      (this.view.fullWidth = A),
      (this.view.fullHeight = e),
      (this.view.offsetX = t),
      (this.view.offsetY = n),
      (this.view.width = a),
      (this.view.height = g),
      this.updateProjectionMatrix());
  }
  clearViewOffset() {
    (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
  }
  updateProjectionMatrix() {
    const A = (this.right - this.left) / (2 * this.zoom),
      e = (this.top - this.bottom) / (2 * this.zoom),
      t = (this.right + this.left) / 2,
      n = (this.top + this.bottom) / 2;
    let a = t - A,
      g = t + A,
      i = n + e,
      r = n - e;
    if (this.view !== null && this.view.enabled) {
      const f = (this.right - this.left) / this.view.fullWidth / this.zoom,
        I = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      ((a += f * this.view.offsetX),
        (g = a + f * this.view.width),
        (i -= I * this.view.offsetY),
        (r = i - I * this.view.height));
    }
    (this.projectionMatrix.makeOrthographic(
      a,
      g,
      i,
      r,
      this.near,
      this.far,
      this.coordinateSystem,
      this.reversedDepth,
    ),
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
  }
  toJSON(A) {
    const e = super.toJSON(A);
    return (
      (e.object.zoom = this.zoom),
      (e.object.left = this.left),
      (e.object.right = this.right),
      (e.object.top = this.top),
      (e.object.bottom = this.bottom),
      (e.object.near = this.near),
      (e.object.far = this.far),
      this.view !== null && (e.object.view = Object.assign({}, this.view)),
      e
    );
  }
}
class uw extends Df {
  constructor() {
    (super(new Ai(-5, 5, 5, -5, 0.5, 500)), (this.isDirectionalLightShadow = !0));
  }
}
class Gr extends $g {
  constructor(A, e) {
    (super(A, e),
      (this.isDirectionalLight = !0),
      (this.type = "DirectionalLight"),
      this.position.copy(ne.DEFAULT_UP),
      this.updateMatrix(),
      (this.target = new ne()),
      (this.shadow = new uw()));
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(A) {
    return (super.copy(A), (this.target = A.target.clone()), (this.shadow = A.shadow.clone()), this);
  }
}
class da {
  static extractUrlBase(A) {
    const e = A.lastIndexOf("/");
    return e === -1 ? "./" : A.slice(0, e + 1);
  }
  static resolveURL(A, e) {
    return typeof A != "string" || A === ""
      ? ""
      : (/^https?:\/\//i.test(e) && /^\//.test(A) && (e = e.replace(/(^https?:\/\/[^\/]+).*/i, "$1")),
        /^(https?:)?\/\//i.test(A) || /^data:.*,.*$/i.test(A) || /^blob:.*$/i.test(A) ? A : e + A);
  }
}
const Ji = new WeakMap();
class zw extends Ys {
  constructor(A) {
    (super(A),
      (this.isImageBitmapLoader = !0),
      typeof createImageBitmap > "u" &&
        console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),
      typeof fetch > "u" && console.warn("THREE.ImageBitmapLoader: fetch() not supported."),
      (this.options = { premultiplyAlpha: "none" }),
      (this._abortController = new AbortController()));
  }
  setOptions(A) {
    return ((this.options = A), this);
  }
  load(A, e, t, n) {
    (A === void 0 && (A = ""), this.path !== void 0 && (A = this.path + A), (A = this.manager.resolveURL(A)));
    const a = this,
      g = An.get(`image-bitmap:${A}`);
    if (g !== void 0) {
      if ((a.manager.itemStart(A), g.then)) {
        g.then((f) => {
          if (Ji.has(g) === !0) (n && n(Ji.get(g)), a.manager.itemError(A), a.manager.itemEnd(A));
          else return (e && e(f), a.manager.itemEnd(A), f);
        });
        return;
      }
      return (
        setTimeout(function () {
          (e && e(g), a.manager.itemEnd(A));
        }, 0),
        g
      );
    }
    const i = {};
    ((i.credentials = this.crossOrigin === "anonymous" ? "same-origin" : "include"),
      (i.headers = this.requestHeader),
      (i.signal =
        typeof AbortSignal.any == "function"
          ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal])
          : this._abortController.signal));
    const r = fetch(A, i)
      .then(function (f) {
        return f.blob();
      })
      .then(function (f) {
        return createImageBitmap(f, Object.assign(a.options, { colorSpaceConversion: "none" }));
      })
      .then(function (f) {
        return (An.add(`image-bitmap:${A}`, f), e && e(f), a.manager.itemEnd(A), f);
      })
      .catch(function (f) {
        (n && n(f), Ji.set(r, f), An.remove(`image-bitmap:${A}`), a.manager.itemError(A), a.manager.itemEnd(A));
      });
    (An.add(`image-bitmap:${A}`, r), a.manager.itemStart(A));
  }
  abort() {
    return (this._abortController.abort(), (this._abortController = new AbortController()), this);
  }
}
class Ew extends Xe {
  constructor(A = []) {
    (super(), (this.isArrayCamera = !0), (this.isMultiViewCamera = !1), (this.cameras = A));
  }
}
const pf = "\\[\\]\\.:\\/",
  Mw = new RegExp("[" + pf + "]", "g"),
  uf = "[^" + pf + "]",
  Pw = "[^" + pf.replace("\\.", "") + "]",
  bw = /((?:WC+[\/:])*)/.source.replace("WC", uf),
  Qw = /(WCOD+)?/.source.replace("WCOD", Pw),
  hw = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", uf),
  mw = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", uf),
  yw = new RegExp("^" + bw + Qw + hw + mw + "$"),
  kw = ["material", "materials", "bones", "map"];
class Nw {
  constructor(A, e, t) {
    const n = t || te.parseTrackName(e);
    ((this._targetGroup = A), (this._bindings = A.subscribe_(e, n)));
  }
  getValue(A, e) {
    this.bind();
    const t = this._targetGroup.nCachedObjects_,
      n = this._bindings[t];
    n !== void 0 && n.getValue(A, e);
  }
  setValue(A, e) {
    const t = this._bindings;
    for (let n = this._targetGroup.nCachedObjects_, a = t.length; n !== a; ++n) t[n].setValue(A, e);
  }
  bind() {
    const A = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, t = A.length; e !== t; ++e) A[e].bind();
  }
  unbind() {
    const A = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, t = A.length; e !== t; ++e) A[e].unbind();
  }
}
class te {
  constructor(A, e, t) {
    ((this.path = e),
      (this.parsedPath = t || te.parseTrackName(e)),
      (this.node = te.findNode(A, this.parsedPath.nodeName)),
      (this.rootNode = A),
      (this.getValue = this._getValue_unbound),
      (this.setValue = this._setValue_unbound));
  }
  static create(A, e, t) {
    return A && A.isAnimationObjectGroup ? new te.Composite(A, e, t) : new te(A, e, t);
  }
  static sanitizeNodeName(A) {
    return A.replace(/\s/g, "_").replace(Mw, "");
  }
  static parseTrackName(A) {
    const e = yw.exec(A);
    if (e === null) throw new Error("PropertyBinding: Cannot parse trackName: " + A);
    const t = { nodeName: e[2], objectName: e[3], objectIndex: e[4], propertyName: e[5], propertyIndex: e[6] },
      n = t.nodeName && t.nodeName.lastIndexOf(".");
    if (n !== void 0 && n !== -1) {
      const a = t.nodeName.substring(n + 1);
      kw.indexOf(a) !== -1 && ((t.nodeName = t.nodeName.substring(0, n)), (t.objectName = a));
    }
    if (t.propertyName === null || t.propertyName.length === 0)
      throw new Error("PropertyBinding: can not parse propertyName from trackName: " + A);
    return t;
  }
  static findNode(A, e) {
    if (e === void 0 || e === "" || e === "." || e === -1 || e === A.name || e === A.uuid) return A;
    if (A.skeleton) {
      const t = A.skeleton.getBoneByName(e);
      if (t !== void 0) return t;
    }
    if (A.children) {
      const t = function (a) {
          for (let g = 0; g < a.length; g++) {
            const i = a[g];
            if (i.name === e || i.uuid === e) return i;
            const r = t(i.children);
            if (r) return r;
          }
          return null;
        },
        n = t(A.children);
      if (n) return n;
    }
    return null;
  }
  _getValue_unavailable() {}
  _setValue_unavailable() {}
  _getValue_direct(A, e) {
    A[e] = this.targetObject[this.propertyName];
  }
  _getValue_array(A, e) {
    const t = this.resolvedProperty;
    for (let n = 0, a = t.length; n !== a; ++n) A[e++] = t[n];
  }
  _getValue_arrayElement(A, e) {
    A[e] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(A, e) {
    this.resolvedProperty.toArray(A, e);
  }
  _setValue_direct(A, e) {
    this.targetObject[this.propertyName] = A[e];
  }
  _setValue_direct_setNeedsUpdate(A, e) {
    ((this.targetObject[this.propertyName] = A[e]), (this.targetObject.needsUpdate = !0));
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(A, e) {
    ((this.targetObject[this.propertyName] = A[e]), (this.targetObject.matrixWorldNeedsUpdate = !0));
  }
  _setValue_array(A, e) {
    const t = this.resolvedProperty;
    for (let n = 0, a = t.length; n !== a; ++n) t[n] = A[e++];
  }
  _setValue_array_setNeedsUpdate(A, e) {
    const t = this.resolvedProperty;
    for (let n = 0, a = t.length; n !== a; ++n) t[n] = A[e++];
    this.targetObject.needsUpdate = !0;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(A, e) {
    const t = this.resolvedProperty;
    for (let n = 0, a = t.length; n !== a; ++n) t[n] = A[e++];
    this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _setValue_arrayElement(A, e) {
    this.resolvedProperty[this.propertyIndex] = A[e];
  }
  _setValue_arrayElement_setNeedsUpdate(A, e) {
    ((this.resolvedProperty[this.propertyIndex] = A[e]), (this.targetObject.needsUpdate = !0));
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(A, e) {
    ((this.resolvedProperty[this.propertyIndex] = A[e]), (this.targetObject.matrixWorldNeedsUpdate = !0));
  }
  _setValue_fromArray(A, e) {
    this.resolvedProperty.fromArray(A, e);
  }
  _setValue_fromArray_setNeedsUpdate(A, e) {
    (this.resolvedProperty.fromArray(A, e), (this.targetObject.needsUpdate = !0));
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(A, e) {
    (this.resolvedProperty.fromArray(A, e), (this.targetObject.matrixWorldNeedsUpdate = !0));
  }
  _getValue_unbound(A, e) {
    (this.bind(), this.getValue(A, e));
  }
  _setValue_unbound(A, e) {
    (this.bind(), this.setValue(A, e));
  }
  bind() {
    let A = this.node;
    const e = this.parsedPath,
      t = e.objectName,
      n = e.propertyName;
    let a = e.propertyIndex;
    if (
      (A || ((A = te.findNode(this.rootNode, e.nodeName)), (this.node = A)),
      (this.getValue = this._getValue_unavailable),
      (this.setValue = this._setValue_unavailable),
      !A)
    ) {
      console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
      return;
    }
    if (t) {
      let f = e.objectIndex;
      switch (t) {
        case "materials":
          if (!A.material) {
            console.error(
              "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
              this,
            );
            return;
          }
          if (!A.material.materials) {
            console.error(
              "THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",
              this,
            );
            return;
          }
          A = A.material.materials;
          break;
        case "bones":
          if (!A.skeleton) {
            console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            return;
          }
          A = A.skeleton.bones;
          for (let I = 0; I < A.length; I++)
            if (A[I].name === f) {
              f = I;
              break;
            }
          break;
        case "map":
          if ("map" in A) {
            A = A.map;
            break;
          }
          if (!A.material) {
            console.error(
              "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
              this,
            );
            return;
          }
          if (!A.material.map) {
            console.error(
              "THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",
              this,
            );
            return;
          }
          A = A.material.map;
          break;
        default:
          if (A[t] === void 0) {
            console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
            return;
          }
          A = A[t];
      }
      if (f !== void 0) {
        if (A[f] === void 0) {
          console.error(
            "THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",
            this,
            A,
          );
          return;
        }
        A = A[f];
      }
    }
    const g = A[n];
    if (g === void 0) {
      const f = e.nodeName;
      console.error(
        "THREE.PropertyBinding: Trying to update property for track: " + f + "." + n + " but it wasn't found.",
        A,
      );
      return;
    }
    let i = this.Versioning.None;
    ((this.targetObject = A),
      A.isMaterial === !0
        ? (i = this.Versioning.NeedsUpdate)
        : A.isObject3D === !0 && (i = this.Versioning.MatrixWorldNeedsUpdate));
    let r = this.BindingType.Direct;
    if (a !== void 0) {
      if (n === "morphTargetInfluences") {
        if (!A.geometry) {
          console.error(
            "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",
            this,
          );
          return;
        }
        if (!A.geometry.morphAttributes) {
          console.error(
            "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
            this,
          );
          return;
        }
        A.morphTargetDictionary[a] !== void 0 && (a = A.morphTargetDictionary[a]);
      }
      ((r = this.BindingType.ArrayElement), (this.resolvedProperty = g), (this.propertyIndex = a));
    } else
      g.fromArray !== void 0 && g.toArray !== void 0
        ? ((r = this.BindingType.HasFromToArray), (this.resolvedProperty = g))
        : Array.isArray(g)
          ? ((r = this.BindingType.EntireArray), (this.resolvedProperty = g))
          : (this.propertyName = n);
    ((this.getValue = this.GetterByBindingType[r]), (this.setValue = this.SetterByBindingTypeAndVersioning[r][i]));
  }
  unbind() {
    ((this.node = null), (this.getValue = this._getValue_unbound), (this.setValue = this._setValue_unbound));
  }
}
te.Composite = Nw;
te.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
te.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
te.prototype.GetterByBindingType = [
  te.prototype._getValue_direct,
  te.prototype._getValue_array,
  te.prototype._getValue_arrayElement,
  te.prototype._getValue_toArray,
];
te.prototype.SetterByBindingTypeAndVersioning = [
  [
    te.prototype._setValue_direct,
    te.prototype._setValue_direct_setNeedsUpdate,
    te.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
  ],
  [
    te.prototype._setValue_array,
    te.prototype._setValue_array_setNeedsUpdate,
    te.prototype._setValue_array_setMatrixWorldNeedsUpdate,
  ],
  [
    te.prototype._setValue_arrayElement,
    te.prototype._setValue_arrayElement_setNeedsUpdate,
    te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
  ],
  [
    te.prototype._setValue_fromArray,
    te.prototype._setValue_fromArray_setNeedsUpdate,
    te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
  ],
];
function VI(s, A, e, t) {
  const n = Lw(t);
  switch (e) {
    case WC:
      return s * A;
    case Ug:
      return ((s * A) / n.components) * n.byteLength;
    case af:
      return ((s * A) / n.components) * n.byteLength;
    case ZC:
      return ((s * A * 2) / n.components) * n.byteLength;
    case gf:
      return ((s * A * 2) / n.components) * n.byteLength;
    case VC:
      return ((s * A * 3) / n.components) * n.byteLength;
    case wt:
      return ((s * A * 4) / n.components) * n.byteLength;
    case rf:
      return ((s * A * 4) / n.components) * n.byteLength;
    case zg:
    case Eg:
      return Math.floor((s + 3) / 4) * Math.floor((A + 3) / 4) * 8;
    case Mg:
    case Pg:
      return Math.floor((s + 3) / 4) * Math.floor((A + 3) / 4) * 16;
    case or:
    case Br:
      return (Math.max(s, 16) * Math.max(A, 8)) / 4;
    case Cr:
    case cr:
      return (Math.max(s, 8) * Math.max(A, 8)) / 2;
    case wr:
    case Xg:
      return Math.floor((s + 3) / 4) * Math.floor((A + 3) / 4) * 8;
    case lr:
      return Math.floor((s + 3) / 4) * Math.floor((A + 3) / 4) * 16;
    case dr:
      return Math.floor((s + 3) / 4) * Math.floor((A + 3) / 4) * 16;
    case vr:
      return Math.floor((s + 4) / 5) * Math.floor((A + 3) / 4) * 16;
    case Dr:
      return Math.floor((s + 4) / 5) * Math.floor((A + 4) / 5) * 16;
    case pr:
      return Math.floor((s + 5) / 6) * Math.floor((A + 4) / 5) * 16;
    case ur:
      return Math.floor((s + 5) / 6) * Math.floor((A + 5) / 6) * 16;
    case zr:
      return Math.floor((s + 7) / 8) * Math.floor((A + 4) / 5) * 16;
    case Er:
      return Math.floor((s + 7) / 8) * Math.floor((A + 5) / 6) * 16;
    case Mr:
      return Math.floor((s + 7) / 8) * Math.floor((A + 7) / 8) * 16;
    case Pr:
      return Math.floor((s + 9) / 10) * Math.floor((A + 4) / 5) * 16;
    case br:
      return Math.floor((s + 9) / 10) * Math.floor((A + 5) / 6) * 16;
    case Qr:
      return Math.floor((s + 9) / 10) * Math.floor((A + 7) / 8) * 16;
    case hr:
      return Math.floor((s + 9) / 10) * Math.floor((A + 9) / 10) * 16;
    case mr:
      return Math.floor((s + 11) / 12) * Math.floor((A + 9) / 10) * 16;
    case yr:
      return Math.floor((s + 11) / 12) * Math.floor((A + 11) / 12) * 16;
    case kr:
    case Nr:
    case Lr:
      return Math.ceil(s / 4) * Math.ceil(A / 4) * 16;
    case Sr:
    case xr:
      return Math.ceil(s / 4) * Math.ceil(A / 4) * 8;
    case Xr:
    case Wr:
      return Math.ceil(s / 4) * Math.ceil(A / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${e} format.`);
}
function Lw(s) {
  switch (s) {
    case yt:
    case LC:
      return { byteLength: 1, components: 1 };
    case pa:
    case SC:
    case Un:
      return { byteLength: 2, components: 1 };
    case nf:
    case sf:
      return { byteLength: 2, components: 4 };
    case Rn:
    case tf:
    case Qt:
      return { byteLength: 4, components: 1 };
    case xC:
    case XC:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${s}.`);
}
typeof __THREE_DEVTOOLS__ < "u" &&
  __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: Af } }));
typeof window < "u" &&
  (window.__THREE__
    ? console.warn("WARNING: Multiple instances of Three.js being imported.")
    : (window.__THREE__ = Af));
function Io() {
  let s = null,
    A = !1,
    e = null,
    t = null;
  function n(a, g) {
    (e(a, g), (t = s.requestAnimationFrame(n)));
  }
  return {
    start: function () {
      A !== !0 && e !== null && ((t = s.requestAnimationFrame(n)), (A = !0));
    },
    stop: function () {
      (s.cancelAnimationFrame(t), (A = !1));
    },
    setAnimationLoop: function (a) {
      e = a;
    },
    setContext: function (a) {
      s = a;
    },
  };
}
function Sw(s) {
  const A = new WeakMap();
  function e(i, r) {
    const f = i.array,
      I = i.usage,
      C = f.byteLength,
      o = s.createBuffer();
    (s.bindBuffer(r, o), s.bufferData(r, f, I), i.onUploadCallback());
    let c;
    if (f instanceof Float32Array) c = s.FLOAT;
    else if (typeof Float16Array < "u" && f instanceof Float16Array) c = s.HALF_FLOAT;
    else if (f instanceof Uint16Array) i.isFloat16BufferAttribute ? (c = s.HALF_FLOAT) : (c = s.UNSIGNED_SHORT);
    else if (f instanceof Int16Array) c = s.SHORT;
    else if (f instanceof Uint32Array) c = s.UNSIGNED_INT;
    else if (f instanceof Int32Array) c = s.INT;
    else if (f instanceof Int8Array) c = s.BYTE;
    else if (f instanceof Uint8Array) c = s.UNSIGNED_BYTE;
    else if (f instanceof Uint8ClampedArray) c = s.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + f);
    return { buffer: o, type: c, bytesPerElement: f.BYTES_PER_ELEMENT, version: i.version, size: C };
  }
  function t(i, r, f) {
    const I = r.array,
      C = r.updateRanges;
    if ((s.bindBuffer(f, i), C.length === 0)) s.bufferSubData(f, 0, I);
    else {
      C.sort((c, l) => c.start - l.start);
      let o = 0;
      for (let c = 1; c < C.length; c++) {
        const l = C[o],
          v = C[c];
        v.start <= l.start + l.count + 1
          ? (l.count = Math.max(l.count, v.start + v.count - l.start))
          : (++o, (C[o] = v));
      }
      C.length = o + 1;
      for (let c = 0, l = C.length; c < l; c++) {
        const v = C[c];
        s.bufferSubData(f, v.start * I.BYTES_PER_ELEMENT, I, v.start, v.count);
      }
      r.clearUpdateRanges();
    }
    r.onUploadCallback();
  }
  function n(i) {
    return (i.isInterleavedBufferAttribute && (i = i.data), A.get(i));
  }
  function a(i) {
    i.isInterleavedBufferAttribute && (i = i.data);
    const r = A.get(i);
    r && (s.deleteBuffer(r.buffer), A.delete(i));
  }
  function g(i, r) {
    if ((i.isInterleavedBufferAttribute && (i = i.data), i.isGLBufferAttribute)) {
      const I = A.get(i);
      (!I || I.version < i.version) &&
        A.set(i, { buffer: i.buffer, type: i.type, bytesPerElement: i.elementSize, version: i.version });
      return;
    }
    const f = A.get(i);
    if (f === void 0) A.set(i, e(i, r));
    else if (f.version < i.version) {
      if (f.size !== i.array.byteLength)
        throw new Error(
          "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
        );
      (t(f.buffer, i, r), (f.version = i.version));
    }
  }
  return { get: n, remove: a, update: g };
}
var xw = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
  Xw = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
  Ww = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
  Vw = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  Zw = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
  Jw = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
  Tw = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
  Gw = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
  Ow = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,
  Fw = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
  Yw = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
  Hw = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
  jw = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
  qw = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
  Rw = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
  Uw = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
  Kw = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
  _w = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
  $w = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
  Al = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,
  el = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,
  tl = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,
  nl = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,
  sl = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
  al = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,
  gl = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,
  il = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
  rl = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
  fl = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
  Il = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
  Cl = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
  ol = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
  cl = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,
  Bl = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,
  wl = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
  ll = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
  dl = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
  vl = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
  Dl = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
  pl = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
  ul = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
  zl = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
  El = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
  Ml = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
  Pl = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
  bl = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,
  Ql = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,
  hl = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
  ml = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
  yl = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
  kl = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
  Nl = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
  Ll = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
  Sl = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
  xl = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  Xl = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
  Wl = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
  Vl = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  Zl = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  Jl = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
  Tl = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
  Gl = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
  Ol = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
  Fl = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  Yl = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
  Hl = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
  jl = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
  ql = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
  Rl = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  Ul = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
  Kl = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  _l = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
  $l = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
  Ad = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  ed = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  td = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,
  nd = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
  sd = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
  ad = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
  gd = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
  id = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
  rd = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
  fd = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,
  Id = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
  Cd = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
  od = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
  cd = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
  Bd = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
  wd = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
  ld = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,
  dd = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
  vd = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
  Dd = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
  pd = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
  ud = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
  zd = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
  Ed = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
  Md = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
  Pd = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
  bd = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
  Qd = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
  hd = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
  md = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
  yd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  kd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  Nd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
  Ld = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Sd = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
  xd = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Xd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  Wd = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Vd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  Zd = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Jd = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
  Td = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
  Gd = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
  Od = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,
  Fd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
  Yd = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Hd = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  jd = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  qd = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
  Rd = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Ud = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  Kd = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  _d = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
  $d = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  A8 = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
  e8 = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
  t8 = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  n8 = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  s8 = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
  a8 = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  g8 = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  i8 = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  r8 = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
  f8 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  I8 = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  C8 = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  o8 = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  c8 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  YA = {
    alphahash_fragment: xw,
    alphahash_pars_fragment: Xw,
    alphamap_fragment: Ww,
    alphamap_pars_fragment: Vw,
    alphatest_fragment: Zw,
    alphatest_pars_fragment: Jw,
    aomap_fragment: Tw,
    aomap_pars_fragment: Gw,
    batching_pars_vertex: Ow,
    batching_vertex: Fw,
    begin_vertex: Yw,
    beginnormal_vertex: Hw,
    bsdfs: jw,
    iridescence_fragment: qw,
    bumpmap_pars_fragment: Rw,
    clipping_planes_fragment: Uw,
    clipping_planes_pars_fragment: Kw,
    clipping_planes_pars_vertex: _w,
    clipping_planes_vertex: $w,
    color_fragment: Al,
    color_pars_fragment: el,
    color_pars_vertex: tl,
    color_vertex: nl,
    common: sl,
    cube_uv_reflection_fragment: al,
    defaultnormal_vertex: gl,
    displacementmap_pars_vertex: il,
    displacementmap_vertex: rl,
    emissivemap_fragment: fl,
    emissivemap_pars_fragment: Il,
    colorspace_fragment: Cl,
    colorspace_pars_fragment: ol,
    envmap_fragment: cl,
    envmap_common_pars_fragment: Bl,
    envmap_pars_fragment: wl,
    envmap_pars_vertex: ll,
    envmap_physical_pars_fragment: Ql,
    envmap_vertex: dl,
    fog_vertex: vl,
    fog_pars_vertex: Dl,
    fog_fragment: pl,
    fog_pars_fragment: ul,
    gradientmap_pars_fragment: zl,
    lightmap_pars_fragment: El,
    lights_lambert_fragment: Ml,
    lights_lambert_pars_fragment: Pl,
    lights_pars_begin: bl,
    lights_toon_fragment: hl,
    lights_toon_pars_fragment: ml,
    lights_phong_fragment: yl,
    lights_phong_pars_fragment: kl,
    lights_physical_fragment: Nl,
    lights_physical_pars_fragment: Ll,
    lights_fragment_begin: Sl,
    lights_fragment_maps: xl,
    lights_fragment_end: Xl,
    logdepthbuf_fragment: Wl,
    logdepthbuf_pars_fragment: Vl,
    logdepthbuf_pars_vertex: Zl,
    logdepthbuf_vertex: Jl,
    map_fragment: Tl,
    map_pars_fragment: Gl,
    map_particle_fragment: Ol,
    map_particle_pars_fragment: Fl,
    metalnessmap_fragment: Yl,
    metalnessmap_pars_fragment: Hl,
    morphinstance_vertex: jl,
    morphcolor_vertex: ql,
    morphnormal_vertex: Rl,
    morphtarget_pars_vertex: Ul,
    morphtarget_vertex: Kl,
    normal_fragment_begin: _l,
    normal_fragment_maps: $l,
    normal_pars_fragment: Ad,
    normal_pars_vertex: ed,
    normal_vertex: td,
    normalmap_pars_fragment: nd,
    clearcoat_normal_fragment_begin: sd,
    clearcoat_normal_fragment_maps: ad,
    clearcoat_pars_fragment: gd,
    iridescence_pars_fragment: id,
    opaque_fragment: rd,
    packing: fd,
    premultiplied_alpha_fragment: Id,
    project_vertex: Cd,
    dithering_fragment: od,
    dithering_pars_fragment: cd,
    roughnessmap_fragment: Bd,
    roughnessmap_pars_fragment: wd,
    shadowmap_pars_fragment: ld,
    shadowmap_pars_vertex: dd,
    shadowmap_vertex: vd,
    shadowmask_pars_fragment: Dd,
    skinbase_vertex: pd,
    skinning_pars_vertex: ud,
    skinning_vertex: zd,
    skinnormal_vertex: Ed,
    specularmap_fragment: Md,
    specularmap_pars_fragment: Pd,
    tonemapping_fragment: bd,
    tonemapping_pars_fragment: Qd,
    transmission_fragment: hd,
    transmission_pars_fragment: md,
    uv_pars_fragment: yd,
    uv_pars_vertex: kd,
    uv_vertex: Nd,
    worldpos_vertex: Ld,
    background_vert: Sd,
    background_frag: xd,
    backgroundCube_vert: Xd,
    backgroundCube_frag: Wd,
    cube_vert: Vd,
    cube_frag: Zd,
    depth_vert: Jd,
    depth_frag: Td,
    distanceRGBA_vert: Gd,
    distanceRGBA_frag: Od,
    equirect_vert: Fd,
    equirect_frag: Yd,
    linedashed_vert: Hd,
    linedashed_frag: jd,
    meshbasic_vert: qd,
    meshbasic_frag: Rd,
    meshlambert_vert: Ud,
    meshlambert_frag: Kd,
    meshmatcap_vert: _d,
    meshmatcap_frag: $d,
    meshnormal_vert: A8,
    meshnormal_frag: e8,
    meshphong_vert: t8,
    meshphong_frag: n8,
    meshphysical_vert: s8,
    meshphysical_frag: a8,
    meshtoon_vert: g8,
    meshtoon_frag: i8,
    points_vert: r8,
    points_frag: f8,
    shadow_vert: I8,
    shadow_frag: C8,
    sprite_vert: o8,
    sprite_frag: c8,
  },
  IA = {
    common: {
      diffuse: { value: new hA(16777215) },
      opacity: { value: 1 },
      map: { value: null },
      mapTransform: { value: new FA() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new FA() },
      alphaTest: { value: 0 },
    },
    specularmap: { specularMap: { value: null }, specularMapTransform: { value: new FA() } },
    envmap: {
      envMap: { value: null },
      envMapRotation: { value: new FA() },
      flipEnvMap: { value: -1 },
      reflectivity: { value: 1 },
      ior: { value: 1.5 },
      refractionRatio: { value: 0.98 },
    },
    aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new FA() } },
    lightmap: {
      lightMap: { value: null },
      lightMapIntensity: { value: 1 },
      lightMapTransform: { value: new FA() },
    },
    bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new FA() }, bumpScale: { value: 1 } },
    normalmap: {
      normalMap: { value: null },
      normalMapTransform: { value: new FA() },
      normalScale: { value: new GA(1, 1) },
    },
    displacementmap: {
      displacementMap: { value: null },
      displacementMapTransform: { value: new FA() },
      displacementScale: { value: 1 },
      displacementBias: { value: 0 },
    },
    emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new FA() } },
    metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new FA() } },
    roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new FA() } },
    gradientmap: { gradientMap: { value: null } },
    fog: {
      fogDensity: { value: 25e-5 },
      fogNear: { value: 1 },
      fogFar: { value: 2e3 },
      fogColor: { value: new hA(16777215) },
    },
    lights: {
      ambientLightColor: { value: [] },
      lightProbe: { value: [] },
      directionalLights: { value: [], properties: { direction: {}, color: {} } },
      directionalLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      directionalShadowMap: { value: [] },
      directionalShadowMatrix: { value: [] },
      spotLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          direction: {},
          distance: {},
          coneCos: {},
          penumbraCos: {},
          decay: {},
        },
      },
      spotLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      spotLightMap: { value: [] },
      spotShadowMap: { value: [] },
      spotLightMatrix: { value: [] },
      pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } },
      pointLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {},
        },
      },
      pointShadowMap: { value: [] },
      pointShadowMatrix: { value: [] },
      hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } },
      rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } },
      ltc_1: { value: null },
      ltc_2: { value: null },
    },
    points: {
      diffuse: { value: new hA(16777215) },
      opacity: { value: 1 },
      size: { value: 1 },
      scale: { value: 1 },
      map: { value: null },
      alphaMap: { value: null },
      alphaMapTransform: { value: new FA() },
      alphaTest: { value: 0 },
      uvTransform: { value: new FA() },
    },
    sprite: {
      diffuse: { value: new hA(16777215) },
      opacity: { value: 1 },
      center: { value: new GA(0.5, 0.5) },
      rotation: { value: 0 },
      map: { value: null },
      mapTransform: { value: new FA() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new FA() },
      alphaTest: { value: 0 },
    },
  },
  Vt = {
    basic: {
      uniforms: Oe([IA.common, IA.specularmap, IA.envmap, IA.aomap, IA.lightmap, IA.fog]),
      vertexShader: YA.meshbasic_vert,
      fragmentShader: YA.meshbasic_frag,
    },
    lambert: {
      uniforms: Oe([
        IA.common,
        IA.specularmap,
        IA.envmap,
        IA.aomap,
        IA.lightmap,
        IA.emissivemap,
        IA.bumpmap,
        IA.normalmap,
        IA.displacementmap,
        IA.fog,
        IA.lights,
        { emissive: { value: new hA(0) } },
      ]),
      vertexShader: YA.meshlambert_vert,
      fragmentShader: YA.meshlambert_frag,
    },
    phong: {
      uniforms: Oe([
        IA.common,
        IA.specularmap,
        IA.envmap,
        IA.aomap,
        IA.lightmap,
        IA.emissivemap,
        IA.bumpmap,
        IA.normalmap,
        IA.displacementmap,
        IA.fog,
        IA.lights,
        { emissive: { value: new hA(0) }, specular: { value: new hA(1118481) }, shininess: { value: 30 } },
      ]),
      vertexShader: YA.meshphong_vert,
      fragmentShader: YA.meshphong_frag,
    },
    standard: {
      uniforms: Oe([
        IA.common,
        IA.envmap,
        IA.aomap,
        IA.lightmap,
        IA.emissivemap,
        IA.bumpmap,
        IA.normalmap,
        IA.displacementmap,
        IA.roughnessmap,
        IA.metalnessmap,
        IA.fog,
        IA.lights,
        {
          emissive: { value: new hA(0) },
          roughness: { value: 1 },
          metalness: { value: 0 },
          envMapIntensity: { value: 1 },
        },
      ]),
      vertexShader: YA.meshphysical_vert,
      fragmentShader: YA.meshphysical_frag,
    },
    toon: {
      uniforms: Oe([
        IA.common,
        IA.aomap,
        IA.lightmap,
        IA.emissivemap,
        IA.bumpmap,
        IA.normalmap,
        IA.displacementmap,
        IA.gradientmap,
        IA.fog,
        IA.lights,
        { emissive: { value: new hA(0) } },
      ]),
      vertexShader: YA.meshtoon_vert,
      fragmentShader: YA.meshtoon_frag,
    },
    matcap: {
      uniforms: Oe([IA.common, IA.bumpmap, IA.normalmap, IA.displacementmap, IA.fog, { matcap: { value: null } }]),
      vertexShader: YA.meshmatcap_vert,
      fragmentShader: YA.meshmatcap_frag,
    },
    points: { uniforms: Oe([IA.points, IA.fog]), vertexShader: YA.points_vert, fragmentShader: YA.points_frag },
    dashed: {
      uniforms: Oe([IA.common, IA.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]),
      vertexShader: YA.linedashed_vert,
      fragmentShader: YA.linedashed_frag,
    },
    depth: {
      uniforms: Oe([IA.common, IA.displacementmap]),
      vertexShader: YA.depth_vert,
      fragmentShader: YA.depth_frag,
    },
    normal: {
      uniforms: Oe([IA.common, IA.bumpmap, IA.normalmap, IA.displacementmap, { opacity: { value: 1 } }]),
      vertexShader: YA.meshnormal_vert,
      fragmentShader: YA.meshnormal_frag,
    },
    sprite: { uniforms: Oe([IA.sprite, IA.fog]), vertexShader: YA.sprite_vert, fragmentShader: YA.sprite_frag },
    background: {
      uniforms: { uvTransform: { value: new FA() }, t2D: { value: null }, backgroundIntensity: { value: 1 } },
      vertexShader: YA.background_vert,
      fragmentShader: YA.background_frag,
    },
    backgroundCube: {
      uniforms: {
        envMap: { value: null },
        flipEnvMap: { value: -1 },
        backgroundBlurriness: { value: 0 },
        backgroundIntensity: { value: 1 },
        backgroundRotation: { value: new FA() },
      },
      vertexShader: YA.backgroundCube_vert,
      fragmentShader: YA.backgroundCube_frag,
    },
    cube: {
      uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } },
      vertexShader: YA.cube_vert,
      fragmentShader: YA.cube_frag,
    },
    equirect: {
      uniforms: { tEquirect: { value: null } },
      vertexShader: YA.equirect_vert,
      fragmentShader: YA.equirect_frag,
    },
    distanceRGBA: {
      uniforms: Oe([
        IA.common,
        IA.displacementmap,
        { referencePosition: { value: new W() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } },
      ]),
      vertexShader: YA.distanceRGBA_vert,
      fragmentShader: YA.distanceRGBA_frag,
    },
    shadow: {
      uniforms: Oe([IA.lights, IA.fog, { color: { value: new hA(0) }, opacity: { value: 1 } }]),
      vertexShader: YA.shadow_vert,
      fragmentShader: YA.shadow_frag,
    },
  };
Vt.physical = {
  uniforms: Oe([
    Vt.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: new FA() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: new FA() },
      clearcoatNormalScale: { value: new GA(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: new FA() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: new FA() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: new FA() },
      sheen: { value: 0 },
      sheenColor: { value: new hA(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: new FA() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: new FA() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: new FA() },
      transmissionSamplerSize: { value: new GA() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: new FA() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: new hA(0) },
      specularColor: { value: new hA(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: new FA() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: new FA() },
      anisotropyVector: { value: new GA() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: new FA() },
    },
  ]),
  vertexShader: YA.meshphysical_vert,
  fragmentShader: YA.meshphysical_frag,
};
const dg = { r: 0, b: 0, g: 0 },
  xn = new kt(),
  B8 = new OA();
function w8(s, A, e, t, n, a, g) {
  const i = new hA(0);
  let r = a === !0 ? 0 : 1,
    f,
    I,
    C = null,
    o = 0,
    c = null;
  function l(p) {
    let d = p.isScene === !0 ? p.background : null;
    return (d && d.isTexture && (d = (p.backgroundBlurriness > 0 ? e : A).get(d)), d);
  }
  function v(p) {
    let d = !1;
    const M = l(p);
    M === null ? B(i, r) : M && M.isColor && (B(M, 1), (d = !0));
    const Q = s.xr.getEnvironmentBlendMode();
    (Q === "additive"
      ? t.buffers.color.setClear(0, 0, 0, 1, g)
      : Q === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, g),
      (s.autoClear || d) &&
        (t.buffers.depth.setTest(!0),
        t.buffers.depth.setMask(!0),
        t.buffers.color.setMask(!0),
        s.clear(s.autoClearColor, s.autoClearDepth, s.autoClearStencil)));
  }
  function w(p, d) {
    const M = l(d);
    M && (M.isCubeTexture || M.mapping === Rg)
      ? (I === void 0 &&
          ((I = new le(
            new hn(1, 1, 1),
            new Dt({
              name: "BackgroundCubeMaterial",
              uniforms: Xs(Vt.backgroundCube.uniforms),
              vertexShader: Vt.backgroundCube.vertexShader,
              fragmentShader: Vt.backgroundCube.fragmentShader,
              side: Ye,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          I.geometry.deleteAttribute("normal"),
          I.geometry.deleteAttribute("uv"),
          (I.onBeforeRender = function (Q, m, N) {
            this.matrixWorld.copyPosition(N.matrixWorld);
          }),
          Object.defineProperty(I.material, "envMap", {
            get: function () {
              return this.uniforms.envMap.value;
            },
          }),
          n.update(I)),
        xn.copy(d.backgroundRotation),
        (xn.x *= -1),
        (xn.y *= -1),
        (xn.z *= -1),
        M.isCubeTexture && M.isRenderTargetTexture === !1 && ((xn.y *= -1), (xn.z *= -1)),
        (I.material.uniforms.envMap.value = M),
        (I.material.uniforms.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === !1 ? -1 : 1),
        (I.material.uniforms.backgroundBlurriness.value = d.backgroundBlurriness),
        (I.material.uniforms.backgroundIntensity.value = d.backgroundIntensity),
        I.material.uniforms.backgroundRotation.value.setFromMatrix4(B8.makeRotationFromEuler(xn)),
        (I.material.toneMapped = KA.getTransfer(M.colorSpace) !== ge),
        (C !== M || o !== M.version || c !== s.toneMapping) &&
          ((I.material.needsUpdate = !0), (C = M), (o = M.version), (c = s.toneMapping)),
        I.layers.enableAll(),
        p.unshift(I, I.geometry, I.material, 0, 0, null))
      : M &&
        M.isTexture &&
        (f === void 0 &&
          ((f = new le(
            new it(2, 2),
            new Dt({
              name: "BackgroundMaterial",
              uniforms: Xs(Vt.background.uniforms),
              vertexShader: Vt.background.vertexShader,
              fragmentShader: Vt.background.fragmentShader,
              side: gn,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          f.geometry.deleteAttribute("normal"),
          Object.defineProperty(f.material, "map", {
            get: function () {
              return this.uniforms.t2D.value;
            },
          }),
          n.update(f)),
        (f.material.uniforms.t2D.value = M),
        (f.material.uniforms.backgroundIntensity.value = d.backgroundIntensity),
        (f.material.toneMapped = KA.getTransfer(M.colorSpace) !== ge),
        M.matrixAutoUpdate === !0 && M.updateMatrix(),
        f.material.uniforms.uvTransform.value.copy(M.matrix),
        (C !== M || o !== M.version || c !== s.toneMapping) &&
          ((f.material.needsUpdate = !0), (C = M), (o = M.version), (c = s.toneMapping)),
        f.layers.enableAll(),
        p.unshift(f, f.geometry, f.material, 0, 0, null));
  }
  function B(p, d) {
    (p.getRGB(dg, qC(s)), t.buffers.color.setClear(dg.r, dg.g, dg.b, d, g));
  }
  function z() {
    (I !== void 0 && (I.geometry.dispose(), I.material.dispose(), (I = void 0)),
      f !== void 0 && (f.geometry.dispose(), f.material.dispose(), (f = void 0)));
  }
  return {
    getClearColor: function () {
      return i;
    },
    setClearColor: function (p, d = 1) {
      (i.set(p), (r = d), B(i, r));
    },
    getClearAlpha: function () {
      return r;
    },
    setClearAlpha: function (p) {
      ((r = p), B(i, r));
    },
    render: v,
    addToRenderList: w,
    dispose: z,
  };
}
function l8(s, A) {
  const e = s.getParameter(s.MAX_VERTEX_ATTRIBS),
    t = {},
    n = o(null);
  let a = n,
    g = !1;
  function i(E, h, S, X, J) {
    let y = !1;
    const V = C(X, S, h);
    (a !== V && ((a = V), f(a.object)),
      (y = c(E, X, S, J)),
      y && l(E, X, S, J),
      J !== null && A.update(J, s.ELEMENT_ARRAY_BUFFER),
      (y || g) && ((g = !1), d(E, h, S, X), J !== null && s.bindBuffer(s.ELEMENT_ARRAY_BUFFER, A.get(J).buffer)));
  }
  function r() {
    return s.createVertexArray();
  }
  function f(E) {
    return s.bindVertexArray(E);
  }
  function I(E) {
    return s.deleteVertexArray(E);
  }
  function C(E, h, S) {
    const X = S.wireframe === !0;
    let J = t[E.id];
    J === void 0 && ((J = {}), (t[E.id] = J));
    let y = J[h.id];
    y === void 0 && ((y = {}), (J[h.id] = y));
    let V = y[X];
    return (V === void 0 && ((V = o(r())), (y[X] = V)), V);
  }
  function o(E) {
    const h = [],
      S = [],
      X = [];
    for (let J = 0; J < e; J++) ((h[J] = 0), (S[J] = 0), (X[J] = 0));
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: h,
      enabledAttributes: S,
      attributeDivisors: X,
      object: E,
      attributes: {},
      index: null,
    };
  }
  function c(E, h, S, X) {
    const J = a.attributes,
      y = h.attributes;
    let V = 0;
    const R = S.getAttributes();
    for (const F in R)
      if (R[F].location >= 0) {
        const $ = J[F];
        let AA = y[F];
        if (
          (AA === void 0 &&
            (F === "instanceMatrix" && E.instanceMatrix && (AA = E.instanceMatrix),
            F === "instanceColor" && E.instanceColor && (AA = E.instanceColor)),
          $ === void 0 || $.attribute !== AA || (AA && $.data !== AA.data))
        )
          return !0;
        V++;
      }
    return a.attributesNum !== V || a.index !== X;
  }
  function l(E, h, S, X) {
    const J = {},
      y = h.attributes;
    let V = 0;
    const R = S.getAttributes();
    for (const F in R)
      if (R[F].location >= 0) {
        let $ = y[F];
        $ === void 0 &&
          (F === "instanceMatrix" && E.instanceMatrix && ($ = E.instanceMatrix),
          F === "instanceColor" && E.instanceColor && ($ = E.instanceColor));
        const AA = {};
        ((AA.attribute = $), $ && $.data && (AA.data = $.data), (J[F] = AA), V++);
      }
    ((a.attributes = J), (a.attributesNum = V), (a.index = X));
  }
  function v() {
    const E = a.newAttributes;
    for (let h = 0, S = E.length; h < S; h++) E[h] = 0;
  }
  function w(E) {
    B(E, 0);
  }
  function B(E, h) {
    const S = a.newAttributes,
      X = a.enabledAttributes,
      J = a.attributeDivisors;
    ((S[E] = 1),
      X[E] === 0 && (s.enableVertexAttribArray(E), (X[E] = 1)),
      J[E] !== h && (s.vertexAttribDivisor(E, h), (J[E] = h)));
  }
  function z() {
    const E = a.newAttributes,
      h = a.enabledAttributes;
    for (let S = 0, X = h.length; S < X; S++) h[S] !== E[S] && (s.disableVertexAttribArray(S), (h[S] = 0));
  }
  function p(E, h, S, X, J, y, V) {
    V === !0 ? s.vertexAttribIPointer(E, h, S, J, y) : s.vertexAttribPointer(E, h, S, X, J, y);
  }
  function d(E, h, S, X) {
    v();
    const J = X.attributes,
      y = S.getAttributes(),
      V = h.defaultAttributeValues;
    for (const R in y) {
      const F = y[R];
      if (F.location >= 0) {
        let O = J[R];
        if (
          (O === void 0 &&
            (R === "instanceMatrix" && E.instanceMatrix && (O = E.instanceMatrix),
            R === "instanceColor" && E.instanceColor && (O = E.instanceColor)),
          O !== void 0)
        ) {
          const $ = O.normalized,
            AA = O.itemSize,
            oA = A.get(O);
          if (oA === void 0) continue;
          const fA = oA.buffer,
            QA = oA.type,
            NA = oA.bytesPerElement,
            U = QA === s.INT || QA === s.UNSIGNED_INT || O.gpuType === tf;
          if (O.isInterleavedBufferAttribute) {
            const eA = O.data,
              dA = eA.stride,
              xA = O.offset;
            if (eA.isInstancedInterleavedBuffer) {
              for (let PA = 0; PA < F.locationSize; PA++) B(F.location + PA, eA.meshPerAttribute);
              E.isInstancedMesh !== !0 &&
                X._maxInstanceCount === void 0 &&
                (X._maxInstanceCount = eA.meshPerAttribute * eA.count);
            } else for (let PA = 0; PA < F.locationSize; PA++) w(F.location + PA);
            s.bindBuffer(s.ARRAY_BUFFER, fA);
            for (let PA = 0; PA < F.locationSize; PA++)
              p(F.location + PA, AA / F.locationSize, QA, $, dA * NA, (xA + (AA / F.locationSize) * PA) * NA, U);
          } else {
            if (O.isInstancedBufferAttribute) {
              for (let eA = 0; eA < F.locationSize; eA++) B(F.location + eA, O.meshPerAttribute);
              E.isInstancedMesh !== !0 &&
                X._maxInstanceCount === void 0 &&
                (X._maxInstanceCount = O.meshPerAttribute * O.count);
            } else for (let eA = 0; eA < F.locationSize; eA++) w(F.location + eA);
            s.bindBuffer(s.ARRAY_BUFFER, fA);
            for (let eA = 0; eA < F.locationSize; eA++)
              p(F.location + eA, AA / F.locationSize, QA, $, AA * NA, (AA / F.locationSize) * eA * NA, U);
          }
        } else if (V !== void 0) {
          const $ = V[R];
          if ($ !== void 0)
            switch ($.length) {
              case 2:
                s.vertexAttrib2fv(F.location, $);
                break;
              case 3:
                s.vertexAttrib3fv(F.location, $);
                break;
              case 4:
                s.vertexAttrib4fv(F.location, $);
                break;
              default:
                s.vertexAttrib1fv(F.location, $);
            }
        }
      }
    }
    z();
  }
  function M() {
    N();
    for (const E in t) {
      const h = t[E];
      for (const S in h) {
        const X = h[S];
        for (const J in X) (I(X[J].object), delete X[J]);
        delete h[S];
      }
      delete t[E];
    }
  }
  function Q(E) {
    if (t[E.id] === void 0) return;
    const h = t[E.id];
    for (const S in h) {
      const X = h[S];
      for (const J in X) (I(X[J].object), delete X[J]);
      delete h[S];
    }
    delete t[E.id];
  }
  function m(E) {
    for (const h in t) {
      const S = t[h];
      if (S[E.id] === void 0) continue;
      const X = S[E.id];
      for (const J in X) (I(X[J].object), delete X[J]);
      delete S[E.id];
    }
  }
  function N() {
    (P(), (g = !0), a !== n && ((a = n), f(a.object)));
  }
  function P() {
    ((n.geometry = null), (n.program = null), (n.wireframe = !1));
  }
  return {
    setup: i,
    reset: N,
    resetDefaultState: P,
    dispose: M,
    releaseStatesOfGeometry: Q,
    releaseStatesOfProgram: m,
    initAttributes: v,
    enableAttribute: w,
    disableUnusedAttributes: z,
  };
}
function d8(s, A, e) {
  let t;
  function n(f) {
    t = f;
  }
  function a(f, I) {
    (s.drawArrays(t, f, I), e.update(I, t, 1));
  }
  function g(f, I, C) {
    C !== 0 && (s.drawArraysInstanced(t, f, I, C), e.update(I, t, C));
  }
  function i(f, I, C) {
    if (C === 0) return;
    A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t, f, 0, I, 0, C);
    let c = 0;
    for (let l = 0; l < C; l++) c += I[l];
    e.update(c, t, 1);
  }
  function r(f, I, C, o) {
    if (C === 0) return;
    const c = A.get("WEBGL_multi_draw");
    if (c === null) for (let l = 0; l < f.length; l++) g(f[l], I[l], o[l]);
    else {
      c.multiDrawArraysInstancedWEBGL(t, f, 0, I, 0, o, 0, C);
      let l = 0;
      for (let v = 0; v < C; v++) l += I[v] * o[v];
      e.update(l, t, 1);
    }
  }
  ((this.setMode = n),
    (this.render = a),
    (this.renderInstances = g),
    (this.renderMultiDraw = i),
    (this.renderMultiDrawInstances = r));
}
function v8(s, A, e, t) {
  let n;
  function a() {
    if (n !== void 0) return n;
    if (A.has("EXT_texture_filter_anisotropic") === !0) {
      const m = A.get("EXT_texture_filter_anisotropic");
      n = s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else n = 0;
    return n;
  }
  function g(m) {
    return !(m !== wt && t.convert(m) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function i(m) {
    const N = m === Un && (A.has("EXT_color_buffer_half_float") || A.has("EXT_color_buffer_float"));
    return !(m !== yt && t.convert(m) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE) && m !== Qt && !N);
  }
  function r(m) {
    if (m === "highp") {
      if (
        s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.HIGH_FLOAT).precision > 0 &&
        s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.HIGH_FLOAT).precision > 0
      )
        return "highp";
      m = "mediump";
    }
    return m === "mediump" &&
      s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.MEDIUM_FLOAT).precision > 0 &&
      s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.MEDIUM_FLOAT).precision > 0
      ? "mediump"
      : "lowp";
  }
  let f = e.precision !== void 0 ? e.precision : "highp";
  const I = r(f);
  I !== f && (console.warn("THREE.WebGLRenderer:", f, "not supported, using", I, "instead."), (f = I));
  const C = e.logarithmicDepthBuffer === !0,
    o = e.reversedDepthBuffer === !0 && A.has("EXT_clip_control"),
    c = s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),
    l = s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    v = s.getParameter(s.MAX_TEXTURE_SIZE),
    w = s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),
    B = s.getParameter(s.MAX_VERTEX_ATTRIBS),
    z = s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),
    p = s.getParameter(s.MAX_VARYING_VECTORS),
    d = s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),
    M = l > 0,
    Q = s.getParameter(s.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: a,
    getMaxPrecision: r,
    textureFormatReadable: g,
    textureTypeReadable: i,
    precision: f,
    logarithmicDepthBuffer: C,
    reversedDepthBuffer: o,
    maxTextures: c,
    maxVertexTextures: l,
    maxTextureSize: v,
    maxCubemapSize: w,
    maxAttributes: B,
    maxVertexUniforms: z,
    maxVaryings: p,
    maxFragmentUniforms: d,
    vertexTextures: M,
    maxSamples: Q,
  };
}
function D8(s) {
  const A = this;
  let e = null,
    t = 0,
    n = !1,
    a = !1;
  const g = new Vn(),
    i = new FA(),
    r = { value: null, needsUpdate: !1 };
  ((this.uniform = r),
    (this.numPlanes = 0),
    (this.numIntersection = 0),
    (this.init = function (C, o) {
      const c = C.length !== 0 || o || t !== 0 || n;
      return ((n = o), (t = C.length), c);
    }),
    (this.beginShadows = function () {
      ((a = !0), I(null));
    }),
    (this.endShadows = function () {
      a = !1;
    }),
    (this.setGlobalState = function (C, o) {
      e = I(C, o, 0);
    }),
    (this.setState = function (C, o, c) {
      const l = C.clippingPlanes,
        v = C.clipIntersection,
        w = C.clipShadows,
        B = s.get(C);
      if (!n || l === null || l.length === 0 || (a && !w)) a ? I(null) : f();
      else {
        const z = a ? 0 : t,
          p = z * 4;
        let d = B.clippingState || null;
        ((r.value = d), (d = I(l, o, p, c)));
        for (let M = 0; M !== p; ++M) d[M] = e[M];
        ((B.clippingState = d), (this.numIntersection = v ? this.numPlanes : 0), (this.numPlanes += z));
      }
    }));
  function f() {
    (r.value !== e && ((r.value = e), (r.needsUpdate = t > 0)), (A.numPlanes = t), (A.numIntersection = 0));
  }
  function I(C, o, c, l) {
    const v = C !== null ? C.length : 0;
    let w = null;
    if (v !== 0) {
      if (((w = r.value), l !== !0 || w === null)) {
        const B = c + v * 4,
          z = o.matrixWorldInverse;
        (i.getNormalMatrix(z), (w === null || w.length < B) && (w = new Float32Array(B)));
        for (let p = 0, d = c; p !== v; ++p, d += 4)
          (g.copy(C[p]).applyMatrix4(z, i), g.normal.toArray(w, d), (w[d + 3] = g.constant));
      }
      ((r.value = w), (r.needsUpdate = !0));
    }
    return ((A.numPlanes = v), (A.numIntersection = 0), w);
  }
}
function p8(s) {
  let A = new WeakMap();
  function e(g, i) {
    return (i === fr ? (g.mapping = Ls) : i === Ir && (g.mapping = Ss), g);
  }
  function t(g) {
    if (g && g.isTexture) {
      const i = g.mapping;
      if (i === fr || i === Ir)
        if (A.has(g)) {
          const r = A.get(g).texture;
          return e(r, g.mapping);
        } else {
          const r = g.image;
          if (r && r.height > 0) {
            const f = new ZB(r.height);
            return (
              f.fromEquirectangularTexture(s, g),
              A.set(g, f),
              g.addEventListener("dispose", n),
              e(f.texture, g.mapping)
            );
          } else return null;
        }
    }
    return g;
  }
  function n(g) {
    const i = g.target;
    i.removeEventListener("dispose", n);
    const r = A.get(i);
    r !== void 0 && (A.delete(i), r.dispose());
  }
  function a() {
    A = new WeakMap();
  }
  return { get: t, dispose: a };
}
const Es = 4,
  ZI = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582],
  Gn = 20,
  Ti = new Ai(),
  JI = new hA();
let Gi = null,
  Oi = 0,
  Fi = 0,
  Yi = !1;
const Zn = (1 + Math.sqrt(5)) / 2,
  ps = 1 / Zn,
  TI = [
    new W(-Zn, ps, 0),
    new W(Zn, ps, 0),
    new W(-ps, 0, Zn),
    new W(ps, 0, Zn),
    new W(0, Zn, -ps),
    new W(0, Zn, ps),
    new W(-1, 1, -1),
    new W(1, 1, -1),
    new W(-1, 1, 1),
    new W(1, 1, 1),
  ],
  u8 = new W();
class GI {
  constructor(A) {
    ((this._renderer = A),
      (this._pingPongRenderTarget = null),
      (this._lodMax = 0),
      (this._cubeSize = 0),
      (this._lodPlanes = []),
      (this._sizeLods = []),
      (this._sigmas = []),
      (this._blurMaterial = null),
      (this._cubemapMaterial = null),
      (this._equirectMaterial = null),
      this._compileMaterial(this._blurMaterial));
  }
  fromScene(A, e = 0, t = 0.1, n = 100, a = {}) {
    const { size: g = 256, position: i = u8 } = a;
    ((Gi = this._renderer.getRenderTarget()),
      (Oi = this._renderer.getActiveCubeFace()),
      (Fi = this._renderer.getActiveMipmapLevel()),
      (Yi = this._renderer.xr.enabled),
      (this._renderer.xr.enabled = !1),
      this._setSize(g));
    const r = this._allocateTargets();
    return (
      (r.depthBuffer = !0),
      this._sceneToCubeUV(A, t, n, r, i),
      e > 0 && this._blur(r, 0, 0, e),
      this._applyPMREM(r),
      this._cleanup(r),
      r
    );
  }
  fromEquirectangular(A, e = null) {
    return this._fromTexture(A, e);
  }
  fromCubemap(A, e = null) {
    return this._fromTexture(A, e);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null &&
      ((this._cubemapMaterial = YI()), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null &&
      ((this._equirectMaterial = FI()), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    (this._dispose(),
      this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
      this._equirectMaterial !== null && this._equirectMaterial.dispose());
  }
  _setSize(A) {
    ((this._lodMax = Math.floor(Math.log2(A))), (this._cubeSize = Math.pow(2, this._lodMax)));
  }
  _dispose() {
    (this._blurMaterial !== null && this._blurMaterial.dispose(),
      this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose());
    for (let A = 0; A < this._lodPlanes.length; A++) this._lodPlanes[A].dispose();
  }
  _cleanup(A) {
    (this._renderer.setRenderTarget(Gi, Oi, Fi),
      (this._renderer.xr.enabled = Yi),
      (A.scissorTest = !1),
      vg(A, 0, 0, A.width, A.height));
  }
  _fromTexture(A, e) {
    (A.mapping === Ls || A.mapping === Ss
      ? this._setSize(A.image.length === 0 ? 16 : A.image[0].width || A.image[0].image.width)
      : this._setSize(A.image.width / 4),
      (Gi = this._renderer.getRenderTarget()),
      (Oi = this._renderer.getActiveCubeFace()),
      (Fi = this._renderer.getActiveMipmapLevel()),
      (Yi = this._renderer.xr.enabled),
      (this._renderer.xr.enabled = !1));
    const t = e || this._allocateTargets();
    return (this._textureToCubeUV(A, t), this._applyPMREM(t), this._cleanup(t), t);
  }
  _allocateTargets() {
    const A = 3 * Math.max(this._cubeSize, 112),
      e = 4 * this._cubeSize,
      t = {
        magFilter: me,
        minFilter: me,
        generateMipmaps: !1,
        type: Un,
        format: wt,
        colorSpace: qe,
        depthBuffer: !1,
      },
      n = OI(A, e, t);
    if (
      this._pingPongRenderTarget === null ||
      this._pingPongRenderTarget.width !== A ||
      this._pingPongRenderTarget.height !== e
    ) {
      (this._pingPongRenderTarget !== null && this._dispose(), (this._pingPongRenderTarget = OI(A, e, t)));
      const { _lodMax: a } = this;
      (({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = z8(a)),
        (this._blurMaterial = E8(a, A, e)));
    }
    return n;
  }
  _compileMaterial(A) {
    const e = new le(this._lodPlanes[0], A);
    this._renderer.compile(e, Ti);
  }
  _sceneToCubeUV(A, e, t, n, a) {
    const r = new Xe(90, 1, e, t),
      f = [1, -1, 1, 1, 1, 1],
      I = [1, 1, 1, -1, -1, -1],
      C = this._renderer,
      o = C.autoClear,
      c = C.toneMapping;
    (C.getClearColor(JI),
      (C.toneMapping = un),
      (C.autoClear = !1),
      C.state.buffers.depth.getReversed() && (C.setRenderTarget(n), C.clearDepth(), C.setRenderTarget(null)));
    const v = new Ve({ name: "PMREM.Background", side: Ye, depthWrite: !1, depthTest: !1 }),
      w = new le(new hn(), v);
    let B = !1;
    const z = A.background;
    z ? z.isColor && (v.color.copy(z), (A.background = null), (B = !0)) : (v.color.copy(JI), (B = !0));
    for (let p = 0; p < 6; p++) {
      const d = p % 3;
      d === 0
        ? (r.up.set(0, f[p], 0), r.position.set(a.x, a.y, a.z), r.lookAt(a.x + I[p], a.y, a.z))
        : d === 1
          ? (r.up.set(0, 0, f[p]), r.position.set(a.x, a.y, a.z), r.lookAt(a.x, a.y + I[p], a.z))
          : (r.up.set(0, f[p], 0), r.position.set(a.x, a.y, a.z), r.lookAt(a.x, a.y, a.z + I[p]));
      const M = this._cubeSize;
      (vg(n, d * M, p > 2 ? M : 0, M, M), C.setRenderTarget(n), B && C.render(w, r), C.render(A, r));
    }
    (w.geometry.dispose(), w.material.dispose(), (C.toneMapping = c), (C.autoClear = o), (A.background = z));
  }
  _textureToCubeUV(A, e) {
    const t = this._renderer,
      n = A.mapping === Ls || A.mapping === Ss;
    n
      ? (this._cubemapMaterial === null && (this._cubemapMaterial = YI()),
        (this._cubemapMaterial.uniforms.flipEnvMap.value = A.isRenderTargetTexture === !1 ? -1 : 1))
      : this._equirectMaterial === null && (this._equirectMaterial = FI());
    const a = n ? this._cubemapMaterial : this._equirectMaterial,
      g = new le(this._lodPlanes[0], a),
      i = a.uniforms;
    i.envMap.value = A;
    const r = this._cubeSize;
    (vg(e, 0, 0, 3 * r, 2 * r), t.setRenderTarget(e), t.render(g, Ti));
  }
  _applyPMREM(A) {
    const e = this._renderer,
      t = e.autoClear;
    e.autoClear = !1;
    const n = this._lodPlanes.length;
    for (let a = 1; a < n; a++) {
      const g = Math.sqrt(this._sigmas[a] * this._sigmas[a] - this._sigmas[a - 1] * this._sigmas[a - 1]),
        i = TI[(n - a - 1) % TI.length];
      this._blur(A, a - 1, a, g, i);
    }
    e.autoClear = t;
  }
  _blur(A, e, t, n, a) {
    const g = this._pingPongRenderTarget;
    (this._halfBlur(A, g, e, t, n, "latitudinal", a), this._halfBlur(g, A, t, t, n, "longitudinal", a));
  }
  _halfBlur(A, e, t, n, a, g, i) {
    const r = this._renderer,
      f = this._blurMaterial;
    g !== "latitudinal" &&
      g !== "longitudinal" &&
      console.error("blur direction must be either latitudinal or longitudinal!");
    const I = 3,
      C = new le(this._lodPlanes[n], f),
      o = f.uniforms,
      c = this._sizeLods[t] - 1,
      l = isFinite(a) ? Math.PI / (2 * c) : (2 * Math.PI) / (2 * Gn - 1),
      v = a / l,
      w = isFinite(a) ? 1 + Math.floor(I * v) : Gn;
    w > Gn &&
      console.warn(
        `sigmaRadians, ${a}, is too large and will clip, as it requested ${w} samples when the maximum is set to ${Gn}`,
      );
    const B = [];
    let z = 0;
    for (let m = 0; m < Gn; ++m) {
      const N = m / v,
        P = Math.exp((-N * N) / 2);
      (B.push(P), m === 0 ? (z += P) : m < w && (z += 2 * P));
    }
    for (let m = 0; m < B.length; m++) B[m] = B[m] / z;
    ((o.envMap.value = A.texture),
      (o.samples.value = w),
      (o.weights.value = B),
      (o.latitudinal.value = g === "latitudinal"),
      i && (o.poleAxis.value = i));
    const { _lodMax: p } = this;
    ((o.dTheta.value = l), (o.mipInt.value = p - t));
    const d = this._sizeLods[n],
      M = 3 * d * (n > p - Es ? n - p + Es : 0),
      Q = 4 * (this._cubeSize - d);
    (vg(e, M, Q, 3 * d, 2 * d), r.setRenderTarget(e), r.render(C, Ti));
  }
}
function z8(s) {
  const A = [],
    e = [],
    t = [];
  let n = s;
  const a = s - Es + 1 + ZI.length;
  for (let g = 0; g < a; g++) {
    const i = Math.pow(2, n);
    e.push(i);
    let r = 1 / i;
    (g > s - Es ? (r = ZI[g - s + Es - 1]) : g === 0 && (r = 0), t.push(r));
    const f = 1 / (i - 2),
      I = -f,
      C = 1 + f,
      o = [I, I, C, I, C, C, I, I, C, C, I, C],
      c = 6,
      l = 6,
      v = 3,
      w = 2,
      B = 1,
      z = new Float32Array(v * l * c),
      p = new Float32Array(w * l * c),
      d = new Float32Array(B * l * c);
    for (let Q = 0; Q < c; Q++) {
      const m = ((Q % 3) * 2) / 3 - 1,
        N = Q > 2 ? 0 : -1,
        P = [m, N, 0, m + 2 / 3, N, 0, m + 2 / 3, N + 1, 0, m, N, 0, m + 2 / 3, N + 1, 0, m, N + 1, 0];
      (z.set(P, v * l * Q), p.set(o, w * l * Q));
      const E = [Q, Q, Q, Q, Q, Q];
      d.set(E, B * l * Q);
    }
    const M = new ke();
    (M.setAttribute("position", new Ee(z, v)),
      M.setAttribute("uv", new Ee(p, w)),
      M.setAttribute("faceIndex", new Ee(d, B)),
      A.push(M),
      n > Es && n--);
  }
  return { lodPlanes: A, sizeLods: e, sigmas: t };
}
function OI(s, A, e) {
  const t = new Gt(s, A, e);
  return ((t.texture.mapping = Rg), (t.texture.name = "PMREM.cubeUv"), (t.scissorTest = !0), t);
}
function vg(s, A, e, t, n) {
  (s.viewport.set(A, e, t, n), s.scissor.set(A, e, t, n));
}
function E8(s, A, e) {
  const t = new Float32Array(Gn),
    n = new W(0, 1, 0);
  return new Dt({
    name: "SphericalGaussianBlur",
    defines: { n: Gn, CUBEUV_TEXEL_WIDTH: 1 / A, CUBEUV_TEXEL_HEIGHT: 1 / e, CUBEUV_MAX_MIP: `${s}.0` },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: t },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: n },
    },
    vertexShader: zf(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
    blending: pn,
    depthTest: !1,
    depthWrite: !1,
  });
}
function FI() {
  return new Dt({
    name: "EquirectangularToCubeUV",
    uniforms: { envMap: { value: null } },
    vertexShader: zf(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
    blending: pn,
    depthTest: !1,
    depthWrite: !1,
  });
}
function YI() {
  return new Dt({
    name: "CubemapToCubeUV",
    uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
    vertexShader: zf(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
    blending: pn,
    depthTest: !1,
    depthWrite: !1,
  });
}
function zf() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
function M8(s) {
  let A = new WeakMap(),
    e = null;
  function t(i) {
    if (i && i.isTexture) {
      const r = i.mapping,
        f = r === fr || r === Ir,
        I = r === Ls || r === Ss;
      if (f || I) {
        let C = A.get(i);
        const o = C !== void 0 ? C.texture.pmremVersion : 0;
        if (i.isRenderTargetTexture && i.pmremVersion !== o)
          return (
            e === null && (e = new GI(s)),
            (C = f ? e.fromEquirectangular(i, C) : e.fromCubemap(i, C)),
            (C.texture.pmremVersion = i.pmremVersion),
            A.set(i, C),
            C.texture
          );
        if (C !== void 0) return C.texture;
        {
          const c = i.image;
          return (f && c && c.height > 0) || (I && c && n(c))
            ? (e === null && (e = new GI(s)),
              (C = f ? e.fromEquirectangular(i) : e.fromCubemap(i)),
              (C.texture.pmremVersion = i.pmremVersion),
              A.set(i, C),
              i.addEventListener("dispose", a),
              C.texture)
            : null;
        }
      }
    }
    return i;
  }
  function n(i) {
    let r = 0;
    const f = 6;
    for (let I = 0; I < f; I++) i[I] !== void 0 && r++;
    return r === f;
  }
  function a(i) {
    const r = i.target;
    r.removeEventListener("dispose", a);
    const f = A.get(r);
    f !== void 0 && (A.delete(r), f.dispose());
  }
  function g() {
    ((A = new WeakMap()), e !== null && (e.dispose(), (e = null)));
  }
  return { get: t, dispose: g };
}
function P8(s) {
  const A = {};
  function e(t) {
    if (A[t] !== void 0) return A[t];
    let n;
    switch (t) {
      case "WEBGL_depth_texture":
        n =
          s.getExtension("WEBGL_depth_texture") ||
          s.getExtension("MOZ_WEBGL_depth_texture") ||
          s.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        n =
          s.getExtension("EXT_texture_filter_anisotropic") ||
          s.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
          s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        n =
          s.getExtension("WEBGL_compressed_texture_s3tc") ||
          s.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
          s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        n =
          s.getExtension("WEBGL_compressed_texture_pvrtc") ||
          s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        n = s.getExtension(t);
    }
    return ((A[t] = n), n);
  }
  return {
    has: function (t) {
      return e(t) !== null;
    },
    init: function () {
      (e("EXT_color_buffer_float"),
        e("WEBGL_clip_cull_distance"),
        e("OES_texture_float_linear"),
        e("EXT_color_buffer_half_float"),
        e("WEBGL_multisampled_render_to_texture"),
        e("WEBGL_render_shared_exponent"));
    },
    get: function (t) {
      const n = e(t);
      return (n === null && ha("THREE.WebGLRenderer: " + t + " extension not supported."), n);
    },
  };
}
function b8(s, A, e, t) {
  const n = {},
    a = new WeakMap();
  function g(C) {
    const o = C.target;
    o.index !== null && A.remove(o.index);
    for (const l in o.attributes) A.remove(o.attributes[l]);
    (o.removeEventListener("dispose", g), delete n[o.id]);
    const c = a.get(o);
    (c && (A.remove(c), a.delete(o)),
      t.releaseStatesOfGeometry(o),
      o.isInstancedBufferGeometry === !0 && delete o._maxInstanceCount,
      e.memory.geometries--);
  }
  function i(C, o) {
    return (n[o.id] === !0 || (o.addEventListener("dispose", g), (n[o.id] = !0), e.memory.geometries++), o);
  }
  function r(C) {
    const o = C.attributes;
    for (const c in o) A.update(o[c], s.ARRAY_BUFFER);
  }
  function f(C) {
    const o = [],
      c = C.index,
      l = C.attributes.position;
    let v = 0;
    if (c !== null) {
      const z = c.array;
      v = c.version;
      for (let p = 0, d = z.length; p < d; p += 3) {
        const M = z[p + 0],
          Q = z[p + 1],
          m = z[p + 2];
        o.push(M, Q, Q, m, m, M);
      }
    } else if (l !== void 0) {
      const z = l.array;
      v = l.version;
      for (let p = 0, d = z.length / 3 - 1; p < d; p += 3) {
        const M = p + 0,
          Q = p + 1,
          m = p + 2;
        o.push(M, Q, Q, m, m, M);
      }
    } else return;
    const w = new (GC(o) ? jC : HC)(o, 1);
    w.version = v;
    const B = a.get(C);
    (B && A.remove(B), a.set(C, w));
  }
  function I(C) {
    const o = a.get(C);
    if (o) {
      const c = C.index;
      c !== null && o.version < c.version && f(C);
    } else f(C);
    return a.get(C);
  }
  return { get: i, update: r, getWireframeAttribute: I };
}
function Q8(s, A, e) {
  let t;
  function n(o) {
    t = o;
  }
  let a, g;
  function i(o) {
    ((a = o.type), (g = o.bytesPerElement));
  }
  function r(o, c) {
    (s.drawElements(t, c, a, o * g), e.update(c, t, 1));
  }
  function f(o, c, l) {
    l !== 0 && (s.drawElementsInstanced(t, c, a, o * g, l), e.update(c, t, l));
  }
  function I(o, c, l) {
    if (l === 0) return;
    A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t, c, 0, a, o, 0, l);
    let w = 0;
    for (let B = 0; B < l; B++) w += c[B];
    e.update(w, t, 1);
  }
  function C(o, c, l, v) {
    if (l === 0) return;
    const w = A.get("WEBGL_multi_draw");
    if (w === null) for (let B = 0; B < o.length; B++) f(o[B] / g, c[B], v[B]);
    else {
      w.multiDrawElementsInstancedWEBGL(t, c, 0, a, o, 0, v, 0, l);
      let B = 0;
      for (let z = 0; z < l; z++) B += c[z] * v[z];
      e.update(B, t, 1);
    }
  }
  ((this.setMode = n),
    (this.setIndex = i),
    (this.render = r),
    (this.renderInstances = f),
    (this.renderMultiDraw = I),
    (this.renderMultiDrawInstances = C));
}
function h8(s) {
  const A = { geometries: 0, textures: 0 },
    e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function t(a, g, i) {
    switch ((e.calls++, g)) {
      case s.TRIANGLES:
        e.triangles += i * (a / 3);
        break;
      case s.LINES:
        e.lines += i * (a / 2);
        break;
      case s.LINE_STRIP:
        e.lines += i * (a - 1);
        break;
      case s.LINE_LOOP:
        e.lines += i * a;
        break;
      case s.POINTS:
        e.points += i * a;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", g);
        break;
    }
  }
  function n() {
    ((e.calls = 0), (e.triangles = 0), (e.points = 0), (e.lines = 0));
  }
  return { memory: A, render: e, programs: null, autoReset: !0, reset: n, update: t };
}
function m8(s, A, e) {
  const t = new WeakMap(),
    n = new Ae();
  function a(g, i, r) {
    const f = g.morphTargetInfluences,
      I = i.morphAttributes.position || i.morphAttributes.normal || i.morphAttributes.color,
      C = I !== void 0 ? I.length : 0;
    let o = t.get(i);
    if (o === void 0 || o.count !== C) {
      let P = function () {
        (m.dispose(), t.delete(i), i.removeEventListener("dispose", P));
      };
      o !== void 0 && o.texture.dispose();
      const c = i.morphAttributes.position !== void 0,
        l = i.morphAttributes.normal !== void 0,
        v = i.morphAttributes.color !== void 0,
        w = i.morphAttributes.position || [],
        B = i.morphAttributes.normal || [],
        z = i.morphAttributes.color || [];
      let p = 0;
      (c === !0 && (p = 1), l === !0 && (p = 2), v === !0 && (p = 3));
      let d = i.attributes.position.count * p,
        M = 1;
      d > A.maxTextureSize && ((M = Math.ceil(d / A.maxTextureSize)), (d = A.maxTextureSize));
      const Q = new Float32Array(d * M * 4 * C),
        m = new OC(Q, d, M, C);
      ((m.type = Qt), (m.needsUpdate = !0));
      const N = p * 4;
      for (let E = 0; E < C; E++) {
        const h = w[E],
          S = B[E],
          X = z[E],
          J = d * M * 4 * E;
        for (let y = 0; y < h.count; y++) {
          const V = y * N;
          (c === !0 &&
            (n.fromBufferAttribute(h, y),
            (Q[J + V + 0] = n.x),
            (Q[J + V + 1] = n.y),
            (Q[J + V + 2] = n.z),
            (Q[J + V + 3] = 0)),
            l === !0 &&
              (n.fromBufferAttribute(S, y),
              (Q[J + V + 4] = n.x),
              (Q[J + V + 5] = n.y),
              (Q[J + V + 6] = n.z),
              (Q[J + V + 7] = 0)),
            v === !0 &&
              (n.fromBufferAttribute(X, y),
              (Q[J + V + 8] = n.x),
              (Q[J + V + 9] = n.y),
              (Q[J + V + 10] = n.z),
              (Q[J + V + 11] = X.itemSize === 4 ? n.w : 1)));
        }
      }
      ((o = { count: C, texture: m, size: new GA(d, M) }), t.set(i, o), i.addEventListener("dispose", P));
    }
    if (g.isInstancedMesh === !0 && g.morphTexture !== null)
      r.getUniforms().setValue(s, "morphTexture", g.morphTexture, e);
    else {
      let c = 0;
      for (let v = 0; v < f.length; v++) c += f[v];
      const l = i.morphTargetsRelative ? 1 : 1 - c;
      (r.getUniforms().setValue(s, "morphTargetBaseInfluence", l),
        r.getUniforms().setValue(s, "morphTargetInfluences", f));
    }
    (r.getUniforms().setValue(s, "morphTargetsTexture", o.texture, e),
      r.getUniforms().setValue(s, "morphTargetsTextureSize", o.size));
  }
  return { update: a };
}
function y8(s, A, e, t) {
  let n = new WeakMap();
  function a(r) {
    const f = t.render.frame,
      I = r.geometry,
      C = A.get(r, I);
    if (
      (n.get(C) !== f && (A.update(C), n.set(C, f)),
      r.isInstancedMesh &&
        (r.hasEventListener("dispose", i) === !1 && r.addEventListener("dispose", i),
        n.get(r) !== f &&
          (e.update(r.instanceMatrix, s.ARRAY_BUFFER),
          r.instanceColor !== null && e.update(r.instanceColor, s.ARRAY_BUFFER),
          n.set(r, f))),
      r.isSkinnedMesh)
    ) {
      const o = r.skeleton;
      n.get(o) !== f && (o.update(), n.set(o, f));
    }
    return C;
  }
  function g() {
    n = new WeakMap();
  }
  function i(r) {
    const f = r.target;
    (f.removeEventListener("dispose", i),
      e.remove(f.instanceMatrix),
      f.instanceColor !== null && e.remove(f.instanceColor));
  }
  return { update: a, dispose: g };
}
const Co = new pe(),
  HI = new so(1, 1),
  oo = new OC(),
  co = new zB(),
  Bo = new UC(),
  jI = [],
  qI = [],
  RI = new Float32Array(16),
  UI = new Float32Array(9),
  KI = new Float32Array(4);
function Hs(s, A, e) {
  const t = s[0];
  if (t <= 0 || t > 0) return s;
  const n = A * e;
  let a = jI[n];
  if ((a === void 0 && ((a = new Float32Array(n)), (jI[n] = a)), A !== 0)) {
    t.toArray(a, 0);
    for (let g = 1, i = 0; g !== A; ++g) ((i += e), s[g].toArray(a, i));
  }
  return a;
}
function Pe(s, A) {
  if (s.length !== A.length) return !1;
  for (let e = 0, t = s.length; e < t; e++) if (s[e] !== A[e]) return !1;
  return !0;
}
function be(s, A) {
  for (let e = 0, t = A.length; e < t; e++) s[e] = A[e];
}
function ei(s, A) {
  let e = qI[A];
  e === void 0 && ((e = new Int32Array(A)), (qI[A] = e));
  for (let t = 0; t !== A; ++t) e[t] = s.allocateTextureUnit();
  return e;
}
function k8(s, A) {
  const e = this.cache;
  e[0] !== A && (s.uniform1f(this.addr, A), (e[0] = A));
}
function N8(s, A) {
  const e = this.cache;
  if (A.x !== void 0)
    (e[0] !== A.x || e[1] !== A.y) && (s.uniform2f(this.addr, A.x, A.y), (e[0] = A.x), (e[1] = A.y));
  else {
    if (Pe(e, A)) return;
    (s.uniform2fv(this.addr, A), be(e, A));
  }
}
function L8(s, A) {
  const e = this.cache;
  if (A.x !== void 0)
    (e[0] !== A.x || e[1] !== A.y || e[2] !== A.z) &&
      (s.uniform3f(this.addr, A.x, A.y, A.z), (e[0] = A.x), (e[1] = A.y), (e[2] = A.z));
  else if (A.r !== void 0)
    (e[0] !== A.r || e[1] !== A.g || e[2] !== A.b) &&
      (s.uniform3f(this.addr, A.r, A.g, A.b), (e[0] = A.r), (e[1] = A.g), (e[2] = A.b));
  else {
    if (Pe(e, A)) return;
    (s.uniform3fv(this.addr, A), be(e, A));
  }
}
function S8(s, A) {
  const e = this.cache;
  if (A.x !== void 0)
    (e[0] !== A.x || e[1] !== A.y || e[2] !== A.z || e[3] !== A.w) &&
      (s.uniform4f(this.addr, A.x, A.y, A.z, A.w), (e[0] = A.x), (e[1] = A.y), (e[2] = A.z), (e[3] = A.w));
  else {
    if (Pe(e, A)) return;
    (s.uniform4fv(this.addr, A), be(e, A));
  }
}
function x8(s, A) {
  const e = this.cache,
    t = A.elements;
  if (t === void 0) {
    if (Pe(e, A)) return;
    (s.uniformMatrix2fv(this.addr, !1, A), be(e, A));
  } else {
    if (Pe(e, t)) return;
    (KI.set(t), s.uniformMatrix2fv(this.addr, !1, KI), be(e, t));
  }
}
function X8(s, A) {
  const e = this.cache,
    t = A.elements;
  if (t === void 0) {
    if (Pe(e, A)) return;
    (s.uniformMatrix3fv(this.addr, !1, A), be(e, A));
  } else {
    if (Pe(e, t)) return;
    (UI.set(t), s.uniformMatrix3fv(this.addr, !1, UI), be(e, t));
  }
}
function W8(s, A) {
  const e = this.cache,
    t = A.elements;
  if (t === void 0) {
    if (Pe(e, A)) return;
    (s.uniformMatrix4fv(this.addr, !1, A), be(e, A));
  } else {
    if (Pe(e, t)) return;
    (RI.set(t), s.uniformMatrix4fv(this.addr, !1, RI), be(e, t));
  }
}
function V8(s, A) {
  const e = this.cache;
  e[0] !== A && (s.uniform1i(this.addr, A), (e[0] = A));
}
function Z8(s, A) {
  const e = this.cache;
  if (A.x !== void 0)
    (e[0] !== A.x || e[1] !== A.y) && (s.uniform2i(this.addr, A.x, A.y), (e[0] = A.x), (e[1] = A.y));
  else {
    if (Pe(e, A)) return;
    (s.uniform2iv(this.addr, A), be(e, A));
  }
}
function J8(s, A) {
  const e = this.cache;
  if (A.x !== void 0)
    (e[0] !== A.x || e[1] !== A.y || e[2] !== A.z) &&
      (s.uniform3i(this.addr, A.x, A.y, A.z), (e[0] = A.x), (e[1] = A.y), (e[2] = A.z));
  else {
    if (Pe(e, A)) return;
    (s.uniform3iv(this.addr, A), be(e, A));
  }
}
function T8(s, A) {
  const e = this.cache;
  if (A.x !== void 0)
    (e[0] !== A.x || e[1] !== A.y || e[2] !== A.z || e[3] !== A.w) &&
      (s.uniform4i(this.addr, A.x, A.y, A.z, A.w), (e[0] = A.x), (e[1] = A.y), (e[2] = A.z), (e[3] = A.w));
  else {
    if (Pe(e, A)) return;
    (s.uniform4iv(this.addr, A), be(e, A));
  }
}
function G8(s, A) {
  const e = this.cache;
  e[0] !== A && (s.uniform1ui(this.addr, A), (e[0] = A));
}
function O8(s, A) {
  const e = this.cache;
  if (A.x !== void 0)
    (e[0] !== A.x || e[1] !== A.y) && (s.uniform2ui(this.addr, A.x, A.y), (e[0] = A.x), (e[1] = A.y));
  else {
    if (Pe(e, A)) return;
    (s.uniform2uiv(this.addr, A), be(e, A));
  }
}
function F8(s, A) {
  const e = this.cache;
  if (A.x !== void 0)
    (e[0] !== A.x || e[1] !== A.y || e[2] !== A.z) &&
      (s.uniform3ui(this.addr, A.x, A.y, A.z), (e[0] = A.x), (e[1] = A.y), (e[2] = A.z));
  else {
    if (Pe(e, A)) return;
    (s.uniform3uiv(this.addr, A), be(e, A));
  }
}
function Y8(s, A) {
  const e = this.cache;
  if (A.x !== void 0)
    (e[0] !== A.x || e[1] !== A.y || e[2] !== A.z || e[3] !== A.w) &&
      (s.uniform4ui(this.addr, A.x, A.y, A.z, A.w), (e[0] = A.x), (e[1] = A.y), (e[2] = A.z), (e[3] = A.w));
  else {
    if (Pe(e, A)) return;
    (s.uniform4uiv(this.addr, A), be(e, A));
  }
}
function H8(s, A, e) {
  const t = this.cache,
    n = e.allocateTextureUnit();
  t[0] !== n && (s.uniform1i(this.addr, n), (t[0] = n));
  let a;
  (this.type === s.SAMPLER_2D_SHADOW ? ((HI.compareFunction = TC), (a = HI)) : (a = Co),
    e.setTexture2D(A || a, n));
}
function j8(s, A, e) {
  const t = this.cache,
    n = e.allocateTextureUnit();
  (t[0] !== n && (s.uniform1i(this.addr, n), (t[0] = n)), e.setTexture3D(A || co, n));
}
function q8(s, A, e) {
  const t = this.cache,
    n = e.allocateTextureUnit();
  (t[0] !== n && (s.uniform1i(this.addr, n), (t[0] = n)), e.setTextureCube(A || Bo, n));
}
function R8(s, A, e) {
  const t = this.cache,
    n = e.allocateTextureUnit();
  (t[0] !== n && (s.uniform1i(this.addr, n), (t[0] = n)), e.setTexture2DArray(A || oo, n));
}
function U8(s) {
  switch (s) {
    case 5126:
      return k8;
    case 35664:
      return N8;
    case 35665:
      return L8;
    case 35666:
      return S8;
    case 35674:
      return x8;
    case 35675:
      return X8;
    case 35676:
      return W8;
    case 5124:
    case 35670:
      return V8;
    case 35667:
    case 35671:
      return Z8;
    case 35668:
    case 35672:
      return J8;
    case 35669:
    case 35673:
      return T8;
    case 5125:
      return G8;
    case 36294:
      return O8;
    case 36295:
      return F8;
    case 36296:
      return Y8;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return H8;
    case 35679:
    case 36299:
    case 36307:
      return j8;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return q8;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return R8;
  }
}
function K8(s, A) {
  s.uniform1fv(this.addr, A);
}
function _8(s, A) {
  const e = Hs(A, this.size, 2);
  s.uniform2fv(this.addr, e);
}
function $8(s, A) {
  const e = Hs(A, this.size, 3);
  s.uniform3fv(this.addr, e);
}
function Av(s, A) {
  const e = Hs(A, this.size, 4);
  s.uniform4fv(this.addr, e);
}
function ev(s, A) {
  const e = Hs(A, this.size, 4);
  s.uniformMatrix2fv(this.addr, !1, e);
}
function tv(s, A) {
  const e = Hs(A, this.size, 9);
  s.uniformMatrix3fv(this.addr, !1, e);
}
function nv(s, A) {
  const e = Hs(A, this.size, 16);
  s.uniformMatrix4fv(this.addr, !1, e);
}
function sv(s, A) {
  s.uniform1iv(this.addr, A);
}
function av(s, A) {
  s.uniform2iv(this.addr, A);
}
function gv(s, A) {
  s.uniform3iv(this.addr, A);
}
function iv(s, A) {
  s.uniform4iv(this.addr, A);
}
function rv(s, A) {
  s.uniform1uiv(this.addr, A);
}
function fv(s, A) {
  s.uniform2uiv(this.addr, A);
}
function Iv(s, A) {
  s.uniform3uiv(this.addr, A);
}
function Cv(s, A) {
  s.uniform4uiv(this.addr, A);
}
function ov(s, A, e) {
  const t = this.cache,
    n = A.length,
    a = ei(e, n);
  Pe(t, a) || (s.uniform1iv(this.addr, a), be(t, a));
  for (let g = 0; g !== n; ++g) e.setTexture2D(A[g] || Co, a[g]);
}
function cv(s, A, e) {
  const t = this.cache,
    n = A.length,
    a = ei(e, n);
  Pe(t, a) || (s.uniform1iv(this.addr, a), be(t, a));
  for (let g = 0; g !== n; ++g) e.setTexture3D(A[g] || co, a[g]);
}
function Bv(s, A, e) {
  const t = this.cache,
    n = A.length,
    a = ei(e, n);
  Pe(t, a) || (s.uniform1iv(this.addr, a), be(t, a));
  for (let g = 0; g !== n; ++g) e.setTextureCube(A[g] || Bo, a[g]);
}
function wv(s, A, e) {
  const t = this.cache,
    n = A.length,
    a = ei(e, n);
  Pe(t, a) || (s.uniform1iv(this.addr, a), be(t, a));
  for (let g = 0; g !== n; ++g) e.setTexture2DArray(A[g] || oo, a[g]);
}
function lv(s) {
  switch (s) {
    case 5126:
      return K8;
    case 35664:
      return _8;
    case 35665:
      return $8;
    case 35666:
      return Av;
    case 35674:
      return ev;
    case 35675:
      return tv;
    case 35676:
      return nv;
    case 5124:
    case 35670:
      return sv;
    case 35667:
    case 35671:
      return av;
    case 35668:
    case 35672:
      return gv;
    case 35669:
    case 35673:
      return iv;
    case 5125:
      return rv;
    case 36294:
      return fv;
    case 36295:
      return Iv;
    case 36296:
      return Cv;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return ov;
    case 35679:
    case 36299:
    case 36307:
      return cv;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Bv;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return wv;
  }
}
class dv {
  constructor(A, e, t) {
    ((this.id = A), (this.addr = t), (this.cache = []), (this.type = e.type), (this.setValue = U8(e.type)));
  }
}
class vv {
  constructor(A, e, t) {
    ((this.id = A),
      (this.addr = t),
      (this.cache = []),
      (this.type = e.type),
      (this.size = e.size),
      (this.setValue = lv(e.type)));
  }
}
class Dv {
  constructor(A) {
    ((this.id = A), (this.seq = []), (this.map = {}));
  }
  setValue(A, e, t) {
    const n = this.seq;
    for (let a = 0, g = n.length; a !== g; ++a) {
      const i = n[a];
      i.setValue(A, e[i.id], t);
    }
  }
}
const Hi = /(\w+)(\])?(\[|\.)?/g;
function _I(s, A) {
  (s.seq.push(A), (s.map[A.id] = A));
}
function pv(s, A, e) {
  const t = s.name,
    n = t.length;
  for (Hi.lastIndex = 0; ;) {
    const a = Hi.exec(t),
      g = Hi.lastIndex;
    let i = a[1];
    const r = a[2] === "]",
      f = a[3];
    if ((r && (i = i | 0), f === void 0 || (f === "[" && g + 2 === n))) {
      _I(e, f === void 0 ? new dv(i, s, A) : new vv(i, s, A));
      break;
    } else {
      let C = e.map[i];
      (C === void 0 && ((C = new Dv(i)), _I(e, C)), (e = C));
    }
  }
}
class bg {
  constructor(A, e) {
    ((this.seq = []), (this.map = {}));
    const t = A.getProgramParameter(e, A.ACTIVE_UNIFORMS);
    for (let n = 0; n < t; ++n) {
      const a = A.getActiveUniform(e, n),
        g = A.getUniformLocation(e, a.name);
      pv(a, g, this);
    }
  }
  setValue(A, e, t, n) {
    const a = this.map[e];
    a !== void 0 && a.setValue(A, t, n);
  }
  setOptional(A, e, t) {
    const n = e[t];
    n !== void 0 && this.setValue(A, t, n);
  }
  static upload(A, e, t, n) {
    for (let a = 0, g = e.length; a !== g; ++a) {
      const i = e[a],
        r = t[i.id];
      r.needsUpdate !== !1 && i.setValue(A, r.value, n);
    }
  }
  static seqWithValue(A, e) {
    const t = [];
    for (let n = 0, a = A.length; n !== a; ++n) {
      const g = A[n];
      g.id in e && t.push(g);
    }
    return t;
  }
}
function $I(s, A, e) {
  const t = s.createShader(A);
  return (s.shaderSource(t, e), s.compileShader(t), t);
}
const uv = 37297;
let zv = 0;
function Ev(s, A) {
  const e = s.split(`
`),
    t = [],
    n = Math.max(A - 6, 0),
    a = Math.min(A + 6, e.length);
  for (let g = n; g < a; g++) {
    const i = g + 1;
    t.push(`${i === A ? ">" : " "} ${i}: ${e[g]}`);
  }
  return t.join(`
`);
}
const AC = new FA();
function Mv(s) {
  KA._getMatrix(AC, KA.workingColorSpace, s);
  const A = `mat3( ${AC.elements.map((e) => e.toFixed(4))} )`;
  switch (KA.getTransfer(s)) {
    case Wg:
      return [A, "LinearTransferOETF"];
    case ge:
      return [A, "sRGBTransferOETF"];
    default:
      return (console.warn("THREE.WebGLProgram: Unsupported color space: ", s), [A, "LinearTransferOETF"]);
  }
}
function eC(s, A, e) {
  const t = s.getShaderParameter(A, s.COMPILE_STATUS),
    a = (s.getShaderInfoLog(A) || "").trim();
  if (t && a === "") return "";
  const g = /ERROR: 0:(\d+)/.exec(a);
  if (g) {
    const i = parseInt(g[1]);
    return (
      e.toUpperCase() +
      `

` +
      a +
      `

` +
      Ev(s.getShaderSource(A), i)
    );
  } else return a;
}
function Pv(s, A) {
  const e = Mv(A);
  return [`vec4 ${s}( vec4 value ) {`, `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`, "}"].join(`
`);
}
function bv(s, A) {
  let e;
  switch (A) {
    case Nc:
      e = "Linear";
      break;
    case Lc:
      e = "Reinhard";
      break;
    case Sc:
      e = "Cineon";
      break;
    case xc:
      e = "ACESFilmic";
      break;
    case Wc:
      e = "AgX";
      break;
    case Vc:
      e = "Neutral";
      break;
    case Xc:
      e = "Custom";
      break;
    default:
      (console.warn("THREE.WebGLProgram: Unsupported toneMapping:", A), (e = "Linear"));
  }
  return "vec3 " + s + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
const Dg = new W();
function Qv() {
  KA.getLuminanceCoefficients(Dg);
  const s = Dg.x.toFixed(4),
    A = Dg.y.toFixed(4),
    e = Dg.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${s}, ${A}, ${e} );`,
    "	return dot( weights, rgb );",
    "}",
  ].join(`
`);
}
function hv(s) {
  return [
    s.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    s.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
  ].filter(oa).join(`
`);
}
function mv(s) {
  const A = [];
  for (const e in s) {
    const t = s[e];
    t !== !1 && A.push("#define " + e + " " + t);
  }
  return A.join(`
`);
}
function yv(s, A) {
  const e = {},
    t = s.getProgramParameter(A, s.ACTIVE_ATTRIBUTES);
  for (let n = 0; n < t; n++) {
    const a = s.getActiveAttrib(A, n),
      g = a.name;
    let i = 1;
    (a.type === s.FLOAT_MAT2 && (i = 2),
      a.type === s.FLOAT_MAT3 && (i = 3),
      a.type === s.FLOAT_MAT4 && (i = 4),
      (e[g] = { type: a.type, location: s.getAttribLocation(A, g), locationSize: i }));
  }
  return e;
}
function oa(s) {
  return s !== "";
}
function tC(s, A) {
  const e = A.numSpotLightShadows + A.numSpotLightMaps - A.numSpotLightShadowsWithMaps;
  return s
    .replace(/NUM_DIR_LIGHTS/g, A.numDirLights)
    .replace(/NUM_SPOT_LIGHTS/g, A.numSpotLights)
    .replace(/NUM_SPOT_LIGHT_MAPS/g, A.numSpotLightMaps)
    .replace(/NUM_SPOT_LIGHT_COORDS/g, e)
    .replace(/NUM_RECT_AREA_LIGHTS/g, A.numRectAreaLights)
    .replace(/NUM_POINT_LIGHTS/g, A.numPointLights)
    .replace(/NUM_HEMI_LIGHTS/g, A.numHemiLights)
    .replace(/NUM_DIR_LIGHT_SHADOWS/g, A.numDirLightShadows)
    .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, A.numSpotLightShadowsWithMaps)
    .replace(/NUM_SPOT_LIGHT_SHADOWS/g, A.numSpotLightShadows)
    .replace(/NUM_POINT_LIGHT_SHADOWS/g, A.numPointLightShadows);
}
function nC(s, A) {
  return s
    .replace(/NUM_CLIPPING_PLANES/g, A.numClippingPlanes)
    .replace(/UNION_CLIPPING_PLANES/g, A.numClippingPlanes - A.numClipIntersection);
}
const kv = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Or(s) {
  return s.replace(kv, Lv);
}
const Nv = new Map();
function Lv(s, A) {
  let e = YA[A];
  if (e === void 0) {
    const t = Nv.get(A);
    if (t !== void 0)
      ((e = YA[t]),
        console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', A, t));
    else throw new Error("Can not resolve #include <" + A + ">");
  }
  return Or(e);
}
const Sv =
  /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function sC(s) {
  return s.replace(Sv, xv);
}
function xv(s, A, e, t) {
  let n = "";
  for (let a = parseInt(A); a < parseInt(e); a++)
    n += t.replace(/\[\s*i\s*\]/g, "[ " + a + " ]").replace(/UNROLLED_LOOP_INDEX/g, a);
  return n;
}
function aC(s) {
  let A = `precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;
  return (
    s.precision === "highp"
      ? (A += `
#define HIGH_PRECISION`)
      : s.precision === "mediump"
        ? (A += `
#define MEDIUM_PRECISION`)
        : s.precision === "lowp" &&
          (A += `
#define LOW_PRECISION`),
    A
  );
}
function Xv(s) {
  let A = "SHADOWMAP_TYPE_BASIC";
  return (
    s.shadowMapType === yC
      ? (A = "SHADOWMAP_TYPE_PCF")
      : s.shadowMapType === Cc
        ? (A = "SHADOWMAP_TYPE_PCF_SOFT")
        : s.shadowMapType === Ut && (A = "SHADOWMAP_TYPE_VSM"),
    A
  );
}
function Wv(s) {
  let A = "ENVMAP_TYPE_CUBE";
  if (s.envMap)
    switch (s.envMapMode) {
      case Ls:
      case Ss:
        A = "ENVMAP_TYPE_CUBE";
        break;
      case Rg:
        A = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return A;
}
function Vv(s) {
  let A = "ENVMAP_MODE_REFLECTION";
  return (s.envMap && s.envMapMode === Ss && (A = "ENVMAP_MODE_REFRACTION"), A);
}
function Zv(s) {
  let A = "ENVMAP_BLENDING_NONE";
  if (s.envMap)
    switch (s.combine) {
      case ef:
        A = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case yc:
        A = "ENVMAP_BLENDING_MIX";
        break;
      case kc:
        A = "ENVMAP_BLENDING_ADD";
        break;
    }
  return A;
}
function Jv(s) {
  const A = s.envMapCubeUVHeight;
  if (A === null) return null;
  const e = Math.log2(A) - 2,
    t = 1 / A;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: t, maxMip: e };
}
function Tv(s, A, e, t) {
  const n = s.getContext(),
    a = e.defines;
  let g = e.vertexShader,
    i = e.fragmentShader;
  const r = Xv(e),
    f = Wv(e),
    I = Vv(e),
    C = Zv(e),
    o = Jv(e),
    c = hv(e),
    l = mv(a),
    v = n.createProgram();
  let w,
    B,
    z = e.glslVersion
      ? "#version " +
        e.glslVersion +
        `
`
      : "";
  (e.isRawShaderMaterial
    ? ((w = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, l].filter(oa).join(`
`)),
      w.length > 0 &&
        (w += `
`),
      (B = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, l].filter(oa).join(`
`)),
      B.length > 0 &&
        (B += `
`))
    : ((w = [
        aC(e),
        "#define SHADER_TYPE " + e.shaderType,
        "#define SHADER_NAME " + e.shaderName,
        l,
        e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
        e.batching ? "#define USE_BATCHING" : "",
        e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
        e.instancing ? "#define USE_INSTANCING" : "",
        e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
        e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
        e.useFog && e.fog ? "#define USE_FOG" : "",
        e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
        e.map ? "#define USE_MAP" : "",
        e.envMap ? "#define USE_ENVMAP" : "",
        e.envMap ? "#define " + I : "",
        e.lightMap ? "#define USE_LIGHTMAP" : "",
        e.aoMap ? "#define USE_AOMAP" : "",
        e.bumpMap ? "#define USE_BUMPMAP" : "",
        e.normalMap ? "#define USE_NORMALMAP" : "",
        e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
        e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        e.anisotropy ? "#define USE_ANISOTROPY" : "",
        e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        e.specularMap ? "#define USE_SPECULARMAP" : "",
        e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        e.metalnessMap ? "#define USE_METALNESSMAP" : "",
        e.alphaMap ? "#define USE_ALPHAMAP" : "",
        e.alphaHash ? "#define USE_ALPHAHASH" : "",
        e.transmission ? "#define USE_TRANSMISSION" : "",
        e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        e.mapUv ? "#define MAP_UV " + e.mapUv : "",
        e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
        e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
        e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
        e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
        e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
        e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
        e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "",
        e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
        e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
        e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "",
        e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
        e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "",
        e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "",
        e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "",
        e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "",
        e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "",
        e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "",
        e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
        e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "",
        e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "",
        e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "",
        e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
        e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
        e.vertexColors ? "#define USE_COLOR" : "",
        e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        e.vertexUv1s ? "#define USE_UV1" : "",
        e.vertexUv2s ? "#define USE_UV2" : "",
        e.vertexUv3s ? "#define USE_UV3" : "",
        e.pointsUvs ? "#define USE_POINTS_UV" : "",
        e.flatShading ? "#define FLAT_SHADED" : "",
        e.skinning ? "#define USE_SKINNING" : "",
        e.morphTargets ? "#define USE_MORPHTARGETS" : "",
        e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
        e.morphColors ? "#define USE_MORPHCOLORS" : "",
        e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "",
        e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "",
        e.doubleSided ? "#define DOUBLE_SIDED" : "",
        e.flipSided ? "#define FLIP_SIDED" : "",
        e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        e.shadowMapEnabled ? "#define " + r : "",
        e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
        e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
        e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
        "uniform mat4 modelMatrix;",
        "uniform mat4 modelViewMatrix;",
        "uniform mat4 projectionMatrix;",
        "uniform mat4 viewMatrix;",
        "uniform mat3 normalMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        "#ifdef USE_INSTANCING",
        "	attribute mat4 instanceMatrix;",
        "#endif",
        "#ifdef USE_INSTANCING_COLOR",
        "	attribute vec3 instanceColor;",
        "#endif",
        "#ifdef USE_INSTANCING_MORPH",
        "	uniform sampler2D morphTexture;",
        "#endif",
        "attribute vec3 position;",
        "attribute vec3 normal;",
        "attribute vec2 uv;",
        "#ifdef USE_UV1",
        "	attribute vec2 uv1;",
        "#endif",
        "#ifdef USE_UV2",
        "	attribute vec2 uv2;",
        "#endif",
        "#ifdef USE_UV3",
        "	attribute vec2 uv3;",
        "#endif",
        "#ifdef USE_TANGENT",
        "	attribute vec4 tangent;",
        "#endif",
        "#if defined( USE_COLOR_ALPHA )",
        "	attribute vec4 color;",
        "#elif defined( USE_COLOR )",
        "	attribute vec3 color;",
        "#endif",
        "#ifdef USE_SKINNING",
        "	attribute vec4 skinIndex;",
        "	attribute vec4 skinWeight;",
        "#endif",
        `
`,
      ].filter(oa).join(`
`)),
      (B = [
        aC(e),
        "#define SHADER_TYPE " + e.shaderType,
        "#define SHADER_NAME " + e.shaderName,
        l,
        e.useFog && e.fog ? "#define USE_FOG" : "",
        e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
        e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
        e.map ? "#define USE_MAP" : "",
        e.matcap ? "#define USE_MATCAP" : "",
        e.envMap ? "#define USE_ENVMAP" : "",
        e.envMap ? "#define " + f : "",
        e.envMap ? "#define " + I : "",
        e.envMap ? "#define " + C : "",
        o ? "#define CUBEUV_TEXEL_WIDTH " + o.texelWidth : "",
        o ? "#define CUBEUV_TEXEL_HEIGHT " + o.texelHeight : "",
        o ? "#define CUBEUV_MAX_MIP " + o.maxMip + ".0" : "",
        e.lightMap ? "#define USE_LIGHTMAP" : "",
        e.aoMap ? "#define USE_AOMAP" : "",
        e.bumpMap ? "#define USE_BUMPMAP" : "",
        e.normalMap ? "#define USE_NORMALMAP" : "",
        e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        e.anisotropy ? "#define USE_ANISOTROPY" : "",
        e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        e.clearcoat ? "#define USE_CLEARCOAT" : "",
        e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        e.dispersion ? "#define USE_DISPERSION" : "",
        e.iridescence ? "#define USE_IRIDESCENCE" : "",
        e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        e.specularMap ? "#define USE_SPECULARMAP" : "",
        e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        e.metalnessMap ? "#define USE_METALNESSMAP" : "",
        e.alphaMap ? "#define USE_ALPHAMAP" : "",
        e.alphaTest ? "#define USE_ALPHATEST" : "",
        e.alphaHash ? "#define USE_ALPHAHASH" : "",
        e.sheen ? "#define USE_SHEEN" : "",
        e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        e.transmission ? "#define USE_TRANSMISSION" : "",
        e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
        e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "",
        e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        e.vertexUv1s ? "#define USE_UV1" : "",
        e.vertexUv2s ? "#define USE_UV2" : "",
        e.vertexUv3s ? "#define USE_UV3" : "",
        e.pointsUvs ? "#define USE_POINTS_UV" : "",
        e.gradientMap ? "#define USE_GRADIENTMAP" : "",
        e.flatShading ? "#define FLAT_SHADED" : "",
        e.doubleSided ? "#define DOUBLE_SIDED" : "",
        e.flipSided ? "#define FLIP_SIDED" : "",
        e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        e.shadowMapEnabled ? "#define " + r : "",
        e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
        e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
        e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
        e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
        e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
        "uniform mat4 viewMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        e.toneMapping !== un ? "#define TONE_MAPPING" : "",
        e.toneMapping !== un ? YA.tonemapping_pars_fragment : "",
        e.toneMapping !== un ? bv("toneMapping", e.toneMapping) : "",
        e.dithering ? "#define DITHERING" : "",
        e.opaque ? "#define OPAQUE" : "",
        YA.colorspace_pars_fragment,
        Pv("linearToOutputTexel", e.outputColorSpace),
        Qv(),
        e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
        `
`,
      ].filter(oa).join(`
`))),
    (g = Or(g)),
    (g = tC(g, e)),
    (g = nC(g, e)),
    (i = Or(i)),
    (i = tC(i, e)),
    (i = nC(i, e)),
    (g = sC(g)),
    (i = sC(i)),
    e.isRawShaderMaterial !== !0 &&
      ((z = `#version 300 es
`),
      (w =
        [c, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) +
        `
` +
        w),
      (B =
        [
          "#define varying in",
          e.glslVersion === $f ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
          e.glslVersion === $f ? "" : "#define gl_FragColor pc_fragColor",
          "#define gl_FragDepthEXT gl_FragDepth",
          "#define texture2D texture",
          "#define textureCube texture",
          "#define texture2DProj textureProj",
          "#define texture2DLodEXT textureLod",
          "#define texture2DProjLodEXT textureProjLod",
          "#define textureCubeLodEXT textureLod",
          "#define texture2DGradEXT textureGrad",
          "#define texture2DProjGradEXT textureProjGrad",
          "#define textureCubeGradEXT textureGrad",
        ].join(`
`) +
        `
` +
        B)));
  const p = z + w + g,
    d = z + B + i,
    M = $I(n, n.VERTEX_SHADER, p),
    Q = $I(n, n.FRAGMENT_SHADER, d);
  (n.attachShader(v, M),
    n.attachShader(v, Q),
    e.index0AttributeName !== void 0
      ? n.bindAttribLocation(v, 0, e.index0AttributeName)
      : e.morphTargets === !0 && n.bindAttribLocation(v, 0, "position"),
    n.linkProgram(v));
  function m(h) {
    if (s.debug.checkShaderErrors) {
      const S = n.getProgramInfoLog(v) || "",
        X = n.getShaderInfoLog(M) || "",
        J = n.getShaderInfoLog(Q) || "",
        y = S.trim(),
        V = X.trim(),
        R = J.trim();
      let F = !0,
        O = !0;
      if (n.getProgramParameter(v, n.LINK_STATUS) === !1)
        if (((F = !1), typeof s.debug.onShaderError == "function")) s.debug.onShaderError(n, v, M, Q);
        else {
          const $ = eC(n, M, "vertex"),
            AA = eC(n, Q, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " +
              n.getError() +
              " - VALIDATE_STATUS " +
              n.getProgramParameter(v, n.VALIDATE_STATUS) +
              `

Material Name: ` +
              h.name +
              `
Material Type: ` +
              h.type +
              `

Program Info Log: ` +
              y +
              `
` +
              $ +
              `
` +
              AA,
          );
        }
      else
        y !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", y) : (V === "" || R === "") && (O = !1);
      O &&
        (h.diagnostics = {
          runnable: F,
          programLog: y,
          vertexShader: { log: V, prefix: w },
          fragmentShader: { log: R, prefix: B },
        });
    }
    (n.deleteShader(M), n.deleteShader(Q), (N = new bg(n, v)), (P = yv(n, v)));
  }
  let N;
  this.getUniforms = function () {
    return (N === void 0 && m(this), N);
  };
  let P;
  this.getAttributes = function () {
    return (P === void 0 && m(this), P);
  };
  let E = e.rendererExtensionParallelShaderCompile === !1;
  return (
    (this.isReady = function () {
      return (E === !1 && (E = n.getProgramParameter(v, uv)), E);
    }),
    (this.destroy = function () {
      (t.releaseStatesOfProgram(this), n.deleteProgram(v), (this.program = void 0));
    }),
    (this.type = e.shaderType),
    (this.name = e.shaderName),
    (this.id = zv++),
    (this.cacheKey = A),
    (this.usedTimes = 1),
    (this.program = v),
    (this.vertexShader = M),
    (this.fragmentShader = Q),
    this
  );
}
let Gv = 0;
class Ov {
  constructor() {
    ((this.shaderCache = new Map()), (this.materialCache = new Map()));
  }
  update(A) {
    const e = A.vertexShader,
      t = A.fragmentShader,
      n = this._getShaderStage(e),
      a = this._getShaderStage(t),
      g = this._getShaderCacheForMaterial(A);
    return (g.has(n) === !1 && (g.add(n), n.usedTimes++), g.has(a) === !1 && (g.add(a), a.usedTimes++), this);
  }
  remove(A) {
    const e = this.materialCache.get(A);
    for (const t of e) (t.usedTimes--, t.usedTimes === 0 && this.shaderCache.delete(t.code));
    return (this.materialCache.delete(A), this);
  }
  getVertexShaderID(A) {
    return this._getShaderStage(A.vertexShader).id;
  }
  getFragmentShaderID(A) {
    return this._getShaderStage(A.fragmentShader).id;
  }
  dispose() {
    (this.shaderCache.clear(), this.materialCache.clear());
  }
  _getShaderCacheForMaterial(A) {
    const e = this.materialCache;
    let t = e.get(A);
    return (t === void 0 && ((t = new Set()), e.set(A, t)), t);
  }
  _getShaderStage(A) {
    const e = this.shaderCache;
    let t = e.get(A);
    return (t === void 0 && ((t = new Fv(A)), e.set(A, t)), t);
  }
}
class Fv {
  constructor(A) {
    ((this.id = Gv++), (this.code = A), (this.usedTimes = 0));
  }
}
function Yv(s, A, e, t, n, a, g) {
  const i = new FC(),
    r = new Ov(),
    f = new Set(),
    I = [],
    C = n.logarithmicDepthBuffer,
    o = n.vertexTextures;
  let c = n.precision;
  const l = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite",
  };
  function v(P) {
    return (f.add(P), P === 0 ? "uv" : `uv${P}`);
  }
  function w(P, E, h, S, X) {
    const J = S.fog,
      y = X.geometry,
      V = P.isMeshStandardMaterial ? S.environment : null,
      R = (P.isMeshStandardMaterial ? e : A).get(P.envMap || V),
      F = R && R.mapping === Rg ? R.image.height : null,
      O = l[P.type];
    P.precision !== null &&
      ((c = n.getMaxPrecision(P.precision)),
      c !== P.precision &&
        console.warn("THREE.WebGLProgram.getParameters:", P.precision, "not supported, using", c, "instead."));
    const $ = y.morphAttributes.position || y.morphAttributes.normal || y.morphAttributes.color,
      AA = $ !== void 0 ? $.length : 0;
    let oA = 0;
    (y.morphAttributes.position !== void 0 && (oA = 1),
      y.morphAttributes.normal !== void 0 && (oA = 2),
      y.morphAttributes.color !== void 0 && (oA = 3));
    let fA, QA, NA, U;
    if (O) {
      const jA = Vt[O];
      ((fA = jA.vertexShader), (QA = jA.fragmentShader));
    } else
      ((fA = P.vertexShader),
        (QA = P.fragmentShader),
        r.update(P),
        (NA = r.getVertexShaderID(P)),
        (U = r.getFragmentShaderID(P)));
    const eA = s.getRenderTarget(),
      dA = s.state.buffers.depth.getReversed(),
      xA = X.isInstancedMesh === !0,
      PA = X.isBatchedMesh === !0,
      WA = !!P.map,
      Qe = !!P.matcap,
      k = !!R,
      UA = !!P.aoMap,
      ZA = !!P.lightMap,
      XA = !!P.bumpMap,
      pA = !!P.normalMap,
      fe = !!P.displacementMap,
      vA = !!P.emissiveMap,
      bA = !!P.metalnessMap,
      oe = !!P.roughnessMap,
      ce = P.anisotropy > 0,
      u = P.clearcoat > 0,
      D = P.dispersion > 0,
      Z = P.iridescence > 0,
      q = P.sheen > 0,
      K = P.transmission > 0,
      H = ce && !!P.anisotropyMap,
      BA = u && !!P.clearcoatMap,
      nA = u && !!P.clearcoatNormalMap,
      wA = u && !!P.clearcoatRoughnessMap,
      zA = Z && !!P.iridescenceMap,
      aA = Z && !!P.iridescenceThicknessMap,
      CA = q && !!P.sheenColorMap,
      LA = q && !!P.sheenRoughnessMap,
      EA = !!P.specularMap,
      gA = !!P.specularColorMap,
      mA = !!P.specularIntensityMap,
      x = K && !!P.transmissionMap,
      tA = K && !!P.thicknessMap,
      rA = !!P.gradientMap,
      lA = !!P.alphaMap,
      sA = P.alphaTest > 0,
      _ = !!P.alphaHash,
      uA = !!P.extensions;
    let yA = un;
    P.toneMapped && (eA === null || eA.isXRRenderTarget === !0) && (yA = s.toneMapping);
    const _A = {
      shaderID: O,
      shaderType: P.type,
      shaderName: P.name,
      vertexShader: fA,
      fragmentShader: QA,
      defines: P.defines,
      customVertexShaderID: NA,
      customFragmentShaderID: U,
      isRawShaderMaterial: P.isRawShaderMaterial === !0,
      glslVersion: P.glslVersion,
      precision: c,
      batching: PA,
      batchingColor: PA && X._colorsTexture !== null,
      instancing: xA,
      instancingColor: xA && X.instanceColor !== null,
      instancingMorph: xA && X.morphTexture !== null,
      supportsVertexTextures: o,
      outputColorSpace: eA === null ? s.outputColorSpace : eA.isXRRenderTarget === !0 ? eA.texture.colorSpace : qe,
      alphaToCoverage: !!P.alphaToCoverage,
      map: WA,
      matcap: Qe,
      envMap: k,
      envMapMode: k && R.mapping,
      envMapCubeUVHeight: F,
      aoMap: UA,
      lightMap: ZA,
      bumpMap: XA,
      normalMap: pA,
      displacementMap: o && fe,
      emissiveMap: vA,
      normalMapObjectSpace: pA && P.normalMapType === Fc,
      normalMapTangentSpace: pA && P.normalMapType === ff,
      metalnessMap: bA,
      roughnessMap: oe,
      anisotropy: ce,
      anisotropyMap: H,
      clearcoat: u,
      clearcoatMap: BA,
      clearcoatNormalMap: nA,
      clearcoatRoughnessMap: wA,
      dispersion: D,
      iridescence: Z,
      iridescenceMap: zA,
      iridescenceThicknessMap: aA,
      sheen: q,
      sheenColorMap: CA,
      sheenRoughnessMap: LA,
      specularMap: EA,
      specularColorMap: gA,
      specularIntensityMap: mA,
      transmission: K,
      transmissionMap: x,
      thicknessMap: tA,
      gradientMap: rA,
      opaque: P.transparent === !1 && P.blending === Hn && P.alphaToCoverage === !1,
      alphaMap: lA,
      alphaTest: sA,
      alphaHash: _,
      combine: P.combine,
      mapUv: WA && v(P.map.channel),
      aoMapUv: UA && v(P.aoMap.channel),
      lightMapUv: ZA && v(P.lightMap.channel),
      bumpMapUv: XA && v(P.bumpMap.channel),
      normalMapUv: pA && v(P.normalMap.channel),
      displacementMapUv: fe && v(P.displacementMap.channel),
      emissiveMapUv: vA && v(P.emissiveMap.channel),
      metalnessMapUv: bA && v(P.metalnessMap.channel),
      roughnessMapUv: oe && v(P.roughnessMap.channel),
      anisotropyMapUv: H && v(P.anisotropyMap.channel),
      clearcoatMapUv: BA && v(P.clearcoatMap.channel),
      clearcoatNormalMapUv: nA && v(P.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: wA && v(P.clearcoatRoughnessMap.channel),
      iridescenceMapUv: zA && v(P.iridescenceMap.channel),
      iridescenceThicknessMapUv: aA && v(P.iridescenceThicknessMap.channel),
      sheenColorMapUv: CA && v(P.sheenColorMap.channel),
      sheenRoughnessMapUv: LA && v(P.sheenRoughnessMap.channel),
      specularMapUv: EA && v(P.specularMap.channel),
      specularColorMapUv: gA && v(P.specularColorMap.channel),
      specularIntensityMapUv: mA && v(P.specularIntensityMap.channel),
      transmissionMapUv: x && v(P.transmissionMap.channel),
      thicknessMapUv: tA && v(P.thicknessMap.channel),
      alphaMapUv: lA && v(P.alphaMap.channel),
      vertexTangents: !!y.attributes.tangent && (pA || ce),
      vertexColors: P.vertexColors,
      vertexAlphas: P.vertexColors === !0 && !!y.attributes.color && y.attributes.color.itemSize === 4,
      pointsUvs: X.isPoints === !0 && !!y.attributes.uv && (WA || lA),
      fog: !!J,
      useFog: P.fog === !0,
      fogExp2: !!J && J.isFogExp2,
      flatShading: P.flatShading === !0 && P.wireframe === !1,
      sizeAttenuation: P.sizeAttenuation === !0,
      logarithmicDepthBuffer: C,
      reversedDepthBuffer: dA,
      skinning: X.isSkinnedMesh === !0,
      morphTargets: y.morphAttributes.position !== void 0,
      morphNormals: y.morphAttributes.normal !== void 0,
      morphColors: y.morphAttributes.color !== void 0,
      morphTargetsCount: AA,
      morphTextureStride: oA,
      numDirLights: E.directional.length,
      numPointLights: E.point.length,
      numSpotLights: E.spot.length,
      numSpotLightMaps: E.spotLightMap.length,
      numRectAreaLights: E.rectArea.length,
      numHemiLights: E.hemi.length,
      numDirLightShadows: E.directionalShadowMap.length,
      numPointLightShadows: E.pointShadowMap.length,
      numSpotLightShadows: E.spotShadowMap.length,
      numSpotLightShadowsWithMaps: E.numSpotLightShadowsWithMaps,
      numLightProbes: E.numLightProbes,
      numClippingPlanes: g.numPlanes,
      numClipIntersection: g.numIntersection,
      dithering: P.dithering,
      shadowMapEnabled: s.shadowMap.enabled && h.length > 0,
      shadowMapType: s.shadowMap.type,
      toneMapping: yA,
      decodeVideoTexture: WA && P.map.isVideoTexture === !0 && KA.getTransfer(P.map.colorSpace) === ge,
      decodeVideoTextureEmissive:
        vA && P.emissiveMap.isVideoTexture === !0 && KA.getTransfer(P.emissiveMap.colorSpace) === ge,
      premultipliedAlpha: P.premultipliedAlpha,
      doubleSided: P.side === ct,
      flipSided: P.side === Ye,
      useDepthPacking: P.depthPacking >= 0,
      depthPacking: P.depthPacking || 0,
      index0AttributeName: P.index0AttributeName,
      extensionClipCullDistance: uA && P.extensions.clipCullDistance === !0 && t.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: ((uA && P.extensions.multiDraw === !0) || PA) && t.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: P.customProgramCacheKey(),
    };
    return ((_A.vertexUv1s = f.has(1)), (_A.vertexUv2s = f.has(2)), (_A.vertexUv3s = f.has(3)), f.clear(), _A);
  }
  function B(P) {
    const E = [];
    if (
      (P.shaderID ? E.push(P.shaderID) : (E.push(P.customVertexShaderID), E.push(P.customFragmentShaderID)),
      P.defines !== void 0)
    )
      for (const h in P.defines) (E.push(h), E.push(P.defines[h]));
    return (
      P.isRawShaderMaterial === !1 && (z(E, P), p(E, P), E.push(s.outputColorSpace)),
      E.push(P.customProgramCacheKey),
      E.join()
    );
  }
  function z(P, E) {
    (P.push(E.precision),
      P.push(E.outputColorSpace),
      P.push(E.envMapMode),
      P.push(E.envMapCubeUVHeight),
      P.push(E.mapUv),
      P.push(E.alphaMapUv),
      P.push(E.lightMapUv),
      P.push(E.aoMapUv),
      P.push(E.bumpMapUv),
      P.push(E.normalMapUv),
      P.push(E.displacementMapUv),
      P.push(E.emissiveMapUv),
      P.push(E.metalnessMapUv),
      P.push(E.roughnessMapUv),
      P.push(E.anisotropyMapUv),
      P.push(E.clearcoatMapUv),
      P.push(E.clearcoatNormalMapUv),
      P.push(E.clearcoatRoughnessMapUv),
      P.push(E.iridescenceMapUv),
      P.push(E.iridescenceThicknessMapUv),
      P.push(E.sheenColorMapUv),
      P.push(E.sheenRoughnessMapUv),
      P.push(E.specularMapUv),
      P.push(E.specularColorMapUv),
      P.push(E.specularIntensityMapUv),
      P.push(E.transmissionMapUv),
      P.push(E.thicknessMapUv),
      P.push(E.combine),
      P.push(E.fogExp2),
      P.push(E.sizeAttenuation),
      P.push(E.morphTargetsCount),
      P.push(E.morphAttributeCount),
      P.push(E.numDirLights),
      P.push(E.numPointLights),
      P.push(E.numSpotLights),
      P.push(E.numSpotLightMaps),
      P.push(E.numHemiLights),
      P.push(E.numRectAreaLights),
      P.push(E.numDirLightShadows),
      P.push(E.numPointLightShadows),
      P.push(E.numSpotLightShadows),
      P.push(E.numSpotLightShadowsWithMaps),
      P.push(E.numLightProbes),
      P.push(E.shadowMapType),
      P.push(E.toneMapping),
      P.push(E.numClippingPlanes),
      P.push(E.numClipIntersection),
      P.push(E.depthPacking));
  }
  function p(P, E) {
    (i.disableAll(),
      E.supportsVertexTextures && i.enable(0),
      E.instancing && i.enable(1),
      E.instancingColor && i.enable(2),
      E.instancingMorph && i.enable(3),
      E.matcap && i.enable(4),
      E.envMap && i.enable(5),
      E.normalMapObjectSpace && i.enable(6),
      E.normalMapTangentSpace && i.enable(7),
      E.clearcoat && i.enable(8),
      E.iridescence && i.enable(9),
      E.alphaTest && i.enable(10),
      E.vertexColors && i.enable(11),
      E.vertexAlphas && i.enable(12),
      E.vertexUv1s && i.enable(13),
      E.vertexUv2s && i.enable(14),
      E.vertexUv3s && i.enable(15),
      E.vertexTangents && i.enable(16),
      E.anisotropy && i.enable(17),
      E.alphaHash && i.enable(18),
      E.batching && i.enable(19),
      E.dispersion && i.enable(20),
      E.batchingColor && i.enable(21),
      E.gradientMap && i.enable(22),
      P.push(i.mask),
      i.disableAll(),
      E.fog && i.enable(0),
      E.useFog && i.enable(1),
      E.flatShading && i.enable(2),
      E.logarithmicDepthBuffer && i.enable(3),
      E.reversedDepthBuffer && i.enable(4),
      E.skinning && i.enable(5),
      E.morphTargets && i.enable(6),
      E.morphNormals && i.enable(7),
      E.morphColors && i.enable(8),
      E.premultipliedAlpha && i.enable(9),
      E.shadowMapEnabled && i.enable(10),
      E.doubleSided && i.enable(11),
      E.flipSided && i.enable(12),
      E.useDepthPacking && i.enable(13),
      E.dithering && i.enable(14),
      E.transmission && i.enable(15),
      E.sheen && i.enable(16),
      E.opaque && i.enable(17),
      E.pointsUvs && i.enable(18),
      E.decodeVideoTexture && i.enable(19),
      E.decodeVideoTextureEmissive && i.enable(20),
      E.alphaToCoverage && i.enable(21),
      P.push(i.mask));
  }
  function d(P) {
    const E = l[P.type];
    let h;
    if (E) {
      const S = Vt[E];
      h = xB.clone(S.uniforms);
    } else h = P.uniforms;
    return h;
  }
  function M(P, E) {
    let h;
    for (let S = 0, X = I.length; S < X; S++) {
      const J = I[S];
      if (J.cacheKey === E) {
        ((h = J), ++h.usedTimes);
        break;
      }
    }
    return (h === void 0 && ((h = new Tv(s, E, P, a)), I.push(h)), h);
  }
  function Q(P) {
    if (--P.usedTimes === 0) {
      const E = I.indexOf(P);
      ((I[E] = I[I.length - 1]), I.pop(), P.destroy());
    }
  }
  function m(P) {
    r.remove(P);
  }
  function N() {
    r.dispose();
  }
  return {
    getParameters: w,
    getProgramCacheKey: B,
    getUniforms: d,
    acquireProgram: M,
    releaseProgram: Q,
    releaseShaderCache: m,
    programs: I,
    dispose: N,
  };
}
function Hv() {
  let s = new WeakMap();
  function A(g) {
    return s.has(g);
  }
  function e(g) {
    let i = s.get(g);
    return (i === void 0 && ((i = {}), s.set(g, i)), i);
  }
  function t(g) {
    s.delete(g);
  }
  function n(g, i, r) {
    s.get(g)[i] = r;
  }
  function a() {
    s = new WeakMap();
  }
  return { has: A, get: e, remove: t, update: n, dispose: a };
}
function jv(s, A) {
  return s.groupOrder !== A.groupOrder
    ? s.groupOrder - A.groupOrder
    : s.renderOrder !== A.renderOrder
      ? s.renderOrder - A.renderOrder
      : s.material.id !== A.material.id
        ? s.material.id - A.material.id
        : s.z !== A.z
          ? s.z - A.z
          : s.id - A.id;
}
function gC(s, A) {
  return s.groupOrder !== A.groupOrder
    ? s.groupOrder - A.groupOrder
    : s.renderOrder !== A.renderOrder
      ? s.renderOrder - A.renderOrder
      : s.z !== A.z
        ? A.z - s.z
        : s.id - A.id;
}
function iC() {
  const s = [];
  let A = 0;
  const e = [],
    t = [],
    n = [];
  function a() {
    ((A = 0), (e.length = 0), (t.length = 0), (n.length = 0));
  }
  function g(C, o, c, l, v, w) {
    let B = s[A];
    return (
      B === void 0
        ? ((B = {
            id: C.id,
            object: C,
            geometry: o,
            material: c,
            groupOrder: l,
            renderOrder: C.renderOrder,
            z: v,
            group: w,
          }),
          (s[A] = B))
        : ((B.id = C.id),
          (B.object = C),
          (B.geometry = o),
          (B.material = c),
          (B.groupOrder = l),
          (B.renderOrder = C.renderOrder),
          (B.z = v),
          (B.group = w)),
      A++,
      B
    );
  }
  function i(C, o, c, l, v, w) {
    const B = g(C, o, c, l, v, w);
    c.transmission > 0 ? t.push(B) : c.transparent === !0 ? n.push(B) : e.push(B);
  }
  function r(C, o, c, l, v, w) {
    const B = g(C, o, c, l, v, w);
    c.transmission > 0 ? t.unshift(B) : c.transparent === !0 ? n.unshift(B) : e.unshift(B);
  }
  function f(C, o) {
    (e.length > 1 && e.sort(C || jv), t.length > 1 && t.sort(o || gC), n.length > 1 && n.sort(o || gC));
  }
  function I() {
    for (let C = A, o = s.length; C < o; C++) {
      const c = s[C];
      if (c.id === null) break;
      ((c.id = null), (c.object = null), (c.geometry = null), (c.material = null), (c.group = null));
    }
  }
  return { opaque: e, transmissive: t, transparent: n, init: a, push: i, unshift: r, finish: I, sort: f };
}
function qv() {
  let s = new WeakMap();
  function A(t, n) {
    const a = s.get(t);
    let g;
    return (
      a === void 0 ? ((g = new iC()), s.set(t, [g])) : n >= a.length ? ((g = new iC()), a.push(g)) : (g = a[n]),
      g
    );
  }
  function e() {
    s = new WeakMap();
  }
  return { get: A, dispose: e };
}
function Rv() {
  const s = {};
  return {
    get: function (A) {
      if (s[A.id] !== void 0) return s[A.id];
      let e;
      switch (A.type) {
        case "DirectionalLight":
          e = { direction: new W(), color: new hA() };
          break;
        case "SpotLight":
          e = {
            position: new W(),
            direction: new W(),
            color: new hA(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0,
          };
          break;
        case "PointLight":
          e = { position: new W(), color: new hA(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          e = { direction: new W(), skyColor: new hA(), groundColor: new hA() };
          break;
        case "RectAreaLight":
          e = { color: new hA(), position: new W(), halfWidth: new W(), halfHeight: new W() };
          break;
      }
      return ((s[A.id] = e), e);
    },
  };
}
function Uv() {
  const s = {};
  return {
    get: function (A) {
      if (s[A.id] !== void 0) return s[A.id];
      let e;
      switch (A.type) {
        case "DirectionalLight":
          e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new GA() };
          break;
        case "SpotLight":
          e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new GA() };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new GA(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3,
          };
          break;
      }
      return ((s[A.id] = e), e);
    },
  };
}
let Kv = 0;
function _v(s, A) {
  return (A.castShadow ? 2 : 0) - (s.castShadow ? 2 : 0) + (A.map ? 1 : 0) - (s.map ? 1 : 0);
}
function $v(s) {
  const A = new Rv(),
    e = Uv(),
    t = {
      version: 0,
      hash: {
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1,
      },
      ambient: [0, 0, 0],
      probe: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0,
    };
  for (let f = 0; f < 9; f++) t.probe.push(new W());
  const n = new W(),
    a = new OA(),
    g = new OA();
  function i(f) {
    let I = 0,
      C = 0,
      o = 0;
    for (let P = 0; P < 9; P++) t.probe[P].set(0, 0, 0);
    let c = 0,
      l = 0,
      v = 0,
      w = 0,
      B = 0,
      z = 0,
      p = 0,
      d = 0,
      M = 0,
      Q = 0,
      m = 0;
    f.sort(_v);
    for (let P = 0, E = f.length; P < E; P++) {
      const h = f[P],
        S = h.color,
        X = h.intensity,
        J = h.distance,
        y = h.shadow && h.shadow.map ? h.shadow.map.texture : null;
      if (h.isAmbientLight) ((I += S.r * X), (C += S.g * X), (o += S.b * X));
      else if (h.isLightProbe) {
        for (let V = 0; V < 9; V++) t.probe[V].addScaledVector(h.sh.coefficients[V], X);
        m++;
      } else if (h.isDirectionalLight) {
        const V = A.get(h);
        if ((V.color.copy(h.color).multiplyScalar(h.intensity), h.castShadow)) {
          const R = h.shadow,
            F = e.get(h);
          ((F.shadowIntensity = R.intensity),
            (F.shadowBias = R.bias),
            (F.shadowNormalBias = R.normalBias),
            (F.shadowRadius = R.radius),
            (F.shadowMapSize = R.mapSize),
            (t.directionalShadow[c] = F),
            (t.directionalShadowMap[c] = y),
            (t.directionalShadowMatrix[c] = h.shadow.matrix),
            z++);
        }
        ((t.directional[c] = V), c++);
      } else if (h.isSpotLight) {
        const V = A.get(h);
        (V.position.setFromMatrixPosition(h.matrixWorld),
          V.color.copy(S).multiplyScalar(X),
          (V.distance = J),
          (V.coneCos = Math.cos(h.angle)),
          (V.penumbraCos = Math.cos(h.angle * (1 - h.penumbra))),
          (V.decay = h.decay),
          (t.spot[v] = V));
        const R = h.shadow;
        if (
          (h.map && ((t.spotLightMap[M] = h.map), M++, R.updateMatrices(h), h.castShadow && Q++),
          (t.spotLightMatrix[v] = R.matrix),
          h.castShadow)
        ) {
          const F = e.get(h);
          ((F.shadowIntensity = R.intensity),
            (F.shadowBias = R.bias),
            (F.shadowNormalBias = R.normalBias),
            (F.shadowRadius = R.radius),
            (F.shadowMapSize = R.mapSize),
            (t.spotShadow[v] = F),
            (t.spotShadowMap[v] = y),
            d++);
        }
        v++;
      } else if (h.isRectAreaLight) {
        const V = A.get(h);
        (V.color.copy(S).multiplyScalar(X),
          V.halfWidth.set(h.width * 0.5, 0, 0),
          V.halfHeight.set(0, h.height * 0.5, 0),
          (t.rectArea[w] = V),
          w++);
      } else if (h.isPointLight) {
        const V = A.get(h);
        if (
          (V.color.copy(h.color).multiplyScalar(h.intensity),
          (V.distance = h.distance),
          (V.decay = h.decay),
          h.castShadow)
        ) {
          const R = h.shadow,
            F = e.get(h);
          ((F.shadowIntensity = R.intensity),
            (F.shadowBias = R.bias),
            (F.shadowNormalBias = R.normalBias),
            (F.shadowRadius = R.radius),
            (F.shadowMapSize = R.mapSize),
            (F.shadowCameraNear = R.camera.near),
            (F.shadowCameraFar = R.camera.far),
            (t.pointShadow[l] = F),
            (t.pointShadowMap[l] = y),
            (t.pointShadowMatrix[l] = h.shadow.matrix),
            p++);
        }
        ((t.point[l] = V), l++);
      } else if (h.isHemisphereLight) {
        const V = A.get(h);
        (V.skyColor.copy(h.color).multiplyScalar(X),
          V.groundColor.copy(h.groundColor).multiplyScalar(X),
          (t.hemi[B] = V),
          B++);
      }
    }
    (w > 0 &&
      (s.has("OES_texture_float_linear") === !0
        ? ((t.rectAreaLTC1 = IA.LTC_FLOAT_1), (t.rectAreaLTC2 = IA.LTC_FLOAT_2))
        : ((t.rectAreaLTC1 = IA.LTC_HALF_1), (t.rectAreaLTC2 = IA.LTC_HALF_2))),
      (t.ambient[0] = I),
      (t.ambient[1] = C),
      (t.ambient[2] = o));
    const N = t.hash;
    (N.directionalLength !== c ||
      N.pointLength !== l ||
      N.spotLength !== v ||
      N.rectAreaLength !== w ||
      N.hemiLength !== B ||
      N.numDirectionalShadows !== z ||
      N.numPointShadows !== p ||
      N.numSpotShadows !== d ||
      N.numSpotMaps !== M ||
      N.numLightProbes !== m) &&
      ((t.directional.length = c),
      (t.spot.length = v),
      (t.rectArea.length = w),
      (t.point.length = l),
      (t.hemi.length = B),
      (t.directionalShadow.length = z),
      (t.directionalShadowMap.length = z),
      (t.pointShadow.length = p),
      (t.pointShadowMap.length = p),
      (t.spotShadow.length = d),
      (t.spotShadowMap.length = d),
      (t.directionalShadowMatrix.length = z),
      (t.pointShadowMatrix.length = p),
      (t.spotLightMatrix.length = d + M - Q),
      (t.spotLightMap.length = M),
      (t.numSpotLightShadowsWithMaps = Q),
      (t.numLightProbes = m),
      (N.directionalLength = c),
      (N.pointLength = l),
      (N.spotLength = v),
      (N.rectAreaLength = w),
      (N.hemiLength = B),
      (N.numDirectionalShadows = z),
      (N.numPointShadows = p),
      (N.numSpotShadows = d),
      (N.numSpotMaps = M),
      (N.numLightProbes = m),
      (t.version = Kv++));
  }
  function r(f, I) {
    let C = 0,
      o = 0,
      c = 0,
      l = 0,
      v = 0;
    const w = I.matrixWorldInverse;
    for (let B = 0, z = f.length; B < z; B++) {
      const p = f[B];
      if (p.isDirectionalLight) {
        const d = t.directional[C];
        (d.direction.setFromMatrixPosition(p.matrixWorld),
          n.setFromMatrixPosition(p.target.matrixWorld),
          d.direction.sub(n),
          d.direction.transformDirection(w),
          C++);
      } else if (p.isSpotLight) {
        const d = t.spot[c];
        (d.position.setFromMatrixPosition(p.matrixWorld),
          d.position.applyMatrix4(w),
          d.direction.setFromMatrixPosition(p.matrixWorld),
          n.setFromMatrixPosition(p.target.matrixWorld),
          d.direction.sub(n),
          d.direction.transformDirection(w),
          c++);
      } else if (p.isRectAreaLight) {
        const d = t.rectArea[l];
        (d.position.setFromMatrixPosition(p.matrixWorld),
          d.position.applyMatrix4(w),
          g.identity(),
          a.copy(p.matrixWorld),
          a.premultiply(w),
          g.extractRotation(a),
          d.halfWidth.set(p.width * 0.5, 0, 0),
          d.halfHeight.set(0, p.height * 0.5, 0),
          d.halfWidth.applyMatrix4(g),
          d.halfHeight.applyMatrix4(g),
          l++);
      } else if (p.isPointLight) {
        const d = t.point[o];
        (d.position.setFromMatrixPosition(p.matrixWorld), d.position.applyMatrix4(w), o++);
      } else if (p.isHemisphereLight) {
        const d = t.hemi[v];
        (d.direction.setFromMatrixPosition(p.matrixWorld), d.direction.transformDirection(w), v++);
      }
    }
  }
  return { setup: i, setupView: r, state: t };
}
function rC(s) {
  const A = new $v(s),
    e = [],
    t = [];
  function n(I) {
    ((f.camera = I), (e.length = 0), (t.length = 0));
  }
  function a(I) {
    e.push(I);
  }
  function g(I) {
    t.push(I);
  }
  function i() {
    A.setup(e);
  }
  function r(I) {
    A.setupView(e, I);
  }
  const f = { lightsArray: e, shadowsArray: t, camera: null, lights: A, transmissionRenderTarget: {} };
  return { init: n, state: f, setupLights: i, setupLightsView: r, pushLight: a, pushShadow: g };
}
function AD(s) {
  let A = new WeakMap();
  function e(n, a = 0) {
    const g = A.get(n);
    let i;
    return (
      g === void 0 ? ((i = new rC(s)), A.set(n, [i])) : a >= g.length ? ((i = new rC(s)), g.push(i)) : (i = g[a]),
      i
    );
  }
  function t() {
    A = new WeakMap();
  }
  return { get: e, dispose: t };
}
const eD = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
  tD = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function nD(s, A, e) {
  let t = new ya();
  const n = new GA(),
    a = new GA(),
    g = new Ae(),
    i = new ew({ depthPacking: Oc }),
    r = new tw(),
    f = {},
    I = e.maxTextureSize,
    C = { [gn]: Ye, [Ye]: gn, [ct]: ct },
    o = new Dt({
      defines: { VSM_SAMPLES: 8 },
      uniforms: { shadow_pass: { value: null }, resolution: { value: new GA() }, radius: { value: 4 } },
      vertexShader: eD,
      fragmentShader: tD,
    }),
    c = o.clone();
  c.defines.HORIZONTAL_PASS = 1;
  const l = new ke();
  l.setAttribute("position", new Ee(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  const v = new le(l, o),
    w = this;
  ((this.enabled = !1), (this.autoUpdate = !0), (this.needsUpdate = !1), (this.type = yC));
  let B = this.type;
  this.render = function (Q, m, N) {
    if (w.enabled === !1 || (w.autoUpdate === !1 && w.needsUpdate === !1) || Q.length === 0) return;
    const P = s.getRenderTarget(),
      E = s.getActiveCubeFace(),
      h = s.getActiveMipmapLevel(),
      S = s.state;
    (S.setBlending(pn),
      S.buffers.depth.getReversed() === !0
        ? S.buffers.color.setClear(0, 0, 0, 0)
        : S.buffers.color.setClear(1, 1, 1, 1),
      S.buffers.depth.setTest(!0),
      S.setScissorTest(!1));
    const X = B !== Ut && this.type === Ut,
      J = B === Ut && this.type !== Ut;
    for (let y = 0, V = Q.length; y < V; y++) {
      const R = Q[y],
        F = R.shadow;
      if (F === void 0) {
        console.warn("THREE.WebGLShadowMap:", R, "has no shadow.");
        continue;
      }
      if (F.autoUpdate === !1 && F.needsUpdate === !1) continue;
      n.copy(F.mapSize);
      const O = F.getFrameExtents();
      if (
        (n.multiply(O),
        a.copy(F.mapSize),
        (n.x > I || n.y > I) &&
          (n.x > I && ((a.x = Math.floor(I / O.x)), (n.x = a.x * O.x), (F.mapSize.x = a.x)),
          n.y > I && ((a.y = Math.floor(I / O.y)), (n.y = a.y * O.y), (F.mapSize.y = a.y))),
        F.map === null || X === !0 || J === !0)
      ) {
        const AA = this.type !== Ut ? { minFilter: He, magFilter: He } : {};
        (F.map !== null && F.map.dispose(),
          (F.map = new Gt(n.x, n.y, AA)),
          (F.map.texture.name = R.name + ".shadowMap"),
          F.camera.updateProjectionMatrix());
      }
      (s.setRenderTarget(F.map), s.clear());
      const $ = F.getViewportCount();
      for (let AA = 0; AA < $; AA++) {
        const oA = F.getViewport(AA);
        (g.set(a.x * oA.x, a.y * oA.y, a.x * oA.z, a.y * oA.w),
          S.viewport(g),
          F.updateMatrices(R, AA),
          (t = F.getFrustum()),
          d(m, N, F.camera, R, this.type));
      }
      (F.isPointLightShadow !== !0 && this.type === Ut && z(F, N), (F.needsUpdate = !1));
    }
    ((B = this.type), (w.needsUpdate = !1), s.setRenderTarget(P, E, h));
  };
  function z(Q, m) {
    const N = A.update(v);
    (o.defines.VSM_SAMPLES !== Q.blurSamples &&
      ((o.defines.VSM_SAMPLES = Q.blurSamples),
      (c.defines.VSM_SAMPLES = Q.blurSamples),
      (o.needsUpdate = !0),
      (c.needsUpdate = !0)),
      Q.mapPass === null && (Q.mapPass = new Gt(n.x, n.y)),
      (o.uniforms.shadow_pass.value = Q.map.texture),
      (o.uniforms.resolution.value = Q.mapSize),
      (o.uniforms.radius.value = Q.radius),
      s.setRenderTarget(Q.mapPass),
      s.clear(),
      s.renderBufferDirect(m, null, N, o, v, null),
      (c.uniforms.shadow_pass.value = Q.mapPass.texture),
      (c.uniforms.resolution.value = Q.mapSize),
      (c.uniforms.radius.value = Q.radius),
      s.setRenderTarget(Q.map),
      s.clear(),
      s.renderBufferDirect(m, null, N, c, v, null));
  }
  function p(Q, m, N, P) {
    let E = null;
    const h = N.isPointLight === !0 ? Q.customDistanceMaterial : Q.customDepthMaterial;
    if (h !== void 0) E = h;
    else if (
      ((E = N.isPointLight === !0 ? r : i),
      (s.localClippingEnabled &&
        m.clipShadows === !0 &&
        Array.isArray(m.clippingPlanes) &&
        m.clippingPlanes.length !== 0) ||
        (m.displacementMap && m.displacementScale !== 0) ||
        (m.alphaMap && m.alphaTest > 0) ||
        (m.map && m.alphaTest > 0) ||
        m.alphaToCoverage === !0)
    ) {
      const S = E.uuid,
        X = m.uuid;
      let J = f[S];
      J === void 0 && ((J = {}), (f[S] = J));
      let y = J[X];
      (y === void 0 && ((y = E.clone()), (J[X] = y), m.addEventListener("dispose", M)), (E = y));
    }
    if (
      ((E.visible = m.visible),
      (E.wireframe = m.wireframe),
      P === Ut
        ? (E.side = m.shadowSide !== null ? m.shadowSide : m.side)
        : (E.side = m.shadowSide !== null ? m.shadowSide : C[m.side]),
      (E.alphaMap = m.alphaMap),
      (E.alphaTest = m.alphaToCoverage === !0 ? 0.5 : m.alphaTest),
      (E.map = m.map),
      (E.clipShadows = m.clipShadows),
      (E.clippingPlanes = m.clippingPlanes),
      (E.clipIntersection = m.clipIntersection),
      (E.displacementMap = m.displacementMap),
      (E.displacementScale = m.displacementScale),
      (E.displacementBias = m.displacementBias),
      (E.wireframeLinewidth = m.wireframeLinewidth),
      (E.linewidth = m.linewidth),
      N.isPointLight === !0 && E.isMeshDistanceMaterial === !0)
    ) {
      const S = s.properties.get(E);
      S.light = N;
    }
    return E;
  }
  function d(Q, m, N, P, E) {
    if (Q.visible === !1) return;
    if (
      Q.layers.test(m.layers) &&
      (Q.isMesh || Q.isLine || Q.isPoints) &&
      (Q.castShadow || (Q.receiveShadow && E === Ut)) &&
      (!Q.frustumCulled || t.intersectsObject(Q))
    ) {
      Q.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse, Q.matrixWorld);
      const X = A.update(Q),
        J = Q.material;
      if (Array.isArray(J)) {
        const y = X.groups;
        for (let V = 0, R = y.length; V < R; V++) {
          const F = y[V],
            O = J[F.materialIndex];
          if (O && O.visible) {
            const $ = p(Q, O, P, E);
            (Q.onBeforeShadow(s, Q, m, N, X, $, F),
              s.renderBufferDirect(N, null, X, $, Q, F),
              Q.onAfterShadow(s, Q, m, N, X, $, F));
          }
        }
      } else if (J.visible) {
        const y = p(Q, J, P, E);
        (Q.onBeforeShadow(s, Q, m, N, X, y, null),
          s.renderBufferDirect(N, null, X, y, Q, null),
          Q.onAfterShadow(s, Q, m, N, X, y, null));
      }
    }
    const S = Q.children;
    for (let X = 0, J = S.length; X < J; X++) d(S[X], m, N, P, E);
  }
  function M(Q) {
    Q.target.removeEventListener("dispose", M);
    for (const N in f) {
      const P = f[N],
        E = Q.target.uuid;
      E in P && (P[E].dispose(), delete P[E]);
    }
  }
}
const sD = { [tr]: nr, [sr]: ir, [ar]: rr, [Ns]: gr, [nr]: tr, [ir]: sr, [rr]: ar, [gr]: Ns };
function aD(s, A) {
  function e() {
    let x = !1;
    const tA = new Ae();
    let rA = null;
    const lA = new Ae(0, 0, 0, 0);
    return {
      setMask: function (sA) {
        rA !== sA && !x && (s.colorMask(sA, sA, sA, sA), (rA = sA));
      },
      setLocked: function (sA) {
        x = sA;
      },
      setClear: function (sA, _, uA, yA, _A) {
        (_A === !0 && ((sA *= yA), (_ *= yA), (uA *= yA)),
          tA.set(sA, _, uA, yA),
          lA.equals(tA) === !1 && (s.clearColor(sA, _, uA, yA), lA.copy(tA)));
      },
      reset: function () {
        ((x = !1), (rA = null), lA.set(-1, 0, 0, 0));
      },
    };
  }
  function t() {
    let x = !1,
      tA = !1,
      rA = null,
      lA = null,
      sA = null;
    return {
      setReversed: function (_) {
        if (tA !== _) {
          const uA = A.get("EXT_clip_control");
          (_
            ? uA.clipControlEXT(uA.LOWER_LEFT_EXT, uA.ZERO_TO_ONE_EXT)
            : uA.clipControlEXT(uA.LOWER_LEFT_EXT, uA.NEGATIVE_ONE_TO_ONE_EXT),
            (tA = _));
          const yA = sA;
          ((sA = null), this.setClear(yA));
        }
      },
      getReversed: function () {
        return tA;
      },
      setTest: function (_) {
        _ ? eA(s.DEPTH_TEST) : dA(s.DEPTH_TEST);
      },
      setMask: function (_) {
        rA !== _ && !x && (s.depthMask(_), (rA = _));
      },
      setFunc: function (_) {
        if ((tA && (_ = sD[_]), lA !== _)) {
          switch (_) {
            case tr:
              s.depthFunc(s.NEVER);
              break;
            case nr:
              s.depthFunc(s.ALWAYS);
              break;
            case sr:
              s.depthFunc(s.LESS);
              break;
            case Ns:
              s.depthFunc(s.LEQUAL);
              break;
            case ar:
              s.depthFunc(s.EQUAL);
              break;
            case gr:
              s.depthFunc(s.GEQUAL);
              break;
            case ir:
              s.depthFunc(s.GREATER);
              break;
            case rr:
              s.depthFunc(s.NOTEQUAL);
              break;
            default:
              s.depthFunc(s.LEQUAL);
          }
          lA = _;
        }
      },
      setLocked: function (_) {
        x = _;
      },
      setClear: function (_) {
        sA !== _ && (tA && (_ = 1 - _), s.clearDepth(_), (sA = _));
      },
      reset: function () {
        ((x = !1), (rA = null), (lA = null), (sA = null), (tA = !1));
      },
    };
  }
  function n() {
    let x = !1,
      tA = null,
      rA = null,
      lA = null,
      sA = null,
      _ = null,
      uA = null,
      yA = null,
      _A = null;
    return {
      setTest: function (jA) {
        x || (jA ? eA(s.STENCIL_TEST) : dA(s.STENCIL_TEST));
      },
      setMask: function (jA) {
        tA !== jA && !x && (s.stencilMask(jA), (tA = jA));
      },
      setFunc: function (jA, Re, _e) {
        (rA !== jA || lA !== Re || sA !== _e) && (s.stencilFunc(jA, Re, _e), (rA = jA), (lA = Re), (sA = _e));
      },
      setOp: function (jA, Re, _e) {
        (_ !== jA || uA !== Re || yA !== _e) && (s.stencilOp(jA, Re, _e), (_ = jA), (uA = Re), (yA = _e));
      },
      setLocked: function (jA) {
        x = jA;
      },
      setClear: function (jA) {
        _A !== jA && (s.clearStencil(jA), (_A = jA));
      },
      reset: function () {
        ((x = !1),
          (tA = null),
          (rA = null),
          (lA = null),
          (sA = null),
          (_ = null),
          (uA = null),
          (yA = null),
          (_A = null));
      },
    };
  }
  const a = new e(),
    g = new t(),
    i = new n(),
    r = new WeakMap(),
    f = new WeakMap();
  let I = {},
    C = {},
    o = new WeakMap(),
    c = [],
    l = null,
    v = !1,
    w = null,
    B = null,
    z = null,
    p = null,
    d = null,
    M = null,
    Q = null,
    m = new hA(0, 0, 0),
    N = 0,
    P = !1,
    E = null,
    h = null,
    S = null,
    X = null,
    J = null;
  const y = s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let V = !1,
    R = 0;
  const F = s.getParameter(s.VERSION);
  F.indexOf("WebGL") !== -1
    ? ((R = parseFloat(/^WebGL (\d)/.exec(F)[1])), (V = R >= 1))
    : F.indexOf("OpenGL ES") !== -1 && ((R = parseFloat(/^OpenGL ES (\d)/.exec(F)[1])), (V = R >= 2));
  let O = null,
    $ = {};
  const AA = s.getParameter(s.SCISSOR_BOX),
    oA = s.getParameter(s.VIEWPORT),
    fA = new Ae().fromArray(AA),
    QA = new Ae().fromArray(oA);
  function NA(x, tA, rA, lA) {
    const sA = new Uint8Array(4),
      _ = s.createTexture();
    (s.bindTexture(x, _),
      s.texParameteri(x, s.TEXTURE_MIN_FILTER, s.NEAREST),
      s.texParameteri(x, s.TEXTURE_MAG_FILTER, s.NEAREST));
    for (let uA = 0; uA < rA; uA++)
      x === s.TEXTURE_3D || x === s.TEXTURE_2D_ARRAY
        ? s.texImage3D(tA, 0, s.RGBA, 1, 1, lA, 0, s.RGBA, s.UNSIGNED_BYTE, sA)
        : s.texImage2D(tA + uA, 0, s.RGBA, 1, 1, 0, s.RGBA, s.UNSIGNED_BYTE, sA);
    return _;
  }
  const U = {};
  ((U[s.TEXTURE_2D] = NA(s.TEXTURE_2D, s.TEXTURE_2D, 1)),
    (U[s.TEXTURE_CUBE_MAP] = NA(s.TEXTURE_CUBE_MAP, s.TEXTURE_CUBE_MAP_POSITIVE_X, 6)),
    (U[s.TEXTURE_2D_ARRAY] = NA(s.TEXTURE_2D_ARRAY, s.TEXTURE_2D_ARRAY, 1, 1)),
    (U[s.TEXTURE_3D] = NA(s.TEXTURE_3D, s.TEXTURE_3D, 1, 1)),
    a.setClear(0, 0, 0, 1),
    g.setClear(1),
    i.setClear(0),
    eA(s.DEPTH_TEST),
    g.setFunc(Ns),
    XA(!1),
    pA(Yf),
    eA(s.CULL_FACE),
    UA(pn));
  function eA(x) {
    I[x] !== !0 && (s.enable(x), (I[x] = !0));
  }
  function dA(x) {
    I[x] !== !1 && (s.disable(x), (I[x] = !1));
  }
  function xA(x, tA) {
    return C[x] !== tA
      ? (s.bindFramebuffer(x, tA),
        (C[x] = tA),
        x === s.DRAW_FRAMEBUFFER && (C[s.FRAMEBUFFER] = tA),
        x === s.FRAMEBUFFER && (C[s.DRAW_FRAMEBUFFER] = tA),
        !0)
      : !1;
  }
  function PA(x, tA) {
    let rA = c,
      lA = !1;
    if (x) {
      ((rA = o.get(tA)), rA === void 0 && ((rA = []), o.set(tA, rA)));
      const sA = x.textures;
      if (rA.length !== sA.length || rA[0] !== s.COLOR_ATTACHMENT0) {
        for (let _ = 0, uA = sA.length; _ < uA; _++) rA[_] = s.COLOR_ATTACHMENT0 + _;
        ((rA.length = sA.length), (lA = !0));
      }
    } else rA[0] !== s.BACK && ((rA[0] = s.BACK), (lA = !0));
    lA && s.drawBuffers(rA);
  }
  function WA(x) {
    return l !== x ? (s.useProgram(x), (l = x), !0) : !1;
  }
  const Qe = { [Tn]: s.FUNC_ADD, [cc]: s.FUNC_SUBTRACT, [Bc]: s.FUNC_REVERSE_SUBTRACT };
  ((Qe[wc] = s.MIN), (Qe[lc] = s.MAX));
  const k = {
    [dc]: s.ZERO,
    [vc]: s.ONE,
    [Dc]: s.SRC_COLOR,
    [Ar]: s.SRC_ALPHA,
    [Pc]: s.SRC_ALPHA_SATURATE,
    [Ec]: s.DST_COLOR,
    [uc]: s.DST_ALPHA,
    [pc]: s.ONE_MINUS_SRC_COLOR,
    [er]: s.ONE_MINUS_SRC_ALPHA,
    [Mc]: s.ONE_MINUS_DST_COLOR,
    [zc]: s.ONE_MINUS_DST_ALPHA,
    [bc]: s.CONSTANT_COLOR,
    [Qc]: s.ONE_MINUS_CONSTANT_COLOR,
    [hc]: s.CONSTANT_ALPHA,
    [mc]: s.ONE_MINUS_CONSTANT_ALPHA,
  };
  function UA(x, tA, rA, lA, sA, _, uA, yA, _A, jA) {
    if (x === pn) {
      v === !0 && (dA(s.BLEND), (v = !1));
      return;
    }
    if ((v === !1 && (eA(s.BLEND), (v = !0)), x !== oc)) {
      if (x !== w || jA !== P) {
        if (((B !== Tn || d !== Tn) && (s.blendEquation(s.FUNC_ADD), (B = Tn), (d = Tn)), jA))
          switch (x) {
            case Hn:
              s.blendFuncSeparate(s.ONE, s.ONE_MINUS_SRC_ALPHA, s.ONE, s.ONE_MINUS_SRC_ALPHA);
              break;
            case Pn:
              s.blendFunc(s.ONE, s.ONE);
              break;
            case Hf:
              s.blendFuncSeparate(s.ZERO, s.ONE_MINUS_SRC_COLOR, s.ZERO, s.ONE);
              break;
            case jf:
              s.blendFuncSeparate(s.DST_COLOR, s.ONE_MINUS_SRC_ALPHA, s.ZERO, s.ONE);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", x);
              break;
          }
        else
          switch (x) {
            case Hn:
              s.blendFuncSeparate(s.SRC_ALPHA, s.ONE_MINUS_SRC_ALPHA, s.ONE, s.ONE_MINUS_SRC_ALPHA);
              break;
            case Pn:
              s.blendFuncSeparate(s.SRC_ALPHA, s.ONE, s.ONE, s.ONE);
              break;
            case Hf:
              console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
              break;
            case jf:
              console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", x);
              break;
          }
        ((z = null), (p = null), (M = null), (Q = null), m.set(0, 0, 0), (N = 0), (w = x), (P = jA));
      }
      return;
    }
    ((sA = sA || tA),
      (_ = _ || rA),
      (uA = uA || lA),
      (tA !== B || sA !== d) && (s.blendEquationSeparate(Qe[tA], Qe[sA]), (B = tA), (d = sA)),
      (rA !== z || lA !== p || _ !== M || uA !== Q) &&
        (s.blendFuncSeparate(k[rA], k[lA], k[_], k[uA]), (z = rA), (p = lA), (M = _), (Q = uA)),
      (yA.equals(m) === !1 || _A !== N) && (s.blendColor(yA.r, yA.g, yA.b, _A), m.copy(yA), (N = _A)),
      (w = x),
      (P = !1));
  }
  function ZA(x, tA) {
    x.side === ct ? dA(s.CULL_FACE) : eA(s.CULL_FACE);
    let rA = x.side === Ye;
    (tA && (rA = !rA),
      XA(rA),
      x.blending === Hn && x.transparent === !1
        ? UA(pn)
        : UA(
            x.blending,
            x.blendEquation,
            x.blendSrc,
            x.blendDst,
            x.blendEquationAlpha,
            x.blendSrcAlpha,
            x.blendDstAlpha,
            x.blendColor,
            x.blendAlpha,
            x.premultipliedAlpha,
          ),
      g.setFunc(x.depthFunc),
      g.setTest(x.depthTest),
      g.setMask(x.depthWrite),
      a.setMask(x.colorWrite));
    const lA = x.stencilWrite;
    (i.setTest(lA),
      lA &&
        (i.setMask(x.stencilWriteMask),
        i.setFunc(x.stencilFunc, x.stencilRef, x.stencilFuncMask),
        i.setOp(x.stencilFail, x.stencilZFail, x.stencilZPass)),
      vA(x.polygonOffset, x.polygonOffsetFactor, x.polygonOffsetUnits),
      x.alphaToCoverage === !0 ? eA(s.SAMPLE_ALPHA_TO_COVERAGE) : dA(s.SAMPLE_ALPHA_TO_COVERAGE));
  }
  function XA(x) {
    E !== x && (x ? s.frontFace(s.CW) : s.frontFace(s.CCW), (E = x));
  }
  function pA(x) {
    (x !== fc
      ? (eA(s.CULL_FACE),
        x !== h && (x === Yf ? s.cullFace(s.BACK) : x === Ic ? s.cullFace(s.FRONT) : s.cullFace(s.FRONT_AND_BACK)))
      : dA(s.CULL_FACE),
      (h = x));
  }
  function fe(x) {
    x !== S && (V && s.lineWidth(x), (S = x));
  }
  function vA(x, tA, rA) {
    x
      ? (eA(s.POLYGON_OFFSET_FILL), (X !== tA || J !== rA) && (s.polygonOffset(tA, rA), (X = tA), (J = rA)))
      : dA(s.POLYGON_OFFSET_FILL);
  }
  function bA(x) {
    x ? eA(s.SCISSOR_TEST) : dA(s.SCISSOR_TEST);
  }
  function oe(x) {
    (x === void 0 && (x = s.TEXTURE0 + y - 1), O !== x && (s.activeTexture(x), (O = x)));
  }
  function ce(x, tA, rA) {
    rA === void 0 && (O === null ? (rA = s.TEXTURE0 + y - 1) : (rA = O));
    let lA = $[rA];
    (lA === void 0 && ((lA = { type: void 0, texture: void 0 }), ($[rA] = lA)),
      (lA.type !== x || lA.texture !== tA) &&
        (O !== rA && (s.activeTexture(rA), (O = rA)),
        s.bindTexture(x, tA || U[x]),
        (lA.type = x),
        (lA.texture = tA)));
  }
  function u() {
    const x = $[O];
    x !== void 0 && x.type !== void 0 && (s.bindTexture(x.type, null), (x.type = void 0), (x.texture = void 0));
  }
  function D() {
    try {
      s.compressedTexImage2D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function Z() {
    try {
      s.compressedTexImage3D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function q() {
    try {
      s.texSubImage2D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function K() {
    try {
      s.texSubImage3D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function H() {
    try {
      s.compressedTexSubImage2D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function BA() {
    try {
      s.compressedTexSubImage3D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function nA() {
    try {
      s.texStorage2D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function wA() {
    try {
      s.texStorage3D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function zA() {
    try {
      s.texImage2D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function aA() {
    try {
      s.texImage3D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function CA(x) {
    fA.equals(x) === !1 && (s.scissor(x.x, x.y, x.z, x.w), fA.copy(x));
  }
  function LA(x) {
    QA.equals(x) === !1 && (s.viewport(x.x, x.y, x.z, x.w), QA.copy(x));
  }
  function EA(x, tA) {
    let rA = f.get(tA);
    rA === void 0 && ((rA = new WeakMap()), f.set(tA, rA));
    let lA = rA.get(x);
    lA === void 0 && ((lA = s.getUniformBlockIndex(tA, x.name)), rA.set(x, lA));
  }
  function gA(x, tA) {
    const lA = f.get(tA).get(x);
    r.get(tA) !== lA && (s.uniformBlockBinding(tA, lA, x.__bindingPointIndex), r.set(tA, lA));
  }
  function mA() {
    (s.disable(s.BLEND),
      s.disable(s.CULL_FACE),
      s.disable(s.DEPTH_TEST),
      s.disable(s.POLYGON_OFFSET_FILL),
      s.disable(s.SCISSOR_TEST),
      s.disable(s.STENCIL_TEST),
      s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),
      s.blendEquation(s.FUNC_ADD),
      s.blendFunc(s.ONE, s.ZERO),
      s.blendFuncSeparate(s.ONE, s.ZERO, s.ONE, s.ZERO),
      s.blendColor(0, 0, 0, 0),
      s.colorMask(!0, !0, !0, !0),
      s.clearColor(0, 0, 0, 0),
      s.depthMask(!0),
      s.depthFunc(s.LESS),
      g.setReversed(!1),
      s.clearDepth(1),
      s.stencilMask(4294967295),
      s.stencilFunc(s.ALWAYS, 0, 4294967295),
      s.stencilOp(s.KEEP, s.KEEP, s.KEEP),
      s.clearStencil(0),
      s.cullFace(s.BACK),
      s.frontFace(s.CCW),
      s.polygonOffset(0, 0),
      s.activeTexture(s.TEXTURE0),
      s.bindFramebuffer(s.FRAMEBUFFER, null),
      s.bindFramebuffer(s.DRAW_FRAMEBUFFER, null),
      s.bindFramebuffer(s.READ_FRAMEBUFFER, null),
      s.useProgram(null),
      s.lineWidth(1),
      s.scissor(0, 0, s.canvas.width, s.canvas.height),
      s.viewport(0, 0, s.canvas.width, s.canvas.height),
      (I = {}),
      (O = null),
      ($ = {}),
      (C = {}),
      (o = new WeakMap()),
      (c = []),
      (l = null),
      (v = !1),
      (w = null),
      (B = null),
      (z = null),
      (p = null),
      (d = null),
      (M = null),
      (Q = null),
      (m = new hA(0, 0, 0)),
      (N = 0),
      (P = !1),
      (E = null),
      (h = null),
      (S = null),
      (X = null),
      (J = null),
      fA.set(0, 0, s.canvas.width, s.canvas.height),
      QA.set(0, 0, s.canvas.width, s.canvas.height),
      a.reset(),
      g.reset(),
      i.reset());
  }
  return {
    buffers: { color: a, depth: g, stencil: i },
    enable: eA,
    disable: dA,
    bindFramebuffer: xA,
    drawBuffers: PA,
    useProgram: WA,
    setBlending: UA,
    setMaterial: ZA,
    setFlipSided: XA,
    setCullFace: pA,
    setLineWidth: fe,
    setPolygonOffset: vA,
    setScissorTest: bA,
    activeTexture: oe,
    bindTexture: ce,
    unbindTexture: u,
    compressedTexImage2D: D,
    compressedTexImage3D: Z,
    texImage2D: zA,
    texImage3D: aA,
    updateUBOMapping: EA,
    uniformBlockBinding: gA,
    texStorage2D: nA,
    texStorage3D: wA,
    texSubImage2D: q,
    texSubImage3D: K,
    compressedTexSubImage2D: H,
    compressedTexSubImage3D: BA,
    scissor: CA,
    viewport: LA,
    reset: mA,
  };
}
function gD(s, A, e, t, n, a, g) {
  const i = A.has("WEBGL_multisampled_render_to_texture") ? A.get("WEBGL_multisampled_render_to_texture") : null,
    r = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
    f = new GA(),
    I = new WeakMap();
  let C;
  const o = new WeakMap();
  let c = !1;
  try {
    c = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {}
  function l(u, D) {
    return c ? new OffscreenCanvas(u, D) : Qa("canvas");
  }
  function v(u, D, Z) {
    let q = 1;
    const K = ce(u);
    if (((K.width > Z || K.height > Z) && (q = Z / Math.max(K.width, K.height)), q < 1))
      if (
        (typeof HTMLImageElement < "u" && u instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && u instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && u instanceof ImageBitmap) ||
        (typeof VideoFrame < "u" && u instanceof VideoFrame)
      ) {
        const H = Math.floor(q * K.width),
          BA = Math.floor(q * K.height);
        C === void 0 && (C = l(H, BA));
        const nA = D ? l(H, BA) : C;
        return (
          (nA.width = H),
          (nA.height = BA),
          nA.getContext("2d").drawImage(u, 0, 0, H, BA),
          console.warn(
            "THREE.WebGLRenderer: Texture has been resized from (" +
              K.width +
              "x" +
              K.height +
              ") to (" +
              H +
              "x" +
              BA +
              ").",
          ),
          nA
        );
      } else
        return (
          "data" in u &&
            console.warn(
              "THREE.WebGLRenderer: Image in DataTexture is too big (" + K.width + "x" + K.height + ").",
            ),
          u
        );
    return u;
  }
  function w(u) {
    return u.generateMipmaps;
  }
  function B(u) {
    s.generateMipmap(u);
  }
  function z(u) {
    return u.isWebGLCubeRenderTarget
      ? s.TEXTURE_CUBE_MAP
      : u.isWebGL3DRenderTarget
        ? s.TEXTURE_3D
        : u.isWebGLArrayRenderTarget || u.isCompressedArrayTexture
          ? s.TEXTURE_2D_ARRAY
          : s.TEXTURE_2D;
  }
  function p(u, D, Z, q, K = !1) {
    if (u !== null) {
      if (s[u] !== void 0) return s[u];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + u + "'");
    }
    let H = D;
    if (
      (D === s.RED &&
        (Z === s.FLOAT && (H = s.R32F), Z === s.HALF_FLOAT && (H = s.R16F), Z === s.UNSIGNED_BYTE && (H = s.R8)),
      D === s.RED_INTEGER &&
        (Z === s.UNSIGNED_BYTE && (H = s.R8UI),
        Z === s.UNSIGNED_SHORT && (H = s.R16UI),
        Z === s.UNSIGNED_INT && (H = s.R32UI),
        Z === s.BYTE && (H = s.R8I),
        Z === s.SHORT && (H = s.R16I),
        Z === s.INT && (H = s.R32I)),
      D === s.RG &&
        (Z === s.FLOAT && (H = s.RG32F),
        Z === s.HALF_FLOAT && (H = s.RG16F),
        Z === s.UNSIGNED_BYTE && (H = s.RG8)),
      D === s.RG_INTEGER &&
        (Z === s.UNSIGNED_BYTE && (H = s.RG8UI),
        Z === s.UNSIGNED_SHORT && (H = s.RG16UI),
        Z === s.UNSIGNED_INT && (H = s.RG32UI),
        Z === s.BYTE && (H = s.RG8I),
        Z === s.SHORT && (H = s.RG16I),
        Z === s.INT && (H = s.RG32I)),
      D === s.RGB_INTEGER &&
        (Z === s.UNSIGNED_BYTE && (H = s.RGB8UI),
        Z === s.UNSIGNED_SHORT && (H = s.RGB16UI),
        Z === s.UNSIGNED_INT && (H = s.RGB32UI),
        Z === s.BYTE && (H = s.RGB8I),
        Z === s.SHORT && (H = s.RGB16I),
        Z === s.INT && (H = s.RGB32I)),
      D === s.RGBA_INTEGER &&
        (Z === s.UNSIGNED_BYTE && (H = s.RGBA8UI),
        Z === s.UNSIGNED_SHORT && (H = s.RGBA16UI),
        Z === s.UNSIGNED_INT && (H = s.RGBA32UI),
        Z === s.BYTE && (H = s.RGBA8I),
        Z === s.SHORT && (H = s.RGBA16I),
        Z === s.INT && (H = s.RGBA32I)),
      D === s.RGB &&
        (Z === s.UNSIGNED_INT_5_9_9_9_REV && (H = s.RGB9_E5),
        Z === s.UNSIGNED_INT_10F_11F_11F_REV && (H = s.R11F_G11F_B10F)),
      D === s.RGBA)
    ) {
      const BA = K ? Wg : KA.getTransfer(q);
      (Z === s.FLOAT && (H = s.RGBA32F),
        Z === s.HALF_FLOAT && (H = s.RGBA16F),
        Z === s.UNSIGNED_BYTE && (H = BA === ge ? s.SRGB8_ALPHA8 : s.RGBA8),
        Z === s.UNSIGNED_SHORT_4_4_4_4 && (H = s.RGBA4),
        Z === s.UNSIGNED_SHORT_5_5_5_1 && (H = s.RGB5_A1));
    }
    return (
      (H === s.R16F || H === s.R32F || H === s.RG16F || H === s.RG32F || H === s.RGBA16F || H === s.RGBA32F) &&
        A.get("EXT_color_buffer_float"),
      H
    );
  }
  function d(u, D) {
    let Z;
    return (
      u
        ? D === null || D === Rn || D === ua
          ? (Z = s.DEPTH24_STENCIL8)
          : D === Qt
            ? (Z = s.DEPTH32F_STENCIL8)
            : D === pa &&
              ((Z = s.DEPTH24_STENCIL8),
              console.warn(
                "DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.",
              ))
        : D === null || D === Rn || D === ua
          ? (Z = s.DEPTH_COMPONENT24)
          : D === Qt
            ? (Z = s.DEPTH_COMPONENT32F)
            : D === pa && (Z = s.DEPTH_COMPONENT16),
      Z
    );
  }
  function M(u, D) {
    return w(u) === !0 || (u.isFramebufferTexture && u.minFilter !== He && u.minFilter !== me)
      ? Math.log2(Math.max(D.width, D.height)) + 1
      : u.mipmaps !== void 0 && u.mipmaps.length > 0
        ? u.mipmaps.length
        : u.isCompressedTexture && Array.isArray(u.image)
          ? D.mipmaps.length
          : 1;
  }
  function Q(u) {
    const D = u.target;
    (D.removeEventListener("dispose", Q), N(D), D.isVideoTexture && I.delete(D));
  }
  function m(u) {
    const D = u.target;
    (D.removeEventListener("dispose", m), E(D));
  }
  function N(u) {
    const D = t.get(u);
    if (D.__webglInit === void 0) return;
    const Z = u.source,
      q = o.get(Z);
    if (q) {
      const K = q[D.__cacheKey];
      (K.usedTimes--, K.usedTimes === 0 && P(u), Object.keys(q).length === 0 && o.delete(Z));
    }
    t.remove(u);
  }
  function P(u) {
    const D = t.get(u);
    s.deleteTexture(D.__webglTexture);
    const Z = u.source,
      q = o.get(Z);
    (delete q[D.__cacheKey], g.memory.textures--);
  }
  function E(u) {
    const D = t.get(u);
    if ((u.depthTexture && (u.depthTexture.dispose(), t.remove(u.depthTexture)), u.isWebGLCubeRenderTarget))
      for (let q = 0; q < 6; q++) {
        if (Array.isArray(D.__webglFramebuffer[q]))
          for (let K = 0; K < D.__webglFramebuffer[q].length; K++) s.deleteFramebuffer(D.__webglFramebuffer[q][K]);
        else s.deleteFramebuffer(D.__webglFramebuffer[q]);
        D.__webglDepthbuffer && s.deleteRenderbuffer(D.__webglDepthbuffer[q]);
      }
    else {
      if (Array.isArray(D.__webglFramebuffer))
        for (let q = 0; q < D.__webglFramebuffer.length; q++) s.deleteFramebuffer(D.__webglFramebuffer[q]);
      else s.deleteFramebuffer(D.__webglFramebuffer);
      if (
        (D.__webglDepthbuffer && s.deleteRenderbuffer(D.__webglDepthbuffer),
        D.__webglMultisampledFramebuffer && s.deleteFramebuffer(D.__webglMultisampledFramebuffer),
        D.__webglColorRenderbuffer)
      )
        for (let q = 0; q < D.__webglColorRenderbuffer.length; q++)
          D.__webglColorRenderbuffer[q] && s.deleteRenderbuffer(D.__webglColorRenderbuffer[q]);
      D.__webglDepthRenderbuffer && s.deleteRenderbuffer(D.__webglDepthRenderbuffer);
    }
    const Z = u.textures;
    for (let q = 0, K = Z.length; q < K; q++) {
      const H = t.get(Z[q]);
      (H.__webglTexture && (s.deleteTexture(H.__webglTexture), g.memory.textures--), t.remove(Z[q]));
    }
    t.remove(u);
  }
  let h = 0;
  function S() {
    h = 0;
  }
  function X() {
    const u = h;
    return (
      u >= n.maxTextures &&
        console.warn(
          "THREE.WebGLTextures: Trying to use " +
            u +
            " texture units while this GPU supports only " +
            n.maxTextures,
        ),
      (h += 1),
      u
    );
  }
  function J(u) {
    const D = [];
    return (
      D.push(u.wrapS),
      D.push(u.wrapT),
      D.push(u.wrapR || 0),
      D.push(u.magFilter),
      D.push(u.minFilter),
      D.push(u.anisotropy),
      D.push(u.internalFormat),
      D.push(u.format),
      D.push(u.type),
      D.push(u.generateMipmaps),
      D.push(u.premultiplyAlpha),
      D.push(u.flipY),
      D.push(u.unpackAlignment),
      D.push(u.colorSpace),
      D.join()
    );
  }
  function y(u, D) {
    const Z = t.get(u);
    if (
      (u.isVideoTexture && bA(u),
      u.isRenderTargetTexture === !1 && u.isExternalTexture !== !0 && u.version > 0 && Z.__version !== u.version)
    ) {
      const q = u.image;
      if (q === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (q.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        U(Z, u, D);
        return;
      }
    } else u.isExternalTexture && (Z.__webglTexture = u.sourceTexture ? u.sourceTexture : null);
    e.bindTexture(s.TEXTURE_2D, Z.__webglTexture, s.TEXTURE0 + D);
  }
  function V(u, D) {
    const Z = t.get(u);
    if (u.isRenderTargetTexture === !1 && u.version > 0 && Z.__version !== u.version) {
      U(Z, u, D);
      return;
    }
    e.bindTexture(s.TEXTURE_2D_ARRAY, Z.__webglTexture, s.TEXTURE0 + D);
  }
  function R(u, D) {
    const Z = t.get(u);
    if (u.isRenderTargetTexture === !1 && u.version > 0 && Z.__version !== u.version) {
      U(Z, u, D);
      return;
    }
    e.bindTexture(s.TEXTURE_3D, Z.__webglTexture, s.TEXTURE0 + D);
  }
  function F(u, D) {
    const Z = t.get(u);
    if (u.version > 0 && Z.__version !== u.version) {
      eA(Z, u, D);
      return;
    }
    e.bindTexture(s.TEXTURE_CUBE_MAP, Z.__webglTexture, s.TEXTURE0 + D);
  }
  const O = { [Tt]: s.REPEAT, [Dn]: s.CLAMP_TO_EDGE, [xg]: s.MIRRORED_REPEAT },
    $ = {
      [He]: s.NEAREST,
      [NC]: s.NEAREST_MIPMAP_NEAREST,
      [Ca]: s.NEAREST_MIPMAP_LINEAR,
      [me]: s.LINEAR,
      [ug]: s.LINEAR_MIPMAP_NEAREST,
      [bt]: s.LINEAR_MIPMAP_LINEAR,
    },
    AA = {
      [Yc]: s.NEVER,
      [Kc]: s.ALWAYS,
      [Hc]: s.LESS,
      [TC]: s.LEQUAL,
      [jc]: s.EQUAL,
      [Uc]: s.GEQUAL,
      [qc]: s.GREATER,
      [Rc]: s.NOTEQUAL,
    };
  function oA(u, D) {
    if (
      (D.type === Qt &&
        A.has("OES_texture_float_linear") === !1 &&
        (D.magFilter === me ||
          D.magFilter === ug ||
          D.magFilter === Ca ||
          D.magFilter === bt ||
          D.minFilter === me ||
          D.minFilter === ug ||
          D.minFilter === Ca ||
          D.minFilter === bt) &&
        console.warn(
          "THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.",
        ),
      s.texParameteri(u, s.TEXTURE_WRAP_S, O[D.wrapS]),
      s.texParameteri(u, s.TEXTURE_WRAP_T, O[D.wrapT]),
      (u === s.TEXTURE_3D || u === s.TEXTURE_2D_ARRAY) && s.texParameteri(u, s.TEXTURE_WRAP_R, O[D.wrapR]),
      s.texParameteri(u, s.TEXTURE_MAG_FILTER, $[D.magFilter]),
      s.texParameteri(u, s.TEXTURE_MIN_FILTER, $[D.minFilter]),
      D.compareFunction &&
        (s.texParameteri(u, s.TEXTURE_COMPARE_MODE, s.COMPARE_REF_TO_TEXTURE),
        s.texParameteri(u, s.TEXTURE_COMPARE_FUNC, AA[D.compareFunction])),
      A.has("EXT_texture_filter_anisotropic") === !0)
    ) {
      if (
        D.magFilter === He ||
        (D.minFilter !== Ca && D.minFilter !== bt) ||
        (D.type === Qt && A.has("OES_texture_float_linear") === !1)
      )
        return;
      if (D.anisotropy > 1 || t.get(D).__currentAnisotropy) {
        const Z = A.get("EXT_texture_filter_anisotropic");
        (s.texParameterf(u, Z.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(D.anisotropy, n.getMaxAnisotropy())),
          (t.get(D).__currentAnisotropy = D.anisotropy));
      }
    }
  }
  function fA(u, D) {
    let Z = !1;
    u.__webglInit === void 0 && ((u.__webglInit = !0), D.addEventListener("dispose", Q));
    const q = D.source;
    let K = o.get(q);
    K === void 0 && ((K = {}), o.set(q, K));
    const H = J(D);
    if (H !== u.__cacheKey) {
      (K[H] === void 0 && ((K[H] = { texture: s.createTexture(), usedTimes: 0 }), g.memory.textures++, (Z = !0)),
        K[H].usedTimes++);
      const BA = K[u.__cacheKey];
      (BA !== void 0 && (K[u.__cacheKey].usedTimes--, BA.usedTimes === 0 && P(D)),
        (u.__cacheKey = H),
        (u.__webglTexture = K[H].texture));
    }
    return Z;
  }
  function QA(u, D, Z) {
    return Math.floor(Math.floor(u / Z) / D);
  }
  function NA(u, D, Z, q) {
    const H = u.updateRanges;
    if (H.length === 0) e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, D.width, D.height, Z, q, D.data);
    else {
      H.sort((aA, CA) => aA.start - CA.start);
      let BA = 0;
      for (let aA = 1; aA < H.length; aA++) {
        const CA = H[BA],
          LA = H[aA],
          EA = CA.start + CA.count,
          gA = QA(LA.start, D.width, 4),
          mA = QA(CA.start, D.width, 4);
        LA.start <= EA + 1 && gA === mA && QA(LA.start + LA.count - 1, D.width, 4) === gA
          ? (CA.count = Math.max(CA.count, LA.start + LA.count - CA.start))
          : (++BA, (H[BA] = LA));
      }
      H.length = BA + 1;
      const nA = s.getParameter(s.UNPACK_ROW_LENGTH),
        wA = s.getParameter(s.UNPACK_SKIP_PIXELS),
        zA = s.getParameter(s.UNPACK_SKIP_ROWS);
      s.pixelStorei(s.UNPACK_ROW_LENGTH, D.width);
      for (let aA = 0, CA = H.length; aA < CA; aA++) {
        const LA = H[aA],
          EA = Math.floor(LA.start / 4),
          gA = Math.ceil(LA.count / 4),
          mA = EA % D.width,
          x = Math.floor(EA / D.width),
          tA = gA,
          rA = 1;
        (s.pixelStorei(s.UNPACK_SKIP_PIXELS, mA),
          s.pixelStorei(s.UNPACK_SKIP_ROWS, x),
          e.texSubImage2D(s.TEXTURE_2D, 0, mA, x, tA, rA, Z, q, D.data));
      }
      (u.clearUpdateRanges(),
        s.pixelStorei(s.UNPACK_ROW_LENGTH, nA),
        s.pixelStorei(s.UNPACK_SKIP_PIXELS, wA),
        s.pixelStorei(s.UNPACK_SKIP_ROWS, zA));
    }
  }
  function U(u, D, Z) {
    let q = s.TEXTURE_2D;
    ((D.isDataArrayTexture || D.isCompressedArrayTexture) && (q = s.TEXTURE_2D_ARRAY),
      D.isData3DTexture && (q = s.TEXTURE_3D));
    const K = fA(u, D),
      H = D.source;
    e.bindTexture(q, u.__webglTexture, s.TEXTURE0 + Z);
    const BA = t.get(H);
    if (H.version !== BA.__version || K === !0) {
      e.activeTexture(s.TEXTURE0 + Z);
      const nA = KA.getPrimaries(KA.workingColorSpace),
        wA = D.colorSpace === dn ? null : KA.getPrimaries(D.colorSpace),
        zA = D.colorSpace === dn || nA === wA ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      (s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, D.flipY),
        s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, D.premultiplyAlpha),
        s.pixelStorei(s.UNPACK_ALIGNMENT, D.unpackAlignment),
        s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, zA));
      let aA = v(D.image, !1, n.maxTextureSize);
      aA = oe(D, aA);
      const CA = a.convert(D.format, D.colorSpace),
        LA = a.convert(D.type);
      let EA = p(D.internalFormat, CA, LA, D.colorSpace, D.isVideoTexture);
      oA(q, D);
      let gA;
      const mA = D.mipmaps,
        x = D.isVideoTexture !== !0,
        tA = BA.__version === void 0 || K === !0,
        rA = H.dataReady,
        lA = M(D, aA);
      if (D.isDepthTexture)
        ((EA = d(D.format === Ea, D.type)),
          tA &&
            (x
              ? e.texStorage2D(s.TEXTURE_2D, 1, EA, aA.width, aA.height)
              : e.texImage2D(s.TEXTURE_2D, 0, EA, aA.width, aA.height, 0, CA, LA, null)));
      else if (D.isDataTexture)
        if (mA.length > 0) {
          x && tA && e.texStorage2D(s.TEXTURE_2D, lA, EA, mA[0].width, mA[0].height);
          for (let sA = 0, _ = mA.length; sA < _; sA++)
            ((gA = mA[sA]),
              x
                ? rA && e.texSubImage2D(s.TEXTURE_2D, sA, 0, 0, gA.width, gA.height, CA, LA, gA.data)
                : e.texImage2D(s.TEXTURE_2D, sA, EA, gA.width, gA.height, 0, CA, LA, gA.data));
          D.generateMipmaps = !1;
        } else
          x
            ? (tA && e.texStorage2D(s.TEXTURE_2D, lA, EA, aA.width, aA.height), rA && NA(D, aA, CA, LA))
            : e.texImage2D(s.TEXTURE_2D, 0, EA, aA.width, aA.height, 0, CA, LA, aA.data);
      else if (D.isCompressedTexture)
        if (D.isCompressedArrayTexture) {
          x && tA && e.texStorage3D(s.TEXTURE_2D_ARRAY, lA, EA, mA[0].width, mA[0].height, aA.depth);
          for (let sA = 0, _ = mA.length; sA < _; sA++)
            if (((gA = mA[sA]), D.format !== wt))
              if (CA !== null)
                if (x) {
                  if (rA)
                    if (D.layerUpdates.size > 0) {
                      const uA = VI(gA.width, gA.height, D.format, D.type);
                      for (const yA of D.layerUpdates) {
                        const _A = gA.data.subarray(
                          (yA * uA) / gA.data.BYTES_PER_ELEMENT,
                          ((yA + 1) * uA) / gA.data.BYTES_PER_ELEMENT,
                        );
                        e.compressedTexSubImage3D(
                          s.TEXTURE_2D_ARRAY,
                          sA,
                          0,
                          0,
                          yA,
                          gA.width,
                          gA.height,
                          1,
                          CA,
                          _A,
                        );
                      }
                      D.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(
                        s.TEXTURE_2D_ARRAY,
                        sA,
                        0,
                        0,
                        0,
                        gA.width,
                        gA.height,
                        aA.depth,
                        CA,
                        gA.data,
                      );
                } else
                  e.compressedTexImage3D(
                    s.TEXTURE_2D_ARRAY,
                    sA,
                    EA,
                    gA.width,
                    gA.height,
                    aA.depth,
                    0,
                    gA.data,
                    0,
                    0,
                  );
              else
                console.warn(
                  "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                );
            else
              x
                ? rA &&
                  e.texSubImage3D(s.TEXTURE_2D_ARRAY, sA, 0, 0, 0, gA.width, gA.height, aA.depth, CA, LA, gA.data)
                : e.texImage3D(s.TEXTURE_2D_ARRAY, sA, EA, gA.width, gA.height, aA.depth, 0, CA, LA, gA.data);
        } else {
          x && tA && e.texStorage2D(s.TEXTURE_2D, lA, EA, mA[0].width, mA[0].height);
          for (let sA = 0, _ = mA.length; sA < _; sA++)
            ((gA = mA[sA]),
              D.format !== wt
                ? CA !== null
                  ? x
                    ? rA && e.compressedTexSubImage2D(s.TEXTURE_2D, sA, 0, 0, gA.width, gA.height, CA, gA.data)
                    : e.compressedTexImage2D(s.TEXTURE_2D, sA, EA, gA.width, gA.height, 0, gA.data)
                  : console.warn(
                      "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                    )
                : x
                  ? rA && e.texSubImage2D(s.TEXTURE_2D, sA, 0, 0, gA.width, gA.height, CA, LA, gA.data)
                  : e.texImage2D(s.TEXTURE_2D, sA, EA, gA.width, gA.height, 0, CA, LA, gA.data));
        }
      else if (D.isDataArrayTexture)
        if (x) {
          if ((tA && e.texStorage3D(s.TEXTURE_2D_ARRAY, lA, EA, aA.width, aA.height, aA.depth), rA))
            if (D.layerUpdates.size > 0) {
              const sA = VI(aA.width, aA.height, D.format, D.type);
              for (const _ of D.layerUpdates) {
                const uA = aA.data.subarray(
                  (_ * sA) / aA.data.BYTES_PER_ELEMENT,
                  ((_ + 1) * sA) / aA.data.BYTES_PER_ELEMENT,
                );
                e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, _, aA.width, aA.height, 1, CA, LA, uA);
              }
              D.clearLayerUpdates();
            } else e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, 0, aA.width, aA.height, aA.depth, CA, LA, aA.data);
        } else e.texImage3D(s.TEXTURE_2D_ARRAY, 0, EA, aA.width, aA.height, aA.depth, 0, CA, LA, aA.data);
      else if (D.isData3DTexture)
        x
          ? (tA && e.texStorage3D(s.TEXTURE_3D, lA, EA, aA.width, aA.height, aA.depth),
            rA && e.texSubImage3D(s.TEXTURE_3D, 0, 0, 0, 0, aA.width, aA.height, aA.depth, CA, LA, aA.data))
          : e.texImage3D(s.TEXTURE_3D, 0, EA, aA.width, aA.height, aA.depth, 0, CA, LA, aA.data);
      else if (D.isFramebufferTexture) {
        if (tA)
          if (x) e.texStorage2D(s.TEXTURE_2D, lA, EA, aA.width, aA.height);
          else {
            let sA = aA.width,
              _ = aA.height;
            for (let uA = 0; uA < lA; uA++)
              (e.texImage2D(s.TEXTURE_2D, uA, EA, sA, _, 0, CA, LA, null), (sA >>= 1), (_ >>= 1));
          }
      } else if (mA.length > 0) {
        if (x && tA) {
          const sA = ce(mA[0]);
          e.texStorage2D(s.TEXTURE_2D, lA, EA, sA.width, sA.height);
        }
        for (let sA = 0, _ = mA.length; sA < _; sA++)
          ((gA = mA[sA]),
            x
              ? rA && e.texSubImage2D(s.TEXTURE_2D, sA, 0, 0, CA, LA, gA)
              : e.texImage2D(s.TEXTURE_2D, sA, EA, CA, LA, gA));
        D.generateMipmaps = !1;
      } else if (x) {
        if (tA) {
          const sA = ce(aA);
          e.texStorage2D(s.TEXTURE_2D, lA, EA, sA.width, sA.height);
        }
        rA && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, CA, LA, aA);
      } else e.texImage2D(s.TEXTURE_2D, 0, EA, CA, LA, aA);
      (w(D) && B(q), (BA.__version = H.version), D.onUpdate && D.onUpdate(D));
    }
    u.__version = D.version;
  }
  function eA(u, D, Z) {
    if (D.image.length !== 6) return;
    const q = fA(u, D),
      K = D.source;
    e.bindTexture(s.TEXTURE_CUBE_MAP, u.__webglTexture, s.TEXTURE0 + Z);
    const H = t.get(K);
    if (K.version !== H.__version || q === !0) {
      e.activeTexture(s.TEXTURE0 + Z);
      const BA = KA.getPrimaries(KA.workingColorSpace),
        nA = D.colorSpace === dn ? null : KA.getPrimaries(D.colorSpace),
        wA = D.colorSpace === dn || BA === nA ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      (s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, D.flipY),
        s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, D.premultiplyAlpha),
        s.pixelStorei(s.UNPACK_ALIGNMENT, D.unpackAlignment),
        s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, wA));
      const zA = D.isCompressedTexture || D.image[0].isCompressedTexture,
        aA = D.image[0] && D.image[0].isDataTexture,
        CA = [];
      for (let _ = 0; _ < 6; _++)
        (!zA && !aA ? (CA[_] = v(D.image[_], !0, n.maxCubemapSize)) : (CA[_] = aA ? D.image[_].image : D.image[_]),
          (CA[_] = oe(D, CA[_])));
      const LA = CA[0],
        EA = a.convert(D.format, D.colorSpace),
        gA = a.convert(D.type),
        mA = p(D.internalFormat, EA, gA, D.colorSpace),
        x = D.isVideoTexture !== !0,
        tA = H.__version === void 0 || q === !0,
        rA = K.dataReady;
      let lA = M(D, LA);
      oA(s.TEXTURE_CUBE_MAP, D);
      let sA;
      if (zA) {
        x && tA && e.texStorage2D(s.TEXTURE_CUBE_MAP, lA, mA, LA.width, LA.height);
        for (let _ = 0; _ < 6; _++) {
          sA = CA[_].mipmaps;
          for (let uA = 0; uA < sA.length; uA++) {
            const yA = sA[uA];
            D.format !== wt
              ? EA !== null
                ? x
                  ? rA &&
                    e.compressedTexSubImage2D(
                      s.TEXTURE_CUBE_MAP_POSITIVE_X + _,
                      uA,
                      0,
                      0,
                      yA.width,
                      yA.height,
                      EA,
                      yA.data,
                    )
                  : e.compressedTexImage2D(
                      s.TEXTURE_CUBE_MAP_POSITIVE_X + _,
                      uA,
                      mA,
                      yA.width,
                      yA.height,
                      0,
                      yA.data,
                    )
                : console.warn(
                    "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()",
                  )
              : x
                ? rA &&
                  e.texSubImage2D(
                    s.TEXTURE_CUBE_MAP_POSITIVE_X + _,
                    uA,
                    0,
                    0,
                    yA.width,
                    yA.height,
                    EA,
                    gA,
                    yA.data,
                  )
                : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + _, uA, mA, yA.width, yA.height, 0, EA, gA, yA.data);
          }
        }
      } else {
        if (((sA = D.mipmaps), x && tA)) {
          sA.length > 0 && lA++;
          const _ = ce(CA[0]);
          e.texStorage2D(s.TEXTURE_CUBE_MAP, lA, mA, _.width, _.height);
        }
        for (let _ = 0; _ < 6; _++)
          if (aA) {
            x
              ? rA &&
                e.texSubImage2D(
                  s.TEXTURE_CUBE_MAP_POSITIVE_X + _,
                  0,
                  0,
                  0,
                  CA[_].width,
                  CA[_].height,
                  EA,
                  gA,
                  CA[_].data,
                )
              : e.texImage2D(
                  s.TEXTURE_CUBE_MAP_POSITIVE_X + _,
                  0,
                  mA,
                  CA[_].width,
                  CA[_].height,
                  0,
                  EA,
                  gA,
                  CA[_].data,
                );
            for (let uA = 0; uA < sA.length; uA++) {
              const _A = sA[uA].image[_].image;
              x
                ? rA &&
                  e.texSubImage2D(
                    s.TEXTURE_CUBE_MAP_POSITIVE_X + _,
                    uA + 1,
                    0,
                    0,
                    _A.width,
                    _A.height,
                    EA,
                    gA,
                    _A.data,
                  )
                : e.texImage2D(
                    s.TEXTURE_CUBE_MAP_POSITIVE_X + _,
                    uA + 1,
                    mA,
                    _A.width,
                    _A.height,
                    0,
                    EA,
                    gA,
                    _A.data,
                  );
            }
          } else {
            x
              ? rA && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + _, 0, 0, 0, EA, gA, CA[_])
              : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + _, 0, mA, EA, gA, CA[_]);
            for (let uA = 0; uA < sA.length; uA++) {
              const yA = sA[uA];
              x
                ? rA && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + _, uA + 1, 0, 0, EA, gA, yA.image[_])
                : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + _, uA + 1, mA, EA, gA, yA.image[_]);
            }
          }
      }
      (w(D) && B(s.TEXTURE_CUBE_MAP), (H.__version = K.version), D.onUpdate && D.onUpdate(D));
    }
    u.__version = D.version;
  }
  function dA(u, D, Z, q, K, H) {
    const BA = a.convert(Z.format, Z.colorSpace),
      nA = a.convert(Z.type),
      wA = p(Z.internalFormat, BA, nA, Z.colorSpace),
      zA = t.get(D),
      aA = t.get(Z);
    if (((aA.__renderTarget = D), !zA.__hasExternalTextures)) {
      const CA = Math.max(1, D.width >> H),
        LA = Math.max(1, D.height >> H);
      K === s.TEXTURE_3D || K === s.TEXTURE_2D_ARRAY
        ? e.texImage3D(K, H, wA, CA, LA, D.depth, 0, BA, nA, null)
        : e.texImage2D(K, H, wA, CA, LA, 0, BA, nA, null);
    }
    (e.bindFramebuffer(s.FRAMEBUFFER, u),
      vA(D)
        ? i.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, q, K, aA.__webglTexture, 0, fe(D))
        : (K === s.TEXTURE_2D || (K >= s.TEXTURE_CUBE_MAP_POSITIVE_X && K <= s.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
          s.framebufferTexture2D(s.FRAMEBUFFER, q, K, aA.__webglTexture, H),
      e.bindFramebuffer(s.FRAMEBUFFER, null));
  }
  function xA(u, D, Z) {
    if ((s.bindRenderbuffer(s.RENDERBUFFER, u), D.depthBuffer)) {
      const q = D.depthTexture,
        K = q && q.isDepthTexture ? q.type : null,
        H = d(D.stencilBuffer, K),
        BA = D.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT,
        nA = fe(D);
      (vA(D)
        ? i.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, nA, H, D.width, D.height)
        : Z
          ? s.renderbufferStorageMultisample(s.RENDERBUFFER, nA, H, D.width, D.height)
          : s.renderbufferStorage(s.RENDERBUFFER, H, D.width, D.height),
        s.framebufferRenderbuffer(s.FRAMEBUFFER, BA, s.RENDERBUFFER, u));
    } else {
      const q = D.textures;
      for (let K = 0; K < q.length; K++) {
        const H = q[K],
          BA = a.convert(H.format, H.colorSpace),
          nA = a.convert(H.type),
          wA = p(H.internalFormat, BA, nA, H.colorSpace),
          zA = fe(D);
        Z && vA(D) === !1
          ? s.renderbufferStorageMultisample(s.RENDERBUFFER, zA, wA, D.width, D.height)
          : vA(D)
            ? i.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, zA, wA, D.width, D.height)
            : s.renderbufferStorage(s.RENDERBUFFER, wA, D.width, D.height);
      }
    }
    s.bindRenderbuffer(s.RENDERBUFFER, null);
  }
  function PA(u, D) {
    if (D && D.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if ((e.bindFramebuffer(s.FRAMEBUFFER, u), !(D.depthTexture && D.depthTexture.isDepthTexture)))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const q = t.get(D.depthTexture);
    ((q.__renderTarget = D),
      (!q.__webglTexture || D.depthTexture.image.width !== D.width || D.depthTexture.image.height !== D.height) &&
        ((D.depthTexture.image.width = D.width),
        (D.depthTexture.image.height = D.height),
        (D.depthTexture.needsUpdate = !0)),
      y(D.depthTexture, 0));
    const K = q.__webglTexture,
      H = fe(D);
    if (D.depthTexture.format === za)
      vA(D)
        ? i.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, K, 0, H)
        : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, K, 0);
    else if (D.depthTexture.format === Ea)
      vA(D)
        ? i.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, K, 0, H)
        : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, K, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function WA(u) {
    const D = t.get(u),
      Z = u.isWebGLCubeRenderTarget === !0;
    if (D.__boundDepthTexture !== u.depthTexture) {
      const q = u.depthTexture;
      if ((D.__depthDisposeCallback && D.__depthDisposeCallback(), q)) {
        const K = () => {
          (delete D.__boundDepthTexture, delete D.__depthDisposeCallback, q.removeEventListener("dispose", K));
        };
        (q.addEventListener("dispose", K), (D.__depthDisposeCallback = K));
      }
      D.__boundDepthTexture = q;
    }
    if (u.depthTexture && !D.__autoAllocateDepthBuffer) {
      if (Z) throw new Error("target.depthTexture not supported in Cube render targets");
      const q = u.texture.mipmaps;
      q && q.length > 0 ? PA(D.__webglFramebuffer[0], u) : PA(D.__webglFramebuffer, u);
    } else if (Z) {
      D.__webglDepthbuffer = [];
      for (let q = 0; q < 6; q++)
        if ((e.bindFramebuffer(s.FRAMEBUFFER, D.__webglFramebuffer[q]), D.__webglDepthbuffer[q] === void 0))
          ((D.__webglDepthbuffer[q] = s.createRenderbuffer()), xA(D.__webglDepthbuffer[q], u, !1));
        else {
          const K = u.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT,
            H = D.__webglDepthbuffer[q];
          (s.bindRenderbuffer(s.RENDERBUFFER, H), s.framebufferRenderbuffer(s.FRAMEBUFFER, K, s.RENDERBUFFER, H));
        }
    } else {
      const q = u.texture.mipmaps;
      if (
        (q && q.length > 0
          ? e.bindFramebuffer(s.FRAMEBUFFER, D.__webglFramebuffer[0])
          : e.bindFramebuffer(s.FRAMEBUFFER, D.__webglFramebuffer),
        D.__webglDepthbuffer === void 0)
      )
        ((D.__webglDepthbuffer = s.createRenderbuffer()), xA(D.__webglDepthbuffer, u, !1));
      else {
        const K = u.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT,
          H = D.__webglDepthbuffer;
        (s.bindRenderbuffer(s.RENDERBUFFER, H), s.framebufferRenderbuffer(s.FRAMEBUFFER, K, s.RENDERBUFFER, H));
      }
    }
    e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function Qe(u, D, Z) {
    const q = t.get(u);
    (D !== void 0 && dA(q.__webglFramebuffer, u, u.texture, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, 0),
      Z !== void 0 && WA(u));
  }
  function k(u) {
    const D = u.texture,
      Z = t.get(u),
      q = t.get(D);
    u.addEventListener("dispose", m);
    const K = u.textures,
      H = u.isWebGLCubeRenderTarget === !0,
      BA = K.length > 1;
    if (
      (BA ||
        (q.__webglTexture === void 0 && (q.__webglTexture = s.createTexture()),
        (q.__version = D.version),
        g.memory.textures++),
      H)
    ) {
      Z.__webglFramebuffer = [];
      for (let nA = 0; nA < 6; nA++)
        if (D.mipmaps && D.mipmaps.length > 0) {
          Z.__webglFramebuffer[nA] = [];
          for (let wA = 0; wA < D.mipmaps.length; wA++) Z.__webglFramebuffer[nA][wA] = s.createFramebuffer();
        } else Z.__webglFramebuffer[nA] = s.createFramebuffer();
    } else {
      if (D.mipmaps && D.mipmaps.length > 0) {
        Z.__webglFramebuffer = [];
        for (let nA = 0; nA < D.mipmaps.length; nA++) Z.__webglFramebuffer[nA] = s.createFramebuffer();
      } else Z.__webglFramebuffer = s.createFramebuffer();
      if (BA)
        for (let nA = 0, wA = K.length; nA < wA; nA++) {
          const zA = t.get(K[nA]);
          zA.__webglTexture === void 0 && ((zA.__webglTexture = s.createTexture()), g.memory.textures++);
        }
      if (u.samples > 0 && vA(u) === !1) {
        ((Z.__webglMultisampledFramebuffer = s.createFramebuffer()),
          (Z.__webglColorRenderbuffer = []),
          e.bindFramebuffer(s.FRAMEBUFFER, Z.__webglMultisampledFramebuffer));
        for (let nA = 0; nA < K.length; nA++) {
          const wA = K[nA];
          ((Z.__webglColorRenderbuffer[nA] = s.createRenderbuffer()),
            s.bindRenderbuffer(s.RENDERBUFFER, Z.__webglColorRenderbuffer[nA]));
          const zA = a.convert(wA.format, wA.colorSpace),
            aA = a.convert(wA.type),
            CA = p(wA.internalFormat, zA, aA, wA.colorSpace, u.isXRRenderTarget === !0),
            LA = fe(u);
          (s.renderbufferStorageMultisample(s.RENDERBUFFER, LA, CA, u.width, u.height),
            s.framebufferRenderbuffer(
              s.FRAMEBUFFER,
              s.COLOR_ATTACHMENT0 + nA,
              s.RENDERBUFFER,
              Z.__webglColorRenderbuffer[nA],
            ));
        }
        (s.bindRenderbuffer(s.RENDERBUFFER, null),
          u.depthBuffer &&
            ((Z.__webglDepthRenderbuffer = s.createRenderbuffer()), xA(Z.__webglDepthRenderbuffer, u, !0)),
          e.bindFramebuffer(s.FRAMEBUFFER, null));
      }
    }
    if (H) {
      (e.bindTexture(s.TEXTURE_CUBE_MAP, q.__webglTexture), oA(s.TEXTURE_CUBE_MAP, D));
      for (let nA = 0; nA < 6; nA++)
        if (D.mipmaps && D.mipmaps.length > 0)
          for (let wA = 0; wA < D.mipmaps.length; wA++)
            dA(Z.__webglFramebuffer[nA][wA], u, D, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + nA, wA);
        else dA(Z.__webglFramebuffer[nA], u, D, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + nA, 0);
      (w(D) && B(s.TEXTURE_CUBE_MAP), e.unbindTexture());
    } else if (BA) {
      for (let nA = 0, wA = K.length; nA < wA; nA++) {
        const zA = K[nA],
          aA = t.get(zA);
        let CA = s.TEXTURE_2D;
        ((u.isWebGL3DRenderTarget || u.isWebGLArrayRenderTarget) &&
          (CA = u.isWebGL3DRenderTarget ? s.TEXTURE_3D : s.TEXTURE_2D_ARRAY),
          e.bindTexture(CA, aA.__webglTexture),
          oA(CA, zA),
          dA(Z.__webglFramebuffer, u, zA, s.COLOR_ATTACHMENT0 + nA, CA, 0),
          w(zA) && B(CA));
      }
      e.unbindTexture();
    } else {
      let nA = s.TEXTURE_2D;
      if (
        ((u.isWebGL3DRenderTarget || u.isWebGLArrayRenderTarget) &&
          (nA = u.isWebGL3DRenderTarget ? s.TEXTURE_3D : s.TEXTURE_2D_ARRAY),
        e.bindTexture(nA, q.__webglTexture),
        oA(nA, D),
        D.mipmaps && D.mipmaps.length > 0)
      )
        for (let wA = 0; wA < D.mipmaps.length; wA++)
          dA(Z.__webglFramebuffer[wA], u, D, s.COLOR_ATTACHMENT0, nA, wA);
      else dA(Z.__webglFramebuffer, u, D, s.COLOR_ATTACHMENT0, nA, 0);
      (w(D) && B(nA), e.unbindTexture());
    }
    u.depthBuffer && WA(u);
  }
  function UA(u) {
    const D = u.textures;
    for (let Z = 0, q = D.length; Z < q; Z++) {
      const K = D[Z];
      if (w(K)) {
        const H = z(u),
          BA = t.get(K).__webglTexture;
        (e.bindTexture(H, BA), B(H), e.unbindTexture());
      }
    }
  }
  const ZA = [],
    XA = [];
  function pA(u) {
    if (u.samples > 0) {
      if (vA(u) === !1) {
        const D = u.textures,
          Z = u.width,
          q = u.height;
        let K = s.COLOR_BUFFER_BIT;
        const H = u.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT,
          BA = t.get(u),
          nA = D.length > 1;
        if (nA)
          for (let zA = 0; zA < D.length; zA++)
            (e.bindFramebuffer(s.FRAMEBUFFER, BA.__webglMultisampledFramebuffer),
              s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + zA, s.RENDERBUFFER, null),
              e.bindFramebuffer(s.FRAMEBUFFER, BA.__webglFramebuffer),
              s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + zA, s.TEXTURE_2D, null, 0));
        e.bindFramebuffer(s.READ_FRAMEBUFFER, BA.__webglMultisampledFramebuffer);
        const wA = u.texture.mipmaps;
        wA && wA.length > 0
          ? e.bindFramebuffer(s.DRAW_FRAMEBUFFER, BA.__webglFramebuffer[0])
          : e.bindFramebuffer(s.DRAW_FRAMEBUFFER, BA.__webglFramebuffer);
        for (let zA = 0; zA < D.length; zA++) {
          if (
            (u.resolveDepthBuffer &&
              (u.depthBuffer && (K |= s.DEPTH_BUFFER_BIT),
              u.stencilBuffer && u.resolveStencilBuffer && (K |= s.STENCIL_BUFFER_BIT)),
            nA)
          ) {
            s.framebufferRenderbuffer(
              s.READ_FRAMEBUFFER,
              s.COLOR_ATTACHMENT0,
              s.RENDERBUFFER,
              BA.__webglColorRenderbuffer[zA],
            );
            const aA = t.get(D[zA]).__webglTexture;
            s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, aA, 0);
          }
          (s.blitFramebuffer(0, 0, Z, q, 0, 0, Z, q, K, s.NEAREST),
            r === !0 &&
              ((ZA.length = 0),
              (XA.length = 0),
              ZA.push(s.COLOR_ATTACHMENT0 + zA),
              u.depthBuffer &&
                u.resolveDepthBuffer === !1 &&
                (ZA.push(H), XA.push(H), s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, XA)),
              s.invalidateFramebuffer(s.READ_FRAMEBUFFER, ZA)));
        }
        if ((e.bindFramebuffer(s.READ_FRAMEBUFFER, null), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), nA))
          for (let zA = 0; zA < D.length; zA++) {
            (e.bindFramebuffer(s.FRAMEBUFFER, BA.__webglMultisampledFramebuffer),
              s.framebufferRenderbuffer(
                s.FRAMEBUFFER,
                s.COLOR_ATTACHMENT0 + zA,
                s.RENDERBUFFER,
                BA.__webglColorRenderbuffer[zA],
              ));
            const aA = t.get(D[zA]).__webglTexture;
            (e.bindFramebuffer(s.FRAMEBUFFER, BA.__webglFramebuffer),
              s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + zA, s.TEXTURE_2D, aA, 0));
          }
        e.bindFramebuffer(s.DRAW_FRAMEBUFFER, BA.__webglMultisampledFramebuffer);
      } else if (u.depthBuffer && u.resolveDepthBuffer === !1 && r) {
        const D = u.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT;
        s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, [D]);
      }
    }
  }
  function fe(u) {
    return Math.min(n.maxSamples, u.samples);
  }
  function vA(u) {
    const D = t.get(u);
    return u.samples > 0 && A.has("WEBGL_multisampled_render_to_texture") === !0 && D.__useRenderToTexture !== !1;
  }
  function bA(u) {
    const D = g.render.frame;
    I.get(u) !== D && (I.set(u, D), u.update());
  }
  function oe(u, D) {
    const Z = u.colorSpace,
      q = u.format,
      K = u.type;
    return (
      u.isCompressedTexture === !0 ||
        u.isVideoTexture === !0 ||
        (Z !== qe &&
          Z !== dn &&
          (KA.getTransfer(Z) === ge
            ? (q !== wt || K !== yt) &&
              console.warn(
                "THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.",
              )
            : console.error("THREE.WebGLTextures: Unsupported texture color space:", Z))),
      D
    );
  }
  function ce(u) {
    return (
      typeof HTMLImageElement < "u" && u instanceof HTMLImageElement
        ? ((f.width = u.naturalWidth || u.width), (f.height = u.naturalHeight || u.height))
        : typeof VideoFrame < "u" && u instanceof VideoFrame
          ? ((f.width = u.displayWidth), (f.height = u.displayHeight))
          : ((f.width = u.width), (f.height = u.height)),
      f
    );
  }
  ((this.allocateTextureUnit = X),
    (this.resetTextureUnits = S),
    (this.setTexture2D = y),
    (this.setTexture2DArray = V),
    (this.setTexture3D = R),
    (this.setTextureCube = F),
    (this.rebindTextures = Qe),
    (this.setupRenderTarget = k),
    (this.updateRenderTargetMipmap = UA),
    (this.updateMultisampleRenderTarget = pA),
    (this.setupDepthRenderbuffer = WA),
    (this.setupFrameBufferTexture = dA),
    (this.useMultisampledRTT = vA));
}
function iD(s, A) {
  function e(t, n = dn) {
    let a;
    const g = KA.getTransfer(n);
    if (t === yt) return s.UNSIGNED_BYTE;
    if (t === nf) return s.UNSIGNED_SHORT_4_4_4_4;
    if (t === sf) return s.UNSIGNED_SHORT_5_5_5_1;
    if (t === xC) return s.UNSIGNED_INT_5_9_9_9_REV;
    if (t === XC) return s.UNSIGNED_INT_10F_11F_11F_REV;
    if (t === LC) return s.BYTE;
    if (t === SC) return s.SHORT;
    if (t === pa) return s.UNSIGNED_SHORT;
    if (t === tf) return s.INT;
    if (t === Rn) return s.UNSIGNED_INT;
    if (t === Qt) return s.FLOAT;
    if (t === Un) return s.HALF_FLOAT;
    if (t === WC) return s.ALPHA;
    if (t === VC) return s.RGB;
    if (t === wt) return s.RGBA;
    if (t === za) return s.DEPTH_COMPONENT;
    if (t === Ea) return s.DEPTH_STENCIL;
    if (t === Ug) return s.RED;
    if (t === af) return s.RED_INTEGER;
    if (t === ZC) return s.RG;
    if (t === gf) return s.RG_INTEGER;
    if (t === rf) return s.RGBA_INTEGER;
    if (t === zg || t === Eg || t === Mg || t === Pg)
      if (g === ge)
        if (((a = A.get("WEBGL_compressed_texture_s3tc_srgb")), a !== null)) {
          if (t === zg) return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (t === Eg) return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (t === Mg) return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (t === Pg) return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      else if (((a = A.get("WEBGL_compressed_texture_s3tc")), a !== null)) {
        if (t === zg) return a.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (t === Eg) return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (t === Mg) return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (t === Pg) return a.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    if (t === Cr || t === or || t === cr || t === Br)
      if (((a = A.get("WEBGL_compressed_texture_pvrtc")), a !== null)) {
        if (t === Cr) return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (t === or) return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (t === cr) return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (t === Br) return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    if (t === wr || t === Xg || t === lr)
      if (((a = A.get("WEBGL_compressed_texture_etc")), a !== null)) {
        if (t === wr || t === Xg) return g === ge ? a.COMPRESSED_SRGB8_ETC2 : a.COMPRESSED_RGB8_ETC2;
        if (t === lr) return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : a.COMPRESSED_RGBA8_ETC2_EAC;
      } else return null;
    if (
      t === dr ||
      t === vr ||
      t === Dr ||
      t === pr ||
      t === ur ||
      t === zr ||
      t === Er ||
      t === Mr ||
      t === Pr ||
      t === br ||
      t === Qr ||
      t === hr ||
      t === mr ||
      t === yr
    )
      if (((a = A.get("WEBGL_compressed_texture_astc")), a !== null)) {
        if (t === dr) return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : a.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (t === vr) return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : a.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (t === Dr) return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : a.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (t === pr) return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : a.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (t === ur) return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : a.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (t === zr) return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : a.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (t === Er) return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : a.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (t === Mr) return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : a.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (t === Pr) return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : a.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (t === br) return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : a.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (t === Qr) return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : a.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (t === hr)
          return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : a.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (t === mr)
          return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : a.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (t === yr)
          return g === ge ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : a.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    if (t === kr || t === Nr || t === Lr)
      if (((a = A.get("EXT_texture_compression_bptc")), a !== null)) {
        if (t === kr) return g === ge ? a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : a.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (t === Nr) return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (t === Lr) return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    if (t === Sr || t === xr || t === Xr || t === Wr)
      if (((a = A.get("EXT_texture_compression_rgtc")), a !== null)) {
        if (t === Sr) return a.COMPRESSED_RED_RGTC1_EXT;
        if (t === xr) return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (t === Xr) return a.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (t === Wr) return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    return t === ua ? s.UNSIGNED_INT_24_8 : s[t] !== void 0 ? s[t] : null;
  }
  return { convert: e };
}
const rD = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
  fD = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class ID {
  constructor() {
    ((this.texture = null), (this.mesh = null), (this.depthNear = 0), (this.depthFar = 0));
  }
  init(A, e) {
    if (this.texture === null) {
      const t = new ao(A.texture);
      ((A.depthNear !== e.depthNear || A.depthFar !== e.depthFar) &&
        ((this.depthNear = A.depthNear), (this.depthFar = A.depthFar)),
        (this.texture = t));
    }
  }
  getMesh(A) {
    if (this.texture !== null && this.mesh === null) {
      const e = A.cameras[0].viewport,
        t = new Dt({
          vertexShader: rD,
          fragmentShader: fD,
          uniforms: {
            depthColor: { value: this.texture },
            depthWidth: { value: e.z },
            depthHeight: { value: e.w },
          },
        });
      this.mesh = new le(new it(20, 20), t);
    }
    return this.mesh;
  }
  reset() {
    ((this.texture = null), (this.mesh = null));
  }
  getDepthTexture() {
    return this.texture;
  }
}
class CD extends Ts {
  constructor(A, e) {
    super();
    const t = this;
    let n = null,
      a = 1,
      g = null,
      i = "local-floor",
      r = 1,
      f = null,
      I = null,
      C = null,
      o = null,
      c = null,
      l = null;
    const v = typeof XRWebGLBinding < "u",
      w = new ID(),
      B = {},
      z = e.getContextAttributes();
    let p = null,
      d = null;
    const M = [],
      Q = [],
      m = new GA();
    let N = null;
    const P = new Xe();
    P.viewport = new Ae();
    const E = new Xe();
    E.viewport = new Ae();
    const h = [P, E],
      S = new Ew();
    let X = null,
      J = null;
    ((this.cameraAutoUpdate = !0),
      (this.enabled = !1),
      (this.isPresenting = !1),
      (this.getController = function (U) {
        let eA = M[U];
        return (eA === void 0 && ((eA = new mi()), (M[U] = eA)), eA.getTargetRaySpace());
      }),
      (this.getControllerGrip = function (U) {
        let eA = M[U];
        return (eA === void 0 && ((eA = new mi()), (M[U] = eA)), eA.getGripSpace());
      }),
      (this.getHand = function (U) {
        let eA = M[U];
        return (eA === void 0 && ((eA = new mi()), (M[U] = eA)), eA.getHandSpace());
      }));
    function y(U) {
      const eA = Q.indexOf(U.inputSource);
      if (eA === -1) return;
      const dA = M[eA];
      dA !== void 0 &&
        (dA.update(U.inputSource, U.frame, f || g), dA.dispatchEvent({ type: U.type, data: U.inputSource }));
    }
    function V() {
      (n.removeEventListener("select", y),
        n.removeEventListener("selectstart", y),
        n.removeEventListener("selectend", y),
        n.removeEventListener("squeeze", y),
        n.removeEventListener("squeezestart", y),
        n.removeEventListener("squeezeend", y),
        n.removeEventListener("end", V),
        n.removeEventListener("inputsourceschange", R));
      for (let U = 0; U < M.length; U++) {
        const eA = Q[U];
        eA !== null && ((Q[U] = null), M[U].disconnect(eA));
      }
      ((X = null), (J = null), w.reset());
      for (const U in B) delete B[U];
      (A.setRenderTarget(p),
        (c = null),
        (o = null),
        (C = null),
        (n = null),
        (d = null),
        NA.stop(),
        (t.isPresenting = !1),
        A.setPixelRatio(N),
        A.setSize(m.width, m.height, !1),
        t.dispatchEvent({ type: "sessionend" }));
    }
    ((this.setFramebufferScaleFactor = function (U) {
      ((a = U),
        t.isPresenting === !0 &&
          console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting."));
    }),
      (this.setReferenceSpaceType = function (U) {
        ((i = U),
          t.isPresenting === !0 &&
            console.warn("THREE.WebXRManager: Cannot change reference space type while presenting."));
      }),
      (this.getReferenceSpace = function () {
        return f || g;
      }),
      (this.setReferenceSpace = function (U) {
        f = U;
      }),
      (this.getBaseLayer = function () {
        return o !== null ? o : c;
      }),
      (this.getBinding = function () {
        return (C === null && v && (C = new XRWebGLBinding(n, e)), C);
      }),
      (this.getFrame = function () {
        return l;
      }),
      (this.getSession = function () {
        return n;
      }),
      (this.setSession = async function (U) {
        if (((n = U), n !== null)) {
          if (
            ((p = A.getRenderTarget()),
            n.addEventListener("select", y),
            n.addEventListener("selectstart", y),
            n.addEventListener("selectend", y),
            n.addEventListener("squeeze", y),
            n.addEventListener("squeezestart", y),
            n.addEventListener("squeezeend", y),
            n.addEventListener("end", V),
            n.addEventListener("inputsourceschange", R),
            z.xrCompatible !== !0 && (await e.makeXRCompatible()),
            (N = A.getPixelRatio()),
            A.getSize(m),
            v && "createProjectionLayer" in XRWebGLBinding.prototype)
          ) {
            let dA = null,
              xA = null,
              PA = null;
            z.depth &&
              ((PA = z.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24),
              (dA = z.stencil ? Ea : za),
              (xA = z.stencil ? ua : Rn));
            const WA = { colorFormat: e.RGBA8, depthFormat: PA, scaleFactor: a };
            ((C = this.getBinding()),
              (o = C.createProjectionLayer(WA)),
              n.updateRenderState({ layers: [o] }),
              A.setPixelRatio(1),
              A.setSize(o.textureWidth, o.textureHeight, !1),
              (d = new Gt(o.textureWidth, o.textureHeight, {
                format: wt,
                type: yt,
                depthTexture: new so(
                  o.textureWidth,
                  o.textureHeight,
                  xA,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  dA,
                ),
                stencilBuffer: z.stencil,
                colorSpace: A.outputColorSpace,
                samples: z.antialias ? 4 : 0,
                resolveDepthBuffer: o.ignoreDepthValues === !1,
                resolveStencilBuffer: o.ignoreDepthValues === !1,
              })));
          } else {
            const dA = {
              antialias: z.antialias,
              alpha: !0,
              depth: z.depth,
              stencil: z.stencil,
              framebufferScaleFactor: a,
            };
            ((c = new XRWebGLLayer(n, e, dA)),
              n.updateRenderState({ baseLayer: c }),
              A.setPixelRatio(1),
              A.setSize(c.framebufferWidth, c.framebufferHeight, !1),
              (d = new Gt(c.framebufferWidth, c.framebufferHeight, {
                format: wt,
                type: yt,
                colorSpace: A.outputColorSpace,
                stencilBuffer: z.stencil,
                resolveDepthBuffer: c.ignoreDepthValues === !1,
                resolveStencilBuffer: c.ignoreDepthValues === !1,
              })));
          }
          ((d.isXRRenderTarget = !0),
            this.setFoveation(r),
            (f = null),
            (g = await n.requestReferenceSpace(i)),
            NA.setContext(n),
            NA.start(),
            (t.isPresenting = !0),
            t.dispatchEvent({ type: "sessionstart" }));
        }
      }),
      (this.getEnvironmentBlendMode = function () {
        if (n !== null) return n.environmentBlendMode;
      }),
      (this.getDepthTexture = function () {
        return w.getDepthTexture();
      }));
    function R(U) {
      for (let eA = 0; eA < U.removed.length; eA++) {
        const dA = U.removed[eA],
          xA = Q.indexOf(dA);
        xA >= 0 && ((Q[xA] = null), M[xA].disconnect(dA));
      }
      for (let eA = 0; eA < U.added.length; eA++) {
        const dA = U.added[eA];
        let xA = Q.indexOf(dA);
        if (xA === -1) {
          for (let WA = 0; WA < M.length; WA++)
            if (WA >= Q.length) {
              (Q.push(dA), (xA = WA));
              break;
            } else if (Q[WA] === null) {
              ((Q[WA] = dA), (xA = WA));
              break;
            }
          if (xA === -1) break;
        }
        const PA = M[xA];
        PA && PA.connect(dA);
      }
    }
    const F = new W(),
      O = new W();
    function $(U, eA, dA) {
      (F.setFromMatrixPosition(eA.matrixWorld), O.setFromMatrixPosition(dA.matrixWorld));
      const xA = F.distanceTo(O),
        PA = eA.projectionMatrix.elements,
        WA = dA.projectionMatrix.elements,
        Qe = PA[14] / (PA[10] - 1),
        k = PA[14] / (PA[10] + 1),
        UA = (PA[9] + 1) / PA[5],
        ZA = (PA[9] - 1) / PA[5],
        XA = (PA[8] - 1) / PA[0],
        pA = (WA[8] + 1) / WA[0],
        fe = Qe * XA,
        vA = Qe * pA,
        bA = xA / (-XA + pA),
        oe = bA * -XA;
      if (
        (eA.matrixWorld.decompose(U.position, U.quaternion, U.scale),
        U.translateX(oe),
        U.translateZ(bA),
        U.matrixWorld.compose(U.position, U.quaternion, U.scale),
        U.matrixWorldInverse.copy(U.matrixWorld).invert(),
        PA[10] === -1)
      )
        (U.projectionMatrix.copy(eA.projectionMatrix), U.projectionMatrixInverse.copy(eA.projectionMatrixInverse));
      else {
        const ce = Qe + bA,
          u = k + bA,
          D = fe - oe,
          Z = vA + (xA - oe),
          q = ((UA * k) / u) * ce,
          K = ((ZA * k) / u) * ce;
        (U.projectionMatrix.makePerspective(D, Z, q, K, ce, u),
          U.projectionMatrixInverse.copy(U.projectionMatrix).invert());
      }
    }
    function AA(U, eA) {
      (eA === null ? U.matrixWorld.copy(U.matrix) : U.matrixWorld.multiplyMatrices(eA.matrixWorld, U.matrix),
        U.matrixWorldInverse.copy(U.matrixWorld).invert());
    }
    this.updateCamera = function (U) {
      if (n === null) return;
      let eA = U.near,
        dA = U.far;
      (w.texture !== null && (w.depthNear > 0 && (eA = w.depthNear), w.depthFar > 0 && (dA = w.depthFar)),
        (S.near = E.near = P.near = eA),
        (S.far = E.far = P.far = dA),
        (X !== S.near || J !== S.far) &&
          (n.updateRenderState({ depthNear: S.near, depthFar: S.far }), (X = S.near), (J = S.far)),
        (S.layers.mask = U.layers.mask | 6),
        (P.layers.mask = S.layers.mask & 3),
        (E.layers.mask = S.layers.mask & 5));
      const xA = U.parent,
        PA = S.cameras;
      AA(S, xA);
      for (let WA = 0; WA < PA.length; WA++) AA(PA[WA], xA);
      (PA.length === 2 ? $(S, P, E) : S.projectionMatrix.copy(P.projectionMatrix), oA(U, S, xA));
    };
    function oA(U, eA, dA) {
      (dA === null
        ? U.matrix.copy(eA.matrixWorld)
        : (U.matrix.copy(dA.matrixWorld), U.matrix.invert(), U.matrix.multiply(eA.matrixWorld)),
        U.matrix.decompose(U.position, U.quaternion, U.scale),
        U.updateMatrixWorld(!0),
        U.projectionMatrix.copy(eA.projectionMatrix),
        U.projectionMatrixInverse.copy(eA.projectionMatrixInverse),
        U.isPerspectiveCamera && ((U.fov = xs * 2 * Math.atan(1 / U.projectionMatrix.elements[5])), (U.zoom = 1)));
    }
    ((this.getCamera = function () {
      return S;
    }),
      (this.getFoveation = function () {
        if (!(o === null && c === null)) return r;
      }),
      (this.setFoveation = function (U) {
        ((r = U),
          o !== null && (o.fixedFoveation = U),
          c !== null && c.fixedFoveation !== void 0 && (c.fixedFoveation = U));
      }),
      (this.hasDepthSensing = function () {
        return w.texture !== null;
      }),
      (this.getDepthSensingMesh = function () {
        return w.getMesh(S);
      }),
      (this.getCameraTexture = function (U) {
        return B[U];
      }));
    let fA = null;
    function QA(U, eA) {
      if (((I = eA.getViewerPose(f || g)), (l = eA), I !== null)) {
        const dA = I.views;
        c !== null && (A.setRenderTargetFramebuffer(d, c.framebuffer), A.setRenderTarget(d));
        let xA = !1;
        dA.length !== S.cameras.length && ((S.cameras.length = 0), (xA = !0));
        for (let k = 0; k < dA.length; k++) {
          const UA = dA[k];
          let ZA = null;
          if (c !== null) ZA = c.getViewport(UA);
          else {
            const pA = C.getViewSubImage(o, UA);
            ((ZA = pA.viewport),
              k === 0 &&
                (A.setRenderTargetTextures(d, pA.colorTexture, pA.depthStencilTexture), A.setRenderTarget(d)));
          }
          let XA = h[k];
          (XA === void 0 && ((XA = new Xe()), XA.layers.enable(k), (XA.viewport = new Ae()), (h[k] = XA)),
            XA.matrix.fromArray(UA.transform.matrix),
            XA.matrix.decompose(XA.position, XA.quaternion, XA.scale),
            XA.projectionMatrix.fromArray(UA.projectionMatrix),
            XA.projectionMatrixInverse.copy(XA.projectionMatrix).invert(),
            XA.viewport.set(ZA.x, ZA.y, ZA.width, ZA.height),
            k === 0 && (S.matrix.copy(XA.matrix), S.matrix.decompose(S.position, S.quaternion, S.scale)),
            xA === !0 && S.cameras.push(XA));
        }
        const PA = n.enabledFeatures;
        if (PA && PA.includes("depth-sensing") && n.depthUsage == "gpu-optimized" && v) {
          C = t.getBinding();
          const k = C.getDepthInformation(dA[0]);
          k && k.isValid && k.texture && w.init(k, n.renderState);
        }
        if (PA && PA.includes("camera-access") && v) {
          (A.state.unbindTexture(), (C = t.getBinding()));
          for (let k = 0; k < dA.length; k++) {
            const UA = dA[k].camera;
            if (UA) {
              let ZA = B[UA];
              ZA || ((ZA = new ao()), (B[UA] = ZA));
              const XA = C.getCameraImage(UA);
              ZA.sourceTexture = XA;
            }
          }
        }
      }
      for (let dA = 0; dA < M.length; dA++) {
        const xA = Q[dA],
          PA = M[dA];
        xA !== null && PA !== void 0 && PA.update(xA, eA, f || g);
      }
      (fA && fA(U, eA), eA.detectedPlanes && t.dispatchEvent({ type: "planesdetected", data: eA }), (l = null));
    }
    const NA = new Io();
    (NA.setAnimationLoop(QA),
      (this.setAnimationLoop = function (U) {
        fA = U;
      }),
      (this.dispose = function () {}));
  }
}
const Xn = new kt(),
  oD = new OA();
function cD(s, A) {
  function e(w, B) {
    (w.matrixAutoUpdate === !0 && w.updateMatrix(), B.value.copy(w.matrix));
  }
  function t(w, B) {
    (B.color.getRGB(w.fogColor.value, qC(s)),
      B.isFog
        ? ((w.fogNear.value = B.near), (w.fogFar.value = B.far))
        : B.isFogExp2 && (w.fogDensity.value = B.density));
  }
  function n(w, B, z, p, d) {
    B.isMeshBasicMaterial || B.isMeshLambertMaterial
      ? a(w, B)
      : B.isMeshToonMaterial
        ? (a(w, B), C(w, B))
        : B.isMeshPhongMaterial
          ? (a(w, B), I(w, B))
          : B.isMeshStandardMaterial
            ? (a(w, B), o(w, B), B.isMeshPhysicalMaterial && c(w, B, d))
            : B.isMeshMatcapMaterial
              ? (a(w, B), l(w, B))
              : B.isMeshDepthMaterial
                ? a(w, B)
                : B.isMeshDistanceMaterial
                  ? (a(w, B), v(w, B))
                  : B.isMeshNormalMaterial
                    ? a(w, B)
                    : B.isLineBasicMaterial
                      ? (g(w, B), B.isLineDashedMaterial && i(w, B))
                      : B.isPointsMaterial
                        ? r(w, B, z, p)
                        : B.isSpriteMaterial
                          ? f(w, B)
                          : B.isShadowMaterial
                            ? (w.color.value.copy(B.color), (w.opacity.value = B.opacity))
                            : B.isShaderMaterial && (B.uniformsNeedUpdate = !1);
  }
  function a(w, B) {
    ((w.opacity.value = B.opacity),
      B.color && w.diffuse.value.copy(B.color),
      B.emissive && w.emissive.value.copy(B.emissive).multiplyScalar(B.emissiveIntensity),
      B.map && ((w.map.value = B.map), e(B.map, w.mapTransform)),
      B.alphaMap && ((w.alphaMap.value = B.alphaMap), e(B.alphaMap, w.alphaMapTransform)),
      B.bumpMap &&
        ((w.bumpMap.value = B.bumpMap),
        e(B.bumpMap, w.bumpMapTransform),
        (w.bumpScale.value = B.bumpScale),
        B.side === Ye && (w.bumpScale.value *= -1)),
      B.normalMap &&
        ((w.normalMap.value = B.normalMap),
        e(B.normalMap, w.normalMapTransform),
        w.normalScale.value.copy(B.normalScale),
        B.side === Ye && w.normalScale.value.negate()),
      B.displacementMap &&
        ((w.displacementMap.value = B.displacementMap),
        e(B.displacementMap, w.displacementMapTransform),
        (w.displacementScale.value = B.displacementScale),
        (w.displacementBias.value = B.displacementBias)),
      B.emissiveMap && ((w.emissiveMap.value = B.emissiveMap), e(B.emissiveMap, w.emissiveMapTransform)),
      B.specularMap && ((w.specularMap.value = B.specularMap), e(B.specularMap, w.specularMapTransform)),
      B.alphaTest > 0 && (w.alphaTest.value = B.alphaTest));
    const z = A.get(B),
      p = z.envMap,
      d = z.envMapRotation;
    (p &&
      ((w.envMap.value = p),
      Xn.copy(d),
      (Xn.x *= -1),
      (Xn.y *= -1),
      (Xn.z *= -1),
      p.isCubeTexture && p.isRenderTargetTexture === !1 && ((Xn.y *= -1), (Xn.z *= -1)),
      w.envMapRotation.value.setFromMatrix4(oD.makeRotationFromEuler(Xn)),
      (w.flipEnvMap.value = p.isCubeTexture && p.isRenderTargetTexture === !1 ? -1 : 1),
      (w.reflectivity.value = B.reflectivity),
      (w.ior.value = B.ior),
      (w.refractionRatio.value = B.refractionRatio)),
      B.lightMap &&
        ((w.lightMap.value = B.lightMap),
        (w.lightMapIntensity.value = B.lightMapIntensity),
        e(B.lightMap, w.lightMapTransform)),
      B.aoMap &&
        ((w.aoMap.value = B.aoMap), (w.aoMapIntensity.value = B.aoMapIntensity), e(B.aoMap, w.aoMapTransform)));
  }
  function g(w, B) {
    (w.diffuse.value.copy(B.color),
      (w.opacity.value = B.opacity),
      B.map && ((w.map.value = B.map), e(B.map, w.mapTransform)));
  }
  function i(w, B) {
    ((w.dashSize.value = B.dashSize), (w.totalSize.value = B.dashSize + B.gapSize), (w.scale.value = B.scale));
  }
  function r(w, B, z, p) {
    (w.diffuse.value.copy(B.color),
      (w.opacity.value = B.opacity),
      (w.size.value = B.size * z),
      (w.scale.value = p * 0.5),
      B.map && ((w.map.value = B.map), e(B.map, w.uvTransform)),
      B.alphaMap && ((w.alphaMap.value = B.alphaMap), e(B.alphaMap, w.alphaMapTransform)),
      B.alphaTest > 0 && (w.alphaTest.value = B.alphaTest));
  }
  function f(w, B) {
    (w.diffuse.value.copy(B.color),
      (w.opacity.value = B.opacity),
      (w.rotation.value = B.rotation),
      B.map && ((w.map.value = B.map), e(B.map, w.mapTransform)),
      B.alphaMap && ((w.alphaMap.value = B.alphaMap), e(B.alphaMap, w.alphaMapTransform)),
      B.alphaTest > 0 && (w.alphaTest.value = B.alphaTest));
  }
  function I(w, B) {
    (w.specular.value.copy(B.specular), (w.shininess.value = Math.max(B.shininess, 1e-4)));
  }
  function C(w, B) {
    B.gradientMap && (w.gradientMap.value = B.gradientMap);
  }
  function o(w, B) {
    ((w.metalness.value = B.metalness),
      B.metalnessMap && ((w.metalnessMap.value = B.metalnessMap), e(B.metalnessMap, w.metalnessMapTransform)),
      (w.roughness.value = B.roughness),
      B.roughnessMap && ((w.roughnessMap.value = B.roughnessMap), e(B.roughnessMap, w.roughnessMapTransform)),
      B.envMap && (w.envMapIntensity.value = B.envMapIntensity));
  }
  function c(w, B, z) {
    ((w.ior.value = B.ior),
      B.sheen > 0 &&
        (w.sheenColor.value.copy(B.sheenColor).multiplyScalar(B.sheen),
        (w.sheenRoughness.value = B.sheenRoughness),
        B.sheenColorMap &&
          ((w.sheenColorMap.value = B.sheenColorMap), e(B.sheenColorMap, w.sheenColorMapTransform)),
        B.sheenRoughnessMap &&
          ((w.sheenRoughnessMap.value = B.sheenRoughnessMap),
          e(B.sheenRoughnessMap, w.sheenRoughnessMapTransform))),
      B.clearcoat > 0 &&
        ((w.clearcoat.value = B.clearcoat),
        (w.clearcoatRoughness.value = B.clearcoatRoughness),
        B.clearcoatMap && ((w.clearcoatMap.value = B.clearcoatMap), e(B.clearcoatMap, w.clearcoatMapTransform)),
        B.clearcoatRoughnessMap &&
          ((w.clearcoatRoughnessMap.value = B.clearcoatRoughnessMap),
          e(B.clearcoatRoughnessMap, w.clearcoatRoughnessMapTransform)),
        B.clearcoatNormalMap &&
          ((w.clearcoatNormalMap.value = B.clearcoatNormalMap),
          e(B.clearcoatNormalMap, w.clearcoatNormalMapTransform),
          w.clearcoatNormalScale.value.copy(B.clearcoatNormalScale),
          B.side === Ye && w.clearcoatNormalScale.value.negate())),
      B.dispersion > 0 && (w.dispersion.value = B.dispersion),
      B.iridescence > 0 &&
        ((w.iridescence.value = B.iridescence),
        (w.iridescenceIOR.value = B.iridescenceIOR),
        (w.iridescenceThicknessMinimum.value = B.iridescenceThicknessRange[0]),
        (w.iridescenceThicknessMaximum.value = B.iridescenceThicknessRange[1]),
        B.iridescenceMap &&
          ((w.iridescenceMap.value = B.iridescenceMap), e(B.iridescenceMap, w.iridescenceMapTransform)),
        B.iridescenceThicknessMap &&
          ((w.iridescenceThicknessMap.value = B.iridescenceThicknessMap),
          e(B.iridescenceThicknessMap, w.iridescenceThicknessMapTransform))),
      B.transmission > 0 &&
        ((w.transmission.value = B.transmission),
        (w.transmissionSamplerMap.value = z.texture),
        w.transmissionSamplerSize.value.set(z.width, z.height),
        B.transmissionMap &&
          ((w.transmissionMap.value = B.transmissionMap), e(B.transmissionMap, w.transmissionMapTransform)),
        (w.thickness.value = B.thickness),
        B.thicknessMap && ((w.thicknessMap.value = B.thicknessMap), e(B.thicknessMap, w.thicknessMapTransform)),
        (w.attenuationDistance.value = B.attenuationDistance),
        w.attenuationColor.value.copy(B.attenuationColor)),
      B.anisotropy > 0 &&
        (w.anisotropyVector.value.set(
          B.anisotropy * Math.cos(B.anisotropyRotation),
          B.anisotropy * Math.sin(B.anisotropyRotation),
        ),
        B.anisotropyMap &&
          ((w.anisotropyMap.value = B.anisotropyMap), e(B.anisotropyMap, w.anisotropyMapTransform))),
      (w.specularIntensity.value = B.specularIntensity),
      w.specularColor.value.copy(B.specularColor),
      B.specularColorMap &&
        ((w.specularColorMap.value = B.specularColorMap), e(B.specularColorMap, w.specularColorMapTransform)),
      B.specularIntensityMap &&
        ((w.specularIntensityMap.value = B.specularIntensityMap),
        e(B.specularIntensityMap, w.specularIntensityMapTransform)));
  }
  function l(w, B) {
    B.matcap && (w.matcap.value = B.matcap);
  }
  function v(w, B) {
    const z = A.get(B).light;
    (w.referencePosition.value.setFromMatrixPosition(z.matrixWorld),
      (w.nearDistance.value = z.shadow.camera.near),
      (w.farDistance.value = z.shadow.camera.far));
  }
  return { refreshFogUniforms: t, refreshMaterialUniforms: n };
}
function BD(s, A, e, t) {
  let n = {},
    a = {},
    g = [];
  const i = s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);
  function r(z, p) {
    const d = p.program;
    t.uniformBlockBinding(z, d);
  }
  function f(z, p) {
    let d = n[z.id];
    d === void 0 && (l(z), (d = I(z)), (n[z.id] = d), z.addEventListener("dispose", w));
    const M = p.program;
    t.updateUBOMapping(z, M);
    const Q = A.render.frame;
    a[z.id] !== Q && (o(z), (a[z.id] = Q));
  }
  function I(z) {
    const p = C();
    z.__bindingPointIndex = p;
    const d = s.createBuffer(),
      M = z.__size,
      Q = z.usage;
    return (
      s.bindBuffer(s.UNIFORM_BUFFER, d),
      s.bufferData(s.UNIFORM_BUFFER, M, Q),
      s.bindBuffer(s.UNIFORM_BUFFER, null),
      s.bindBufferBase(s.UNIFORM_BUFFER, p, d),
      d
    );
  }
  function C() {
    for (let z = 0; z < i; z++) if (g.indexOf(z) === -1) return (g.push(z), z);
    return (
      console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),
      0
    );
  }
  function o(z) {
    const p = n[z.id],
      d = z.uniforms,
      M = z.__cache;
    s.bindBuffer(s.UNIFORM_BUFFER, p);
    for (let Q = 0, m = d.length; Q < m; Q++) {
      const N = Array.isArray(d[Q]) ? d[Q] : [d[Q]];
      for (let P = 0, E = N.length; P < E; P++) {
        const h = N[P];
        if (c(h, Q, P, M) === !0) {
          const S = h.__offset,
            X = Array.isArray(h.value) ? h.value : [h.value];
          let J = 0;
          for (let y = 0; y < X.length; y++) {
            const V = X[y],
              R = v(V);
            typeof V == "number" || typeof V == "boolean"
              ? ((h.__data[0] = V), s.bufferSubData(s.UNIFORM_BUFFER, S + J, h.__data))
              : V.isMatrix3
                ? ((h.__data[0] = V.elements[0]),
                  (h.__data[1] = V.elements[1]),
                  (h.__data[2] = V.elements[2]),
                  (h.__data[3] = 0),
                  (h.__data[4] = V.elements[3]),
                  (h.__data[5] = V.elements[4]),
                  (h.__data[6] = V.elements[5]),
                  (h.__data[7] = 0),
                  (h.__data[8] = V.elements[6]),
                  (h.__data[9] = V.elements[7]),
                  (h.__data[10] = V.elements[8]),
                  (h.__data[11] = 0))
                : (V.toArray(h.__data, J), (J += R.storage / Float32Array.BYTES_PER_ELEMENT));
          }
          s.bufferSubData(s.UNIFORM_BUFFER, S, h.__data);
        }
      }
    }
    s.bindBuffer(s.UNIFORM_BUFFER, null);
  }
  function c(z, p, d, M) {
    const Q = z.value,
      m = p + "_" + d;
    if (M[m] === void 0)
      return (typeof Q == "number" || typeof Q == "boolean" ? (M[m] = Q) : (M[m] = Q.clone()), !0);
    {
      const N = M[m];
      if (typeof Q == "number" || typeof Q == "boolean") {
        if (N !== Q) return ((M[m] = Q), !0);
      } else if (N.equals(Q) === !1) return (N.copy(Q), !0);
    }
    return !1;
  }
  function l(z) {
    const p = z.uniforms;
    let d = 0;
    const M = 16;
    for (let m = 0, N = p.length; m < N; m++) {
      const P = Array.isArray(p[m]) ? p[m] : [p[m]];
      for (let E = 0, h = P.length; E < h; E++) {
        const S = P[E],
          X = Array.isArray(S.value) ? S.value : [S.value];
        for (let J = 0, y = X.length; J < y; J++) {
          const V = X[J],
            R = v(V),
            F = d % M,
            O = F % R.boundary,
            $ = F + O;
          ((d += O),
            $ !== 0 && M - $ < R.storage && (d += M - $),
            (S.__data = new Float32Array(R.storage / Float32Array.BYTES_PER_ELEMENT)),
            (S.__offset = d),
            (d += R.storage));
        }
      }
    }
    const Q = d % M;
    return (Q > 0 && (d += M - Q), (z.__size = d), (z.__cache = {}), this);
  }
  function v(z) {
    const p = { boundary: 0, storage: 0 };
    return (
      typeof z == "number" || typeof z == "boolean"
        ? ((p.boundary = 4), (p.storage = 4))
        : z.isVector2
          ? ((p.boundary = 8), (p.storage = 8))
          : z.isVector3 || z.isColor
            ? ((p.boundary = 16), (p.storage = 12))
            : z.isVector4
              ? ((p.boundary = 16), (p.storage = 16))
              : z.isMatrix3
                ? ((p.boundary = 48), (p.storage = 48))
                : z.isMatrix4
                  ? ((p.boundary = 64), (p.storage = 64))
                  : z.isTexture
                    ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.")
                    : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", z),
      p
    );
  }
  function w(z) {
    const p = z.target;
    p.removeEventListener("dispose", w);
    const d = g.indexOf(p.__bindingPointIndex);
    (g.splice(d, 1), s.deleteBuffer(n[p.id]), delete n[p.id], delete a[p.id]);
  }
  function B() {
    for (const z in n) s.deleteBuffer(n[z]);
    ((g = []), (n = {}), (a = {}));
  }
  return { bind: r, update: f, dispose: B };
}
class wD {
  constructor(A = {}) {
    const {
      canvas: e = wB(),
      context: t = null,
      depth: n = !0,
      stencil: a = !1,
      alpha: g = !1,
      antialias: i = !1,
      premultipliedAlpha: r = !0,
      preserveDrawingBuffer: f = !1,
      powerPreference: I = "default",
      failIfMajorPerformanceCaveat: C = !1,
      reversedDepthBuffer: o = !1,
    } = A;
    this.isWebGLRenderer = !0;
    let c;
    if (t !== null) {
      if (typeof WebGLRenderingContext < "u" && t instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      c = t.getContextAttributes().alpha;
    } else c = g;
    const l = new Uint32Array(4),
      v = new Int32Array(4);
    let w = null,
      B = null;
    const z = [],
      p = [];
    ((this.domElement = e),
      (this.debug = { checkShaderErrors: !0, onShaderError: null }),
      (this.autoClear = !0),
      (this.autoClearColor = !0),
      (this.autoClearDepth = !0),
      (this.autoClearStencil = !0),
      (this.sortObjects = !0),
      (this.clippingPlanes = []),
      (this.localClippingEnabled = !1),
      (this.toneMapping = un),
      (this.toneMappingExposure = 1),
      (this.transmissionResolutionScale = 1));
    const d = this;
    let M = !1;
    this._outputColorSpace = ve;
    let Q = 0,
      m = 0,
      N = null,
      P = -1,
      E = null;
    const h = new Ae(),
      S = new Ae();
    let X = null;
    const J = new hA(0);
    let y = 0,
      V = e.width,
      R = e.height,
      F = 1,
      O = null,
      $ = null;
    const AA = new Ae(0, 0, V, R),
      oA = new Ae(0, 0, V, R);
    let fA = !1;
    const QA = new ya();
    let NA = !1,
      U = !1;
    const eA = new OA(),
      dA = new W(),
      xA = new Ae(),
      PA = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let WA = !1;
    function Qe() {
      return N === null ? F : 1;
    }
    let k = t;
    function UA(b, T) {
      return e.getContext(b, T);
    }
    try {
      const b = {
        alpha: !0,
        depth: n,
        stencil: a,
        antialias: i,
        premultipliedAlpha: r,
        preserveDrawingBuffer: f,
        powerPreference: I,
        failIfMajorPerformanceCaveat: C,
      };
      if (
        ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${Af}`),
        e.addEventListener("webglcontextlost", rA, !1),
        e.addEventListener("webglcontextrestored", lA, !1),
        e.addEventListener("webglcontextcreationerror", sA, !1),
        k === null)
      ) {
        const T = "webgl2";
        if (((k = UA(T, b)), k === null))
          throw UA(T)
            ? new Error("Error creating WebGL context with your selected attributes.")
            : new Error("Error creating WebGL context.");
      }
    } catch (b) {
      throw (console.error("THREE.WebGLRenderer: " + b.message), b);
    }
    let ZA, XA, pA, fe, vA, bA, oe, ce, u, D, Z, q, K, H, BA, nA, wA, zA, aA, CA, LA, EA, gA, mA;
    function x() {
      ((ZA = new P8(k)),
        ZA.init(),
        (EA = new iD(k, ZA)),
        (XA = new v8(k, ZA, A, EA)),
        (pA = new aD(k, ZA)),
        XA.reversedDepthBuffer && o && pA.buffers.depth.setReversed(!0),
        (fe = new h8(k)),
        (vA = new Hv()),
        (bA = new gD(k, ZA, pA, vA, XA, EA, fe)),
        (oe = new p8(d)),
        (ce = new M8(d)),
        (u = new Sw(k)),
        (gA = new l8(k, u)),
        (D = new b8(k, u, fe, gA)),
        (Z = new y8(k, D, u, fe)),
        (aA = new m8(k, XA, bA)),
        (nA = new D8(vA)),
        (q = new Yv(d, oe, ce, ZA, XA, gA, nA)),
        (K = new cD(d, vA)),
        (H = new qv()),
        (BA = new AD(ZA)),
        (zA = new w8(d, oe, ce, pA, Z, c, r)),
        (wA = new nD(d, Z, XA)),
        (mA = new BD(k, fe, XA, pA)),
        (CA = new d8(k, ZA, fe)),
        (LA = new Q8(k, ZA, fe)),
        (fe.programs = q.programs),
        (d.capabilities = XA),
        (d.extensions = ZA),
        (d.properties = vA),
        (d.renderLists = H),
        (d.shadowMap = wA),
        (d.state = pA),
        (d.info = fe));
    }
    x();
    const tA = new CD(d, k);
    ((this.xr = tA),
      (this.getContext = function () {
        return k;
      }),
      (this.getContextAttributes = function () {
        return k.getContextAttributes();
      }),
      (this.forceContextLoss = function () {
        const b = ZA.get("WEBGL_lose_context");
        b && b.loseContext();
      }),
      (this.forceContextRestore = function () {
        const b = ZA.get("WEBGL_lose_context");
        b && b.restoreContext();
      }),
      (this.getPixelRatio = function () {
        return F;
      }),
      (this.setPixelRatio = function (b) {
        b !== void 0 && ((F = b), this.setSize(V, R, !1));
      }),
      (this.getSize = function (b) {
        return b.set(V, R);
      }),
      (this.setSize = function (b, T, Y = !0) {
        if (tA.isPresenting) {
          console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
          return;
        }
        ((V = b),
          (R = T),
          (e.width = Math.floor(b * F)),
          (e.height = Math.floor(T * F)),
          Y === !0 && ((e.style.width = b + "px"), (e.style.height = T + "px")),
          this.setViewport(0, 0, b, T));
      }),
      (this.getDrawingBufferSize = function (b) {
        return b.set(V * F, R * F).floor();
      }),
      (this.setDrawingBufferSize = function (b, T, Y) {
        ((V = b),
          (R = T),
          (F = Y),
          (e.width = Math.floor(b * Y)),
          (e.height = Math.floor(T * Y)),
          this.setViewport(0, 0, b, T));
      }),
      (this.getCurrentViewport = function (b) {
        return b.copy(h);
      }),
      (this.getViewport = function (b) {
        return b.copy(AA);
      }),
      (this.setViewport = function (b, T, Y, j) {
        (b.isVector4 ? AA.set(b.x, b.y, b.z, b.w) : AA.set(b, T, Y, j),
          pA.viewport(h.copy(AA).multiplyScalar(F).round()));
      }),
      (this.getScissor = function (b) {
        return b.copy(oA);
      }),
      (this.setScissor = function (b, T, Y, j) {
        (b.isVector4 ? oA.set(b.x, b.y, b.z, b.w) : oA.set(b, T, Y, j),
          pA.scissor(S.copy(oA).multiplyScalar(F).round()));
      }),
      (this.getScissorTest = function () {
        return fA;
      }),
      (this.setScissorTest = function (b) {
        pA.setScissorTest((fA = b));
      }),
      (this.setOpaqueSort = function (b) {
        O = b;
      }),
      (this.setTransparentSort = function (b) {
        $ = b;
      }),
      (this.getClearColor = function (b) {
        return b.copy(zA.getClearColor());
      }),
      (this.setClearColor = function () {
        zA.setClearColor(...arguments);
      }),
      (this.getClearAlpha = function () {
        return zA.getClearAlpha();
      }),
      (this.setClearAlpha = function () {
        zA.setClearAlpha(...arguments);
      }),
      (this.clear = function (b = !0, T = !0, Y = !0) {
        let j = 0;
        if (b) {
          let G = !1;
          if (N !== null) {
            const iA = N.texture.format;
            G = iA === rf || iA === gf || iA === af;
          }
          if (G) {
            const iA = N.texture.type,
              cA = iA === yt || iA === Rn || iA === pa || iA === ua || iA === nf || iA === sf,
              MA = zA.getClearColor(),
              DA = zA.getClearAlpha(),
              VA = MA.r,
              JA = MA.g,
              kA = MA.b;
            cA
              ? ((l[0] = VA), (l[1] = JA), (l[2] = kA), (l[3] = DA), k.clearBufferuiv(k.COLOR, 0, l))
              : ((v[0] = VA), (v[1] = JA), (v[2] = kA), (v[3] = DA), k.clearBufferiv(k.COLOR, 0, v));
          } else j |= k.COLOR_BUFFER_BIT;
        }
        (T && (j |= k.DEPTH_BUFFER_BIT),
          Y && ((j |= k.STENCIL_BUFFER_BIT), this.state.buffers.stencil.setMask(4294967295)),
          k.clear(j));
      }),
      (this.clearColor = function () {
        this.clear(!0, !1, !1);
      }),
      (this.clearDepth = function () {
        this.clear(!1, !0, !1);
      }),
      (this.clearStencil = function () {
        this.clear(!1, !1, !0);
      }),
      (this.dispose = function () {
        (e.removeEventListener("webglcontextlost", rA, !1),
          e.removeEventListener("webglcontextrestored", lA, !1),
          e.removeEventListener("webglcontextcreationerror", sA, !1),
          zA.dispose(),
          H.dispose(),
          BA.dispose(),
          vA.dispose(),
          oe.dispose(),
          ce.dispose(),
          Z.dispose(),
          gA.dispose(),
          mA.dispose(),
          q.dispose(),
          tA.dispose(),
          tA.removeEventListener("sessionstart", _e),
          tA.removeEventListener("sessionend", Rs),
          St.stop());
      }));
    function rA(b) {
      (b.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), (M = !0));
    }
    function lA() {
      (console.log("THREE.WebGLRenderer: Context Restored."), (M = !1));
      const b = fe.autoReset,
        T = wA.enabled,
        Y = wA.autoUpdate,
        j = wA.needsUpdate,
        G = wA.type;
      (x(), (fe.autoReset = b), (wA.enabled = T), (wA.autoUpdate = Y), (wA.needsUpdate = j), (wA.type = G));
    }
    function sA(b) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", b.statusMessage);
    }
    function _(b) {
      const T = b.target;
      (T.removeEventListener("dispose", _), uA(T));
    }
    function uA(b) {
      (yA(b), vA.remove(b));
    }
    function yA(b) {
      const T = vA.get(b).programs;
      T !== void 0 &&
        (T.forEach(function (Y) {
          q.releaseProgram(Y);
        }),
        b.isShaderMaterial && q.releaseShaderCache(b));
    }
    this.renderBufferDirect = function (b, T, Y, j, G, iA) {
      T === null && (T = PA);
      const cA = G.isMesh && G.matrixWorld.determinant() < 0,
        MA = Oo(b, T, Y, j, G);
      pA.setMaterial(j, cA);
      let DA = Y.index,
        VA = 1;
      if (j.wireframe === !0) {
        if (((DA = D.getWireframeAttribute(Y)), DA === void 0)) return;
        VA = 2;
      }
      const JA = Y.drawRange,
        kA = Y.attributes.position;
      let RA = JA.start * VA,
        se = (JA.start + JA.count) * VA;
      (iA !== null && ((RA = Math.max(RA, iA.start * VA)), (se = Math.min(se, (iA.start + iA.count) * VA))),
        DA !== null
          ? ((RA = Math.max(RA, 0)), (se = Math.min(se, DA.count)))
          : kA != null && ((RA = Math.max(RA, 0)), (se = Math.min(se, kA.count))));
      const de = se - RA;
      if (de < 0 || de === 1 / 0) return;
      gA.setup(G, j, MA, Y, DA);
      let Ie,
        ie = CA;
      if ((DA !== null && ((Ie = u.get(DA)), (ie = LA), ie.setIndex(Ie)), G.isMesh))
        j.wireframe === !0
          ? (pA.setLineWidth(j.wireframeLinewidth * Qe()), ie.setMode(k.LINES))
          : ie.setMode(k.TRIANGLES);
      else if (G.isLine) {
        let SA = j.linewidth;
        (SA === void 0 && (SA = 1),
          pA.setLineWidth(SA * Qe()),
          G.isLineSegments
            ? ie.setMode(k.LINES)
            : G.isLineLoop
              ? ie.setMode(k.LINE_LOOP)
              : ie.setMode(k.LINE_STRIP));
      } else G.isPoints ? ie.setMode(k.POINTS) : G.isSprite && ie.setMode(k.TRIANGLES);
      if (G.isBatchedMesh)
        if (G._multiDrawInstances !== null)
          (ha(
            "THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.",
          ),
            ie.renderMultiDrawInstances(
              G._multiDrawStarts,
              G._multiDrawCounts,
              G._multiDrawCount,
              G._multiDrawInstances,
            ));
        else if (ZA.get("WEBGL_multi_draw"))
          ie.renderMultiDraw(G._multiDrawStarts, G._multiDrawCounts, G._multiDrawCount);
        else {
          const SA = G._multiDrawStarts,
            Be = G._multiDrawCounts,
            $A = G._multiDrawCount,
            $e = DA ? u.get(DA).bytesPerElement : 1,
            As = vA.get(j).currentProgram.getUniforms();
          for (let At = 0; At < $A; At++) (As.setValue(k, "_gl_DrawID", At), ie.render(SA[At] / $e, Be[At]));
        }
      else if (G.isInstancedMesh) ie.renderInstances(RA, de, G.count);
      else if (Y.isInstancedBufferGeometry) {
        const SA = Y._maxInstanceCount !== void 0 ? Y._maxInstanceCount : 1 / 0,
          Be = Math.min(Y.instanceCount, SA);
        ie.renderInstances(RA, de, Be);
      } else ie.render(RA, de);
    };
    function _A(b, T, Y) {
      b.transparent === !0 && b.side === ct && b.forceSinglePass === !1
        ? ((b.side = Ye),
          (b.needsUpdate = !0),
          Ta(b, T, Y),
          (b.side = gn),
          (b.needsUpdate = !0),
          Ta(b, T, Y),
          (b.side = ct))
        : Ta(b, T, Y);
    }
    ((this.compile = function (b, T, Y = null) {
      (Y === null && (Y = b),
        (B = BA.get(Y)),
        B.init(T),
        p.push(B),
        Y.traverseVisible(function (G) {
          G.isLight && G.layers.test(T.layers) && (B.pushLight(G), G.castShadow && B.pushShadow(G));
        }),
        b !== Y &&
          b.traverseVisible(function (G) {
            G.isLight && G.layers.test(T.layers) && (B.pushLight(G), G.castShadow && B.pushShadow(G));
          }),
        B.setupLights());
      const j = new Set();
      return (
        b.traverse(function (G) {
          if (!(G.isMesh || G.isPoints || G.isLine || G.isSprite)) return;
          const iA = G.material;
          if (iA)
            if (Array.isArray(iA))
              for (let cA = 0; cA < iA.length; cA++) {
                const MA = iA[cA];
                (_A(MA, Y, G), j.add(MA));
              }
            else (_A(iA, Y, G), j.add(iA));
        }),
        (B = p.pop()),
        j
      );
    }),
      (this.compileAsync = function (b, T, Y = null) {
        const j = this.compile(b, T, Y);
        return new Promise((G) => {
          function iA() {
            if (
              (j.forEach(function (cA) {
                vA.get(cA).currentProgram.isReady() && j.delete(cA);
              }),
              j.size === 0)
            ) {
              G(b);
              return;
            }
            setTimeout(iA, 10);
          }
          ZA.get("KHR_parallel_shader_compile") !== null ? iA() : setTimeout(iA, 10);
        });
      }));
    let jA = null;
    function Re(b) {
      jA && jA(b);
    }
    function _e() {
      St.stop();
    }
    function Rs() {
      St.start();
    }
    const St = new Io();
    (St.setAnimationLoop(Re),
      typeof self < "u" && St.setContext(self),
      (this.setAnimationLoop = function (b) {
        ((jA = b), tA.setAnimationLoop(b), b === null ? St.stop() : St.start());
      }),
      tA.addEventListener("sessionstart", _e),
      tA.addEventListener("sessionend", Rs),
      (this.render = function (b, T) {
        if (T !== void 0 && T.isCamera !== !0) {
          console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
          return;
        }
        if (M === !0) return;
        if (
          (b.matrixWorldAutoUpdate === !0 && b.updateMatrixWorld(),
          T.parent === null && T.matrixWorldAutoUpdate === !0 && T.updateMatrixWorld(),
          tA.enabled === !0 &&
            tA.isPresenting === !0 &&
            (tA.cameraAutoUpdate === !0 && tA.updateCamera(T), (T = tA.getCamera())),
          b.isScene === !0 && b.onBeforeRender(d, b, T, N),
          (B = BA.get(b, p.length)),
          B.init(T),
          p.push(B),
          eA.multiplyMatrices(T.projectionMatrix, T.matrixWorldInverse),
          QA.setFromProjectionMatrix(eA, Jt, T.reversedDepth),
          (U = this.localClippingEnabled),
          (NA = nA.init(this.clippingPlanes, U)),
          (w = H.get(b, z.length)),
          w.init(),
          z.push(w),
          tA.enabled === !0 && tA.isPresenting === !0)
        ) {
          const iA = d.xr.getDepthSensingMesh();
          iA !== null && gi(iA, T, -1 / 0, d.sortObjects);
        }
        (gi(b, T, 0, d.sortObjects),
          w.finish(),
          d.sortObjects === !0 && w.sort(O, $),
          (WA = tA.enabled === !1 || tA.isPresenting === !1 || tA.hasDepthSensing() === !1),
          WA && zA.addToRenderList(w, b),
          this.info.render.frame++,
          NA === !0 && nA.beginShadows());
        const Y = B.state.shadowsArray;
        (wA.render(Y, b, T), NA === !0 && nA.endShadows(), this.info.autoReset === !0 && this.info.reset());
        const j = w.opaque,
          G = w.transmissive;
        if ((B.setupLights(), T.isArrayCamera)) {
          const iA = T.cameras;
          if (G.length > 0)
            for (let cA = 0, MA = iA.length; cA < MA; cA++) {
              const DA = iA[cA];
              Jf(j, G, b, DA);
            }
          WA && zA.render(b);
          for (let cA = 0, MA = iA.length; cA < MA; cA++) {
            const DA = iA[cA];
            Zf(w, b, DA, DA.viewport);
          }
        } else (G.length > 0 && Jf(j, G, b, T), WA && zA.render(b), Zf(w, b, T));
        (N !== null && m === 0 && (bA.updateMultisampleRenderTarget(N), bA.updateRenderTargetMipmap(N)),
          b.isScene === !0 && b.onAfterRender(d, b, T),
          gA.resetDefaultState(),
          (P = -1),
          (E = null),
          p.pop(),
          p.length > 0
            ? ((B = p[p.length - 1]), NA === !0 && nA.setGlobalState(d.clippingPlanes, B.state.camera))
            : (B = null),
          z.pop(),
          z.length > 0 ? (w = z[z.length - 1]) : (w = null));
      }));
    function gi(b, T, Y, j) {
      if (b.visible === !1) return;
      if (b.layers.test(T.layers)) {
        if (b.isGroup) Y = b.renderOrder;
        else if (b.isLOD) b.autoUpdate === !0 && b.update(T);
        else if (b.isLight) (B.pushLight(b), b.castShadow && B.pushShadow(b));
        else if (b.isSprite) {
          if (!b.frustumCulled || QA.intersectsSprite(b)) {
            j && xA.setFromMatrixPosition(b.matrixWorld).applyMatrix4(eA);
            const cA = Z.update(b),
              MA = b.material;
            MA.visible && w.push(b, cA, MA, Y, xA.z, null);
          }
        } else if ((b.isMesh || b.isLine || b.isPoints) && (!b.frustumCulled || QA.intersectsObject(b))) {
          const cA = Z.update(b),
            MA = b.material;
          if (
            (j &&
              (b.boundingSphere !== void 0
                ? (b.boundingSphere === null && b.computeBoundingSphere(), xA.copy(b.boundingSphere.center))
                : (cA.boundingSphere === null && cA.computeBoundingSphere(), xA.copy(cA.boundingSphere.center)),
              xA.applyMatrix4(b.matrixWorld).applyMatrix4(eA)),
            Array.isArray(MA))
          ) {
            const DA = cA.groups;
            for (let VA = 0, JA = DA.length; VA < JA; VA++) {
              const kA = DA[VA],
                RA = MA[kA.materialIndex];
              RA && RA.visible && w.push(b, cA, RA, Y, xA.z, kA);
            }
          } else MA.visible && w.push(b, cA, MA, Y, xA.z, null);
        }
      }
      const iA = b.children;
      for (let cA = 0, MA = iA.length; cA < MA; cA++) gi(iA[cA], T, Y, j);
    }
    function Zf(b, T, Y, j) {
      const G = b.opaque,
        iA = b.transmissive,
        cA = b.transparent;
      (B.setupLightsView(Y),
        NA === !0 && nA.setGlobalState(d.clippingPlanes, Y),
        j && pA.viewport(h.copy(j)),
        G.length > 0 && Ja(G, T, Y),
        iA.length > 0 && Ja(iA, T, Y),
        cA.length > 0 && Ja(cA, T, Y),
        pA.buffers.depth.setTest(!0),
        pA.buffers.depth.setMask(!0),
        pA.buffers.color.setMask(!0),
        pA.setPolygonOffset(!1));
    }
    function Jf(b, T, Y, j) {
      if ((Y.isScene === !0 ? Y.overrideMaterial : null) !== null) return;
      B.state.transmissionRenderTarget[j.id] === void 0 &&
        (B.state.transmissionRenderTarget[j.id] = new Gt(1, 1, {
          generateMipmaps: !0,
          type: ZA.has("EXT_color_buffer_half_float") || ZA.has("EXT_color_buffer_float") ? Un : yt,
          minFilter: bt,
          samples: 4,
          stencilBuffer: a,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          colorSpace: KA.workingColorSpace,
        }));
      const iA = B.state.transmissionRenderTarget[j.id],
        cA = j.viewport || h;
      iA.setSize(cA.z * d.transmissionResolutionScale, cA.w * d.transmissionResolutionScale);
      const MA = d.getRenderTarget(),
        DA = d.getActiveCubeFace(),
        VA = d.getActiveMipmapLevel();
      (d.setRenderTarget(iA),
        d.getClearColor(J),
        (y = d.getClearAlpha()),
        y < 1 && d.setClearColor(16777215, 0.5),
        d.clear(),
        WA && zA.render(Y));
      const JA = d.toneMapping;
      d.toneMapping = un;
      const kA = j.viewport;
      if (
        (j.viewport !== void 0 && (j.viewport = void 0),
        B.setupLightsView(j),
        NA === !0 && nA.setGlobalState(d.clippingPlanes, j),
        Ja(b, Y, j),
        bA.updateMultisampleRenderTarget(iA),
        bA.updateRenderTargetMipmap(iA),
        ZA.has("WEBGL_multisampled_render_to_texture") === !1)
      ) {
        let RA = !1;
        for (let se = 0, de = T.length; se < de; se++) {
          const Ie = T[se],
            ie = Ie.object,
            SA = Ie.geometry,
            Be = Ie.material,
            $A = Ie.group;
          if (Be.side === ct && ie.layers.test(j.layers)) {
            const $e = Be.side;
            ((Be.side = Ye),
              (Be.needsUpdate = !0),
              Tf(ie, Y, j, SA, Be, $A),
              (Be.side = $e),
              (Be.needsUpdate = !0),
              (RA = !0));
          }
        }
        RA === !0 && (bA.updateMultisampleRenderTarget(iA), bA.updateRenderTargetMipmap(iA));
      }
      (d.setRenderTarget(MA, DA, VA),
        d.setClearColor(J, y),
        kA !== void 0 && (j.viewport = kA),
        (d.toneMapping = JA));
    }
    function Ja(b, T, Y) {
      const j = T.isScene === !0 ? T.overrideMaterial : null;
      for (let G = 0, iA = b.length; G < iA; G++) {
        const cA = b[G],
          MA = cA.object,
          DA = cA.geometry,
          VA = cA.group;
        let JA = cA.material;
        (JA.allowOverride === !0 && j !== null && (JA = j), MA.layers.test(Y.layers) && Tf(MA, T, Y, DA, JA, VA));
      }
    }
    function Tf(b, T, Y, j, G, iA) {
      (b.onBeforeRender(d, T, Y, j, G, iA),
        b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse, b.matrixWorld),
        b.normalMatrix.getNormalMatrix(b.modelViewMatrix),
        G.onBeforeRender(d, T, Y, j, b, iA),
        G.transparent === !0 && G.side === ct && G.forceSinglePass === !1
          ? ((G.side = Ye),
            (G.needsUpdate = !0),
            d.renderBufferDirect(Y, T, j, G, b, iA),
            (G.side = gn),
            (G.needsUpdate = !0),
            d.renderBufferDirect(Y, T, j, G, b, iA),
            (G.side = ct))
          : d.renderBufferDirect(Y, T, j, G, b, iA),
        b.onAfterRender(d, T, Y, j, G, iA));
    }
    function Ta(b, T, Y) {
      T.isScene !== !0 && (T = PA);
      const j = vA.get(b),
        G = B.state.lights,
        iA = B.state.shadowsArray,
        cA = G.state.version,
        MA = q.getParameters(b, G.state, iA, T, Y),
        DA = q.getProgramCacheKey(MA);
      let VA = j.programs;
      ((j.environment = b.isMeshStandardMaterial ? T.environment : null),
        (j.fog = T.fog),
        (j.envMap = (b.isMeshStandardMaterial ? ce : oe).get(b.envMap || j.environment)),
        (j.envMapRotation =
          j.environment !== null && b.envMap === null ? T.environmentRotation : b.envMapRotation),
        VA === void 0 && (b.addEventListener("dispose", _), (VA = new Map()), (j.programs = VA)));
      let JA = VA.get(DA);
      if (JA !== void 0) {
        if (j.currentProgram === JA && j.lightsStateVersion === cA) return (Of(b, MA), JA);
      } else
        ((MA.uniforms = q.getUniforms(b)),
          b.onBeforeCompile(MA, d),
          (JA = q.acquireProgram(MA, DA)),
          VA.set(DA, JA),
          (j.uniforms = MA.uniforms));
      const kA = j.uniforms;
      return (
        ((!b.isShaderMaterial && !b.isRawShaderMaterial) || b.clipping === !0) && (kA.clippingPlanes = nA.uniform),
        Of(b, MA),
        (j.needsLights = Yo(b)),
        (j.lightsStateVersion = cA),
        j.needsLights &&
          ((kA.ambientLightColor.value = G.state.ambient),
          (kA.lightProbe.value = G.state.probe),
          (kA.directionalLights.value = G.state.directional),
          (kA.directionalLightShadows.value = G.state.directionalShadow),
          (kA.spotLights.value = G.state.spot),
          (kA.spotLightShadows.value = G.state.spotShadow),
          (kA.rectAreaLights.value = G.state.rectArea),
          (kA.ltc_1.value = G.state.rectAreaLTC1),
          (kA.ltc_2.value = G.state.rectAreaLTC2),
          (kA.pointLights.value = G.state.point),
          (kA.pointLightShadows.value = G.state.pointShadow),
          (kA.hemisphereLights.value = G.state.hemi),
          (kA.directionalShadowMap.value = G.state.directionalShadowMap),
          (kA.directionalShadowMatrix.value = G.state.directionalShadowMatrix),
          (kA.spotShadowMap.value = G.state.spotShadowMap),
          (kA.spotLightMatrix.value = G.state.spotLightMatrix),
          (kA.spotLightMap.value = G.state.spotLightMap),
          (kA.pointShadowMap.value = G.state.pointShadowMap),
          (kA.pointShadowMatrix.value = G.state.pointShadowMatrix)),
        (j.currentProgram = JA),
        (j.uniformsList = null),
        JA
      );
    }
    function Gf(b) {
      if (b.uniformsList === null) {
        const T = b.currentProgram.getUniforms();
        b.uniformsList = bg.seqWithValue(T.seq, b.uniforms);
      }
      return b.uniformsList;
    }
    function Of(b, T) {
      const Y = vA.get(b);
      ((Y.outputColorSpace = T.outputColorSpace),
        (Y.batching = T.batching),
        (Y.batchingColor = T.batchingColor),
        (Y.instancing = T.instancing),
        (Y.instancingColor = T.instancingColor),
        (Y.instancingMorph = T.instancingMorph),
        (Y.skinning = T.skinning),
        (Y.morphTargets = T.morphTargets),
        (Y.morphNormals = T.morphNormals),
        (Y.morphColors = T.morphColors),
        (Y.morphTargetsCount = T.morphTargetsCount),
        (Y.numClippingPlanes = T.numClippingPlanes),
        (Y.numIntersection = T.numClipIntersection),
        (Y.vertexAlphas = T.vertexAlphas),
        (Y.vertexTangents = T.vertexTangents),
        (Y.toneMapping = T.toneMapping));
    }
    function Oo(b, T, Y, j, G) {
      (T.isScene !== !0 && (T = PA), bA.resetTextureUnits());
      const iA = T.fog,
        cA = j.isMeshStandardMaterial ? T.environment : null,
        MA = N === null ? d.outputColorSpace : N.isXRRenderTarget === !0 ? N.texture.colorSpace : qe,
        DA = (j.isMeshStandardMaterial ? ce : oe).get(j.envMap || cA),
        VA = j.vertexColors === !0 && !!Y.attributes.color && Y.attributes.color.itemSize === 4,
        JA = !!Y.attributes.tangent && (!!j.normalMap || j.anisotropy > 0),
        kA = !!Y.morphAttributes.position,
        RA = !!Y.morphAttributes.normal,
        se = !!Y.morphAttributes.color;
      let de = un;
      j.toneMapped && (N === null || N.isXRRenderTarget === !0) && (de = d.toneMapping);
      const Ie = Y.morphAttributes.position || Y.morphAttributes.normal || Y.morphAttributes.color,
        ie = Ie !== void 0 ? Ie.length : 0,
        SA = vA.get(j),
        Be = B.state.lights;
      if (NA === !0 && (U === !0 || b !== E)) {
        const Je = b === E && j.id === P;
        nA.setState(j, b, Je);
      }
      let $A = !1;
      j.version === SA.__version
        ? ((SA.needsLights && SA.lightsStateVersion !== Be.state.version) ||
            SA.outputColorSpace !== MA ||
            (G.isBatchedMesh && SA.batching === !1) ||
            (!G.isBatchedMesh && SA.batching === !0) ||
            (G.isBatchedMesh && SA.batchingColor === !0 && G.colorTexture === null) ||
            (G.isBatchedMesh && SA.batchingColor === !1 && G.colorTexture !== null) ||
            (G.isInstancedMesh && SA.instancing === !1) ||
            (!G.isInstancedMesh && SA.instancing === !0) ||
            (G.isSkinnedMesh && SA.skinning === !1) ||
            (!G.isSkinnedMesh && SA.skinning === !0) ||
            (G.isInstancedMesh && SA.instancingColor === !0 && G.instanceColor === null) ||
            (G.isInstancedMesh && SA.instancingColor === !1 && G.instanceColor !== null) ||
            (G.isInstancedMesh && SA.instancingMorph === !0 && G.morphTexture === null) ||
            (G.isInstancedMesh && SA.instancingMorph === !1 && G.morphTexture !== null) ||
            SA.envMap !== DA ||
            (j.fog === !0 && SA.fog !== iA) ||
            (SA.numClippingPlanes !== void 0 &&
              (SA.numClippingPlanes !== nA.numPlanes || SA.numIntersection !== nA.numIntersection)) ||
            SA.vertexAlphas !== VA ||
            SA.vertexTangents !== JA ||
            SA.morphTargets !== kA ||
            SA.morphNormals !== RA ||
            SA.morphColors !== se ||
            SA.toneMapping !== de ||
            SA.morphTargetsCount !== ie) &&
          ($A = !0)
        : (($A = !0), (SA.__version = j.version));
      let $e = SA.currentProgram;
      $A === !0 && ($e = Ta(j, T, G));
      let As = !1,
        At = !1,
        Us = !1;
      const we = $e.getUniforms(),
        rt = SA.uniforms;
      if (
        (pA.useProgram($e.program) && ((As = !0), (At = !0), (Us = !0)),
        j.id !== P && ((P = j.id), (At = !0)),
        As || E !== b)
      ) {
        (pA.buffers.depth.getReversed() &&
          b.reversedDepth !== !0 &&
          ((b._reversedDepth = !0), b.updateProjectionMatrix()),
          we.setValue(k, "projectionMatrix", b.projectionMatrix),
          we.setValue(k, "viewMatrix", b.matrixWorldInverse));
        const Ue = we.map.cameraPosition;
        (Ue !== void 0 && Ue.setValue(k, dA.setFromMatrixPosition(b.matrixWorld)),
          XA.logarithmicDepthBuffer && we.setValue(k, "logDepthBufFC", 2 / (Math.log(b.far + 1) / Math.LN2)),
          (j.isMeshPhongMaterial ||
            j.isMeshToonMaterial ||
            j.isMeshLambertMaterial ||
            j.isMeshBasicMaterial ||
            j.isMeshStandardMaterial ||
            j.isShaderMaterial) &&
            we.setValue(k, "isOrthographic", b.isOrthographicCamera === !0),
          E !== b && ((E = b), (At = !0), (Us = !0)));
      }
      if (G.isSkinnedMesh) {
        (we.setOptional(k, G, "bindMatrix"), we.setOptional(k, G, "bindMatrixInverse"));
        const Je = G.skeleton;
        Je &&
          (Je.boneTexture === null && Je.computeBoneTexture(), we.setValue(k, "boneTexture", Je.boneTexture, bA));
      }
      G.isBatchedMesh &&
        (we.setOptional(k, G, "batchingTexture"),
        we.setValue(k, "batchingTexture", G._matricesTexture, bA),
        we.setOptional(k, G, "batchingIdTexture"),
        we.setValue(k, "batchingIdTexture", G._indirectTexture, bA),
        we.setOptional(k, G, "batchingColorTexture"),
        G._colorsTexture !== null && we.setValue(k, "batchingColorTexture", G._colorsTexture, bA));
      const ft = Y.morphAttributes;
      if (
        ((ft.position !== void 0 || ft.normal !== void 0 || ft.color !== void 0) && aA.update(G, Y, $e),
        (At || SA.receiveShadow !== G.receiveShadow) &&
          ((SA.receiveShadow = G.receiveShadow), we.setValue(k, "receiveShadow", G.receiveShadow)),
        j.isMeshGouraudMaterial &&
          j.envMap !== null &&
          ((rt.envMap.value = DA),
          (rt.flipEnvMap.value = DA.isCubeTexture && DA.isRenderTargetTexture === !1 ? -1 : 1)),
        j.isMeshStandardMaterial &&
          j.envMap === null &&
          T.environment !== null &&
          (rt.envMapIntensity.value = T.environmentIntensity),
        At &&
          (we.setValue(k, "toneMappingExposure", d.toneMappingExposure),
          SA.needsLights && Fo(rt, Us),
          iA && j.fog === !0 && K.refreshFogUniforms(rt, iA),
          K.refreshMaterialUniforms(rt, j, F, R, B.state.transmissionRenderTarget[b.id]),
          bg.upload(k, Gf(SA), rt, bA)),
        j.isShaderMaterial &&
          j.uniformsNeedUpdate === !0 &&
          (bg.upload(k, Gf(SA), rt, bA), (j.uniformsNeedUpdate = !1)),
        j.isSpriteMaterial && we.setValue(k, "center", G.center),
        we.setValue(k, "modelViewMatrix", G.modelViewMatrix),
        we.setValue(k, "normalMatrix", G.normalMatrix),
        we.setValue(k, "modelMatrix", G.matrixWorld),
        j.isShaderMaterial || j.isRawShaderMaterial)
      ) {
        const Je = j.uniformsGroups;
        for (let Ue = 0, ii = Je.length; Ue < ii; Ue++) {
          const mn = Je[Ue];
          (mA.update(mn, $e), mA.bind(mn, $e));
        }
      }
      return $e;
    }
    function Fo(b, T) {
      ((b.ambientLightColor.needsUpdate = T),
        (b.lightProbe.needsUpdate = T),
        (b.directionalLights.needsUpdate = T),
        (b.directionalLightShadows.needsUpdate = T),
        (b.pointLights.needsUpdate = T),
        (b.pointLightShadows.needsUpdate = T),
        (b.spotLights.needsUpdate = T),
        (b.spotLightShadows.needsUpdate = T),
        (b.rectAreaLights.needsUpdate = T),
        (b.hemisphereLights.needsUpdate = T));
    }
    function Yo(b) {
      return (
        b.isMeshLambertMaterial ||
        b.isMeshToonMaterial ||
        b.isMeshPhongMaterial ||
        b.isMeshStandardMaterial ||
        b.isShadowMaterial ||
        (b.isShaderMaterial && b.lights === !0)
      );
    }
    ((this.getActiveCubeFace = function () {
      return Q;
    }),
      (this.getActiveMipmapLevel = function () {
        return m;
      }),
      (this.getRenderTarget = function () {
        return N;
      }),
      (this.setRenderTargetTextures = function (b, T, Y) {
        const j = vA.get(b);
        ((j.__autoAllocateDepthBuffer = b.resolveDepthBuffer === !1),
          j.__autoAllocateDepthBuffer === !1 && (j.__useRenderToTexture = !1),
          (vA.get(b.texture).__webglTexture = T),
          (vA.get(b.depthTexture).__webglTexture = j.__autoAllocateDepthBuffer ? void 0 : Y),
          (j.__hasExternalTextures = !0));
      }),
      (this.setRenderTargetFramebuffer = function (b, T) {
        const Y = vA.get(b);
        ((Y.__webglFramebuffer = T), (Y.__useDefaultFramebuffer = T === void 0));
      }));
    const Ho = k.createFramebuffer();
    ((this.setRenderTarget = function (b, T = 0, Y = 0) {
      ((N = b), (Q = T), (m = Y));
      let j = !0,
        G = null,
        iA = !1,
        cA = !1;
      if (b) {
        const DA = vA.get(b);
        if (DA.__useDefaultFramebuffer !== void 0) (pA.bindFramebuffer(k.FRAMEBUFFER, null), (j = !1));
        else if (DA.__webglFramebuffer === void 0) bA.setupRenderTarget(b);
        else if (DA.__hasExternalTextures)
          bA.rebindTextures(b, vA.get(b.texture).__webglTexture, vA.get(b.depthTexture).__webglTexture);
        else if (b.depthBuffer) {
          const kA = b.depthTexture;
          if (DA.__boundDepthTexture !== kA) {
            if (kA !== null && vA.has(kA) && (b.width !== kA.image.width || b.height !== kA.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            bA.setupDepthRenderbuffer(b);
          }
        }
        const VA = b.texture;
        (VA.isData3DTexture || VA.isDataArrayTexture || VA.isCompressedArrayTexture) && (cA = !0);
        const JA = vA.get(b).__webglFramebuffer;
        (b.isWebGLCubeRenderTarget
          ? (Array.isArray(JA[T]) ? (G = JA[T][Y]) : (G = JA[T]), (iA = !0))
          : b.samples > 0 && bA.useMultisampledRTT(b) === !1
            ? (G = vA.get(b).__webglMultisampledFramebuffer)
            : Array.isArray(JA)
              ? (G = JA[Y])
              : (G = JA),
          h.copy(b.viewport),
          S.copy(b.scissor),
          (X = b.scissorTest));
      } else (h.copy(AA).multiplyScalar(F).floor(), S.copy(oA).multiplyScalar(F).floor(), (X = fA));
      if (
        (Y !== 0 && (G = Ho),
        pA.bindFramebuffer(k.FRAMEBUFFER, G) && j && pA.drawBuffers(b, G),
        pA.viewport(h),
        pA.scissor(S),
        pA.setScissorTest(X),
        iA)
      ) {
        const DA = vA.get(b.texture);
        k.framebufferTexture2D(
          k.FRAMEBUFFER,
          k.COLOR_ATTACHMENT0,
          k.TEXTURE_CUBE_MAP_POSITIVE_X + T,
          DA.__webglTexture,
          Y,
        );
      } else if (cA) {
        const DA = T;
        for (let VA = 0; VA < b.textures.length; VA++) {
          const JA = vA.get(b.textures[VA]);
          k.framebufferTextureLayer(k.FRAMEBUFFER, k.COLOR_ATTACHMENT0 + VA, JA.__webglTexture, Y, DA);
        }
      } else if (b !== null && Y !== 0) {
        const DA = vA.get(b.texture);
        k.framebufferTexture2D(k.FRAMEBUFFER, k.COLOR_ATTACHMENT0, k.TEXTURE_2D, DA.__webglTexture, Y);
      }
      P = -1;
    }),
      (this.readRenderTargetPixels = function (b, T, Y, j, G, iA, cA, MA = 0) {
        if (!(b && b.isWebGLRenderTarget)) {
          console.error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          );
          return;
        }
        let DA = vA.get(b).__webglFramebuffer;
        if ((b.isWebGLCubeRenderTarget && cA !== void 0 && (DA = DA[cA]), DA)) {
          pA.bindFramebuffer(k.FRAMEBUFFER, DA);
          try {
            const VA = b.textures[MA],
              JA = VA.format,
              kA = VA.type;
            if (!XA.textureFormatReadable(JA)) {
              console.error(
                "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
              );
              return;
            }
            if (!XA.textureTypeReadable(kA)) {
              console.error(
                "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
              );
              return;
            }
            T >= 0 &&
              T <= b.width - j &&
              Y >= 0 &&
              Y <= b.height - G &&
              (b.textures.length > 1 && k.readBuffer(k.COLOR_ATTACHMENT0 + MA),
              k.readPixels(T, Y, j, G, EA.convert(JA), EA.convert(kA), iA));
          } finally {
            const VA = N !== null ? vA.get(N).__webglFramebuffer : null;
            pA.bindFramebuffer(k.FRAMEBUFFER, VA);
          }
        }
      }),
      (this.readRenderTargetPixelsAsync = async function (b, T, Y, j, G, iA, cA, MA = 0) {
        if (!(b && b.isWebGLRenderTarget))
          throw new Error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          );
        let DA = vA.get(b).__webglFramebuffer;
        if ((b.isWebGLCubeRenderTarget && cA !== void 0 && (DA = DA[cA]), DA))
          if (T >= 0 && T <= b.width - j && Y >= 0 && Y <= b.height - G) {
            pA.bindFramebuffer(k.FRAMEBUFFER, DA);
            const VA = b.textures[MA],
              JA = VA.format,
              kA = VA.type;
            if (!XA.textureFormatReadable(JA))
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
              );
            if (!XA.textureTypeReadable(kA))
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
              );
            const RA = k.createBuffer();
            (k.bindBuffer(k.PIXEL_PACK_BUFFER, RA),
              k.bufferData(k.PIXEL_PACK_BUFFER, iA.byteLength, k.STREAM_READ),
              b.textures.length > 1 && k.readBuffer(k.COLOR_ATTACHMENT0 + MA),
              k.readPixels(T, Y, j, G, EA.convert(JA), EA.convert(kA), 0));
            const se = N !== null ? vA.get(N).__webglFramebuffer : null;
            pA.bindFramebuffer(k.FRAMEBUFFER, se);
            const de = k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return (
              k.flush(),
              await lB(k, de, 4),
              k.bindBuffer(k.PIXEL_PACK_BUFFER, RA),
              k.getBufferSubData(k.PIXEL_PACK_BUFFER, 0, iA),
              k.deleteBuffer(RA),
              k.deleteSync(de),
              iA
            );
          } else
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.",
            );
      }),
      (this.copyFramebufferToTexture = function (b, T = null, Y = 0) {
        const j = Math.pow(2, -Y),
          G = Math.floor(b.image.width * j),
          iA = Math.floor(b.image.height * j),
          cA = T !== null ? T.x : 0,
          MA = T !== null ? T.y : 0;
        (bA.setTexture2D(b, 0), k.copyTexSubImage2D(k.TEXTURE_2D, Y, 0, 0, cA, MA, G, iA), pA.unbindTexture());
      }));
    const jo = k.createFramebuffer(),
      qo = k.createFramebuffer();
    ((this.copyTextureToTexture = function (b, T, Y = null, j = null, G = 0, iA = null) {
      iA === null &&
        (G !== 0
          ? (ha(
              "WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.",
            ),
            (iA = G),
            (G = 0))
          : (iA = 0));
      let cA, MA, DA, VA, JA, kA, RA, se, de;
      const Ie = b.isCompressedTexture ? b.mipmaps[iA] : b.image;
      if (Y !== null)
        ((cA = Y.max.x - Y.min.x),
          (MA = Y.max.y - Y.min.y),
          (DA = Y.isBox3 ? Y.max.z - Y.min.z : 1),
          (VA = Y.min.x),
          (JA = Y.min.y),
          (kA = Y.isBox3 ? Y.min.z : 0));
      else {
        const ft = Math.pow(2, -G);
        ((cA = Math.floor(Ie.width * ft)),
          (MA = Math.floor(Ie.height * ft)),
          b.isDataArrayTexture ? (DA = Ie.depth) : b.isData3DTexture ? (DA = Math.floor(Ie.depth * ft)) : (DA = 1),
          (VA = 0),
          (JA = 0),
          (kA = 0));
      }
      j !== null ? ((RA = j.x), (se = j.y), (de = j.z)) : ((RA = 0), (se = 0), (de = 0));
      const ie = EA.convert(T.format),
        SA = EA.convert(T.type);
      let Be;
      (T.isData3DTexture
        ? (bA.setTexture3D(T, 0), (Be = k.TEXTURE_3D))
        : T.isDataArrayTexture || T.isCompressedArrayTexture
          ? (bA.setTexture2DArray(T, 0), (Be = k.TEXTURE_2D_ARRAY))
          : (bA.setTexture2D(T, 0), (Be = k.TEXTURE_2D)),
        k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL, T.flipY),
        k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL, T.premultiplyAlpha),
        k.pixelStorei(k.UNPACK_ALIGNMENT, T.unpackAlignment));
      const $A = k.getParameter(k.UNPACK_ROW_LENGTH),
        $e = k.getParameter(k.UNPACK_IMAGE_HEIGHT),
        As = k.getParameter(k.UNPACK_SKIP_PIXELS),
        At = k.getParameter(k.UNPACK_SKIP_ROWS),
        Us = k.getParameter(k.UNPACK_SKIP_IMAGES);
      (k.pixelStorei(k.UNPACK_ROW_LENGTH, Ie.width),
        k.pixelStorei(k.UNPACK_IMAGE_HEIGHT, Ie.height),
        k.pixelStorei(k.UNPACK_SKIP_PIXELS, VA),
        k.pixelStorei(k.UNPACK_SKIP_ROWS, JA),
        k.pixelStorei(k.UNPACK_SKIP_IMAGES, kA));
      const we = b.isDataArrayTexture || b.isData3DTexture,
        rt = T.isDataArrayTexture || T.isData3DTexture;
      if (b.isDepthTexture) {
        const ft = vA.get(b),
          Je = vA.get(T),
          Ue = vA.get(ft.__renderTarget),
          ii = vA.get(Je.__renderTarget);
        (pA.bindFramebuffer(k.READ_FRAMEBUFFER, Ue.__webglFramebuffer),
          pA.bindFramebuffer(k.DRAW_FRAMEBUFFER, ii.__webglFramebuffer));
        for (let mn = 0; mn < DA; mn++)
          (we &&
            (k.framebufferTextureLayer(
              k.READ_FRAMEBUFFER,
              k.COLOR_ATTACHMENT0,
              vA.get(b).__webglTexture,
              G,
              kA + mn,
            ),
            k.framebufferTextureLayer(
              k.DRAW_FRAMEBUFFER,
              k.COLOR_ATTACHMENT0,
              vA.get(T).__webglTexture,
              iA,
              de + mn,
            )),
            k.blitFramebuffer(VA, JA, cA, MA, RA, se, cA, MA, k.DEPTH_BUFFER_BIT, k.NEAREST));
        (pA.bindFramebuffer(k.READ_FRAMEBUFFER, null), pA.bindFramebuffer(k.DRAW_FRAMEBUFFER, null));
      } else if (G !== 0 || b.isRenderTargetTexture || vA.has(b)) {
        const ft = vA.get(b),
          Je = vA.get(T);
        (pA.bindFramebuffer(k.READ_FRAMEBUFFER, jo), pA.bindFramebuffer(k.DRAW_FRAMEBUFFER, qo));
        for (let Ue = 0; Ue < DA; Ue++)
          (we
            ? k.framebufferTextureLayer(k.READ_FRAMEBUFFER, k.COLOR_ATTACHMENT0, ft.__webglTexture, G, kA + Ue)
            : k.framebufferTexture2D(k.READ_FRAMEBUFFER, k.COLOR_ATTACHMENT0, k.TEXTURE_2D, ft.__webglTexture, G),
            rt
              ? k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER, k.COLOR_ATTACHMENT0, Je.__webglTexture, iA, de + Ue)
              : k.framebufferTexture2D(
                  k.DRAW_FRAMEBUFFER,
                  k.COLOR_ATTACHMENT0,
                  k.TEXTURE_2D,
                  Je.__webglTexture,
                  iA,
                ),
            G !== 0
              ? k.blitFramebuffer(VA, JA, cA, MA, RA, se, cA, MA, k.COLOR_BUFFER_BIT, k.NEAREST)
              : rt
                ? k.copyTexSubImage3D(Be, iA, RA, se, de + Ue, VA, JA, cA, MA)
                : k.copyTexSubImage2D(Be, iA, RA, se, VA, JA, cA, MA));
        (pA.bindFramebuffer(k.READ_FRAMEBUFFER, null), pA.bindFramebuffer(k.DRAW_FRAMEBUFFER, null));
      } else
        rt
          ? b.isDataTexture || b.isData3DTexture
            ? k.texSubImage3D(Be, iA, RA, se, de, cA, MA, DA, ie, SA, Ie.data)
            : T.isCompressedArrayTexture
              ? k.compressedTexSubImage3D(Be, iA, RA, se, de, cA, MA, DA, ie, Ie.data)
              : k.texSubImage3D(Be, iA, RA, se, de, cA, MA, DA, ie, SA, Ie)
          : b.isDataTexture
            ? k.texSubImage2D(k.TEXTURE_2D, iA, RA, se, cA, MA, ie, SA, Ie.data)
            : b.isCompressedTexture
              ? k.compressedTexSubImage2D(k.TEXTURE_2D, iA, RA, se, Ie.width, Ie.height, ie, Ie.data)
              : k.texSubImage2D(k.TEXTURE_2D, iA, RA, se, cA, MA, ie, SA, Ie);
      (k.pixelStorei(k.UNPACK_ROW_LENGTH, $A),
        k.pixelStorei(k.UNPACK_IMAGE_HEIGHT, $e),
        k.pixelStorei(k.UNPACK_SKIP_PIXELS, As),
        k.pixelStorei(k.UNPACK_SKIP_ROWS, At),
        k.pixelStorei(k.UNPACK_SKIP_IMAGES, Us),
        iA === 0 && T.generateMipmaps && k.generateMipmap(Be),
        pA.unbindTexture());
    }),
      (this.initRenderTarget = function (b) {
        vA.get(b).__webglFramebuffer === void 0 && bA.setupRenderTarget(b);
      }),
      (this.initTexture = function (b) {
        (b.isCubeTexture
          ? bA.setTextureCube(b, 0)
          : b.isData3DTexture
            ? bA.setTexture3D(b, 0)
            : b.isDataArrayTexture || b.isCompressedArrayTexture
              ? bA.setTexture2DArray(b, 0)
              : bA.setTexture2D(b, 0),
          pA.unbindTexture());
      }),
      (this.resetState = function () {
        ((Q = 0), (m = 0), (N = null), pA.reset(), gA.reset());
      }),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
  }
  get coordinateSystem() {
    return Jt;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(A) {
    this._outputColorSpace = A;
    const e = this.getContext();
    ((e.drawingBufferColorSpace = KA._getDrawingBufferColorSpace(A)),
      (e.unpackColorSpace = KA._getUnpackColorSpace()));
  }
}
