import {db,byId,state,engine,esc,image,fmt,option,notify,save,form} from './ui.js';
import {freezerCapacity,planStations,stationCycle,stationModules,remaining} from './production-model.js';
import {t,clockTime} from './i18n.js';
import {startCycleTimers} from './timer-model.js';

const action=(key,title,css='',disabled=false)=>'<button data-station-action="'+key+'" class="'+css+'" '+(disabled?'disabled':'')+'>'+title+'</button>';
const pick=(key,label,value,values)=>'<label>'+label+'<select data-config="'+key+'">'+values.map(x=>option(x,x,value)).join('')+'</select></label>';
const grades=db.rules.production.reactors.map(r=>r.rarity);
const names={plants:'Tavolo',production:'Laboratorio'};
const blank=()=>({id:crypto.randomUUID(),name:'',config:{}});
const copy=source=>({...blank(),config:structuredClone(source.config)});
const plantSelection=new Set();
export function duration(ms){
 if(ms==null)return '—';
 const s=Math.ceil(ms/1000);
 return [Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(n=>String(n).padStart(2,'0')).join(':');
}
export function freezerOptions(reactor){
 const label=grade=>grade+' · '+freezerCapacity(db,grade);
 return [['auto',t('Come il reattore')+' · '+freezerCapacity(db,reactor)],...grades.map(g=>[g,label(g)])];
}
function phaseTimes(job){
 return '<div class="phase-times">'+job.phases.map(p=>'<span><small>'+esc(t(p.name))+
   (p.count>1?' × '+fmt(p.count):'')+'</small><b>'+duration(p.ms)+'</b></span>').join('')+'</div>';
}
function choices(type,station,job){
 const f=station.config;
 const cfg=type==='plants'?f:{...f,stage:form(type).stage||'crystals',powderYield:form(type).powderYield};
 const slots=stationModules(db,type,cfg);
 return '<div class="slots">'+slots.map(({id,key,active,reduction})=>{
   const part=byId.get(id);
   const next=stationCycle(db,engine,type,{...cfg,[key]:active?'off':'on'},state.level);
   const quality=db['module-effects'].reactor[id];
   const effect=reduction?'−'+fmt(reduction*100)+'%':quality?t('Qualità')+' · '+t('Aumenta '+quality):'+1 slot';
   const preview=(active?'Rimuovi':'Installa')+' · '+part.name+' · '+(quality?
     'Per questo modulo non è disponibile una probabilità verificata.':duration(job.ms)+' → '+duration(next.ms));
   return '<button class="slot" data-module="'+esc(key)+'" aria-pressed="'+active+'" title="'+esc(preview)+'" aria-label="'+esc(preview)+'">'+
     '<small>'+(active?'Installato':'Slot vuoto')+'</small>'+image(part,'md')+'<span translate="no">'+esc(part.name)+'</span><b>'+(active?'✓ ':'')+effect+'</b><small>'+(quality?'':duration(next.ms)+' ↗')+'</small></button>';
 }).join('')+'</div>';
}
function stationCard(type,station,i,job,now){
 const farm=type==='plants',f=station.config,p=db.rules.production;
 const base=byId.get(farm?'grow-table-uncommon':'chemical-reactor-'+(f.reactor||'Uncommon').toLowerCase());
 const timer=job.timer;
 const name=t(names[type])+' '+(i+1);
 const left=remaining(timer,now);
 const status=timer?(timer.end===null?'In pausa':'Attiva'):'Inattiva';
 const freezeField=farm||form(type).stage==='concentrate'?'':'<label class="freezer-pick">Industrial Freezer · '+t('Capacità')+
    '<select data-config="freezer">'+freezerOptions(f.reactor||grades[0]).map(([key,label])=>option(key,label,f.freezer||'auto')).join('')+'</select></label>';
 const gradesField=pick('grade',farm?'Qualità del cespuglio':'Qualità finale ipotizzata',f.grade||grades[0],grades);
 return '<article class="station panel" data-station="'+station.id+'">'+
 '<div class="station-head">'+image(base,'lg')+'<div><small translate="no">'+esc(base.name)+'</small><input type="text" data-name maxlength="60" aria-label="Nome postazione" placeholder="'+esc(name)+'" value="'+esc(station.name)+'"></div>'+
 '<input type="checkbox" data-select aria-label="Seleziona postazione" '+((farm?plantSelection.has(station.id):state.planner.selected?.includes(station.id))?'checked':'')+'></div>'+
 '<div class="station-info"><span class="pill">'+status+'</span><span>'+(timer?'<small>'+t('Prossimo ciclo')+'</small> ':'')+'<b title="Durata del ciclo">'+duration(job.ms)+'</b></span><span>'+(job.units==null?'Resa sconosciuta':'× '+fmt(job.units))+' <span translate="no">'+esc(job.out.name)+'</span></span></div>'+
 (timer?'<progress aria-label="Timer" max="'+(timer.duration||left)+'" value="'+((timer.duration||left)-left)+'" data-progress="'+timer.id+'"></progress><a href="#/timers">'+(timer.end===null?duration(left):'<time data-until="'+timer.end+'">'+duration(left)+'</time>')+' · Timer attivi ↗</a>':'')+
 '<div class="station-fields">'+(farm?
   pick('bushes','Cespugli',f.bushes??1,Array.from({length:p.growCapacity},(_,i)=>i+1))+
   pick('bags','Sacchi per cespuglio',f.bags??3,Array.from({length:p.yieldRange[1]-p.yieldRange[0]+1},(_,i)=>i+p.yieldRange[0]))+
   gradesField+pick('extraBags','Reservoir · scenario',f.extraBags||0,[0,...p.reservoir.extraBags]):
   pick('reactor','Chemical Reactor',f.reactor||grades[0],grades)+gradesField+freezeField+
   '<label><input type="checkbox" data-config="district" '+(f.district==='on'?'checked':'')+'> Insediamento adiacente a Laboratory</label>')+'</div>'+
 phaseTimes(job)+choices(type,station,job)+
 '<div class="station-actions">'+action('start','Avvia timer','primary',!!timer||!job.ms)+action('duplicate','Duplica')+'</div>'+
 '<details class="station-more"><summary>Gestisci configurazione</summary><div class="station-actions">'+
 action('previous','Copia dal precedente','',i===0)+action('all','Applica a tutti')+action('selected','Applica ai selezionati')+
 action('strip','Rimuovi miglioramenti')+action('reset','Ripristina','danger')+action('delete','Elimina','danger')+'</div></details></article>';
}
export function stationsPanel(type){
 const list=state.stations[type],now=Date.now();
 const {jobs,units,next,finish}=planStations(db,engine,state,type,list,now);
 const active=jobs.filter(j=>j.timer),ends=active.map(j=>j.timer.end).filter(Boolean);
 const metrics=[['Postazioni',list.length],['Attive',ends.length],['Inattive',list.length-active.length]];
 if(active.length>ends.length)metrics.push(['In pausa',active.length-ends.length]);
 if(type==='plants'&&list.length){
   // La resa già avviata resta quella dei timer anche dopo la modifica di una scheda.
   if(active.length){
     if(active.every(j=>j.timer.units!=null))metrics.push(['Resa dei timer',fmt(active.reduce((sum,j)=>sum+j.timer.units,0))]);
     if(ends.length)metrics.push(['Prossima fine',clockTime(Math.min(...ends))]);
     if(ends.length===active.length)metrics.push(['Fine complessiva',clockTime(Math.max(...ends))]);
   }else{
     if(units!=null)metrics.push(['Resa stimata',fmt(units)]);
     metrics.push(['Prossima fine',duration(next)],['Fine complessiva',duration(finish)]);
   }
 }
 return '<section data-studio="'+type+'">'+
 '<div class="studio-summary">'+metrics.map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div>'+
 '<div class="studio-tools"><label>Quantità<input type="number" value="1" min="1" max="100" step="1" data-add-count></label>'+
 action('add',type==='plants'?'＋ Aggiungi tavolo':'＋ Aggiungi laboratorio','primary')+
 (list.length?action('start-all','Avvia tutti')+action('reset-all','Ripristina tutti','danger'):'')+'</div>'+
 (list.length?'<p class="muted">Seleziona gli slot per installare o rimuovere i moduli. Le modifiche valgono per i prossimi timer.</p>'+
 '<div class="station-grid">'+list.map((s,i)=>stationCard(type,s,i,jobs[i],now)).join('')+'</div>':
 '<div class="empty-studio">'+image(byId.get(type==='plants'?'grow-table-uncommon':'chemical-reactor-uncommon'),'lg')+
 '<p>Aggiungi una o più postazioni per configurare moduli e timer.</p></div>')+'</section>';
}
export function mountStations(type,render){
 const root=document.querySelector('[data-studio]');if(!root)return;
 const list=state.stations[type];
 const selected=type==='plants'?plantSelection:new Set(state.planner.selected);
 const locate=el=>list.find(s=>s.id===el.closest('[data-station]')?.dataset.station);
 const opened=new Set([...root.querySelectorAll('details[open]')].map(d=>locate(d).id));
 function refresh(el,id=locate(el)?.id){
   for(const d of root.querySelectorAll('details[open]'))opened.add(d.closest('[data-station]').dataset.station);
   if(type==='production')state.planner.selected=[...selected];
   save();render();
   const panel=document.querySelector('[data-studio]');
   for(const d of panel.querySelectorAll('[data-station]'))if(opened.has(d.dataset.station))d.querySelector('details').open=true;
   const card=panel.querySelector('[data-station="'+id+'"]');
   const selector=el.hasAttribute('data-select')?'[data-select]':el.dataset.module?'[data-module="'+el.dataset.module+'"]':el.dataset.config?'[data-config="'+el.dataset.config+'"]':'[data-station-action="'+el.dataset.stationAction+'"]';
   const target=(card||panel).querySelector(selector);
   (target&&!target.disabled?target:card?.querySelector('[data-name]')||panel.querySelector('[data-add-count]'))?.focus({preventScroll:true});
 }
 root.oninput=e=>{
   if(e.target.hasAttribute('data-name')){locate(e.target).name=e.target.value;save()}
 };
 root.onchange=e=>{
   const el=e.target,s=locate(el);
   if(!s)return;
   if(el.hasAttribute('data-select')){if(el.checked)selected.add(s.id);else selected.delete(s.id);if(type==='production')refresh(el);return}
   const key=el.dataset.config;if(!key)return;
   s.config[key]=el.type==='checkbox'?(el.checked?'on':'off'):['bags','bushes','extraBags'].includes(key)?Number(el.value):el.value;
   refresh(el);
 };
 root.onclick=e=>{
   const el=e.target.closest('button');if(!el)return;
   const {stationAction:a,module:key}=el.dataset,s=locate(el),idx=list.indexOf(s);
   if(key){s.config[key]=s.config[key]==='on'?'off':'on';return refresh(el)}
   if(a==='add'){
     const n=root.querySelector('[data-add-count]');if(!n.reportValidity()||!n.value)return;
     const added=Array.from({length:Number(n.value)},blank);list.push(...added);
     refresh(el,added[0].id);document.querySelector('[data-station="'+added[0].id+'"]').scrollIntoView({block:'nearest'});return;
   }
   if(a==='start'||a==='start-all'){
     const now=Date.now(),targets=s?[s]:list;
     const n=startCycleTimers(db,engine,state,type,targets,now);
     notify(n?'Timer avviato.':'Nessuna postazione disponibile.');return refresh(el);
   }
   if(a==='duplicate'){
     const clone=copy(s);list.splice(idx+1,0,clone);return refresh(el,clone.id);
   }
   if(['previous','all','selected'].includes(a)){
     const targets=a==='previous'?[s]:list.filter(d=>s!==d&&(a==='all'||selected.has(d.id)));
     if(!targets.length)return notify('Seleziona altre postazioni.');
     if(!confirm(t('Sovrascrivere le configurazioni di destinazione?')+' ('+targets.length+')'))return;
     const source=a==='previous'?list[idx-1]:s;
     for(const target of targets)target.config=structuredClone(source.config);
   }
   if(['strip','reset','reset-all','delete'].includes(a)){
     const prompt={strip:'Rimuovere tutti i moduli da questa postazione?',reset:'Ripristinare nome e configurazione?', 'reset-all':'Ripristinare tutti i nomi e le configurazioni?',delete:'Eliminare questa postazione?'};
     if(!confirm(t(prompt[a])+' '+t('I timer avviati restano invariati.')))return;
     if(a==='delete'){list.splice(idx,1);selected.delete(s.id)}
     else if(a==='strip'){
       for(const key of Object.keys(s.config))if(s.config[key]==='on'&&key!=='district')delete s.config[key];
     }else for(const row of s?[s]:list){row.config={};row.name=''}
   }
   refresh(el);
 };
}
