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
export function productionScenario(db,engine,type,rarity,f,level){
 const p=db.rules.production;
 const farm=type==='plants';
 const reactor=p.reactors.find(r=>r.rarity===(f.reactor||'Uncommon'));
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
 const minutes=farm?p.growMinutes*(1-reduction)+p.harvestSeconds*(bushes??0)/60:reactor.minutes*(1-district)+(concentrate?0:p.freezeMinutes*(1-freezeReduction))+(powder?reactor.outputs*p.powderSeconds/60*(1-district):0);
 const productId=(farm?'harvest-bag-':powder?'crystalline-powder-':concentrate?'cargo-crystalline-concentrate-':'cargo-hard-crystals-')+rarity.toLowerCase();
 const out=(farm||powder?db.items:db.cargo).find(r=>r.id===productId);
 const gear=farm?p.growUpgrades:concentrate?[]:p.freezeUpgrades;
 const stationPrice=farm?db.items.find(r=>r.id==='grow-table-uncommon').list:reactor.price+(concentrate?0:reactor.freezer)+(powder?db.items.find(r=>r.id==='lab-table-uncommon').list:0);
 const baseInvestment=stationPrice+gear.reduce((v,u)=>v+(f[u.name]==='on'?u.price:0),0);
 const investment=f.investment??baseInvestment;
 return {out,minutes,units,investment,reactor,bushes,bags,...engine.cycle(out,farm||powder?'fence':'smuggler',level,units,f.cost,minutes,investment)};
}
