// Registro locale per ID. Le conferme del client sono vincolate ai valori
// esaminati. Una modifica richiede una nuova lettura, anche a parità di nome.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
import {vehicleSummary,stockBars} from '../src/vehicle-model.js';
import {mapAreas} from '../src/map-model.js';
import {features} from '../src/features.js';

const read=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)));
const tables=['items','vehicles','cargo','collections','locations'];
const db=Object.fromEntries([...tables,'christmas','maps','cartography','districts','settlements','vendors','tuning','barter','rules','comparison','shipments','weapon-details','vehicle-reference','recipes','workbench','module-effects','descriptions','collection-loot','image-sources','item-variants','shipment-layout'].map(k=>[k,read(k)]));
const records=[],ids=new Set(),counts=new Map(),keys=new Set();
const {rules,comparison,descriptions,cartography,workbench}=db;
const ref=db['vehicle-reference'],loot=db['collection-loot'];
const snapshot=rules.build+' · '+rules.snapshot;
const client='Steam '+ref.inventoryReview.clientBuild;
const current='Steam '+descriptions.build;
const unknown='Non verificato',absent='Non disponibile',confirmed='Confermato',suspended='Non ancora implementato o sospeso';
const reviewed=date=>'Versione non dichiarata · controllo '+date;
function add(id,field,value,file,status=value==null?absent:unknown,build=snapshot){
 assert.ok(id&&field&&file&&build);
 assert.notEqual(value,undefined,id+' · '+field);
 const key=JSON.stringify([id,field]);
 assert.ok(!keys.has(key),'Chiave ripetuta '+key);
 keys.add(key);
 const row=[id,field,JSON.stringify(value),status,build,file];
 records.push(row);
 counts.set(row[3],1+(counts.get(row[3])||0));
}
function steam(id,field,value,proof){
 assert.ok(value!=null,id+' · '+field);
 const latest=proof.endsWith('/ verify-client')||['decorazioni città','effetti zona','nomi cosmetici'].includes(field)||field.startsWith('ricerca · ')||['world · coordinate X/Z','world v1 · coordinate X/Z','insediamenti per distretto','utilizzo · serratura X/Z','nome','descrizione','sprite','etichetta inglese','gameKey','openInInventory','openAt'].includes(field);
 add(id,field,value,proof,confirmed,latest?current:client);
}
const patch='https://robrunstatus.com/patch-notes/update-2026-12-18';
const itemGuide='https://robrundb.com/guide/december-18-2026-update';
const priceReference={
 'small-gift':'https://robrundb.com/items/small-gift',
 'medium-gift':'https://robrun.city/items/medium-gift',
 'large-gift':'https://robrun.city/items/large-gift',
 'poker-case':'https://robrunstash.pages.dev/items/poker_case_1/',
 'police-case':'https://robrundb.com/items/police-case',
 'u-pax-parcel':'https://robrunstash.pages.dev/items/package_2/',
 'jewelry-box':'https://robrunstash.pages.dev/fr/items/doll_3/ · confronto Boîte à bijoux',
 'barbed-wire':'https://robrunstash.pages.dev/es/items/barbed_wire_1/',
 'electrified-barbed-wire':'https://robrun.city/items/electrified-barbed-wire'
};
for(const item of db.items.filter(r=>r.gameKey?.startsWith('doll_')))priceReference[item.id]='https://robrundb.com/items/robber-matryoshka';
const wireIds=['barbed-wire','electrified-barbed-wire'];
assert.equal(db.christmas.build,descriptions.build);
assert.equal(db.christmas.secondary,patch);
steam('Christmas Update','decorazioni città',db.christmas.decorations,'verify-key-map / city');
steam('Christmas Update','effetti zona',db.christmas.effects,'verify-descriptions / DamageZoneEffectViewDescriptions');
for(const field of ['eviction','movement','raid','decorativeVehicles'])add('Christmas Update',field,db.christmas[field],patch,unknown,db.christmas.snapshot);
add(db.christmas.revaluation.id,'valori precedenti',db.christmas.revaluation,'items / snapshot 27322087',unknown,snapshot);
for(const skin of db.christmas.singles){
 steam(skin.id,'nomi cosmetici',[skin.keys,skin.name],'verify-descriptions');
 add(skin.id,'prezzo in monete',skin.price,'https://robfun.ru/en/updates/holiday-2026/',unknown,'2026-12-20');
}
const {timing}=read('raid');
for(const k of ['decoderSeconds','blockMinutes','extendMinutes','repairSeconds'])add('Raid',k,timing[k],timing.sources.join(' / '),unknown,timing.reviewed);
for(const pack of db.christmas.packs){
 steam(pack.id,'nomi cosmetici',[pack.key,pack.name],'verify-descriptions');
 add(pack.id,'prezzo in monete',pack.price,patch,unknown,db.christmas.snapshot);
 add(pack.id,'contenuti',pack.skins.map(s=>s.id),patch,unknown,db.christmas.snapshot);
 for(const skin of pack.skins)steam(skin.id,'nomi cosmetici',[skin.keys,skin.name],'verify-descriptions');
}
for(const table of tables){
 for(const r of db[table]){
   if(ids.has(r.id))throw Error(r.id);
   ids.add(r.id);
   if(r.steamBuild||r.reviewBuild){
     assert.equal(r.steamBuild||r.reviewBuild,descriptions.build);
     for(const field of ['gameKey','openInInventory','openAt'])if(Object.hasOwn(r,field))steam(r.id,field,r[field],'verify-descriptions');
   }
   const detail=db['weapon-details'][r.id];
   const fields={...r.stats,...detail?.stats};
   for(const [k,v] of Object.entries(fields)){
     if(r.id==="vehicle-longhorn-guard"&&k==="Posti"){
       assert.equal(v,2);
       add(r.id,k,v,"christmas-update-objective.md §25 / police_car_name",confirmed,"Christmas Update · 27506826");
       continue;
     }
     add(r.id,k,v,Object.hasOwn(r.stats||{},k)?table:'weapon-details / '+detail.url);
   }
   if(table==='vehicles')for(const [k,v] of Object.entries(vehicleSummary(db,r))){
     if(fields[k]===v)continue;
     if(stockBars.includes(k))steam(r.id,'scheda · '+k,v,'vehicle-reference / verify-client');
     else add(r.id,'scheda · '+k,v,'vehicle-reference / vehicleSummary',unknown,'Vedi stockReview e drivingReview');
   }
   for(const key of ['type','rarity','list','base','stack','size','price','unlock','unlockTotal','capacity','maxCapacity','serviceCapacity','prerequisite','tier','rental','seizure','openTime','slot','requirements','crate','sourceTotal','nodes','containers','items','loot','advantage','limitation']){
     if(!Object.hasOwn(r,key))continue;
     if((key==='stack'&&(r.steamBuild||r.id==='electronic-fuse-exotic'))||(key==='list'&&wireIds.includes(r.id))){
       add(r.id,key,r[key],'https://robrun.kulink.app/wiki/items/'+r.gameKey+'/',unknown,'2026-12-20');
     }
     else if(r.id==='electronic-fuse-exotic')add(r.id,key,r[key],'https://robrun.info/en/items/defense_module_4/ / https://robrun.pro/en/items/defense_module_4',undefined,r.reviewed);
     else if(r.id===db.christmas.revaluation.id&&['list','base'].includes(key))add(r.id,key,r[key],key==='list'?patch:'https://robrunstash.pages.dev/',unknown,db.christmas.snapshot);
     else if(r.steamBuild&&key==="rarity")add(r.id,key,r[key],wireIds.includes(r.id)?"proprietario / Shipments 0.7.4.4084":patch,wireIds.includes(r.id)?confirmed:unknown,"2026-12-18");
     else if(r.steamBuild&&table==='items'&&(key==='base'||key==='size')){
       const source=key==='size'&&!wireIds.includes(r.id)?itemGuide:priceReference[r.id];
       assert.ok(source,r.id);
       add(r.id,key,r[key],source,unknown,db.christmas.snapshot);
     }
     else if(key==='seizure'&&r.gameKey?.startsWith('cargo_newyear'))add(r.id,key,r[key],itemGuide,unknown,db.christmas.snapshot);
     else if(r.steamBuild&&r[key]!=null&&["unlock","list","base","seizure","openTime"].includes(key))add(r.id,key,r[key],patch,unknown,"2026-12-18");
     else add(r.id,key,r[key],table,undefined,r.steamBuild?current:snapshot);
   }
   for(const offer of r.offers||[])add(r.id,'offerta · '+offer.vendor,offer.price,r.steamBuild?patch:table+' / vendors',undefined,r.steamBuild?'2026-12-18':snapshot);
   if(table==='cargo'){
     const slots=r.cargoSlots??rules.cargoSlots;
     add(r.id,'cargoSlots',slots,'rules / proprietario',slots===1?confirmed:unknown,'2026-12-18');
   }
   if(descriptions.records[r.id]){
     steam(r.id,'nome',r.name,'verify-descriptions');
     steam(r.id,'descrizione',descriptions.records[r.id],'descriptions / verify-descriptions / verify-ru');
   }else if(r.status==='Unverified')add(r.id,'descrizione specifica',null,'verify-descriptions',absent,client);
   if(db['item-variants'][r.id])add(r.id,'variante',db['item-variants'][r.id],'item-variants / SOURCES.md');
   const image=db['image-sources'].items[r.id];
   if(image){
     if(image.source==='unverified')add(r.id,'sprite',null,'image-sources / verify-sprites',absent,client);
     else if(image.source==='metaforge'&&!image.acquisition?.previousSource)add(r.id,'sprite',image.sprite,'image-sources / '+image.source,unknown,reviewed(db['image-sources'].reviewed));
     else steam(r.id,'sprite',[image.key,image.sprite],'image-sources / verify-sprites');
   }
 }
}
for(const [id,level] of Object.entries(descriptions.notoriety))add(id,'soglia Notoriety',level,descriptions.notorietySource,unknown,reviewed(descriptions.reviewed));
for(const [key,text] of Object.entries(descriptions.characteristics))steam(key,'etichetta inglese',text.en,'descriptions / verify-descriptions');
for(const [id,points] of Object.entries(comparison.curves)){
 assert.ok(ids.has(id)&&comparison.curveReview.byId[id],id);
 for(const [m,v] of points)add(id,'curva · '+m+' m',v,'comparison.curveReview.byId',unknown,reviewed(comparison.curveReview.reviewed));
 add(id,'limiti',comparison.plateaus[id],'comparison.plateaus');
}
for(const [id,series] of Object.entries(comparison.measurements)){
 add(id,'campioni facoltativi · passo 25 m',series,comparison.sampleSource,unknown,'Versione non dichiarata · stime dei giocatori');
}
for(const [id,model] of Object.entries(comparison.comparisonModel)){
 add(id,'simulazione facoltativa',model,comparison.source,unknown,reviewed(comparison.reviewed));
 add(id,'regola del server',comparison.serverRules[id]??null,'comparison.serverRules',comparison.serverRules[id]==null?absent:unknown,reviewed(comparison.reviewed));
}
for(const [kind,id] of Object.entries(comparison.ammo))add(id,'famiglia',kind,'comparison.ammo');
for(const n of db.shipments){
 for(const k of ['parent','tier','jail','cost','full'])if(n[k]!=null)add(n.id,'ricerca · '+k,n[k],wireIds.includes(n.id)?patch+' / Shipments 0.7.4.4084':'shipments',undefined,wireIds.includes(n.id)?'2026-12-18':snapshot);
 // Solo le radici hanno una corrispondenza diretta e univoca con il ramo del client.
 if(n.available&&n.parent===null)steam(n.id,'ricerca · category',n.category,'shipments / verify-client / KeyboardMouseVendorTree');
 else add(n.id,'ricerca · category',n.category,'shipments');
 add(n.id,'ricerca · nel grafo attivo',n.available,'shipments / verify-client',n.available?confirmed:suspended,current);
 if(n.available)steam(n.id,'ricerca · scostamenti',[n.gameKey,...db['shipment-layout'].positions[n.gameKey].slice(2)],'shipment-layout / verify-client');
}
for(const r of db.recipes)for(const k of ['capacity','time','yield','room','inputs','outputs','mods'])add(r.station,r.id+' · '+k,r[k]??null,'recipes');
for(const [k,v] of Object.entries(rules.production))add('production',k,v,'rules.production / SOURCES.md');
for(const [k,v] of Object.entries(db['module-effects'])){
 if(k==='wireFences')add('modules',k,v,'https://robrunguide.app/en-US/news/christmas-update',unknown,db.christmas.snapshot);
 else if(k==='wire')for(const [id,value] of Object.entries(v))add(id,k,value,patch,unknown,'2026-12-18');
 else if(['desk','crypto','unavailableReduction'].includes(k))add('modules',k,v,'module-effects');
 else for(const [id,value] of Object.entries(v))add(id,k,value,'module-effects');
}
for(const k of ['inventoryColumns','nextLevelPoints','collectionSetup','levels','slots'])add('rules',k,rules[k],'rules');
for(const [k,v] of Object.entries(rules.modifiers))add('notoriety',k,v,'rules.modifiers');
add(workbench.station,'slot di base',workbench.baseSlots,'workbench');
for(const upgrade of workbench.upgrades)add(upgrade.id,'modulo Cargo',upgrade,'workbench');
for(const id of workbench.cargo){
 const cargo=db.cargo.find(c=>c.id===id);
 if(cargo.openAt)assert.equal(cargo.openAt,workbench.station);
 else add(id,'apribile al banco',workbench.station,'workbench');
}
add(workbench.unavailable,'ottenibile',false,'workbench',suspended);
for(const key of ['Peso',...features.unavailableStats])add('flags',key,null,'src/features.js',key==='Peso'?unknown:absent,client);
add('Mixed','livello iniziale precedente',4,'SOURCES.md','Obsoleto','Prima del 10 dicembre 2026');
add('Mixed','livello iniziale in solitaria',5,'https://store.steampowered.com/news/app/4262460/view/717924069889016062',confirmed,'Annuncio 2026-12-10');
add('Mixed','agenti',4,'https://steamcommunity.com/games/4262460/announcements',confirmed,'Hotfix 2026-12-11');

