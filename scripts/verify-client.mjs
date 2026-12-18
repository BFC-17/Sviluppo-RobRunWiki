// Confronto in sola lettura con il client Steam indicato dal chiamante.
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {objects} from './atlas.mjs';
import {readBundle} from './unity-bundle.mjs';

const dir=process.argv[2];
const get=f=>JSON.parse(readFileSync(new URL('../data/'+f+'.json',import.meta.url)));
const align=n=>4*Math.ceil(n/4);
const word=(d,p)=>d.toString('utf8',p+4,p+4+d.readUInt32LE(p));
function assets(name){
 const path=join(dir,name+'_assets_all.bundle');
 return objects(readBundle(path,Number(readBundle(path,64).readBigUInt64BE(24))));
}
const config=assets('scriptableobjects');
const find=name=>config.find(o=>o.type===114&&word(o.data,28)===name).data;
const spec=get('shipment-layout');
const tree=find('VendorTreeNodeViewDescriptions');
const used=new Set(),rootBranches=new Map();
const active=get('shipments').filter(n=>n.available);
const records=new Map(active.map(n=>[n.gameKey,n]));
const byId=new Map(active.map(n=>[n.id,n]));
let p=68;
for(let i=0;i<tree.readInt32LE(64);i++){
 const key=word(tree,p);p+=4+align(key.length);
 const name=key==='CargoProductionWorkbenchUpgradeConverter1'?'cargo_production_workbench_upgrade_converter_1':key;
 const shifts=[0,4,8,12].map(i=>tree.readInt32LE(p+i));p+=16;
 assert.deepEqual(spec.positions[name]?.slice(2),shifts,key);
 used.add(name);
 const record=records.get(name),base=record.parent?spec.positions[byId.get(record.parent).gameKey][1]:0;
 const [x,y]=spec.positions[name],upper=spec.hubs[record.category].side==='upper';
 assert.equal(y-base,(upper?-1:1)*shifts[3],name);
 if(!record.parent){
   const group=word(tree,p);
   rootBranches.set(name,group);
   assert.equal(shifts[0],x<0?(upper?1:2):(upper?0:3),name);
 }
 p+=4+align(tree.readUInt32LE(p));
}
assert.equal(used.size,171);
assert.equal(tree.readInt32LE(p+4),5);
assert.equal(rootBranches.size,29);
const grid=find('KeyboardVendorTreeSettingsViewDescription');
assert.deepEqual(spec.sourceGrid,[grid.readFloatLE(88),grid.readFloatLE(92)]);
const touch=find('TouchVendorTreeSettingsViewDescription');
assert.deepEqual(spec.sourceGrid,[touch.readFloatLE(touch.length-8),touch.readFloatLE(touch.length-4)]);

const tutorialFile=join(dir,'tutorial_assets_all.bundle'),tutorial=assets('tutorial');
function tutorialFrame(name,reference){
 const picture=tutorial.find(o=>o.type===28&&word(o.data,0)===name).data;
 const k=4+align(picture.readUInt32LE(0)),at=picture.indexOf('archive:/');
 const [width,height,channels]=[4,8,20].map(n=>picture.readInt32LE(k+n));
 assert.deepEqual([width,height,channels],[784,520,4]);
 const start=Number(readBundle(tutorialFile,64).readBigUInt64BE(24)+picture.readBigUInt64LE(at-16));
 const size=picture.readUInt32LE(at-8);
 assert.equal(size,width*height*channels);
 const rgba=readBundle(tutorialFile,start+size,start).subarray(0,size);
 assert.equal(createHash('sha256').update(rgba).digest('hex'),reference.sha256,name);
 return (x,y)=>{
   const offset=channels*((height-y-1)*width+x);
   return rgba.subarray(offset,offset+3);
 };
}

// Il secondo fotogramma usa un vecchio ordine dei rami. Vale solo per i gomiti.
function verifyBranchBends(){
 const pixel=tutorialFrame('Shipments_2',spec.junctionReference);
 function line(x,y,vertical=false){
   const hits=[];
   for(let delta=-6;delta<=6;delta++){
     const px=x+(vertical?delta:0),py=y+(vertical?0:delta);
     if(Math.min(...pixel(px,py))>132)hits.push(vertical?px:py);
   }
   assert.ok(hits.length>=2&&hits.length<=4,'Raccordo illeggibile');
   return (hits[0]+hits.at(-1))/2;
 }
 const scale=(line(700,453,true)-line(599,453,true))/(2*spec.sourceGrid[0]);
 const axis=line(210,240);
 for(const [side,y,sign] of [['upper',98,-1],['lower',431,1]]){
   const expected=axis+scale*(-spec[side].childrenY+sign*spec.junctionOffset);
   for(const x of [70,613,748])assert.ok(Math.abs(line(x,y)-expected)<1.5,side);
 }
 console.log('Shipments_2 · sei campioni dei raccordi entro 1,5 px.');
}
verifyBranchBends();

