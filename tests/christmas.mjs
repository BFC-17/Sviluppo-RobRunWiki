import {patches} from '../src/patches.js';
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
const dir=join(tmpdir(),'rob-run-christmas-qa');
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
 const records=await e(`(async()=>{const {db}=await import('./src/ui.js');return db.all.filter(r=>r.steamBuild).map(r=>[r.id,r.name,!!r.openInInventory,!!r.openAt,r.rarity])})()`);
 assert.equal(records.length,17);
 await e('location.hash="/cargo"');
 await wait('!!document.querySelector("[data-sale-catalog]")');
 const pageGrades=()=>e(`(async()=>{
   const {db}=await import('./src/ui.js');
   return db.cargo.filter(r=>{
     const icon=document.querySelector('main [data-item="'+r.id+'"] .pic');
     return icon?.classList.contains(r.rarity)&&getComputedStyle(icon).backgroundImage.includes('linear-gradient');
   }).map(r=>r.id);
 })()`);
 const first=await pageGrades();
 await e('document.querySelector("[data-page=cargo][data-to=\\"1\\"]").click()');
 await wait('!!document.querySelector("[data-page=cargo][data-to=\\"0\\"]")');
 const grades=new Set([...first,...await pageGrades()]);
 assert.equal(grades.size,51,'Gradienti di tutte le varianti Cargo');

 for(const [width,height] of [[360,800],[820,1180],[1366,768],[1920,1080]]){
   await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
   for(const code of ['it','en','ru']){
     await e('document.querySelector("#language summary").click()');
     await e('document.querySelector("[data-lang='+code+']").click()');
     await wait('document.documentElement.lang==='+JSON.stringify(code));
     assert.equal(await e('document.querySelector(".patch-toggle").textContent'),{it:'Note sulla patch',en:'Patch Notes',ru:'Описание обновлений'}[code]);
     assert.equal(await e('document.querySelector("#nav-patches a[data-category=christmas] [data-release]").dataset.release'),'2026-12-18');
     for(const open of [false,true]){
       await e('document.querySelector(".patch-toggle").click()');
       assert.equal(await e('document.querySelector(".patch-toggle").ariaExpanded'),String(open));
       assert.equal(await e('document.querySelector("#nav-patches").hidden'),!open);
     }
     for(const patch of patches){
       await e(`document.querySelector('#nav-patches a[data-category=${patch.id}]').click()`);
       await wait(`document.querySelector('#nav-patches [aria-current=page]')?.dataset.category===${JSON.stringify(patch.id)}`);
       assert.equal(await e('document.querySelector("main details time").dateTime'),patch.date);
       assert.equal(await e('document.querySelector("main details time").closest("details").querySelectorAll("li").length'),patch.notes[code].length);
       assert.equal(await e('document.querySelector("main details time").closest("details").querySelector("a").href'),'https://store.steampowered.com/news/app/4262460/view/'+patch.event);
       assert.ok(await e('document.documentElement.scrollWidth<=innerWidth'),patch.id+' · '+code);
     }
     await e('document.querySelector("#nav-patches a[data-category=christmas]").click()');
     await wait('document.querySelectorAll("[data-holiday]").length===13');
     const preview=await e(`(async()=>{
       const main=document.querySelector('main');
       await Promise.all([...main.querySelectorAll('img')].map(img=>{img.loading='eager';return img.decode()}));
       return {overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,keys:main.textContent.match(/(?:christmas|holiday)\\.\\w+/g),ids:[...main.querySelectorAll('a[href^="#/scheda/"]')].map(a=>a.hash.slice(9))};
     })()`);
     assert.equal(preview.overflow,0);
     assert.equal(preview.keys,null);
     assert.equal(await e('document.querySelectorAll("[data-movement] tbody tr").length'),2);
     assert.equal(await e('document.querySelectorAll("[data-movement] .object-link").length'),11);
     const eventRows=await e('Array.from(document.querySelectorAll("[data-event-prices] tbody tr"),r=>Array.from(r.cells,c=>Number(c.textContent.replace(/[^0-9]/g,""))))');
     assert.deepEqual(eventRows,[[1,150000,400000,250000],[2,157500,420000,262500],[3,165000,440000,275000],[4,172500,460000,287500],[5,187500,500000,312500]]);
     for(const [id] of records)assert.ok(preview.ids.includes(id),id);
     const pageShot=await send('Page.captureScreenshot',{format:'jpeg',quality:88,captureBeyondViewport:true});
     writeFileSync(join(dir,code+'-'+width+'-overview.jpg'),Buffer.from(pageShot.data,'base64'));
     const packs=await e('Array.from(document.querySelectorAll("[data-pack]"),p=>[p.dataset.pack,p.querySelectorAll("[data-skin]").length,p.querySelectorAll("img[src*=holiday]").length])');
     assert.deepEqual(packs,[['christmas',6,10],['veteran',7,14]]);
     const gallery=await e('(()=>{const box=document.querySelector("[data-holiday=pack]");box.querySelectorAll("details").forEach(d=>d.open=true);return {links:box.querySelectorAll("[data-item]").length,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth}})()');
     assert.deepEqual(gallery,{links:17,overflow:0});
     assert.equal(await e('document.querySelectorAll(".single-skins [data-skin]").length'),3);
     await e('document.querySelector("[data-skin=dp_9_s_14] a").click()');
     await wait('document.querySelector(".skin-related")?.textContent.includes("Fireworks Paint")');
     await e('document.querySelector(".skin-related").click()');
     await wait('document.activeElement?.dataset.holiday==="pack"');
     const variants=new Set();
     for(const [id,name,open,bench,rarity] of records){
       // Space out hash changes to respect Chromium navigation limits.
       await delay(100);
       await e('location.hash='+JSON.stringify('/scheda/'+id));
       await wait('document.querySelector("main [data-fav]")?.dataset.fav==='+JSON.stringify(id));
       const result=await e(`(async()=>{
         const main=document.querySelector('main');
         const img=main.querySelector('.item-title img');await img.decode();
         const frame=img.closest('.pic');
         return {grade:frame.classList[1],gradient:getComputedStyle(frame).backgroundImage,name:main.querySelector('h1').textContent,variant:main.querySelector('.variant-detail')?.textContent,
           lang:main.querySelector('.intro p[lang]')?.lang,open:!!main.querySelector('[data-open-inventory]'),
           bench:!!main.querySelector('a[href="#/scheda/cargo-workbench-uncommon"]'),module:!!main.querySelector('[data-module]'),
           ok:img.naturalWidth>0&&main.textContent.includes('27506826')&&!/christmas\\.|undefined|NaN/.test(main.textContent)&&!main.querySelector('.item-title')?.textContent.includes('N/A'),
           overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth};
       })()`);
       assert.equal(result.name,name);
       assert.equal(result.grade,rarity,id);assert.match(result.gradient,/linear-gradient/,id);
       assert.equal(result.lang,code);
       assert.equal(result.open,open);
       assert.equal(result.bench,bench);
       if(bench){
         assert.equal(await e('document.querySelector("[data-opening-seconds]")?.dataset.openingSeconds'),'1800');
         assert.equal(await e('document.querySelectorAll(".bench tbody tr").length'),8);
         assert.equal(await e('document.querySelectorAll("main [data-price-levels] tbody tr").length'),5);
       }else{
         assert.equal(await e('document.querySelectorAll("main [data-price-levels] tbody tr").length'),5,id);
         assert.equal(await e('!!document.querySelector("[data-find]")'),true,id);
       }
       assert.equal(result.module,!bench&&!open);
       if(result.module){
         const text=await e('document.querySelector("[data-module]").innerText');
         assert.ok(text.includes(id==='barbed-wire'?'50':'75')&&text.includes('10%')&&!text.includes('{'),text);
       }
       assert.ok(result.ok&&result.overflow<=1,id+' '+code+' '+JSON.stringify(result));
       if(name==="New Year's Gift")variants.add(result.variant);
       if(['small-gift','electrified-barbed-wire','cargo-newyear-1'].includes(id)){
         const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:88});
         writeFileSync(join(dir,code+'-'+width+'-'+id+'.jpg'),Buffer.from(shot.data,'base64'));
       }
     }
     assert.equal(variants.size,3);
     await e('location.hash="/scheda/decoder-epic"');
     for(const [id,direction,next] of [['decoder-epic','used','eviction-right-exotic'],['eviction-right-exotic','obtained','decoder-legendary'],['decoder-legendary','used','eviction-right-exotic']]){
       await wait('document.querySelector("main [data-fav]")?.dataset.fav==='+JSON.stringify(id));
       const target='[data-barter="'+direction+'"] [data-trade="evict_plot_1"]';
       const result=await e(`(async()=>{
         const card=document.querySelector('${target}');
         const section=card.closest('section');
         section.scrollIntoView({block:'center'});
         await Promise.all([...card.querySelectorAll('img')].map(img=>img.decode()));
         const links=Array.from(card.querySelectorAll('a'),a=>[a.dataset.item,+a.dataset.qty,a.hash.slice(9)]);
         const details=section.querySelector('details');
         details.open=true;
         const rows=Array.from(details.querySelectorAll('tbody tr'),tr=>[...tr.cells].map(td=>Number(td.textContent.replace(/[^0-9-]/g,''))));
         const overflow=document.documentElement.scrollWidth-document.documentElement.clientWidth;
         details.open=false;
         return {links,rows,overflow};
       })()`);
       assert.deepEqual(result.links,[['decoder-epic',50,'decoder-epic'],['decoder-legendary',5,'decoder-legendary'],['eviction-right-exotic',1,'eviction-right-exotic']]);
       assert.equal(result.overflow,0);
       assert.equal(result.rows.length,5);
       assert.deepEqual(result.rows[0],[1,450000,4000,-446000]);
       assert.deepEqual(result.rows[4],[5,675000,6000,-669000]);
       await e('document.querySelector('+JSON.stringify(target)+').closest("section").scrollIntoView({block:"center"})');
       await delay(80);
       const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:90});
       writeFileSync(join(dir,code+'-'+width+'-'+id+'.jpg'),Buffer.from(shot.data,'base64'));
       await e('document.querySelector('+JSON.stringify(target+' [data-item="'+next+'"]')+').click()');
     }
     await e('document.querySelector(".eviction-summary [data-start=eviction]").click()');
     await wait('!!document.querySelector(".timer progress")');
     assert.equal(await e('document.querySelector(".timer progress").max'),45000);
     await e('document.querySelector(".timer [data-pause]").click()');
     await wait('!!document.querySelector(".timer [data-paused]")');
     if(width===360){
       assert.deepEqual(await e('window.errors'),[]);
       const left=await e('document.querySelector(".timer [data-paused]").dataset.paused');
       await e('window.oldPage=true');
       await send('Page.reload',{ignoreCache:true});
       await wait('!window.oldPage && !!document.querySelector(".timer [data-paused]")');
       assert.equal(await e('document.querySelector(".timer [data-paused]").dataset.paused'),left);
       await e('document.querySelector(".timer [data-pause]").click()');
       await wait('Number(document.querySelector(".timer [data-until]")?.dataset.until)>Date.now()');
     }
     await e('window.confirm=()=>true;document.querySelector(".timer [data-remove-timer]").click()');
     await wait('!document.querySelector(".timer")');
     for(const [id,raid,speed] of [['safe-key-uncommon',true,0],['chips-common',true,0],['cash-uncommon',true,0],['afak-uncommon',false,1],['steel-plate-legendary',true,1],['flash-grenade-epic',true,0]]){
       await e('location.hash='+JSON.stringify('/scheda/'+id));
       await wait('document.querySelector("main [data-fav]")?.dataset.fav==='+JSON.stringify(id));
       assert.equal(await e('!!document.querySelector("[data-raid-item]")'),raid,id);
       assert.equal(await e('document.querySelectorAll("[data-movement] tbody tr").length'),speed,id);
     }
     if(width===360){
       await e('location.hash="/cargo"');
       await wait('!!document.querySelector("[data-sale-catalog]")');
       await e('(()=>{const s=document.querySelector("[data-filter=rarity]");s.value="Epic";s.dispatchEvent(new Event("change",{bubbles:true}))})()');
       await wait('!!document.querySelector("main a[href*=cargo-newyear-1]") && !document.querySelector("main a[href*=cargo-newyear-common]")');
       await e('document.querySelector("main a[href*=cargo-newyear-1]").click()');
       await wait('document.querySelector("main [data-fav]")?.dataset.fav==="cargo-newyear-1"');
       await e('document.querySelector("main [data-fav]").click();location.hash="/favorites"');
       await wait('!!document.querySelector(".favorite a[href*=cargo-newyear-1]")');
       await e('document.querySelector(".favorite a").click()');
       await wait('document.querySelector("main [data-fav]")?.ariaPressed==="true"');
       await e('document.querySelector("main [data-fav]").click()');
     }
     await e('location.hash="/christmas/decor"');
     await wait('!!document.querySelector("[data-decor-pin=poi-grand-hotel]")');
     await e('document.querySelector("[data-decor-pin=poi-grand-hotel]").click()');
     await wait('document.querySelector("[data-map-point]")?.dataset.mapPoint==="poi-grand-hotel"');
     assert.equal(await e('document.querySelectorAll(".geo-decorations:not([hidden]) i").length'),64);
     await e('document.querySelector("[data-geo=decor]").click()');
     assert.equal(await e('document.querySelector(".geo-decorations").hidden'),true);
     assert.deepEqual(await e('window.errors'),[]);
     console.log(code,width,records.length,'schede natalizie verificate');
   }
 }
}finally{await close();server.close()}
