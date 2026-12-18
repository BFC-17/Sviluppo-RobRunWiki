import {visibleStat} from './features.js';
import {locale,t} from './i18n.js';
import {db,byId,state,save,esc,fmt,money,tip,heading,section,source,link,objectLink,option,notify} from './ui.js';
import {mark,family,shot,differences,protection,distanceScale,plotSegments} from './compare-model.js';
import {rules,pointOptions,selectMode,thresholdsFor} from './chart-ui.js';
const groups={models:db.items.filter(i=>i.stats?.Caricatore),vests:db.items.filter(i=>i.type==='Armor')};
const colors=['#8fe5cb','#ffc36a','#c5a6ff','#80bffa','#ff91a4'];
const limit={models:4,vests:5};
const defaults={models:['kl-545-mk1-uncommon','star-h-mk1-epic'],vests:['medium-body-armor-uncommon','heavy-body-armor-legendary']};
const selected=k=>state.duel[k].map(id=>byId.get(id));
let picks;
const unique=(field,fn)=>[...new Set(groups[field].map(fn))];
function setup(){
 picks=state.filters.duel??={q:'',rarity:'',mark:'',type:''};
 const saved=state.duel||{};
 const next={meters:Number.isInteger(saved.meters)&&saved.meters>=1?saved.meters:25,fullRange:saved.fullRange===true,estimate:saved.estimate===true};
 for(const k of Object.keys(groups)){
   const ids=Array.isArray(saved[k])?[...new Set(saved[k])].filter(id=>groups[k].some(i=>i.id===id)).slice(0,limit[k]):[];
   next[k]=ids.length?ids:defaults[k].slice();
 }
 state.duel=next;
 const max=next.fullRange?distanceScale(selected('models'),rules).max:100;
 next.meters=Math.min(next.meters,max);
}
export function compareFromRecord(id){
 setup();
 const key=groups.vests.some(v=>v.id===id)?'vests':'models';
 if(!groups[key].some(i=>i.id===id))return;
 state.duel[key]=[id,...state.duel[key].filter(other=>other!==id)].slice(0,limit[key]);
 for(const k of Object.keys(picks))picks[k]='';
 save();
 location.hash=key==='vests'?'/confronta-armature':'/confronta-armi';
}
function picker(k){
 const title=k==='vests'?'Armature':'Armi';
 return '<div class="compare-picker" data-picker="'+k+'"><div class="choice-title"><h3>'+title+'</h3><span>'+state.duel[k].length+' / '+limit[k]+'</span></div>'+
   '<div class="choices">'+groups[k].filter(i=>k==='vests'||(!picks.q||i.name.toLowerCase().includes(picks.q.toLowerCase()))&&
     (!picks.rarity||i.rarity===picks.rarity)&&(!picks.type||i.type===picks.type)&&(!picks.mark||mark(i)===picks.mark)).map(r=>{
     const chosen=state.duel[k].includes(r.id);
     return '<button data-choice-id="'+r.id+'" aria-pressed="'+chosen+'" class="'+r.rarity+'" title="'+esc(r.rarity)+'">'+(chosen?'✓ ':'+ ')+esc(r.name)+'</button>';
   }).join('')+'</div></div>';
}
const choose=(key,title,values)=>'<label>'+title+'<select data-cfilter="'+key+'">'+[['','Tutte'],...values.map(v=>[v,v])].map(([v,n])=>option(v,n,picks[key])).join('')+'</select></label>';
export function comparison(armor){
 setup();
 return heading(armor?'Confronta armature':'Confronta armi',armor?'Confronta la protezione dei giubbotti di ROB RUN. Il modello della community è facoltativo.':'Affianca fino a quattro varianti di ROB RUN. Le differenze usano la prima selezione come riferimento.')+
   '<div class="mode-links"><a class="btn" href="#/confronta">Confronto rapido</a><a class="btn" href="#/'+(armor?'confronta-armi':'confronta-armature')+'">'+(armor?'Confronta armi':'Confronta armature')+' →</a></div>'+
   '<div id="comparison-lab"><details open class="panel choose-panel"><summary>Seleziona i modelli</summary>'+
   '<div class="filters"><label>Nome<input type="search" data-cfilter="q" value="'+esc(picks.q)+'" placeholder="Cerca nel catalogo"></label>'+
   choose('type','Categoria',unique('models',i=>i.type))+choose('rarity','Rarità',unique('models',i=>i.rarity))+choose('mark','Variante',unique('models',mark))+
   '<label>Tutte le varianti MK<select data-family>'+option('','Scegli una famiglia…','')+unique('models',family).map(n=>option(n,n,'')).join('')+'</select></label>'+
   '<button data-clear-filters>Azzera filtri</button></div><div data-pickers></div></details>'+
   '<div class="compare-selected"></div><div class="ruler panel"><label>Distanza in gioco<input data-distance type="range" min="1" max="100" step="1" value="'+state.duel.meters+'"></label>'+
   '<label>Metri<input type="number" min="1" max="100" step="1" value="'+state.duel.meters+'" data-meters></label>'+
   '<div class="marks">'+rules.sampleDistances.map(m=>'<button data-mark="'+m+'">'+m+' m</button>').join('')+'</div>'+
   '<label class="extend-range"><input type="checkbox" data-full-range> '+tip('Scala estesa')+' · fino a <span data-extent></span></label></div>'+
   pointOptions('data-show-samples')+
   (armor?'<label class="simulation"><input type="checkbox" data-estimate '+(state.duel.estimate?'checked':'')+'> Stima il consumo della protezione</label>'+
    '<p class="source">La ripartizione tra protezione e salute sul server è sconosciuta. La simulazione facoltativa assegna il danno prima alla protezione, con il 25% di riduzione per Bastion. I risultati sono stime e non includono il danno alla salute.</p>':'')+
   '<div data-results></div></div>'+source(['weapons','gear','compareSource','compareLimits'],'Fonte delle statistiche di base · Community Reported. Le linee coprono gli intervalli documentati. I punti isolati valgono solo alla distanza indicata. Il modello usa la configurazione standard della variante.');
}
function shortcuts(r){
 return '<div class="thresholds">'+thresholdsFor(r).map(([label,m])=>
   '<button data-threshold="'+m+'" aria-label="'+esc(r.name)+' · '+label+' · '+m+' m">'+tip(label)+' <b>'+m+' m</b></button>'
 ).join('')+'</div>';
}
function cards(k){
 return '<div class="model-cards">'+selected(k).map((r,i)=>{
   const armor=k==='vests';
   const protection=r.stats['Protezione (punti)'];
   const offset=armor?differences(protection,selected(k)[0].stats['Protezione (punti)']):null;
   return '<div class="model-card" style="--series:'+colors[i]+'"><div class="choice-title"><small>'+esc(armor?r.rarity:r.type+' · '+r.rarity)+'</small>'+
      '<button data-remove-choice="'+r.id+'" data-group="'+k+'" title="Rimuovi '+esc(r.name)+'" '+(state.duel[k].length===1?'disabled':'')+'>×</button></div>'+
      objectLink(r,'md')+(armor?'<p>'+fmt(r.stats['Protezione (punti)'])+' punti · '+fmt(r.stats.Segmenti)+' segmenti</p><p class="armor-difference">'+(i?'Δ '+signed(offset.delta)+' punti · '+signed(offset.percent)+'%':'Riferimento')+'</p><div class="bar"><i style="width:'+r.stats['Protezione (punti)']+'%"></i></div>':
      '<p>'+money(r.list)+' · Base Value</p>'+link(byId.get(rules.ammo[r.type]))+shortcuts(r))+'</div>';
 }).join('')+'</div>';
}
const signed=v=>v==null?'N/A':(v>0?'+':'')+fmt(v);
const precise=value=>Number.isFinite(value)?value.toLocaleString(locale,{maximumFractionDigits:4}):'N/A';
function sampleAttribute(...points){
 return points.some(p=>p?.measured)?' data-sample title="Stima da un campione non confermato"':'';
}
function attributes(models,d){
 const rows=[
   ['Danno per colpo',r=>shot(r,d,rules).base,1,'Valore di gioco a potenza piena. Per i modelli multipli la somma presume che tutti gli impatti siano validi.'],
   ['Danno a '+d+' m',r=>shot(r,d,rules).value,1,'Valore alla distanza selezionata. La curva è lineare tra le soglie della variante. Il rombo identifica le stime.',true],
   ['Riduzione (%)',r=>shot(r,d,rules).drop,-1,'Variazione rispetto al danno pieno.',true],
   ['DPS teorico',r=>shot(r,d,rules).dps,1,'Calcolato a potenza piena senza pause né ricarica.'],
   ['Distanza a danno pieno (m)',r=>r.stats['Portata (m)'],1,'Fine della fascia documentata, distinta dalla portata massima.'],
   ['Danno minimo',r=>shot(r,d,rules).minimum,1,'Valore minimo riportato per la variante.'],
   ['Fine tabella (m)',r=>shot(r,d,rules).end,0,'Il valore minimo può comparire già prima di questa distanza. La portata massima è sconosciuta.'],
   ['Prezzo minimo rilevato',r=>r.offers?.length?Math.min(...r.offers.map(o=>o.price)):null,-1,'Offerta minima censita in valuta del gioco, escluse le ricerche.'],
   ...['Cadenza (RPM)','Caricatore','Ricarica (s)','Tempo di mira (s)','Estrazione (s)','Dispersione mirata min','Dispersione mirata max','Moltiplicatore testa'].map(k=>[k,r=>r.stats[k],/Ricarica|Tempo|Estrazione|Dispersione/.test(k)?-1:1,
     k.includes('Dispersione')?'Indice di dispersione del gioco. Non è una percentuale di precisione.':'Statistica della variante nello snapshot.']),
   ...['Precisione (%)','Rinculo','Velocità del proiettile','Distanza massima'].filter(visibleStat).map(k=>[k,()=>null,0,'Dato non confermato per questa versione.'])
 ];
 return section('Statistiche della variante')+'<p class="source">I valori di base provengono dalle schede di gioco. Riduzione, DPS e differenze sono calcolati. Δ rispetto alla prima colonna. ▲ indica il valore più favorevole e ▼ quello meno favorevole per la singola statistica. I pari merito restano neutri se tutti i valori coincidono.</p>'+
   '<div class="tablebox comparison-table"><table><thead><tr><th>Statistica</th>'+models.map(r=>'<th>'+link(r)+'</th>').join('')+'</tr></thead><tbody>'+
   rows.map(([name,fn,dir,hint,distanceBased])=>{
     const values=models.map(fn),data=values.filter(Number.isFinite),min=Math.min(...data),max=Math.max(...data);
     return '<tr><th title="'+esc(hint)+'">'+esc(name)+'</th>'+values.map((v,i)=>{
       if(!Number.isFinite(v))return '<td class="unknown">N/A</td>';
       const best=dir!==0&&min!==max&&v===(dir>0?max:min),worst=dir!==0&&min!==max&&v===(dir>0?min:max);
       const {delta,percent}=differences(v,values[0]);
       const point=distanceBased&&shot(models[i],d,rules);
       const reference=distanceBased&&delta!==null&&shot(models[0],d,rules);
       return '<td><b'+sampleAttribute(point)+' class="'+(best?'pos':worst?'neg':'')+'">'+(best?'▲ ':worst?'▼ ':'')+precise(v)+'</b>'+
        '<div class="bar"><i style="width:'+(max>0?100*v/max:0)+'%;background:'+colors[i]+'"></i></div>'+
        (i?'<small'+sampleAttribute(point,reference)+'>Δ '+(delta>0?'+':'')+precise(delta)+' · '+signed(percent)+(percent==null?'':'%')+'</small>':'<small>Riferimento</small>')+'</td>';
     }).join('')+'</tr>';
   }).join('')+'</tbody></table></div>';
}
function plotFrame(host){
 const width=Math.max(280,Math.min(805,host.clientWidth-38));
 const left=width<500?45:68;
 return {width,left,span:width-left-32};
}
function chartSeries(armor,max){
 const models=selected('models'),vests=selected('vests');
 const series=(label,color,variant,at)=>{
   const points=Array.from({length:max},(_,j)=>at(j+1));
   return {label,color,variant,points,discrete:armor,...plotSegments(points)};
 };
 if(!armor)return models.map((r,i)=>series(r.name,colors[i],i,m=>shot(r,m,rules)));
 return models.flatMap((r,i)=>vests.map((v,j)=>series(r.name+' / '+v.name,colors[i],j,m=>{
   const {hits,measured}=protection(r,v,m,rules,state.duel.estimate);
   return {value:hits,measured};
 })));
}
function graph(data,meters,title,frame){
 if(!data.some(s=>s.points.some(p=>Number.isFinite(p.value))))return section(title)+'<div class="panel unknown">N/A · Mancano regole confermate per questa serie.</div>';
 return section(title)+'<div class="panel graph-panel">'+plot(data,meters,title,frame)+'</div>';
}
function plot(data,meters,title,{width,left,span}){
 const valid=data.flatMap(s=>s.points.map(p=>p.value)).filter(Number.isFinite);
 const limit=data[0].points.length,max=Math.max(1,...valid);
 const x=d=>left+span*(d-1)/(limit-1),y=v=>216-v/max*185;
 const rulesY=[0,.25,.5,.75,1].map(t=>'<path d="M'+left+' '+y(max*t)+' h'+span+'"/><text x="'+(left-6)+'" y="'+(y(max*t)+4)+'" text-anchor="end">'+fmt(max*t)+'</text>').join('');
 const step=limit===100?25:50;
 const marks=[1];
 for(let m=step;m<limit;m+=step)if(x(m)-x(marks.at(-1))>=46&&x(limit)-x(m)>=46)marks.push(m);
 const distances=[...marks,limit];
 const ticks=distances.map(t=>'<text x="'+x(t)+'" y="249" text-anchor="middle">'+t+' m</text>').join('');
 const pattern=['none','9 5','2 4','12 4 2 4','5 7'];
 const lines=data.map(({points,lines,samples,color,variant,label,discrete})=>{
   const path=lines.map(group=>group.map(([m,v],i)=>i&&discrete?'H'+x(m)+'V'+y(v):(i?'L':'M')+x(m)+' '+y(v)).join(' ')).join(' ');
   const hit=points[meters-1].value;
   const markers=lines.filter(group=>group.length===1).map(([[m,v]])=>'<rect x="'+(x(m)-3)+'" y="'+(y(v)-3)+'" width="6" height="6" fill="'+color+'"/>').join('');
   const diamonds=samples.map(([m,v])=>'<path data-chart-sample="'+m+'" transform="translate('+x(m)+' '+y(v)+')" d="M0 -6 6 0 0 6-6 0Z" fill="'+color+'"><title>'+esc(label)+' · '+m+' m · '+fmt(v)+' · stima</title></path>').join('');
   return '<g stroke="'+color+'">'+markers+diamonds+'<path stroke-width="2.8" fill="none" stroke-dasharray="'+pattern[variant]+'" d="'+path+'"><title>'+esc(label)+'</title></path>'+
    (hit!=null?'<circle cx="'+x(meters)+'" cy="'+y(hit)+'" r="4" fill="'+color+'"/>':'')+'</g>';
 }).join('');
 const legend=data.map(s=>{
   const {value,measured}=s.points[meters-1];
   return '<span style="--series:'+s.color+'"><svg width="28" height="10" aria-hidden="true"><path stroke="currentColor" stroke-width="2.5" stroke-dasharray="'+pattern[s.variant]+'" d="M0 5H28"/></svg> '+esc(s.label)+' · <b>'+fmt(value)+'</b>'+(measured?' ◇':'')+'</span>';
 }).join('');
 return '<svg data-chart data-max="'+limit+'" viewBox="0 0 '+width+' 264" role="img" aria-label="'+esc(title)+'"><g class="grid-lines">'+rulesY+ticks+'</g>'+lines+
   '<path stroke="#ecf1e4" stroke-dasharray="4 5" d="M'+x(meters)+' 20 V217"/></svg><div class="chart-key">'+legend+'</div>'+
   (data.some(s=>s.samples.length)?'<p class="sample-key">◇ Campioni non confermati e stime derivate</p>':'');
}
function armorTable(models,vests,d,estimate,series,frame){
 const combos=models.flatMap((r,i)=>vests.map((v,j)=>({r,v,i,j,result:protection(r,v,d,rules,estimate)})));
 const rows=combos.map(({r,v,result:a})=>'<tr><td>'+link(r)+'</td><td>'+link(v)+'</td><td>'+fmt(a.initial)+'</td><td'+sampleAttribute(a)+'>'+fmt(a.value)+'</td><td>'+fmt(a.perHit)+'</td><td>'+fmt(a.hits)+'</td><td>'+fmt(a.seconds)+'</td><td>'+
    (a.remaining.length?'<details><summary>Residuo</summary>'+a.remaining.map((n,k)=>'<div>'+(k+1)+' · '+fmt(n)+'</div>').join('')+'</details>':'N/A')+'</td></tr>').join('');
 return section((estimate?'Stima della protezione':'Statistiche di gioco')+' · '+d+' m')+
    '<div class="tablebox"><table data-armor-table><thead><tr><th>Arma</th><th>Armatura</th><th>Protezione</th><th>Danno a '+d+' m</th><th>Alla protezione / colpo</th><th>Colpi</th><th>Tempo (s)</th><th>Dopo ogni colpo</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
    graph(series,d,'Colpi per distanza'+(estimate?' · stima':''),frame)+
    '<p class="source">Colori per modello e tratto per armatura. Il grafico a gradini usa un valore per metro. Il primo evento avviene a tempo zero. Tempo N/A se occorre una ricarica. Non sono verificate le regole del server per penetrazione, arrotondamento o danno alla salute.</p>';
}
function results(armor,series,frame){
 const models=selected('models'),d=state.duel.meters;
 const sample=rules.showMeasurements&&models.some(r=>shot(r,d,rules).measured);
 return (sample?'<p class="sample-warning">◇ Indica un campione non confermato o una stima derivata.</p>':'')+(armor?armorTable(models,selected('vests'),d,state.duel.estimate,series,frame):graph(series,d,'Danno a '+d+' m · punti di gioco',frame)+attributes(models,d))+
   '<p class="source">I segmenti collegano le soglie documentate della variante. Le interruzioni segnalano dati mancanti o la modalità a punti isolati. I pulsanti nelle schede in alto selezionano le soglie di ciascuna variante. N/A indica un valore non determinabile. Le munizioni mostrate sono quelle di categoria. Non risultano modificatori selezionabili documentati.</p>';
}

