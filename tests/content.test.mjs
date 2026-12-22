import {characteristics} from '../src/characteristics.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {barterIndex} from '../src/barter-model.js';
import {economy} from '../src/economy.js';
import {database} from '../src/catalog.js';
import {families,vehicleEngine} from '../src/vehicle-model.js';

const original=globalThis.fetch;
globalThis.fetch=async file=>({ok:true,json:()=>JSON.parse(readFileSync(new URL('../'+file,import.meta.url)))});
const db=await database();
globalThis.fetch=original;
const optional=n=>n===null||Number.isFinite(n);

test('Tipi dei record, livelli di vendita, ricette, moduli e veicoli',()=>{
 const byId=db.byId,part=item=>assert.equal(byId.get(item)?.kind,'item',item);
 assert.equal(db.all.length,byId.size);
 for(const r of db.all){
   for(const k of ['id','name','kind'])assert.equal(typeof r[k],'string',r.id);
   if(['item','cargo','vehicle'].includes(r.kind))assert.ok(optional(r.base),r.id);
   for(const o of r.offers||[])assert.ok(optional(o.price)&&typeof o.vendorId==='string',r.id);
 }
 for(const values of Object.values(db.rules.modifiers)){
   assert.equal(values.length,db.rules.levels.length);
   assert.ok(values.every(Number.isFinite));
 }
 for(const set of db.collections){
   assert.equal(byId.get(set.crate)?.kind,'cargo');
   for(const r of set.requirements){
     [r.item,...r.alternatives||[]].forEach(part);
     assert.ok(Number.isInteger(r.quantity)&&r.quantity>0);
   }
 }
 for(const recipe of db.recipes){
   part(recipe.station);recipe.mods.forEach(part);
   for(const id of [...recipe.inputs,...recipe.outputs])assert.ok(byId.has(id),id);
 }
 const m=db['module-effects'];
 for(const [key,values] of Object.entries({desk:m.desk.bonuses,defense:m.defense,parallel:m.parallel,alerts:m.alerts,reactor:m.reactor})){
   for(const [id,value] of Object.entries(values)){
     part(id);
     assert.equal(typeof value,['alerts','reactor'].includes(key)?'string':'number');
   }
 }
 for(const v of db.tuning){
   assert.equal(byId.get(v.vehicle)?.kind,'vehicle');
   for(const p of v.parts){
     part(p.item);
     assert.equal(p.delta.length,families[p.family].length);
     assert.ok(p.delta.every(optional));
   }
 }
 const engine=vehicleEngine(db);
 for(const {car} of engine.models.values())for(const level of [0,1,2,3,4,'max']){
   const plan=engine.plan(engine.preset(car.id,level));
   assert.ok(Object.values(plan.values).every(optional),car.id);
 }
});

test('Prima e dopo ogni scambio del Motel, identità, importi e varianti',()=>{
 const signature=trade=>trade.receive.item+' '+trade.receive.quantity+' <- '+trade.give.map(p=>p.item+' '+p.quantity).sort().join(' + ');
 const expected=[
  'drill-legendary 1 <- action-camera-epic 1 + cash-uncommon 50000 + usb-hacking-tool-legendary 2',
  'glass-cutter-legendary 1 <- code-tablet-epic 3',
  'id-card-exotic 1 <- evidence-epic 20',
  'id-card-exotic-2 1 <- deposit-box-keys-legendary 1',
  'decoder-epic 1 <- cash-uncommon 10000 + decoder-uncommon 3',
  'decoder-epic 1 <- action-camera-epic 1',
  'lieutenant-s-badge-epic 1 <- sergeant-s-badge-uncommon 15',
  'electronic-fuse-legendary 1 <- cash-uncommon 250000 + electronic-fuse-epic 1',
  'eviction-right-exotic 1 <- decoder-epic 50 + decoder-legendary 5'
 ];
 assert.deepEqual(db.barter.map(signature).sort(),[...expected].sort());
 const gameKeys=["drill_1","glass_cutter_1","vip_key_1","vip_key_2","decoder_1","decoder_2","police_badge_1","defense_module_2","evict_plot_1"];
 assert.deepEqual(Object.fromEntries(db.barter.map(t=>[t.gameKey,signature(t)])),Object.fromEntries(gameKeys.map((key,i)=>[key,expected[i]])));
 const {used,obtained}=db.barterIndex;
 assert.equal(used.size,11);assert.equal(obtained.size,8);
 for(const r of db.all){
   assert.deepEqual(used.get(r.id)||[],db.barter.filter(t=>t.give.some(g=>g.item===r.id)));
   assert.deepEqual(obtained.get(r.id)||[],db.barter.filter(t=>t.receive.item===r.id));
   if(used.has(r.id)||obtained.has(r.id))assert.ok(db.art[r.id]&&r.variant!=='Da completare');
 }
 assert.equal(db.byId.get('id-card-exotic').variant,'Police Station');
 assert.equal(db.byId.get('id-card-exotic-2').variant,'Bank');
 const t=db.barter[0];
 assert.throws(()=>barterIndex([t,{...db.barter[1],gameKey:t.gameKey}],db.byId),/ID Barter/);
 assert.throws(()=>barterIndex([t,{...t,gameKey:'alt'}],db.byId),/Ricetta/);
 for(const quantity of [0,-1,null,1.1,'1'])assert.throws(()=>barterIndex([{...t,receive:{...t.receive,quantity}}],db.byId));
 assert.throws(()=>barterIndex([{...t,give:[{item:'missing',quantity:1}]}],db.byId));
});

