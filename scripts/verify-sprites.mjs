// Verifica gli ID tramite i riferimenti Sprite del client Steam, senza stimare dal nome del file.
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {readBundle} from './unity-bundle.mjs';
import {objects,readAtlas} from './atlas.mjs';
const dir=process.argv[2];
if(!dir)throw Error('Indicare la cartella StandaloneWindows64 del client.');
const get=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)));
const {items:catalog,extras}=get('image-sources');
const pack=name=>{
 const file=join(dir,name),header=readBundle(file,64);
 return objects(readBundle(file,Number(header.readBigUInt64BE(24))));
};
const word=(d,p)=>d.toString('utf8',p+4,p+4+d.readUInt32LE(p));
const sprites=new Map(pack('space-global_assets_all.bundle').filter(o=>o.type===213).map(o=>[o.id,word(o.data,0)]));
const configs=pack('scriptableobjects_assets_all.bundle');
const config=name=>configs.find(r=>r.type===114&&r.data.length>32&&word(r.data,28)===name).data;
const text=readBundle(join(dir,readdirSync(dir).find(f=>f.startsWith('localization-string-tables-english'))));
const words=new Map();
for(let p=0;p+12<text.length;p+=4){
 const n=text.readUInt32LE(p+8);
 if(n>0&&n<=250)words.set(text.readBigUInt64LE(p),word(text,p+8));
}
const refs=new Map();
const inventory=config('InventoryItemViewDescriptions');
for(let at=0;at+12<=inventory.length;at+=4){
 if(inventory.readUInt32LE(at)!==6)continue;
 const sprite=sprites.get(inventory.readBigInt64LE(at+4));
 if(!sprite)continue;
 for(let j=at-8;j>=Math.max(0,at-76);j-=4){
   const n=inventory.readUInt32LE(j);
   if(!n||Math.ceil(n/4)*4!==at-j-4)continue;
   const key=word(inventory,j);
   if(!/^[a-zA-Z0-9_]+$/.test(key))continue;
   const guid=inventory.indexOf('GUID:',at+12);
   refs.set(key,{sprite,name:words.get(inventory.readBigUInt64LE(guid+40)),spriteId:String(inventory.readBigInt64LE(at+4))});
 }
}
function spriteLinks(d,ids=false){
 const result=[];
 for(let p=0;p+12<=d.length;p+=4){
   if(d.readUInt32LE(p)===6&&sprites.has(d.readBigInt64LE(p+4)))result.push(ids?String(d.readBigInt64LE(p+4)):sprites.get(d.readBigInt64LE(p+4)));
 }
 return result;
}
const cargo=config('CargoViewDescriptions');
for(let p=60,j=0;j<cargo.readUInt32LE(56);j++){
 const key=word(cargo,p);p+=4+Math.ceil(cargo.readUInt32LE(p)/4)*4;
 const record=configs.find(v=>v.id===cargo.readBigInt64LE(p+4));
 assert.ok(record,key);
 refs.set(key,{sprite:spriteLinks(record.data)[0],spriteId:spriteLinks(record.data,true)[0]});
 // La build natalizia aggiunge 20 byte dopo il riferimento alla configurazione.
 p+=cargo.readUInt32LE(88)===0?32:12;
}
const cars=config('CarSkinViewDescriptions');
const police=spriteLinks(cars);
for(const [i,key] of ['police_car_1','police_longhorn_wild_1','police_longhorn_outrider_1'].entries()){
 assert.ok(cars.includes(key));refs.set(key,{sprite:police[i]});
}
const carSkin='fukurou_spark_8';
assert.ok(cars.includes(carSkin)&&readAtlas(dir,'cars').rects.some(c=>c.name===carSkin));
refs.set(carSkin,{sprite:carSkin});
let valid=0,placeholders=0;
for(const [id,r] of Object.entries(catalog)){
 if(r.source==='unverified'){
   const p=r.placeholder;
   const ref=refs.get(p.key);
   assert.deepEqual([ref?.sprite,ref?.name],[p.sprite,p.name],'Riesaminare lo sprite di '+id);
   placeholders++;continue;
 }
 if(r.source==='metaforge'||r.key==='cargo_statue')continue;
 const record=refs.get(r.key);
 assert.equal(record?.sprite,r.sprite,id);
 if(r.spriteId)assert.equal(record.spriteId,r.spriteId,id);
 if(record.name)assert.equal(record.name,r.name,id);
 valid++;
}
for(const set of get('collections')){
 const match=Object.values(extras).find(r=>r.sets.includes(set.id))||catalog[set.crate];
 assert.equal(match.sprite,refs.get('collection_reward_cargo_'+(Number(set.id.slice(4))-1))?.sprite,set.id);
}
console.log('34 casse delle Collection,',valid,'sprite corrispondenti e',placeholders,'segnaposto tecnici confermati. La statua è scelta manualmente.');
