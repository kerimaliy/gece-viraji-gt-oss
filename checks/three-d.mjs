import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const chrome=process.env.CHROME||['google-chrome','google-chrome-stable','chromium','chromium-browser'].find(c=>spawnSync(c,['--version'],{stdio:'ignore'}).status===0);
assert.ok(chrome,'Install Chrome/Chromium or set CHROME');
const profile=await mkdtemp(join(tmpdir(),'gv3d-check-'));
const browser=spawn(chrome,['--headless','--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let ws,timer;const errors=[];
async function until(fn,ms=60000){const end=Date.now()+ms;let error;while(Date.now()<end){if(errors.length)throw Error(errors.join('\n'));try{const x=await fn();if(x)return x;}catch(e){error=e;}await delay(200);}throw Error('Timed out'+(error?': '+error.message:''));}
try{
  const port=await until(async()=>Number((await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]),15000);
  const page=await until(async()=> (await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(p=>p.type==='page'));
  ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
  let id=0;const pending=new Map();
  ws.onmessage=event=>{const msg=JSON.parse(event.data);if(msg.id){const p=pending.get(msg.id);pending.delete(msg.id);if(msg.error)p?.reject(Error(msg.error.message));else p?.resolve(msg.result);}if(msg.method==='Runtime.exceptionThrown'){const detail=msg.params.exceptionDetails;errors.push(detail.text+' '+detail.exception?.description);console.error(errors.at(-1));}};
  const call=(method,params={})=>new Promise((resolve,reject)=>{const key=++id;pending.set(key,{resolve,reject});ws.send(JSON.stringify({id:key,method,params}));});
  const evaluate=async expression=>{const r=await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
  // Software WebGL on shared CI runners may trigger the game's intentional
  // long-frame auto-pause. Resume only that specific pause and retry real CDP input.
  async function driveWithKeyboard(label) {
    const key={code:'ArrowUp',key:'ArrowUp',windowsVirtualKeyCode:38};
    const state=()=>evaluate("({mode:document.body.dataset.mode,speed:Number(document.querySelector('#speed strong').textContent),countdown:document.querySelector('#countdown').textContent,reason:document.querySelector('#earnings').textContent})");
    let resumes=0;
    let last;
    try {
      await until(async()=>{
        last=await state();
        if(last.mode==='pause' && last.reason.includes('Uzun kesinti') && resumes<2){
          resumes++;
          console.log(label+' software-render interruption; resuming ('+resumes+')');
          await call('Input.dispatchKeyEvent',{type:'keyUp',...key});
          await evaluate("document.querySelector('#again').click()");
          return false;
        }
        if(last.mode!=='play')return false;
        if(last.speed>5)return true;
        // Send a fresh press; the game intentionally ignores repeat events.
        await call('Input.dispatchKeyEvent',{type:'keyUp',...key});
        await call('Input.dispatchKeyEvent',{type:'keyDown',...key});
        return false;
      },65000);
    } catch(e){throw Error(label+': '+e.message+'; last state='+JSON.stringify(last));}
    finally{await call('Input.dispatchKeyEvent',{type:'keyUp',...key});}
  }
  timer=setTimeout(()=>{console.error('Browser test timed out');browser.kill();process.exit(1);},240000);
  await call('Runtime.enable');await call('Page.enable');await call('Page.bringToFront');await call('Emulation.setFocusEmulationEnabled',{enabled:true});
  await call('Emulation.setDeviceMetricsOverride',{width:800,height:450,deviceScaleFactor:1,mobile:false});
  await call('Page.navigate',{url:pathToFileURL(join(process.cwd(),'dist/web/index.html')).href});
  await until(async()=>await evaluate("document.body?.dataset.art==='procedural' && !document.querySelector('#boot') && window.gvStats?.()[1]>0"));
  const stats=await evaluate("window.gvStats()");
  assert.ok(stats[1]>0 && stats[2]>0,'3D renderer did not draw geometry');
  assert.equal(await evaluate("document.body.dataset.mode"),'menu');
  assert.equal(await evaluate("document.querySelector('#wifi').disabled"),false);
  assert.equal(await evaluate("document.querySelectorAll('#routes button').length"),9);
  await evaluate("document.querySelector('#wifi').click()");
  assert.equal(await evaluate("document.querySelector('#lanPanel').open"),true);
  await evaluate("document.querySelector('#lanExit').click()");
  await until(async()=>await evaluate("!document.querySelector('#lanPanel').open"));
  await evaluate("document.querySelector('#start').click()");
  await until(async()=>await evaluate("document.body.dataset.mode==='play'"));
  await driveWithKeyboard('Solo driving');
  // Original pause/menu and AI-race flow: use the original event chooser.
  await evaluate("document.querySelector('#pause').click()");
  assert.equal(await evaluate("document.body.dataset.mode"),'pause');
  await evaluate("document.querySelector('#home').click()");
  await until(async()=>await evaluate("document.body.dataset.mode==='menu'"));
  await evaluate("document.querySelector('#eventBtn').click();document.querySelectorAll('#eventChoices button')[2].click();document.querySelector('#eventDone').click()");
  assert.equal(await evaluate("document.querySelector('#modeTitle').textContent"),'Yarış');
  await evaluate("document.querySelector('#start').click()");
  await until(async()=>await evaluate("document.body.dataset.mode==='play'"));
  await driveWithKeyboard('AI race driving');
  assert.deepEqual(errors,[]);
  console.log('3D: original pause/menu, AI-race launch and acceleration passed');
  assert.equal(await evaluate("Object.keys(localStorage).some(k=>k.startsWith('gv-oss3d:'))"),true);
  assert.equal(await evaluate("Object.keys(localStorage).some(k=>k.startsWith('gv-')&&!k.startsWith('gv-oss3d:'))"),false);
  console.log('3D: menu, WebGL geometry, nine route selectors, source-only assets, keyboard acceleration, isolated storage and no uncaught exceptions passed',stats);
}finally{clearTimeout(timer);ws?.close();browser.kill();await delay(500);await rm(profile,{recursive:true,force:true}).catch(()=>{});}