test('Notoriety, variazione effettiva del prezzo dopo arrotondamento',()=>{
 const check=economy(db.rules).variesByLevel;
 assert.equal(db.all.filter(check).length,560);
 const item={kind:'item',base:100};
 assert.equal(check(item),true);
 for(const patch of [{base:0},{base:null},{base:.01},{base:'10'},{type:'Cash'},{kind:'place'},{sellable:false}])assert.equal(check({...item,...patch}),false);
 assert.equal(economy({...db.rules,modifiers:{fence:[1,1,1,1,1]}}).variesByLevel(item),false);
});
test('Quattro record tecnici Crypto collegati al banco, separati dalle installazioni verificate',()=>{
 const {station,slots,cards,speed,cooling}=db['module-effects'].crypto;
 assert.deepEqual(slots,{cards:6,speed:1,cooling:1});
 assert.deepEqual(cards['video-card-1-uncommon'],{resourcePoints:100,power:10});
 assert.deepEqual(cards['broken-video-card-uncommon'],{resourcePoints:0,power:0});
 assert.equal(speed.speedupModifier,.1);
 assert.equal(cooling.resourceDecreaseModifier,.9);
 for(const id of [station,speed.id,cooling.id,...Object.keys(cards)])assert.equal(db.byId.get(id).status,'Unverified');
});

test('Testi originali e traduzioni per ciascun ID documentato',()=>{
 const {records,entries}=db.descriptions;
 assert.equal(Object.keys(entries).length,480);
 assert.equal(Object.keys(records).length,569);
 assert.deepEqual(new Set(Object.values(records)),new Set(Object.keys(entries)));
 const list=[...db.items,...db.vehicles,...db.cargo];
 assert.equal(list.filter(r=>!r.gameDescription).length,7);
 for(const r of list){
   if(r.status==='Unverified'){
     assert.equal(r.gameDescription,undefined,r.id);
     continue;
   }
   for(const lang of ['en','it']){
     const text=r.gameDescription[lang];
     assert.equal(typeof text,'string',r.id);
     assert.ok(text.trim().length>0&&!/[{}<>]|undefined|\\n/.test(text),r.id);
   }
   assert.notEqual(r.gameDescription.en,r.gameDescription.it,r.id);
 }
 const copy=id=>db.byId.get(id).gameDescription;
 assert.match(copy('decoder-uncommon').en,/^A disposable device for breaking/);
 assert.deepEqual(copy('decoder-uncommon'),copy('decoder-epic'));
 assert.doesNotMatch(copy('decoder-legendary').en,/bartered/);
 assert.match(copy('decoder-epic').it,/monouso/);
 assert.match(copy('room-key-epic-10').it,/sinistra/);
 assert.match(copy('room-key-legendary-2').it,/destra/);
 for(const [rarity,n] of [['uncommon',2],['epic',3],['legendary',4]]){
   const t=copy('action-camera-'+rarity+'-2');
   assert.ok(t.en.includes('Level '+n)&&t.it.includes('livello '+n));
 }
});

