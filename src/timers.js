import {db,state,engine,esc,form,field,heading,section,image,save,notify} from './ui.js';
import {planStations,stationCycle,remaining} from './production-model.js';
import {makeTimer,startCycleTimers,togglePause,restartTimer} from './timer-model.js';
import {t,clockTime} from './i18n.js';
import {alertControls} from './timer-audio.js';
import {duration} from './stations.js';

const types={plants:'Coltivazione',production:'Laboratorio',workbench:'Cargo Workbench',collections:'Collection Table'};
const urls={plants:'plants',production:'production',workbench:'cargo',collections:'collections'};
const typeOf=f=>Object.hasOwn(types,f.type)?f.type:Object.keys(types).find(k=>types[k]===f.type)||'plants';

export function timerList(){
 const f=form('timers'),type=typeOf(f),list=state.stations[type],now=Date.now();
 const configured=list?.length&&f.mode==='stations';
 const rows=configured?planStations(db,engine,state,type,list,now).jobs:[];
 const chooser=field('timers','type','Attività',type,{options:Object.entries(types)})+
 (list?.length?field('timers','mode','Modalità',f.mode||'quick',{options:[['quick','Timer rapido'],['stations','Postazioni configurate']]}):'');
 const none=configured&&rows.every(job=>job.timer||!job.ms);
 const choices=rows.map((job,i)=>{
   const s=list[i],busy=!!job.timer;
   return '<label class="timer-choice"><input type="checkbox" data-time-choice="'+s.id+'" '+(busy||!job.ms?'disabled':'checked')+'>'+
    image(job.out,'sm')+'<span translate="no">'+esc(s.name||job.out.name+' #'+(i+1))+'</span><b>'+
    (busy?(job.timer.end===null?'In pausa':'In corso'):duration(job.ms))+'</b></label>';
 }).join('');
 const setup=type==='plants'?'Configura tavoli':type==='production'?'Configura laboratori':'Apri';
 const events=state.timers.map(timer=>{
   const left=remaining(timer,now),paused=timer.end===null;
   return '<div class="panel timer"><div><strong'+(timer.station?' translate="no"':'')+'>'+esc(timer.name)+'</strong>'+
     (timer.units!=null?' × '+timer.units:'')+'<br><small>'+(paused?'In pausa':clockTime(timer.end))+'</small>'+
     (timer.duration?'<progress aria-label="Timer" max="'+timer.duration+'" value="'+(timer.duration-left)+'" data-progress="'+timer.id+'"></progress>':'')+
     '</div><time data-until="'+(paused?'':timer.end)+'" '+(paused?'data-paused="'+left+'"':'')+'></time>'+
     (left?'<button data-pause="'+timer.id+'">'+(paused?'Riprendi':'Pausa')+'</button>':'')+
     (timer.duration?'<button data-restart-timer="'+timer.id+'" title="'+esc(t('timer.repeatHint',{time:duration(timer.duration)}))+'">↻ '+esc(t('timer.repeat'))+'</button>':'')+
     '<button class="danger" data-remove-timer="'+timer.id+'">'+(left?'Annulla':'Rimuovi')+'</button></div>';
 }).join('');
 return heading('Timer di produzione','Le scadenze sono salvate su questo dispositivo e proseguono anche a pagina chiusa.')+
   '<div class="timer-setup"><section class="panel timer-controls"><div class="fields">'+chooser+
   (configured?'':field('timers','minutes','Durata in minuti',f.minutes,{min:0.01}))+'</div>'+
   (configured?'<div class="timer-picks">'+(none?'':'<button data-pick-all>Seleziona tutti</button>')+choices+'</div>':'')+
   '<div class="station-actions"><button class="primary" data-start="'+(configured?'stations':'manual')+'" '+(none?'disabled':'')+'>Avvia timer</button><a class="btn" href="#/'+urls[type]+'">'+setup+' ↗</a></div></section>'+alertControls()+'</div>'+
   section('Scadenze')+(events||'<p class="muted">Nessun timer attivo.</p>');
}
export function startTimer(type){
 const now=Date.now(),f=form('timers');
 if(type==='eviction'){
   const timer=makeTimer('Eviction Right',db.christmas.eviction.seconds*1000,now);
   if(!timer)return false;
   state.timers.push(timer);
   return true;
 }
 if(type==='stations'){
   const key=typeOf(f),list=state.stations[key];
   const chosen=new Set(Array.from(document.querySelectorAll('[data-time-choice]:checked'),el=>el.dataset.timeChoice));
   const rows=list.filter(s=>chosen.has(s.id));
   return startCycleTimers(db,engine,state,key,rows,now)>0;
 }
 const quick=type==='manual';
 if(quick&&!document.querySelector('[data-scope=timers][data-field=minutes]')?.reportValidity())return false;
 const result=quick?null:stationCycle(db,engine,type,form(type),state.level);
 const name=quick?types[typeOf(f)]:(type==='plants'?'Raccolto':'Laboratorio')+' · '+result.out.rarity;
 const timer=makeTimer(name,quick?f.minutes*60000:result.ms,now,null,result?.units);
 if(!timer)return false;
 state.timers.push(timer);return true;
}

export function timerAction(button){
 const d=button.dataset;
 if(button.hasAttribute('data-pick-all')){
   for(const el of document.querySelectorAll('[data-time-choice]:enabled'))el.checked=true;
   return;
 }
 if(d.restartTimer){
   const timer=state.timers.find(t=>t.id===d.restartTimer);
   if(!timer)return;
   if(remaining(timer,Date.now())>0&&!confirm(t('timer.resetConfirm')))return;
   if(!restartTimer(state,timer,Date.now())){notify('timer.busy');return}
   notify('timer.restarted');
 }else if(d.pause){
   const timer=state.timers.find(t=>t.id===d.pause);
   if(timer)togglePause(timer,Date.now());
 }else if(d.removeTimer){
   if(!confirm(t('Eliminare questo timer?')))return;
   state.timers=state.timers.filter(t=>t.id!==d.removeTimer);
 }else if(d.start){
   if(!startTimer(d.start)){notify(d.start==='stations'?'Nessuna postazione disponibile.':'Inserisci una durata positiva.');return}
   notify('Timer avviato.');
 }else return;
 save();return true;
}
export function tick(){
 const now=Date.now();
 for(const el of document.querySelectorAll('[data-until]')){
   const ms=Number(el.dataset.paused)||Math.max(0,Number(el.dataset.until)-now);
   const [h,m,s]=duration(ms).split(':');
   const value=ms?t('{h}h {m}m {s}s',{h,m,s}):t('Completato');
   if(el.textContent!==value)el.textContent=value;
 }
 for(const el of document.querySelectorAll('[data-progress]')){
   const timer=state.timers.find(t=>t.id===el.dataset.progress);
   if(timer)el.value=el.max-remaining(timer,now);
 }
}
