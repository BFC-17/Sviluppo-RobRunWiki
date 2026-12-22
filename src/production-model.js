import {known} from './economy.js';
export function repackingScenario(db,engine,settings,level){
 const rule=db.rules.production.repacking,get=id=>db.byId.get(id);
 const parts=Object.keys(rule.printers).filter(id=>settings[id]==='on');
 const capacity=1+(rule.toolboxes[settings.toolbox]||0);
 const minutes=rule.minutes*(1-parts.reduce((sum,id)=>sum+rule.printers[id],0));
 if(rule.toolboxes[settings.toolbox])parts.push(settings.toolbox);
 const investment=[rule.station,...parts].reduce((sum,id)=>sum+get(id).list,0);
 const input=get(rule.input),out=get(settings.district==='on'?rule.districtOutput:rule.output);
 const offer=input.offers.find(o=>o.vendorId===(settings.vendor||'motel-cargo'));
 const unitCost=settings.vendor==='manual'?settings.unitCost:offer?.price;
 const expenses=settings.expenses===undefined?0:settings.expenses;
 const cost=known(unitCost)&&known(expenses)?unitCost*capacity+expenses:null;
 return {out,minutes,capacity,cost,investment,...engine.cycle(out,'smuggler',level,capacity,cost,minutes,investment)};
}
export function freezerCapacity(db,rarity){
 const recipe=db.recipes.find(r=>r.station==='industrial-freezer-'+rarity.toLowerCase());
 if(!Number.isInteger(recipe?.capacity)||recipe.capacity<1)throw Error('Industrial Freezer · '+rarity);
 return recipe.capacity;
}
export function productionScenario(db,engine,type,rarity,f,level){
 const p=db.rules.production;
 const farm=type==='plants';
 const reactor=p.reactors.find(r=>r.rarity===f.reactor)??p.reactors[0];
 const freezer=p.reactors.find(r=>r.rarity===f.freezer)??reactor;
 const reduction=p.growUpgrades.reduce((v,u)=>v+(f[u.name]==='on'?u.reduction:0),0);
 const bushes=f.bushes===undefined?1:f.bushes, bags=f.bags===undefined?3:f.bags;
 const powder=!farm&&f.stage==='powder',concentrate=!farm&&f.stage==='concentrate';
 const district=f.district==='on'?p.labDistrictReduction:0;
 const freezeReduction=p.freezeUpgrades.reduce((sum,u)=>sum+(f[u.name]==='on'?u.reduction:0),district);
 const bonus=Number(f.extraBags);
 const extraBags=farm&&p.reservoir.extraBags.includes(bonus)?bonus:0;
 let units=reactor.outputs;
 if(farm)units=known(bushes)&&known(bags)?bushes*(bags+extraBags):null;
 if(powder)units=known(f.powderYield)?f.powderYield*reactor.outputs:null;
 const labSlots=1+(powder&&f['laboratory-scales-uncommon']==='on'?db['module-effects'].parallel['laboratory-scales-uncommon']:0);
 // Si pianificano fasi consecutive per canister. La durata esatta del
 // reattore deriva dal singolo risultato, prima di ogni arrotondamento.
 const phases=[];
 const phase=(name,count,ms)=>phases.push({name,count,ms:Math.round(ms*count)});
 if(farm){
   phase('Crescita',1,p.growMinutes*60000*(1-reduction));
   if(bushes)phase('Raccolto',bushes,p.harvestSeconds*1000);
 }else{
   phase('Chemical Reactor',reactor.outputs,reactor.resultTickMs*(1-district));
   if(!concentrate){
     const batches=Math.ceil(reactor.outputs/freezerCapacity(db,freezer.rarity));
     phase('Industrial Freezer',batches,p.freezeMinutes*60000*(1-freezeReduction));
   }
   if(powder)phase('Lab Table',Math.ceil(reactor.outputs/labSlots),p.powderSeconds*1000*(1-district));
 }
 const cycleMs=phases.reduce((sum,p)=>sum+p.ms,0);
 const minutes=cycleMs/60000;
 const productId=(farm?'harvest-bag-':powder?'crystalline-powder-':concentrate?'cargo-crystalline-concentrate-':'cargo-hard-crystals-')+rarity.toLowerCase();
 const out=(farm||powder?db.items:db.cargo).find(r=>r.id===productId);
 const gear=farm?p.growUpgrades:concentrate?[]:p.freezeUpgrades;
 const stationPrice=farm?db.items.find(r=>r.id==='grow-table-uncommon').list:reactor.price+(concentrate?0:freezer.freezerPrice)+(powder?db.items.find(r=>r.id==='lab-table-uncommon').list:0);
 const baseInvestment=stationPrice+gear.reduce((v,u)=>v+(f[u.name]==='on'?u.price:0),0);
 const investment=f.investment??baseInvestment;
 return {out,minutes,cycleMs,phases,units,investment,reactor,freezer,bushes,bags,...engine.cycle(out,farm||powder?'fence':'smuggler',level,units,f.cost,minutes,investment)};
}

