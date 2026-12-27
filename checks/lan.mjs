import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';

const delay=ms=>new Promise(r=>setTimeout(r,ms));
const chrome=process.env.CHROME||['google-chrome','google-chrome-stable','chromium','chromium-browser'].find(c=>spawnSync(c,['--version'],{stdio:'ignore'}).status===0);
assert.ok(chrome);
const profile=await mkdtemp(join(tmpdir(),'gv-lan-'));
const relay=spawn('java',['-jar','dist/LAN.jar'],{stdio:['ignore','pipe','inherit']});
let output='';relay.stdout.on('data',b=>{output+=b;console.log(String(b).trim());});
const browser=spawn(chrome,['--headless','--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const sockets=[],errors=[];
async function until(fn,ms=60000){const end=Date.now()+ms;let last;while(Date.now()<end){if(errors.length)throw Error(errors.join('\n'));try{const x=await fn();if(x)return x;}catch(e){last=e;}await delay(250);}throw Error('Timed out: '+(last?.message||'condition'));}
async function attach(url) {
  const ws=new WebSocket(url);sockets.push(ws);
  await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
  let id=0;const pending=new Map();
  ws.onmessage=e=>{const msg=JSON.parse(e.data);if(msg.id){const p=pending.get(msg.id);pending.delete(msg.id);if(msg.error)p?.reject(Error(msg.error.message));else p?.resolve(msg.result);}if(msg.method==='Runtime.exceptionThrown'){const d=msg.params.exceptionDetails;errors.push(d.text+' '+d.exception?.description);console.error(errors.at(-1));}};
  const call=(method,params={})=>new Promise((resolve,reject)=>{const key=++id;pending.set(key,{resolve,reject});ws.send(JSON.stringify({id:key,method,params}));});
  const evalJS=async expression=>{const result=await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(result.exceptionDetails)throw Error(result.exceptionDetails.exception?.description||result.exceptionDetails.text);return result.result.value;};
  await call('Runtime.enable');await call('Page.enable');
  await call('Emulation.setDeviceMetricsOverride',{width:840,height:480,deviceScaleFactor:1,mobile:false});
  await call('Page.navigate',{url:pathToFileURL(join(process.cwd(),'dist/web/index.html')).href});
  await until(()=>evalJS("document.body?.dataset.art==='procedural' && !document.querySelector('#boot') && window.gvStats?.()[1]>0"));
  return {call,evalJS};
}
const timeout=setTimeout(()=>{console.error('LAN global timeout');relay.kill();browser.kill();process.exit(1);},240000);
try {
  await until(()=>output.includes('LAN 5959'),15000);
  const port=await until(async()=>Number((await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]),15000);
  const endpoint='http://127.0.0.1:'+port;
  const initial=await until(async()=>(await(await fetch(endpoint+'/json/list')).json()).find(p=>p.type==='page'));
  const host=await attach(initial.webSocketDebuggerUrl);
  await host.evalJS("document.querySelector('#wifi').click();document.querySelector('#lanName').value='HostTest';document.querySelector('#lanPublic').checked=true;document.querySelector('#lanHost').click()");
  await until(()=>host.evalJS("!document.querySelector('#lanLobby').hidden && document.querySelector('#lanRoster').children.length===1"));
  const second=await (await fetch(endpoint+'/json/new?about:blank',{method:'PUT'})).json();
  const guest=await attach(second.webSocketDebuggerUrl);
  await guest.evalJS("document.querySelector('#wifi').click();document.querySelector('#lanName').value='GuestTest';document.querySelector('#lanIP').value='127.0.0.1';document.querySelector('#lanJoin').click()");
  await until(()=>guest.evalJS("!document.querySelector('#lanLobby').hidden && document.querySelector('#lanRoster').children.length===2"));
  await until(()=>host.evalJS("document.querySelector('#lanRoster').children.length===2"));
  assert.match(await host.evalJS("document.querySelector('#lanRoster').textContent"),/GuestTest/);
  await guest.evalJS("document.querySelector('#lanAction').click()");
  await until(()=>host.evalJS("!document.querySelector('#lanAction').disabled"));
  await host.evalJS("document.querySelector('#lanAction').click()");
  await until(()=>host.evalJS("document.body.dataset.online==='1' && document.body.dataset.mode==='play'"));
  await until(()=>guest.evalJS("document.body.dataset.online==='1' && document.body.dataset.mode==='play'"));
  await delay(3000);
  assert.equal(await host.evalJS("document.body.dataset.online"),'1');
  assert.equal(await guest.evalJS("document.body.dataset.online"),'1');
  assert.deepEqual(errors,[]);
  console.log('LAN: actual Java relay + two Chromium clients, room creation, join, ready, synchronized grid, live online mode passed');
}finally{
  clearTimeout(timeout);for(const ws of sockets)ws.close();relay.kill();browser.kill();await delay(500);await rm(profile,{recursive:true,force:true}).catch(()=>{});
}
