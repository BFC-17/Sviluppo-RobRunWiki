// Lettura offline per impostazione predefinita. Nessuna scansione di pagine HTML.
import {readFileSync as read,writeFileSync as write,existsSync,renameSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {setTimeout as delay} from 'node:timers/promises';
import {browser} from './chromium.mjs';
const root=new URL('../',import.meta.url);
const file=path=>new URL(path,root),get=k=>JSON.parse(read(file('data/'+k+'.json')));
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const maxBytes=8*1024*1024;
export function selectJobs(candidates,records,art,ledger,variants){
 if(!Array.isArray(candidates))throw Error('Serve un elenco JSON');
 const seen=new Set(),jobs=[];
 for(const c of candidates){
   const item=records.get(c?.id),row=ledger.items[c?.id];
   if(!item||!row||seen.has(c.id)||!/^[a-z0-9-]+$/.test(c.id))throw Error('ID assente o ripetuto');
   seen.add(c.id);
   if(art[c.id]||row.path)continue;
   if(!row.key||row.key!==c.key||!/^[a-zA-Z0-9_]+$/.test(c.key)||
      !['name','type','rarity'].every(k=>c[k]===(item[k]??null)&&c[k]===(row[k]??null))||
      c.variant!==(variants[c.id]??null)||c.category!==item.category)
     throw Error('Identità della variante non confermata · '+c.id);
   if(c.localReuse!==true||typeof c.conditions!=='string'||!c.conditions.trim()||
      !/^https:\/\/metaforge\.app\/api\/rob-run\/[a-zA-Z0-9/_-]+$/.test(c.endpoint)||
      c.url!=='https://static.metaforge.app/rob-run/items/'+c.key+'.webp')
     throw Error('Autorizzazione, provenienza o URL assenti · '+c.id);
   jobs.push({...c,path:'assets/icons/'+item.category+'/'+c.id+'.webp'});
 }
 return jobs;
}
// Un solo flusso. Il primo 429 interrompe la coda, anche se manca Retry-After.
export function downloader(request=fetch,sleep=delay){
 const cache=new Map();
 let used=false;
 return async url=>{
   if(cache.has(url))return cache.get(url);
   if(used)await sleep(3150);
   used=true;
   const res=await request(url,{headers:{'User-Agent':'RobRunAtlante/1.0 (local wiki, non-commercial)',Accept:'image/webp'},redirect:'error',signal:AbortSignal.timeout(30000)});
   if(res.status===429)throw Error('Limite raggiunto. Riprovare dopo '+(res.headers.get('Retry-After')||'almeno 60 secondi'));
   if(!res.ok||res.headers.get('content-type')?.split(';')[0]!=='image/webp'||Number(res.headers.get('content-length'))>maxBytes)throw Error('Risposta inattesa · '+res.status);
   const chunks=[];let size=0;
   for await(const part of res.body){
     size+=part.length;if(size>maxBytes)throw Error('File troppo grande');
     chunks.push(part);
   }
   const bytes=Buffer.concat(chunks);
   if(bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP'||bytes.readUInt32LE(4)!==size-8)throw Error('WebP non valido');
   cache.set(url,bytes);
   return bytes;
 };
}
function saveJSON(key,json){
 const target=file('data/'+key+'.json'),tmp=file('data/'+key+'.json.new');
 write(tmp,json+'\n',{flag:'wx'});renameSync(tmp,target);
}
async function run(){
 const art=get('art'),ledger=get('image-sources'),variants=get('item-variants');
 const records=new Map(['items','cargo','vehicles'].flatMap(category=>get(category).map(i=>[i.id,{...i,category}])));
 const missing=[...records.keys()].filter(id=>!art[id]||!existsSync(file(art[id])));
 console.log(missing.length+' immagini assenti su '+records.size);
 for(const id of missing)console.log(id,ledger.items[id]?.key||'ID sorgente da verificare');
 const manifest=process.argv.slice(2).find(a=>a.startsWith('--manifest='));
 if(!manifest)return;
 const jobs=selectJobs(JSON.parse(read(manifest.slice(11))),records,art,ledger,variants);
 console.log('Candidati verificati',jobs.map(j=>j.id));
 if(!jobs.length||!process.argv.includes('--apply'))return;
 if(process.env.RR_TEST_SINGLE_PROCESS==='1')throw Error('Usare Chromium con isolamento standard per i file remoti.');
 const contents=new Map(),assets=new Map();
 for(const path of new Set(Object.values(art))){
   const entry=Object.values(ledger.items).find(r=>r.path===path);
   contents.set(hash(read(file(path))),{path,sprite:entry.sprite});
 }
 const download=downloader(),client=await browser();
 try{
   for(const j of jobs){
     const bytes=await download(j.url),sha256=hash(bytes),row=ledger.items[j.id];
     const ok=await client.evaluate('(async()=>{const image=new Image();image.src="data:image/webp;base64,'+bytes.toString('base64')+'";await image.decode();return image.naturalWidth>0&&image.naturalHeight>0})()');
     if(!ok)throw Error('Decodifica non riuscita · '+j.id);
     const duplicate=contents.get(sha256),sprite=row.sprite||j.key;
     if(duplicate&&duplicate.sprite!==sprite)throw Error('Duplicato fra sprite differenti · '+j.id);
     const path=duplicate?.path||j.path;
     if(!duplicate){
       if(existsSync(file(path))&&hash(read(file(path)))!==sha256)throw Error('Risorsa già presente · '+path);
       assets.set(path,bytes);
       contents.set(sha256,{path,sprite});
     }
     art[j.id]=path;
     const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Rome'}).format(new Date());
     ledger.reviewed=date;
     Object.assign(row,{source:'metaforge',sprite,path,acquisition:{date,url:j.url,endpoint:j.endpoint,conditions:j.conditions,sha256}});
   }
 }finally{await client.close()}
 for(const [path,bytes] of assets)if(!existsSync(file(path)))write(file(path),bytes,{flag:'wx'});
 const {items,...header}=ledger;
 const prefix=JSON.stringify(header,null,2).slice(0,-2);
 saveJSON('image-sources',prefix+',\n  "items": {\n'+Object.entries(items).map(([id,row])=>'    '+JSON.stringify(id)+': '+JSON.stringify(row)).join(',\n')+'\n  }\n}');
 saveJSON('art',JSON.stringify(art,null,2));
 await import('./image-coverage.mjs');
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))await run();