for(const vendor of db.vendors)add(vendor.id,'punti vendita',vendor.places,'vendors / '+vendor.source);
for(const trade of db.barter)add(trade.gameKey,'scambio',[trade.give,trade.receive],trade.source||'barter / revision-sources',unknown,trade.reviewed?'Christmas Update · 2026-12-18':snapshot);
for(const [id,{slug,group,base}] of Object.entries(loot.items)){
 const source=rules.sources.collectionLoot+slug;
 add(id,'bottino · gruppi e punti',loot.groups[group],source,unknown,reviewed(loot.reviewed));
 add(id,'bottino · valore di riferimento',base,source,unknown,reviewed(loot.reviewed));
}
for(const profile of db.tuning){
 const {vehicle,parts,url}=profile;
 for(const k of ['base','trunkSlots','rackSlots'])add(vehicle,'configuratore · '+k,profile[k],url);
 for(const part of parts){
   const label='modulo · '+part.item;
   // Il client prova la famiglia del pezzo, non il suo montaggio su ogni auto.
   add(vehicle,label,[part.delta,part.price],url);
   if(!['Bagagliaio','Portacarichi'].includes(part.family))steam(vehicle,label+' · famiglia',part.family,'tuning / verify-client');
   else add(vehicle,label+' · famiglia',part.family,url);
 }
}
for(const [key,v] of Object.entries(ref.slotIds))steam('slot-auto',key,v,'vehicle-reference / verify-client');
for(const [id,data] of Object.entries({...ref.driving,...ref.flight})){
 for(const [key,value] of Object.entries(data)){
   if(['bars','view','url','handlingKey','tireKey','wheelsKey','physicsKey','engineKey'].includes(key))continue;
   if(key==='cardDrive'&&db.tuning.some(p=>p.vehicle===id))steam(id,key,value,'vehicle-reference / verify-client');
   else add(id,'profilo · '+key,value,data.url||'vehicle-reference / flight',unknown,ref.driving[id]?reviewed(ref.drivingReview.upgradeReview.reviewed):snapshot);
 }
}
for(const [id,series] of Object.entries(ref.speed))add(id,'serie velocità',series,ref.source,unknown,reviewed(ref.reviewed));
add('districts','bonus per livello',db.districts.contrabandBonusByTier,'districts');
steam('districts','insediamenti per distretto',db.districts.settlementsPerDistrict,'export-settlements');
db.districts.districts.forEach((d,i)=>add('district-'+i,'livello',d.tier,'districts'));
db.byId=new Map(tables.flatMap(t=>db[t]).map(r=>[r.id,r]));
for(const area of mapAreas(db)){
 for(const point of area.points){
   if(area.id==='world')steam(point.id,'world · coordinate X/Z',point.position,'verify-world / export-settlements');
   else add(point.id,area.id+' · coordinate X/Z',point.position,'cartography / maps',unknown,'Steam '+cartography.build+' · '+cartography.reviewed);
   for(const k of ['itemIds','connections','groups'])if(point[k]?.length)add(point.id,area.id+' · '+k,point[k],'maps / cartography',unknown,reviewed(cartography.reviewed));
 }
}
for(const p of mapAreas(db,'v1').find(a=>a.id==='world').points){
 if(p.district)steam(p.id,'world v1 · coordinate X/Z',p.position,'verify-world / export-settlements');
}
for(const [id,use] of Object.entries(cartography.keyUses)){
 add(id,'utilizzo · edificio',[use.pin,use.target],'cartography / SOURCES.md',unknown,reviewed(cartography.reviewed));
 if(use.lock)steam(id,'utilizzo · serratura X/Z',use.lock,'cartography / verify-key-map');
 else add(id,'utilizzo · serratura X/Z',null,'cartography / MISSING_DATA.md',absent,client);
}

