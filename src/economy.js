export const known = value => typeof value === 'number' && Number.isFinite(value);
export const ratio = (value, cost) => known(value) && known(cost) && cost > 0 ? 100 * value / cost : null;
export function performance(net,minutes,investment){
  const hourly=known(net)&&known(minutes)&&minutes>0?net*60/minutes:null;
  return {hourly,payback:known(investment)&&investment>=0&&hourly>0?investment/hourly:null,investmentROI:ratio(net,investment)};
}
const difference = (value, cost) => known(value) && known(cost) ? value - cost : null;
const total = values => values.every(known) ? values.reduce((a,b) => a+b, 0) : null;
export function vehicleCosts(car,parts=0){
  const purchase=total([car.price,car.unlockTotal]);
  return {purchase,investment:total([car.price,parts]),withUnlock:total([purchase,parts])};
}
const whole = value => Number.isSafeInteger(value) && value >= 0;
const costValue = value => known(value) && value >= 0;
export function economy(rules) {
  function sale(base, vendor, level, quantity = 1, cost = null, operating = 0) {
    const multiplier = rules.modifiers[vendor]?.[rules.levels.indexOf(level)] ?? null;
    const unit = costValue(base) && known(multiplier) ? Math.round((base * multiplier + Number.EPSILON) * 1e6) / 1e6 : null;
    const final = known(unit) ? Math.round(unit) : null;
    const gross = whole(quantity) && known(final) ? (vendor==='smuggler'?Math.round(unit*quantity):quantity*final) : null;
    const acquisition = whole(quantity) && costValue(cost) ? quantity * cost : null;
    const costs = known(acquisition) && costValue(operating) ? acquisition + operating : null;
    const net = difference(gross, costs);
    return {multiplier, final, gross, acquisition, operating, costs, net, additional:difference(gross, whole(quantity) && known(base) ? quantity * base : null),roi:ratio(net,costs),margin:ratio(net,gross)};
  }
  function variesByLevel(record){
    if(!record||!['item','vehicle','cargo'].includes(record.kind)||record.type==='Cash'||record.sellable===false||!known(record.base)||record.base<=0)return false;
    const vendor=record.kind==='cargo'?'smuggler':'fence';
    const prices=rules.levels.map(l=>sale(record.base,vendor,l).final).filter(known);
    return new Set(prices).size>1;
  }
  function collection(set, byId, level, inventory = {}, choices = {}, fee = 0) {
    const requiredByItem = new Map();
    const rows = set.requirements.map((req,index) => {
      const options = [req.item,...(req.alternatives || [])];
      const id = options.includes(choices[index]) ? choices[index] : req.item;
      const item = byId.get(id);
      const unit = sale(item?.base, item?.type==='Cash'?'cash':'fence', level).final;
      const previous = requiredByItem.get(id) || 0;
      const threshold = previous + req.quantity;
      requiredByItem.set(id, threshold);
      const available = whole(inventory[id]) ? inventory[id] : 0;
      const owned = Math.min(req.quantity, Math.max(0, available - previous));
      return {id, options, unit, threshold, required:req.quantity, owned, missing:req.quantity-owned,
        value:known(unit)?unit*req.quantity:null, held:owned===0?0:known(unit)?unit*owned:null,
        missingValue:req.quantity===owned?0:known(unit)?unit*(req.quantity-owned):null};
    });
    const value = total(rows.map(r=>r.value));
    const reward = sale(byId.get(set.crate)?.base,'smuggler',level).gross;
    const profit = difference(difference(reward, costValue(fee)?fee:null),value);
    const count = total(rows.map(r=>r.required));
    return {rows, value, reward, profit, percent:ratio(profit,value), count, completion:ratio(total(rows.map(r=>r.owned)),count),
      held:total(rows.map(r=>r.held)), missingValue:total(rows.map(r=>r.missingValue)),
      action:!known(profit)?'N/A':profit>0?'Complete Collection':profit<0?'Sell Items Individually':'Same Value'};
  }
  function cheapest(set, byId, level) {
    const choices = {};
    for(const [index,req] of set.requirements.entries()) {
      const options = [req.item,...(req.alternatives||[])].map(id=>{
        const item=byId.get(id);
        return {id,price:sale(item?.base,item?.type==='Cash'?'cash':'fence',level).final};
      });
      if(options.some(o=>!known(o.price))) return null;
      choices[index] = options.sort((a,b)=>a.price-b.price)[0].id;
    }
    return choices;
  }
  function freight(cargo, level, quantity, capacity, unitCost, tripCost, minutes, target, investment) {
    const trips = whole(quantity) && whole(capacity) && capacity>0 ? Math.ceil(quantity/capacity) : null;
    const result = sale(cargo.base,'smuggler',level,quantity,unitCost,known(trips)&&costValue(tripCost)?trips*tripCost:null);
    const fullLoad = trips!==null && capacity>0 ? sale(cargo.base,'smuggler',level,Math.min(capacity,quantity),unitCost,tripCost).net : null;
    const duration=trips>0 && known(minutes) && minutes>0 ? minutes*trips : null;
    return {...result,trips,duration,units:quantity,...performance(result.net,duration,investment),
      perTrip:trips>0&&known(result.net)?result.net/trips:null,
      targetTrips:known(target)&&target>=0&&fullLoad>0?Math.ceil(target/fullLoad):null};
  }
  function cycle(output,vendor,level,units,cost,minutes,investment) {
    const {gross,final,multiplier,additional}=sale(output?.base,vendor,level,units);
    const costs=costValue(cost)?cost:null;
    const net=difference(gross,costs);
    return {gross,final,multiplier,additional,costs,units,net,roi:ratio(net,costs),...performance(net,minutes,investment)};
  }
  return {variesByLevel,sale,collection,cheapest,freight,cycle};
}

