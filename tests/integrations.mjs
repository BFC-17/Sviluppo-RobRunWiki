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

 const snapshot=await evaluate(`(async()=>{
   const {db,state,engine}=await import('./src/ui.js');
   window.catalog=db;
   window.sessionData=state;
   const modules=db.items.filter(i=>/upgrade|module|Video card/.test(i.type));
   const exchange=db.items.filter(i=>db.barter.some(t=>t.receive.item===i.id||t.give.some(g=>g.item===i.id)));
   return {modules:modules.map(i=>i.id),barter:exchange.map(i=>i.id),prices:db.all.filter(engine.variesByLevel).length}
 })()`);
 assert.equal(snapshot.modules.length,53);assert.equal(snapshot.barter.length,18);assert.equal(snapshot.prices,560);
 const open=async key=>{
   await evaluate('location.hash='+JSON.stringify('/'+key));
   await waitFor('location.hash==='+JSON.stringify('#/'+key)+' && document.querySelector("main h1")');
   await delay(110);
 };
 const tileAudit=`async (node,expected,counter)=>{
   const i=catalog.byId.get(expected.item),a=node.querySelector('img');
   if(!a)throw Error('Immagine '+i.id);
   a.loading='eager';await a.decode();
   const box=node.getBoundingClientRect();
   if(node.dataset.item!==i.id||node.dataset.qty!==String(expected.quantity)||node.hash!=='#/scheda/'+i.id||
     !node.title.includes(i.name)||node.querySelector('.object-name')||!a.naturalWidth||
     !a.src.endsWith(catalog.art[i.id])||!a.closest('.pic').classList.contains(i.rarity)||
     !getComputedStyle(a.closest('.pic')).backgroundImage.includes('gradient')||box.height<44||
     !!node.querySelector('b')!==counter||node.closest('a a'))throw Error(i.id+' · '+node.outerHTML);
   const variant=node.querySelector('.trade-variant');
   if((variant?.textContent||'')!==(node.closest('.trade-card')?i.variant||'':'')||
      variant&&(variant.getBoundingClientRect().top<a.getBoundingClientRect().bottom||
        i.variant==='Completo'&&variant.offsetHeight>16))throw Error('Variante '+i.id);
   const other=node.previousElementSibling;
   if(other?.classList.contains('item-tile')){
     const prev=other.getBoundingClientRect();
     if(prev.right>box.left&&prev.bottom>box.top)throw Error('Sovrapposizione '+i.id);
   }
 }`;
 for(const [w,h] of [[1920,1080],[820,1180],[360,780]]){
   await size(w,h);await open('collections');
   const result=await evaluate(`(async()=>{
    const check=${tileAudit},rows=Array.from(document.querySelectorAll('.collection-preview'));
    for(const row of rows){
      const name=row.querySelector('a.object-link'),set=catalog.byId.get(name.dataset.item);
      if(name.hash!=='#/scheda/'+set.id||name.textContent!==set.name)throw Error(set.id);
      const tiles=row.querySelectorAll('.item-tile');
      if(tiles.length!==set.requirements.length)throw Error(set.id);
      await Promise.all(set.requirements.map((req,i)=>check(tiles[i],req,req.quantity>1)));
    }
    return [rows.length,document.querySelectorAll('main .item-tile').length,document.querySelectorAll('main .item-tile b').length];
   })()`);
   assert.deepEqual(result,[34,116,16]);await noOverflow();
   if(w<620)await check('document.querySelector(".stack-rows").scrollWidth<=document.querySelector(".stack-rows").clientWidth');
   await check('Array.from(document.querySelectorAll(".collection-preview")).every(p=>p.getBoundingClientRect().right<=p.closest("td").getBoundingClientRect().right+1)');
   await click('[data-sort=set-ranking][data-col="0"]');await check('document.querySelector("[data-sort=set-ranking]").closest("th").hasAttribute("aria-sort")');
   await click('.collection-preview .item-tile[data-item=alcohol-common]');
   await waitFor('document.querySelector("[data-fav]")?.dataset.fav==="alcohol-common"');
   await open('collections');await click('.collection-preview [data-item=set-1]');
   await waitFor('document.querySelector("[data-sort=set-1-stock]")');
   await check('!document.querySelector("[data-prices]")');
   const related=await evaluate(`(async()=>{
    const check=${tileAudit}, {t}=await import('./src/i18n.js'), {money}=await import('./src/ui.js'),{analyze}=await import('./src/collections.js');
    const ids=new Set(catalog.collections.flatMap(s=>[s.crate,...s.requirements.map(q=>q.item)]));
    let rows=0,tiles=0;
    for(const id of ids){
      const url='#/scheda/'+id;
      await new Promise(ok=>setTimeout(ok,90));
      if(location.hash!==url)await new Promise((resolve,reject)=>{
        const timeout=setTimeout(()=>reject(Error('Navigazione scaduta '+id)),4000);
        addEventListener('hashchange',()=>{clearTimeout(timeout);resolve()},{once:true});location.hash=url;
      });
      const sets=catalog.collections.filter(s=>s.crate===id||s.requirements.some(q=>q.item===id));
      const table=document.querySelector('[data-sort=related-sets]')?.closest('table');
      if(!table||table.tBodies[0].rows.length!==sets.length||document.documentElement.scrollWidth>innerWidth)throw Error('Anteprime '+id);
      for(const row of table.tBodies[0].rows){
        const name=row.querySelector('.collection-preview .object-link'),s=sets.find(x=>x.id===name.dataset.item);
        if(!s||name.hash!=='#/scheda/'+s.id||name.textContent!==s.name)throw Error('Set '+id);
        const req=s.requirements.find(q=>q.item===id),a=analyze(s);
        if(row.cells[1].textContent!==String(req?.quantity??1)||row.cells[2].textContent!==money(a.profit)||row.cells[3].textContent!==t(a.action))throw Error('Valori '+id);
        const tags=[...row.querySelectorAll('.item-tile')];
        if(tags.length!==s.requirements.length||tags.some(n=>(n.getAttribute('aria-current')==='page')!==(n.dataset.item===id)||
           n.getBoundingClientRect().right>row.cells[0].getBoundingClientRect().right+1))throw Error('Icone '+id);
        await Promise.all(s.requirements.map((q,i)=>check(tags[i],q,q.quantity>1)));
        rows++;tiles+=tags.length;
      }
    }
    return [ids.size,rows,tiles];
   })()`);
   assert.deepEqual(related,[111,150,520]);
   await open('scheda/alcohol-common');
   await click('[data-sort=related-sets][data-col="2"]');
   await click('.collection-preview [data-item=black-pirate-bottle-uncommon]');
   await waitFor('document.querySelector("[data-fav]")?.dataset.fav==="black-pirate-bottle-uncommon"');
   await click('.collection-preview [data-item=set-1]');
   await waitFor('document.querySelector("[data-sort=set-1-stock]")');
   if(w===360){
     const mobile=await evaluate(`(async()=>{
       const {characteristics}=await import('./src/characteristics.js'),{motor}=await import('./src/garage.js');
       const list=catalog.items.filter(r=>characteristics(catalog,r,motor).length);
       let n=0;
       for(const item of list){
         await new Promise(ok=>setTimeout(ok,90));
         await new Promise((ok,fail)=>{
           const timer=setTimeout(()=>fail(Error('Scheda '+item.id)),4000);
           addEventListener('hashchange',()=>{clearTimeout(timer);ok()},{once:true});location.hash='/scheda/'+item.id;
         });
         const panel=document.querySelector('[data-properties]');
         if(panel?.dataset.properties!==item.id||document.documentElement.scrollWidth>innerWidth)throw Error('Scheda mobile '+item.id);
         const win=panel.closest('.item-windows'),intro=win.querySelector('.intro'),tiles=[...panel.children];
         let prev=intro.getBoundingClientRect();
         const first=tiles[0].getBoundingClientRect();
         for(const tile of tiles){
           const rect=tile.getBoundingClientRect();
           if(Math.abs(rect.width-rect.height)>.1||rect.width!==first.width||rect.top!==first.top||
             rect.left<prev.right+4||tile.scrollHeight>tile.clientHeight+1||tile.scrollWidth>tile.clientWidth+1)
             throw Error('Riquadri '+item.id);
           prev=rect;
         }
         if(win.scrollWidth>win.clientWidth){
           win.scrollLeft=win.scrollWidth;
           if(tiles.at(-1).getBoundingClientRect().right>win.getBoundingClientRect().right+1)throw Error('Scorrimento '+item.id);
         }
         for(const line of panel.querySelectorAll('p')){
           const b=line.getBoundingClientRect(),label=line.children[1].getBoundingClientRect(),value=line.lastElementChild.getBoundingClientRect();
           if(value.right>b.right+1||label.bottom>value.top+1&&label.right>value.left+1||
              line.scrollWidth>line.clientWidth+1)throw Error('Allineamento mobile '+item.id+' '+line.lang);
           n++;
         }
       }
       return [list.length,n];
     })()`);
     assert.deepEqual(mobile,[126,271]);
     console.log('360 · 126 schede con caratteristiche e 271 righe monolingua verificati');
   }
   if(w===820)continue;
   const keyStats=await evaluate(`(async()=>{
     const uses=catalog.cartography.keyUses, {project}=await import('./src/map-model.js');
     const visit=async url=>{
       await new Promise(ok=>setTimeout(ok,90));
       await new Promise((ok,fail)=>{
         const timer=setTimeout(()=>fail(Error('Mappa della chiave '+location.hash)),4000);
         addEventListener('hashchange',()=>{clearTimeout(timer);ok()},{once:true});url();
       });
     };
     let n=0;
     for(const [id,use] of Object.entries(uses)){
       await visit(()=>location.hash='/scheda/'+id);
       const el=document.querySelector('[data-key-map]');
       if(el?.dataset.keyMap!==id||!el.textContent.includes(use.target))throw Error(id);
       const preview=el.querySelector('.key-preview'),base=preview.querySelector('img');
       if(preview.hash!==el.querySelector('.btn').hash||document.documentElement.scrollWidth>innerWidth)throw Error('Link '+id);
       base.loading='eager';await base.decode();
       const map=preview.hash.split('/')[2],cfg=catalog.cartography.maps[map];
       const loc=use.lock||cfg.anchors[use.pin],uv=project(cfg.bounds,loc);
       const rect=base.getBoundingClientRect(),spot=preview.querySelector('.key-spot').getBoundingClientRect();
       if(!base.src.endsWith('/'+map+'.png')||Math.abs(rect.x+rect.width*uv[0]-spot.x-spot.width/2)>1||
          Math.abs(rect.y+rect.height*uv[1]-spot.y-spot.height/2)>1)throw Error('Proiezione '+id);
       await visit(()=>preview.click());
       const chosen=document.querySelector('[data-key-selected]');
       if(chosen?.dataset.keySelected!==id||chosen.closest('[data-map-point]').dataset.mapPoint!==use.pin||
          chosen.querySelector('a').hash!=='#/scheda/'+id||sessionData.forms.map.pin!==use.pin||
          sessionData.forms.map.camera.slice(0,2).some((n,i)=>Math.abs(n-uv[i])>1e-6))throw Error('Punto '+id);
       n++;
     }
     return n;
   })()`);
   assert.equal(keyStats,36);
   console.log(w,'· 111 schede con 520 icone, 36 mappe con collegamento di andata e ritorno');

   for(const id of new Set(snapshot.barter.concat(snapshot.modules))){
     await open('scheda/'+id);await waitFor('document.querySelector("[data-fav]")?.dataset.fav==='+JSON.stringify(id));await noOverflow();
     await check('!document.querySelector("[data-prices]")');
     if(snapshot.modules.includes(id)){
       await check('document.querySelector("[data-module]")?.dataset.module==='+JSON.stringify(id));
       await check('document.querySelector("[data-module] p").textContent.length>=25');
       const technical={'video-card-1-uncommon':'Potenza 10 · Risorsa 100','broken-video-card-uncommon':'Potenza 0 · Risorsa 0','crypto-workbench-speedup-upgrade-uncommon':'10%','crypto-workbench-cooling-upgrade-uncommon':'×0,9'};
       if(technical[id]){
         await check('document.querySelector("[data-module] strong").textContent.includes('+JSON.stringify(technical[id])+')');
         await check('document.querySelector("[data-module] a[data-item=crypto-workbench-1-uncommon]")');
         await check('document.querySelector("[data-module]").textContent.includes("Anteprima del client")&&document.querySelector("[data-module]").textContent.includes("Il rendimento orario attende un valore pubblicato")');
       }
       if(id==='fan-uncommon')await check('document.querySelector("[data-module]").textContent.includes("12%")');
     }
     await evaluate(`(async()=>{
       const check=${tileAudit},id=${JSON.stringify(id)};
       for(const kind of ['used','obtained']){
         const trades=catalog.barter.filter(t=>kind==='used'?t.give.some(p=>p.item===id):t.receive.item===id);
         const section=document.querySelector('[data-barter='+kind+']');
         if(!trades.length&&section)throw Error('Barter senza ricette '+id);
         if(!trades.length)continue;
         const cards=section.querySelectorAll('.trade-card');
         if(cards.length!==trades.length)throw Error('Barter '+id);
         for(const [idx,trade] of trades.entries()){
           const parts=[...trade.give,trade.receive],tiles=cards[idx].querySelectorAll('a');
           if(tiles.length!==parts.length)throw Error(id);
           await Promise.all(parts.map((p,i)=>check(tiles[i],p,true)));
         }
       }
     })()`);
   }
   await open('scheda/decoder-epic');await click('[data-barter=obtained] [data-item=action-camera-epic]');
   await waitFor('document.querySelector("[data-barter=used]")');
   await click('[data-barter=used] [data-item=drill-legendary]');
   await waitFor('document.querySelector("[data-fav]")?.dataset.fav==="drill-legendary"');
   console.log(w,'· 34 Collection, 116 requisiti, 18 schede di scambio, 53 schede moduli');
 }
 await open('mappa/lair/hub-hubbar');await waitFor('document.querySelectorAll(".geo-detail .trade-card").length===9');
 await click('.geo-detail details:has(.trade-card) summary');
 await check('document.querySelectorAll(".geo-detail .trade-variant").length===7');
 await check('Array.from(document.querySelectorAll(".geo-detail .trade-variant"),n=>n.textContent).filter(v=>v==="Completo").length===5');
 await noOverflow();
 await evaluate("sessionData.favorites={'cash-uncommon':true,'vehicle-longhorn-guard':true,'set-1':true}");
 await open('preferiti');assert.equal(await count('[data-prices]'),0);
 await evaluate("sessionData.favorites['alcohol-common']=true");
 await open('economia');assert.equal(await count('[data-prices]'),1);
 await open('preferiti');assert.equal(await count('[data-prices] select[data-field=item] option'),1);
 await check('document.querySelector("[data-prices] select[data-field=item]").value==="alcohol-common"');
 await open('mappa/world/district-9-23');await click('[data-area=settlement]');
 await waitFor('document.querySelector(".plot-tools")');
 await click('.plot-tools summary');await input('[data-observed-plots]','1');assert.equal(await count('[data-layout-match]'),5);
 await input('[data-observed-plots]','10');assert.equal(await count('[data-layout-match]'),1);
 await click('[data-layout-match]');await waitFor('document.querySelector("[data-field=map]").value==="settlement2"');
 assert.equal(await count('[data-kind="Land plots"]'),10);
 await click('.plot-tools summary');await input('[data-layout-note]','Partita privata <abc>');
 await click('[data-geo=remember]');await noOverflow();
 const shared=await evaluate('document.querySelector("[data-observed]").hash');
 assert.ok(!JSON.stringify(await evaluate("JSON.parse(atob("+JSON.stringify(shared.split('/').at(-1))+".replaceAll('-','+').replaceAll('_','/')))")).includes('privata'));
 await click('[data-area=world]');await waitFor('document.querySelector(".district-info [data-observed]")');
 await client.send('Page.reload');await waitFor('document.querySelector(".district-info [data-observed]")');
 await check('document.querySelector(".observed-layout").textContent.includes("privata <abc>")');
 await click('[data-pin=district-9-24]');assert.equal(await count('[data-observed]'),0);
 await click('[data-pin=district-9-23]');await click('[data-observed]');
 await waitFor('document.querySelector("[data-geo=forget]")');
 await click('.plot-tools summary');await click('[data-geo=forget]');assert.equal(await count('[data-observed]'),0);
 console.log('Settlement, riconoscimento, persistenza per cella, note private, link e cancellazione verificati');
 assert.deepEqual(await evaluate('window.wikiErrors'),[]);
 console.log('Pertinenza delle vendite e collegamenti del Motel verificati.');
}finally{await client.close();server.close()}
