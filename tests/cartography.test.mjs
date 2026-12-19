import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {database} from '../src/catalog.js';
const get=path=>JSON.parse(readFileSync(new URL('../'+path,import.meta.url)));
const original=globalThis.fetch;
globalThis.fetch=async path=>({ok:true,json:()=>get(path)});
const db=await database();
globalThis.fetch=original;
import {useMarker,matchingLayouts,mapAreas,project,unproject,filtered,lengthOf,readView,shareView,placeLink} from '../src/map-model.js';
const areas=mapAreas(db);
test('Proiezione X/Z e corrispondenza di tutti i POI',()=>{
 assert.equal(areas.length,7);
 assert.equal(areas.flatMap(a=>a.points).length,711);
 for(const a of areas){
   const image=readFileSync(new URL('../assets/maps/'+(a.id==='world'?'world.webp':a.id+'.png'),import.meta.url));
   if(a.id!=='world')assert.deepEqual([image.readUInt32BE(16),image.readUInt32BE(20)],a.bounds.slice(2).map(n=>n*a.density));
   const ids=new Set(a.points.map(p=>p.id));assert.equal(ids.size,a.points.length);
   for(const p of db.maps.find(m=>m.id===a.id)?.points||[])assert.ok(ids.has(p.id));
   for(const p of a.points){
     const uv=project(a.bounds,p.position);
     assert.ok(uv.every(n=>n>=0&&n<=1),p.id);
     assert.ok(unproject(a.bounds,uv).every((n,i)=>Math.abs(n-p.position[i])<1e-8));
   }
 }
 assert.equal(lengthOf([[0,0],[3,4],[3,8]]),9);
 const w=areas[0];assert.equal(filtered(w,{layer:'Settlement'}).length,510);
 assert.equal(filtered(w,{layer:'Buildings'}).length,27);
 assert.equal(filtered(w,{hidden:w.layers}).length,0);
 const city=areas.find(a=>a.id==='city');
 assert.equal(city.points.filter(p=>p.buildings.length>1&&p.loot.length).length,0);
 assert.ok(city.points.find(p=>p.id==='poi-apotheke-downtown').loot.some(r=>r.id==='medicinal-ampule-epic'));
 assert.ok(city.points.find(p=>p.id==='poi-apotheke-sunny-beach').loot.some(r=>r.id==='cosmetic-ampule-legendary'));
 const bank=city.points.find(p=>p.id==='poi-looty-bay-bank');
 assert.ok(filtered(city,{q:bank.loot[0].name}).includes(bank));
 const hotel=city.points.find(p=>p.name==='Grand Hotel');
 assert.ok(filtered(city,{q:hotel.sets[0].name}).includes(hotel));
 assert.equal(bank.sets.length,0);
 assert.equal(placeLink(db,bank.buildings[0]),'#/mappa/city/poi-looty-bay-bank');
});
test('Mappa serializzata, filtri, zoom, accenti e link non validi',()=>{
 const f={map:'city',pin:'poi-looty-bay-bank',layer:'Heists',hidden:['Shops'],q:'Café / Ø',camera:[.7,.3,2]};
 assert.deepEqual(readView(shareView(f).slice(2).split('/'),areas),f);
 assert.equal(readView(['mappa','v1','::::'],areas),null);
 assert.equal(readView(['mappa','bad'],areas),null);
});
test('Settlement, 15 gruppi alternativi e un gruppo fisso senza attribuzione automatica',()=>{
 const a=areas.find(x=>x.id==='settlement'),b=areas.find(x=>x.id==='settlement2');
 assert.equal(a.plotSets.length,15);
 assert.equal(b.plotSets.length,1);
 for(const area of [a,b]){
   assert.equal(area.points.filter(p=>p.plot).length,31);
   assert.equal(area.points.filter(p=>p.groups?.length===0).length,area===a?1:21);
   for(const [i,set] of area.plotSets.entries()){
     assert.equal(set.length,10);assert.equal(new Set(set).size,10);
     const data={map:area.id,plotSet:i+1,layer:'Land plots',origin:'district-9-23'};
     const restored=readView(shareView(data).slice(2).split('/'),areas);
     assert.equal(restored.plotSet,i+1);assert.equal(restored.origin,data.origin);
     const plots=filtered(area,restored);
     assert.deepEqual(plots.map(p=>p.plot).sort((a,b)=>a-b),set);
     assert.ok(plots.every(p=>p.groups.includes(i+1)));
     assert.equal(filtered(area,{plotSet:i+1}).length,22);
   }
   assert.equal(readView(shareView({map:area.id,plotSet:56}).slice(2).split('/'),areas).plotSet,0);
 }
 assert.deepEqual(a.points.find(p=>p.plot===1).groups,[3,4,9,11,12]);
 assert.deepEqual(b.plotSets[0],[9,10,12,13,14,15,16,17,19,20]);
});
test('Per ogni layout restituisce una sola corrispondenza completa senza dedurre l’assegnazione del server',()=>{
 for(const a of areas)for(const [i,set] of (a.plotSets||[]).entries()){
   assert.deepEqual(matchingLayouts(areas,set.join(', ')),[{map:a.id,plotSet:i+1}]);
 }
 assert.deepEqual(matchingLayouts(areas,'10'),[{map:'settlement2',plotSet:1}]);
 assert.equal(matchingLayouts(areas,'1 1').length,5);
 assert.equal(matchingLayouts(areas,'1 10').length,0);
 assert.equal(matchingLayouts(areas,'32'),null);
});
test('Le chiavi puntano all’uso, mantenendo separati serratura, edificio e loot',()=>{
 const uses=db.cartography.keyUses;
 const ids=db.items.filter(i=>['Warehouse key','Container key'].includes(i.type)).map(i=>i.id);
 assert.deepEqual(Object.keys(uses).sort(),[...ids,'deposit-box-keys-legendary-2'].sort());
 const targets=areas.flatMap(a=>a.points.flatMap(p=>p.uses.map(use=>[a,p,use])));
 assert.equal(targets.length,36);
 assert.equal(targets.filter(([,p,k])=>k.lock).length,28);
 for(const [a,p,k] of targets){
   const f=readView(['mappa',a.id,p.id,'uso',k.id],areas);
   assert.equal(f.keyId,k.id);
   assert.equal(readView(shareView(f).slice(2).split('/'),areas).keyId,k.id);
   const target=useMarker(a,p,k.id);
   assert.deepEqual([target.u,target.v],project(a.bounds,k.lock||p.position));
   assert.ok(Math.hypot(...target.position.map((n,i)=>n-p.position[i]))<32,k.id);
   assert.ok(k.target&&db.byId.has(k.id));
 }
 assert.equal(uses['room-key-epic-4'].pin,'poi-cottage-no-5');
 assert.equal(uses['safe-key-uncommon-14'].pin,'poi-cottage-no-4');
 assert.equal(uses['keycard-legendary-3'].pin,'poi-cottage-no-3');
 assert.equal(uses['room-key-epic-5'].pin,'poi-convenience-store-downtown-north');
 assert.equal(uses['room-key-epic-6'].pin,'poi-reef-hotel');
 assert.equal(readView(['mappa','city','poi-grand-hotel','uso','room-key-epic-4'],areas).keyId,undefined);
 assert.ok(!uses['master-key-epic']&&!uses['yacht-key-exotic']);
});

