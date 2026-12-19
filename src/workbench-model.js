export function baseSeconds(cargo,rule){
 if(!rule.cargo.includes(cargo.id)||cargo.openTime===null)return null;
 const match=/^(\d+)\s*(h|min|s)$/.exec(cargo.openTime);
 if(!match||+match[1]<=0)throw Error('Durata non valida · '+cargo.id);
 return Number(match[1])*({h:3600,min:60,s:1})[match[2]];
}
export function opening(cargo,rule,ids,byId){
 const base=baseSeconds(cargo,rule);
 if(base===null)return null;
 const installed=rule.upgrades.filter(u=>ids.includes(u.id));
 if(ids.length!==installed.length)throw Error('Combinazione non supportata');
 const reduction=installed.reduce((r,u)=>r+u.reduction,0);
 const slots=rule.baseSlots+installed.reduce((r,u)=>r+u.slots,0);
 const seconds=base*(100-reduction)/100;
 if(seconds<=0)throw Error('Durata fuori dai limiti');
 const prices=installed.map(u=>byId.get(u.id)?.list);
 const cost=prices.every(Number.isFinite)?prices.reduce((s,n)=>s+n,0):null;
 const hourly=slots*3600/seconds;
 return {base,reduction,slots,seconds,saved:base-seconds,rate:(base/seconds-1)*100,cost,hourly,daily:24*hourly};
}
export function combinations(rule){
 return rule.upgrades.reduce((rows,u)=>[...rows,...rows.map(ids=>[...ids,u.id])],[[]]);
}
