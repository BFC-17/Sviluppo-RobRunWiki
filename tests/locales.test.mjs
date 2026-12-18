import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {titles,categoryDescriptions,hints} from '../src/catalog.js';
import {parseLocale,languages,detect,initialize,t} from '../src/i18n.js';
const dicts=languages.map(l=>parseLocale(readFileSync(new URL('../src/locales/'+l+'.yaml',import.meta.url),'utf8')));
test('YAML, chiavi, variabili e fallback',()=>{
 const params=s=>(s.match(/\{\w+\}/g)||[]).sort();
 for(const d of dicts){
   assert.deepEqual(Object.keys(d).sort(),Object.keys(dicts[1]).sort());
   for(const [k,v] of Object.entries(d)){
     assert.deepEqual(params(v),params(dicts[1][k]),k);
     assert.doesNotMatch(v,/^(?:description|stat|more)\.[\w.-]+$/);
   }
 }
 for(const invalid of ['a: ""','a: "a"\na: "b"','a: [','a: " '])assert.throws(()=>parseLocale(invalid));
 assert.equal(detect('fr-FR'),'en');assert.equal(detect('ru-RU'),'ru');
});

test('Cataloghi integri per ogni descrizione, etichetta, pagina e tooltip',()=>{
 const data=JSON.parse(readFileSync('data/descriptions.json'));
 for(const [lang,d] of dicts.entries()){
   for(const [id,pair] of Object.entries(data.entries)){
     const key='description.'+id;
     assert.ok(d[key],key);
     if(lang!==2)assert.equal(d[key],pair[languages[lang]]);
   }
   for(const [type,group] of [['stat',data.characteristics],['more',data.supplementary]]){
     for(const key of Object.keys(group))assert.ok(d[type+'.'+key],key);
   }
   for(const k of [...Object.values(titles),...Object.values(categoryDescriptions),...Object.values(hints)])assert.ok(d[k],k);
 }
});
test('La traduzione inglese subentra anche se manca una singola voce',async context=>{
 const old=globalThis.document;
 context.after(()=>{if(old===undefined)delete globalThis.document;else globalThis.document=old});
 globalThis.document={documentElement:{}};
 context.mock.method(globalThis,'fetch',async url=>({ok:true,text:async()=>url.pathname.endsWith('en.yaml')?'"Esempio": "Hello {name}"':''}));
 await initialize('ru',{all:[],maps:[]});
 assert.equal(t('Esempio',{name:'Иван'}),'Hello Иван');
});
