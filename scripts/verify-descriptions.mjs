// Lettura delle tabelle locali. La build effettiva è verificata da audit-stats.mjs.
import fs from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {readBundle} from './unity-bundle.mjs';
import {objects} from './atlas.mjs';
const dir=process.argv[2];
if(!dir)throw Error('Indicare la cartella StandaloneWindows64 di ROB RUN.');
const get=f=>JSON.parse(fs.readFileSync(new URL('../data/'+f+'.json',import.meta.url)));
const items=get('items'),cargo=get('cargo'),vehicles=get('vehicles'),all=[...items,...cargo,...vehicles];
const keys={...get('icons'),...get('icon-references')};
const shared=readBundle(join(dir,'localization-assets-shared_assets_all.bundle'));
const eng=readBundle(join(dir,fs.readdirSync(dir).find(f=>f.startsWith('localization-string-tables-english'))));
const token=(buf,at)=>buf.toString('hex',at,at+8);
const words=new Map(),dict={};
for(const {0:k,index:i} of shared.toString('latin1').matchAll(/[a-zA-Z0-9_]+/g)){
 if(i>=12&&shared.readUInt32LE(i-4)===k.length)words.set(token(shared,i-12),k);
}
for(let i=0;i<eng.length-12;i+=4){
 const k=words.get(token(eng,i)),size=eng.readUInt32LE(i+8);
 if(k&&size>0&&size<800)dict[k]=eng.toString('utf8',i+12,i+12+size);
}
const sc=join(dir,'scriptableobjects_assets_all.bundle');
const so=objects(readBundle(sc,Number(readBundle(sc,64).readBigUInt64BE(24))));
const word=(d,p=0)=>d.toString('utf8',p+4,p+4+d.readUInt32LE(p));
const zones=so.find(o=>o.type===114&&word(o.data,28)==='DamageZoneEffectViewDescriptions').data;
const effects=get('christmas').effects;
assert.equal(zones.readUInt32LE(64),new Set(effects).size);
for(const effect of effects){
 const start=zones.indexOf(Buffer.from(effect+'\0'));
 assert.ok(start>=4&&word(zones,start-4)===effect,effect);
}
const inv=so.find(o=>o.type===114&&word(o.data,28)==='InventoryItemViewDescriptions').data;
// Le chiavi delle icone identificano anche sprite condivisi. Le eccezioni risolvono
// gli ID di inventario indipendentemente dallo sprite, verificando il nome del client.
const shipments=get('shipments');
const lookup={...Object.fromEntries(shipments.map(i=>[i.id,i.gameKey])),...keys,
 'happy-forester-bottle-uncommon':'alcohol_4','krystal-light-bottle-epic':'alcohol_2',
 'cheap-car-stereo-uncommon':'car_device_2','dashcam-epic':'car_device_3','car-stereo-epic':'car_device_4','premium-dashcam-legendary':'car_device_5',
 'gyroscope-uncommon':'weapon_trinket_1','modern-compass-uncommon':'weapon_trinket_4','tactical-sensor-uncommon':'weapon_trinket_5',
 'lm-249-mk2-exotic':'lmg_m2','lost-wallet-uncommon':'wallet_1','parcel-uncommon':'package_1',
 'lab-table-uncommon':'cargo_workbench_lab_table_1','quality-refrigerant-legendary':'cargo_charge_workbench_upgrade_refrigerant_1',
 'locksmith-tools-uncommon':'cargo_workbench_toolbox_1','cargo-saw-epic':'cargo_workbench_circular_saw_1',
 'plasma-cargo-cutter-legendary':'cargo_workbench_plasma_cutter_1','bench-vise-legendary':'cargo_workbench_slot_1',
 'bolt-cutter-uncommon':'bolt_cutter','bolt-cutter-legendary':'super_bolt_cutter','cargo-sheet-legendary-2':'cargo_manifest_3_cumulative',
 'chips-uncommon':'roulette_chip_5','chips-epic':'roulette_chip_25','chips-legendary':'roulette_chip_50','chips-exotic':'roulette_chip_100',
 'vehicle-fukurou-spark':'car_fukurou_spark','vehicle-buletti-soltempra':'buletti_soltempra'};