test('RealmGrid v1 · 510 insediamenti, 41 edifici e condivisione senza collisioni con v0',()=>{
 const alternate=mapAreas(db,'v1');
 const world=alternate.find(a=>a.id==='world');
 assert.equal(new Set(world.points.map(p=>p.id)).size,world.points.length);
 const points=world.points.filter(p=>p.district);
 assert.equal(points.filter(p=>p.number).length,510);
 assert.equal(points.filter(p=>!p.number).length,41);
 assert.equal(new Set(points.map(p=>String(p.grid))).size,551);
 for(const p of points){
   const f={map:'world',realm:'v1',pin:p.id};
   const parsed=readView(shareView(f).slice(2).split('/'),areas,alternate);
   assert.equal(parsed.realm,'v1');assert.equal(parsed.pin,p.id);
 }
 assert.equal(readView(['mappa','world','district-9-23'],areas,alternate).realm,undefined);
 assert.equal(world.points.filter(p=>p.district==='district-7'&&p.name.includes('Abandoned Checkpoint')).length,2);
});

test('Decorazioni urbane · posizioni stagionali separate dal loot e dai POI',()=>{
 const map=areas.find(a=>a.id==='city');
 assert.equal(map.points.length,37);
 assert.equal(db.christmas.decorations.length,64);
 for(const [,x,z] of db.christmas.decorations)assert.ok(project(map.bounds,[x,z]).every(n=>n>=0&&n<=1));
 for(const [id,on] of [['city',true],['city','true'],['world',true]]){
   const path=shareView({map:id,decorations:on}).slice(2).split('/');
   assert.equal(readView(path,areas).decorations,id==='city'&&on===true?true:undefined);
 }
});
