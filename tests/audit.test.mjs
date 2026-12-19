import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {syncBuiltinESMExports} from 'node:module';

const get=f=>JSON.parse(fs.readFileSync(new URL('../data/'+f+'.json',import.meta.url)));
test('Registro delle statistiche · copertura per ID e corrispondenza con gli archivi locali',()=>{
 const output=execFileSync(process.execPath,['scripts/audit-stats.mjs','--check'],{encoding:'utf8'});
 assert.match(output,/638 schede/);
 const csv=fs.readFileSync('qa-bfc/statistiche.csv','utf8');
 const lines=csv.trimEnd().split(/\r?\n/).slice(1);
 const keys=new Map();
 for(const line of lines){
   const parts=Array.from(line.matchAll(/"((?:""|[^"])*)"(?:,|$)/g),m=>m[1].replaceAll('""','"'));
   assert.equal(parts.length,6);
   const [id,field,json,status,snapshot,source]=parts;
   assert.ok(id&&field&&snapshot&&source);
   assert.ok(['Confermato','Non verificato','Non disponibile','Non ancora implementato o sospeso','Obsoleto'].includes(status));
   const key=id+'|'+field;
   assert.ok(!keys.has(key),key);
   keys.set(key,{value:JSON.parse(json),status,snapshot});
 }
 for(const table of ['items','vehicles','cargo','collections','locations']){
   for(const r of get(table)){
     for(const [field,value] of Object.entries({...r,...r.stats})){
       if(typeof value==='number'||value===null)assert.equal(keys.get(r.id+'|'+field)?.value,value,r.id+' '+field);
     }
   }
 }
 const latest='Steam '+get('descriptions').build;
 for(const [id,desc] of Object.entries(get('descriptions').records)){
   assert.deepEqual(keys.get(id+'|descrizione'),{value:desc,status:'Confermato',snapshot:latest});
 }
 for(const [id,series] of Object.entries(get('comparison').measurements)){
   const entry=keys.get(id+'|campioni facoltativi · passo 25 m');
   assert.equal(entry.status,'Non verificato');assert.deepEqual(entry.value,series);
 }
 for(const key of Object.keys(get('vehicle-reference').slotIds))assert.equal(keys.get('slot-auto|'+key).snapshot,latest);
 let roots=0;
 for(const n of get('shipments')){
   const entry=keys.get(n.id+'|ricerca · nel grafo attivo');
   assert.equal(entry.value,n.available);assert.equal(entry.snapshot,latest);
   assert.equal(keys.get(n.id+'|ricerca · cost').status,'Non verificato');
   const category=keys.get(n.id+'|ricerca · category');
   assert.equal(category.value,n.category);
   if(n.available&&n.parent===null){
     assert.equal(category.status,'Confermato');
     assert.equal(category.snapshot,latest);
     roots++;
   }else assert.equal(category.status,'Non verificato');
 }
 assert.equal(roots,30);
 assert.equal(keys.get('flags|Peso').status,'Non verificato');
 assert.equal(keys.get('Mixed|livello iniziale precedente').status,'Obsoleto');
 assert.equal(keys.get('Mixed|livello iniziale in solitaria').value,5);
});

test('Un dato Steam alterato invalida la conferma prima di scrivere il CSV',async t=>{
 // Simula un cambiamento in memoria. I file sul disco restano quelli originali.
 const original=fs.readFileSync,argv=process.argv;
 const mock=t.mock.method(fs,'readFileSync',function(path,...rest){
   const result=original(path,...rest);
   if(!(path instanceof URL)||!path.pathname.endsWith('/data/items.json'))return result;
   const items=JSON.parse(result);
   items[0].name+=' (?)';
   return Buffer.from(JSON.stringify(items));
 });
 try{
   process.argv=[argv[0],'scripts/audit-stats.mjs','--check'];
   syncBuiltinESMExports();
   await assert.rejects(import('../scripts/audit-stats.mjs'),/Riscontri cambiati/);
 }finally{
   process.argv=argv;
   mock.mock.restore();
   syncBuiltinESMExports();
 }
});
