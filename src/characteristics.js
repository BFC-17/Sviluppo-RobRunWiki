import {shot} from './compare-model.js';
import {cellsPerRow,stockBars} from './vehicle-model.js';

const formats={ru:new Intl.NumberFormat('ru',{maximumFractionDigits:5}),en:new Intl.NumberFormat('en-US',{maximumFractionDigits:5}),it:new Intl.NumberFormat('it-IT',{maximumFractionDigits:5})};
const amount=(n,suffix='',sign='')=>lang=>Number.isFinite(n)?sign+formats[lang].format(n)+suffix:'N/A';
const bonus=(n,suffix='')=>amount(n,suffix,'+');
const percent=n=>bonus(n,'%');
const both=(en,it)=>lang=>lang==='en'?en:it;

// Le opzioni del garage sono già risolte per modello, inclusi i valori ECU.
function vehicleRows(add,options){
 const family=options[0].family;
 function range(axis,unit='',multiplier=1){
   const series=options.map(o=>o.delta[axis]);
   if(series.some(n=>!Number.isFinite(n)))return ()=>'N/A';
   const low=Math.min(...series)*multiplier,high=Math.max(...series)*multiplier;
   return lang=>bonus(low)(lang)+(low===high?'':' – '+bonus(high)(lang))+unit;
 }
 if(family==='Radio')add('radio',both('Patrol and encounter feed','Pattuglie e registro degli scontri'));
 if(family==='Bagagliaio')add('trunk',range(0,'',cellsPerRow));
 if(family==='Portacarichi')add('cargo',range(0));
 if(family==='ECU')add('car_upgrade_max_speed',range(0,' km/h'));
 if(family==='Turbo'||family==='Intercooler')add('car_upgrade_acceleration',range(0,' m/s²'));
 if(family==='Sterzo'||family==='Freni'){
   const front=range(0),rear=range(1);
   add(family==='Sterzo'?'grip':'brakes',lang=>front(lang)+' / '+rear(lang));
 }
}

// Le diciture dei bonus sono quelle dell’inventario. I simulatori continuano a
// gestire separatamente la durata di un ciclo e i suoi vincoli.
export function characteristics(db,r,motor){
 const {characteristics:labels,supplementary}=db.descriptions;
 const rows=[],s=r.stats,id=r.id,m=db['module-effects'];
 const add=(key,value)=>{
   const label=labels[key]||supplementary[key];
   if(!label)throw Error('Etichetta mancante '+key);
   rows.push({key,en:[label.en,value('en')],it:[label.it,value('it')],ru:[null,value('ru')]});
 };
 if(r.kind!=='item'||r.status==='Unverified')return rows;
 const model=r.model&&motor.models.get(r.model);
 if(model?.car.keyItem===id&&model.cardDrive){
   const {code,key}=model.cardDrive,base=motor.plan(motor.stock(r.model)).base;
   add(key,both(code,code));
   ['tooltip_max_speed','cars_characteristic_acceleration','cars_characteristic_handling'].forEach((label,i)=>{
     if(Number.isFinite(base[stockBars[i]]))add(label,amount(base[stockBars[i]],' / 100'));
   });
   for(const [label,k] of [['seats','Posti'],['trunk','Celle bagagliaio'],['cargo','Slot Cargo']]){
     if(Number.isFinite(base[k]))add(label,amount(base[k]));
   }
 }
 if(r.type==='Belt')add('belt_slot_count',bonus(s.Tasche));
 if(r.type==='Backpack')add('stat_slot_count',bonus(s['Righe aggiunte']*db.rules.inventoryColumns));
 if(r.type==='Armor'){
   add('armor_resistance',amount(s['Blocco (%)'],'%'));
   add('capacity',amount(s['Protezione (punti)']));
 }
 if(r.type==='Armor plate'){
   const match=s.Effetto.match(/^(\d+) segment[oi] armatura$/);
   const count=match?Number(match[1]):null;
   add('stat_armor_restore_name',both(count?'+'+count+(count===1?' segment':' segments'):'N/A',count?'+'+s.Effetto:'N/A'));
 }
 if(r.type==='Medicine'){
   const heal=s.Effetto.match(/^(\d+) punti salute$/),timed=s.Effetto.match(/^(\d+) punti\/s per (\d+) s$/);
   if(heal)add('stat_healing_amount',bonus(Number(heal[1]),' HP'));
   if(timed){
     add('stat_effect_regenerate_amount',bonus(Number(timed[1]),' HP/s'));
     add('stat_effect_duration',amount(Number(timed[2]),' s'));
   }
 }
 if(r.type==='Grenade'){
   add('area',amount(s['Raggio di gioco (m)'],' m'));
   add('delay',amount(s['Attesa di gioco (s)'],' s'));
 }
 if(s?.Caricatore){
   const {base,count}=shot(r,1,db.comparison),factor=s['Moltiplicatore testa'];
   const points=(n,lang)=>Number.isFinite(n)?amount(n/count)(lang)+(count>1?'×'+count:''):'N/A';
   add('stat_damage',lang=>points(base,lang)+' / '+points(Number.isFinite(base)&&Number.isFinite(factor)?base*factor:null,lang));
   add('stat_shot_speed',amount(s['Cadenza (RPM)'],' RPM'));
   add('stat_magazine',amount(s.Caricatore));
 }
 if(id in m.breaching)add('defense_block_decoder_offense_stat_name',amount(m.breaching[id]));
 if(id in m.defense)add('defense_block_module_defense_stat_name',bonus(m.defense[id]));
 if(id in m.desk.bonuses)add('laundering_speed_tooltip',percent(m.desk.bonuses[id]));
 if(id in m.parallel)add('lab',bonus(m.parallel[id]));
 if(id in m.reactor){
   const value=m.reactor[id],label={leggermente:'Slight increase',sensibilmente:'Significant increase',notevolmente:'Great increase'}[value];
   add('quality',both(label,'Aumenta '+value));
 }
 if(id in m.alerts){
   const value=m.alerts[id],label={'tutti i giocatori nella zona':'All players in the area','il proprietario':'Owner','il proprietario e tutto il suo clan':'Owner and clan'}[value];
   add('alarm',both(label,value));
 }
 const {growUpgrades,freezeUpgrades,repacking}=db.rules.production;
 const grow=growUpgrades.find(v=>v.item===id),freeze=freezeUpgrades.find(v=>v.item===id);
 if(grow)add('bush_growth_rate',percent(grow.reduction*100));
 if(freeze)add('freezer_freezing_rate',percent(freeze.reduction*100));
 if(id in repacking.printers)add('cargo_exchange_workbench_upgrade_speedup_name',percent(repacking.printers[id]*100));
 if(id in repacking.toolboxes)add('cargo_exchange_workbench_upgrade_additional_name',bonus(repacking.toolboxes[id]));
 const opening=db.workbench.upgrades.find(v=>v.id===id);
 if(opening?.slots)add('cargo_open_workbench_upgrade_additional_slot_stat_name',bonus(opening.slots));
 if(opening?.reduction||id===db.workbench.unavailable)add('cargo_open_workbench_upgrade_speed_up_stat_name',percent(opening?.reduction??m.unavailableReduction));
 const set=db.rules.slots.findIndex(slot=>slot.unlock===id);
 if(set>=0)add('collection',()=>String(set+1)+' · '+db.rules.slots[set].name);
 const parts=motor.parts.get(id);
 if(parts?.length)vehicleRows(add,parts.map(p=>p.option));
 return rows;
}
