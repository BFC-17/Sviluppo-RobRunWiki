import {db,byId,state,save,esc,fmt,money,pct,heading,section,source,link,objectLink,option,notify} from './ui.js';
import {mark,family,shot,differences,protection} from './compare-model.js';
const rules={...db.comparison,get showMeasurements(){return state.gameSamples===true}};
const groups={models:db.items.filter(i=>i.stats?.Caricatore),vests:db.items.filter(i=>i.type==='Armor')};
const colors=['#8fe5cb','#ffc36a','#c5a6ff','#80bffa','#ff91a4'];
const limit={models:4,vests:5};
const defaults={models:['kl-545-mk1-uncommon','star-h-mk1-epic'],vests:['medium-body-armor-uncommon','heavy-body-armor-legendary']};
const selected=k=>state.duel[k].map(id=>byId.get(id));
const picks={q:'',rarity:'',mark:'',type:''};
const unique=(field,fn)=>[...new Set(groups[field].map(fn))];
function setup(){
 const saved=state.duel||{};
 const next={meters:Number.isInteger(saved.meters)&&saved.meters>=1&&saved.meters<=100?saved.meters:25,estimate:saved.estimate===true};
 for(const k of Object.keys(groups)){
   const ids=Array.isArray(saved[k])?[...new Set(saved[k])].filter(id=>groups[k].some(i=>i.id===id)).slice(0,limit[k]):[];
   next[k]=ids.length?ids:defaults[k].slice();
 }
 state.duel=next;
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
   '<div class="marks">'+rules.sampleDistances.map(m=>'<button data-mark="'+m+'">'+m+' m</button>').join('')+'</div></div>'+
   '<label class="simulation"><input type="checkbox" data-show-samples '+(state.gameSamples?'checked':'')+'> Mostra campioni non confermati ogni 25 m</label>'+
   (armor?'<label class="simulation"><input type="checkbox" data-estimate '+(state.duel.estimate?'checked':'')+'> Stima il consumo della protezione</label>'+
    '<p class="source">La ripartizione tra protezione e salute sul server è sconosciuta. La simulazione facoltativa assegna il danno prima alla protezione, con il 25% di riduzione per Bastion. I risultati sono stime e non includono il danno alla salute.</p>':'')+
   '<div data-results></div></div>'+source(['weapons','gear','compareSource','compareLimits'],'Fonte delle statistiche di base · Community Reported. I grafici mostrano soltanto intervalli documentati. Il modello usa la configurazione standard della variante.');
}
function cards(k){
 return '<div class="model-cards">'+selected(k).map((r,i)=>{
   const armor=k==='vests';
   const protection=r.stats['Protezione (punti)'];
   const offset=armor?differences(protection,selected(k)[0].stats['Protezione (punti)']):null;
   return '<div class="model-card" style="--series:'+colors[i]+'"><div class="choice-title"><small>'+esc(armor?r.rarity:r.type+' · '+r.rarity)+'</small>'+
      '<button data-remove-choice="'+r.id+'" data-group="'+k+'" title="Rimuovi '+esc(r.name)+'" '+(state.duel[k].length===1?'disabled':'')+'>×</button></div>'+
      objectLink(r,'md')+(armor?'<p>'+fmt(r.stats['Protezione (punti)'])+' punti · '+fmt(r.stats.Segmenti)+' segmenti</p><p class="armor-difference">'+(i?'Δ '+signed(offset.delta)+' punti · '+signed(offset.percent)+'%':'Riferimento')+'</p><div class="bar"><i style="width:'+r.stats['Protezione (punti)']+'%"></i></div>':
      '<p>'+money(r.list)+' · Base Value</p>'+link(byId.get(rules.ammo[r.type])))+'</div>';
 }).join('')+'</div>';
}
const signed=v=>v==null?'N/A':(v>0?'+':'')+fmt(v);
const precise=value=>Number.isFinite(value)?value.toLocaleString('it-IT',{maximumFractionDigits:4}):'N/A';
function attributes(models,d){
 const rows=[
   ['Danno per colpo',r=>shot(r,d,rules).base,1,'Valore di gioco a potenza piena. Per i modelli multipli la somma presume che tutti gli impatti siano validi.'],
   ['Danno a '+d+' m',r=>shot(r,d,rules).value,1,'Calcolato per il corpo nella fascia documentata.'],
   ['Riduzione (%)',r=>shot(r,d,rules).drop,-1,'Variazione rispetto al danno pieno.'],
   ['DPS teorico',r=>shot(r,d,rules).dps,1,'Calcolato a potenza piena senza pause né ricarica.'],
   ['Distanza a danno pieno (m)',r=>r.stats['Portata (m)'],1,'Fine della fascia documentata, distinta dalla portata massima.'],
   ['Prezzo minimo rilevato',r=>r.offers?.length?Math.min(...r.offers.map(o=>o.price)):null,-1,'Offerta minima censita in valuta del gioco, escluse le ricerche.'],
   ...['Cadenza (RPM)','Caricatore','Ricarica (s)','Tempo di mira (s)','Estrazione (s)','Dispersione mirata min','Dispersione mirata max','Moltiplicatore testa'].map(k=>[k,r=>r.stats[k],/Ricarica|Tempo|Estrazione|Dispersione/.test(k)?-1:1,
     k.includes('Dispersione')?'Indice di dispersione del gioco. Non è una percentuale di precisione.':'Statistica della variante nello snapshot.']),
   ...['Precisione (%)','Rinculo','Velocità del proiettile','Distanza massima'].map(k=>[k,()=>null,0,'Dato non confermato per questa versione.'])
 ];
 return section('Statistiche della variante')+'<p class="source">I valori di base provengono dalle schede di gioco. Danno alla distanza scelta, riduzione, DPS e differenze sono calcolati. Δ rispetto alla prima colonna. ▲ indica il valore più favorevole e ▼ quello meno favorevole per la singola statistica. I pari merito restano neutri se tutti i valori coincidono.</p>'+
   '<div class="tablebox comparison-table"><table><thead><tr><th>Statistica</th>'+models.map(r=>'<th>'+link(r)+'</th>').join('')+'</tr></thead><tbody>'+
   rows.map(([name,fn,dir,hint])=>{
     const values=models.map(fn),data=values.filter(Number.isFinite),min=Math.min(...data),max=Math.max(...data);
     return '<tr><th title="'+esc(hint)+'">'+esc(name)+'</th>'+values.map((v,i)=>{
       if(!Number.isFinite(v))return '<td class="unknown">N/A</td>';
       const best=min!==max&&v===(dir>0?max:min),worst=min!==max&&v===(dir>0?min:max);
       const {delta,percent}=differences(v,values[0]);
       return '<td><b class="'+(best?'pos':worst?'neg':'')+'">'+(best?'▲ ':worst?'▼ ':'')+precise(v)+'</b>'+
        '<div class="bar"><i style="width:'+(max>0?100*v/max:0)+'%;background:'+colors[i]+'"></i></div>'+
        (i?'<small>Δ '+(delta>0?'+':'')+precise(delta)+' · '+signed(percent)+(percent==null?'':'%')+'</small>':'<small>Riferimento</small>')+'</td>';
     }).join('')+'</tr>';
   }).join('')+'</tbody></table></div>';
}
function graph(series,meters,title){
 const data=series.map(s=>({...s,values:Array.from({length:100},(_,j)=>s.at(j+1))}));
 const valid=data.flatMap(s=>s.values).filter(Number.isFinite);
 if(!valid.length)return section(title)+'<div class="panel unknown">N/A · Mancano regole confermate per questa serie.</div>';
 const max=Math.max(1,...valid),x=d=>48+7*(d-1),y=v=>216-v/max*185;
 const rulesY=[0,.25,.5,.75,1].map(t=>'<path d="M48 '+y(max*t)+' H741"/><text x="40" y="'+(y(max*t)+4)+'" text-anchor="end">'+fmt(max*t)+'</text>').join('');
 const ticks=[1,10,25,50,75,100].map(t=>'<text x="'+x(t)+'" y="238" text-anchor="middle">'+t+' m</text>').join('');
 const pattern=['none','9 5','2 4','12 4 2 4','5 7'];
 const lines=data.map(({values,color,variant,label})=>{
   const path=values.map((v,j)=>!Number.isFinite(v)?'':(j&&Number.isFinite(values[j-1])?'L':'M')+x(j+1)+' '+y(v)).join(' ');
   const hit=values[meters-1];
   const markers=values.map((v,j)=>Number.isFinite(v)&&!Number.isFinite(values[j-1])&&!Number.isFinite(values[j+1])?'<rect x="'+(x(j+1)-3)+'" y="'+(y(v)-3)+'" width="6" height="6" fill="'+color+'"/>':'').join('');
   return '<g stroke="'+color+'">'+markers+'<path stroke-width="2.8" fill="none" stroke-dasharray="'+pattern[variant]+'" d="'+path+'"><title>'+esc(label)+'</title></path>'+
    (hit!=null?'<circle cx="'+x(meters)+'" cy="'+y(hit)+'" r="4" fill="'+color+'"/>':'')+'</g>';
 }).join('');
 return section(title)+'<div class="panel graph-panel"><svg data-chart viewBox="0 0 774 251" role="img" aria-label="'+esc(title)+'"><g class="grid-lines">'+rulesY+ticks+'</g>'+lines+
   '<path stroke="#ecf1e4" stroke-dasharray="4 5" d="M'+x(meters)+' 20 V217"/></svg><div class="chart-key">'+
   data.map(s=>'<span style="--series:'+s.color+'"><svg width="28" height="10" aria-hidden="true"><path stroke="currentColor" stroke-width="2.5" stroke-dasharray="'+pattern[s.variant]+'" d="M0 5H28"/></svg> '+esc(s.label)+' · <b>'+fmt(s.values[meters-1])+'</b></span>').join('')+'</div></div>';
}
function armorTable(models,vests,d,estimate){
 const combos=models.flatMap((r,i)=>vests.map((v,j)=>({r,v,i,j,result:protection(r,v,d,rules,estimate)})));
 const rows=combos.map(({r,v,result:a})=>'<tr><td>'+link(r)+'</td><td>'+link(v)+'</td><td>'+fmt(a.initial)+'</td><td>'+fmt(a.value)+'</td><td>'+fmt(a.perHit)+'</td><td>'+fmt(a.hits)+'</td><td>'+fmt(a.seconds)+'</td><td>'+
    (a.remaining.length?'<details><summary>Residuo</summary>'+a.remaining.map((n,k)=>'<div>'+(k+1)+' · '+fmt(n)+'</div>').join('')+'</details>':'N/A')+'</td></tr>').join('');
 const series=combos.map(({r,v,i,j})=>({label:r.name+' / '+v.name,color:colors[i],variant:j,at:m=>protection(r,v,m,rules,estimate).hits}));
 return section((estimate?'Stima della protezione':'Statistiche di gioco')+' · '+d+' m')+
    '<div class="tablebox"><table data-armor-table><thead><tr><th>Arma</th><th>Armatura</th><th>Protezione</th><th>Danno a '+d+' m</th><th>Alla protezione / colpo</th><th>Colpi</th><th>Tempo (s)</th><th>Dopo ogni colpo</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
    graph(series,d,'Colpi per distanza'+(estimate?' · stima':''))+
    '<p class="source">Colori per modello e tratto per armatura. Il primo evento avviene a tempo zero. Tempo N/A se occorre una ricarica. Non sono verificate le regole del server per penetrazione, arrotondamento o danno alla salute.</p>';
}
function results(armor){
 const models=selected('models'),d=state.duel.meters;
 const series=models.map((r,i)=>({label:r.name,color:colors[i],variant:i,at:m=>shot(r,m,rules).value}));
 const sample=rules.showMeasurements&&models.some(r=>shot(r,d,rules).measured);
 return (sample?'<p class="sample-warning">Distanza con campioni non confermati. I relativi valori e i calcoli derivati sono stime.</p>':'')+(armor?armorTable(models,selected('vests'),d,state.duel.estimate):graph(series,d,'Danno a '+d+' m · punti di gioco')+attributes(models,d))+
   '<p class="source">Le interruzioni indicano intervalli non verificati. Le schede individuali mostrano anche la soglia finale. N/A indica un valore non determinabile. Le munizioni mostrate sono quelle di categoria. Non risultano modificatori selezionabili documentati.</p>';
}

