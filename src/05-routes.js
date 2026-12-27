const routeNames = [
    "Liman 07",
    "İstanbul • Boğaz",
    "Japonya • Sakura",
    "İstanbul Havalimanı",
    "İzmir Kordon",
    "Ankara Çevre Yolu",
    "Karadeniz Yaylaları",
    "Kapadokya",
    "Uludağ",
  ],
  controlPoints = [
    [
      [0, 0],
      [0, -58],
      [16, -98],
      [53, -118],
      [100, -109],
      [126, -77],
      [134, -35],
      [165, -5],
      [171, 28],
      [144, 53],
      [99, 54],
      [80, 76],
      [99, 97],
      [150, 98],
      [170, 119],
      [152, 141],
      [70, 141],
      [22, 119],
      [0, 80],
    ],
    [
      [0, 0],
      [0, -94],
      [13, -126],
      [55, -134],
      [108, -105],
      [154, -103],
      [180, -76],
      [156, -51],
      [60, -43],
      [37, -15],
      [54, 14],
      [154, 24],
      [174, 58],
      [149, 88],
      [106, 90],
      [63, 127],
      [17, 116],
      [0, 82],
    ],
    [
      [0, 0],
      [0, -45],
      [23, -70],
      [67, -64],
      [88, -88],
      [59, -114],
      [0, -110],
      [-27, -134],
      [-4, -158],
      [120, -147],
      [170, -119],
      [164, -70],
      [117, -27],
      [151, 12],
      [168, 40],
      [141, 66],
      [98, 38],
      [65, 36],
      [52, 68],
      [87, 104],
      [59, 133],
      [11, 108],
      [0, 62],
    ],
    [
      [0, 0],
      [0, -150],
      [0, -310],
      [0, -470],
      [12, -515],
      [60, -535],
      [108, -502],
      [110, -415],
      [110, -280],
      [155, -210],
      [170, -110],
      [140, -20],
      [80, 44],
      [16, 47],
      [0, 23],
    ],
    [
      [0, 0],
      [0, -85],
      [14, -137],
      [58, -161],
      [126, -163],
      [177, -126],
      [175, -70],
      [128, -52],
      [96, -20],
      [118, 14],
      [188, 48],
      [174, 103],
      [108, 116],
      [52, 88],
      [4, 66],
    ],
    [
      [0, 0],
      [0, -112],
      [30, -180],
      [130, -213],
      [211, -178],
      [244, -97],
      [210, -20],
      [170, 15],
      [204, 85],
      [175, 134],
      [65, 135],
      [3, 81],
    ],
    [
      [0, 0],
      [0, -67],
      [46, -108],
      [105, -103],
      [146, -149],
      [206, -132],
      [198, -72],
      [145, -44],
      [85, -52],
      [58, -14],
      [94, 16],
      [165, 26],
      [190, 80],
      [139, 127],
      [83, 87],
      [20, 80],
    ],
    [
      [0, 0],
      [0, -72],
      [33, -120],
      [88, -108],
      [141, -145],
      [201, -116],
      [176, -61],
      [128, -35],
      [151, 16],
      [218, 63],
      [180, 124],
      [102, 117],
      [85, 57],
      [33, 69],
      [-5, 45],
    ],
    [
      [0, 0],
      [0, -82],
      [43, -142],
      [163, -159],
      [214, -113],
      [155, -76],
      [82, -85],
      [56, -44],
      [104, -15],
      [188, -14],
      [206, 29],
      [147, 55],
      [96, 35],
      [63, 72],
      [109, 109],
      [63, 146],
      [6, 107],
    ],
  ];
// Static art uses the original survey. Physics, vehicles and network use metres.
const circuitScale = 1.1;
let trackScale = 1, survey, routePoints,
  routeIndex,
  routeSpacing,
  apronActive = false;