// Il terzo fotogramma mostra il raccordo Production con i primi due livelli.
// L'origine è locale e la scala dipende dal passo verticale fra i due riquadri.
function verifyProduction(){
 const ref=spec.productionReference,pixel=tutorialFrame('Shipments_3',ref);
 const light=(x,y)=>pixel(x,y).reduce((a,b)=>a+b)/3;
 function middle(start,end,test){
   const hits=[];
   for(let p=start;p<=end;p++)if(test(p))hits.push(p);
   assert.ok(hits.length&&hits.at(-1)-hits[0]+1===hits.length,'Sezione discontinua del riquadro');
   return (hits[0]+hits.at(-1))/2;
 }
 const axis=middle(214,232,x=>light(x,416)>100);
 const near=middle(220,310,y=>light(234,y)<52);
 const far=middle(84,171,y=>light(234,y)<52);
 const [stepX,stepY]=spec.sourceGrid;
 const spacing=(near-far)*stepX/(2*stepY);
 assert.ok(Math.abs(spacing-46)<.5);
 const joinY=middle(395,415,y=>light(195,y)>100);
 const bend=spec.upper.childrenY+ref.tutorialOffset;
 const rootY=-spec.positions.meth_lab_1[1]*stepY;
 assert.ok(Math.abs(joinY-near-(rootY-bend)*spacing/stepX)<=2,'Raccordo di Production');
 const column=(x,y)=>middle(x-44,x+44,u=>light(u,y)<52);
 const samples={
   narco_farm_1:column(177,298),
   meth_lab_1:column(269,298),
   cargo_charge_workbench_garden_bed:column(177,95),
   cargo_workbench_lab_table_1:column(269,95),
   fan_1:column(177,23),
   cargo_production_workbench_upgrade_engine_1:column(453,23),
   cargo_charge_workbench_lab_freezer_1:column(545,23)
 };
 // Del riquadro successivo si vede soltanto il lato sinistro prima del popup.
 const edge=Array.from({length:25},(_,i)=>310+i).find(x=>light(x,159)<52);
 const adjacent=Array.from({length:25},(_,i)=>218+i).find(x=>light(x,159)<52);
 samples.cargo_production_workbench_1=samples.cargo_workbench_lab_table_1+edge-adjacent;
 assert.deepEqual(Object.keys(samples).sort(),[...ref.visible,...ref.partial].sort());
 for(const [key,x] of Object.entries(samples)){
   // Il tutorial è centrato fra i due edifici, la vista integrale sul secondo.
   const col=spec.positions[key][0]-(spec.positions.narco_farm_1[0]+spec.positions.meth_lab_1[0])/2;
   assert.equal(records.get(key).category,'Production');
   assert.ok(Math.abs(axis+spacing*col-x)<=2,key+' · colonna incoerente con Shipments_3');
 }
 console.log('Shipments_3 · asse locale',axis,'px, passo',spacing,'px. Quattro nodi e quattro profili parziali entro 2 px.');
}
verifyProduction();