export function mountComparison(armor){
 const host=document.querySelector('#comparison-lab'),find=s=>host.querySelector(s);
 const pick=()=>{find('[data-pickers]').innerHTML=picker('models')+(armor?picker('vests'):'')};
 function distance(m){
   if(!Number.isFinite(m))return;
   state.duel.meters=Math.max(1,Math.min(100,Math.round(m)));
   find('[data-distance]').value=state.duel.meters;
   find('[data-meters]').value=state.duel.meters;
   for(const btn of host.querySelectorAll('[data-mark]'))btn.setAttribute('aria-pressed',+btn.dataset.mark===state.duel.meters);
   const expanded=Array.from(host.querySelectorAll('[data-results] details'),e=>e.open);
   find('[data-results]').innerHTML=results(armor);
   host.querySelectorAll('[data-results] details').forEach((el,i)=>el.open=!!expanded[i]);
 }
 function draw(){
   pick();
   find('.compare-selected').innerHTML=cards('models')+(armor?cards('vests'):'');
   distance(state.duel.meters);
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
   if(d.cfilter){picks[d.cfilter]=t.value;pick()}
   if(t.matches('[data-distance],[data-meters]')&&t.value!==''&&t.checkValidity())distance(Number(t.value));
 });
 host.addEventListener('change',e=>{
   e.stopPropagation();
   const t=e.target;
   if(t.matches('[data-meters],[data-distance]'))distance(Number(t.value)||state.duel.meters);
   if(t.matches('[data-show-samples]')){state.gameSamples=t.checked;distance(state.duel.meters);save()}
   if(t.matches('[data-estimate]')){state.duel.estimate=t.checked;distance(state.duel.meters)}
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
     if(d.mark){distance(+d.mark);save()}
     if(b.hasAttribute('data-clear-filters')){host.querySelectorAll('[data-cfilter]').forEach(t=>picks[t.dataset.cfilter]=t.value='');pick()}
   }
   const svg=e.target.closest('[data-chart]');
   if(svg){const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());distance(1+(pt.x-48)/7);save()}
 });
 draw();
}
