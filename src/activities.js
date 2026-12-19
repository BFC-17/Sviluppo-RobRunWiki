import {productionPanel} from './production.js';
import {stationsPanel,freezerOptions} from './stations.js';
import {freightVehicle} from './vehicle-model.js';
import {productionScenario} from './production-model.js';
import {vehiclePlan} from './garage.js';
import {label,db,byId,engine,state,form,fmt,field,metrics,money,pct,batchPrices,table,cell,cash,profit,link,section,source,heading,esc} from './ui.js';

import {known} from './economy.js';
const options=rows=>rows.map(r=>[r.id,r.variant?label(r):r.name+(r.rarity?' · '+r.rarity:'')]);
export function freightPlan(cargo,f=form('freight'),level=state.level){
 const requested=byId.get(f.vehicle);
 if(f.vehicle&&!freightVehicle(requested))f={...f,capacity:null,investment:null,missingPrice:null};
 const vehicle=freightVehicle(requested)?requested:byId.get('vehicle-longhorn-van');
 const plan=vehiclePlan(vehicle);
 const estimated=!!plan.estimate&&f.missingPrice==='list'&&!known(f.investment);
 const prices=estimated?plan.estimate:plan;
 const investment=f.investment??vehicle.rental??(f.purchaseScope==='unlock'?prices.withUnlock:prices.investment);
 const capacity=vehicle.maxCapacity===0?0:f.capacity??plan.capacity;
 const qty=f.qty===undefined?1:f.qty;
 const profile=form(cargo.id),offer=cargo.offers?.find(o=>o.vendorId===profile.vendor);
 const cost=offer?offer.price:profile.unitCost===undefined?cargo.offers?.[0]?.price??null:profile.unitCost;
 const result=engine.freight(cargo,level,qty,capacity,cost,f.tripCost??0,profile.minutes,f.target,investment);
 return {vehicle,capacity,qty,result,cost,investment,estimated,plan};
}
export function cargoTool(){
 const k='freight', f=form(k),c=byId.get(f.cargo)||db.cargo[0],{vehicle,capacity,qty,result:a,cost,investment,estimated,plan}=freightPlan(c);
 const rows=db.cargo.map(r=>{const p=freightPlan(r).result;return [cell(r.name,link(r)),cell(r.rarity),cash(p.gross),profit(p.net),profit(p.perTrip),profit(p.hourly)]});
 return heading('Cargo Calculator','Scegli il veicolo e valuta una consegna. Il tempo di viaggio comprende carico, tragitto e consegna.')+
 '<div class="mode-links">'+link(c)+link(vehicle)+'</div><div class="fields">'+field(k,'cargo','Cargo',c.id,{options:options(db.cargo)})+field(k,'vehicle','Veicolo',vehicle.id,{options:options(db.vehicles.filter(freightVehicle))})+
 field(k,'capacity','Slot Cargo disponibili',capacity,{step:1,max:vehicle.maxCapacity??vehicle.capacity})+field(k,'qty','Quantità',qty,{step:1})+
 (c.offers?.length?field(c.id,'vendor','Acquisizione',form(c.id).vendor||'manual',{options:[['manual','Costo personale'],...c.offers.map(o=>[o.vendorId,o.vendor+' · '+money(o.price)])]}):'')+
 (!form(c.id).vendor||form(c.id).vendor==='manual'?field(c.id,'unitCost','Costo per unità',cost):'')+field(k,'tripCost','Spese per viaggio',f.tripCost??0)+
 field(c.id,'minutes','Minuti per viaggio',form(c.id).minutes)+field(k,'target','Obiettivo di profitto',f.target)+
 field(k,'purchaseScope','Capitale iniziale',f.purchaseScope||'owned',{options:[['owned','Veicolo + componenti'],['unlock','Anche sblocco del veicolo']]})+
 (plan.estimate?field(k,'missingPrice','Ricambi senza offerta',estimated?'list':'verified',{options:[['verified','Solo prezzi verificati'],['list','Stima con il listino']]}):'')+
 field(k,'investment',estimated?'Investimento stimato':'Investimento veicolo',investment)+'</div>'+
 (plan.missingOffers.length?'<p class="muted" data-missing-offer>'+plan.missingOffers.map(p=>link(p.record)+' · listino '+money(p.list)).join(' · ')+'. Nessuna offerta verificata. '+(estimated?'Investimento e rientro stimati con il listino.':known(investment)?'Investimento personalizzato.':'Totale N/A. Puoi indicare il tuo investimento.')+'</p>':'')+
 (vehicle.rental!=null?'<p class="muted">Noleggio gratuito senza auto di proprietà. Puoi imputare un investimento personale.</p>':'')+
 metrics([['Ricavo totale',money(a.gross)],['Viaggi',fmt(a.trips)],['Net Profit',money(a.net)],['Media per viaggio',money(a.perTrip)],['Profitto orario',money(a.hourly)],['Viaggi per obiettivo',fmt(a.targetTrips)]])+
 '<p class="source">'+(a.trips>0?'I viaggi verso l’obiettivo ripetono un carico di '+fmt(Math.min(capacity,qty))+' unità.':vehicle.maxCapacity===0?'Questo veicolo non può trasportare Cargo.':'Il viaggio richiede una quantità e una capacità positive.')+' Svuota i campi di capacità e investimento per usare la configurazione di '+link(vehicle)+'.</p>'+
 section('Viaggio per Notoriety')+batchPrices('freight-levels',c,level=>freightPlan(c,f,level).result)+
 section('Confronto fra carichi')+'<p class="intro">Quantità, veicolo e spese per viaggio valgono per tutti i carichi. Tempi e costi unitari sono salvati per ciascun Cargo.</p>'+
 table('cargo-tool',['Cargo','Rarità','Ricavo totale','Net Profit','Profit per viaggio','Profit per ora'],rows,{initial:[3,-1]})+source(['cargo','vehicles','production']);
}
export const scenario=(type,rarity,level=state.level)=>productionScenario(db,engine,type,rarity,form(type),level);
export function activity(type){
 const farm=type==='plants', f=form(type),rarity=f.grade||'Uncommon',s=scenario(type,rarity),p=db.rules.production;
 const grades=p.reactors.map(r=>[r.rarity,r.rarity]);
 const bonusOptions=[[0,'Nessun extra'],...p.reservoir.extraBags.map(n=>[n,'+'+n+' per cespuglio'])];
 const farmInputs=field(type,'bushes','Cespugli',s.bushes,{min:1,max:p.growCapacity,step:1})+
   field(type,'bags','Sacchi per cespuglio',s.bags,{min:p.yieldRange[0],max:p.yieldRange[1],step:1})+
   field(type,'extraBags','Reservoir · scenario',f.extraBags||0,{options:bonusOptions});
 const upgrades=farm?p.growUpgrades:f.stage==='concentrate'?[]:p.freezeUpgrades;
 const modules=upgrades.map(u=>field(type,u.name,u.name+' (−'+fmt(u.reduction*100)+'%)',f[u.name]||'off',{options:[['off','Assente'],['on','Installato']]})).join('');
 const labFields=farm?'':field(type,'stage','Prodotto da vendere',f.stage||'crystals',{options:[['concentrate','Crystalline Concentrate'],['crystals','Hard Crystals'],['powder','Crystalline Powder']]})+
 (f.stage==='concentrate'?'':field(type,'freezer','Industrial Freezer',f.freezer||'auto',{options:freezerOptions(s.reactor.rarity)}))+
 field(type,'district','Insediamento adiacente a Laboratory',f.district||'off',{options:[['off','No'],['on','Sì']]})+(f.stage==='powder'?field(type,'powderYield','Sacchetti per cristallo (stima)',f.powderYield,{min:1,step:1}):'');
 const quality=rarity.toLowerCase(),reactorGrade=s.reactor.rarity.toLowerCase();
 const chain=farm?['cargo-growing-bush-'+quality,'grow-table-uncommon','cargo-mature-bush-'+quality,'harvest-bag-'+quality]:
  ['cargo-reagent-canisters-uncommon','chemical-reactor-'+reactorGrade,'cargo-crystalline-concentrate-'+quality,'industrial-freezer-'+s.freezer.rarity.toLowerCase(),'cargo-hard-crystals-'+quality,'lab-table-uncommon','crystalline-powder-'+quality];
 const stage=chain.map(id=>link(byId.get(id))).join(' → ');
 const mods=upgrades.length?'<p>Moduli disponibili · '+upgrades.map(u=>link(byId.get(u.item))).join(' · ')+'</p>':'';
 return heading(farm?'Plants & Farming':'Meth Production',farm?'Segui la crescita nel Grow Room e stima il valore dei sacchi per raccolto.':'Pianifica i cicli virtuali del Chemical Laboratory e il valore del Cargo prodotto.')+
 (farm?stationsPanel(type):productionPanel())+'<details class="panel copy"><summary>Fasi in gioco</summary><p>'+stage+'</p>'+mods+'<p>'+(farm?'Il Grow Table ospita fino a sei cespugli. Dopo la raccolta ogni cespuglio ricresce. La resa documentata è di 2–4 sacchi per cespuglio. Il calcolo iniziale usa la media ipotizzata di tre. Il prezzo dei semi è N/A.':'Ogni canister produce 4, 6 o 8 concentrati secondo il reattore. Il congelamento base dura 60 minuti. La qualità finale è una scelta di scenario. Il Lab Table può convertire i cristalli in Crystalline Powder in 10 secondi. La quantità di polvere per cristallo è N/A.')+'</p></details>'+
 section('Calcolatore del ciclo')+'<div class="fields">'+field(type,'grade',farm?'Qualità del cespuglio':'Qualità finale ipotizzata',rarity,{options:grades})+
 (farm?farmInputs:field(type,'reactor','Chemical Reactor',s.reactor.rarity,{options:grades}))+modules+
 labFields+field(type,'cost','Costi totali per ciclo',f.cost)+field(type,'investment','Investimento impianto',s.investment)+'</div>'+
 (farm?'<p class="source">Accanto a Reservoir ogni raccolta ha il '+pct(p.reservoir.chance*100)+' di probabilità di dare 1–2 sacchi extra. La simulazione applica l’esito scelto a ciascun cespuglio del lotto. <a href="#/mappa">Insediamenti sulla mappa</a></p>':'')+
 metrics([['Unità per ciclo',fmt(s.units)],['Minuti per ciclo',fmt(s.minutes)],['Ricavo stimato',money(s.gross)],['Net Profit',money(s.net)],['Profit per ora',money(s.hourly)],['ROI per ciclo',pct(s.roi)],['Rientro (ore)',fmt(s.payback)]])+
 '<button class="primary" data-start="'+type+'">Avvia timer del ciclo</button> <a class="btn" href="#/timers">Timer attivi</a>'+
 section('Ciclo per Notoriety')+batchPrices(type+'-levels',s.out,level=>scenario(type,rarity,level))+
 section('Confronto per qualità')+table(type+'-scenarios',['Qualità','Prodotto','Ricavo stimato','Net Profit','Profit per ora','Minuti','Unità','Costo per ciclo'],p.reactors.map(r=>{const b=scenario(type,r.rarity);return [cell(r.rarity,'<span class="'+r.rarity+'">'+r.rarity+'</span>'),cell(b.out.name,link(b.out)),cash(b.gross),profit(b.net),profit(b.hourly),cell(b.minutes,fmt(b.minutes)),cell(b.units,fmt(b.units)),cash(b.costs)]}))+
 source(['production','cargo','items','settlementBenefits'],'Stime di cicli consecutivi con la capacità di un impianto. Tempi di trasporto e attese fra le fasi esclusi.');
}