const sprites=new Map(assets('space-global').filter(o=>o.type===213).map(o=>[String(o.id),word(o.data,0)]));
const battle=assets('space-battle');
const index=new Map(battle.map(o=>[o.id,o]));
const ref=(d,at)=>index.get(d.readBigInt64LE(at+4)).data;
const parent=t=>ref(t,56+12*t.readUInt32LE(52));
const objectName=t=>{const d=ref(t,0);return word(d,8+12*d.readUInt32LE(0))};
const dialog=battle.find(o=>o.type===1&&word(o.data,8+12*o.data.readUInt32LE(0))==='KeyboardMouseVendorTree');
const hubs=ref(dialog.data,16);
const children=t=>Array.from({length:t.readUInt32LE(52)},(_,i)=>ref(t,56+i*12));
const child=(t,name)=>children(t).find(c=>objectName(c)===name);
const rect=t=>[24,20,16,12].map(offset=>t.readFloatLE(t.length-offset));
const item=battle.find(o=>o.type===1&&word(o.data,8+12*o.data.readUInt32LE(0))==='KeyboardMouseVendorTreeItem');
assert.deepEqual(rect(child(ref(item.data,4),'Container')),[0,0,spec.itemSize,spec.itemSize]);
const content=ref(hubs,80);
const {x:ox,y:oy,width,height}=spec.portrait;
assert.deepEqual(rect(child(content,'Card')),[ox,oy,width,height]);
const matchedRoots=new Set();
const names={Cars:'Vehicles',Ammo:'Weapons',Houses:'Construction',Furniture:'Furnishings',Farm:'Production'};
for(let i=0;i<8;i++){
 const node=parent(parent(ref(hubs,136+i*52)));
 const key=objectName(node),side=parent(node);
 const x=node.readFloatLE(node.length-24)-(objectName(side)==='LeftNodes'?side.readFloatLE(side.length-16):0);
 const category=names[key]||key,hub=spec.hubs[category],box=spec[hub.side];
 const offset=child(node,'Offset'),art=child(offset,'Art'),title=child(offset,'Title');
 const [dx,dy]=rect(offset);
 assert.equal(spec.axis[category],x,key);
 for(const [target,expected] of [[art,box.artY],[title,box.titleY],[ref(hubs,136+i*52),box.childrenY]]){
   const [u,v]=rect(target);
   assert.ok(Math.hypot(dx+u,dy+v-expected)<.001,key);
 }
 assert.ok(rect(art).slice(2).every((n,i)=>Math.abs(n-spec.artSize[i])<.001),key);
 const artObject=ref(art,0),sprite=ref(artObject,4+12*(artObject.readUInt32LE(0)-1));
 assert.equal(String(sprite.readBigInt64LE(92)),hub.id,key);
 assert.equal(sprites.get(hub.id),hub.sprite,key);
 const guid=word(hubs,96+i*52);
 assert.match(guid,/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i);
 for(const [item,branch] of rootBranches){
   if(branch!==guid)continue;
   assert.equal(records.get(item).category,category,item);
   assert.ok(!matchedRoots.has(item),item);
   matchedRoots.add(item);
 }
}
assert.deepEqual(matchedRoots,new Set(rootBranches.keys()));
// Le varianti grafiche dei potenziamenti si riferiscono a sei famiglie.
// La classe UI della statistica è distinta dalla formula che combina gli effetti.
const upgradeList=find('CarUpgradeItemsViewDescription');
const upgradeTypes={Ecu:['ECU',0],EngineCooling:['Intercooler',2],Turbocharger:['Turbo',2],
 SteeringRack:['Sterzo',1],Suspension:['Freni',1],PoliceRadio:['Radio',255]};
const definitions=new Map();
for(let j=0;j<6;j++){
 const id=upgradeList.readBigInt64LE(68+j*12);
 const data=config.find(v=>v.type===114&&v.id===id).data;
 const label=word(data,28),[family,stat]=upgradeTypes[label.replace('CarUpgradeViewDescription','')];
 const at=32+align(label.length);
 let offset=at+4;
 for(let k=0;k<data.readUInt32LE(at);k++){
   const key=word(data,offset);
   offset+=4+align(key.length);
   assert.equal(data.readInt32LE(offset+4),stat,key);
   assert.equal(data.readInt32LE(offset)+1,Number(key.split('_').at(-1)),key);
   definitions.set('car_'+key,family);
   offset+=8;
 }
 assert.equal(offset,data.length,label);
}
const gameKeys={...get('icons'),...get('icon-references')},radio=get('vehicle-reference').drivingReview.radio;
assert.equal(definitions.size,12);
assert.equal(definitions.get(gameKeys[radio]),'Radio');
const tuning=get('tuning');
assert.equal(tuning.length,7);
for(const vehicle of tuning){
 const parts=vehicle.parts.filter(p=>!['Bagagliaio','Portacarichi'].includes(p.family));
 assert.equal(new Set(parts.map(p=>gameKeys[p.item])).size,11);
 for(const p of parts)assert.equal(definitions.get(gameKeys[p.item]),p.family,p.item);
}
console.log('Verificate le famiglie di 77 componenti per modello e della radio tramite le 12 definizioni del client.');
const slots=find('CarUpgradeSlotsViewDescription');
const english=readBundle(join(dir,readdirSync(dir).find(f=>f.startsWith('localization-string-tables-english'))));
const labels={Radio:'Police Radio',Turbo:'Turbo Kit',Sterzo:'Steering Rack',Freni:'Brake Rotor',Bagagliaio:'Trunk Bags',Portacarichi:'Cargo Rack'};
for(const [family,id] of Object.entries(get('vehicle-reference').slotIds)){
 const offset=68+72*id;
 assert.equal(slots.readInt32LE(offset),id);
 const target=slots.subarray(offset+48,offset+56);
 const at=english.indexOf(target);
 assert.ok(at>=0);
 assert.equal(word(english,at+8),labels[family]||family);
}
// Le barre mostrate dal client variano per finitura. Selezionare per chiave,
 // mai il primo colore che corrisponde al nome commerciale.
