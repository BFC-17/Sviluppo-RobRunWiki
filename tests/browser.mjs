import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';
import {server} from '../scripts/server.mjs';
import {browser} from '../scripts/chromium.mjs';
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const root='http://127.0.0.1:'+server.address().port;
const client=await browser();
const evaluate=client.evaluate;
async function waitFor(expr){for(let i=0;i<80;i++){if(await evaluate(expr))return;await delay(60)}throw Error('Controllo scaduto: '+expr)}
async function route(path,title){await evaluate('location.hash='+JSON.stringify('/'+path));await waitFor('document.querySelector("main h1")?.textContent==='+JSON.stringify(title))}
async function change(selector,value){await evaluate('(()=>{const e=document.querySelector('+JSON.stringify(selector)+');e.value='+JSON.stringify(String(value))+';e.dispatchEvent(new Event("change",{bubbles:true}))})()')}
async function click(selector){await evaluate('document.querySelector('+JSON.stringify(selector)+').click()')}
async function batchValues(key){
 const selector=JSON.stringify('[data-sort="'+key+'-levels"]');
 return evaluate(`Array.from(document.querySelector(${selector}).closest('table').tBodies[0].rows,row=>
   Array.from(row.cells,cell=>cell.textContent==='N/A'?null:Number(cell.textContent.replace(/[$%.\\s]/g,'').replace(',','.'))))`);
}
try{
 await client.send('Page.enable');await client.send('Page.addScriptToEvaluateOnNewDocument',{source:"window.confirm=()=>true;window.wikiErrors=[];addEventListener('error',e=>{if(e.message)wikiErrors.push(e.message)});addEventListener('unhandledrejection',e=>wikiErrors.push(String(e.reason)))"});
 await client.send('Page.navigate',{url:root});await waitFor('document.querySelector(".hero")');
 const names={items:'Oggetti',cargo:'Cargo',collections:'Collection Table',tables:'Tavoli e postazioni',vehicles:'Veicoli',upgrades:'Potenziamenti',weapons:'Armi',armor:'Armature',equipment:'Dotazioni',preferiti:'Preferiti',mappa:'Mappa e luoghi',plants:'Coltivazione',production:'Produzione in laboratorio',economia:'Panoramica economica',notoriety:'Notoriety',confronta:'Comparatori',timers:'Timer di produzione',fonti:'Fonti e crediti',calcolatore:'Calcolatore Cargo'};
 for(const [key,title] of Object.entries(names))await route(key,title);
 await route('fonti','Fonti e crediti');
 assert.ok(await evaluate('!document.querySelector("main a[href^=http]:not(.social-link),footer a[href^=http]:not(.social-link)")'));
 for(const path of ['CHANGELOG.md','ECONOMY.md','IMAGE_COVERAGE.md','MISSING_DATA.md','PROGRESS.md','SOURCES.md','TERZO_GOAL.md']){
   assert.ok((await (await fetch(root+'/'+path)).text()).startsWith('# '));
 }
 await route('scheda/place-strip-club-10','Strip Club');
 assert.equal(await evaluate(`document.querySelector('[data-sort=place-place-strip-club-10]').closest('table').querySelector('a[href="#/scheda/happy-forester-bottle-uncommon"]').closest('tr').cells[2].textContent`),'10');
 await route('scheda/set-1','Basic 1');
 await click('[data-loot="happy-forester-bottle-uncommon"] summary');
 assert.ok(await evaluate(`document.querySelector('[data-loot="happy-forester-bottle-uncommon"][open] li a[href="#/scheda/place-strip-club-10"]')?.textContent==='Strip Club'`));
 assert.equal(await evaluate(`document.querySelectorAll('[data-loot="happy-forester-bottle-uncommon"] li').length`),15);
 await click('[data-loot="happy-forester-bottle-uncommon"] summary');
 assert.ok(await evaluate('document.querySelector("[data-sort=set-1-stock]").closest("table").tBodies[0].rows[0].cells[7].textContent.includes("Rivenditore di alcolici in città")'));
 await click('[data-stock="alcohol-common"]');assert.equal(await evaluate('document.querySelector("[data-owned=alcohol-common]").value'),'10');
 await click('[data-stock="alcohol-common"]');assert.equal(await evaluate('document.querySelector("[data-owned=alcohol-common]").value'),'0');
 await change('[data-owned="black-pirate-bottle-uncommon"]',1);await click('[data-fav]');await change('#level',5);
 assert.ok((await evaluate('document.querySelector("main").textContent')).includes('62.500'));
 await route('scheda/black-pirate-bottle-uncommon','Black Pirate Bottle');
 await change('[data-field="qty"]',2);await change('[data-field="cost"]',300);
 assert.ok((await evaluate('document.querySelector("tr.selected").textContent')).includes('318'));
 await route('plants','Coltivazione');await change('[data-field="cost"]',1000);await click('[data-start="plants"]');
 await change('[data-field=extraBags]',2);
 const farmLevels=await batchValues('plants');
 assert.deepEqual(farmLevels.map(r=>r[3]),[19000,21000,23000,26000,29000]);
 assert.deepEqual(farmLevels[4].slice(7,13),[5,4000,50,6000,10000,3000]);
 await change('[data-field=extraBags]',0);
 await route('timers','Timer di produzione');await waitFor('document.querySelector("main .timer time")?.textContent.includes("m")');
 await client.send('Page.reload',{ignoreCache:true});await waitFor('document.querySelector("main .timer time")');assert.equal(await evaluate('document.querySelector("#level").value'),'5');
 await route('preferiti','Preferiti');assert.ok(await evaluate('document.querySelector("a[href*=set-1]")'));
 await route('scheda/set-1','Basic 1');assert.equal(await evaluate('document.querySelector("[data-owned]").value'),'1');
 await route('confronta','Comparatori');await change('[data-field="type"]','armor');assert.ok((await evaluate('document.querySelector("main").textContent')).includes('Protezione (punti)'));
 await route('scheda/vehicle-longhorn-van','Longhorn Van');assert.ok((await evaluate('document.querySelector("main").textContent')).includes('Configurazione del veicolo'));
 await route('calcolatore','Calcolatore Cargo');await change('[data-field="minutes"]',20);await change('[data-field="unitCost"]',1);await change('[data-field="qty"]',7);assert.ok((await evaluate('document.querySelector(".metrics").textContent')).includes('87.493'));
 await route('items','Oggetti');await click('#mode');assert.ok(await evaluate('document.querySelector("thead").textContent.includes("Prezzo di vendita · 5")'));
 await click('[data-sort="items"][data-col="0"]');await click('[data-page="items"][data-to="1"]');await change('[data-filter="q"]','Black Pirate');assert.equal(await evaluate('document.querySelectorAll("tbody tr").length'),1);await click('[data-expand]');
 assert.equal(await evaluate('document.querySelectorAll("table")[1].tBodies[0].rows.length'),5);
 await evaluate("const q=document.querySelector('#global');q.value='Gold Bar';q.dispatchEvent(new Event('input'))");assert.ok(await evaluate('document.querySelector("#suggest a")?.textContent.includes("Gold Bar")'));
 await route('mappa','Mappa e luoghi');await change('[data-field="map"]','sectorcenter');await change('[data-field="layer"]','Transport');assert.ok(await evaluate('document.querySelectorAll(".pin").length>0'));
 await change('[data-field=map]','world');
 for(let district=0;district<10;district++){
   await click('[data-pin="district-'+district+'"]');
   assert.equal(await evaluate('document.querySelectorAll(".plot").length'),51);
   await click('[data-number="51"]');
   assert.ok(await evaluate('document.querySelector(".district-info h3").textContent.endsWith("#51")'));
 }
 await click('[data-near=Laboratory]');
 assert.ok(await evaluate('document.querySelectorAll(".plot:enabled").length < 51'));
 await click('[data-number="23"]');
 assert.ok(await evaluate('document.querySelector("[data-map-point]").textContent.includes("30%") && document.querySelector("[data-map-point] a[href*=production]")'));
 assert.ok(await evaluate('document.querySelector(".district-info").textContent.includes("Laboratory, Black Market, Arms Factory")'));
 await click('[data-near=Laboratory]');
 assert.equal(await evaluate('document.querySelectorAll(".plot:enabled").length'),51);
 await change('[data-field=map]','city');await click('[data-pin="poi-looty-bay-bank"]');
 assert.ok(await evaluate('document.querySelector("[data-map-point]").textContent.includes("Grand Heist")'));
 await click('[data-pin="poi-apotheke-sunny-beach"]');assert.ok(await evaluate('document.querySelector("[data-map-point] [data-sort=map-offers]")'));
 await route('scheda/vehicle-longhorn-van','Longhorn Van');await change('[data-field="Portacarichi0"]','reinforced-cargo-rack-legendary');assert.ok(await evaluate('document.querySelector("main").textContent.includes("530.000")'));
 await change('[data-field=Sterzo0]','steering-rack-epic');await change('[data-field=Freni0]','brake-rotor-uncommon');
 const gains=await evaluate(`Array.from(document.querySelector('[data-sort=garage-configuration]').closest('table').tBodies[0].rows,row=>row.cells[3].textContent)`);
 assert.deepEqual(gains.slice(-4),['0,0525','0,125','0,0925','0,05125']);
 await route('calcolatore','Calcolatore Cargo');assert.equal(await evaluate('document.querySelector("[data-field=capacity]").value'),'8');
 assert.equal(await evaluate('document.querySelector("[data-scope=freight][data-field=investment]").value'),'');
 assert.ok(await evaluate('document.querySelector("[data-missing-offer]").textContent.includes("Totale N/A")'));
 await change('[data-field=missingPrice]','list');
 assert.ok(await evaluate('document.querySelector("[data-missing-offer]").textContent.includes("stimati")'));
 assert.equal(await evaluate('document.querySelector("[data-scope=freight][data-field=investment]").value'),'609500');
 await change('[data-field=purchaseScope]','unlock');
 assert.equal(await evaluate('document.querySelector("[data-scope=freight][data-field=investment]").value'),'659500');
 await change('[data-field=vehicle]','vehicle-romanov-r8');
 assert.equal(await evaluate('document.querySelector("[data-field=capacity]").value'),'0');
 assert.ok(await evaluate('document.querySelector("main").textContent.includes("non può trasportare Cargo")'));
 assert.ok((await batchValues('freight')).every(row=>row[3]===null&&row[4]===null));
 await change('[data-field=vehicle]','vehicle-longhorn-van');
 await change('[data-field=purchaseScope]','owned');
 assert.equal(await evaluate('document.querySelector("[data-field=missingPrice]").value'),'verified');
 await change('[data-field=capacity]',0);
 assert.ok((await batchValues('freight')).every(row=>row[3]===null&&row[4]===null));
 await change('[data-field=capacity]',3);
 await change('[data-field=tripCost]',50);
 const freightLevels=await batchValues('freight');
 assert.deepEqual(freightLevels[4].slice(1,5),[87500,157,87343,87343]);
 assert.deepEqual(freightLevels[4].slice(11,15),[17500,7000,7,150]);
 await change('[data-field=capacity]','');await change('[data-field=tripCost]',0);
 await change('[data-field="cargo"]','cargo-unique-collection-crate-legendary');await change('[data-field="unitCost"]',500000);await change('[data-field="minutes"]',40);
 await change('[data-field="cargo"]','cargo-contraband-cargo-uncommon');assert.equal(await evaluate('document.querySelector("[data-field=unitCost]").value'),'1');
 await change('[data-field=vendor]','district-cargo');assert.ok(await evaluate('document.querySelector(".metrics").textContent.includes("52.500")'));
 await change('[data-field=vendor]','manual');assert.equal(await evaluate('document.querySelector("[data-field=unitCost]").value'),'1');
 await route('confronta','Comparatori');await change('[data-field="type"]','weapons');assert.ok(await evaluate('document.querySelector("main").textContent.includes("Dispersione mirata max")'));await change('[data-field="type"]','vehicles');assert.ok(await evaluate('Array.from(document.querySelectorAll("main tbody tr")).some(r=>r.cells[0].textContent==="Velocità (km/h)"&&r.cells[1].textContent==="100,98"&&r.cells[2].textContent==="115,2")'));
 await change('[data-field="type"]','armor');assert.ok(await evaluate('document.querySelector("main table").innerText.includes("50") && document.querySelector("main table").innerText.includes("25")'));
 await route('notoriety','Notoriety');assert.ok(await evaluate('document.querySelector("main").textContent.includes("800.000")'));
 await route('scheda/black-pirate-bottle-uncommon','Black Pirate Bottle');await change('[data-field="method"]','City liquor seller');assert.ok(await evaluate('Number(document.querySelector("tr.selected").cells[7].textContent.replace(/[^0-9]/g,""))===4590'));
 await route('scheda/alcohol-common','Alcohol');assert.ok(await evaluate('document.querySelector("main").textContent.includes("Basic 1")&&document.querySelector("main").textContent.includes("Additional 1")'));
 await route('scheda/sports-bag-legendary','Sports Bag');assert.ok(await evaluate('document.querySelector("main").textContent.includes("54")'));
 await route('scheda/chemical-reactor-epic','Chemical Reactor');assert.ok(await evaluate('document.querySelector("main").textContent.includes("53 min")&&document.querySelector("main").textContent.includes("6 concentrati")'));
 await route('scheda/contraband-workbench-uncommon','Contraband Workbench');
 await change('[data-scope=repack][data-field=vendor]','district-cargo');await change('[data-scope=repack][data-field=district]','on');
 await change('[data-field=label-printer-uncommon]','on');await change('[data-field=label-printer-legendary]','on');await change('[data-field=toolbox]','tool-box-legendary');
 assert.equal(await evaluate('document.querySelector("[data-sort=repack-levels]").closest("table").querySelector("tr.selected").cells[3].textContent'),'$ 135.000');
 assert.ok(await evaluate('!document.querySelector("[data-prices]")&&document.querySelector("[data-sort=repack-levels]")&&document.querySelector("main a[data-item=cargo-rarity-cargo-legendary]")'));
 await route('collections','Collection Table');await change('[data-filter=slot]',4);await change('[data-filter=metric]','profit');await change('[data-filter=min]',1);await click('[data-sort="set-ranking"][data-col="4"]');assert.equal(await evaluate('document.querySelector("main table").tBodies[0].rows.length'),10);
 await route('production','Produzione in laboratorio');await change('[data-field=stage]','powder');await change('[data-field=powderYield]',2);await change('[data-field=cost]',1000);assert.ok(await evaluate('document.querySelector(".metrics").textContent.includes("11.000")'));
 assert.deepEqual((await batchValues('production')).map(r=>r[3]),[7000,7800,8600,9800,11000]);
 await route('scheda/set-1','Basic 1');
 await change('[data-field=minutes]',5);await change('[data-field=investment]',150000);
 const expectedInvestment=await evaluate(`(async()=>{
   const {db}=await import('./src/ui.js'),s=db.collections[0];
   const opportunity=s.requirements.reduce((sum,q)=>sum+Math.round(db.byId.get(q.item).base*1.5)*q.quantity,0);
   const profit=Math.round(db.byId.get(s.crate).base*1.25)-opportunity;
   return [profit,150000,profit*12,150000/(profit*12),100*profit/150000];
 })()`);
 await route('economia','Panoramica economica');assert.ok(await evaluate('document.querySelector("main").textContent.includes("Confronto di tutti gli investimenti")&&document.querySelector("main").textContent.includes("11.000")'));
 const reported=await evaluate(`Array.from([...document.querySelector('[data-sort="cross-ranking"]').closest('table').tBodies[0].rows].find(r=>r.cells[0].textContent==='Basic 1').cells).slice(2).map(c=>c.textContent)`);
 const number=new Intl.NumberFormat('it-IT',{maximumFractionDigits:2});const [net,initial,hourly,payback,roi]=expectedInvestment;
 assert.deepEqual(reported,['$ '+number.format(net),'$ '+number.format(initial),'$ '+number.format(hourly),number.format(payback),number.format(roi)+'%']);
 await route('timers','Timer di produzione');await change('[data-scope=timers][data-field=minutes]',0.01);await click('[data-start=manual]');await waitFor('[...document.querySelectorAll("time")].some(t=>t.textContent==="Completato")');await click('[data-remove-timer]');assert.equal(await evaluate('document.querySelectorAll("time").length'),1);
 const audit=await evaluate(`(async()=>{
 const {db}=await import('./src/ui.js');const {characteristics}=await import('./src/characteristics.js'),{motor}=await import('./src/garage.js');
 let visited=0,sets=0,properties=0,panels=0;
 for(const r of db.all){
   // Space out actual navigations so Chromium retains its normal navigation limits.
   await new Promise(ok=>setTimeout(ok,90));
   await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('Navigazione scaduta '+r.id)),4000);addEventListener('hashchange',()=>{clearTimeout(timeout);resolve()},{once:true});location.hash='/scheda/'+r.id});
   const h=document.querySelector('main h1')?.textContent;if(h!==r.name)throw Error(r.id+' · '+h);
   const attribution=document.querySelector('main [data-provenance]'),desc=document.querySelector('main .intro');
   if(!desc?.textContent.trim()||!attribution?.querySelector('a')||attribution.dataset.provenance!==r.provenance.status||!attribution.textContent.includes(r.provenance.reviewed))throw Error('Scheda priva di descrizione o provenienza: '+r.id);
   if(r.gameDescription){
     if(desc.querySelectorAll('p[lang]').length!==1||desc.dataset.description!==r.id||getComputedStyle(desc).backgroundColor!=='rgb(20, 32, 31)')throw Error('Descrizione '+r.id);
     for(const [lang,color] of [['it','rgb(121, 255, 155)']]){
       const t=desc.querySelector('p[lang='+lang+'] span:last-child');
       if(t?.textContent!==r.gameDescription[lang]||getComputedStyle(t).color!==color||!t.offsetHeight||t.scrollWidth>t.clientWidth+1)throw Error('Traduzione '+r.id+' '+lang);
     }
   }else if(desc.dataset.description)throw Error('Testo improprio '+r.id);
   const panel=document.querySelector('[data-properties]'),expected=characteristics(db,r,motor);
   if(!!panel!==!!expected.length)throw Error('Presenza riquadro '+r.id);
   if(panel){
     if(panel.dataset.properties!==r.id||panel.previousElementSibling!==desc||panel.querySelectorAll('[data-property]').length!==expected.length)throw Error('Posizione caratteristiche '+r.id);
     const first=panel.firstElementChild.getBoundingClientRect(),intro=desc.getBoundingClientRect();
     if(first.x<intro.right||Math.abs(first.y-intro.y)>1)throw Error('Riquadro non affiancato '+r.id);
     for(const row of expected){
       const el=panel.querySelector('[data-property='+row.key+']');
       const bounds=el.getBoundingClientRect();
       if(bounds.width!==bounds.height||bounds.width!==first.width||bounds.top!==first.top||el.scrollHeight>el.clientHeight+1)throw Error('Riquadro non quadrato '+r.id);
       for(const [lang,color] of [['it','rgb(121, 255, 155)']]){
         const line=el.querySelector('[lang='+lang+']'),value=line.querySelector('strong');
         if(line.children[1].textContent!==row[lang][0]||value.textContent!==row[lang][1]||
           getComputedStyle(value).color!==color||getComputedStyle(line).color!==color||
           line.scrollWidth>line.clientWidth+1||!value.offsetHeight)throw Error('Valore '+r.id+' '+row.key+' '+lang);
       }
       properties++;
     }
     panels++;
   }
   if(!db.versions.has(r.provenance.versionId)||r.provenance.sources.some(k=>!db.sources.has(k)))throw Error('Registro non risolto: '+r.id);
   if(r.kind==='vehicle'){
     const panel=document.querySelector('[data-vehicle-profile]');
     if(!panel||panel.querySelector('a[target]')||!panel.textContent.includes(r.advantage)||!panel.textContent.includes(r.limitation))throw Error('Profilo '+r.id);
   }
   if(r.lootReport){
     const report=document.querySelector('main [data-loot]');
     if(report?.querySelector('.source a')?.hash!=='#/fonti'||report.querySelectorAll('li').length!==r.lootReport.buildings.length)throw Error('Loot '+r.id);
     if(!r.lootReport.spots&&!report.querySelector('summary').textContent.includes('casuali'))throw Error(r.id);
   }
   if(document.querySelector('header #level,header #mode')||document.querySelectorAll('#level').length!==1)throw Error('Intestazione '+r.id);
   if(r.kind==='set'){
     if(!document.querySelector('main #level')?.offsetWidth)throw Error('Livello del tracker '+r.id);
     if(document.querySelectorAll('main [data-loot]').length!==r.requirements.length)throw Error('Fonti del tracker '+r.id);
     const rows=document.querySelector('button[data-sort="'+r.id+'-levels"]').closest('table').tBodies[0].rows;
     if(rows.length!==5)throw Error(r.id);
     const format=new Intl.NumberFormat('it-IT',{maximumFractionDigits:2});
     for(const row of rows){
       const [level,multiplier,items,reward,profit,percent,action]=Array.from(row.cells,c=>c.textContent);
       const i=Number(level)-1, m=db.rules.modifiers.fence[i];
       const total=r.requirements.reduce((sum,q)=>sum+Math.round(db.byId.get(q.item).base*m)*q.quantity,0);
       const payout=Math.round(db.byId.get(r.crate).base*db.rules.modifiers.smuggler[i]), gain=payout-total;
       const expected=['×'+format.format(m),'$ '+format.format(total),'$ '+format.format(payout),'$ '+format.format(gain),format.format(gain*100/total)+'%',gain>0?'Completa la Collection':gain<0?'Vendi i singoli oggetti':'Valore identico'];
       if(JSON.stringify([multiplier,items,reward,profit,percent,action])!==JSON.stringify(expected))throw Error(r.id+' · livello '+level);
     }
     sets++;
   }
   else if(r.kind!=='place'){
     const table=document.querySelector('button[data-sort="sale-'+r.id+'"]')?.closest('table');
     const values=db.rules.modifiers[r.kind==='cargo'?'smuggler':'fence'].map(m=>Math.round(m*r.base));
     const applicable=r.base>0&&r.type!=='Cash'&&new Set(values).size>1;
     const selector=document.querySelector('[data-level-slot] #level');
     if(applicable!==!!selector?.offsetWidth)throw Error('Selettore di vendita '+r.id);
     if(applicable&&table?.querySelector('tr.selected td')?.textContent!==selector.value)throw Error('Livello incoerente '+r.id);
     if(applicable?table?.tBodies[0].rows.length!==5:!!table)throw Error('Vendita '+r.id);
   }
   if(document.querySelector('[data-prices]'))throw Error('Riepilogo duplicato '+r.id);
   for(const kind of ['used','obtained']){
     const expected=db.barter.filter(t=>kind==='used'?t.give.some(g=>g.item===r.id):t.receive.item===r.id);
     const block=document.querySelector('[data-barter='+kind+']');
     if(!!block!==!!expected.length||block&&block.querySelectorAll('.trade-card').length!==expected.length)throw Error('Barter '+r.id);
   }
   if(!!document.querySelector('[data-module]')!==/upgrade|module|Video card/.test(r.type))throw Error('Effetti '+r.id);
   visited++;
 }
 return {visited,sets,properties,panels,errors:window.wikiErrors};
 })()`);assert.equal(audit.visited,638);assert.equal(audit.panels,126);assert.equal(audit.properties,271);assert.equal(audit.sets,34);assert.deepEqual(audit.errors,[]);
 await route('scheda/black-pirate-bottle-uncommon','Black Pirate Bottle');await evaluate("document.querySelector('.pic img').dispatchEvent(new Event('error'))");assert.ok(await evaluate("document.querySelector('main .pic.missing')?.textContent.includes('N/A')"));
 await client.send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await route('','Atlante diLooty Bay');await click('#menu');assert.ok(await evaluate('document.body.classList.contains("open")'));assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth'));
 await route('mappa','Mappa e luoghi');await change('[data-field=map]','world');await click('[data-pin=district-9]');
 assert.equal(await evaluate('document.querySelector(".plot[aria-pressed=true]").textContent'),'23');
 assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth && document.querySelector(".plot").getBoundingClientRect().width>20'));
 await route('scheda/set-1','Basic 1');
 await click('[data-loot="happy-forester-bottle-uncommon"] summary');
 assert.ok(await evaluate(`(()=>{
   const row=document.querySelector('[data-loot="happy-forester-bottle-uncommon"] summary span');
   row.scrollIntoView({block:'center',inline:'center'});
   const rect=row.getBoundingClientRect();
   return row.textContent==='Happy Forester Bottle'&&rect.width>0&&rect.left>=0&&rect.right<=innerWidth&&document.documentElement.scrollWidth<=innerWidth;
 })()`));
 console.log('19 sezioni, 126 schede monolingua con 271 caratteristiche e 638 schede con fonte, 170 righe Collection, ROI, riconfezionamento, venditori, mappe, prezzi, timer, immagini e persistenza verificati in Chromium desktop/mobile.');
}finally{await client.close();server.close()}

