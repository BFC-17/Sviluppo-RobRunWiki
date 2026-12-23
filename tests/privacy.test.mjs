import test from 'node:test';
import assert from 'node:assert/strict';
import {consentManager,privacyKey} from '../src/consent.js';
import {storageKey,legacyKey,createStorage} from '../src/storage.js';
import {generatedFiles,publicFile} from '../scripts/public-files.mjs';

test('18 documenti leggibili senza script, percorsi pubblici e inventario',()=>{
 assert.equal(generatedFiles.size,18);
 for(const [path,html] of generatedFiles){
   assert.ok(publicFile(path));
   assert.ok(html.includes('<html lang="'+path.slice(0,2)+'">'));
   assert.doesNotMatch(html,/<script|<iframe|<form|legal\.|undefined|src="https:/i);
   assert.doesNotMatch(html,/noindex|bozz[ae]|draft|convalid|проект для проверки|до утверждения|pending approval|no specific permission|нет специального разрешения|non abbiamo un.autorizzazione/i);
   assert.doesNotMatch(html,/\bGA4\b|AdSense|Google Analytics|privacy\/partners|offline|non è online|не в сети/i);
   assert.ok(html.includes('BFC &amp; Doke'));
   assert.deepEqual([...new Set(html.match(/[\w.+-]+@[\w.-]+\.[a-z]+/gi))],['robrunwiki@gmail.com']);
   assert.match(html,/mailto:robrunwiki@gmail\.com/);
   assert.ok(html.includes('/#/settings/privacy'));
   for(const [,url] of html.matchAll(/href="\/(\w\w\/[^"]+\/)"/g))assert.ok(generatedFiles.has(url+'index.html'));
   if(path.includes('/cookies/'))for(const k of [storageKey,legacyKey,privacyKey])assert.ok(html.includes(k));
 }
});
test('Nessun segnale implicito, rifiuto persistente, scelta granulare, revoca e scadenza logica',()=>{
 const data=new Map([[storageKey,'game']]),calls=[];
 const access=()=>({getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)});
 const services=['analytics','advertising'].map(purpose=>({purpose,start:()=>calls.push('+'+purpose),stop:()=>calls.push('-'+purpose)}));
 const c=consentManager({access,services});
 assert.deepEqual(calls,[]);c.choose();assert.deepEqual(calls,[]);
 assert.equal(consentManager({access,services}).current.allowed.analytics,false);
 c.choose({analytics:true});assert.deepEqual(calls,['+analytics']);
 c.choose({analytics:true,advertising:true});c.choose();
 assert.deepEqual(calls,['+analytics','+advertising','-analytics','-advertising']);
 c.choose({analytics:true});
 for(const row of [{...c.current,version:'old'},{...c.current,date:Infinity},{...c.current,allowed:{analytics:1,advertising:true}}]){
   data.set(privacyKey,JSON.stringify(row));c.restore();assert.equal(c.current,null);
 }
 assert.equal(calls.at(-1),'-analytics');c.forget();assert.deepEqual([...data],[[storageKey,'game']]);
});
test('Memoria negata e gestione esclusiva della CMP',()=>{
 const access=()=>{throw Error('denied')};
 const c=consentManager({access});c.choose();assert.ok(c.volatile);assert.ok(c.current);c.forget();assert.equal(c.current,null);
 let subscribed=false;
 const ext=consentManager({access,cmp:{subscribe(){subscribed=true}}});
 ext.choose({analytics:true});assert.equal(ext.current,null);assert.ok(subscribed);
});

test('La revoca cancella solo le ricerche, anche in v1, e non reintroduce i campi al salvataggio',()=>{
 const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
 const db={rules:{levels:[1]},byId:new Map([['item',{}]]),shipments:[]};
 let remember=false;
 const s=createStorage(db,()=>storage,undefined,()=>remember);
 s.state.filters={production:{query:'private',type:'legal'},items:{q:'private',rarity:'Epic'}};
 s.state.forms.map={q:'private',realm:1};
 s.state.shipmentView={q:'private',zoom:2};
 s.state.timers=[{name:'T',id:'aa',end:500}];
 s.state.favorites={item:true};
 s.state.garage=[{name:'Example'}];
 assert.ok(s.save());
 const original=data.get(storageKey);
 assert.ok(!original.includes('private'));
 assert.equal(s.state.forms.map.q,'private');
 remember=true;s.save();
 data.set(legacyKey,data.get(storageKey));
 assert.equal(JSON.parse(data.get(storageKey)).filters.production.query,'private');
 remember=false;s.eraseSearches();
 for(const key of [storageKey,legacyKey])assert.equal(data.get(key),original);
 s.save();assert.equal(data.get(storageKey),original);
 const future=JSON.stringify({version:3,filters:{production:{query:'untouched'}}});
 data.set(storageKey,future);s.eraseSearches();assert.equal(data.get(storageKey),future);
});

test('La versione definitiva conserva le scelte locali valide senza autorizzare servizi aggiuntivi',()=>{
 for(const functional of [false,true]){
   let row={version:'1.0-draft',scope:'functional',date:123,allowed:{functional}};
   const access=()=>({getItem:()=>JSON.stringify(row),setItem:(_,s)=>{row=JSON.parse(s)}});
   const calls=[];
   const services=['functional','analytics'].map(purpose=>({purpose,start:()=>calls.push(purpose),stop(){}}));
   const manager=consentManager({access,services:services.slice(0,1)});
   assert.deepEqual(manager.current,{...row,version:'1.0',date:123,allowed:{functional}});
   assert.equal(row.version,'1.0');
   assert.equal(consentManager({access,services}).current,null);
   assert.deepEqual(calls,functional?['functional']:[]);
 }
});
