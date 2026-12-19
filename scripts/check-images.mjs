import {readFileSync as read,existsSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {server} from './server.mjs';
import {browser} from './chromium.mjs';
const root=new URL('../',import.meta.url),get=name=>JSON.parse(read(new URL('data/'+name+'.json',root)));
const meta=get('image-sources'),art=get('art'),records=['items','cargo','vehicles'].flatMap(get);
const groups=new Map();
for(const r of records){
  const row=meta.items[r.id];
  assert.ok(row&&r.name===row.name&&(r.rarity??null)===(row.rarity??null)&&r.type===row.type,r.id);
  if(!art[r.id]){assert.equal(r.status,'Unverified',r.id);continue}
  assert.equal(art[r.id],row.path,r.id);
  assert.match(row.path,/^assets\/icons\/(items|cargo|vehicles)\/[a-z0-9-]+\.(webp|png|jpg)$/);
  const local=new URL(row.path,root);
  const origin=row.acquisition||meta.sources[row.source];
  assert.ok(existsSync(local)&&origin?.date&&origin.conditions&&row.sprite&&row.key,r.id);
  const hash=createHash('sha256').update(read(local)).digest('hex');
  if(row.source==='metaforge')assert.equal(row.acquisition.sha256,hash,r.id);
  if(!groups.has(hash))groups.set(hash,new Set());
  groups.get(hash).add(row.sprite);
}
for(const names of groups.values())assert.equal(names.size,1,[...names].join(' · '));
const live=new Set([...Object.values(art),...Object.values(meta.holiday).map(r=>r.path),...Object.values(meta.extras).map(r=>r.path)]);
const icons=readdirSync(new URL('assets/icons/',root),{recursive:true}).filter(p=>/\.(webp|png|jpe?g)$/i.test(p)).map(p=>'assets/icons/'+p.replaceAll('\\','/'));
for(const path of live)assert.ok(icons.includes(path),path);
const archived=icons.filter(p=>!live.has(p));
for(const path of archived){
 const row=meta.items[path.split('/').pop().split('.')[0]];
 assert.ok(row&&(row.previousPath===path||row.before==='wrong'||(['Car keys','Helicopter keys'].includes(row.type)&&row.path.startsWith('assets/icons/vehicles/'))),path);
}
const markers=Object.values(get('map-icons').icons).map(r=>r.path);
const paths=[...icons,...markers,'assets/rob-run.png','assets/looty-bay.jpg'];
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const base='http://127.0.0.1:'+server.address().port+'/';
const client=await browser(base);
try{
 // Il server permette l'uso delle immagini solo dalla stessa origine della wiki.
 for(let i=0;i<80;i++){
   if(await client.evaluate('location.href==='+JSON.stringify(base)+'&&document.readyState==="complete"').catch(()=>false))break;
   await new Promise(resolve=>setTimeout(resolve,75));
 }
 assert.equal(await client.evaluate('location.href'),base);
 const results=await client.evaluate(`(async()=>{
   const paths=${JSON.stringify(paths)},errors=[],sizes={};
   for(let i=0;i<paths.length;i+=12)await Promise.all(paths.slice(i,i+12).map(async p=>{
     const image=new Image();image.src=${JSON.stringify(base)}+p;
     try{await image.decode();if(!(image.naturalHeight>0&&image.naturalWidth>0))throw Error();sizes[p]=[image.naturalWidth,image.naturalHeight]}catch{errors.push(p)}
   }));
   return {errors,sizes};
 })()`);
 assert.deepEqual(results.errors,[]);
 for(const path of archived){
   const row=meta.items[path.split('/').pop().split('.')[0]];
   if(row.before==='valid')assert.ok(results.sizes[path].every((n,i)=>n<=results.sizes[row.path][i]),path+' '+results.sizes[path]+' → '+results.sizes[row.path]);
 }
 console.log(Object.keys(art).length+'/'+records.length,'associazioni,',paths.length,'file decodificati da Chromium,',groups.size,'contenuti unici nel catalogo,',archived.length,'file storici');
}finally{await client.close();server.close()}