// The airport opens onto a practice apron on the hangar side of the straight.
function apronWidth(z) {
  if (!apronActive) return 0;
  z /= trackScale;
  return 24 * trackScale * xe(Math.min((-z - 45) / 52, (285 + z) / 52), 0, 1);
}
function edgePoint(index, side) {
  return offsetPoint(index, side - (side < 0 ? apronWidth(routePoint(index).z) : 0));
}
// The binary solver has fixed-width guards. Translate the local origin on the
// straight while the player is on the extension, then resolve its outer rail.
function driveCourse(car, opponents, controls, ticks) {
  const width = apronWidth(car.z);
  const offset = width && car.index < 160 ? Math.min(0, car.x + 5) : 0;
  if (offset) car.x -= offset;
  const count = stepPhysics(car, opponents, controls, 1 / 120, opponents.length ? 1 : 0, ticks);
  if (offset) {
    car.x += offset;
    car.side += offset;
    const limit = -8.35 * trackScale - apronWidth(car.z);
    if (car.x < limit) {
      car.x = limit;
      car.side = limit;
      if (car.hit <= 0) {
        if (car.dynamics) resolveRail(car,0,-1);
        else car.speed *= 0.48;
        car.crashes++;
        if (!car.dynamics) car.hit = 0.4;
        car.points = car.chain = 0;
        car.multi = 1;
        car.lock = 0.5;
        car.flash = 0.7;
        car.notice = "BARİYER";
        car.message = -1;
        if (!car.dynamics) car.dir = car.h = Math.cos(car.dir) > 0 ? 0.61 : Math.PI - 0.61;
        if (!car.dynamics) car.slip = car.yaw = 0;
      }
    }
  }
  return count;
}
const headings=new Float64Array(640);
function buildRoute(s, apron = false) {
  apronActive = s === 3 && apron;
  routeIndex = s;
  trackScale = s === cityId ? 1 : circuitScale;
  const A = new Aw(
    controlPoints[s === cityId ? 0 : s].map(([e, t]) => new W(e, 0, t)),
    !0,
  );
  ((A.arcLengthDivisions = 2400),
    (routePoints = A.getSpacedPoints(640)),
    routePoints.pop(),
    (survey = routePoints),
    (routePoints = survey.map(p => p.clone().multiplyScalar(trackScale))),
    (routeSpacing = A.getLength() * trackScale / 640),
    sendRoute(routePoints, routeSpacing));
  for(let j=0;j<640;j++){
    const a=routePoints[(j+639)%640],b=routePoints[(j+1)%640];
    headings[j]=Math.atan2(b.x-a.x,a.z-b.z);
  }
}
buildRoute(0);
// Base grade, undulation amplitude (m), frequency (rad/m). All start at sea level.
const grades = {
  2: [-0.129, 2, 0.035],
  6: [-0.116, -2.65, 0.033],
  7: [0.095, 2.2, 0.041],
  8: [-0.168, -1.9, 0.036],
};
function heightAt(z) {
  z /= trackScale;
  if (cuts[routeIndex]) {
    const a=cutWeight(z);
    return -7.4*a*a*(3-2*a);
  }
  const g = grades[routeIndex];
  return g ? g[0] * z + g[1] * Math.sin(z * g[2]) : 0;
}
function slopeAt(z) {
  z /= trackScale;
  if (cuts[routeIndex]) {
    const a=cutWeight(z);
    return 7.4*6*a*(1-a)*Math.sign(z-cuts[routeIndex])/(50*trackScale);
  }
  const g = grades[routeIndex];
  return g ? (g[0] + g[1] * g[2] * Math.cos(z * g[2])) / trackScale : 0;
}
const routePoint = (s) => routePoints[(s + routePoints.length) % routePoints.length],
  xe = (s, A, e) => Math.max(A, Math.min(e, s)),
  ka = (s) => Math.atan2(Math.sin(s), Math.cos(s));
function headingAt(s) {
  return headings[(s+640)%640];
}
function offsetPoint(s, A) {
  const e = headingAt(s);
  return new W(routePoint(s).x + Math.cos(e) * A, 0, routePoint(s).z + Math.sin(e) * A);
}
const handlingProfiles = [
  {
    name: "Dengeli",
    hint: "Kararlı tutuş ve yumuşak çıkış",
    power: 11,
    grip: 5.6,
    slide: 1.85,
    response: 10,
    lock: 1.25,
    top: 38,
  },
  {
    name: "Drift",
    hint: "Gevşek arka aks ve uzun kayış",
    power: 11.5,
    grip: 4.45,
    slide: 1.34,
    response: 12,
    lock: 1.38,
    top: 37,
  },
  {
    name: "Sprint",
    hint: "Sert hızlanma ve yüksek tutuş",
    power: 15.2,
    grip: 7.2,
    slide: 2.2,
    response: 14,
    lock: 1.18,
    top: 45,
  },
];
function newDriver(profile = handlingProfiles[0]) {
  const A = headingAt(0);
  return attachVehicleState({ profile: profile, h: A, dir: A, time: 90, multi: 1, notice: "" });
}

