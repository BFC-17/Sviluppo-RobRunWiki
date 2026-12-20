// Reuse the read-only Unity scene verifier and world transforms.
import {cityObjects,scenePoint} from './verify-key-map.mjs';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const {rooms}=JSON.parse(readFileSync(new URL('../data/raid.json',import.meta.url)));
const {keyUses}=JSON.parse(readFileSync(new URL('../data/cartography.json',import.meta.url)));
const computers=cityObjects(/^cumulative_charger_usb_rubber_ducky_[01]$/);
assert.equal(computers.length,17);
const ids=new Set();
for(const [id,r] of Object.entries(rooms)){
 if(!r.usb)continue;
 assert.equal(r.computers,1,id);
 const hits=computers.filter(c=>c.root===r.scene&&!ids.has(c));
 const dist=c=>keyUses[id]?.lock?Math.hypot(...scenePoint(c).map((x,i)=>x-keyUses[id].lock[i])):0;
 const match=hits.sort((a,b)=>dist(a)-dist(b))[0];
 assert.ok(match&&!ids.has(match),id);
 assert.equal(match.name.at(-1),String(r.usb-1),id);
 ids.add(match);
}
assert.equal(ids.size,computers.length);
const cash=cityObjects(/^LootNode_BankCash2?$/);
const safes=cityObjects(/^(?:Container_Safe_03|bank_safe bank_minidrill)$/);
const all=Object.values(rooms);
const sum=k=>all.reduce((s,r)=>s+r[k],0);
assert.equal(sum('cash'),cash.length);
assert.equal(sum('safes'),safes.length);
assert.equal(sum('computers'),computers.length);
for(const [root,group] of Object.entries(Object.groupBy(all,r=>r.scene))){
 for(const [k,markers] of [['cash',cash],['safes',safes],['computers',computers]]){
   assert.equal(markers.filter(c=>c.root===root).length,group.reduce((n,r)=>n+r[k],0),root+' '+k);
 }
}
const gold=cityObjects(/^LootNode_BankGold_4$/);
assert.equal(gold.filter(o=>o.root==='Bank').length,rooms['id-card-exotic-2'].goldPiles);
const door=keyUses['id-card-exotic'].lock[1];
const inPolice=objects=>objects.filter(o=>o.root==='PoliceStation');
for(const [id,inside] of [['keycard-legendary-2',false],['id-card-exotic',true]]){
 const part=objects=>inPolice(objects).filter(o=>(scenePoint(o)[1]>door)===inside);
 const r=rooms[id];
 assert.equal(part(computers).length,r.computers);
 assert.equal(part(safes).length,r.safes);
 assert.equal(part(cash).length,r.cash);
 assert.equal(part(cash)[0].name,inside?'LootNode_BankCash2':'LootNode_BankCash');
}
for(const [id,r] of Object.entries(rooms)){
 if(!r.cash)continue;
 const nodes=cash.filter(o=>o.root===r.scene&&(o.root!=='PoliceStation'||(scenePoint(o)[1]>door)===(id==='id-card-exotic')));
 for(const node of nodes)assert.deepEqual(r.cashRanges,[node.name.endsWith('2')?[70000,120000]:[40000,80000]],id);
}
const slots=cityObjects(/^Runtime_CargoSlot$/);
for(const id of ['id-card-exotic','drill-legendary']){
 const r=rooms[id];
 assert.equal(slots.filter(o=>o.root===r.scene).length,r.reported[0][1],id);
}
assert.ok(inPolice(slots).every(o=>scenePoint(o)[1]>door));
console.log(computers.length,'computer USB,',safes.length,'casseforti,',cash.length,'pile di contanti,',gold.length,'pile di lingotti e',slots.length,'posizioni Cargo fisse nella scena city');
