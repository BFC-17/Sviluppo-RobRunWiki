import {carriesCargo} from './vehicle-model.js';

export const plotSlots=['main','secondary','secondary','fence'];
export const orders=['count','waste','cost'];
export const filters=['all','single','mixed','exact'];
const sum=(list,fn)=>list.reduce((total,x,i)=>total+fn(x,i),0);
const amount=(value,max)=>Number.isSafeInteger(value)?Math.min(max,Math.max(0,value)):0;
export function plot(db,form={}){
 const rules=db.raid,defense=db['module-effects'].defense;
 return plotSlots.map((group,i)=>{
   const id=form['slot'+i],structure=rules.structures[id];
   if(structure?.group!==group||structure.technical)return {group,i,total:0};
   const {base,slots}=structure;
   let free=slots;
   const fuses=Object.entries(defense).map(([item,power])=>{
     const key=i+'-'+item,n=amount(form[key],free);
     free-=n;
     return {item,power,key,n,value:n*power};
   });
   const bonus=form.bunker===true&&slots?rules.bunker:0;
   const added=sum(fuses,f=>f.value);
   return {id,i,group,base,slots,bonus,added,total:base+bonus+added,free,fuses};
 });
}
export function normalizeRaid(db,form={}){
 const out={bunker:form.bunker===true,order:orders.includes(form.order)?form.order:orders[0],filter:filters.includes(form.filter)?form.filter:filters[0]};
 for(const p of plot(db,form))if(p.id){
   out['slot'+p.i]=p.id;
   for(const f of p.fuses)out[f.key]=f.n;
 }
 return out;
}

const compare=(a,b,key)=>a[key]-b[key]||a.waste-b.waste||a.count-b.count||a.cost-b.cost;
const keep=(map,row,key)=>{
 const prior=map.get(row.mask);
 if(!prior||compare(row,prior,key)<0)map.set(row.mask,row);
};
const zero=n=>({mask:0,count:0,cost:0,power:0,waste:0,qty:Array(n).fill(0)});
// At each exact power keep only the best prefix per set of decoder types.
// Stop at the first successful breach. No excess carries to another panel.
function panel(target,types,key){
 const states=Array.from({length:target},()=>new Map()),out=new Map();
 states[0].set(0,zero(types.length));
 for(let k=0;k<target;k++)for(const row of states[k].values()){
   for(const [i,t] of types.entries()){
     const power=k+t.power,qty=row.qty.slice();
     qty[i]++;
     const waste=Math.max(0,power-target);
     if(waste&&types.some((d,j)=>qty[j]&&d.power<=waste))continue;
     const next={mask:row.mask|(1<<i),count:row.count+1,cost:row.cost+t.cost,power,waste,qty};
     keep(power<target?states[power]:out,next,key);
   }
 }
 return out;
}
export function combinations(parts,types){
 const active=parts.filter(p=>p.total>0);
 if(!active.length)return [];
 const unique=new Map();
 for(const key of orders){
   let plans=new Map([[0,{...zero(types.length),steps:[]}]]);
   for(const part of active){
     const choices=panel(part.total,types,key),next=new Map();
     for(const a of plans.values())for(const b of choices.values()){
       keep(next,{mask:a.mask|b.mask,count:a.count+b.count,cost:a.cost+b.cost,
         power:a.power+b.power,waste:a.waste+b.waste,qty:a.qty.map((n,i)=>n+b.qty[i]),
         steps:[...a.steps,{...b,i:part.i}]},key);
     }
     plans=next;
   }
   for(const row of plans.values())unique.set(row.qty.join(','),row);
 }
 const rows=[...unique.values()];
 for(const row of rows){
   row.mixed=row.qty.filter(Boolean).length>1;
   row.best=orders.filter(k=>Number.isFinite(row[k])&&row[k]===Math.min(...rows.map(r=>r[k])));
 }
 return rows;
}
export function ranked(rows,filter,order){
 return rows.filter(r=>filter==='exact'?!r.waste:filter==='single'?!r.mixed:filter==='mixed'?r.mixed:true)
   .sort((a,b)=>compare(a,b,order));
}

// Rack permutations within a vehicle are equivalent. Keep actual garage plans.
export function transportOptions(motor){
 const options=[];
 for(const {car,slots} of motor.models.values()){
   if(!carriesCargo(car))continue;
   const racks=slots.filter(s=>s.family==='Portacarichi');
   function visit(i,cfg,start){
     const plan=motor.plan(motor.stock(car.id,cfg));
     if(plan.capacity>0&&plan.capacity<=car.maxCapacity)options.push(plan);
     if(i===racks.length)return;
     const slot=racks[i];
     for(const [j,p] of slot.options.entries())if(j>=start)visit(i+1,{...cfg,[slot.id]:p.item},j);
   }
   visit(0,{},0);
 }
 return options;
}
export function cargoDemand(db,room,count){
 const slots=id=>db.byId.get(id)?.cargoSlots??db.rules.cargoSlots;
 const fixed=room.reported||[];
 const perVariant=room.variants?Math.max(...room.variants.map(slots)):db.rules.cargoSlots;
 let remaining=count,total=0;
 for(const [id,n] of fixed){
   const take=Math.min(remaining,n);
   total+=take*slots(id);remaining-=take;
 }
 const reserved=Math.min(remaining,room.guaranteed||0);
 return total+reserved*perVariant+(remaining-reserved)*db.rules.cargoSlots;
}
export const fleetOrders=['vehicles','racks','waste','cost'];
export function fleets(options,players,demand,order='vehicles'){
 if(!Number.isSafeInteger(demand)||demand<1||![1,2,3].includes(players))return [];
 const candidates=[];
 function visit(cars,start,capacity,seats){
   if(seats>=players){
     const trips=Math.ceil(demand/capacity);
     const racks=sum(cars,p=>p.picks.length),vehicles=cars.length;
     const cost=cars.every(p=>Number.isFinite(p.investment))?sum(cars,p=>p.investment):null;
     candidates.push({cars,vehicles,capacity,seats,racks,trips,cost,waste:capacity*trips-demand});
     if(trips===1)return;
   }
   if(cars.length===players)return;
   for(let i=start;i<options.length;i++){
     const p=options[i];visit([...cars,p],i,capacity+p.capacity,seats+p.car.stats.Posti);
   }
 }
 visit([],0,0,0);
 const min=Math.min(...candidates.map(c=>c.trips));
 const rows=candidates.filter(r=>r.trips===min);
 const metric=(r,k)=>r[k]??Infinity;
 const keys=[order,...fleetOrders.filter(k=>k!==order)];
 rows.sort((a,b)=>keys.map(k=>metric(a,k)-metric(b,k)).find(Boolean)||0);
 const best=Object.fromEntries(fleetOrders.map(k=>[k,Math.min(...rows.map(r=>metric(r,k)))]));
 // Collapse equivalent vehicle sets and retain leaders for each priority.
 const seen=new Set(),results=[];
 for(const row of rows){
   const signature=row.cars.map(c=>c.car.id).join(',');
   if(seen.has(signature))continue;
   seen.add(signature);
   row.best=fleetOrders.filter(k=>row[k]===best[k]);
   results.push(row);
 }
 return results;
}