test('Caratteristiche bilingui risolte dalla variante, senza segnaposto o dati di un altro livello',()=>{
 const motor=vehicleEngine(db),rows=id=>characteristics(db,db.byId.get(id),motor);
 const result=db.all.flatMap(r=>rows(r.id));
 assert.equal(result.length,271);
 assert.equal(db.items.filter(r=>rows(r.id).length).length,126);
 for(const row of result)for(const lang of ['en','it']){
   for(const text of row[lang]){
     assert.equal(typeof text,'string',row.key);
     assert.ok(text.trim().length>0&&!/undefined|null|NaN|N\/A|[{}]/.test(text),row.key);
   }
 }
 for(const [i,tier] of ['common','uncommon','epic','legendary'].entries()){
   const [pouch]=rows('versatile-pouch-'+tier);
   assert.deepEqual(pouch.en,['Pocket Count','+'+(i+1)]);
   assert.deepEqual(pouch.it,['Numero di tasche','+'+(i+1)]);
   if(!i)continue;
   assert.deepEqual(rows('sports-bag-'+tier)[0].en,['Inventory Slots','+'+(12*i)]);
   assert.deepEqual(rows('decoder-'+tier)[0].en,['Breaching',String(2*i-1)]);
   assert.equal(rows('electronic-fuse-'+tier)[0].it[1],'+'+(2*i-1));
 }
 assert.equal(rows('electronic-fuse-exotic')[0].it[1],'+20');
 assert.deepEqual(rows('injector-epic').map(r=>r.en),[['Recovery','+8 HP/s'],['Duration','5 s']]);
 assert.equal(rows('fan-uncommon')[0].en[1],'+12%');
 assert.equal(rows('improved-evaporator-epic')[0].it[1],'+11,7%');
 assert.equal(rows('bastion-body-armor-exotic')[0].en[1],'25%');
 assert.equal(rows('light-body-armor-common')[0].en[1],'0%');
 assert.deepEqual(rows('alcohol-common'),[]);
 const cars=[...motor.models.values()].filter(model=>model.cardDrive);
 assert.equal(cars.length,7);
 for(const {car,cardDrive,profile} of cars){
   const details=rows(car.keyItem);
   assert.equal(details.length,7);
   assert.equal(details[0].key,cardDrive.key);
   assert.equal(details[0].it[1],cardDrive.code);
   assert.deepEqual(details.slice(1,4).map(row=>row.en[1]),profile.bars.map(n=>n+' / 100'));
   assert.deepEqual(details.slice(4).map(row=>row.it[1]),[car.stats.Posti,car.stats['Celle bagagliaio'],car.capacity].map(String));
 }
 assert.deepEqual(rows('fukurou-tensa-uncommon')[0].en,['Front-Wheel Drive','FWD']);
 assert.deepEqual(rows('longhorn-van-uncommon')[0].it,['Trazione posteriore','RWD']);
 assert.deepEqual(rows('buletti-soltempra-exotic')[0].it,['Trazione integrale','AWD']);
 assert.deepEqual(rows('romanov-r8-exotic'),[]);
 for(const i of db.items.filter(r=>r.type==='Car upgrade'||r.stats||(/upgrade|module/.test(r.type)&&r.status!=='Unverified'))){
   if(['barbed-wire','electrified-barbed-wire'].includes(i.id)){
     assert.match(i.gameDescription.en,/damage.*slows/);
     assert.deepEqual(rows(i.id),[]); // Nessuna entità numerica del danno nel client.
   }else assert.ok(rows(i.id).length,i.id);
 }
 for(const key of Object.keys(db.descriptions.characteristics)){
   if(key!=='car_upgrade_controllability')assert.ok(result.some(r=>r.key===key),key);
 }
});

test('Il logo SVG conserva il marchio originale e usa grafica vettoriale locale',()=>{
  const svg=readFileSync(new URL('../assets/rob-run-wiki.svg',import.meta.url),'utf8');
  const favicon=readFileSync(new URL('../assets/favicon.svg',import.meta.url),'utf8');
  assert.ok(favicon.includes(svg.match(/<g id="firetype"[^>]*>\s*<path d="([^"]+)"/)[1]));
  assert.doesNotMatch(favicon,/<script|href=/i);
  const original=readFileSync(new URL('../assets/rob-run.png',import.meta.url));
  assert.deepEqual(Buffer.from(svg.match(/data:image\/png;base64,([^"]+)/)[1],'base64'),original);
  assert.ok(svg.includes('ROB RUN WIKI by BFC &amp; Doke'));
  for(const group of ['firetype','electric','rock'])assert.ok(svg.includes('xlink:href="#'+group+'"'));
  assert.doesNotMatch(svg,/<script|href="(?!#|data:image\/png)/i);
});

test('Skin · identità, varianti, collegamenti e archivio delle immagini',()=>{
 const packs=db.christmas.packs,meta=JSON.parse(readFileSync('data/image-sources.json')).holiday;
 assert.deepEqual(packs.map(p=>[p.name,p.price,p.skins.length]),[['Merry Christmas',1049,6],['Veteran',3299,7]]);
 const paths=packs.flatMap(p=>[p.cover,p.icon,...p.skins.flatMap(s=>s.images)]);
 paths.push(...db.christmas.singles.flatMap(s=>s.images));
 assert.equal(new Set(paths).size,27);
 assert.deepEqual(paths.sort(),Object.values(meta).map(r=>r.path).sort());
 for(const s of [...packs.flatMap(p=>p.skins),...db.christmas.singles]){
   assert.equal(s.images[0],meta[s.id].path);
   if(s.images.length===2)assert.equal(s.images[1],meta['f_'+s.id].path);
   if(s.family)assert.ok(db.items.some(r=>r.name===s.family+' Mk1'));
 }
});
