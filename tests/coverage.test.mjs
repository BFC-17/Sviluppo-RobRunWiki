import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read,existsSync} from 'node:fs';
import {economy,performance,vehicleCosts} from '../src/economy.js';
import {productionScenario,repackingScenario} from '../src/production-model.js';
import {districtCells} from '../src/settlements.js';
const get=k=>JSON.parse(read(new URL('../data/'+k+'.json',import.meta.url)));
const db={recipes:get('recipes'),items:get('items'),cargo:get('cargo'),rules:get('rules')},engine=economy(db.rules);
const model=(type,grade,opts={},level=1)=>productionScenario(db,engine,type,grade,opts,level);
test('12 profili, 8 prezzi con sblocco cumulativo e limiti di carico',()=>{
 const vehicles=get('vehicles');
 const totals={'fukurou-tensa':250000,'longhorn-titan':1150000,'longhorn-wild':5250000,'longhorn-van':230000,
   'royal-e':1250000,'royal-j':4750000,'buletti-soltempra':12750000,'romanov-r8':12000000};
 assert.equal(vehicles.length,12);
 assert.equal(new Set(vehicles.map(v=>v.modelUrl)).size,12);
 for(const car of vehicles){
   assert.ok(car.modelUrl.startsWith(db.rules.sources.vehicles)&&car.advantage&&car.limitation,car.name);
   assert.equal(vehicleCosts(car).purchase,totals[car.id.slice(8)]??null,car.name);
   assert.ok(car.capacity>=0&&car.capacity<=car.maxCapacity);
   if(car.prerequisite)assert.ok(vehicles.find(v=>v.id===car.prerequisite)?.unlockTotal<car.unlockTotal);
   if(car.type!=='Helicopter')assert.ok(car.stats.Marce>0&&car.stats['Forza frenante (indice)']>0);
 }
 const van=vehicles.find(v=>v.id==='vehicle-longhorn-van');
 assert.deepEqual(vehicleCosts(van,350000),{purchase:230000,investment:530000,withUnlock:580000});
 const helicopter=vehicles.find(v=>v.type==='Helicopter');
 assert.deepEqual([helicopter.base,helicopter.capacity,helicopter.stats['Celle bagagliaio']],[4000000,0,0]);
});
test('provenienza dei 108 requisiti delle Collection e conteggi dei punti di bottino',()=>{
 const {items,groups}=get('collection-loot');
 const required=new Set(get('collections').flatMap(s=>s.requirements.map(q=>q.item)));
 assert.equal(required.size,108);
 assert.deepEqual(new Set(Object.keys(items)),required);
 assert.equal(new Set(Object.values(items).map(r=>r.slug)).size,108);
 let fixed=0;
 for(const [id,{slug,base,group}] of Object.entries(items)){
   assert.match(slug,/^[a-z0-9-]+$/);
   assert.equal(db.items.find(i=>i.id===id).base,base,id);
   const {spots,buildings}=groups[group];
   if(group==='random'){assert.equal(spots,null);assert.deepEqual(buildings,[]);continue}
   fixed++;
   assert.ok(buildings.length>0&&buildings.every(([n,c])=>n&&Number.isInteger(c)&&c>0),id);
   assert.equal(new Set(buildings.map(([n])=>n)).size,buildings.length,id);
   assert.equal(buildings.reduce((n,[,c])=>n+c,0),spots,id);
 }
 assert.equal(fixed,100);
 assert.deepEqual(groups[items['happy-forester-bottle-uncommon'].group].buildings[0],['Strip Club',10]);
 assert.equal(groups[items['joker-s-choice-deck-legendary'].group].spots,110);
});
test('tutte le configurazioni e le relazioni hanno fonti e destinazioni risolvibili',()=>{
 const ids=new Set([...db.items,...db.cargo,...get('vehicles')].map(r=>r.id));
 for(const recipe of get('recipes')){
   for(const id of [recipe.station,recipe.room,...recipe.inputs,...recipe.outputs,...recipe.mods].filter(Boolean))assert.ok(ids.has(id),id);
   assert.ok(recipe.time && recipe.capacity>0);
 }
 for(const s of db.rules.slots)if(s.unlock)assert.ok(ids.has(s.unlock));
 for(const [id,d] of Object.entries(get('weapon-details'))){assert.ok(ids.has(id)&&d.stats['Dispersione mirata max']>=d.stats['Dispersione mirata min']);assert.ok(d.url.startsWith('https://'))}
 for(const map of get('maps')){assert.ok(map.width>0&&map.height>0&&map.points.length);for(const p of map.points)assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.name&&p.layer)}
 for(const k of ['README','AGENTS','TODO','PROGRESS','SOURCES','MISSING_DATA','CHANGELOG','ECONOMY'])assert.ok(existsSync(new URL('../'+k+'.md',import.meta.url)));
});
test('raccolto, moduli, investimento e quantità sconosciuta',()=>{
 const a=model('plants','Uncommon',{cost:0,bushes:2,bags:4,'Fan':'on','Water Pump':'on','UV Lamp':'on'},5);
 assert.equal(a.units,8);assert.ok(Math.abs(a.minutes-30-10/60)<1e-8);assert.equal(a.net,48000);assert.equal(a.investment,385000);assert.equal(a.roi,null);
 const unknown=model('plants','Epic',{bags:null,cost:0});assert.equal(unknown.gross,null);
 const extra=model('plants','Epic',{bushes:2,bags:4,extraBags:'1',cost:1500},3);
 assert.deepEqual([extra.units,extra.gross,extra.additional,extra.net],[10,72000,12000,70500]);
 assert.equal(model('plants','Epic',{bushes:2,bags:4,extraBags:'9'}).units,8);
});
test('offerte dei venditori e distretti corrispondono agli indici di mappa e fonti',()=>{
 const vendors=get('vendors'),merchantNames=new Set(vendors.map(v=>v.name));
 assert.equal(vendors.length,new Set(vendors.map(v=>v.id)).size);
 for(const r of [...db.items,...db.cargo])for(const offer of r.offers||[])assert.ok(merchantNames.has(offer.vendor)&&Number.isFinite(offer.price),r.id);
 for(const v of vendors)assert.ok(db.rules.sources[v.source],v.name);
 const districts=get('districts'),world=get('maps').find(m=>m.id==='world');
 for(const d of districts.districts)assert.ok(world.points.some(p=>p.name===d.name)&&Number.isFinite(districts.contrabandBonusByTier[d.tier-1]),d.name);
 assert.equal(districts.districts.length*districts.settlementsPerDistrict,510);
});
test('laboratorio virtuale: concentrato, cristalli e polvere hanno venditori e durate propri',()=>{
 const a=model('production','Uncommon',{stage:'concentrate',cost:20000},5);assert.equal(a.minutes,60);assert.equal(a.gross,50000);assert.equal(a.net,30000);
 const b=model('production','Epic',{stage:'crystals',reactor:'Epic',district:'on',cost:25000,'Improved Evaporator':'on'},2);
 assert.equal(b.units,6);assert.ok(Math.abs(b.minutes-(53*.8+60*.683))<1e-6);assert.equal(b.net,6*47250-25000);
 const c=model('production','Legendary',{stage:'powder',cost:15000},5);assert.equal(c.gross,null);
 const d=model('production','Legendary',{stage:'powder',powderYield:3,cost:15000},5);assert.equal(d.units,12);assert.equal(d.net,57000);
});
test('confronto attività e ROI investimento',()=>{
 assert.deepEqual(performance(500,15,1000),{hourly:2000,payback:.5,investmentROI:50});
 assert.deepEqual(performance(-50,30,0),{hourly:-100,payback:null,investmentROI:null});
 assert.deepEqual(performance(null,60,2000),{hourly:null,payback:null,investmentROI:null});
 assert.equal(performance(100,0,500).hourly,null);
});
test('510 insediamenti, 27 edifici e tutte le adiacenze multiple documentate',()=>{
 const world=get('maps').find(m=>m.id==='world');
 const occupied=new Set(),counts={},overlaps=[];
 const districts=get('settlements').districts;
 assert.equal(districts.length,10);
 for(const d of districts){
   assert.equal(world.points.find(p=>p.id===d.id).name,d.name);
   const {settlements,places,columns}=districtCells(d);
   assert.equal(settlements.length,51);
   for(const cell of [...settlements,...places]){
     assert.ok(!occupied.has(String(cell.grid)));
     occupied.add(String(cell.grid));
     assert.ok(cell.col>=1 && cell.col<columns && cell.row>=1);
   }
   for(const cell of settlements){
     for(const name of cell.near)counts[name]=(counts[name]||0)+1;
     if(cell.near.length>1)overlaps.push(d.name+' '+cell.number);
   }
 }
 assert.equal(occupied.size,537);
 assert.deepEqual(overlaps,['Fallrock 9','Fallrock 18','Fallrock 41','Rivertown 27','Rivertown 32','El Peso 16','Highlands 16','Highlands 22','Highlands 23','Highlands 29','Highlands 40']);
 assert.deepEqual([counts.Reservoir,counts.Laboratory,counts['Gear Factory'],counts['Abandoned Checkpoint']],[9,17,27,17]);
});
test('riconfezionamento, investimento, distretto e costo ignoto',()=>{
 const vendors=get('vendors'),cargo=db.cargo.map(r=>({...r,offers:r.offers?.map(o=>({...o,vendorId:vendors.find(v=>v.name===o.vendor).id}))}));
 const data={...db,byId:new Map([...db.items,...cargo].map(r=>[r.id,r]))};
 const base=repackingScenario(data,engine,{},1);
 assert.deepEqual([base.cost,base.net,base.minutes,base.capacity,base.investment],[10000,25000,30,1,20000]);
 const opt={vendor:'district-cargo',district:'on',toolbox:'tool-box-legendary','label-printer-uncommon':'on','label-printer-legendary':'on'};
 const full=repackingScenario(data,engine,opt,5);
 assert.deepEqual([full.capacity,full.minutes,full.investment,full.net,full.hourly],[3,18,600000,135000,450000]);
 assert.equal(repackingScenario(data,engine,{vendor:'manual'},5).net,null);
});
test('ruoli dei costi e del lotto Smuggler',()=>{
 assert.equal(engine.sale(11,'smuggler',2,3).gross,35);
 assert.equal(engine.sale(11,'fence',2,3).gross,36);
 for(const l of db.rules.levels)assert.equal(engine.sale(50,'cash',l).gross,50);
});

