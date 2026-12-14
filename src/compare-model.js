// Statistiche dello snapshot di ROB RUN. Le stime sono separate dai dati del server.
export const family=r=>r.name.replace(/ Mk\d+$/i,'');
export const mark=r=>r.name.match(/Mk\d+$/i)?.[0]||null;
export function differences(value,base){
  if(!Number.isFinite(value)||!Number.isFinite(base))return {delta:null,percent:null};
  return {delta:value-base,percent:base===0?null:100*(value-base)/Math.abs(base)};
}
export function shot(r,meters,rules){
  const stats=r.stats,range=stats['Portata (m)'],rpm=stats['Cadenza (RPM)'];
  const [unit,count=1]=String(stats.Danno).split('×').map(Number);
  const base=unit>0&&count>0?unit*count:null;
  const dps=base&&rpm>0?base*rpm/60:null;
  let value=null;
  const [end,floor]=rules.plateaus?.[r.id]||[];
  const valid=Number.isFinite(end)&&Number.isFinite(floor)&&end>range&&floor>=0;
  let measured=false;
  if(Number.isFinite(meters)&&meters>=1&&range>0&&base){
    if(meters<=range)value=base;
    // Solo intervalli documentati e adiacenti. Nessuna estrapolazione.
    let x=range,y=base;
    for(const [end,atEnd] of rules.curves[r.id]||[]){
      if(!(end>x&&Number.isFinite(atEnd)&&atEnd>=0))break;
      if(meters>x&&meters<=end){value=y+(atEnd-y)*(meters-x)/(end-x);break}
      x=end;y=atEnd;
    }
    if(valid&&meters>=end)value=floor*count;
    if(value===null&&rules.showMeasurements&&meters%25===0){
      const point=rules.measurements?.[r.id]?.[meters/25-1];
      if(Number.isFinite(point)){value=point*count;measured=true}
    }
  }
  return {value,base,count,range,dps,measured,end:valid?end:null,minimum:valid?floor*count:null,drop:value!==null&&base?100*(base-value)/base:null};
}
export function protection(r,vest,meters,rules,estimate=false){
  const {value}=shot(r,meters,rules),initial=vest.stats['Protezione (punti)'];
  const output={initial,value,perHit:null,hits:null,seconds:null,remaining:[],estimate};
  // La regola della community va richiesta esplicitamente.
  const factor=estimate?rules.comparisonModel[vest.id]:rules.serverRules[vest.id]?.[r.id];
  if(!(initial>0&&value>0&&Number.isFinite(factor)&&factor>0))return output;
  const perHit=value*factor,hits=Math.ceil(initial/perHit);
  if(!Number.isSafeInteger(hits)||hits>1000)return output;
  const rpm=r.stats['Cadenza (RPM)'],capacity=r.stats.Caricatore;
  const seconds=rpm>0&&hits<=capacity?(hits-1)*60/rpm:null;
  const remaining=Array.from({length:hits},(_,j)=>Math.max(0,initial-perHit*(j+1)));
  return {...output,perHit,hits,seconds,remaining};
}
