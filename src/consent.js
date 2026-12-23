// Cambiare versione solo per modifiche sostanziali a finalità e servizi.
export const policyVersion='1.0';
export const privacyKey='rob-run-privacy.v1';
export const purposes=['functional','analytics','advertising'];
export function consentManager({access=()=>localStorage,services=[],cmp=null,clock=()=>Date.now()}={}){
 const enabled=purposes.filter(p=>services.some(s=>s.purpose===p));
 const scope=enabled.join(',');
 let current=null,volatile=false;
 const running=new Set();
 function valid(row){
   return row?.version===policyVersion&&row.scope===scope&&Number.isSafeInteger(row.date)&&row.date>0&&row.date<=clock()
     &&Object.keys(row.allowed||{}).length===enabled.length&&enabled.every(p=>typeof row.allowed[p]==='boolean');
 }
 function apply(row){
   current=valid(row)?row:null;
   for(const service of services){
     const allowed=enabled.includes(service.purpose)&&current?.allowed[service.purpose]===true;
     if(!allowed&&running.delete(service))service.stop();
     if(allowed&&!running.has(service)){service.start();running.add(service)}
   }
 }
 function restore(){
   if(cmp)return;
   try{
     const storage=access();
     let row=JSON.parse(storage.getItem(privacyKey)??'null');
     // Stesse finalità locali della prima edizione. Non estendere a nuovi servizi.
     if(row?.version==='1.0-draft'&&scope==='functional'&&row.scope===scope){
       row={...row,version:policyVersion};
       if(valid(row))storage.setItem(privacyKey,JSON.stringify(row));
     }
     apply(row);volatile=false;
   }
   catch{apply(null);volatile=true}
 }
 function choose(values={}){
   if(cmp)return;
   const allowed=Object.fromEntries(enabled.map(k=>[k,values[k]===true]));
   const next={version:policyVersion,scope,date:clock(),allowed};
   try{access().setItem(privacyKey,JSON.stringify(next));volatile=false}
   catch{volatile=true;try{access().removeItem(privacyKey)}catch{}}
   apply(next);
 }
 function forget(){
   if(cmp)return;
   apply(null);
   try{access().removeItem(privacyKey);volatile=false}catch{volatile=true}
 }
 // Una CMP configurata è l'unica autorità. Il suo adattatore deve validare i segnali TCF.
 if(cmp)cmp.subscribe(apply);else restore();
 return {enabled,cmp,choose,forget,restore,get current(){return current},get volatile(){return volatile}};
}
