import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read,existsSync} from 'node:fs';
import {economy} from '../src/economy.js';
const data=k=>JSON.parse(read(new URL('../data/'+k+'.json',import.meta.url)));
const rules=data('rules'),e=economy(rules);
const items=data('items'),cargo=data('cargo'),sets=data('collections'), vehicles=data('vehicles');
const all=[...items,...cargo,...sets,...vehicles,...data('locations')], index=new Map(all.map(r=>[r.id,r]));
test('prezzi per unità, arrotondamento, quantità, livelli e spese',()=>{
 const sale=e.sale(306,'fence',2,3,340,9);
 assert.equal(sale.final,337);assert.equal(sale.gross,1011);assert.equal(sale.net,-18);assert.equal(sale.additional,93);
 assert.equal(e.sale(306,'smuggler',2).final,321);
 assert.equal(e.sale(100,'cash',5).final,100);
});
test('dati mancanti, quantità non valide, costo zero e valori negativi',()=>{
 assert.equal(e.sale(null,'fence',1).gross,null);
 assert.equal(e.sale(0,'fence',1,6).net,null);
 assert.equal(e.sale(50,'fence',1,4,0).roi,null);
 assert.equal(e.sale(100,'fence',1,0,20).net,0);
 for(const q of [-1,1.3,NaN,null])assert.equal(e.sale(10,'fence',2,q).gross,null);
 assert.equal(e.sale(20,'fence',9).gross,null);
 const custom=economy({...rules,modifiers:{other:[.8]}});assert.equal(custom.sale(100,'other',1,2,100).net,-40);
});
test('opportunità, spese, inversione della decisione e parità',()=>{
 const set={crate:'c',requirements:[{item:'a',quantity:2,alternatives:['b']}]};
 const db=new Map([['a',{base:50}],['b',{base:30}],['c',{base:110}]]);
 assert.equal(e.collection(set,db,1).action,'Complete Collection');
 assert.equal(e.collection(set,db,5).action,'Sell Items Individually');
 assert.equal(e.collection(set,db,1,{a:18},{},10).action,'Same Value');
 assert.deepEqual(e.cheapest(set,db,1),{0:'b'});
 const c=e.collection(set,db,1,{b:1},e.cheapest(set,db,1));assert.equal(c.profit,50);assert.equal(c.held,30);assert.equal(c.missingValue,30);assert.equal(c.completion,50);
 db.get('b').base=null;assert.equal(e.cheapest(set,db,1),null);assert.equal(e.collection(set,db,1,{},{0:'b'}).action,'N/A');
});
test('le alternative condividono le scorte tra righe di una consegna',()=>{
 const set={crate:'c',requirements:[{item:'a',quantity:2},{item:'b',quantity:3,alternatives:['a']}]};
 const db=new Map([['a',{base:10}],['b',{base:20}],['c',{base:100}]]);
 const chosen=e.cheapest(set,db,1);
 const report=e.collection(set,db,1,{a:3},chosen);
 assert.deepEqual(report.rows.map(r=>[r.owned,r.missing,r.threshold]),[[2,0,2],[1,2,5]]);
 assert.equal(report.held,30);assert.equal(report.missingValue,20);assert.equal(report.completion,60);
});
test('viaggio parziale, costo per viaggio, capacità nulla, tempo e obiettivo',()=>{
 const c=e.freight({base:100},1,5,2,60,10,20,170);
 assert.deepEqual([c.trips,c.net,c.gross,c.perTrip,c.hourly,c.targetTrips],[3,170,500,170/3,170,3]);
 assert.equal(e.freight({base:100},1,5,0,10,0,20,100).net,null);
 assert.equal(e.freight({base:100},1,5,2,null,0,20,100).hourly,null);
 assert.equal(e.freight({base:100},1,5,2,150,0,20,100).targetTrips,null);
});
test('cicli, guadagno orario, margini e rientro',()=>{
 const a=e.cycle({base:4000},'fence',5,3,3000,60,45000);assert.deepEqual([a.gross,a.net,a.hourly,a.payback,a.roi],[18000,15000,15000,3,500]);
 assert.equal(e.cycle({base:4000},'fence',1,3,null,60,40000).net,null);
 assert.equal(e.cycle({base:4000},'fence',1,3,0,0,40000).hourly,null);
});
test('integrità dei dati e dei 34 totali indipendenti',()=>{
 assert.equal(all.length,index.size);assert.deepEqual([items.length,cargo.length,sets.length,vehicles.length],[499,47,34,12]);assert.equal(data('locations').length,28);
 for(const s of sets){assert.ok(index.has(s.crate));assert.ok(s.requirements.every(q=>index.has(q.item)&&q.quantity>0));assert.equal(e.collection(s,index,1).value,s.sourceTotal,s.name)}
 for(const l of data('locations'))assert.ok(l.items.every(id=>index.has(id)));
 for(const t of data('tuning'))assert.ok(index.has(t.vehicle)&&t.parts.every(p=>index.has(p.item)&&p.delta.length>0));
 for(const [id,path] of Object.entries(data('art')))assert.ok(index.has(id)&&existsSync(new URL('../'+path,import.meta.url)),id);
});

