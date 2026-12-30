import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';
import {mkdirSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {server} from '../scripts/server.mjs';
import {browser} from '../scripts/chromium.mjs';

await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const root='http://127.0.0.1:'+server.address().port;
const {evaluate:e,send,close}=await browser();
const dir=join(tmpdir(),'rob-run-bfc-qa');
const key='rob-run-atlante.v2';
const state=()=>e('JSON.parse(localStorage.getItem("'+key+'"))');
const click=s=>e('document.querySelector('+JSON.stringify(s)+').click()');
const fill=(s,v,evt='change')=>e('(()=>{const el=document.querySelector('+JSON.stringify(s)+');el.value='+JSON.stringify(v)+';el.dispatchEvent(new Event("'+evt+'",{bubbles:true}))})()');
async function wait(expr){
 for(let i=0;i<100;i++){if(await e(expr))return;await delay(60)}
 throw Error(expr+' '+JSON.stringify(await e('window.errors')));
}
async function route(page){
 await e('location.hash='+JSON.stringify('/'+page));
 await wait('document.querySelector("main")?.dataset.category==='+JSON.stringify(page.startsWith('scheda')?'weapons':page));
 await delay(50);
}
async function reload(){
 await e('window.oldPage=true');await send('Page.reload',{ignoreCache:true});
 await wait('!window.oldPage && !!document.querySelector("main[data-category] h1")');
}
async function lang(code){
 await click('#language summary');await click('[data-lang='+code+']');
 assert.equal(await e('document.documentElement.lang'),code);
}
const station=(i,selector)=>e('document.querySelectorAll("[data-station]")['+i+'].querySelector('+JSON.stringify(selector)+').click()');
const action=(i,a)=>station(i,'[data-station-action='+a+']');
const checkErrors=async()=>assert.deepEqual(await e('window.errors'),[]);
const visual=process.argv.includes('--visual');
try{
 await send('Page.enable');
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`
  window.errors=[];window.confirm=()=>true;
  addEventListener('error',e=>{if(e.message)errors.push(e.message)});
  addEventListener('unhandledrejection',e=>errors.push(String(e.reason)));
  const old=console.error;console.error=(...args)=>{errors.push(args.join(' '));old(...args)};
 `});
 await send('Page.navigate',{url:root});await wait('!!document.querySelector(".hero")');
 await e('localStorage.foreign="untouched"');
 await route('plants');await click('[data-fav]');
 await fill('[data-add-count]',4);await click('[data-station-action=add]');
 await fill('[data-name]','A','input');
 await station(0,'[data-module=Fan]');await action(1,'previous');await action(0,'all');
 await action(2,'strip');await station(3,'[data-module="UV Lamp"]');
 assert.deepEqual((await state()).stations.plants.map(x=>x.config.Fan||null),['on','on',null,'on']);
 await click('[data-station-action=start-all]');
 const snapshots=(await state()).timers;
 assert.deepEqual(snapshots.map(t=>t.duration),[3173000,3173000,3605000,2309000]);
 await action(0,'duplicate');await station(1,'[data-module=Fan]');
 const plants=(await state()).stations.plants;
 assert.equal(plants[0].name,'A');assert.equal(plants[0].config.Fan,'on');
 assert.equal(new Set(plants.map(s=>s.id)).size,5);assert.deepEqual((await state()).timers,snapshots);
 await station(1,'[data-select]');await action(0,'selected');
 assert.equal((await state()).stations.plants[1].config.Fan,'on');
 await action(1,'reset');await action(1,'delete');
 assert.equal((await state()).stations.plants.length,4);
 await fill('[data-config=bushes]',3);
 assert.equal(await e('document.querySelector(".studio-summary div:nth-child(4) b").textContent'),'12');
 await fill('[data-config=bushes]',1);
 assert.deepEqual((await state()).timers,snapshots);
 await route('timers');await click('[data-pause]');await checkErrors();await reload();
 assert.equal((await state()).timers[0].end,null);await click('[data-pause]');
 const running=(await state()).timers[0];
 assert.ok(running.end>0);
 await e('window.confirm=()=>false');
 await click('[data-restart-timer]');
 assert.deepEqual((await state()).timers[0],running);
 // Simula un tavolo scaduto mentre la wiki era chiusa.
 const saved=await state();
 saved.timers[0].end=Date.now()-10000;
 await e('localStorage.setItem("'+key+'",'+JSON.stringify(JSON.stringify(saved))+')');
 await reload();
 await e('window.confirm=()=>false');
 const beforeRestart=Date.now();
 await click('[data-restart-timer]');
 const restarted=await state();
 assert.equal(restarted.timers.length,4);
 assert.ok(restarted.timers[0].end>=beforeRestart+running.duration);
 assert.deepEqual({...restarted.timers[0],end:running.end},running);
 assert.deepEqual(restarted.stations,saved.stations);
 await e('window.confirm=()=>true');
 await click('[data-remove-timer]');assert.equal((await state()).timers.length,3);
 await fill('[data-field=mode]','stations');await click('[data-start=stations]');
 assert.equal((await state()).timers.length,4);
 await route('production');await click('[data-fav]');
 await fill('[data-add-count]',2);await click('[data-station-action=add]');
 await fill('[data-product-search]','concen','input');
 assert.equal(await e('document.querySelectorAll("[data-product]:not([hidden])").length'),1);
 await click('[data-product=concentrate]');await fill('[data-config=reactor]','Epic');
 await fill('[data-demand]',15,'input');await fill('[data-supply]',2,'input');
 assert.ok(await e('document.querySelector("[data-launch-plan]").disabled'));
 await fill('[data-supply]',3,'input');await click('[data-launch-plan]');
 assert.deepEqual((await state()).timers.slice(-2).map(t=>t.duration),[6360000,3600000]);
 const batch='Array.from(document.querySelectorAll("[data-batch] .plan-totals b"),b=>b.textContent).slice(0,3)';
 assert.deepEqual(await e(batch),['16','3','2']);
 await reload();assert.deepEqual(await e(batch),['16','3','2']);
 const beforeChange=(await state()).timers;
 await click('[data-product=crystals]');
 await fill('[data-config=reactor]','Legendary');
 await fill('[data-config=freezer]','Uncommon');
 await reload();
 assert.equal(await e('document.querySelector("[data-config=freezer]").value'),'Uncommon');
 assert.deepEqual(await e('Array.from(document.querySelector(".phase-times").querySelectorAll("b"),b=>b.textContent)'),['00:44:56','02:00:00']);
 assert.equal(await e('document.querySelector(".station-info b").textContent'),'02:44:56');
 assert.deepEqual((await state()).timers,beforeChange);
 assert.deepEqual(await e(batch),['16','3','2']);
 await route('scheda/kl-545-mk1-uncommon');await click('[data-fav]');
 for(const code of ['it','en','ru']){
   await lang(code);
   assert.equal(await e('document.querySelectorAll(".intro [lang]").length'),1);
   assert.equal(await e('document.querySelector(".intro [lang]").lang'),code);
 }
 await checkErrors();await reload();
 assert.equal(await e('document.documentElement.lang'),'ru');
 await route('favorites');assert.equal(await e('document.querySelectorAll(".favorite").length'),3);
 await fill('[data-filter=q]','545');assert.equal(await e('document.querySelectorAll(".favorite").length'),1);
 await click('.favorite a');await wait('location.hash==="#/scheda/kl-545-mk1-uncommon" && document.querySelector("[data-fav]")?.ariaPressed==="true"');
 await click('[data-fav]');assert.equal(Object.keys((await state()).favorites).length,2);
 await click('[data-fav]');await route('favorites');await fill('[data-filter=q]','');
 await fill('[data-filter=type]','pages');assert.equal(await e('document.querySelectorAll(".favorite").length'),2);
 await fill('[data-filter=type]','');
 await route('plants');await click('[data-fav]');await click('[data-fav]');
 assert.equal(Object.keys((await state()).favorites).length,3);
 await route('favorites');
 if(visual){
   mkdirSync(dir,{recursive:true});
   const issues=[];
   for(const code of ['it','en','ru']){
     await lang(code);
     for(const [width,height] of [[1920,1080],[1366,768],[768,1024],[390,844],[360,800]]){
       await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<700});
       for(const page of ['plants','production','timers','favorites','shipments','scheda/kl-545-mk1-uncommon','settings','home']){
         if(process.argv.includes('--favorites')&&page!=='favorites')continue;
         await route(page);
         if(page==='home')await click('#language summary');
         await e('scrollTo({top:0,behavior:"instant"})');await delay(110);
         const audit=await e(`(()=>{
           const w=document.documentElement.clientWidth,fail=[];
           if(document.documentElement.scrollWidth>w+1)fail.push('overflow '+document.documentElement.scrollWidth);
           const main=document.querySelector('main');
           if(!main.querySelector('h1'))fail.push('heading');
           for(const b of main.querySelectorAll('[data-studio="production"] .slot b')){
             const test=document.createElement('canvas').getContext('2d');
             test.font=getComputedStyle(b).font;
             for(const word of b.textContent.split(/\\s+/))if(test.measureText(word).width>b.parentElement.clientWidth-7)fail.push('slot '+word);
           }
           for(const name of main.querySelectorAll('.favorite .object-name'))if(name.getBoundingClientRect().height>60)fail.push('wrapped '+name.textContent);
           if(/(?:description|stat|more)\\.[a-z_]+|\\{[0-9na-z]+\\}/.test(main.innerText))fail.push('key');
           if(document.querySelector('a[href^=http]:not(.social-link)'))fail.push('external');
           for(const b of document.querySelectorAll('header summary,.station button,.studio-tools button,.reset-row button,.timer-controls button')){
             if(b.clientWidth&&b.scrollWidth>b.clientWidth+2)fail.push('clipped '+b.innerText);
           }
           return fail;
         })()`);
         const name=[code,width,page.split('/')[0]].join('-');
         if(audit.length)issues.push([name,audit]);
         const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:82});
         writeFileSync(join(dir,name+'.jpg'),Buffer.from(shot.data,'base64'));
         const extra={plants:['slots','.station-grid'],production:['summary','.plan-summary'],scheda:['find','[data-find]']};
         const captures=extra[page.split('/')[0]]?[extra[page.split('/')[0]]]:[];
         if(page==='production')captures.push(['freezer','.station-grid']);
         for(const [id,selector] of captures){
           await e('document.querySelector('+JSON.stringify(selector)+').scrollIntoView({block:"start",behavior:"instant"})');
           await delay(120);
           const detail=await send('Page.captureScreenshot',{format:'jpeg',quality:85});
           writeFileSync(join(dir,[code,width,id].join('-')+'.jpg'),Buffer.from(detail.data,'base64'));
         }
         if(page==='home')await click('#language summary');
       }
       console.log(code,width,'×',height);await checkErrors();
     }
   }
   console.log(dir);assert.deepEqual(issues,[]);
 }
 await route('mappa');await fill('[data-field=map]','world');await fill('[data-field=map]','prison');
 await click('[data-fav]');await reload();
 assert.equal((await state()).favorites['page:mappa/prison'],true);
 await click('[data-fav]');
 await route('settings');await click('[data-density]');
 await e('window.confirm=()=>false');await click('[data-reset=server]');assert.equal((await state()).timers.length,6);
 await e('window.confirm=()=>true');await click('[data-reset=production]');
 assert.equal((await state()).stations.production.length,0);assert.equal((await state()).stations.plants.length,4);
 await route('plants');await click('[data-station-action=reset-all]');
 assert.ok((await state()).stations.plants.every(p=>!p.name&&!Object.keys(p.config).length));
 await route('settings');await click('[data-reset=server]');const after=await state();
 assert.equal(after.compact,true);assert.equal(after.language,'ru');assert.equal(after.timers.length,0);
 assert.equal(Object.keys(after.favorites).length,3);assert.equal(after.stations.plants.length,0);
 await route('favorites');await click('[data-clear-favorites]');
 assert.equal(Object.keys((await state()).favorites).length,0);
 await route('settings');await click('[data-reset=all]');assert.equal(await state(),null);
 assert.equal(await e('localStorage.foreign'),'untouched');await checkErrors();
 await e('localStorage.setItem("'+key+'","{")');await reload();await checkErrors();
 await route('timers');await fill('[data-field=minutes]',0.01);await click('[data-start=manual]');
 await delay(800);await reload();await wait('document.querySelector("time")?.textContent==="Completato"');
 await checkErrors();
 console.log('BFC · postazioni, calcoli, timer, lingue, preferiti, conferme, storage e reset verificati');
}finally{await close();server.close()}
