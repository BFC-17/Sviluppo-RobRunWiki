import test from 'node:test';
import assert from 'node:assert/strict';
import {storageKey,legacyKey,createStorage,normalize,resetData} from '../src/storage.js';
import {readFileSync} from 'node:fs';
const rules=JSON.parse(readFileSync('data/rules.json'));
const db={rules,byId:new Map([['item',{}]]),shipments:[]};
function memory(){
 const map=new Map();
 return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
}
test('Migrazione una volta, corruzione isolata e normalizzazione',()=>{
 const m=memory();m.setItem(legacyKey,JSON.stringify({favorites:{item:true},forms:{plants:{Fan:'on'},production:{reactor:'bad'}},timers:[null,{name:'Test',id:'aa',end:500}]}));
 const a=createStorage(db,()=>m);
 assert.equal(a.state.forms.plants.Fan,'on');assert.equal(a.state.forms.production.reactor,undefined);
 assert.ok(a.state.favorites.item);assert.equal(a.state.timers.length,1);
 assert.equal(m.getItem(legacyKey),null);assert.equal(JSON.parse(m.getItem(storageKey)).version,2);
 m.setItem(storageKey,'{');a.load();assert.equal(a.state.level,1);
 assert.deepEqual(normalize({filters:{items:{q:4}},sort:{x:[-1,4]},shipmentPlan:{goals:['bad']},owned:{item:-2}},db).filters.items,{});
});
test('Nessuna sovrascrittura all’avvio, quota, schema futuro e accesso negato',()=>{
 const m=memory();const a=createStorage(db,()=>m);assert.equal(m.getItem(storageKey),null);
 m.setItem(storageKey,'{"version":3}');a.load();assert.equal(a.save(),false);
 assert.equal(m.getItem(storageKey),'{"version":3}');
 m.removeItem(storageKey);a.load();m.setItem=()=>{throw Error('quota')};
 a.state.level=3;assert.equal(a.save(),false);assert.equal(a.state.level,3);
 assert.equal(createStorage(db,()=>{throw Error('denied')}).save(),false);
});
test('Due schede e rimozione senza ripristino involontario',()=>{
 const m=memory(),a=createStorage(db,()=>m),b=createStorage(db,()=>m);
 a.state.level=4;a.save();b.sync({key:storageKey,newValue:m.getItem(storageKey)});
 assert.equal(b.state.level,4);a.clear();assert.equal(b.save(),false);
 assert.equal(m.getItem(storageKey),null);assert.equal(b.state.level,1);
});

test('Corruzione parziale e isolamento delle preferenze e dei reset',()=>{
 const state=normalize({forms:{timers:{minutes:'bad'},map:{q:3,camera:[0,1,1e9]}},favorites:{'page:plants':true,'page:unknown':true},
   compact:true,level:2,filters:{production:{query:'hard'}},
   stations:{plants:[{id:'one',config:{Fan:'on'}},{id:'one',config:{}}],production:[{id:'lab',config:{}}]},
   timers:[{name:'Timer',id:'ok',duration:'bad',units:'bad',end:500},{name:'t',id:'incomplete',end:null}]},db);
 assert.deepEqual(state.forms.timers,{});
 assert.deepEqual(state.forms.map.camera,[0,1,55]);
 assert.deepEqual(state.timers,[{id:'ok',name:'Timer',end:500}]);
 assert.deepEqual(state.favorites,{'page:plants':true});
 assert.equal(state.stations.plants.length,1);
 resetData(state,'preferences');assert.equal(state.compact,false);assert.deepEqual(state.filters,{});
 resetData(state,'plants');assert.equal(state.stations.plants.length,0);assert.equal(state.stations.production.length,1);
 assert.equal(state.timers.length,1);resetData(state,'timers');assert.equal(state.timers.length,0);
 resetData(state,'favorites');assert.deepEqual(state.favorites,{});assert.equal(state.level,2);
});
