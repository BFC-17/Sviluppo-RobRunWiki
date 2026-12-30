import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';
import {server} from '../scripts/server.mjs';
import {browser} from '../scripts/chromium.mjs';
import {verifyTreeCapture} from './shipments-reference.mjs';
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const root='http://127.0.0.1:'+server.address().port;
const client=await browser();
const evaluate=client.evaluate;
async function waitFor(expr){for(let i=0;i<80;i++){if(await evaluate(expr))return;await delay(60)}throw Error('Controllo scaduto: '+expr)}
async function route(path,title){await evaluate('location.hash='+JSON.stringify('/'+path));await waitFor('document.querySelector("main h1")?.textContent==='+JSON.stringify(title))}
async function change(selector,value){await evaluate('(()=>{const e=document.querySelector('+JSON.stringify(selector)+');e.value='+JSON.stringify(String(value))+';e.dispatchEvent(new Event("change",{bubbles:true}))})()')}
async function click(selector){await evaluate('document.querySelector('+JSON.stringify(selector)+').click()')}
const q=selector=>'document.querySelector('+JSON.stringify(selector)+')';
async function input(selector,value){
 await evaluate('(()=>{const t='+q(selector)+';t.value='+JSON.stringify(value)+';t.dispatchEvent(new Event("input",{bubbles:true}))})()');
}
const size=(width,height)=>client.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
const check=async expression=>assert.ok(await evaluate(expression),expression);
const count=async selector=>evaluate('document.querySelectorAll('+JSON.stringify(selector)+').length');
const noOverflow=async()=>assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth'),await evaluate('[location.hash,innerWidth,document.documentElement.scrollWidth].join(" ")'));
try{
 await size(1920,1080);
 await client.send('Page.enable');
 await client.send('Page.addScriptToEvaluateOnNewDocument',{source:`
   window.wikiErrors=[];addEventListener('error',e=>{if(e.message)wikiErrors.push(e.message)});
   addEventListener('unhandledrejection',e=>wikiErrors.push(String(e.reason)));
   window.confirm=()=>true;
 `});
 await client.send('Page.navigate',{url:root});await waitFor('document.querySelector(".hero")');
 const cargoRows=await evaluate(`(async()=>{const {db}=await import('./src/ui.js');return db.cargo.map(r=>[r.id,r.name,db.workbench.cargo.includes(r.id),r.openTime])})()`);
 assert.equal(cargoRows.length,51);
 for(const [id,title,canOpen,duration] of cargoRows){
   await route('scheda/'+id,title);await waitFor('document.querySelector("[data-fav]")?.dataset.fav==='+JSON.stringify(id));
   assert.equal(await count('[data-opening]'),Number(canOpen&&!!duration),id);
   if(canOpen&&!duration){
     await check('document.querySelector("main").textContent.includes("Il tempo di apertura non è ancora documentato.")');
     await check('document.querySelector(\'main a[href="#/scheda/cargo-workbench-uncommon"]\')!==null');
   }
   if(canOpen&&duration){
     assert.equal(await count('.bench tbody tr'),8);
     assert.equal(await count('.bench-slot .object-link img'),3);
     await check('document.querySelector(".bench-heading a").hash==="#/scheda/cargo-workbench-uncommon"');
   }
   await check('![...document.querySelectorAll("main [data-item]")].some(a=>/guard|outrider/.test(a.dataset.item))');
 }
 await route('scheda/cargo-expensive-safe-exotic','Expensive Safe');
 for(const [id,t] of [['locksmith-tools-uncommon',2880],['cargo-saw-epic',2160],['bench-vise-legendary',2160]]){
   await click('[data-bench='+id+']');assert.equal(await evaluate('Number(document.querySelector("[data-opening-seconds]").dataset.openingSeconds)'),t);
 }
 await check('document.querySelector("[data-opening-seconds]").textContent.includes("306.000")');
 await evaluate(`(async()=>{const {state,save}=await import('./src/ui.js');state.forms.freight={vehicle:'vehicle-longhorn-guard',capacity:12,investment:1};save()})()`);
 await route('calcolatore','Calcolatore Cargo');
 await check('document.querySelector("[data-field=vehicle]").value==="vehicle-longhorn-van"&&document.querySelector("[data-field=capacity]").value==="6"');
 assert.equal(await count('[data-field=vehicle] option'),9);
 await change('[data-field=vehicle]','vehicle-fukurou-spark');
 await check('document.querySelector("[data-field=investment]").value==="0"');
 await change('[data-field=vehicle]','vehicle-longhorn-van');
 for(const [page,title] of [['confronta-armature','Confronta armature'],['confronta-armi','Confronta armi'],['shipments','Spedizioni']]){
   await route(page,title);
   await check('![...document.querySelectorAll("main :is(button,h1,h2,h3,label,th,option,legend,[title])")].some(el=>/metaforge/i.test(el.title+" "+el.textContent))');
   await check('!document.querySelector("footer a[href*=metaforge]")');
 }
 await click('[data-all-ships]');
 assert.equal(await count('.tree-stage [data-node]'),174);
 assert.equal(await count('.tree-hub'),8);assert.equal(await count('.tree-stage>svg path'),143);
 await check('document.querySelector(".tree-center img").alt==="Larry"');
 {
   await click('[data-ship=fit]');
   const drift=await evaluate(`(()=>{
     const box=document.querySelector('.tree-viewport'),portrait=document.querySelector('.tree-center');
     const center=()=>{const r=portrait.getBoundingClientRect();return [Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]};
     box.scrollIntoView({block:'center'});
     const [x,y]=center();
     for(let i=0;i<8;i++)box.dispatchEvent(new WheelEvent('wheel',{clientX:x,clientY:y,deltaY:-100,bubbles:true,cancelable:true}));
     return center().map((n,i)=>n-[x,y][i]);
   })()`);
   assert.ok(drift.every(n=>Math.abs(n)<5),JSON.stringify(drift));
   await click('[data-ship=fit]');
   await size(390,844);
   await waitFor('document.querySelector(".tree-space").offsetWidth<=document.querySelector(".tree-viewport").clientWidth');
   await client.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:3});
   const [x,y]=await evaluate(`(()=>{const v=document.querySelector('.tree-viewport');v.scrollIntoView({block:'center'});const b=v.getBoundingClientRect();return [Math.round(b.left+b.width/2),Math.round(b.top+b.height/2)]})()`);
   const zoom=()=>evaluate("parseFloat(document.querySelector('[data-zoom]').textContent)");
   const before=await zoom();
   const touch=async(type,d)=>{await client.send('Input.dispatchTouchEvent',{type,touchPoints:d?[-1,1].map((s,id)=>({x:x+s*d,y,id:id+1})):[]});await delay(60)};
   await touch('touchStart',35);
   for(let d=40;d<136;d+=14)await touch('touchMove',d);
   await touch('touchEnd',0);
   assert.ok(await zoom()>before);
   assert.equal(await evaluate('visualViewport.scale'),1);
   await client.send('Emulation.setTouchEmulationEnabled',{enabled:false});
   await size(1920,1080);await click('[data-ship=fit]');
 }
 await input('[data-sf=status]','active');
 assert.equal(await count('.tree-stage [data-node]'),173);
 assert.equal(await count('.tree-stage .suspended'),0);
 assert.equal(await count('.branch-wires path'),30);
 assert.equal(await count('.tree-stage>svg path'),143);
 assert.equal(await count('.tree-center'),1);
 await input('[data-sf=status]','');
 assert.equal(await count('.tree-stage .suspended [data-ship=goal]:disabled'),1);
 await click('[data-hub=Weapons]');await click('[data-all-ships]');
 await click('.tree-stage [data-node=buletti-soltempra-exotic]');
 assert.equal(await count('.tree-stage .path'),4);assert.equal(await count('.tree-stage [data-node]'),174);
 assert.equal(await count('.plan [data-raid-limit]'),1);
 assert.equal(await count('.branch-wires path'),30);
 await check('document.querySelector(".branch-wires path:last-child").classList.contains("entry-hot")');
 await check('document.querySelector(".tree-stage>svg path:last-child").classList.contains("hot")');
 await check(`(()=>{
   const origin=Number(document.querySelector('.branch-wires line').getAttribute('y1'));
   return [...document.querySelectorAll('.branch-wires path')].every(path=>{
     const [,y,bend]=path.getAttribute('d').match(/[-0-9.]+/g).map(Number);
     return Math.abs((bend-origin)*60/145-(y<origin?-170:226))<.001;
   });
 })()`);
 await click('[data-ship=fit]');await click('[data-ship=center]');
 await route('fonti','Fonti e crediti');
 await check('!document.querySelector("a[href^=http]:not(.social-link)") && !/metaforge/i.test(document.body.textContent) && document.querySelector("main").textContent.includes("Kefir")');
 const groups=(await (await fetch(root+'/data/revision-sources.json')).json()).groups;
 assert.ok(groups.length>=11);
 for(const group of groups)assert.ok(group.title && group.urls.length);
 const details=await (await fetch(root+'/data/weapon-details.json')).json();
 assert.equal(new Set(Object.values(details).map(d=>new URL(d.url).href)).size,46);
 console.log('51 schede, 36 banchi con durata e 15 esclusioni, configurazione, vincoli trasporto e attribuzioni verificati');
 await input('#global','Highlands #23');await check('document.querySelector("#suggest a[href*=district-9-23]")');
 await route('mappa/world','Mappa e luoghi');
 for(const [id,n] of Object.entries({world:550,city:37,lair:14,sectorcenter:20,settlement:43,settlement2:43,prison:4})){
   await change('[data-field=map]',id);
   await waitFor('document.querySelector(".geo-base").naturalWidth>1400');
   assert.equal(await count('[data-pin]'),n);
   await click('[data-geo=none]');assert.equal(await count('[data-pin]'),0);await click('[data-geo=all]');
   await click('[data-geo=in]');await click('[data-geo=out]');await click('[data-geo=home]');
   await noOverflow();
 }
 await change('[data-field=map]','world');await click('[data-pin=district-9-23]');
 await check('document.querySelector(".district-info h3").textContent.endsWith("#23")');
 await click('[data-area=settlement2]');await waitFor('document.querySelector("[data-field=map]").value==="settlement2"');
 assert.equal(await count('.unused-plot'),21);
 await change('[data-field=plotSet]',1);
 assert.equal(await count('[data-kind="Land plots"]'),10);
 await click('[data-area=world]');await waitFor('document.querySelector("[data-map-point]")?.dataset.mapPoint==="district-9-23"');
 await click('[data-area=settlement]');await waitFor('document.querySelector("[data-field=map]").value==="settlement"');
 assert.equal(await count('.unused-plot'),1);
 await change('[data-field=plotSet]',3);
 assert.equal(await count('[data-kind="Land plots"]'),10);await click('[data-pin=settlement-plot-1]');
 await check('document.querySelector(".geo-detail").textContent.includes("3, 4, 9, 11, 12")');
 await click('[data-area=world]');await waitFor('document.querySelector("[data-map-point]")?.dataset.mapPoint==="district-9-23"');
 await click('[data-area=settlement]');await waitFor('document.querySelector("[data-field=plotSet]")?.value==="3"');
 await click('[data-area=world]');await waitFor('document.querySelector("[data-map-point]")?.dataset.mapPoint==="district-9-23"');
 await evaluate("window.shared=''; Object.defineProperty(navigator,'clipboard',{value:{writeText:s=>window.shared=s},configurable:true})");
 await click('[data-geo=share]');await click('[data-pin=district-9-24]');
 await check('document.querySelector(".district-info h3").textContent.endsWith("#24")');
 await evaluate('location.hash=shared.split("#")[1]');
 await waitFor('document.querySelector(".district-info h3")?.textContent.endsWith("#23")');
 await waitFor('document.querySelector(".geo-layer").style.transform.length>0');
 const previousPosition=await evaluate('document.querySelector(".geo-layer").style.transform');
 await evaluate('document.querySelector(".geo-stage").dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowRight"}))');
 await waitFor('document.querySelector(".geo-layer").style.transform!=='+JSON.stringify(previousPosition));
 const restoredPosition=await evaluate('document.querySelector(".geo-layer").style.transform');
 await check('location.hash==="#/mappa"');
 await evaluate('window.beforeReload=true');
 await client.send('Page.reload');
 await waitFor('!window.beforeReload && document.querySelector(".geo-layer")?.style.transform==='+JSON.stringify(restoredPosition));
 await check('document.querySelector(".district-info h3").textContent.endsWith("#23")');
 await evaluate('Object.defineProperty(navigator,"clipboard",{value:{writeText:s=>window.shared=s},configurable:true})');
 await change('[data-field=map]','city');await input('[data-geo-query]','Basic 1');
 await check('document.querySelector(".geo-detail a[href*=set-] img")');await input('[data-geo-query]','');await click('[data-pin=poi-looty-bay-bank]');
 await check('document.querySelector(".geo-detail a[href*=place-looty-bay-bank-9]")');
 await click('[data-geo=measure]');
 const middle=await evaluate('(()=>{const s=document.querySelector(".geo-stage");s.scrollIntoView({block:"center"});const b=s.getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2}})()');
 const mouse=(type,x,y)=>client.send('Input.dispatchMouseEvent',{type,x,y,button:'left',buttons:type==='mouseReleased'?0:1,clickCount:1});
 for(const offset of [0,32,55])for(const evt of ['mousePressed','mouseReleased'])await mouse(evt,middle.x+offset,middle.y);
 await check('document.querySelector(".geo-distance").textContent.includes("2 tratti")');
 await click('[data-geo=measure]');await delay(60);
 const transform=()=>evaluate('document.querySelector(".geo-layer").style.transform');
 const before=await transform();await mouse('mousePressed',middle.x,middle.y);await mouse('mouseMoved',middle.x+84,middle.y);await mouse('mouseReleased',middle.x+84,middle.y);await delay(70);
 assert.notEqual(await transform(),before);
 await evaluate("window.shared=''; Object.defineProperty(navigator,'clipboard',{value:{writeText:s=>window.shared=s},configurable:true})");
 await click('[data-geo=share]');await check('shared.includes("#/mappa/v1/")');
 await evaluate('localStorage.removeItem("rob-run-atlante.v2");location.hash=shared.split("#")[1]');await delay(120);
 await check('document.querySelector("[data-map-point]").dataset.mapPoint==="poi-looty-bay-bank"');
 await client.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:3});
 const zoomBefore=await evaluate('document.querySelector("[data-zoom-value]").textContent');
 for(const [type,span] of [['touchStart',22],['touchMove',45],['touchMove',70],['touchEnd',0]]){
   await client.send('Input.dispatchTouchEvent',{type,touchPoints:span?[{x:middle.x-span,y:middle.y,id:1},{x:middle.x+span,y:middle.y,id:2}]:[]});
 }
 await delay(120);
 assert.notEqual(await evaluate('document.querySelector("[data-zoom-value]").textContent'),zoomBefore);
 await client.send('Emulation.setTouchEmulationEnabled',{enabled:false});
 await click('[data-geo=full]');await delay(160);await check('!!document.fullscreenElement||!!document.querySelector(".expanded-map")');await click('[data-geo=full]');await delay(160);
 console.log('Sette mappe, 711 punti, filtri, ricerca Collection, pan, misura, collegamenti, schermo intero e condivisione superati');
 await route('confronta','Comparatori');
 await change('[data-field=a]','vehicle-fukurou-tensa');
 await check('document.querySelector("[data-sort=comparator]").closest("table").textContent.includes("83,7")');
 await check('document.querySelector("main").textContent.includes("Accelerazione · forza motrice (m/s²)")');
 const garageIds=await evaluate(`(async()=>{const {db}=await import('./src/ui.js');return [...db.vehicles,...db.items.filter(r=>r.type==='Car upgrade')].map(r=>[r.id,r.name,r.kind])})()`);
 assert.equal(garageIds.length,29);
 for(const [id,title,kind] of garageIds){
   await route('scheda/'+id,title);await waitFor('document.querySelector("#garage .build-spec")');
   if(kind==='vehicle'){
     assert.equal(await count('[data-field=model]'),0);
     assert.equal(await count('[data-build-result]'),2);
     if(id==='vehicle-fukurou-tensa')await check('Array.from(document.querySelectorAll("main .metrics")).some(t=>t.textContent.includes("83,7")&&t.textContent.includes("Accelerazione · forza motrice (m/s²)"))');
     const measured={'vehicle-longhorn-guard':'100.98','vehicle-longhorn-wild-guard':'115.2','vehicle-longhorn-outrider':'102.6','vehicle-fukurou-spark':'75.6'}[id];
     if(measured){
       const profile=await evaluate(`Object.fromEntries(Array.from(document.querySelectorAll('[data-stat]'),e=>[e.dataset.stat,e.dataset.value]))`);
       assert.equal(profile['Velocità (km/h)'],measured);
       if(id==='vehicle-longhorn-guard'){
         assert.equal(profile.Posti,'2');
         await check('document.querySelector("main").textContent.includes("Due posti e un bagagliaio da 42 celle.")');
       }
       if(id==='vehicle-fukurou-spark')assert.equal(profile['Passo (m)'],'2.63639');
       await check('document.querySelector(".stock-gears tr:last-child small").textContent.includes('+JSON.stringify(measured.replace('.',','))+')');
     }
     if(id.includes('romanov')){
       const profile=await evaluate(`Object.fromEntries(Array.from(document.querySelectorAll('[data-stat]'),e=>[e.dataset.stat,e.dataset.value]))`);
       assert.equal(profile['Velocità (km/h)'],'');
       assert.equal(profile['Limite di velocità lineare (m/s)'],'35');
       assert.equal(profile['Massa (kg)'],'780');
       await check('document.querySelector(".build-numbers").textContent.includes("Quota massima")');
     }
     if(!id.includes('romanov')){
       await check('document.querySelector(".stock-gears")&&document.querySelector(\'[data-stat="Massa (kg)"]\').dataset.value');
       await click('.stock-gears summary');await noOverflow();
     }
     if(/guard|outrider|romanov|spark/.test(id))assert.equal(await count('[data-choose]'),0);
     else{
       assert.equal(await count('[data-wheel-drive]'),2);
       await click('[data-garage=max]');
       assert.equal(await count('.build-box .installed'),await count('.build-box select[data-choose]'));
       await check('document.querySelector("[data-field=Radio0]").value==="police-radio-legendary"');
       if(id==='vehicle-longhorn-van'||id==='vehicle-royal-j'){
         const key=id==='vehicle-longhorn-van'?'Slot Cargo':'Celle bagagliaio';
         const gain=await evaluate(`(()=>{
           const el=document.querySelector('[data-gain-key="${key}"] .current');
           return [el.dataset.gain,el.querySelectorAll('.gain-track i').length,el.querySelectorAll('.gain-key a').length,el.querySelector('.gain-key b').textContent];
         })()`);
         assert.deepEqual(gain,key==='Slot Cargo'?['6',3,1,'+2 × 3']:['54',3,1,'+18 × 3']);
       }
       await change('[data-field=Freni0]','brake-rotor-uncommon');
       await check('document.querySelector(".build-result .missing-offer").textContent.includes("parziale")');
       await click('[data-garage=stock]');
       assert.equal(await count('.build-result .missing-offer'),0);
     }
   }else{
     await check('document.querySelector(".locked-slot a").dataset.item==='+JSON.stringify(id));
     assert.equal(await count('[data-build-result]'),1+await count('[data-sort=part-levels][data-col="0"]')*await evaluate('document.querySelector("[data-sort=part-levels]").closest("table").tBodies[0].rows.length'));
     assert.equal(await count('.build-box tr.selected'),1);
     if(id==='cargo-rack-epic')assert.equal(await count('[data-field=model] option[value=vehicle-buletti-soltempra]'),0);
   }
 }
 await route('scheda/steering-rack-epic','Steering Rack');
 await change('[data-field=model]','vehicle-fukurou-tensa');
 const steeringCell='[data-stat="Aderenza in curva · anteriore"]';
 const frontValues=()=>evaluate('Array.from(document.querySelectorAll('+JSON.stringify(steeringCell)+'),e=>e.dataset.value)');
 const rearValues=()=>evaluate('Array.from(document.querySelectorAll(\'[data-stat="Aderenza in curva · posteriore"]\'),e=>e.dataset.value)');
 assert.deepEqual(await frontValues(),['2.34','2.3925','2.445']);
 assert.deepEqual(await rearValues(),['2.46','2.61','2.76']);
 await check('document.querySelectorAll(".gain-card").length===2&&[...document.querySelectorAll(".gain-card")].every(e=>!e.textContent.includes("Solo bonus")&&e.textContent.includes("%"))');
 await check('document.querySelectorAll("[data-wheel-drive=FWD]").length===3');
 await check('Array.from(document.querySelectorAll('+JSON.stringify(steeringCell)+')).at(-1).textContent.includes("Δ prec. +0,0525")');
 const epic={ECU0:'improved-ecu-epic',Turbo0:'turbo-kit-epic',Intercooler0:'intercooler-epic'};
 const tensa='vehicle-fukurou-tensa',guard='vehicle-longhorn-guard';
 const statsAt=i=>evaluate('Array.from(document.querySelectorAll(".build-spec tbody tr:has([data-stat])"),r=>[r.cells[1].dataset.stat,r.cells['+(i+1)+'].dataset.value])');
 await route('scheda/'+tensa,'Fukurou Tensa');
 await change('[data-field=Sterzo0]','steering-rack-epic');
 assert.deepEqual(await frontValues(),['2.34','2.3925']);
 assert.deepEqual(await rearValues(),['2.46','2.61']);
 await change('[data-field=Sterzo0]','');
 for(const [k,v] of Object.entries(epic))await change('[data-field='+k+']',v);
 const checkDelta=async index=>{
   const rows=await evaluate(`Array.from(document.querySelectorAll('.gain-card'),card=>{
     const row=card.querySelectorAll('.gain-row')[${index}];
     return [card.dataset.gainKey,row.dataset.gain,Array.from(row.querySelectorAll('.gain-track i'),p=>p.style.width),Array.from(row.querySelectorAll('.gain-key a'),a=>a.hash)];
   })`);
   assert.equal(rows.find(([k])=>k==='Velocità (km/h)')[1],'6.12');
   const [,gain,segments,links]=rows.find(([k])=>k==='Accelerazione (indice)');
   assert.equal(gain,'1');
   assert.equal(segments.length,2);
   assert.equal(segments[0],segments[1]);
   assert.deepEqual(links,['#/scheda/intercooler-epic','#/scheda/turbo-kit-epic']);
 };
 await checkDelta(1);
 const expected=await statsAt(1);
 assert.equal(Object.fromEntries(expected).Totale,'426500');
 assert.equal(Object.fromEntries(expected)['Accelerazione (indice)'],'9.2');
 assert.equal(Object.fromEntries(expected)['Massa (kg)'],'1350');
 assert.equal(Object.fromEntries(expected)['Maneggevolezza · indice'],'30');
 assert.equal(Object.fromEntries(expected)['Velocità (km/h)'],'89.82');
 await input('[data-build-name]','Tensa Epic');await click('[data-garage=save]');
 await click('[data-garage=send]');await waitFor('document.querySelectorAll("[data-editor]").length===2');
 assert.deepEqual(await statsAt(1),expected);
 for(const [k,id] of Object.entries(epic)){
   const [,title]=garageIds.find(row=>row[0]===id);await route('scheda/'+id,title);
   await change('[data-field=model]',tensa);
   // La scheda precedente ha memorizzato lo sterzo Epic per la Tensa.
   if(k==='ECU0'){
     await check('document.querySelector("[data-field=Sterzo0]").value==="steering-rack-epic"');
     await change('[data-field=Sterzo0]','');
   }
   for(const [key,value] of Object.entries(epic))if(key!==k)await change('[data-field='+key+']',value);
   assert.equal(await count('[data-field='+k+']'),0);
   const active=await evaluate('Number(document.querySelector(".build-result.focus-build").dataset.buildResult)');
   assert.deepEqual(await statsAt(active),expected);await checkDelta(active);
   await click('[data-transfer="'+active+'"]');await waitFor('document.querySelectorAll("[data-editor]").length===2');
   assert.deepEqual(await statsAt(1),expected);
 }
 const cfg=(i,s)=>'[data-editor="'+i+'"] '+s;
 await change(cfg(0,'[data-field=Sterzo0]'),'steering-rack-epic');
 await change(cfg(1,'[data-field=Sterzo0]'),'reinforced-steering-rack-legendary');
 assert.deepEqual(await frontValues(),['2.3925','2.445']);
 assert.deepEqual(await rearValues(),['2.61','2.76']);
 await change(cfg(0,'[data-car-category]'),'Polizia');
 assert.equal((await frontValues())[1],'2.445');
 assert.equal((await rearValues())[1],'2.76');
 assert.deepEqual(await evaluate('Array.from(document.querySelectorAll("[data-wheel-drive]"),t=>t.dataset.wheelDrive)'),['','FWD']);
 await change(cfg(1,'[data-field=Sterzo0]'),'');
 for(const id of [guard,'vehicle-longhorn-wild-guard','vehicle-longhorn-outrider',guard]){
   await change(cfg(0,'[data-field=model]'),id);
   assert.equal(await count(cfg(0,'[data-choose]')),1);
 }
 await check('document.querySelectorAll("[data-stat=Totale]")[0].dataset.value===""');
 await checkDelta(1);await click('.stock-changes summary');
 assert.deepEqual(await statsAt(1),expected);
 await click(cfg(1,'[data-garage=duplicate]'));await click(cfg(2,'[data-garage=stock]'));
 assert.notDeepEqual(await statsAt(2),expected);assert.deepEqual(await statsAt(1),expected);
 await check('!document.querySelector(".stock-changes").open');await click('.stock-changes summary');
 await change(cfg(2,'[data-build-load]'),'0');assert.deepEqual(await statsAt(2),expected);
 await click('[data-garage=add]');assert.equal(await count('.build-cards article'),4);
 await change(cfg(3,'[data-field=model]'),'vehicle-longhorn-van');await click(cfg(3,'[data-garage=max]'));
 await check('document.querySelectorAll("[data-stat=Totale]")[3].classList.contains("worst")');
 await check('document.querySelectorAll(".spec-bar").length>20');
 await client.send('Page.reload',{ignoreCache:true});await waitFor('document.querySelectorAll(".build-cards article").length===4');
 assert.deepEqual(await statsAt(1),expected);
 await evaluate(`window.exported=null;const original=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download)fetch(this.href).then(r=>r.text()).then(s=>window.exported=s);else original.call(this)};
 Object.defineProperty(navigator,'clipboard',{value:{writeText:s=>window.shared=s},configurable:true})`);
 await click('[data-garage=export]');await waitFor('window.exported!=null');
 await click('[data-garage=clear]');assert.equal(await count('[data-editor]'),2);
 await evaluate(`(()=>{const input=document.querySelector('[data-build-file]'),t=new DataTransfer();t.items.add(new File([exported],'cars.json',{type:'application/json'}));input.files=t.files;input.dispatchEvent(new Event('change',{bubbles:true}))})()`);
 await waitFor('document.querySelectorAll("[data-editor]").length===4');
 assert.deepEqual(await statsAt(1),expected);
 await click('[data-garage=share]');await click(cfg(2,'[data-garage=remove]'));assert.equal(await count('[data-editor]'),3);
 await evaluate('localStorage.clear();location.hash=shared.split("#")[1]');await waitFor('document.querySelectorAll("[data-editor]").length===4');
 assert.deepEqual(await statsAt(1),expected);
 console.log('12 veicoli, 17 componenti, Guard e Tensa Epic, 5 viste coerenti, 4 configurazioni, file e URL verificati');
 const blockKey='Aderenza a ruote bloccate · posteriore';
 assert.equal(Object.fromEntries(expected)[blockKey],'2.5');
 await change(cfg(1,'[data-field=Freni0]'),'racing-rotor-epic');
 assert.equal(Object.fromEntries(await statsAt(1))[blockKey],'2.668');
 await route('scheda/racing-rotor-epic','Racing Rotor');
 await change('[data-field=model]',tensa);
 assert.equal(Object.fromEntries(await statsAt(2))[blockKey],'2.668');
 await route('scheda/'+tensa,'Fukurou Tensa');
 await change('[data-field=Freni0]','racing-rotor-epic');
 assert.equal(Object.fromEntries(await statsAt(1))[blockKey],'2.668');
 const variantIds=await evaluate(`(async()=>{const {db}=await import('./src/ui.js');return db.items.filter(r=>r.stats?.Caricatore).map(r=>[r.id,r.name,db.comparison.plateaus[r.id][0]])})()`);
 assert.equal(variantIds.length,46);
 for(const [id,title,end] of variantIds){
   await route('scheda/'+id,title);await waitFor('document.querySelector("[data-falloff]")?.dataset.falloff==='+JSON.stringify(id));
   await check('document.querySelector("[data-line]").dataset.line==='+JSON.stringify(id));
   await check('document.querySelector("[data-fall-slider]").max>='+end);
   await input('[data-fall-slider]',end);
   const report=await evaluate(`(async()=>{
     const {db,state}=await import('./src/ui.js'),{family,shot,chartRules}=await import('./src/compare-model.js');
     const opts=chartRules(db.comparison,state);
     const clicked=db.byId.get(document.querySelector('[data-falloff]').dataset.falloff);
     const line=document.querySelector('[data-reading]');
     if(+line.dataset.value!==shot(clicked,+document.querySelector('[data-fall-input]').value,db.comparison).minimum)return 'finale';
     for(const box of document.querySelectorAll('[data-series]'))if(!box.checked)box.click();
     const variants=db.items.filter(t=>t.stats?.Caricatore&&family(t)===family(clicked));
     if(variants.length!==document.querySelectorAll('[data-line]').length)return 'famiglia';
     for(const item of variants){
       const n=shot(item,1,opts).count;
       const points=db.comparison.curves[item.id].map(([m,v])=>[m,v*n]);
       const layer=document.querySelector('[data-line="'+item.id+'"]');
       if(layer.querySelectorAll('[data-break]').length!==points.length+2)return 'punti '+item.id;
       for(const [m,v] of points){
         const row=document.querySelector('[data-at="'+m+'"][data-variant="'+item.id+'"]');
         if(!row?.classList.contains('selected')||!layer.querySelector('[data-break="'+m+'"]'))return 'data '+item.id;
         row.querySelector('button').click();
         const read=document.querySelector('[data-reading="'+item.id+'"]');
         if(read.dataset.value!==String(v)||read.querySelector('.sample-warning'))return 'lettura '+item.id;
       }
       for(const meters of [1,5,10,20,25,50,75,100,item.stats['Portata (m)'],db.comparison.plateaus[item.id][0],...points.map(([m])=>m)]){
         const row=document.querySelector('[data-at="'+meters+'"][data-variant="'+item.id+'"] td[data-value]');
         if(row?.dataset.value!==String(shot(item,meters,opts).value??''))return 'riga '+item.id+' '+meters;
       }
     }
     return '';
   })()`);
   assert.equal(report,'',id+' '+report);
 }
 await route('scheda/kl-545-mk1-uncommon','KL-545 Mk1');
 await click('[data-series="1"]');await click('[data-series="2"]');
 await input('[data-fall-input]',85);
 await check('document.querySelector("[data-reading]").dataset.value==="7"');
 await click('[data-curve-mode][value=ends]');
 await check('document.querySelector("[data-reading]").dataset.value===""&&!document.querySelector("[data-threshold]")');
 await input('[data-fall-input]',50);await check('document.querySelector("[data-reading]").dataset.value===""');
 await click('[data-fall-samples]');await check('document.querySelector("[data-reading]").dataset.value==="14"');
 const hover=await evaluate('(()=>{const s=document.querySelector("[data-fall-chart]");s.scrollIntoView({block:"center"});const b=s.getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2}})()');
 await client.send('Input.dispatchMouseEvent',{type:'mouseMoved',...hover});
 await waitFor('document.querySelectorAll(".fall-tip:not([hidden]) span").length===3');
 await client.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
 await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:hover.x+60,y:hover.y}]});
 await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await check('Number(document.querySelector("[data-fall-slider]").value)>80');
 await client.send('Emulation.setTouchEmulationEnabled',{enabled:false});
 await click('[data-series="1"]');assert.equal(await count('[data-line]'),2);
 for(const [path,title] of [['confronta-armi','Confronta armi'],['confronta-armature','Confronta armature']]){
   await route(path,title);await check('document.querySelector("[data-show-samples]").checked');
   await change('[data-family]','KL-545');await input('[data-meters]',50);
   await check('document.querySelector("[data-results] .sample-warning")');
   if(path==='confronta-armature')await check('document.querySelector("[data-armor-table] tbody tr").cells[3].textContent==="14"');
   else await check('Array.from(document.querySelectorAll(".comparison-table tbody tr")).find(t=>t.cells[0].textContent==="Danno a 50 m").cells[1].textContent.includes("14")');
   const armor=path==='confronta-armature';
   if(armor)await click('[data-estimate]');
   await check('document.querySelector("[data-chart-sample]")&&document.querySelector("[data-sample]")');
   await click('[data-threshold="150"]');
   await check('document.querySelector("[data-full-range]").checked&&document.querySelector("[data-chart]").dataset.max==="160"');
   await check('!document.querySelector("[data-sample]")&&!document.querySelector("[data-results] .sample-warning")');
   await click('[data-curve-mode][value=curves]');
   assert.equal(await count('[data-chart-sample]'),0);
   await click('[data-threshold="85"]');
   await check('document.querySelector("[data-meters]").value==="85"');
   await click('[data-curve-mode][value=ends]');
   await check('!document.querySelector("[data-chart] circle")');
   await click('[data-curve-mode][value=curves]');
   // Quattro distanze per ID, con verifica delle letture nei grafici e nelle tabelle.
   const tested=await evaluate(`(async()=>{
     const {db,state,fmt}=await import('./src/ui.js'),{family,shot,distanceScale}=await import('./src/compare-model.js');
     const el=s=>document.querySelector(s),select=el('[data-family]');
     const models=db.items.filter(t=>t.stats?.Caricatore);
     let n=0;
     for(const name of new Set(models.map(family))){
       select.value=name;select.dispatchEvent(new Event('change',{bubbles:true}));
       const current=models.filter(t=>family(t)===name);
       const {max}=distanceScale(current,db.comparison);
       if(+el('[data-distance]').max!==max||+el('[data-meters]').value>max)return 'scala '+name;
       for(const [i,t] of current.entries()){
         const {base,range,end,minimum,count}=shot(t,1,db.comparison);
         const card=el('[data-remove-choice="'+t.id+'"]').closest('.model-card');
         const points=db.comparison.curves[t.id].map(([m,v])=>[m,v*count]);
         for(const [m,v] of [[range,base],[end,minimum],...points]){
           card.querySelector('[data-threshold="'+m+'"]').click();
           if(+el('[data-distance]').value!==m||+el('[data-meters]').value!==m)return t.id+' cursore';
           if(!el('[data-chart] circle')||el('[data-chart-sample]'))return t.id+' linea';
           if(el('[data-armor-table]')){
             const row=el('[data-armor-table] tbody').rows[i*state.duel.vests.length];
             if(row.cells[3].textContent!==fmt(v)||row.cells[3].hasAttribute('data-sample'))return t.id+' armatura';
           }else{
             const label=document.querySelectorAll('.chart-key b')[i];
             const row=[...document.querySelectorAll('.comparison-table tr')].find(row=>row.cells[0].textContent==='Danno a '+m+' m');
             const cell=row.cells[i+1].querySelector('b');
             if(label.textContent!==fmt(v)||!cell.textContent.endsWith(fmt(v))||cell.hasAttribute('data-sample'))return t.id+' variante';
           }
           n++;
         }
       }
     }
     return n;
   })()`);
   assert.equal(tested,184);
   await change('[data-family]','STAR-H');await click('[data-threshold="205"]');
   await check('JSON.parse(localStorage.getItem("rob-run-atlante.v2")).duel.meters===205');
   await change('[data-family]','KL-545');
   await check('document.querySelector("[data-distance]").value==="160"');
   await click('[data-full-range]');
   await check('document.querySelector("[data-distance]").max==="100"&&document.querySelector("[data-meters]").value==="100"');
   await click('[data-show-samples]');
 }
 await click('[data-curve-mode][value=curves]');
 console.log('46 grafici, 368 verifiche nei confronti, famiglie MK, soglie, campioni facoltativi, touch, tooltip e confronti coerenti');
 for(const [w,h] of [[1920,1080],[2560,1440],[820,1180],[390,844],[360,780]]){
   await size(w,h);
   for(const [path,title] of [['confronta-veicoli','Confronta veicoli'],['scheda/vehicle-longhorn-van','Longhorn Van'],['scheda/improved-ecu-epic','Improved ECU'],['scheda/kl-545-mk1-uncommon','KL-545 Mk1'],['scheda/cargo-expensive-safe-exotic','Expensive Safe'],['shipments','Spedizioni'],['confronta-armi','Confronta armi'],['confronta-armature','Confronta armature'],['mappa/world','Mappa e luoghi']]){
     await route(path,title);
     if(path==='shipments'){
       await click('[data-all-ships]');
       await waitFor('document.querySelector(".tree-center img").naturalWidth>0');
       assert.equal(await count('[data-hub] img'),8);
       await waitFor('Array.from(document.querySelectorAll("[data-hub] img")).every(img=>img.naturalWidth===312&&img.naturalHeight===348)');
       const completeTree=`(()=>{const v=document.querySelector('.tree-viewport').getBoundingClientRect();
         const nodes=[...document.querySelectorAll('.node-cell .pic img, .tree-hub img,.tree-hub span,.tree-center img')];
         return nodes.length===191&&nodes.every(n=>{const r=n.getBoundingClientRect();return r.width>2&&r.height>1&&r.top>=v.top-1&&r.left>=v.left-1&&r.bottom<=v.bottom+1&&r.right<=v.right+1})})()`;
       await check(completeTree);
       await click('[data-ship=fullscreen]');
       await waitFor('!!document.querySelector(".board:is(:fullscreen,.expanded-tree) .tree-switch")');
       await waitFor('document.querySelector("[data-ship=fullscreen]").getAttribute("aria-pressed")==="true"');
       await check(completeTree);
       await verifyTreeCapture(evaluate);
       // La schermata completa allinea l’asse di Production al laboratorio.
       const productionSpacing=`(()=>{
         const mid=s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
         const [x]=mid('[data-hub=Production]');
         const [l,h]=mid('.tree-stage [data-node=grow-room-epic] .pic');
         const [r,j]=mid('.tree-stage [data-node=chemical-laboratory-epic] .pic');
         const [t,y]=mid('.tree-stage [data-node=lab-table-uncommon] .pic');
         const d=(j-y)/3;
         return d>0&&Math.abs((x-l)/d-2)<.01&&Math.abs(r-x)<.02&&Math.abs(t-r)<.02&&Math.abs(j-h)<.02;
       })()`;
       await check(productionSpacing);
       await change('.tree-switch','Construction');
       assert.equal(await count('.tree-stage [data-node]'),19);
       await check('document.querySelector("[data-node=barbed-wire] .pic.Uncommon") && !!document.querySelector("[data-node=electrified-barbed-wire] .pic.Epic")');
       await change('.tree-switch','Production');
       assert.equal(await count('.tree-stage [data-node]'),19);
       await check(productionSpacing);
       await change('.tree-switch','Vehicles');assert.equal(await count('.tree-stage [data-node]'),24);
       await change('.tree-switch','All Shipments');await check(completeTree);
       await click('[data-ship=fullscreen]');
       await waitFor('!document.fullscreenElement&&!document.querySelector(".expanded-tree")');
     }
     if(path==='confronta-veicoli'){await evaluate('document.querySelectorAll(".build-cards .build-log").forEach(d=>d.open=true)');await check('document.querySelectorAll("[data-editor]").length===4');
       await check('document.querySelector(".stock-changes").open&&Array.from(document.querySelectorAll(".gain-card")).every(e=>e.querySelectorAll(".gain-row").length===4&&e.scrollWidth<=e.clientWidth+1)');
     }
     if(path.startsWith('mappa')){await click('[data-pin=district-9]');await noOverflow();await change('[data-field=map]','sectorcenter')}
     if(path==='confronta-armi'||path==='confronta-armature'){
       await click('[data-threshold="150"]');
       const point=await evaluate(`(async()=>{
         await document.fonts.ready;
         document.querySelector('[data-chart]').scrollIntoView({block:'center'});
         // Attende il ridimensionamento del grafico dopo l’uscita dallo schermo intero.
         await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
         const svg=document.querySelector('[data-chart]');
         const ticks=Array.from(svg.querySelectorAll('text[text-anchor=middle]'),t=>t.getBoundingClientRect());
         if(ticks.some((t,i)=>i&&ticks[i-1].right>=t.left))return null;
         const start=ticks[0],end=ticks.at(-1),r=svg.getBoundingClientRect();
         const x=(start.x+start.width/2+end.x+end.width/2)/2,y=r.y+r.height/2;
         return document.elementFromPoint(x,y)?.closest('[data-chart]')===svg?{x,y}:null;
       })()`);
       assert.ok(point,path+' grafico non accessibile a '+w);
       if(w<600){
         await client.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
         await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
         await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
         await client.send('Emulation.setTouchEmulationEnabled',{enabled:false});
       }else{
         for(const type of ['mousePressed','mouseReleased'])await client.send('Input.dispatchMouseEvent',{type,button:'left',clickCount:1,...point});
       }
       await waitFor('Math.abs(Number(document.querySelector("[data-meters]").value)-80.5)<=1');
     }
     if(path.includes('kl-545')){await click('[data-series="1"]');await click('[data-series="2"]')}
     await noOverflow();
   }
   console.log(w,h,'layout nuovi strumenti verificato');
 }
 assert.deepEqual(await evaluate('wikiErrors'),[]);
}finally{await client.close();server.close()}
