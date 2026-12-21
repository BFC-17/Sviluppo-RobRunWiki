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
const dir=join(tmpdir(),'rob-run-raid-qa');
async function wait(expr){
 for(let i=0;i<100;i++){if(await e(expr))return;await delay(60)}
 throw Error(expr+' '+JSON.stringify(await e('window.errors')));
}
try{
 await send('Page.enable');
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`
  window.errors=[];window.confirm=()=>true;
  addEventListener('error',e=>{if(e.message)errors.push(e.message)});
  addEventListener('unhandledrejection',e=>errors.push(String(e.reason)));
  const old=console.error;console.error=(...args)=>{errors.push(args.join(' '));old(...args)};
 `});
 await send('Page.navigate',{url:root});await wait('!!document.querySelector(".hero")');
 mkdirSync(dir,{recursive:true});
 const click=selector=>e('document.querySelector('+JSON.stringify(selector)+').click()');
 async function set(k,value){
   await e(`(()=>{const el=document.querySelector('[data-r="${k}"]');el.value=${JSON.stringify(value)};el.dispatchEvent(new Event(el.type==='number'?'input':'change',{bubbles:true}))})()`);
 }
 const score=()=>e('document.querySelector("[data-requirement]").textContent');
 const rooms=await e(`(async()=>Object.keys((await import('./src/ui.js')).db.raid.rooms))()`);
 assert.equal(rooms.length,20);
 async function inspect(name){
   const result=await e(`(async()=>{
     const r=document.querySelector('[data-raid]');
     const {byId}=await import('./src/ui.js');
     const {db}=await import('./src/ui.js');
     const room=db.raid.rooms[r.dataset.raid];
     const bad=[...r.querySelectorAll('a')].filter(a=>{
       if(a.matches('.raid-plan'))return room?.plan==null||a.href!==db.raid.sources.floorPlans+room.plan||!a.relList.contains('noopener');
       if(a.matches('.raid-inventory a'))return a.hash!=='#/scheda/'+room.requires+'/guida';
       return !byId.has(a.dataset.item)||a.hash!=='#/scheda/'+a.dataset.item;
     });
     await Promise.all([...r.querySelectorAll('img')].map(img=>{img.loading='eager';return img.decode()}));
     const text=r.textContent.match(/raid[.][a-zA-Z]+|undefined|NaN|Da verificare|Не подтверждено|To be verified|\\[object Object\\]/g);
     const overflow=document.documentElement.scrollWidth-document.documentElement.clientWidth;
     return [bad.length,text,overflow,window.errors];
   })()`);
   assert.deepEqual(result,[0,null,0,[]],name);
 }
 async function snap(name,selector){
   await e('document.querySelector('+JSON.stringify(selector)+').scrollIntoView({block:"start"});scrollBy(0,-85)');
   await delay(120);
   const img=await send('Page.captureScreenshot',{format:'jpeg',quality:90});
   writeFileSync(join(dir,name+'.jpg'),Buffer.from(img.data,'base64'));
 }
 await click('#nav a[href="#/raid"]');await wait('!!document.querySelector("[data-requirement]")');
 await click('[data-fav="page:raid"]');
 await set('slot0','trailer-uncommon');
 await set('0-electronic-fuse-epic',2);await set('0-electronic-fuse-legendary',1);
 assert.equal(await score(),'16');
 await set('slot1','warehouse-epic');await set('slot2','grow-room-epic');await set('slot3','mesh-fence-uncommon');
 await click('[data-act="fill-3-electronic-fuse-uncommon"]');
 assert.equal(await score(),'36');
 await click('[data-r=bunker]');assert.equal(await score(),'48');
 await set('filter','mixed');await set('order','cost');
 assert.deepEqual(await e('window.errors'),[]);
 await e('window.old=true');await send('Page.reload',{ignoreCache:true});
 await wait('!window.old&&!!document.querySelector("[data-requirement]")');
 assert.equal(await score(),'48');
 assert.equal(await e('document.querySelector("[data-r=filter]").value'),'mixed');
 await e('location.hash="/favorites"');
 await wait('!!document.querySelector(".favorite a")');await click('.favorite a');
 await wait('!!document.querySelector("[data-requirement]")');
 for(const [width,height] of [[360,800],[820,1180],[1440,960]]){
   await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
   for(const lang of ['it','en','ru']){
     const key=lang+'-'+width;
     await e('location.hash="/raid"');await wait('!!document.querySelector("[data-requirement]")');
     await click('#language summary');await click('[data-lang='+lang+']');
     await inspect(key);assert.equal(await score(),'48');
     const times=await e(`(async()=>{
       const {db}=await import('./src/ui.js'),{t}=await import('./src/i18n.js');
       const rows=[...document.querySelectorAll('.raid-combo')];
       return rows.length>0&&rows.every(row=>{
         const count=parseInt(row.querySelector('summary').textContent,10);
         return row.textContent.includes(t('raid.elapsed',{n:count*db.raid.timing.decoderSeconds}));
       });
     })()`);
     assert.ok(times,key);
     await snap(key+'-plot','.raid-results');
     await snap(key+'-fuses','[data-part="0"]');
     for(const id of rooms){
       await delay(115);
       await e('location.hash='+JSON.stringify('/scheda/'+id));
       await wait(`!!document.querySelector('[data-raid="${id}"]')`);
       assert.equal(await e('document.querySelectorAll("button.raid-jump").length'),1,id);
       if(id==='room-key-legendary'){
         assert.equal(await e('document.querySelector("[data-r=load]").value'),'6');
         await click('[data-act=load0]');
         assert.equal(await e('document.querySelectorAll(".raid-fleet").length'),0);
         await click('[data-act=load6]');
         assert.ok(await e('!!document.querySelector(".raid-fleet")'));
       }
       if(id==='id-card-exotic-2')assert.equal(await e('document.querySelectorAll(".raid-fleet").length'),0);
       if(id==='room-key-epic'){
         await click('button.raid-jump');
         assert.ok(await e('document.activeElement.matches(".raid-room")'));
         await click('[data-act=load2]');
         for(const n of [1,2,3]){
           await click('[data-act=team'+n+']');
           assert.ok(await e('document.querySelectorAll(".raid-fleet").length'));
         }
         await click('[data-act=load4]');
         await snap(key+'-room','.raid-room');
         await snap(key+'-fleet','.raid-room .raid-results>section:last-child');
         await set('load',37);
         assert.ok(await e('document.querySelector(".raid-demand b").textContent.includes("2")'));
         await set('load',4);
       }
       await inspect(key+' '+id);
     }
     console.log(key,rooms.length,'guide, configurazione, immagini e collegamenti verificati');
   }
 }
 await e('location.hash="/raid"');await wait('!!document.querySelector("[data-requirement]")');
 await click('[data-act="wipe-0"]');assert.equal(await score(),'37');
 await set('0-electronic-fuse-epic',99);assert.equal(await score(),'64');
 await click('[data-act=clear0]');assert.equal(await score(),'29');
 await click('[data-act=all]');assert.equal(await score(),'0');
 assert.deepEqual(await e('window.errors'),[]);
}finally{await close();server.close()}
