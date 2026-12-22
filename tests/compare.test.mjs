import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {shot,protection,differences,family,mark,distanceScale,plotSegments,chartRules} from '../src/compare-model.js';
const get=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)));
const config=get('comparison'),rules={...config,showCurves:false},items=get('items'),variants=items.filter(r=>r.stats?.Caricatore);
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
test('Modalità solo estremi e campioni delle 46 schede',()=>{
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
test('Le tre viste coprono gli stessi estremi e distinguono i campioni dalle linee',()=>{
 for(const r of variants){
   const {range,end,minimum}=shot(r,1,rules);
   for(const showMeasurements of [false,true]){
     const opts={...rules,showMeasurements};
     const {thresholds,max}=distanceScale([r],opts);
     assert.ok(thresholds.includes(range)&&thresholds.includes(end)&&max>=end+10);
     const points=Array.from({length:max},(_,i)=>shot(r,i+1,opts));
     const {lines,samples}=plotSegments(points);
     assert.equal(lines.length,2);
     assert.deepEqual(lines[0].at(-1),[range,points[0].base]);
     assert.deepEqual(lines[1][0],[end,minimum]);
     assert.equal(samples.length,points.filter(p=>p.measured).length);
     for(const [m,value] of [...samples,[range,points[0].base],[end,minimum]]){
       assert.ok(thresholds.includes(m));
       for(const v of armor){
         const a=protection(r,v,m,opts,true);
         assert.equal(a.value,value);
         assert.equal(a.measured,points[m-1].measured);
         assert.ok(a.hits>0);
       }
     }
   }
 }
 assert.equal(distanceScale(variants,rules).max,215);
});
test('Una stima adiacente ai punti documentati interrompe il tratto',()=>{
 const points=[{value:3},{value:2,measured:true},{value:1},{value:null},{value:0}];
 assert.deepEqual(plotSegments(points),{lines:[[[1,3]],[[3,1]],[[5,0]]],samples:[[2,2]]});
});
test('46 curve e 138 segmenti lineari con i soli punti della rispettiva variante',()=>{
 assert.deepEqual(Object.keys(config.curves).sort(),variants.map(r=>r.id).sort());
 for(const item of variants){
   const {base,count,range,end,minimum}=shot(item,1,config);
   const inner=config.curves[item.id];
   assert.ok(config.curveReview.byId[item.id].every(url=>url.startsWith('https://')));
   assert.equal(inner.length,2);
   const profile=[[range,base],...inner.map(([m,v])=>[m,v*count]),[end,minimum]];
   const {thresholds,max}=distanceScale([item],config);
   const data=Array.from({length:max},(_,i)=>shot(item,i+1,config));
   const plot=plotSegments(data);
   assert.equal(plot.lines.length,1);assert.equal(plot.lines[0].length,max);
   for(const [i,[m,v]] of profile.entries()){
     assert.ok(thresholds.includes(m));assert.equal(data[m-1].value,v);
     if(!i)continue;
     const [a,b]=profile[i-1];
     assert.ok(m>a&&v<=b&&v>0);
     for(let d=a;d<=m;d++){
       const q=data[d-1],expected=((m-d)*b+(d-a)*v)/(m-a);
       assert.ok(Math.abs(q.value-expected)<1e-10);
       assert.equal(q.drop,100*(base-q.value)/base);
       assert.equal(q.measured,false);
       for(const vest of armor){
         const standard=protection(item,vest,d,config);
         assert.equal(standard.value,q.value);assert.equal(standard.hits,null);
         assert.ok(protection(item,vest,d,config,true).hits>0);
       }
     }
   }
 }
});
test('Selezione condivisa, impatti multipli e protezione dai profili incompleti',()=>{
 const state={},opts=chartRules(config,state);
 const tag=variants.find(t=>t.id==='tag-12k-mk1-legendary');
 assert.equal(shot(tag,25,opts).value,32);
 const kl=variants.find(t=>t.id==='kl-545-mk1-uncommon');
 assert.equal(shot(kl,50,opts).value,14);
 assert.equal(shot(kl,85,opts).value,7);
 assert.equal(shot(kl,120,opts).value,2);
 assert.equal(shot(kl,130,opts).value,2);
 assert.deepEqual([1,2,3].map(i=>shot(variants.find(t=>t.id==='kl-545-mk'+i+'-uncommon'),100,opts).value),[7-75/35,7-50/30,7-25/30]);
 state.endpointsOnly=true;assert.equal(shot(kl,50,opts).value,null);
 state.gameSamples=true;assert.equal(shot(kl,50,opts).measured,true);
 assert.equal(shot(kl,51,opts).value,null);
 for(const points of [[],[[85,7]],[[85,7],[120,null]],[[100,7],[90,2]],[[80,8],[160,2]]]){
   const broken={...config,curves:{[kl.id]:points}};
   assert.equal(shot(kl,55,broken).value,null);
   assert.equal(shot(kl,150,broken).value,2);
 }
});
