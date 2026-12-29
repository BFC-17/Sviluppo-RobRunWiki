import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';
import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {server} from '../scripts/server.mjs';
import {browser} from '../scripts/chromium.mjs';

await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const {send,evaluate,close}=await browser();
const click=selector=>evaluate('document.querySelector('+JSON.stringify(selector)+').click()');
async function wait(condition){
  for(let i=0;i<100;i++){
    if(await evaluate(condition))return;
    await delay(50);
  }
  throw Error(condition+' '+await evaluate('location.href'));
}

try{
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/'});
 await wait('!!document.querySelector(".hero")');
 await click('#nav a[href="#/mappa"]');
 await wait('!!document.querySelector(".geo-stage")');
 const manifest=await evaluate("(async()=> (await import('./src/ui.js')).db['map-icons'])()");
 const visited=new Set();
 const audit=async()=>evaluate(`(async()=>{
   const {db}=await import('./src/ui.js');
   const cards=[...document.querySelectorAll('.geo-sets .place-set')];
   for(const card of cards){
     const set=db.byId.get(card.querySelector('[data-item^=set-]').dataset.item);
     const items=[...card.querySelectorAll('.item-tile')];
     const expected=set.requirements.filter(q=>db.byId.get(q.item).rarity!=='Common');
     if(items.length!==3||card.scrollWidth>card.clientWidth+1)throw Error(set.id+' layout '+card.scrollWidth+'/'+card.clientWidth);
     for(const [i,tile] of items.entries()){
       const image=tile.querySelector('img'),pic=image.closest('.pic'),q=expected[i];
       image.loading='eager';await image.decode();
       if(tile.dataset.item!==q.item||tile.dataset.qty!==String(q.quantity)||tile.hash!=='#/scheda/'+q.item||
         !pic.classList.contains(db.byId.get(q.item).rarity)||!getComputedStyle(pic).backgroundImage.includes('gradient')||
         !image.src.endsWith(db.art[q.item])||tile.offsetTop!==items[0].offsetTop)throw Error(q.item);
     }
   }
   return cards.length;
 })()`);
 for(const [area,first] of Object.entries({city:'poi-looty-bay-bank',lair:'hub-hubbar',sectorcenter:'sc-buyer',settlement:'settlement-tax-point',settlement2:'settlement2-tax-point',prison:'prison-contact',world:'world-city'})){
   await evaluate('location.hash='+JSON.stringify('/mappa/'+area));
   await wait('!!document.querySelector("[data-pin='+first+']")');
   const icons=await evaluate(`(async()=>{
     const result={};
     for(const pin of document.querySelectorAll('.geo-pins [data-pin]')){
       const img=pin.querySelector('.place-icon');
       if(!img)continue;
       await img.decode();
       result[pin.dataset.pin]=img.getAttribute('src');
     }
     return result;
   })()`);
   for(const [id,path] of Object.entries(icons)){
     assert.equal(path,manifest.icons[manifest.points[id]].path,id);
     visited.add(id);
   }
   if(area==='city'){
     assert.equal(Object.keys(icons).length,37);
     for(const [id,path] of Object.entries(icons)){
       if(id.startsWith('poi-hehler-'))assert.equal(path,'assets/maps/markers/ShoppingVan.png');
       if(id.startsWith('poi-schmuggler-'))assert.equal(path,'assets/maps/markers/Collections.png');
     }
     const pins=await evaluate(`(async()=>{
       const {db}=await import('./src/ui.js');
       const {mapAreas}=await import('./src/map-model.js');
       return mapAreas(db).find(m=>m.id==='city').points.filter(p=>p.sets.length).map(p=>[p.id,p.sets.length]);
     })()`);
     for(const [id,n] of pins){
       await click('[data-pin='+id+']');
       assert.equal(await audit(),n,id);
     }
     console.log('Collection nei punti città',pins.length);
     for(const width of [1440,360]){
       await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<700});
       await click('[data-geo=home]');
       await click('[data-pin=poi-looty-bay-bank]');
       await evaluate('document.querySelector(".geo-stage").scrollIntoView({block:"center"})');
       await delay(800);
       assert.equal(await evaluate('document.querySelector(".geo-detail h3 img").getAttribute("src")'),'assets/maps/markers/Bank.png');
       assert.ok(await evaluate('document.querySelector("[data-pin=poi-looty-bay-bank] img").getBoundingClientRect().width>=16'));
       const {data}=await send('Page.captureScreenshot',{format:'jpeg',quality:90});
       writeFileSync(join(tmpdir(),'rr-map-'+width+'.jpg'),Buffer.from(data,'base64'));
       await click('[data-pin=poi-reef-hotel]');
       await delay(550);
       assert.equal(await audit(),17);
       await evaluate('document.querySelector(".geo-sets").scrollIntoView({block:"center"})');
       await delay(600);
       const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:90});
       writeFileSync(join(tmpdir(),'rr-sets-'+width+'.jpg'),Buffer.from(shot.data,'base64'));
     }
   }
   console.log(area,Object.keys(icons).length);
 }
 const locations=await evaluate(`(async()=>{
   const {db}=await import('./src/ui.js');
   return db.locations.map(p=>{
     const items=new Set([...p.items,...p.collectionDrops.map(drop=>drop.id)]);
     return [p.id,db.collections.filter(set=>set.requirements.some(q=>items.has(q.item))).length];
   });
 })()`);
 for(const [id,count] of locations){
   await evaluate('location.hash='+JSON.stringify('/scheda/'+id));
   await wait('!!document.querySelector(".item-title")&&!!document.querySelector("[data-fav='+id+']")');
   assert.equal(await audit(),count,id);
 }
 console.log('Schede dei luoghi verificate',locations.length);
 await evaluate('location.hash="/scheda/place-reef-hotel-17"');
 await wait('!!document.querySelector("[data-fav=place-reef-hotel-17]")');
 assert.equal(await audit(),17);
 await click('.place-set .item-tile');
 await wait('!location.hash.includes("place-reef")&&!!document.querySelector(".item-title")');
 assert.deepEqual([...visited].sort(),Object.keys(manifest.points).sort());
 assert.deepEqual(new Set(Object.values(manifest.points)),new Set(Object.keys(manifest.icons)));
 await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:3,mobile:true});
 for(const route of ['/#/mappa/city','/it/mappa/#/mappa/city']){
   await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+route});
   await wait('!!document.querySelector("[data-pin=poi-looty-bay-bank] img")');
   assert.equal(await evaluate('document.querySelector(".geo-base").decode().then(()=>document.querySelector(".geo-base").naturalWidth)'),2048,route);
   assert.ok(await evaluate('document.querySelector("[data-pin=poi-looty-bay-bank] img").decode().then(()=>true)'),route);
 }
 await evaluate('document.querySelector(".geo-base").src="/missing-map.webp";void 0');
 await wait('document.querySelector(".geo-base").naturalWidth===4320');
 assert.equal(await evaluate('document.querySelector(".geo-image-status").hidden'),true);
 await evaluate('document.querySelector("[data-pin=poi-looty-bay-bank] img").src="/missing-icon.webp";void 0');
 await wait('!!document.querySelector("[data-pin=poi-looty-bay-bank] svg")');
 await click('[data-pin=poi-looty-bay-bank]');
 await wait('!!document.querySelector("[data-map-point=poi-looty-bay-bank]")');
 await evaluate('document.querySelector(".geo-base").src="/missing-map-again.webp";void 0');
 await wait('!document.querySelector(".geo-image-status").hidden');
 await evaluate(`(async()=>{const {shareView}=await import('/src/map-model.js');location.hash=shareView({map:'world',camera:[.49,.516,16]});})()`);
 await wait('!!document.querySelector(".geo-hd") && document.querySelector(".geo-layer").clientWidth>1920');
 assert.equal(await evaluate('document.querySelector(".geo-hd").hasAttribute("src")'),false);
 assert.equal(await evaluate('document.querySelector(".geo-base").decode().then(()=>document.querySelector(".geo-base").naturalWidth)'),2048);
 console.log('Mappe mobile · sfondo compatto, marker e ripieghi verificati su entrambi i formati di URL.');

}finally{await close();server.close()}