export function mountComparison(armor){
 const host=document.querySelector('#comparison-lab'),find=s=>host.querySelector(s);
 const pick=()=>{find('[data-pickers]').innerHTML=picker('models')+(armor?picker('vests'):'')};
 // Ricalcola le serie solo al cambio di selezione, scala o fonte dei valori.
 let series,frame=plotFrame(host);
 function rescale(){
   const full=distanceScale(selected('models'),rules).max;
   const max=state.duel.fullRange?full:100;
   find('[data-full-range]').checked=state.duel.fullRange;
   find('[data-extent]').textContent=full+' m';
   find('[data-distance]').max=find('[data-meters]').max=max;
   series=chartSeries(armor,max);
 }
 function distance(m){
   if(!Number.isFinite(m))return;
   state.duel.meters=Math.max(1,Math.min(+find('[data-distance]').max,Math.round(m)));
   find('[data-distance]').value=state.duel.meters;
   find('[data-meters]').value=state.duel.meters;
   for(const btn of host.querySelectorAll('[data-mark],[data-threshold]')){
     btn.setAttribute('aria-pressed',Number(btn.dataset.mark??btn.dataset.threshold)===state.duel.meters);
   }
   const expanded=Array.from(host.querySelectorAll('[data-results] details'),e=>e.open);
   find('[data-results]').innerHTML=results(armor,series,frame);
   host.querySelectorAll('[data-results] details').forEach((el,i)=>el.open=!!expanded[i]);
 }
 function draw(){
   pick();
   find('.compare-selected').innerHTML=cards('models')+(armor?cards('vests'):'');
   rescale();distance(state.duel.meters);
 }
 function toggle(k,id){
   const list=state.duel[k],pos=list.indexOf(id);
   if(pos>=0){
     if(list.length===1){notify('Mantieni almeno un modello selezionato.');return}
     list.splice(pos,1);
   }else if(list.length<limit[k])list.push(id);
   else{notify('Rimuovi una selezione prima di aggiungerne un’altra.');return}
   draw();save();
 }
 host.addEventListener('input',e=>{
   const t=e.target,d=t.dataset;
   if(d.cfilter){picks[d.cfilter]=t.value;save();pick()}
   if(t.matches('[data-distance],[data-meters]')&&t.value!==''&&t.checkValidity())distance(Number(t.value));
 });
 host.addEventListener('change',e=>{
   e.stopPropagation();
   const t=e.target;
   if(t.matches('[data-meters],[data-distance]'))distance(Number(t.value)||state.duel.meters);
   if(t.matches('[data-curve-mode]')){selectMode(t.value);draw()}
   if(t.matches('[data-full-range],[data-estimate]')){
     if(t.matches('[data-full-range]'))state.duel.fullRange=t.checked;
     if(t.matches('[data-estimate]'))state.duel.estimate=t.checked;
     rescale();distance(state.duel.meters);
   }
   if(t.matches('[data-family]')&&t.value){
     state.duel.models=groups.models.filter(r=>family(r)===t.value).map(r=>r.id).slice(0,4);
     draw();t.value='';
   }
   save();
 });
 host.addEventListener('click',e=>{
   const b=e.target.closest('button');
   if(b){
     e.stopPropagation();
     const d=b.dataset;
     if(d.choiceId)toggle(b.closest('[data-picker]').dataset.picker,d.choiceId);
     if(d.removeChoice)toggle(d.group,d.removeChoice);
     if(d.mark||d.threshold){
       const m=Number(d.mark??d.threshold);
       if(m>100&&!state.duel.fullRange){state.duel.fullRange=true;rescale()}
       distance(m);save();
     }
     if(b.hasAttribute('data-clear-filters')){host.querySelectorAll('[data-cfilter]').forEach(t=>picks[t.dataset.cfilter]=t.value='');save();pick()}
   }
   const svg=e.target.closest('[data-chart]');
   if(svg){const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());distance(1+(pt.x-frame.left)*(Number(svg.dataset.max)-1)/frame.span);save()}
 });
 draw();
 // La larghezza del righello segue il pannello e non dipende dall’altezza del grafico.
 let pending;
 const resize=new ResizeObserver(()=>{
   cancelAnimationFrame(pending);
   pending=requestAnimationFrame(()=>{
     const next=plotFrame(host);
     if(next.width===frame.width)return;
     frame=next;
     const panel=find('.graph-panel');
     if(panel){
       const title=panel.querySelector('[data-chart]').getAttribute('aria-label');
       panel.innerHTML=plot(series,state.duel.meters,title,frame);
     }
   });
 });
 resize.observe(find('.ruler'));
 return ()=>{resize.disconnect();cancelAnimationFrame(pending)};
}
