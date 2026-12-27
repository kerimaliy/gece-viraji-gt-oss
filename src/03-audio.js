// Index 3 stays silent for existing saves. Personal tracks never leave the device.
const stations = [null, null, null, null, null, null];
function createRadio() {
  let context,
    voice,
    level,
    tone,
    index = -1,
    revision = 0,
    personal = null,
    personalURL;
  const status = byId("musicStatus");
  function choose(file) {
    if (!file) return;
    if (personalURL) URL.revokeObjectURL(personalURL);
    personalURL = URL.createObjectURL(file);
    personal = file;
    index = -1;
  }
  async function cue(ctx, channel, dest) {
    context = ctx;
    ctx.resume();
    if (index === channel && voice) return;
    index = channel;
    const request = ++revision;
    if (voice) {
      level.gain.setTargetAtTime(0, ctx.currentTime, 0.045);
      if (voice instanceof HTMLAudioElement) voice.pause();
      else voice.stop(ctx.currentTime + 0.23);
      voice = null;
    }
    status.textContent = "";
    if (channel === 3) return;
    if (channel !== 6) { status.textContent = "Bu istasyon kaynak sürümünde yok."; return; }
    if (channel === 6 && !personal) {
      status.textContent = "Kişisel dosyanı bu oturumda yeniden seç.";
      return;
    }
    try {
      let src, media;
      if (channel === 6) {
        media = new Audio(personalURL);
        media.loop = true;
        status.textContent = personal.name;
        media.onerror = () => {
          if (request === revision) status.textContent = "Bu dosya çalınamıyor.";
        };
        src = ctx.createMediaElementSource(media);
      } else {
        const track = await ctx.decodeAudioData(unpack(stations[channel]).buffer);
        if (request !== revision) return;
        src = ctx.createBufferSource();
        src.buffer = track;
        src.loop = true;
      }
      voice = media || src;
      level = ctx.createGain();
      tone = ctx.createBiquadFilter();
      tone.type = "lowpass";
      tone.frequency.value = 11000;
      level.gain.value = 0;
      level.gain.setTargetAtTime(0.24, ctx.currentTime, 0.09);
      src.connect(tone).connect(level).connect(dest);
      if (media) await media.play();
      else src.start();
    } catch {
      if (request === revision) {
        index = -1;
        status.textContent = "Bu tarayıcıda ses çözülemedi.";
      }
    }
  }
  function mix(car) {
    if (!voice || index === 6) return;
    const push = car.dynamics?.nitro.thrust || 0;
    const pace = Math.min(1, car.speed / 42);
    const t = context.currentTime;
    tone.frequency.setTargetAtTime(4900 + 8400 * pace + 2300 * push, t, 0.21);
    level.gain.setTargetAtTime(0.21 + 0.06 * pace + 0.04 * push, t, 0.17);
    voice.playbackRate.setTargetAtTime(1 + 0.018 * pace + 0.03 * push, t, 0.42);
  }
  return { cue, mix, choose, pause: () => context?.suspend() };
}
// Four-stroke cycle. The irregular exhaust pulses on one bank of a
// cross-plane V8 are not an octave-shifted four-cylinder tone.
const motorVoices = [
  // cylinders, redline, idle, exhaust resonance, intake, turbo, bank balance, pulse width
  [4, 7400, 910, 136, 1150, 0.65, 0.83, 0.065],
  [3, 6800, 875, 159, 1290, 0.94, 0.78, 0.087],
  [8, 6250, 770, 101, 830, 0, 0.38, 0.115],
  [10, 8500, 1020, 189, 1920, 0.12, 0.87, 0.046],
  [4, 6240, 845, 108, 980, 0, 0.61, 0.121],
  [8, 6550, 730, 117, 1160, 0, 0.32, 0.077],
  [8, 7200, 805, 126, 1470, 1, 0.62, 0.062],
  [4, 7600, 940, 153, 1610, 1.18, 0.71, 0.056],
  [8, 6020, 685, 88, 760, 0, 0.57, 0.143],
  [6, 7100, 780, 144, 1390, 0.84, 0.93, 0.061],
  [8, 6850, 750, 102, 1180, 1.13, 0.43, 0.081],
];
function ignitionWave(ctx, cylinders, balance, width, intake) {
  // Fourier sum of pressure pulses over two crank revolutions. The Web
  // Audio implementation band-limits these harmonics as rpm increases.
  const real = new Float32Array(81),
    imag = new Float32Array(81);
  for (let h = 1; h < real.length; h++) {
    const rolloff = (Math.exp(-width * h * (intake ? 0.58 : 1)) * h) / (h + 1.8);
    for (let j = 0; j < cylinders; j++) {
      const bank = cylinders === 8 ? (0b01001101 >> j) & 1 : j % 2;
      const weight = (bank ? balance : 1) * (1 + 0.067 * Math.sin(j * 7.3));
      const phase =
        (2 * Math.PI * h * (j + bank * (intake ? -0.021 : 0.058) + 0.012 * Math.cos(j * 5.7))) / cylinders;
      real[h] += Math.cos(phase) * weight * rolloff;
      imag[h] += Math.sin(phase) * weight * rolloff;
    }
  }
  return ctx.createPeriodicWave(real, imag);
}
function createEngineSound(ctx, destination) {
  const bus = ctx.createGain(),
    noise = ctx.createBufferSource();
  bus.gain.value = 0;
  const cabin = ctx.createBiquadFilter(),
    echo = ctx.createDelay(0.25),
    reflections = ctx.createGain();
  cabin.type = "lowpass";
  cabin.frequency.value = 18000;
  echo.delayTime.value = 0.094;
  reflections.gain.value = 0;
  // Short, feed-forward early reflection. The output gate silences the tail too.
  bus.connect(cabin).connect(destination);
  bus.connect(echo).connect(reflections).connect(cabin);
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate),
    data = buffer.getChannelData(0);
  let seed = 157;
  for (let i = 0; i < data.length; i++) {
    seed = (Math.imul(1664525, seed) + 1013904223) | 0;
    data[i] = seed / 2147483648;
  }
  noise.buffer = buffer;
  noise.loop = true;
  function path(src, type, freq, q) {
    const filter = ctx.createBiquadFilter(),
      amp = ctx.createGain();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    amp.gain.value = 0;
    src.connect(filter).connect(amp).connect(bus);
    return { freq: filter.frequency, gain: amp.gain };
  }
  const crank = ctx.createOscillator(),
    induction = ctx.createOscillator(),
    compressor = ctx.createOscillator();
  const exhaust = path(crank, "lowpass", 680, 0.14),
    body = path(crank, "bandpass", 135, 0.85),
    intake = path(induction, "bandpass", 1130, 0.78),
    spool = path(compressor, "bandpass", 2800, 0.8);
  const rain = path(noise, "bandpass", 2600, 0.35),
    wind = path(noise, "bandpass", 245, 0.45),
    tyres = path(noise, "bandpass", 1620, 3),
    pop = path(noise, "bandpass", 141, 0.67),
    blowOff = path(noise, "bandpass", 3670, 1.13),
    air = path(noise, "bandpass", 890, 0.68);
  const springs = path(noise, "bandpass", 86, 1.8),
    metal = path(noise, "bandpass", 1940, 1.65);
  const pass = ctx.createOscillator(),
    whoosh = path(pass, "lowpass", 470, 0.44);
  pass.type = "triangle";
  for (const src of [noise, crank, induction, compressor, pass]) src.start();
  const waves = [];
  let last = -1,
    gear = 1,
    gas = 0,
    nextBurst = 0,
    playing = false,
    impact = false,
    loaded = false;
  function burst(param, peak, at, decay) {
    param.cancelScheduledValues(at);
    param.setValueAtTime(0.0001, at);
    param.linearRampToValueAtTime(peak, at + 0.006);
    param.exponentialRampToValueAtTime(0.0001, at + decay);
  }
  return (car, id, audible, at = ctx.currentTime) => {
    if (playing !== audible) {
      playing = audible;
      bus.gain.setTargetAtTime(audible ? 1 : 0, at, 0.014);
      gas = 0;
    }
    if (!audible) {
      reflections.gain.setValueAtTime(0, at);
      impact = loaded = false;
      return;
    }
    const [cyl, max, idle, res, horn, turbo, balance, width] = motorVoices[id];
    const trans = car.dynamics;
    const covered = (car.dynamics?.lift||car.replayLift||0)>4 ? 0 : shelterAt(car.index, car.z);
    cabin.frequency.setTargetAtTime(On === 1 ? 1750 : 15500, at, 0.07);
    reflections.gain.setTargetAtTime(covered * 0.43 + (routeIndex === cityId ? 0.13 : 0.028), at, 0.06);
    const landing = (trans?.landing || 0) > 0.34;
    if (landing && !loaded) burst(springs.gain, trans.landing * 0.54, at, 0.23);
    loaded = landing;
    if (car.hit > 0 && !impact) {
      burst(metal.gain, 0.11 + car.hit * 0.64, at, 0.17 + car.hit * 0.26);
      burst(springs.gain, 0.22 + car.hit * 0.63, at, 0.17);
    }
    impact = car.hit > 0;
    let nearest = 34,
      pitch = 150;
    const neighbors = screenState.mode === "film" ? Jo : roadUsers;
    for (const b of neighbors) {
      const x = b.x - car.x,
        z = b.z - car.z,
        d = x * x + z * z;
      if (d > nearest * nearest || d < 0.02 || b.finished) continue;
      nearest = Math.sqrt(d);
      const closing =
        (x * (Math.sin(car.dir) * car.speed - Math.sin(b.dir) * b.speed) -
          z * (Math.cos(car.dir) * car.speed - Math.cos(b.dir) * b.speed)) /
        nearest;
      pitch = ((90 + 3.7 * b.speed) * 343) / (343 - xe(closing, -95, 95));
    }
    pass.frequency.setTargetAtTime(pitch, at, 0.04);
    whoosh.gain.setTargetAtTime(0.068 * (1 - nearest / 34) ** 2, at, 0.039);
    const stage = trans?.gear ?? Math.min(6, Math.floor(car.speed / 7) + 1);
    const pedal = xe(+car.throttle || 0, 0, 1);
    if (last !== id) {
      const [tail, inlet] = (waves[id] ??= [
        ignitionWave(ctx, cyl, balance, width, false),
        ignitionWave(ctx, cyl, 0.93, width, true),
      ]);
      crank.setPeriodicWave(tail);
      induction.setPeriodicWave(inlet);
      last = id;
      gear = stage;
      gas = 0;
      nextBurst = at;
      body.freq.setValueAtTime(res, at);
    }
    const ratio = trans
      ? xe((trans.rpm - 920) / 6480, 0, 1)
      : xe(
          (stage === 1 ? 0 : 0.44) + Math.max(0, car.speed - (stage - 1) * 7) * (stage === 1 ? 0.122 : 0.071),
          0,
          1,
        );
    const throttle = pedal * (trans?.shift ? 0.26 : 1);
    const rpm = idle + (max - idle) * ratio + throttle * (1 - ratio) * 184 + (1 - ratio) * 18 * Math.sin(at * 17);
    const revs = rpm / 120;
    if (at >= nextBurst && gas > 0.38 && (stage > gear || (pedal < 0.14 && ratio > 0.26))) {
      burst(pop.gain, 0.27 + 0.27 * ratio, at, 0.132);
      if (turbo) burst(blowOff.gain, turbo * (0.079 + 0.136 * ratio), at, 0.29);
      nextBurst = at + 0.18;
    }
    gas = pedal;
    gear = stage;
    const load = throttle * (0.36 + 0.64 * ratio);
    crank.frequency.setTargetAtTime(revs, at, 0.034);
    induction.frequency.setTargetAtTime(revs, at, 0.036);
    compressor.frequency.setTargetAtTime(630 + ratio * 2760 + load * 820, at, 0.123);
    spool.gain.setTargetAtTime(0.012 * load * turbo, at, 0.105);
    exhaust.freq.setTargetAtTime(334 + ratio * 742 + load * 1140, at, 0.043);
    exhaust.gain.setTargetAtTime((id === 8 ? 0.81 : 1) * (0.095 + 0.048 * ratio + 0.144 * throttle), at, 0.031);
    body.gain.setTargetAtTime(0.124 + 0.14 * throttle, at, 0.029);
    intake.freq.setTargetAtTime(horn * (0.65 + 0.51 * ratio), at, 0.039);
    intake.gain.setTargetAtTime(0.014 + 0.137 * load, at, 0.028);
    air.freq.setTargetAtTime(475 + horn * ratio, at, 0.051);
    air.gain.setTargetAtTime(0.011 + throttle * (0.031 + 0.056 * ratio), at, 0.044);
    rain.gain.setTargetAtTime(climateState.rain * (1 - covered * 0.94) * 0.072, at, 0.09);
    wind.gain.setTargetAtTime(climateState.storm * 0.19 + climateState.snow * 0.037, at, 0.15);
    tyres.gain.setTargetAtTime(
      car.hit > 0 ? Math.min(0.81, car.hit) : car.drift ? 0.19 : (0.011 * car.speed) / 35,
      at,
      0.032,
    );
  };
}
