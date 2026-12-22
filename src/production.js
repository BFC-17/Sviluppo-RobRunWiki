import {db,byId,engine,state,form,fmt,esc,image,link,save,notify} from './ui.js';
import {planStations} from './production-model.js';
import {duration,stationsPanel} from './stations.js';
import {startJobs,activeBatches} from './timer-model.js';
import {clockTime,t} from './i18n.js';

const products=[
 ['concentrate','cargo-crystalline-concentrate-uncommon'],
 ['crystals','cargo-hard-crystals-uncommon'],
 ['powder','crystalline-powder-uncommon']
];
function selected(){
 const labs=state.stations.production;
 return state.planner.selected?.length?labs.filter(s=>state.planner.selected.includes(s.id)):labs;
}
function totals(items){
 return '<div class="plan-totals">'+items.map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div>';
}
function running(){
 const batches=activeBatches(state,Date.now());
 return batches.map(({rows,cycles,units,finish,input,available})=>{
   const lines=rows.map(timer=>'<div class="plan-job">'+link(byId.get(timer.output))+
    '<span translate="no">'+esc(timer.name)+'</span><span>'+timer.cycles+' × '+duration(timer.duration/timer.cycles)+'</span>'+
    (timer.end?'<time data-until="'+timer.end+'"></time>':'<b>In pausa</b>')+'</div>').join('');
   return '<div data-batch><h3>Piano avviato</h3>'+totals([
    ['Resa stimata',units==null?'—':fmt(units)],['Cicli',cycles],['Postazioni',rows.length],
    ['Fine complessiva',finish?clockTime(finish):'—']])+lines+
    '<div class="product-row">'+link(byId.get(input))+'<span>Necessari <b>'+fmt(cycles)+'</b></span>'+
    (available==null?'':'<span>Scorte alla partenza <b>'+fmt(available)+'</b></span>')+'</div>'+
    '<p class="muted">I consumi sono stimati. Aggiorna manualmente le scorte prima del prossimo piano.</p>'+
    '<a class="btn" href="#/timers">Controlla i timer ↗</a></div>';
 }).join('')+(batches.length?'<h3>Prossimo piano</h3>':'');
}
function result(now=Date.now()){
 const {jobs,cycles,units,next,finish,materials,missingYield,shortage}=planStations(db,engine,state,'production',selected(),now);
 const used=jobs.filter(j=>j.cycles);
 if(!used.length)return '<p class="muted">'+(missingYield?'Inserisci una stima dei sacchetti per cristallo per pianificare una quantità.':'Aggiungi una postazione disponibile per calcolare il piano.')+'</p>';
 const busy=used.some(j=>j.timer);
 const summary=[['Resa stimata',fmt(units)],['Cicli',cycles],['Postazioni',used.length],['Durata',duration(finish)],['Prossima fine',clockTime(now+next)],['Fine complessiva',clockTime(now+finish)]];
 return totals(summary)+
 used.map(j=>'<div class="plan-job"><span translate="no">'+esc(state.stations.production.find(s=>s.id===j.id).name||t('Laboratorio')+' #'+(state.stations.production.findIndex(s=>s.id===j.id)+1))+'</span><span>'+j.cycles+' × '+duration(j.ms)+'</span><b>'+duration(j.finish)+'</b></div>').join('')+
 materials.map(m=>'<div class="product-row">'+link(byId.get(m.id))+'<span>Necessari <b>'+fmt(m.required)+'</b></span>'+(m.available==null?'':'<span>Disponibili <b>'+fmt(m.available)+'</b></span>')+'<span>Mancanti <b class="'+(m.missing?'neg':'')+'">'+(m.missing==null?'—':fmt(m.missing))+'</b></span></div>').join('')+
 '<p class="muted">'+(busy?'Il piano include attese. Attendi la fine dei timer attivi o deseleziona le postazioni occupate.':shortage?'Materiali insufficienti. Aggiorna le scorte prima di avviare il piano.':materials.some(m=>m.available==null)?'Scorte non indicate. Verifica i materiali prima di iniziare.':'Materiali sufficienti.')+'</p>'+
 '<button class="primary" data-launch-plan '+(busy||shortage?'disabled':'')+'>Avvia piano</button>';
}
export function productionPanel(){
 const f=form('production'),p=state.planner,stage=f.stage||'crystals';
 const input='cargo-reagent-canisters-uncommon';
 return '<section class="plan-builder"><h2>1 · Scegli la produzione</h2>'+
 '<label class="plan-input">Cerca<input type="search" data-product-search placeholder="Cerca…"></label>'+
 '<div class="product-list">'+products.map(([key,id])=>{
   const out=byId.get(id);
   return '<button data-product="'+key+'" aria-pressed="'+(key===stage)+'">'+image(out,'md')+'<span translate="no">'+esc(out.name)+'</span></button>';
 }).join('')+'</div><p data-no-products hidden>Nessun risultato.</p>'+
 '<div class="studio-tools"><div><small>Quantità desiderata</small><div class="qty-control"><button data-step="-1" aria-label="Diminuisci quantità">−</button>'+
 '<input data-demand type="number" aria-label="Quantità desiderata" min="1" max="1000000" step="1" value="'+esc(p.quantity)+'" placeholder="Auto"><button data-step="1" aria-label="Aumenta quantità">+</button></div></div>'+
 '<label>Scorte disponibili<input type="number" data-supply="'+input+'" min="0" step="1" placeholder="—" value="'+esc(p.stock?.[input])+'"></label>'+
 link(byId.get(input))+(stage==='powder'?'<label>Sacchetti per cristallo (stima)<input data-yield type="number" min="1" step="1" value="'+esc(f.powderYield)+'"></label>':'')+'</div>'+
 '<small>Auto · Un ciclo per postazione. La quantità richiesta viene arrotondata a cicli interi.</small>'+
 '<h2>2 · Configura le postazioni</h2><p class="muted">Seleziona le postazioni da usare. Senza selezione partecipano tutte.</p>'+
 stationsPanel('production')+
 '<section class="panel plan-summary"><h2>3 · Piano di produzione</h2>'+running()+'<div data-plan-result aria-live="polite">'+result()+'</div>'+
 '<details><summary>Come viene calcolato?</summary><p>Ogni ciclo usa un canister. Il congelamento inizia dopo il reattore e richiede più lotti se la capacità è insufficiente.</p><p>I cicli vengono assegnati in ordine di fine prevista. I tempi delle postazioni parallele non si sommano. Le pause escludono una postazione. I bonus di tempo si sommano solo nella fase compatibile. Qualità e resa della polvere sono ipotesi personali.</p></details></section></section>';
}
export function mountProduction(render){
 const root=document.querySelector('.plan-builder');
 const q=s=>root.querySelector(s);
 const refresh=()=>{save();q('[data-plan-result]').innerHTML=result()};
 const search=q('[data-product-search]');
 search.value=state.filters.production?.query||'';
 function filter(){
   let visible=0;
   for(const btn of root.querySelectorAll('[data-product]')){
     btn.hidden=!btn.textContent.toLowerCase().includes(search.value.trim().toLowerCase());
     if(!btn.hidden)visible++;
   }
   q('[data-no-products]').hidden=!!visible;
 }
 filter();
 root.addEventListener('input',e=>{
   const el=e.target;
   if(el===search){
     (state.filters.production??={}).query=search.value;
     filter();save();return;
   }
   if(el.matches('[data-name]')){q('[data-plan-result]').innerHTML=result();return}
   if(!el.matches('[data-demand],[data-supply],[data-yield]'))return;
   if(root.querySelector('input:invalid')){q('[data-plan-result]').textContent='—';return}
   const value=el.value===''?null:el.valueAsNumber;
   if(el.dataset.supply)(state.planner.stock??={})[el.dataset.supply]=value;
   else if(el.matches('[data-yield]'))(state.forms.production??={}).powderYield=value;
   else state.planner.quantity=value;
   refresh();
 });
 root.addEventListener('change',e=>{
   if(e.target.matches('[data-yield]')&&e.target.checkValidity())render();
 });
 root.addEventListener('click',e=>{
   const btn=e.target.closest('button');if(!btn)return;
   if(btn.dataset.product){
     delete state.filters.production;
     (state.forms.production??={}).stage=btn.dataset.product;save();render();
     document.querySelector('[data-product="'+btn.dataset.product+'"]').focus({preventScroll:true});
   }
   if(btn.dataset.step){
     const n=q('[data-demand]');
     n.value=Math.max(1,Math.min(+n.max,(+n.value||0)+Number(btn.dataset.step)));
     n.dispatchEvent(new Event('input',{bubbles:true}));
   }
   if(btn.matches('[data-launch-plan]')){
     const now=Date.now(),labs=selected(),plan=planStations(db,engine,state,'production',labs,now);
     if(!plan.shortage&&!plan.jobs.some(j=>j.cycles&&j.timer)&&startJobs(state,plan.jobs,state.stations.production,now,plan.materials)){
       save();render();notify('Timer avviato.');
     }
   }
 });
}