const cv=so.find(o=>o.type===114&&word(o.data,28)==='CargoViewDescriptions').data;
function offset(buf,id){
 const bytes=Buffer.from(id);
 let at=-1;
 while((at=buf.indexOf(bytes,at+1))!==-1){
   if(at>=4&&at%4===0&&buf.readUInt32LE(at-4)===bytes.length)return at+Math.ceil(bytes.length/4)*4;
 }
}
for(const skin of get('christmas').singles)assert.equal(dict[skin.keys[0]],skin.name);
for(const key of ['clan_rank_collect_taxes','dead_by_fire_description','settings_other_limit_fps_in_background_tooltip','repost_reason_exploiting','ban_reason_exploiting','chat_user_not_in_region_error'])assert.ok(dict[key],key);
assert.match(dict.settings_other_limit_fps_in_background_tooltip,/15 FPS/);
for(const pack of get('christmas').packs){
 assert.equal(dict[pack.key],pack.name.toUpperCase());
 for(const skin of pack.skins)for(const key of skin.keys)assert.equal(dict[key],skin.name,key);
}
// Controllo inverso. Partire anche dal client evita di perdere nuove chiavi
// quando il nome o lo sprite sono condivisi da più varianti.
const sourceItems=get('image-sources').items;
const inventoryKeys=new Set(),actions=new Set();
for(let i=68;i<inv.length-136;i+=4){
 const len=inv.readUInt32LE(i);
 if(!len||len>100)continue;
 const key=word(inv,i);
 if(!/^[a-zA-Z0-9_]+$/.test(key))continue;
 const start=i+4+4*Math.ceil(len/4);
 const at=[start,start+32].find(p=>words.has(token(inv,p+60))&&words.has(token(inv,p+128)));
 if(!at)continue;
 inventoryKeys.add(key);
 if(dict[words.get(token(inv,at+208))]==='Open')actions.add(key);
}
assert.equal(inventoryKeys.size,inv.readUInt32LE(64));
assert.deepEqual(inventoryKeys,new Set(items.map(i=>lookup[i.id]||sourceItems[i.id].placeholder?.key||i.name)));
assert.deepEqual(actions,new Set(items.filter(r=>r.openInInventory).map(i=>i.gameKey)));
const cargoKeys=new Set();
for(let p=60,j=0;j<cv.readUInt32LE(56);j++){
 const key=word(cv,p);
 cargoKeys.add(key);
 p+=4+4*Math.ceil(key.length/4)+32;
}
const expectedCargo=cargo.filter(i=>i.type!=='Collection'&&i.id!=='cargo-golden-statue-legendary').map(i=>lookup[i.id]);
for(const set of get('collections'))expectedCargo.push('collection_reward_cargo_'+(Number(set.id.slice(4))-1));
for(const n of [1,2,3,4])expectedCargo.push('cargo_statue_'+n);
assert.equal(cargoKeys.size,cv.readUInt32LE(56));
assert.deepEqual(cargoKeys,new Set(expectedCargo));
console.log(inventoryKeys.size,'chiavi inventario,',actions.size,'azioni Open,',cargoKeys.size,'configurazioni Cargo');
const records={},entries={};let fail=[];
for(const i of all){
 const code=lookup[i.id]||i.name;
 if(i.steamBuild||i.reviewBuild)assert.equal(code,i.gameKey,i.id);
 let label,desc;
 if(i.id==='cargo-golden-statue-legendary'){
   for(const variant of [1,2,3,4]){
     const at=offset(cv,'cargo_statue_'+variant);
     const config=so.find(o=>o.id===cv.readBigInt64LE(at+4)).data;
     label=words.get(token(config,config.length-168));
     desc=words.get(token(config,config.length-100));
     assert.equal(desc,'cargo_statue_description');
   }
 }else if(cargo.includes(i)){
   const at=offset(cv,code);
   const config=at&&so.find(o=>o.id===cv.readBigInt64LE(at+4))?.data;
   if(config){
     label=words.get(token(config,config.length-168));
     desc=words.get(token(config,config.length-100));
   }
 }else if(vehicles.includes(i)){
   label=code==='car_fukurou_spark'?code:code+'_name';desc=code+'_description';
 }else{
   // Alcune voci hanno riferimenti grafici aggiuntivi prima del nome.
   const start=offset(inv,code);
   const at=start&&[start,start+32].find(p=>words.has(token(inv,p+60))&&words.has(token(inv,p+128)));
   if(at){
     label=words.get(token(inv,at+60));
     desc=words.get(token(inv,at+128));
     if(i.openInInventory){
       const action=words.get(token(inv,at+208));
       assert.equal(action,code==='package_1'?'consumable_package_use_name':'consumable_'+code+'_use_name',code);
       assert.equal(dict[action],'Open');
     }
   }
 }
 const en=dict[desc]?.replace(/<[^>]+>/g,'').replaceAll('\\n','\n').trim();
 if(i.openAt){
   assert.equal(i.openAt,get('workbench').station);
   assert.ok(get('workbench').cargo.includes(i.id));
   assert.match(en,/opened at a Cargo Workbench/i);
 }
 if(dict[label]!==i.name&&i.status!=='Unverified')throw Error('Nome '+i.id+' '+dict[label]);
 if(!en||!(/_description(?:_\d+)?$/.test(desc)||desc==='vinyl_1_desription')||!dict[label]||i.status==='Unverified'){
    fail.push([i.id,code,dict[label],desc]);continue
 }
 entries[desc]=en;records[i.id]=desc;
}

const path=new URL('../data/descriptions.json',import.meta.url);
const catalog=JSON.parse(fs.readFileSync(path));
assert.deepEqual(fail.map(r=>r[0]),items.filter(i=>i.status==='Unverified').map(i=>i.id));
assert.deepEqual(catalog.records,records);
assert.deepEqual(Object.keys(catalog.entries).sort(),Object.keys(entries).sort());
for(const [key,en] of Object.entries(entries)){
 assert.equal(catalog.entries[key].en,en,key);
 assert.ok(catalog.entries[key].it?.trim(),key);
}
console.log(Object.keys(entries).length,'testi inglesi confrontati con Steam,',Object.keys(records).length,'schede verificate,',fail.length,'record tecnici esclusi.');
for(const [key,text] of Object.entries(catalog.characteristics)){
 assert.equal(text.en,dict[key],key);
 assert.ok(text.it?.trim(),key);
}
console.log(Object.keys(catalog.characteristics).length,'etichette delle caratteristiche verificate nella localizzazione en-US.');

// La presenza di un'etichetta è un segnale per riesaminare il flag, non la
// prova di un calcolo sul server. Escludere le impostazioni grafiche skin_weights.
const weightKeys=[...words.values()].filter(k=>/^(?:stat|inventory|item|tooltip|characteristic)_.*(?:weight|encumbrance)/i.test(k));
assert.deepEqual(weightKeys,[],'Ricontrollare itemWeight su questa build');
assert.equal(dict.stat_slot_count,'Inventory Slots');
console.log('Chiavi di inventario · slot presenti, nessuna etichetta specifica Weight o Encumbrance.');
