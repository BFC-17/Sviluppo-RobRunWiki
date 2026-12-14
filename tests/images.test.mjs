import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {selectJobs,downloader} from '../scripts/sync-images.mjs';
const get=k=>JSON.parse(read(new URL('../data/'+k+'.json',import.meta.url)));
test('ID locali, varianti omonime, riferimenti MetaForge e reperibilità delle immagini',()=>{
 const catalog=get('image-sources'),art=get('art'),variants=get('item-variants');
 const items=get('items'),all=[...items,...get('vehicles'),...get('cargo')];
 assert.equal(Object.keys(catalog.items).length,all.length);
 const matches=new Set();
 for(const r of all){
   const rec=catalog.items[r.id];
   assert.equal(rec.name,r.name);assert.equal(rec.rarity,r.rarity??null);
   assert.equal(rec.type,r.type);assert.equal(rec.path,art[r.id]??null);
   if(!rec.path)assert.equal(r.status,'Unverified');
   else assert.ok(read(new URL('../'+rec.path,import.meta.url)).length>0);
   if(rec.meta){
     const [page,index]=rec.meta;
     assert.ok(index>=1&&index<=482&&!matches.has(index),r.id);
     assert.equal(page,Math.ceil(index/40));
     matches.add(index);
   }
 }
 assert.equal(matches.size,481);
 for(const group of Object.values(Object.groupBy(items,r=>JSON.stringify([r.name,r.rarity])))){
   if(group.length<2)continue;
   const descriptions=group.map(r=>variants[r.id]);
   assert.ok(descriptions.every(Boolean));
   assert.equal(new Set(descriptions).size,group.length,group[0].name);
 }
});
test('recupero selettivo su un esempio sintetico, con verifica dei diritti, della variante e degli URL',()=>{
 const record={name:'Item',type:'Collection',rarity:'Epic',category:'cargo'};
 const id='example-epic',key='example_2';
 const records=new Map([[id,record]]),ledger={items:{[id]:{...record,key,path:null}}};
 const row={...record,id,key,variant:'Versione 2',url:'https://static.metaforge.app/rob-run/items/'+key+'.webp',localReuse:true,conditions:'fixture locale',endpoint:'https://metaforge.app/api/rob-run/fixture'};
 const select=(candidates,art={})=>selectJobs(candidates,records,art,ledger,{[id]:row.variant});
 assert.equal(select([row])[0].path,'assets/icons/cargo/example-epic.webp');
 assert.deepEqual(select([row],{[id]:'già disponibile'}),[]);
 for(const field of Object.keys(row))assert.throws(()=>select([{...row,[field]:null}]),field);
 assert.throws(()=>select([row,row]));
 assert.throws(()=>select([{...row,url:row.url+'?alt=1'}]));
});
test('cache, attesa fra richieste, arresto su 429, contenuti inattesi e immagini malformate',async()=>{
 const waits=[],queries=[];
 const bytes=read(new URL('../assets/icons/vehicles/vehicle-buletti-soltempra.webp',import.meta.url));
 const fake=async(url,args)=>{
   queries.push(url);assert.ok(args.headers['User-Agent'].includes('RobRunAtlante'));
   assert.equal(args.redirect,'error');
   if(url==='limit')return new Response('',{status:429,headers:{'Retry-After':'120'}});
   if(url==='html')return new Response('pagina');
   return new Response(url==='invalid'?'bad':bytes,{headers:{'content-type':'image/webp'}});
 };
 const request=downloader(fake,async n=>waits.push(n));
 assert.deepEqual(await request('image'),bytes);
 assert.deepEqual(await request('image'),bytes);
 assert.deepEqual(queries,['image']);
 await assert.rejects(request('limit'),/120/);
 await assert.rejects(request('html'),/inattesa/);
 await assert.rejects(request('invalid'),/WebP/);
 assert.equal(waits.length,3);assert.ok(waits.every(n=>n>3000));
});
