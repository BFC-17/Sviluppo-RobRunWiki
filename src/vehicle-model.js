// I mezzi di servizio restano nel catalogo generale e nel confronto.
export const freightVehicle=v=>!!v&&v.type!=='Police car'&&v.id.startsWith('vehicle-');
export const carriesCargo=v=>freightVehicle(v)&&v.maxCapacity>0;

import {known,vehicleCosts} from './economy.js';

const speed='Velocità (km/h)',drive='Accelerazione (indice)',trunk='Celle bagagliaio',cargo='Slot Cargo';
const turn=['Aderenza in curva · anteriore','Aderenza in curva · posteriore'];
const brake=['Aderenza a ruote bloccate · anteriore','Aderenza a ruote bloccate · posteriore'];
export const cellsPerRow=6;
export const families={ECU:[speed],Intercooler:[drive],Turbo:[drive],Sterzo:turn,Freni:brake,Bagagliaio:[trunk],Portacarichi:[cargo],Radio:[]};
export const units={ECU:'km/h',Turbo:'m/s² di forza motrice',Intercooler:'m/s² di forza motrice',Sterzo:'aderenza in curva ant. / post.',Freni:'aderenza a ruote bloccate ant. / post.',Portacarichi:'slot Cargo',Bagagliaio:'righe da '+cellsPerRow+' celle',Radio:'Feed degli eventi di Looty Bay'};
export const costs=['Veicolo','Componenti','Totale','Ricerca veicolo','Ricerca e acquisto'];
const mass='Massa (kg)',wheelbase='Passo (m)',track='Carreggiata (m)',front='Ripartizione anteriore (%)',steering='Angolo di sterzata (°)',shift='Cambio marcia (ms)';
const start='Avviamento (ms)',cooldown='Attesa fra cambi (ms)',brakeFront='Frenata anteriore (%)',handbrake='Freno a mano (m/s²)',reverse='Accelerazione in retromarcia (m/s²)';
const stop='Arresto motore (ms)',tilt='Inclinazione massima (°)',linearLimit='Limite di velocità lineare (m/s)';
const stockTires=['Aderenza Stock · anteriore','Aderenza Stock · posteriore'];
export const stockBars=['Velocità · indice','Accelerazione · indice','Maneggevolezza · indice'];
export const groups={
 'Motore e prestazioni':[speed,drive,'Retromarcia (km/h)','Marce',shift,start,stop,cooldown,reverse],
 'Controllo':['Forza frenante (indice)',...turn,...brake],
 'Telaio e trasmissione':[mass,wheelbase,track,front,steering,brakeFront,handbrake],
 'Pneumatici di serie':stockTires,
 'Indicatori della scheda · su 100':stockBars,
 'Trasporto':['Posti',trunk,cargo],
 'Volo':[tilt,linearLimit,'Salita (m/s)','Discesa (m/s)','Quota massima (m)','Inizio perdita di portanza (m)'],
 'Costi · $':[...costs,'Noleggio']
};
export const direction=k=>costs.includes(k)||k==='Noleggio'||[shift,start,stop,cooldown].includes(k)?-1:[tilt,linearLimit,brakeFront,mass,wheelbase,track,front,steering,'Marce','Discesa (m/s)','Inizio perdita di portanza (m)'].includes(k)?0:1;
// Somma e prodotto su decimali di catalogo, senza arrotondare i contributi.
function decimal(n){
 const [mantissa,power='0']=String(n).split('e'),scale=(mantissa.split('.')[1]?.length||0)-Number(power);
 return [BigInt(mantissa.replace('.','')),scale];
}
function sum(...numbers){
 const values=numbers.map(decimal),scale=Math.max(...values.map(([,d])=>d));
 const value=values.reduce((s,[v,d])=>s+v*10n**BigInt(scale-d),0n);
 return Number(value+'e'+(-scale));
}
function product(a,b){
 const [x,p]=decimal(a),[y,q]=decimal(b);
 return Number((x*y)+'e'+(-p-q));
}
export function numericStat(value,kind='add',unit=''){
 if(known(value))return value;
 if(typeof value!=='string')return null;
 const match=/^([×x])?\s*([+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+))\s*(.*?)$/i.exec(value.trim().replace('−','-'));
 if(!match)return null;
 const suffix=match[3].replace('^2','²').replace(/m\/s2$/,'m/s²');
 if(match[1]&&kind!=='factor')return null;
 if(suffix&&!(kind==='percent'&&suffix==='%')&&!(kind==='factor'&&/^[×x]$/i.test(suffix))&&!(kind==='add'&&suffix===unit))return null;
 const n=Number(match[2].replace(',','.'));
 return known(n)?n:null;
}
export function combinedStat(base,entries,unit=''){
 const initial=numericStat(base,'add',unit);
 const kinds=entries.map(e=>e.kind??'add');
 const values=entries.map((e,i)=>numericStat(e.amount,kinds[i],unit));
 const unavailable={gain:null,value:null};
 if(!values.every(known))return unavailable;
 // Gli slot misurati usano incrementi assoluti. Nessun ordine implicito per dati misti.
 if(kinds.every(k=>k==='add')){
   const gain=sum(0,...values);
   return {gain,value:known(initial)?sum(initial,...values):null};
 }
 if(!known(initial)||entries.length!==1)return unavailable;
 if(kinds[0]==='percent'){
   const gain=product(initial,product(values[0],0.01));
   return {gain,value:sum(initial,gain)};
 }
 if(kinds[0]==='factor'){
   const value=product(initial,values[0]);
   return {gain:sum(value,-initial),value};
 }
 return unavailable;
}
const unitOf=stat=>stat===drive?'m/s²':stat===speed?'km/h':'';
export const difference=(value,base)=>known(value)&&known(base)?sum(value,-base):null;
// Su due configurazioni della stessa auto la base laterale ignota si elide.
// L'assenza del componente è l'unico caso che vale zero senza un valore misurato.
export function steeringDifference(plan,reference,key){
 if(!turn.includes(key)||plan.car.id!==reference.car.id)return null;
 const increment=c=>{
   const slot=c.slots.find(s=>s.family==='Sterzo');
   if(!slot)return null;
   if(!slot.selected)return 0;
   const entries=c.contributions[key];
   if(entries?.length!==1||entries[0].kind!=='add')return null;
   return c.gains[key];
 };
 return difference(increment(plan),increment(reference));
}
// Confronto tra ogni configurazione e la propria base. Il grafico usa un’unità per riga.
export function combinedDrive(plan,key){
 const parts=plan.contributions[key];
 return key===drive&&known(plan.values[key])&&parts?.length>1&&parts.every(e=>e.kind==='add');
}
export function stockChanges(plans){
 const affected=Object.values(groups).flat().filter(k=>plans.some(c=>c.contributions[k]?.length));
 return affected.map(key=>{
   const cells=plans.map(c=>{
     const entries=c.contributions[key]||[];
     const base=c.base[key],value=c.values[key];
     const gain=entries.length?c.gains[key]:
       turn.includes(key)&&c.slots.some(s=>s.family==='Sterzo'&&!s.selected)?0:difference(value,base);
     const percent=percentage(value,base);
     const additive=entries.every(e=>e.kind==='add');
     const combined=combinedDrive(c,key);
     // A base ignota si può mostrare soltanto il bonus assoluto documentato.
     const bonusOnly=known(gain)&&!known(value);
     const segments=known(gain)&&additive&&entries.length&&entries.every(e=>e.amount*gain>=0)&&gain!==0
       ?entries.map(e=>({part:e.part,amount:e.amount}))
       :known(gain)&&gain!==0?[{part:null,amount:gain}]:[];
     return {gain,percent,combined,bonusOnly,segments};
   });
   const low=Math.min(0,...cells.map(c=>c.gain).filter(known));
   const high=Math.max(0,...cells.map(c=>c.gain).filter(known));
   return {key,cells,low,high};
 });
}
export const percentage=(value,base)=>known(value)&&known(base)&&base!==0?difference(value,base)/Math.abs(base)*100:null;
export const vehicleMetric=k=>({[drive]:'Accelerazione · forza motrice (m/s²)','Forza frenante (indice)':'Frenata (m/s²)'})[k]||k;
const formatter=new Intl.NumberFormat('it-IT',{maximumFractionDigits:5});
export const formatVehicleStat=v=>known(v)?formatter.format(v):'N/A';
const speedSeries=(ref,id)=>ref.speed[id]?.map(v=>numericStat(v,'add','m/s'));
export function vehicleSummary(db,car){
 const ref=db['vehicle-reference'],series=speedSeries(ref,car.id),profile=ref.driving[car.id],flight=ref.flight?.[car.id];
 const stats=Object.fromEntries(Object.entries(car.stats).map(([k,v])=>[k,numericStat(v,'add',unitOf(k))]));
 if(series){
   if(known(series[0]))stats[speed]=product(series[0],3.6);
   if(series.length>1&&known(series.at(-1)))stats['Velocità potenziata (km/h)']=product(series.at(-1),3.6);
 }
 if(known(car.rental))stats.Noleggio=car.rental;
 if(flight){
   Object.assign(stats,{[mass]:flight.mass,[start]:flight.start,[stop]:flight.stop,[tilt]:flight.tilt,[linearLimit]:flight.linearLimit});
 }
 if(profile){
   Object.assign(stats,{[mass]:profile.mass,[wheelbase]:profile.wheelbase,[track]:profile.track,[front]:profile.front,[steering]:profile.steering,[shift]:profile.shift});
   // Usare la coppia laterale soltanto per i profili pneumatici già confrontati.
   const reviewed=ref.drivingReview.upgradeReview?.lateralKeys.includes(profile.tireKey);
   stockTires.forEach((key,i)=>{
     stats[key]=numericStat(profile.tires?.[i]);
     stats[turn[i]]=reviewed?stats[key]:null;
   });
   stockBars.forEach((key,i)=>stats[key]=profile.bars[i]);
   brake.forEach((key,i)=>stats[key]=numericStat(profile.blocked?.[i]));
   Object.assign(stats,{[start]:profile.start,[cooldown]:profile.cooldown,[reverse]:profile.reverse,
     [brakeFront]:profile.brakeFront,[handbrake]:profile.handbrake});
 }
 return stats;
}
const stock=(vehicle,slots={})=>({vehicle,slots});
const capacities=(t,k)=>k==='Bagagliaio'?t.trunkSlots:k==='Portacarichi'?t.rackSlots:1;
const categoryOf=car=>car.type==='Police car'?'Polizia':car.type==='Helicopter'?'Elicotteri':car.id==='vehicle-fukurou-spark'?'Noleggio':'Civili';
export function vehicleEngine(db){
 const {driving,drivingReview:{radio}}=db['vehicle-reference'];
 const models=new Map(),parts=new Map(),research=new Map(db.shipments.map(n=>[n.id,n]));
 for(const car of db.vehicles){
   const tuning=db.tuning.find(t=>t.vehicle===car.id),slots=[];
   const sourceSpeed=speedSeries(db['vehicle-reference'],car.id);
   const profile=driving[car.id];
   if(tuning){
     const rows=[...tuning.parts];
     if(profile?.radio)rows.push({family:'Radio',item:radio,price:db.byId.get(radio)?.list??null,delta:[]});
     for(const family of Object.keys(families)){
       const count=capacities(tuning,family);
       if(!count)continue;
       const options=rows.filter(p=>p.family===family).map((p,i)=>{
         const node=research.get(p.item);
         const level=Number(node?.gameKey?.split('_').at(-1))||i+1;
         const record=db.byId.get(p.item);
         const price=record.offers?.find(o=>o.vendor==='Black Market')?.price??null;
         const kind=p.kind??'add';
         const delta=families[family].map((k,i)=>numericStat(p.delta?.[i],kind,unitOf(k)));
         const option={...p,kind,delta,level,node,record,price,list:record.list};
         if(family==='ECU'&&kind==='add'&&known(sourceSpeed?.[0])&&known(sourceSpeed[level]))option.delta=[product(difference(sourceSpeed[level],sourceSpeed[0]),3.6)];
         if(!parts.has(p.item))parts.set(p.item,[]);
         parts.get(p.item).push({car,option});
         return option;
       }).sort((a,b)=>a.level-b.level);
       if(options.length)for(let i=0;i<count;i++)slots.push({id:family+i,family,title:family+(count>1?' '+(i+1):''),options});
     }
   }
   const combinations=onlyPriced=>slots.reduce((p,s)=>p*(1+s.options.filter(o=>!onlyPriced||known(o.price)).length),1);
   const code=profile?.cardDrive,key=car.keyItem&&db['vehicle-reference'].inventoryReview.labels[code];
   const cardDrive=key?{code,key}:null;
   models.set(car.id,{car,tuning,profile,cardDrive,sourceSpeed,slots,count:combinations(false),pricedCount:combinations(true),category:categoryOf(car)});
 }
 function clean(c,strict=false){
   const model=models.get(c?.vehicle);
   if(!model||!c.slots||typeof c.slots!=='object'||Array.isArray(c.slots))throw Error('Modello o configurazione non validi');
   const cfg=stock(c.vehicle);
   for(const [id,value] of Object.entries(c.slots)){
     if(value==='')continue;
     const s=model.slots.find(s=>s.id===id);
     if(!s?.options.some(p=>p.item===value)){if(strict)throw Error('Componente incompatibile con '+model.car.name);continue}
     cfg.slots[id]=value;
   }
   return cfg;
 }
 function preset(vehicle,level){
   const cfg=stock(vehicle);
   for(const s of models.get(vehicle).slots){
     const available=s.options;
     const option=level==='max'?available.at(-1):available.find(p=>p.level===Number(level));
     if(option)cfg.slots[s.id]=option.item;
   }
   return cfg;
 }
 function plan(input){
   const cfg=clean(input),model=models.get(cfg.vehicle),{car}=model;
   const slots=model.slots.map(s=>({...s,selected:s.options.find(p=>p.item===cfg.slots[s.id])}));
   const picks=slots.flatMap(s=>s.selected?[s.selected]:[]);
   const partial=picks.reduce((v,p)=>v+(known(p.price)?p.price:0),0);
   const spending=picks.every(p=>known(p.price))?partial:null;
   const prices=vehicleCosts(car,spending);
   const missingOffers=picks.filter(p=>!known(p.price));
   const estimate=missingOffers.length&&missingOffers.every(p=>known(p.list))
     ?vehicleCosts(car,partial+missingOffers.reduce((sum,p)=>sum+p.list,0)):null;
   const base={...vehicleSummary(db,car),[cargo]:car.capacity};
   delete base['Velocità potenziata (km/h)'];
   const values={...base},gains={},contributions={};
   for(const p of picks){
     families[p.family].forEach((stat,i)=>{
       const delta=p.delta[i];
       (contributions[stat]??=[]).push({part:p.item,kind:p.kind,amount:known(delta)&&p.family==='Bagagliaio'&&p.kind==='add'?delta*cellsPerRow:delta});
     });
   }
   for(const [stat,entries] of Object.entries(contributions)){
     const result=combinedStat(base[stat],entries,unitOf(stat));
     gains[stat]=result.gain;
     values[stat]=result.value;
   }
   const amounts=[car.price,spending,prices.investment,car.unlockTotal,prices.withUnlock];
   costs.forEach((key,i)=>{values[key]=amounts[i];base[key]=[car.price,0,car.price,car.unlockTotal,vehicleCosts(car).withUnlock][i]});
   return {...model,...prices,cfg,slots,picks,missingOffers,estimate,partial,spending,base,values,gains,contributions,capacity:values[cargo]};
 }
 function levels(config,item){
   const slot=models.get(config.vehicle)?.slots.find(s=>s.options.some(p=>p.item===item));
   if(!slot)throw Error('Slot incompatibile');
   const runs=[null,...slot.options].map(p=>plan(stock(config.vehicle,{...config.slots,[slot.id]:p?.item||''})));
   return {slot,runs,active:slot.options.findIndex(p=>p.item===item)+1};
 }
 function load(data){
   if(data?.version!==1||!Array.isArray(data.cars)||data.cars.length<2||data.cars.length>4)throw Error('Seleziona da 2 a 4 veicoli');
   return data.cars.map(c=>clean(c,true));
 }
 const serialize=cars=>JSON.stringify({version:1,cars:load({version:1,cars})});
 const share=cars=>'#/confronta-veicoli/'+btoa(serialize(cars)).replaceAll('/','_').replaceAll('+','-').replace(/=+$/,'');
 function decode(s){
   if(s.length>12000)throw Error('Link non valido');
   return load(JSON.parse(atob(s.replaceAll('_','/').replaceAll('-','+'))));
 }
 return {models,parts,stock,clean,preset,plan,levels,load,serialize,share,decode};
}
