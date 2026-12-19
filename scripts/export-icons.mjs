import {mkdir,readFile,writeFile,stat} from 'node:fs/promises';
import {readAtlas} from './atlas.mjs';
import {initialize} from './texture.mjs';
import {browser} from './chromium.mjs';
const catalog = JSON.parse(await readFile(new URL('../data/image-sources.json',import.meta.url)));
const root=new URL('../',import.meta.url);
if(!process.argv[2])throw Error('Indicare la cartella StandaloneWindows64 del client.');

const jobs=new Map(),manifest={},spriteIds=new Map();
for(const [id,r] of Object.entries(catalog.items)){
  if(!r.path)continue;
  manifest[id]=r.path;
  if(r.spriteId)spriteIds.set(r.path,r.spriteId);
  if(r.source==='steam-4k')jobs.set(r.path,r.sprite);
}
for(const r of Object.values(catalog.extras))if(r.source==='steam-4k')jobs.set(r.path,r.sprite);
const branchesOnly=process.argv.includes('--branches');
const vendorOnly=process.argv.includes('--vendor')||branchesOnly;
if(vendorOnly)jobs.clear();
if(!branchesOnly)jobs.set('assets/larry.png','Vendor');
if(!vendorOnly||branchesOnly){
  const tree=JSON.parse(await readFile(new URL('data/shipment-layout.json',root)));
  for(const [name,hub] of Object.entries(tree.hubs)){
    if(hub.path!=='assets/shipments/'+name.toLowerCase()+'.png'||!/^[a-z]+$/i.test(name))throw Error('Percorso del ramo non valido');
    jobs.set(hub.path,hub.sprite);
  }
}
const itemOnly=process.argv[3]==='--item';
if(itemOnly){
  const record=catalog.items[process.argv[4]];
  if(record?.source!=='steam-4k'||!jobs.has(record.path))throw Error('Indicare un ID del catalogo con sorgente steam-4k');
  jobs.clear();
  jobs.set(record.path,record.sprite);
}
const buildOnly=process.argv[3]==='--build';
if(buildOnly){
  const build=process.argv[4];
  if(!build||!/^\d+$/.test(build))throw Error('Indicare la build Steam');
  jobs.clear();
  for(const record of Object.values(catalog.items)){
    if(record.source==='steam-4k'&&record.acquisition?.build===build)jobs.set(record.path,record.sprite);
  }
  if(!jobs.size)throw Error('Nessuna immagine per la build indicata');
  console.log(jobs.size,'icone selezionate per la build',build);
}
const client=await browser();
try{
  await client.evaluate('('+initialize.toString()+')()');
  for(const kind of vendorOnly?['4k']:['4k','cars']){
    if(!jobs.size)break;
    const {rects,textures}=readAtlas(process.argv[2],kind);
    const candidates=[...jobs].map(([path,name])=>[path,rects.find(r=>r.name===name&&!r.rotation&&
      (!spriteIds.has(path)||r.spriteId===spriteIds.get(path)))]).filter(([,r])=>r);
    for(const t of textures){
      const selected=candidates.filter(([,r])=>r.texture===t.id);
      if(!selected.length)continue;
      await client.evaluate('window.bytes=new Uint8Array('+t.bytes.length+');true');
      for(let i=0;i<t.bytes.length;i+=1048576){
        const part=t.bytes.subarray(i,i+1048576).toString('base64');
        await client.evaluate('bytes.set(Uint8Array.fromBase64('+JSON.stringify(part)+'),'+i+')');
      }
      await client.evaluate('loadTexture('+t.width+','+t.height+','+(kind==='cars')+')');
      for(const [path,r] of selected){
        const data=await client.evaluate('icon('+JSON.stringify(r)+')');
        const target=new URL(path,root);
        await mkdir(new URL('./',target),{recursive:true});
        await writeFile(target,Buffer.from(data,'base64'));
        jobs.delete(path);
      }
    }
  }
  if(jobs.size)throw Error('Associazioni mancanti '+[...jobs.keys()].join(', '));
  if(buildOnly)console.log('Estrazione completata');
  else if(itemOnly)console.log(process.argv[4],manifest[process.argv[4]]);
  else if(branchesOnly)console.log('Otto illustrazioni di categoria · Shipments');
  else if(vendorOnly)console.log('Larry · Vendor 1003589238975575578');
  else {
  for(const path of new Set(Object.values(manifest)))if(!(await stat(new URL(path,root))).size)throw Error(path);
  await writeFile(new URL('data/art.json',root),JSON.stringify(manifest,null,2)+'\n');
  console.log(Object.keys(manifest).length,'associazioni locali,',new Set(Object.values(manifest)).size,'file e una cassa aggiuntiva');
  }
}finally{await client.close()}

