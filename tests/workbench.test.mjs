import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {opening,combinations,baseSeconds} from '../src/workbench-model.js';
import {freightVehicle,carriesCargo} from '../src/vehicle-model.js';
const get=n=>JSON.parse(readFileSync(new URL('../data/'+n+'.json',import.meta.url)));
const rule=get('workbench'),cargo=get('cargo'),items=new Map(get('items').map(r=>[r.id,r]));
test('51 Cargo, 36 apribili con durate note e otto configurazioni per banco',()=>{
 assert.equal(cargo.length,51);assert.equal(new Set(rule.cargo).size,36);
 const combos=combinations(rule);assert.equal(combos.length,8);
 let matched=0;
 for(const c of cargo){
   if(['Reagents','Value'].includes(c.type)){assert.equal(opening(c,rule,[],items),null);continue}
   if(c.openAt){
     assert.equal(c.openAt,rule.station);
     assert.ok(rule.cargo.includes(c.id));
     assert.equal(c.openTime,'30 min');
     assert.equal(opening({...c,openTime:null},rule,[],items),null);
   }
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
 assert.equal(matched,36);
 for(const ids of [[rule.unavailable],['laboratory-scales-uncommon'],[rule.upgrades[0].id,rule.upgrades[0].id]])assert.throws(()=>opening(cargo[0],rule,ids,items));
 assert.equal(opening(cargo[0],rule,combos.at(-1),new Map()).cost,null);
});
test('servizio escluso dal trasporto senza perdita delle schede',()=>{
 const cars=get('vehicles');assert.equal(cars.length,12);assert.equal(cars.filter(carriesCargo).length,7);
 const excluded=cars.filter(c=>!freightVehicle(c));
 assert.deepEqual(excluded.map(v=>v.name),['Longhorn Guard','Longhorn Wild Guard','Longhorn Outrider']);
 assert.ok(excluded.every(v=>v.capacity===0&&v.maxCapacity===0&&v.serviceCapacity===12));
});
