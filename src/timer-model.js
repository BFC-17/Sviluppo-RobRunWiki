import {activeTimer,remaining,planStations} from './production-model.js';

export function makeTimer(name,duration,now,station=null,units=null){
 if(!Number.isFinite(duration)||duration<1||duration+now>=8.64e15)return null;
 return {id:crypto.randomUUID(),name,duration,station,units,end:now+duration};
}
export function startJobs(state,jobs,stations,now,materials=null){
 const batch=materials?crypto.randomUUID():null;
 let started=0;
 for(const job of jobs){
   if(!job.cycles||activeTimer(state.timers,job.id,now))continue;
   const station=stations.find(s=>s.id===job.id);
   if(!station)continue;
   const name=station.name||job.out.name+' #'+(stations.indexOf(station)+1);
   const timer=makeTimer(name,job.ms*job.cycles,now,job.id,job.units==null?null:job.units*job.cycles);
   if(timer){
     if(batch){
       const material=materials.find(m=>m.id===job.input);
       Object.assign(timer,{batch,cycles:job.cycles,output:job.out.id,input:job.input,available:material?.available??null});
     }
     state.timers.push(timer);started++;
   }
 }
 return started;
}
export function restartTimer(state,timer,now){
 if(!timer||!Number.isFinite(timer.duration)||timer.duration<1||now+timer.duration>=8.64e15)return false;
 if(timer.station&&state.timers.some(other=>other!==timer&&other.station===timer.station&&remaining(other,now)>0))return false;
 // Una ripetizione completata non riapre il vecchio piano e le sue scorte.
 if(timer.batch&&!remaining(timer,now)){
   timer.batch=crypto.randomUUID();
   timer.available=null;
 }
 timer.end=now+timer.duration;
 delete timer.remaining;
 return true;
}
export function togglePause(timer,now){
 const left=remaining(timer,now);
 if(!(left>0))return false;
 if(timer.end===null){
   timer.end=now+left;delete timer.remaining;
 }else{
   timer.remaining=left;timer.end=null;
 }
 return true;
}

export function startCycleTimers(db,engine,state,type,rows,now){
 const jobs=planStations(db,engine,state,type,rows,now).jobs;
 for(const j of jobs)j.cycles=j.timer||!j.ms?0:1;
 return startJobs(state,jobs,state.stations[type],now);
}

// Un piano mantiene il suo prodotto e le scorte di partenza anche quando
// cambia la selezione. I cicli completati restano nel totale fino all'ultimo.
export function activeBatches(state,now){
 const groups=new Map();
 for(const timer of state.timers){
   if(!timer.batch||!state.stations.production.some(s=>s.id===timer.station))continue;
   if(!groups.has(timer.batch))groups.set(timer.batch,[]);
   groups.get(timer.batch).push(timer);
 }
 return [...groups.values()].filter(rows=>rows.some(t=>remaining(t,now)>0)).map(rows=>{
   const cycles=rows.reduce((n,t)=>n+t.cycles,0);
   const units=rows.every(t=>t.units!=null)?rows.reduce((n,t)=>n+t.units,0):null;
   const finish=rows.every(t=>t.end)?Math.max(...rows.map(t=>t.end)):null;
   return {cycles,units,rows,finish,input:rows[0].input,available:rows[0].available};
 });
}
