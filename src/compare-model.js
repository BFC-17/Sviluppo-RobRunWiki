// Statistiche dello snapshot di ROB RUN. Le stime sono separate dai dati del server.
export const family=r=>r.name.replace(/ Mk\d+$/i,'');
export const mark=r=>r.name.match(/Mk\d+$/i)?.[0]||null;
export function differences(value,base){
  if(!Number.isFinite(value)||!Number.isFinite(base))return {delta:null,percent:null};
  return {delta:value-base,percent:base===0?null:100*(value-base)/Math.abs(base)};
}
// Le preferenze si applicano allo stesso modo alle schede e ai due confronti.
export function chartRules(config,state){
  return {...config,
    get showMeasurements(){return state.gameSamples===true},
    get showCurves(){return state.gameSamples!==true&&state.endpointsOnly!==true}
  };
}
// Una curva completa ha due punti interni e tre segmenti. Gli estremi sono
// letti dalla variante stessa. Un profilo incompleto conserva solo gli estremi.
export function curvePoints(r,rules){
  if(rules.showCurves===false||rules.showMeasurements)return [];
  const points=rules.curves?.[r.id],last=rules.plateaus?.[r.id];
  if(points?.length!==2||!last||!points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)))return [];
  const [[m1,v1],[m2,v2]]=points,[end,floor]=last;
  return r.stats['Portata (m)']<m1&&m1<m2&&m2<end&&v1<=Number(String(r.stats.Danno).split('×')[0])&&v1>=v2&&v2>=floor&&floor>=0 ? points : [];
}
const sampleStep=25;
export function distanceScale(rows,rules){
  const marks=new Set([1,5,10,20,25,50,75,100]);
  for(const r of rows){
    const {range,end}=shot(r,1,rules);
    for(const m of [range,end,...curvePoints(r,rules).map(([m])=>m)]){
      if(Number.isFinite(m)&&m>=1)marks.add(m);
    }
    if(rules.showMeasurements)rules.measurements?.[r.id]?.forEach((value,i)=>{
      if(Number.isFinite(value))marks.add((i+1)*sampleStep);
    });
  }
  const thresholds=[...marks].sort((a,b)=>a-b);
  return {thresholds,max:Math.ceil(thresholds.at(-1))+10};
}

// Ogni punto corrisponde a un metro. Un campione isolato non prolunga una linea.
export function plotSegments(points){
  const lines=[],samples=[];
  let line;
  points.forEach(({value,measured},i)=>{
    if(!Number.isFinite(value)||measured){
      line=null;
      if(measured&&Number.isFinite(value))samples.push([i+1,value]);
      return;
    }
    if(!line){line=[];lines.push(line)}
    line.push([i+1,value]);
  });
  return {lines,samples};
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
    if(valid&&meters>=end)value=floor*count;
    if(valid&&value===null){
      const points=curvePoints(r,rules);
      if(points.length){
        // Ogni valore in archivio è riferito a un solo impatto.
        const [first,second]=points;
        const a=meters<=first[0]?[range,unit]:meters<=second[0]?first:second;
        const b=meters<=first[0]?first:meters<=second[0]?second:[end,floor];
        value=(a[1]+(b[1]-a[1])*(meters-a[0])/(b[0]-a[0]))*count;
      }
    }
    if(value===null&&rules.showMeasurements&&meters%sampleStep===0){
      const point=rules.measurements?.[r.id]?.[meters/sampleStep-1];
      if(Number.isFinite(point)){value=point*count;measured=true}
    }
  }
  return {value,base,count,range,dps,measured,end:valid?end:null,minimum:valid?floor*count:null,drop:value!==null&&base?100*(base-value)/base:null};
}
export function protection(r,vest,meters,rules,estimate=false){
  const {value,measured}=shot(r,meters,rules),initial=vest.stats['Protezione (punti)'];
  const output={initial,value,measured,perHit:null,hits:null,seconds:null,remaining:[],estimate};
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
