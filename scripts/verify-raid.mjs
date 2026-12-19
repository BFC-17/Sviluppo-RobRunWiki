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
 const dist=c=>Math.hypot(...scenePoint(c).map((x,i)=>x-keyUses[id].lock[i]));
 const match=hits.sort((a,b)=>dist(a)-dist(b))[0];
 assert.ok(match&&!ids.has(match),id);
 assert.equal(match.name.at(-1),String(r.usb-1),id);
 ids.add(match);
}
assert.equal(ids.size,computers.length);
const cash=cityObjects(/^LootNode_BankCash2?$/);
for(const [id,r] of Object.entries(rooms))if(r.cash)assert.equal(cash.filter(c=>c.root===r.scene).length,r.cash,id);
const slots=cityObjects(/^Runtime_CargoSlot$/);
for(const id of ['id-card-exotic','drill-legendary']){
 const r=rooms[id];
 assert.equal(slots.filter(o=>o.root===r.scene).length,r.reported[0][1],id);
}
console.log('17 computer USB, 6 edifici con punti contanti e 8 posizioni Cargo verificate nella scena city');
