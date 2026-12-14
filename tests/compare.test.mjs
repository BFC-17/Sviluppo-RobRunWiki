import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {shot,protection,differences,family,mark} from '../src/compare-model.js';
const get=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)));
const rules=get('comparison'),items=get('items'),variants=items.filter(r=>r.stats?.Caricatore);
const armor=items.filter(r=>r.type==='Armor');
test('46 varianti ROB RUN e cinque armature con soglie documentate',()=>{
 assert.equal(variants.length,46);assert.equal(armor.length,5);
 assert.equal(variants.filter(r=>family(r)==='KL-545').length,3);
 for(const r of variants){
   assert.match(mark(r),/^Mk[123]$/);
   const full=shot(r,r.stats['Portata (m)'],rules);
   assert.ok(full.base>0);assert.equal(full.value,full.base);
   assert.ok(Math.abs(full.dps-r.stats.DPS)<=1);
   assert.equal(shot(r,100,rules).value,full.range>=100?full.base:null);
   for(const v of armor){
     assert.equal(protection(r,v,1,rules).hits,null);
     const estimate=protection(r,v,1,rules,true);
     assert.equal(estimate.remaining.at(-1),0);
     assert.equal(estimate.hits,estimate.remaining.length);
     assert.equal(protection(r,v,100,rules,true).hits,full.range>=100?estimate.hits:null);
   }
 }
});
test('delta, denominatore nullo, distanza e modello facoltativo',()=>{
 assert.deepEqual(differences(30,20),{delta:10,percent:50});
 assert.deepEqual(differences(30,0),{delta:30,percent:null});
 assert.deepEqual(differences(null,5),{delta:null,percent:null});
 const r=variants.find(w=>w.id==='kl-545-mk1-uncommon'),v=armor.find(a=>a.rarity==='Exotic');
 assert.equal(shot(r,46,rules).value,null);
 assert.equal(shot(r,45,rules).drop,0);
 const m=protection(r,v,5,rules,true);assert.equal(m.hits,9);assert.equal(m.perHit,11.25);assert.equal(m.seconds,.8);
 assert.equal(shot(r,0,rules).value,null);
});
test('Soglie finali e intervalli non documentati delle 46 schede',()=>{
 assert.equal(Object.keys(rules.plateaus).length,variants.length);
 for(const item of variants){
   const {range,base,end,count,minimum}=shot(item,1,rules);
   assert.ok(range<end&&base>minimum&&minimum>0);
   assert.equal(shot(item,end,rules).value,minimum);
   assert.equal(shot(item,end+1,rules).value,minimum);
   for(let d=range+1;d<end;d++){
     assert.equal(shot(item,d,rules).value,null);
     const opts={...rules,showMeasurements:true};
     const value=shot(item,d,opts);
     const point=rules.measurements[item.id][d/25-1];
     assert.equal(value.value,point!=null?point*count:null);
     for(const v of armor)assert.equal(protection(item,v,d,opts).value,value.value);
   }
 }
});