const cars=find('CarViewDescriptions');
const driving=get('vehicle-reference').driving;
const views=new Map(),drives=new Map();
const nextString=(buf,pos)=>pos+4+align(buf.readUInt32LE(pos));
for(let i=56;i<cars.length-40;i+=4){
 const len=cars.readUInt32LE(i);
 if(!len||len>60)continue;
 const key=word(cars,i);
 if(!/^[a-z_]+_\d+$/.test(key))continue;
 let cursor=nextString(cars,i);
 for(let n=0;n<6;n++)cursor=nextString(cars,cursor);
 cursor+=48;
 cursor=nextString(cars,nextString(cars,cursor)+4)+12;
 const entries=cars.readInt32LE(cursor);
 cursor+=4;
 for(let j=0;j<entries;j++)cursor=nextString(cars,cursor);
 drives.set(key,cars.readInt32LE(cursor+12));
 views.set(key,[0,4,8].map(n=>Math.round(cars.readFloatLE(cursor+n)*100)));
}
assert.equal(views.size,58);
assert.equal(Object.keys(driving).length,11);
for(const [id,d] of Object.entries(driving)){
 assert.deepEqual(views.get(d.view),d.bars,id);
}
console.log('58 finiture lette, 33 indici della scheda confermati per le 11 auto.');
// I tre stati della scheda di inventario, in ordine di WheelDrive.
// L'etichetta è distinta dai parametri fisici della trasmissione.
const inventory=get('vehicle-reference').inventoryReview,shared=readBundle(join(dir,'localization-assets-shared_assets_all.bundle'));
const codes=['FWD','RWD','AWD'];
const tokens=codes.map(code=>{
 const key=inventory.labels[code],at=shared.indexOf(key);
 assert.ok(at>=12&&word(shared,at-4)===key);
 return shared.subarray(at-12,at-4);
});
const displays=battle.filter(o=>o.type===114&&tokens.every((t,i)=>o.data.subarray(96+76*i,104+76*i).equals(t)));
assert.equal(displays.length,4);
for(const {data} of displays){
 const drive=parent(ref(ref(data,0),4));
 assert.equal(objectName(drive),'Drive');
 const transport=parent(parent(drive));
 assert.equal(objectName(transport),'CharacteristicsTransport');
 codes.forEach((code,i)=>assert.equal(word(data,44+76*i),code));
 const fields=children(transport).filter(t=>child(t,'Label'));
 const keys=['tooltip_max_speed','cars_characteristic_handling','cars_characteristic_acceleration'];
 assert.equal(fields.length,keys.length);
 for(const [i,t] of fields.entries()){
   const go=ref(child(t,'Label'),0);
   const parts=Array.from({length:go.readUInt32LE(0)},(_,j)=>ref(go,4+12*j));
   const at=shared.indexOf(keys[i]);
   assert.ok(at>=12&&word(shared,at-4)===keys[i]);
   assert.ok(parts.some(d=>d.subarray(76,84).equals(shared.subarray(at-12,at-4))),keys[i]);
 }
}
let finishes=0;
for(const {vehicle} of tuning){
 const {view,cardDrive}=driving[vehicle];
 assert.ok(codes.includes(cardDrive));
 for(const [key,value] of drives){
   if(key.replace(/\d+$/,'')!==view.replace(/\d+$/,''))continue;
   assert.equal(codes[value],cardDrive,key);
   finishes++;
 }
}
assert.equal(finishes,50);
console.log('Trazione e indicatori di inventario confermati per 7 modelli e 50 finiture in quattro pannelli del client.');
console.log('Verificati griglia, ritratto, 171 scostamenti e ordinate, 29 collegamenti iniziali, 8 assi, 8 illustrazioni dei rami e 8 slot auto.');
