import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {database} from '../src/catalog.js';
import {plot,normalizeRaid,combinations,ranked,transportOptions,fleets,cargoDemand} from '../src/raid-model.js';
import {vehicleEngine} from '../src/vehicle-model.js';

const saved=globalThis.fetch;
globalThis.fetch=async p=>({ok:true,json:()=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url)))});
const db=await database();
globalThis.fetch=saved;
const types=Object.entries(db['module-effects'].breaching).map(([id,power])=>({id,power,cost:db.byId.get(id).base}));
test('Plot · gruppi, slot, fusibili misti, bonus e ripristino',()=>{
 for(const [id,r] of Object.entries(db.raid.structures)){
   assert.ok(db.byId.has(id));
   const i={main:0,secondary:1,fence:3}[r.group];
   const form={['slot'+i]:id,[i+'-electronic-fuse-exotic']:1000,bunker:true};
   const p=plot(db,normalizeRaid(db,form))[i];
   if(r.technical){assert.equal(p.id,undefined);continue}
   assert.equal(p.free,0);
   assert.equal(p.total,r.base+r.slots*20+(r.slots?3:0));
 }
 assert.equal(plot(db,{slot0:'warehouse-epic'})[0].total,0);
 const parts=plot(db,{slot0:'trailer-uncommon','0-electronic-fuse-epic':2,'0-electronic-fuse-legendary':1});
 assert.equal(parts[0].total,16);assert.equal(parts[0].free,6);
 assert.deepEqual(combinations(plot(db),types),[]);
});
test('Ogni pannello richiede una combinazione autonoma, anche al massimo',()=>{
 for(const needs of [[2,3],[5,4,10,2],[873,313,313,193]]){
   const parts=needs.map((total,i)=>({i,total}));
   const rows=combinations(parts,types);
   assert.equal(new Set(rows.map(r=>r.qty.join())).size,rows.length);
   assert.equal(ranked(rows,'single','count').length,3);
   assert.equal(ranked(rows,'all','count')[0].count,needs.reduce((s,n)=>s+Math.ceil(n/5),0));
   assert.equal(ranked(rows,'all','cost')[0].cost,needs.reduce((a,b)=>a+b)*1000);
   assert.ok(ranked(rows,'mixed','waste').length);
   for(const r of rows){
     assert.equal(r.power,r.qty.reduce((s,n,i)=>s+n*types[i].power,0));
     assert.equal(r.power-r.waste,needs.reduce((a,b)=>a+b));
     for(const step of r.steps){
       assert.ok(step.power>=needs[step.i]);
       assert.ok(step.qty.every((n,i)=>!n||step.power-types[i].power<needs[step.i]));
     }
   }
 }
});
test('Guide · chiavi, attrezzi, punti, varianti e capacità',()=>{
 const rooms=db.raid.rooms;
 const ids=db.items.filter(x=>/^(room-key-|keycard-|id-card-)/.test(x.id));
 assert.equal(ids.length,19);
 for(const r of ids)assert.ok(rooms[r.id]&&db.cartography.keyUses[r.id]);
 assert.equal(Object.values(rooms).filter(r=>r.usb).length,17);
 for(const [id,r] of Object.entries(rooms)){
   for(const key of [id,r.next,r.requires,...r.loot||[],...r.random||[],...r.variants||[],...(r.reported||[]).map(([k])=>k)].filter(Boolean))assert.ok(db.byId.has(key),key);
   for(const k of ['computers','safes','cash','cabinets'])assert.ok(Number.isInteger(r[k])&&r[k]>=0,id+' '+k);
   assert.equal(Boolean(r.usb),r.computers>0);
   const [min,max]=r.cargo??[r.estimate,r.estimate];
   assert.ok(Number.isInteger(min)&&min>=0&&max>=min,id);
   assert.equal(cargoDemand(db,r,max),max);
   if(r.plan!=null){
     const pin=db.cartography.keyUses[id]?.pin??'poi-looty-bay-bank';
     assert.ok(max-min<=db.raid.randomSpots[pin]);
     assert.equal(min,(r.reported??[]).reduce((sum,[,n])=>sum+n,0));
   }
   for(const bush of r.bushes||[])assert.ok(db.byId.has(bush));
 }
 for(const [id,range] of Object.entries({
   'room-key-legendary':[0,6],'room-key-epic-4':[0,3],'keycard-legendary':[0,8],
   'keycard-legendary-2':[0,10],'id-card-exotic':[3,3],'id-card-exotic-2':[0,0],'drill-legendary':[5,14]
 })){
   assert.deepEqual(rooms[id].cargo,range,id);
 }
});
test('Solo Duo Trio · viaggi, posti, costi e compatibilità tramite il garage',()=>{
 const motor=vehicleEngine(db),options=transportOptions(motor);
 assert.equal(Math.max(...options.map(x=>x.capacity)),12);
 for(const p of options){
   assert.notEqual(p.car.type,'Police car');
   assert.deepEqual(motor.clean(p.cfg,true),p.cfg);
   assert.equal(motor.plan(p.cfg).capacity,p.capacity);
 }
 for(const players of [1,2,3])for(const demand of [1,2,4,8,12,13,24,36,37,100]){
   const rows=fleets(options,players,demand);
   assert.ok(rows.length);
   for(const r of rows){
     assert.equal(r.trips,Math.ceil(demand/(12*players)));
     assert.ok(r.seats>=players&&r.vehicles<=players&&r.waste>=0);
   }
 }
});
test('Confronto esaustivo dei minimi per pannello e per rarità',()=>{
 const costs=[1000,5000,40000];
 for(let target=1;target<=50;target++){
   const rows=combinations([{i:0,total:target}],types);
   const sets=new Map();
   for(let a=0;a<=target;a++)for(let b=0;b<=Math.ceil(target/3);b++)for(let c=0;c<=Math.ceil(target/5);c++){
     const waste=a+3*b+5*c-target;
     if(waste<0||waste>=(a?1:b?3:5))continue;
     const mask=Number(!!a)+2*!!b+4*!!c;
     const vals={count:a+b+c,waste,cost:a*costs[0]+b*costs[1]+c*costs[2]};
     const prior=sets.get(mask)||vals;
     for(const key of Object.keys(vals))prior[key]=Math.min(prior[key],vals[key]);
     sets.set(mask,prior);
   }
   for(const [mask,values] of sets)for(const [k,v] of Object.entries(values)){
     assert.equal(Math.min(...rows.filter(r=>r.mask===mask).map(r=>r[k])),v,[target,mask,k].join('/'));
   }
 }
});

test('Controlli sul carico, prezzi e confronti indipendenti',()=>{
 const options=transportOptions(vehicleEngine(db));
 const key=db.raid.rooms['room-key-epic'];
 const byId=new Map(db.byId);
 for(const id of key.variants)byId.set(id,{...db.byId.get(id),cargoSlots:2});
 assert.equal(cargoDemand({...db,byId},key,4),6);
 for(const players of [1,2,3]){
   for(const demand of [2,6,9,13,22]){
     const rows=fleets(options,players,demand,'cost');
     const price=rows[0].cost;
     const test=(plans)=>{
       if(plans.length&&plans.every(p=>Number.isFinite(p.investment))&&
          plans.reduce((s,p)=>s+p.car.stats.Posti,0)>=players&&
          plans.reduce((s,p)=>s+p.capacity,0)*rows[0].trips>=demand){
          assert.ok(plans.reduce((s,p)=>s+p.investment,0)>=price);
       }
       if(plans.length<players)for(const p of options)test([...plans,p]);
     };
     test([]);
   }
 }
});
