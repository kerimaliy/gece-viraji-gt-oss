import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

async function load(name) {
  const bytes = await readFile(new URL(`../assets/${name}.wasm`, import.meta.url));
  const module = await WebAssembly.compile(bytes);
  assert.deepEqual(WebAssembly.Module.imports(module), []);
  const instance = await WebAssembly.instantiate(module);
  return instance.exports;
}
const payout = await load('payout');
const rows = new Float64Array(payout.memory.buffer, payout.buffer(), 256);
const cases = [[0,1,0,600],[0,2,20,440],[0,3,0,300],[0,4,0,180],
  [100,0,5,43],[10000,0,0,1000],[-1,0,-10,0],[0,1,4294967295,4294967295]];
for (let i=0;i<64;i++) rows.set(cases[i%cases.length].slice(0,3), i*4);
assert.equal(payout.payout_batch(64),64);
for (let i=0;i<64;i++) assert.equal(rows[i*4+3],cases[i%cases.length][3]);
const snapshot = rows.slice();
assert.equal(payout.payout_batch(65),0);
assert.equal(payout.payout_batch(0),0);
assert.deepEqual(rows,snapshot);
console.log('Payout: 64 rows, saturation and bounds passed');

const drive = await load('drive');
const io = new Float64Array(drive.memory.buffer, drive.buffer(), 1281);
io.set([100,50,10,3,1,1,1,0,0,0,0]); drive.tune();
assert.deepEqual(Array.from(io.slice(0,5)),[100,50,10,3,0.007]);
io.fill(0); io[3]=Math.PI/2; io[4]=25;
const severity=drive.impact(0,1);
assert.ok(severity>0 && severity<=1);
assert.ok(io[4]>=0 && io[4]<25);
assert.ok(io[3]<0);
for(let i=0;i<640;i++) {const t=2*Math.PI*i/640; io[2*i]=100*Math.sin(t); io[2*i+1]=100*(1-Math.cos(t));}
drive.route();
for(const modern of [0,1]) {
  io.fill(0); io[2]=io[3]=Math.PI/2; io[21]=1; io[23]=10;
  io.set([12,4,2,8,1.3,60,0.007],32);
  assert.equal(drive.run(modern,0,1,1/120,120,0),120);
  assert.ok(io[4]>0 && io[4]<=60);
  assert.ok(io.slice(0,39).every(Number.isFinite));
}
console.log('Drive: tuning, impact and both solver modes passed');

const scalar=await load('wheels-scalar'), simd=await load('wheels-simd');
const views=[scalar,simd].map(w=>new Float32Array(w.memory.buffer,w.buffer(),48));
for(const v of views){v.fill(0); v.fill(25,12,16);v.fill(0.25,24,28);v.fill(0.2,28,32);v.fill(25,44,48);}
for(let i=0;i<120;i++){
  for(let j=0;j<2;j++) [scalar,simd][j].solve(0.5,1,20,25);
  for(let k=0;k<48;k++) {
    assert.ok(Number.isFinite(views[0][k]));
    assert.ok(Number.isFinite(views[1][k]));
    assert.ok(Math.abs(views[0][k]-views[1][k])<1e-4,`Wheel mismatch at tick ${i}, field ${k}`);
  }
  for(const v of views) for(let j=0;j<4;j++){
    assert.ok(v[j]>=-0.067001 && v[j]<=0.084001);
    assert.ok(v[12+j]>=0 && v[12+j]<=142);
    assert.ok(v[40+j]>=0 && v[40+j]<=1);
    assert.ok(v[44+j]>=0 && v[44+j]<=850);
  }
}
console.log('Wheels: 120 ticks, scalar/SIMD equivalence and bounds passed');
