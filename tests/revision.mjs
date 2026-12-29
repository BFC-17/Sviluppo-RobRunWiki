import {patches} from '../src/patches.js';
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
 const nav=await evaluate(`Array.from(document.querySelectorAll('#nav a'),a=>a.hash)`);
 assert.equal(nav.length,26+patches.length);assert.equal(await count('#nav a svg'),nav.length);
 assert.deepEqual(nav.filter(hash=>patches.some(({id})=>hash==='#/'+id)),patches.map(({id})=>'#/'+id));
 for(const id of [0,1,2]){
   await click('[data-nav="'+id+'"]');await check('document.querySelector("#nav-'+id+'").hidden');
   await click('[data-nav="'+id+'"]');
 }
 await click('[data-nav="2"]');await client.send('Page.reload',{ignoreCache:true});await waitFor('document.querySelector("#nav-2")?.hidden');await click('[data-nav="2"]');
 for(const hash of nav){
   await click('#nav [href="'+hash+'"]');
   await waitFor('document.querySelector("#nav [aria-current]")?.hash==='+JSON.stringify(hash));
   await check('document.querySelector("main h1")&&!document.querySelector("main h1").textContent.includes("non trovata")');
   assert.equal(await count('main [data-prices]'),hash==='#/economia'?1:0,hash);
   await noOverflow();
 }
 console.log('Sidebar, persistenza e',nav.length,'voci di navigazione verificate');
 await input('#global','Harvest Bag');
 assert.equal(await count('#suggest a[data-item]'),3);
 await click('#suggest [data-item="harvest-bag-epic"]');await waitFor('document.querySelector("h1.Epic")');
 await check('location.hash.endsWith("harvest-bag-epic")');
 // Due sprite omonimi nel client. Solo il titolo di inventario misura 194 × 210.
 const titleLink='[data-item="settlement-title-uncommon"]';
 async function checkTitle(selector){
   const detail=await evaluate(`(async()=>{
     const img=document.querySelector(${JSON.stringify(selector+' .pic.Uncommon img')});
     if(!img)return null;
     img.loading='eager';await img.decode();
     return [img.getAttribute('src'),img.naturalWidth,img.naturalHeight];
   })()`);
   assert.deepEqual(detail,['assets/icons/items/settlement-title-uncommon.png',194,210],selector);
 }
 await input('#global','Settlement Title');
 await checkTitle('#suggest '+titleLink);
 await click('#suggest '+titleLink);
 await waitFor('document.querySelector("h1.Uncommon")');
 await checkTitle('main');
 for(const [id,title,path] of [['vehicle-buletti-soltempra','Buletti Soltempra','vehicle-buletti-soltempra.webp'],['buletti-soltempra-exotic','Buletti Soltempra','vehicle-buletti-soltempra.webp'],['cargo-golden-statue-legendary','Golden Statue','golden-statue-legendary.png'],['cargo-sheet-legendary','Cargo Sheet','cargo-sheet-legendary.webp'],['cargo-sheet-legendary-2','Cargo Sheet','cargo-sheet-legendary-2.webp']]){
   await route('scheda/'+id,title);await waitFor('document.querySelector(".pic.lg img")?.src.endsWith('+JSON.stringify(path)+')&&document.querySelector(".pic.lg img").naturalWidth>0');
 }
 const audit=await evaluate(`(async()=>{
   const {db,link}=await import('./src/ui.js'),box=document.createElement('div'),errors=[],palette={};
   box.style='position:fixed;top:0;left:0;visibility:hidden';document.body.appendChild(box);
   const luminance=color=>color.match(/[0-9.]+/g).slice(0,3).reduce((sum,v,i)=>{
     const n=Number(v)/255;return sum+[.2126,.7152,.0722][i]*(n<=.04045?n/12.92:((n+.055)/1.055)**2.4);
   },0);
   for(const r of db.all.filter(i=>i.kind!=='place')){
     box.innerHTML=link(r);
     const anchor=box.firstElementChild,el=anchor.querySelector('.pic'),name=anchor.querySelector('.object-name');
     if(!el||anchor.hash!=='#/scheda/'+r.id||name.textContent!==r.name||!anchor.title.includes(r.name))errors.push(r.id);
     const img=el.querySelector('img');
     if((!img&&!r.status)||(img&&(!img.src.startsWith(location.origin+'/assets/')||getComputedStyle(img).objectFit!=='contain')))errors.push(r.id);
     if(r.rarity){
       const color=getComputedStyle(name).color,frame=getComputedStyle(el);
       if(!anchor.classList.contains(r.rarity)||!frame.backgroundImage.includes('linear-gradient')||!anchor.title.includes(r.rarity))errors.push(r.id);
       palette[r.rarity]=[color,(luminance(color)+.05)/(luminance('rgb(32,43,38)')+.05),frame.borderBottomColor];
     }
   }
   box.remove();return {errors,palette};
 })()`);
 assert.deepEqual(audit.errors,[]);const palette=Object.values(audit.palette);
 assert.equal(palette.length,5);assert.equal(new Set(palette.map(p=>p[0])).size,5);assert.equal(new Set(palette.map(p=>p[2])).size,5);assert.ok(palette.every(p=>p[1]>=4.5));
 console.log('Varianti, gradienti e contrasto',Object.fromEntries(Object.entries(audit.palette).map(([k,v])=>[k,v[1].toFixed(2)])));
 for(const [path,title] of [['plants','Coltivazione'],['production','Produzione in laboratorio']]){
   await route(path,title);const ids=await evaluate('Array.from(document.querySelector("[data-sort='+path+'-scenarios]").closest("table").querySelectorAll("[data-item]"),a=>a.dataset.item)');
   assert.equal(new Set(ids).size,3);
   await change('[data-field=grade]','Legendary');
   await check('document.querySelector(".copy a.Legendary img")');
   if(path==='production'){
     await change('[data-field=reactor]','Epic');
     await check('["chemical-reactor-epic","industrial-freezer-epic","cargo-hard-crystals-legendary","improved-evaporator-epic","quality-refrigerant-legendary"].every(id=>document.querySelector(".copy [data-item="+id+"] img"))');
     await check('!document.querySelector(".copy [data-item=industrial-freezer-legendary]")');
   }else await check('["harvest-bag-legendary","uv-lamp-legendary","fan-uncommon","water-pump-epic"].every(id=>document.querySelector(".copy [data-item="+id+"] img"))');
 }
 await route('scheda/set-8','Additional 1');
 await check('document.querySelector(".pic.lg img").src.endsWith("collection-slot-2.png")');
 await check('document.querySelector(".intro [data-item=cargo-collection-crate-uncommon] img").src.endsWith("collection-slot-2.png")');
 await input('#global','Reef Hotel');
 await click('#suggest [data-item=safe-key-uncommon-2]');
 await waitFor('document.querySelector(".variant-detail")?.textContent.includes("Reef Hotel")');
 await route('scheda/place-strip-club-10','Strip Club');
 await check('document.querySelector("[data-item=happy-forester-bottle-uncommon] .pic.sm img")');
 await route('mappa','Mappa e luoghi');await click('[data-pin="poi-apotheke-sunny-beach"]');await check('document.querySelector("[data-map-point] a[data-item] img")');
 await route('shipments','Spedizioni');
 await click('[data-ship=tree]');
 await checkTitle('.tree-stage '+titleLink);
 await click('[data-ship=list]');
 await checkTitle('.ship-list '+titleLink);
 await click('.ship-list [data-node="settlement-title-epic"] [data-ship=goal]');
 await checkTitle('.plan-order '+titleLink);
 await click('.ship-list [data-node="settlement-title-epic"] [data-ship=goal]');
 await click('[data-ship=tree]');
 const branchStats=await evaluate(`(async()=>{
    const {db}=await import('./src/ui.js'),output=[];
    for(const button of [...document.querySelectorAll('[data-branch]')]){
      const group=button.dataset.branch;
      document.querySelector('[data-branch="'+group+'"]').click();
      const items=db.shipments.filter(n=>n.category===group),nodes=[...document.querySelectorAll('.board [data-node]')];
      const invalid=nodes.filter(c=>!c.querySelector('[data-item="'+c.dataset.node+'"] img')||c.querySelector('a').hash!=='#/scheda/'+c.dataset.node||c.scrollHeight>c.clientHeight+1);
      const connections=document.querySelectorAll('.tree-stage>svg path').length;
      output.push({group,count:nodes.length,ok:items.length===nodes.length&&connections===items.filter(n=>n.parent).length,invalid:invalid.map(c=>c.dataset.node)});
    }
    return output;
 })()`);
 assert.equal(branchStats.length,8);assert.equal(branchStats.reduce((s,n)=>s+n.count,0),174);
 for(const n of branchStats){assert.ok(n.ok,n.group);assert.deepEqual(n.invalid,[],n.group)}
 await click('[data-branch=Vehicles]');
 const treeScale=()=>evaluate('new DOMMatrix(getComputedStyle(document.querySelector(".tree-stage")).transform).a');
 const initialScale=await treeScale();
 await check('document.querySelector(".tree-space").offsetWidth<=document.querySelector(".tree-viewport").clientWidth');
 await click('[data-ship=plus]');assert.ok(Math.abs((await treeScale())/initialScale-1.2)<.001);
 await click('[data-ship=fit]');await click('[data-ship=center]');await click('[data-ship=plus]');
 await click('[data-branch=Weapons]');
 await click('.tree-stage [data-node=kl-545-mk1-uncommon]');
 await waitFor('document.querySelector("[data-zoom]").textContent==="100%"');
 const target=await evaluate(`(()=>{const box=document.querySelector('.tree-viewport');box.scrollIntoView({block:'center'});const r=box.getBoundingClientRect();return {x:r.x+8,y:r.y+370}})()`);
 await client.send('Input.dispatchMouseEvent',{type:'mousePressed',...target,button:'left',buttons:1,clickCount:1});
 await client.send('Input.dispatchMouseEvent',{type:'mouseMoved',x:target.x,y:target.y-160,button:'left',buttons:1});
 await client.send('Input.dispatchMouseEvent',{type:'mouseReleased',x:target.x,y:target.y-160,button:'left',buttons:0});
 await check('document.querySelector(".tree-viewport").scrollTop>0');
 await input('[data-sf=q]','Buletti');await click('.board [data-node="buletti-soltempra-exotic"] [data-ship=path]');
 assert.equal(await count('.board .path'),4);assert.equal(await count('.tree-stage .hot'),3);
 await click('[data-branch=Gadgets]');await click('[data-ship=list]');
 await input('[data-sf=rarity]','Epic');await input('[data-sf=max]',50000);await input('[data-sf=requirement]','time');
 assert.equal(await count('.ship-list .ship-node'),2);
 await click('[data-ship=clear]');
 for(const id of ['cargo-sheet-epic-2','code-tablet-epic-2'])await click('.board [data-node="'+id+'"] [data-ship=goal]');
 await check('document.querySelector("[data-left]").dataset.left==="80000"');
 await click('.board [data-node="action-camera-uncommon-2"] [data-ship=owned]');
 await change('[data-profile=tier]','2');await change('[data-profile=jail]',410);
 await input('[data-sf=plan]','goal');await input('[data-sf=status]','ready');assert.equal(await count('.board .ship-node'),2);
 await client.send('Page.reload',{ignoreCache:true});await waitFor('document.querySelector("[data-left]")?.dataset.left==="75000"');
 await check('document.querySelector("[data-profile=jail]").value==="410"');
 await check('document.querySelector("[data-sf=plan]").value==="goal" && document.querySelector("[data-sf=status]").value==="ready"');
 await evaluate(`window.exported=null;const original=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download)fetch(this.href).then(r=>r.text()).then(s=>window.exported=s);else original.call(this)}`);
 await click('[data-ship=export]');await waitFor('window.exported!==null');
 const snapshot=await evaluate('exported');
 // Un'importazione sospesa non deve ricreare il tracciato.
 await evaluate(`(()=>{
   const input=document.querySelector('[data-plan-file]');
   Object.defineProperty(input,'files',{value:[{size:42,text:()=>new Promise(resolve=>window.finishRead=resolve)}]});
   input.dispatchEvent(new Event('change',{bubbles:true}));
 })()`);
 await click('[data-ship=reset]');await evaluate('finishRead(exported)');await delay(60);
 for(let pass=0;pass<2;pass++){
   assert.equal(await count('.plan-order li,.path-strip,.board .hot,.board .path,.board .entry-hot,.board .planned,.board .goal,.board .prerequisite'),0);
   assert.equal(await count('.board .ship-node'),174);
   await check('!JSON.parse(localStorage.getItem("rob-run-atlante.v2")).shipmentPlan');
   await check('document.querySelector("[data-left]").dataset.left==="0"');
   if(!pass){await client.send('Page.reload');await waitFor('!!document.querySelector(".board .ship-node")')}
 }
 await evaluate('window.exported='+JSON.stringify(snapshot));
 await evaluate(`(()=>{const input=document.querySelector('[data-plan-file]'),t=new DataTransfer();t.items.add(new File([exported],'plan.json',{type:'application/json'}));input.files=t.files;input.dispatchEvent(new Event('change',{bubbles:true}))})()`);
 await waitFor('document.querySelector("[data-left]")?.dataset.left==="75000"');
 await click('.plan-order [data-node="code-tablet-epic-2"] [data-ship=goal]');
 await check('document.querySelector("[data-left]").dataset.left==="50000"');
 console.log('Shipments, rami e costi, pan, zoom, filtri, My Plan, salvataggi, import ed export superati');

 await route('confronta-armi','Confronta armi');
 await input('[data-cfilter=q]','KL-545');assert.equal(await count('[data-choice-id]'),3);
 await input('[data-cfilter=mark]','Mk3');assert.equal(await count('[data-choice-id]'),1);
 await input('[data-cfilter=rarity]','Legendary');assert.equal(await count('[data-choice-id]'),0);
 await click('[data-clear-filters]');await input('[data-cfilter=type]','SMG');
 await check('document.querySelectorAll("[data-choice-id]").length>1&&!document.querySelector("[data-choice-id^=kl-545]")');
 await click('[data-clear-filters]');await change('[data-family]','KL-545');
 assert.equal(await count('.model-card'),3);
 await check('document.querySelector(".comparison-table").textContent.includes("Δ +15 · +50%")');
 await click('[data-choice-id=drm-14-mk3-legendary]');assert.equal(await count('.model-card'),4);
 assert.equal(await count('[data-chart] g[stroke]'),4);
 await click('[data-mark="100"]');assert.equal(await count('[data-chart] circle'),4);
 await click('[data-curve-mode][value=ends]');assert.equal(await count('[data-chart] circle'),1);
 await click('[data-curve-mode][value=curves]');assert.equal(await count('[data-chart] circle'),4);
 await input('[data-meters]',5);assert.equal(await count('[data-chart] circle'),4);
 await check('document.querySelector(".comparison-table .pos")&&document.querySelector(".comparison-table .neg")');
 await route('confronta-armature','Confronta armature');
 assert.equal(await count('[data-armor-table] tbody tr'),8);
 await check('[...document.querySelectorAll("[data-armor-table] tbody tr")].every(r=>r.cells[5].textContent==="N/A")');
 await check('document.querySelectorAll(".armor-difference")[1].textContent.includes("+50")');
 await click('[data-choice-id=bastion-body-armor-exotic]');await click('[data-estimate]');
 assert.equal(await count('[data-armor-table] tbody tr'),12);
 await input('[data-distance]',1);
 await check('document.querySelector("[data-meters]").value==="1"');
 const ex=await evaluate(`Array.from(document.querySelector('[data-armor-table] tbody').rows[2].cells,c=>c.textContent)`);
 assert.deepEqual(ex.slice(2,7),['100','15','11,25','9','0,8']);
 assert.ok(ex[7].includes('9 · 0'));
 for(const m of [1,5,10,25,50,75,100]){
   await click('[data-mark="'+m+'"]');assert.equal(await evaluate('document.querySelector("[data-distance]").value'),String(m));
   await check('document.querySelector("[data-armor-table] thead").textContent.includes("Danno a '+m+' m")');
 }
 await check('Number(document.querySelector("[data-armor-table] tbody tr").cells[5].textContent)>0');
 await click('[data-curve-mode][value=ends]');
 await check('document.querySelector("[data-armor-table] tbody tr").cells[5].textContent==="N/A"');
 await click('[data-curve-mode][value=curves]');
 await input('[data-meters]',10);await check('document.querySelector("[data-distance]").value==="10"');
 await change('[data-family]','JP-7');assert.equal(await count('[data-armor-table] tbody tr'),9);
 await click('[data-estimate]');await check('!document.querySelector("[data-chart]")');
 await click('[data-estimate]');
 console.log('2–4 modelli, filtri, varianti MK, delta, distanze, protezione residua, valori ignoti e simulazione verificati');
 for(const [id,title,heading] of [['drm-14-mk3-legendary','DRM-14 Mk3','Confronta armi'],['light-body-armor-common','Light Body Armor','Confronta armature']]){
   await route('scheda/'+id,title);await click('[data-advanced]');await waitFor('document.querySelector("main h1")?.textContent==='+JSON.stringify(heading));
   await check('document.querySelector("[data-choice-id='+id+']").ariaPressed==="true"');
 }
 const screens=[['','Atlante diLooty Bay'],['items','Oggetti'],['scheda/set-1','Basic 1'],['scheda/vehicle-buletti-soltempra','Buletti Soltempra'],['mappa','Mappa e luoghi'],['plants','Coltivazione'],['production','Produzione in laboratorio'],['confronta-armi','Confronta armi'],['confronta-armature','Confronta armature'],['shipments','Spedizioni']];
 for(const [w,h] of [[1920,1080],[820,1180],[390,844],[360,780]]){
   await size(w,h);
   for(const [page,name] of screens){
     await route(page,name);await noOverflow();
     if(page==='shipments'){
       await click('[data-ship=tree]');await noOverflow();await click('[data-ship=list]');await noOverflow();
     }
   }
   if(w<500){await click('#menu');await check('document.body.classList.contains("open")');
     await click('#nav [href="#/confronta-armi"]');await waitFor('!document.body.classList.contains("open")');await noOverflow()}
   console.log(w,h,'layout verificato');
 }
 await waitFor('document.querySelector("main h1")?.textContent==="Confronta armi"');
 await click('#menu');await waitFor('document.body.classList.contains("open")');
 await evaluate('document.querySelector("[data-nav]").focus()');
 await check('document.activeElement===document.querySelector("[data-nav]")');
 for(const type of ['keyDown','keyUp'])await client.send('Input.dispatchKeyEvent',{type,key:'Enter',code:'Enter',windowsVirtualKeyCode:13,text:type==='keyDown'?'\r':''});
 await check('document.querySelector("#nav-0").hidden');
 await check('performance.getEntriesByType("resource").every(r=>new URL(r.name).origin===location.origin||r.name.startsWith("blob:"))');
 assert.deepEqual(await evaluate('window.wikiErrors'),[]);
}finally{await client.close();server.close()}
