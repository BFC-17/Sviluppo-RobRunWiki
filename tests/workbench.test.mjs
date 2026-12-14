import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {opening,combinations,baseSeconds} from '../src/workbench-model.js';
import {freightVehicle,carriesCargo} from '../src/vehicle-model.js';
const get=n=>JSON.parse(readFileSync(new URL('../data/'+n+'.json',import.meta.url)));
const rule=get('workbench'),cargo=get('cargo'),items=new Map(get('items').map(r=>[r.id,r]));
test('47 Cargo, 32 apribili e otto configurazioni per banco',()=>{
 assert.equal(cargo.length,47);assert.equal(new Set(rule.cargo).size,32);
 const combos=combinations(rule);assert.equal(combos.length,8);
 let matched=0;
 for(const c of cargo){
   if(['Reagents','Value'].includes(c.type)){assert.equal(opening(c,rule,[],items),null);continue}
   matched++;
   const base=c.type==='Collection'?900:c.name.includes('Safe')?3600:1800;
   assert.equal(baseSeconds(c,rule),base);
   for(const ids of combos){
     const result=opening(c,rule,ids,items);
     const speed=ids.filter(i=>i!=='bench-vise-legendary').length;
     const slots=ids.includes('bench-vise-legendary')?2:1;
     assert.equal(result.seconds,base*(5-speed)/5);
     assert.equal(result.saved,base-result.seconds);
     assert.equal(result.hourly,3600*slots/result.seconds);
     assert.equal(result.daily,result.hourly*24);
     assert.equal(result.reduction,20*speed);
     assert.equal(result.cost,ids.reduce((s,id)=>s+items.get(id).list,0));
   }
 }
 assert.equal(matched,32);
 for(const ids of [[rule.unavailable],['laboratory-scales-uncommon'],[rule.upgrades[0].id,rule.upgrades[0].id]])assert.throws(()=>opening(cargo[0],rule,ids,items));
 assert.equal(opening(cargo[0],rule,combos.at(-1),new Map()).cost,null);
});
test('servizio escluso dal trasporto senza perdita delle schede',()=>{
 const cars=get('vehicles');assert.equal(cars.length,12);assert.equal(cars.filter(carriesCargo).length,7);
 const excluded=cars.filter(c=>!freightVehicle(c));
 assert.deepEqual(excluded.map(v=>v.name),['Longhorn Guard','Longhorn Wild Guard','Longhorn Outrider']);
 assert.ok(excluded.every(v=>v.capacity===0&&v.maxCapacity===0&&v.serviceCapacity===12));
});