export function stationModules(db,type,f){
 const farm=type==='plants',p=db.rules.production;
 const ids=farm?p.growUpgrades.map(u=>u.item):[
   ...db.recipes.find(r=>r.station==='chemical-reactor-'+(f.reactor||'Uncommon').toLowerCase()).mods,
   ...(f.stage==='concentrate'?[]:p.freezeUpgrades.map(u=>u.item)),
   ...(f.stage==='powder'?Object.keys(db['module-effects'].parallel):[])
 ];
 return ids.map(id=>{
   const upgrade=[...p.growUpgrades,...p.freezeUpgrades].find(u=>u.item===id);
   const key=upgrade?.name||id;
   return {id,key,active:f[key]==='on',reduction:upgrade?.reduction??null};
 });
}
export function stationCycle(db,engine,type,config,level){
 const result=productionScenario(db,engine,type,config.grade||'Uncommon',config,level);
 const {cycleMs,phases,units,out}=result;
 const farm=type==='plants';
 return {ms:cycleMs>0&&(!farm||result.bushes>0)?cycleMs:null,phases,
   units,out,input:farm?'cargo-growing-bush-'+out.rarity.toLowerCase():'cargo-reagent-canisters-uncommon',
   inputQty:farm?result.bushes:1,reusable:farm};
}
export function remaining(timer,now){
 return !timer?0:timer.end===null?timer.remaining:Math.max(0,timer.end-now);
}
export function activeTimer(timers,id,now){
 return timers.find(t=>t.station===id&&remaining(t,now)>0);
}
// Simulazione di pianificazione, non una regola di assegnazione del server.
// Cerca il primo istante in cui i cicli interi coprono la richiesta. A parità
// di scadenza mantiene l'ordine delle postazioni. Un timer in pausa non ha ETA.
export function schedule(rows,requested=null,stock={}){
 const jobs=rows.map(row=>({...row,cycles:0,finish:null}));
 const eligible=jobs.filter(j=>Number.isSafeInteger(j.ms)&&j.ms>0&&j.wait!=null);
 let missingYield=false;
 if(requested===null){
   for(const j of eligible)j.cycles=1;
 }else if(Number.isSafeInteger(requested)&&requested>0&&eligible.length){
   const valid=eligible.filter(j=>Number.isSafeInteger(j.units)&&j.units>0);
   if(!valid.length)missingYield=true;
   else{
     const cyclesAt=(j,ms)=>Math.max(0,Math.floor((ms-j.wait)/j.ms));
     const total=ms=>valid.reduce((sum,j)=>sum+j.units*cyclesAt(j,ms),0);
     let lo=0,hi=Math.min(...valid.map(j=>j.wait+j.ms*Math.ceil(requested/j.units)));
     if(!Number.isSafeInteger(hi)||hi>8e15)throw RangeError('Durata fuori limite');
     while(lo<hi){
       const mid=lo+Math.floor((hi-lo)/2);
       if(total(mid)>=requested)hi=mid;else lo=mid+1;
     }
     let left=requested-total(hi-1);
     for(const j of valid){
       j.cycles=cyclesAt(j,hi-1);
       if(left>0&&cyclesAt(j,hi)>j.cycles){j.cycles++;left-=j.units}
     }
   }
 }
 const used=jobs.filter(j=>j.cycles>0),needs=new Map();
 let units=used.length?0:null,cycles=0,next=null,finish=null;
 for(const j of used){
   j.finish=j.wait+j.ms*j.cycles;
   finish=Math.max(finish??0,j.finish);
   next=Math.min(next??Infinity,j.wait+j.ms);
   units=units===null||j.units==null?null:units+j.units*j.cycles;
   cycles+=j.cycles;
   if(j.input)needs.set(j.input,(needs.get(j.input)||0)+j.inputQty*(j.reusable?1:j.cycles));
 }
 const materials=Array.from(needs,([id,required])=>{
   const available=stock[id]??null;
   return {id,required,available,missing:available==null?null:Math.max(0,required-available)};
 });
 return {jobs,cycles,units,next,finish,materials,missingYield,shortage:materials.some(m=>m.missing>0)};
}
export function planStations(db,engine,state,type,stations,now){
 const lab=type==='production';
 const rows=stations.map(({id,config})=>{
   const timer=activeTimer(state.timers,id,now);
   const f=lab?{...config,stage:state.forms.production?.stage||'crystals',powderYield:state.forms.production?.powderYield}:config;
   const wait=timer?.end===null?null:remaining(timer,now);
   return {id,wait,timer,...stationCycle(db,engine,type,f,state.level)};
 });
 return schedule(rows,lab?state.planner.quantity??null:null,state.planner.stock);
}