// Indices are measured along the same 640-segment centreline as the solver.
// The inboard strip stays flat so every jump is optional.
const jumpLanes = {
  3: [{index:60,side:1},{index:156,side:-1,roof:true},{index:332,side:1,roof:true}],
  4: [{index:32,side:-1},{index:523,side:1}],
  5: [{index:155,side:1},{index:12,side:-1,roof:true}],
  7: [{index:342,side:1}],
  8: [{index:324,side:-1}],
};
const cuts = {3: -382, 5: 110};
function cutWeight(z) {
  const d = Math.abs(z-cuts[routeIndex]);
  return xe((78-d)/50,0,1);
}
function shelterAt(index,z) {
  const cover=routeIndex===5 ? xe(Math.min((index-19)/7,(69-index)/7),0,1) : 0;
  return cuts[routeIndex] ? Math.max(cover,xe((31-Math.abs(z/trackScale-cuts[routeIndex]))/8,0,1)) : cover;
}
// Shared by the approach markings and the vehicle centre at the ramp entrance.
const rampInside = 5.35, rampOutside = 8.1;
const emptyLanes=[];
function nextRamp(index, range) {
  for(const lane of jumpLanes[routeIndex]||emptyLanes)
    if(lane.index>=index && (lane.index-index)*routeSpacing<range)return lane;
}
function deckLift(distance, lateral, lane) {
  const f=xe(distance/16,0,1);
  // Ease into the climb and flatten the roof lip before take-off.
  const rise = lane.roof ? 7.42*f*f*(2.55-1.55*f) : 1.8*f*f*(1.55-.55*f);
  return rise*xe((lateral-4.45)/(rampInside-4.45),0,1);
}
function roofLevel(z) {
  return routeIndex===5 ? 6.82 : .28-heightAt(z);
}
function aboveTunnel(index,z) {
  return routeIndex===5 ? index>=23 && index<64 : routeIndex===3 && Math.abs(z/trackScale-cuts[3])<38;
}
function rampReward(car,t,roof) {
  const n=t.nitro;
  n.fuel=Math.min(100,n.fuel+(roof?26:12));
  n.bonus=roof?"ÇATI BOOST":"RAMPA";
  n.bonusUntil=car.elapsed+1.35;
  t.kick=roof?1.35:.8;
}
// Resolve the face crossed during this step, before the next suspension sample.
function guardRamp(car, oldX, oldZ) {
  const t = car.dynamics;
  if (t.air || t.roof || t.deck) return;
  for (const lane of jumpLanes[routeIndex]) {
    if (Math.abs(car.index - lane.index) * routeSpacing > 24 * trackScale) continue;
    const p = routePoint(lane.index), angle = headingAt(lane.index);
    const sin = Math.sin(angle), cos = Math.cos(angle);
    const d = ((car.x-p.x)*sin - (car.z-p.z)*cos)/trackScale;
    const side = ((car.x-p.x)*cos + (car.z-p.z)*sin)*lane.side/trackScale;
    if (d < -1 || d > 18 || side < 4.1) t.missed = null;
    if (d < 0 || d > 17.6 || side < 4.1 || side > 8.85) continue;
    const before = ((oldX-p.x)*sin - (oldZ-p.z)*cos)/trackScale;
    const lateral = ((oldX-p.x)*cos + (oldZ-p.z)*sin)*lane.side/trackScale;
    if (t.missed !== lane && before <= .001 && d > before && Math.cos(car.dir-angle) > .94 &&
        lateral >= rampInside && lateral <= rampOutside && side >= rampInside && side <= rampOutside) {
      t.deck = lane;
      return;
    }
    let along = 0, across = 0;
    if (before >= 17.599 || (before > 16 && d < before)) along = 17.601 - d;
    else if (before <= .001) {
      // A misaligned nose slides along the low leading edge, away from the outer rail.
      t.missed = lane;
      along = -.001 - d;
      across = Math.max(4.099 - side, -Math.hypot(car.x-oldX,car.z-oldZ)/trackScale);
    } else across = (lateral < 6.7 ? 4.099 : 8.851) - side;
    const shift = across * lane.side * trackScale;
    car.x += sin * along * trackScale + cos * shift;
    car.z += -cos * along * trackScale + sin * shift;
    car.side += shift;
    if (along > 0) {
      car.reverseSpeed = 0;
      car.speed *= Math.abs(Math.sin(car.dir-angle));
    } else {
      car.speed *= Math.max(.7, 1 - .12 * Math.abs(shift));
    }
    return;
  }
}
function advanceRamp(car) {
  const t=car.dynamics;
  if(!jumpLanes[routeIndex])return;
  const prev=t.lift;
  moveOnRamp(car,t);
  if(!t.lift && !prev && !t.pitch && !t.bank)return;
  // Match wheel contact on the deck, then follow the tangent of the flight arc.
  const grade=-Math.atan(slopeAt(car.z)*Math.cos(car.dir));
  const target=t.air ? Math.atan2(t.vz,Math.max(14,car.speed))*.72 :
    t.roof ? 0 : t.lift ? Math.atan2((t.lift-prev)*30,Math.max(10,car.speed))+grade : grade;
  t.pitch+=xe(xe(target,-.34,.49)-t.pitch,-.075,.075);
  t.bank+=((t.air ? -.09*car.steer : 0)-t.bank)*.22;
  if(!t.lift && t.landing<.02)t.bank=t.pitch=0;
}
function moveOnRamp(car,t) {
  t.landing *= .76;
  t.compression = (t.compression || 0) * .84;
  const base=heightAt(car.z);
  const crossing=aboveTunnel(car.index,car.z);
  if(t.roof){
    if(crossing){
      t.lift=roofLevel(car.z);
      return;
    }
    t.roof=false;
    t.air=true;
    t.lastBase=base;
    t.vz=0;
    t.airTime=0;
    t.launch=null;
  }
  if(t.air) {
    t.airTime++;
    // Ballistic movement in world space, independent of the road underneath.
    t.lift+=(t.vz-9.81/60)/30+t.lastBase-base;
    t.vz-=9.81/30;
    t.lastBase=base;
    const roof=t.launch?.roof && crossing && t.lift>=roofLevel(car.z)-.4;
    const floor=roof ? roofLevel(car.z) : 0;
    if (t.lift>floor) return;
    t.landing=xe(-t.vz/11,0,1);
    t.compression = t.landing;
    t.roof=!!roof;
    if(t.launch && t.airTime>=6 && car.hit<=0){
      if(roof)rampReward(car,t,true);
      else t.touchdown=true;
    }
    t.lift=floor;
    t.vz=0;
    t.air=false;
    t.launch=null;
    return;
  }
  const lane = t.deck;
  if (!lane) return;
  const p=routePoint(lane.index), angle=headingAt(lane.index);
  const x=(car.x-p.x)/trackScale, z=(car.z-p.z)/trackScale;
  const sin=Math.sin(angle), cos=Math.cos(angle);
  const d=x*sin-z*cos, side=(x*cos+z*sin)*lane.side;
  if (d < 0 || side < 4.45 || side > 8.45 || d > 16) t.deck = null;
  const deck=d>=0 && d<=16 && side<=8.45 ? deckLift(d,side,lane) : 0;
  if(t.lift>0 && !t.deck) {
    const forward=d>16 && car.speed>8 && Math.cos(car.dir-headingAt(lane.index))>.68;
    const marker=Math.floor(car.progress/640)*640+lane.index;
    t.launch=forward && side>=rampInside && side<=8.45 && marker>(t.lastRamp??-1) ? lane : null;
    if(t.launch){
      t.lastRamp=marker;
      rampReward(car,t,false);
      car.speed=Math.min(car.speed+2.6,Math.max(car.speed,car.profile.top*1.11));
    }
    t.air=true;
    const roadVelocity=-slopeAt(car.z)*Math.cos(car.dir)*car.speed;
    t.vz=t.launch ? (lane.roof ? xe(car.speed*.085,2.1,3.5) :
      roadVelocity+xe(car.speed*.193,3.4,grades[routeIndex]?4.8:7.1)) : Math.min(0,roadVelocity);
    t.airTime=0;
    t.lastBase=base;
    return;
  }
  t.lift=deck;
}
function resolveRail(car, heading, side) {
  driveData.set(car.values);
  driving.impact(heading,side);
  car.values.set(driveRow);
}