// Leggere solo il build ID del manifesto, senza registrare percorsi o dati dell'account.
const path=new URL('../qa-bfc/',import.meta.url);
const file=name=>new URL(name,path);
const sha=value=>createHash('sha256').update(value).digest('hex');
// Il riferimento storico resta congelato. Nessuna prova del 2026 precedente
// alla patch può essere promossa automaticamente alla build natalizia.
const history=JSON.parse(readFileSync(file('steam-'+ref.inventoryReview.clientBuild+'.json')));
const baseline=JSON.parse(readFileSync(file('riscontri-client.json')));
assert.equal(sha(JSON.stringify(history)),baseline.sha256);
const oldRows=new Set(history.map(r=>JSON.stringify(r)));
for(const row of records.filter(r=>r[4]===client&&[confirmed,suspended].includes(r[3]))){
 assert.ok(oldRows.has(JSON.stringify(row)),'Riscontri cambiati · '+row[0]+' '+row[1]);
}
const checked=records.filter(row=>row[4]===current&&[confirmed,suspended].includes(row[3]));
const evidence={build:descriptions.build,rows:checked.length,sha256:sha(JSON.stringify(checked))};
const proof=file('riscontri-'+descriptions.build+'.json');
const checkOnly=process.argv[2]==='--check';
assert.ok(!process.argv[3],'Uso · node scripts/audit-stats.mjs [--check | cartella-client]');
if(!checkOnly&&process.argv[2]){
 const dir=resolve(process.argv[2]);
 const manifest=readFileSync(resolve(dir,'../../../../../../appmanifest_4262460.acf'),'utf8');
 const build=manifest.match(/"buildid"\s+"(\d+)"/i)?.[1];
 assert.equal(build,evidence.build,'Controllare la build Steam prima di cambiare il riferimento');
 const run=(script,...args)=>execFileSync(process.execPath,[fileURLToPath(new URL('./'+script+'.mjs',import.meta.url)),...args],{encoding:'utf8'});
 for(const script of ['verify-client','verify-descriptions','verify-ru','verify-sprites','verify-world','verify-key-map']){
   process.stdout.write(run(script,dir));
 }
 const result=run('export-settlements',join(dir,'space-realm_assets_all.bundle'),build);
 assert.deepEqual(JSON.parse(result),db.settlements);
 mkdirSync(path,{recursive:true});
 writeFileSync(proof,JSON.stringify(evidence,null,2)+'\n');
}else{
 assert.deepEqual(JSON.parse(readFileSync(proof)),evidence,'Riscontri cambiati. Ripetere audit-stats con la cartella del client Steam.');
}
const quote=s=>'"'+String(s).replaceAll('"','""')+'"';
const csv=[['ID','Campo','Valore JSON','Stato','Snapshot','Archivio o riscontro'],...records].map(row=>row.map(quote).join(',')).join('\n')+'\n';
if(checkOnly)assert.equal(sha(readFileSync(file('statistiche.csv'),'utf8').replaceAll('\r\n','\n')),sha(csv),'CSV da aggiornare');
else writeFileSync(file('statistiche.csv'),csv);
console.log(ids.size,'schede,',records.length,'riscontri',Object.fromEntries(counts),evidence);
