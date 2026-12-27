const qr = 30,
  pg = qr * 12,
  va = replayFields.length;
function replayBuffer(s, A) {
  let e = 0,
    t = 0,
    n = 0,
    a = null,
    g = 0;
  const i = va * (A.length + 1),
    r = new Float32Array(pg * i),
    // Keep the legacy 16-float rows intact. Store jump pose separately for GT clips.
    flight = new Int8Array(pg*(A.length+1)*3);
  // At most two contiguous copies even after wrapping the 12-second ring.
  function snapshot() {
    const length = Math.min(e, pg);
    const start = ((e - length) % pg) * i;
    const data = new Float32Array(length * i);
    const first = Math.min(data.length, r.length - start);
    data.set(r.subarray(start, start + first));
    if (first < data.length) data.set(r.subarray(0, data.length - first), first);
    const begin = start/va*3, count = data.length/va*3;
    const motion = new Int8Array(count);
    const firstPose = Math.min(count,flight.length-begin);
    motion.set(flight.subarray(begin,begin+firstPose));
    if(firstPose<count) motion.set(flight.subarray(0,count-firstPose),firstPose);
    return { info: s, rate: qr, length, data, motion, liftScale:10, score: n, actors: A.length + 1 };
  }
  function I(C, o = 1) {
    if (((t += o), t % 4)) return;
    let c = (e++ % pg) * i;
    for (let l = -1; l < A.length; l++) {
      const v = l < 0 ? C : A[l];
      const dyn=v.dynamics,index=c/va*3;
      flight[index]=Math.round((dyn?.lift||0)*10);
      flight[index+1]=Math.round((dyn?.bank||0)*100);
      flight[index+2]=Math.round((dyn?.nitro.thrust||0)*60);
      (r.set(v.replayRow, c), (c += va));
    }
    (C.bestSlide > n && ((n = C.bestSlide), (g = qr)), g && --g === 0 && (a = snapshot()));
  }
  return { record: I, untilSample: () => 4 - (t % 4), clip: () => (e < 6 ? null : g || !a ? snapshot() : a) };
}
function Qf(s, A, e) {
  const t = xe(A * s.rate, 0, s.length - 1),
    n = Math.floor(t),
    a = t - n;
  for (let g = 0; g < s.actors; g++) {
    const i = e[g],
      r = (n * s.actors + g) * va,
      f = n === s.length - 1 ? r : r + s.actors * va;
    if(s.motion) {
      const k=r/va*3,next=f/va*3;
      i.replayLift=(s.motion[k]*(1-a)+s.motion[next]*a)/(s.liftScale||20);
      i.replayBank=s.motion[k+1]/100;
      i.replayBoost=s.motion[k+2]/60;
    }
    for (let I = 0; I < va; I++) {
      const C = s.data[r + I],
        o = s.data[f + I];
      i[replayFields[I]] = I >= 11 ? C : C + a * (I === 2 || I === 3 ? ka(o - C) : o - C);
    }
  }
}
async function Po(s) {
  if (!globalThis.indexedDB) {
    if (s) throw Error("IndexedDB");
    return;
  }
  return new Promise((A, e) => {
    const t = indexedDB.open("gv-films", 1);
    ((t.onupgradeneeded = () => t.result.createObjectStore("highlights")),
      (t.onerror = () => e(t.error)),
      (t.onsuccess = () => {
        const n = t.result,
          a = n.transaction("highlights", s ? "readwrite" : "readonly"),
          g = a.objectStore("highlights"),
          i = s ? g.put(s, "best") : g.get("best");
        ((a.oncomplete = () => {
          (n.close(), A(i.result));
        }),
          (a.onabort = () => {
            (n.close(), e(a.error));
          }));
      }));
  });
}
function qp(s, A) {
  const e = document.createElement("canvas"),
    t = Math.min(1, 1280 / s.width, 720 / s.height);
  ((e.width = 2 * Math.floor((s.width * t) / 2)), (e.height = 2 * Math.floor((s.height * t) / 2)));
  const n = e.getContext("2d", { alpha: !1, willReadFrequently: !0 });
  let a, g, i, r;
  if (window.MediaStreamTrackGenerator && window.VideoFrame)
    try {
      ((a = new MediaStreamTrackGenerator({ kind: "video" })), (g = a.writable.getWriter()));
    } catch {
      a?.stop();
    }
  const f = g ? new MediaStream([a]) : e.captureStream(30),
    I = f.getVideoTracks()[0],
    C = A?.context.createMediaStreamDestination?.();
  C && f.addTrack(C.stream.getAudioTracks()[0]);
  const o = [C ? "video/webm;codecs=vp8,opus" : "video/webm;codecs=vp8", "video/webm"].find((p) =>
    MediaRecorder.isTypeSupported(p),
  );
  function c() {
    (g?.releaseLock(), C && A.disconnect(C), f.getTracks().forEach((p) => p.stop()));
  }
  let l;
  C && A.connect(C);
  try {
    if (!o) throw Error("WebM");
    ((l = new MediaRecorder(f, { mimeType: o, videoBitsPerSecond: 55e5 })), l.start(500));
  } catch (p) {
    throw (c(), p);
  }
  const v = [];
  let w = !1;
  l.ondataavailable = (p) => {
    (p.data.size && v.push(p.data), p.data.size > 1 && (w = !0));
  };
  const B = new Promise((p, d) => {
    let M;
    ((l.onerror = (Q) => {
      M = Q.error;
    }),
      (l.onstop = () => {
        (c(), M || r ? d(M || r) : p(new Blob(v, { type: "video/webm" })));
      }));
  });
  let z = 1;
  return {
    frame(p) {
      if (((z += p), !(z < 1 / 30 || i || r || l.state !== "recording"))) {
        if (((z = 0), n.drawImage(s, 0, 0, e.width, e.height), !g)) {
          I.requestFrame?.();
          return;
        }
        try {
          const d = new VideoFrame(e, { timestamp: Math.round(performance.now() * 1e3) });
          i = g
            .write(d)
            .catch((M) => {
              r = M;
            })
            .finally(() => {
              (d.close(), (i = null));
            });
        } catch (d) {
          r = d;
        }
      }
    },
    async stop(p) {
      await i;
      for (let d = 0; !p && !w && l.state === "recording" && d < 10; d++)
        (g || I.requestFrame?.(), await new Promise((M) => setTimeout(M, 100)));
      return (l.state !== "inactive" && l.stop(), B);
    },
  };
}
async function Rp(s) {
  if (!s.size) throw Error("Boş video");
  const A = "Gece-Viraji-" + Date.now() + ".webm";
  if (window.GV) {
    if (!GV.begin()) throw Error("Depolama açılamadı");
    for (let e = 0; e < s.size; e += 49152) {
      const t = new Uint8Array(await s.slice(e, e + 49152).arrayBuffer());
      if (!GV.append(btoa(String.fromCharCode(...t)))) throw Error("Video yazılamadı");
    }
    if (!GV.finish()) throw Error("Video kaydedilemedi");
  } else {
    const e = document.createElement("a");
    ((e.href = URL.createObjectURL(s)),
      (e.download = A),
      e.click(),
      setTimeout(() => URL.revokeObjectURL(e.href), 6e4));
  }
}
