import {db,byId,state,form,save,notify,tip,section,heading,esc,fmt,money,pct,option,metrics,table,cell,cash,link,objectLink,image,gradeClass} from './ui.js';
import {known} from './economy.js';
import {vehicleEngine,stockChanges,combinedDrive,cellsPerRow,vehicleMetric as perf,formatVehicleStat as n,groups,units,costs,stockBars,steeringDifference,difference,percentage,direction} from './vehicle-model.js';

export const motor=vehicleEngine(db);
const models=[...motor.models.values()];
const first='vehicle-fukurou-tensa';
const defaults=()=>[motor.stock(first),motor.stock('vehicle-longhorn-van')];
const signed=v=>known(v)?(v>0?'+':'')+n(v):'N/A';
const letters='ABCD';
const empty='—';
const vehiclePrice=car=>known(car.rental)?'Noleggio · '+money(car.rental):money(car.price);
const identify=c=>c.picks.length===1?'1 componente':c.picks.length?c.picks.length+' componenti':'Stock';
const purchaseLabel=p=>known(p.price)?money(p.price):'Acquisto N/A · listino '+money(p.list);
const slotLabel=p=>{
 if(!p.delta.length)return units[p.family];
 if(p.kind==='percent')return p.delta.map(v=>known(v)?signed(v)+'%':'N/A').join(' / ');
 if(p.kind==='factor')return p.delta.map(v=>known(v)?'×'+n(v):'N/A').join(' / ');
 return p.delta.map(signed).join(' / ')+' '+units[p.family];
};
const mapping={Polizia:'Veicolo di servizio. Solo configurazione Stock.',Noleggio:'I veicoli a noleggio non ammettono modifiche.',Elicotteri:'Nessuno slot automobilistico documentato per questo mezzo.'};
const actions=(action,label,disabled=false)=>'<button data-garage="'+action+'"'+(disabled?' disabled':'')+'>'+label+'</button>';
const note='<p class="source">Prezzi del portatile della base, ricerca separata. Somma calcolata in m/s² sulla forza motrice di serie con Turbo e Intercooler. Per ciascun asse lo sterzo aumenta l’aderenza laterale e i dischi quella a ruote bloccate. I coefficienti descrivono il veicolo prima degli effetti del terreno. N/A indica un dato o una formula mancante.</p>';

export function vehiclePlan(car){return motor.plan(motor.stock(car.id,form('tuning-'+car.id)))}

function requirements(p){
 const r=p.node;
 if(!r)return '<small>Sblocco N/A</small>';
 return `<a href="#/shipments/${r.id}">${money(r.cost)} · D${r.tier||'—'}${r.jail?' · '+r.jail+' anni':''}</a>${r.parent?'<small>Dopo '+esc(byId.get(r.parent)?.name)+'</small>':''}`;
}
function partTable(list,id,key){
 return table(key,['Componente','Livello','Rarità','Modifica sul modello','Costo','Costo / unità¹','Ricerca'],list.map(p=>{
   const row=[cell(p.record.name,link(p.record)),cell(p.level),cell(p.record.rarity),cell(p.delta[0],slotLabel(p)),cell(p.price,purchaseLabel(p)),cash(p.delta.length===1&&p.delta[0]>0&&known(p.price)?p.price/p.delta[0]:null),cell(p.node?.cost,requirements(p))];
   row.active=p.item===id;return row;
 }))+'<p class="source">¹ Prezzo diviso per l’incremento in km/h, m/s², righe o slot. Aderenza e dotazioni qualitative sono escluse dal rapporto.</p>';
}
function selector(field,title,selected,choices,attr=''){
 const sample=choices.find(o=>o.value===selected);
 
 return `<div class="build-picker"><label>${esc(title)}
   <select data-field="${esc(field)}" data-choose ${attr}>${choices.map(o=>option(o.value,o.label,selected)).join('')}</select>
   </label><details><summary title="Cerca per nome, rarità o livello">⌕ ${esc(sample?.short||'Cerca')}</summary>
   <div class="build-menu"><input type="search" placeholder="Cerca…" aria-label="Cerca ${esc(title)}">
   ${choices.map(o=>`<button data-pick="${o.value}" aria-pressed="${selected===o.value}">${o.item?image(o.item,'sm'):''}<span data-ui class="object-name ${o.item?gradeClass(o.item):''}">${esc(o.label)}</span></button>`).join('')}</div>
   </details>${sample?.item?'<div class="installed">'+(field==='model'?objectLink(sample.item,'md'):link(sample.item))+'<small>'+esc(sample.detail)+'</small></div>':''}</div>`;
}
function chooseCar(c,models,category=''){
 const choices=models.filter(m=>!category||category===m.category).map(({car,category})=>({value:car.id,item:car,label:car.name+' · '+category,detail:category+' · '+vehiclePrice(car)}));
 return selector('model','Veicolo',c.car.id,choices);
}
function slots(c,locked){
 if(!c.slots.length)return '<p class="muted">'+mapping[c.category]+'</p>';
 const presets=[...new Set(c.slots.flatMap(s=>s.options.map(o=>o.level)))].sort();
 return `<div class="build-actions">${actions('stock','Stock')}${presets.map(l=>actions('level'+l,'Liv. '+l)).join('')}${actions('max','Livello massimo')}${actions('reset','Reset')}</div>
 <div class="build-grid">${c.slots.map(s=>{
   if(locked===s.id)return '<div class="locked-slot"><b>'+s.title+' · slot fisso</b>'+link(s.selected.record)+'<small>Confronto di tutti i livelli</small></div>';
   const choices=s.options.map(p=>({value:p.item,item:p.record,label:'L'+p.level+' · '+p.record.name+' · '+p.record.rarity+' · '+purchaseLabel(p)+' · '+slotLabel(p),detail:slotLabel(p)+' · '+purchaseLabel(p),short:p.record.rarity}));
   return selector(s.id,s.title,s.selected?.item||'',[{value:'',label:'Stock'},...choices]);
 }).join('')}</div>`;
}
function delta(k,v,ref,label){
 const d=difference(v,ref),percent=percentage(v,ref);
 if(d==null)return '';
 const rate=d*direction(k);
 return `<small class="${rate>0?'pos':rate<0?'neg':'muted'}">${label} ${signed(d)}${percent==null?'':' · '+signed(percent)+'%'}</small>`;
}
function stockGears(plans){
 const cars=[...new Map(plans.filter(c=>c.profile).map(c=>[c.car.id,c])).values()];
 if(!cars.length)return '';
 const columns=cars.map(c=>'<th scope="col">'+esc(c.car.name)+'</th>').join('');
 const rows=Array.from({length:Math.max(...cars.map(c=>c.profile.gears.length))},(_,i)=>
   '<tr><th scope="row">'+(i+1)+'ª</th>'+cars.map(c=>{
     const g=c.profile.gears[i];
     if(!g)return '<td>—</td>';
     const last=i===c.profile.gears.length-1;
     const label=last?'Massima':'Passaggio';
     return '<td><strong>'+n(g[0])+' m/s²</strong><small>'+label+' · '+n(last?c.base['Velocità (km/h)']:g[1])+' km/h</small></td>';
   }).join('')+'</tr>').join('');
 return '<details class="build-log stock-gears"><summary>Cambio di serie · spinta e velocità per marcia</summary>'+
   '<p class="muted">Dati Stock del gioco. L’ultima marcia mostra la velocità massima di serie convertita da m/s. Il valore per marcia dopo le modifiche resta N/A.</p>'+
   '<div class="tablebox"><table class="build-spec"><thead><tr><th>Marcia</th>'+columns+'</tr></thead><tbody>'+rows+'</tbody></table></div></details>';
}
function steeringDelta(plan,ref,key,label){
 if(!plan.contributions[key]&&!ref.contributions[key])return '';
 const diff=steeringDifference(plan,ref,key);
 if(!known(diff))return '';
 return '<small data-gain-diff="'+diff+'" class="'+(diff>0?'pos':diff<0?'neg':'muted')+'">Δ bonus '+label+' '+signed(diff)+'</small>';
}
function partBreakdown(entries,colors=null){
 const grouped=new Map();
 for(const {part,amount} of entries){
   if(!part)continue;
   const key=part+'@'+amount;
   if(!grouped.has(key))grouped.set(key,{part,amount,count:0});
   grouped.get(key).count++;
 }
 return [...grouped.values()].map(({part,amount,count})=>{
   const label=link(byId.get(part))+' <b>'+signed(amount)+(count>1?' × '+count:'')+'</b>';
   return colors?'<div><i class="piece-'+colors.indexOf(part)+'"></i>'+label+'</div>':'<small>'+label+'</small>';
 }).join('');
}
function changeCharts(plans,labels,active){
 const rows=stockChanges(plans);
 if(!rows.length)return '';
 const header=tip('Variazioni dallo Stock');
 return '<details class="build-log stock-changes" open><summary>'+header+'</summary>'+
   '<p class="muted">Ogni lettera indica una configurazione. Le barre confrontano la variazione nella stessa unità. Ogni percentuale usa come base il rispettivo veicolo di serie.</p>'+
   '<div class="gain-grid">'+rows.map(({key,cells,low,high})=>{
     const span=high-low;
     const start=span?-low*100/span:0;
     const segments=cells.flatMap(cell=>cell.segments);
     const parts=[...new Set(segments.map(s=>s.part).filter(Boolean))];
     const split=cells.some(c=>c.segments.length>1);
     return '<section class="gain-card" data-gain-key="'+esc(key)+'"><h3>'+esc(perf(key))+'</h3>'+
       cells.map(({gain,percent,bonusOnly,combined,segments},i)=>{
         const rate=known(gain)?gain*direction(key):null;
         const status=rate>0?'pos':rate<0?'neg':'';
         const bar=segments.map(({amount,part})=>{
           const hint=(part?byId.get(part).name+' · ':'')+signed(amount);
           return '<i class="'+(split?'piece-'+parts.indexOf(part):'')+'" title="'+esc(hint)+'" style="width:'+100*Math.abs(amount)/span+'%"></i>';
         }).join('');
         const caption=split&&segments.some(s=>s.part)?'<div class="gain-key">'+partBreakdown(segments,parts)+'</div>':'';
         const name=labels[i];
         return '<div class="gain-row '+(active===i?'current':'')+'" data-gain="'+(gain??'')+'">'+
           '<div class="gain-caption"><span>'+letters[i]+' · '+esc(name)+'</span><strong class="'+status+'">'+signed(gain)+(known(percent)?' · '+(percent>0?'+':'')+pct(percent):'')+'</strong></div>'+
           (known(gain)?'<div class="gain-track" style="--origin:'+start+'%;--left:'+(100*(Math.min(0,gain)-low)/(span||1))+'%">'+bar+'</div>':'')+
           caption+(bonusOnly?'<small>Solo bonus · base N/A</small>':'')+
           (combined&&known(gain)?'<small>Somma calcolata · Turbo + Intercooler</small>':'')+'</div>';
       }).join('')+'</section>';
   }).join('')+'</div></details>';
}
function headlineStats(c,includeTrunk=false){
 const keys=c.car.type==='Helicopter'?['Salita (m/s)','Discesa (m/s)','Quota massima (m)']:
   ['Velocità (km/h)','Accelerazione (indice)',...(includeTrunk?['Celle bagagliaio']:[]),'Slot Cargo'];
 return '<div class="build-numbers">'+keys.map(k=>{
   const combined=combinedDrive(c,k);
   return '<div><small>'+esc(perf(k))+'</small><strong>'+n(c.values[k])+'</strong>'+(combined?'<small class="combined-stat">'+tip('Somma calcolata')+'</small>':'')+'</div>';
 }).join('')+'</div>';
}
function comparison(plans,labels,active=-1,levels=false){
 const drive=plans.some(p=>p.cardDrive)?'<tr><th scope="row">Trazione · scheda</th>'+plans.map(({cardDrive:d},i)=>
   '<td class="'+(i===active?'focus-build':'')+'" data-wheel-drive="'+(d?.code??'')+'">'+
   (d?'<strong>'+esc(d.code)+'</strong><small>'+esc(db.descriptions.characteristics[d.key].it)+'</small>':empty)+'</td>'
 ).join('')+'</tr>':'';
 const rows=Object.entries(groups).map(([group,keys])=>{
   const relevant=keys.filter(k=>plans.some(c=>Object.hasOwn(c.values,k)));
   if(!relevant.length)return '';
   return `<tr class="spec-group"><th colspan="${plans.length+1}">${group}</th></tr>`+relevant.map(k=>{
     const range=plans.map(c=>c.values[k]).filter(known);
     const low=Math.min(...range),high=Math.max(...range),sign=direction(k);
     return `<tr><th scope="row">${tip(perf(k))}</th>${plans.map((c,i)=>{
       const v=c.values[k],distinct=known(v)&&low!==high&&sign;
       const grade=!distinct?'':v===(sign>0?high:low)?'best':v===(sign>0?low:high)?'worst':'';
       const fraction=known(v)&&high>0?v/(stockBars.includes(k)?100:high):0;
       const parts=c.contributions[k]||[];
       const changed=known(v)&&known(c.base[k])&&c.base[k]!==v;
       const sameBase=changed&&i>0&&plans[0].car.id===c.car.id&&plans[0].values[k]===c.base[k];
       return `<td class="${grade} ${i===active?'focus-build':''}" data-stat="${esc(k)}" data-value="${v??''}">
        <strong>${costs.includes(k)||k==='Noleggio'?money(v):n(v)}</strong>
        ${combinedDrive(c,k)?'<small>Calcolata · somma</small>':''}
        ${known(v)&&high>0?'<div class="spec-bar"><i style="width:'+100*fraction+'%"></i></div>':''}
        ${i?delta(k,v,plans[0].values[k],sameBase?'Δ A / Stock':'Δ A'):''}
        ${levels&&i>1?delta(k,v,plans[i-1].values[k],'Δ prec.') :''}
        ${changed&&!sameBase?delta(k,v,c.base[k],'Δ Stock'):''}
        ${parts.length&&(!known(v)||parts.length>1)?partBreakdown(parts):''}
        ${!known(v)&&i?steeringDelta(c,plans[0],k,'A'):''}
        ${!known(v)&&levels&&i>1?steeringDelta(c,plans[i-1],k,'prec.'):''}
        </td>`;
     }).join('')}</tr>`;
   }).join('');
 }).join('');
 return changeCharts(plans,labels,active)+`<p class="muted spec-note">Δ A rispetto alla prima colonna · Δ Stock rispetto allo stesso mezzo di serie. Gli indici di gioco hanno scala 0–100. Le altre barre sono relative al massimo della riga. <b class="pos">Migliore</b> e <b class="neg">peggiore</b> tengono conto del costo.</p>
 <div class="tablebox"><table class="build-spec"><thead><tr><th>Statistica</th>${labels.map((l,i)=>'<th class="'+(i===active?'focus-build':'')+'">'+letters[i]+' · '+esc(l)+'</th>').join('')}</tr></thead><tbody>${drive}${rows}</tbody></table></div>`+stockGears(plans)+note;
}
function economy(c){
 if(known(c.car.rental))return '<div class="build-cost"><span>Noleggio <b>'+money(c.car.rental)+'</b></span><span>Acquisto <b>Non previsto</b></span></div>';
 return `<div class="build-cost"><span>Veicolo <b>${money(c.car.price)}</b></span><span>Componenti <b>${money(c.spending)}</b></span><span>Totale <b>${money(c.investment)}</b></span></div>
 ${c.picks.filter(p=>!known(p.price)).map(p=>'<small class="missing-offer">'+esc(p.record.name)+' · listino '+money(p.list)+'. Nessuna offerta documentata. Totale parziale.</small>').join('')}
 ${c.investment==null?'<small>Totale N/A · '+(c.partial||known(c.car.price)?'quota nota '+money(c.partial+(c.car.price??0)):'prezzo base non disponibile')+'</small>':''}
 ${c.picks.length?'<details class="build-bill"><summary>Componenti e ricerca · '+c.picks.length+'</summary>'+c.picks.map(p=>'<div>'+link(p.record)+'<b>'+purchaseLabel(p)+'</b>'+requirements(p)+'</div>').join('')+'</details>':''}`;
}
function result(c,i,label,record=null,active=false){
 return `<article class="build-result ${active?'focus-build':''}" data-build-result="${i}">
 <span class="eyebrow">${letters[i]} · ${esc(label)}</span>${objectLink(record||c.car,'md')}
 ${headlineStats(c)}
 ${economy(c)}<button data-transfer="${i}">Compare Vehicles ↗</button></article>`;
}
function saveTools(c,index,transfer=false){
 const stored=saved(),choices=stored.map((s,i)=>[i,s]).filter(([,s])=>transfer?s.cfg.vehicle===c.car.id:true);
 return `<div class="build-save"><input type="text" data-build-name maxlength="50" placeholder="Nome configurazione" aria-label="Nome configurazione ${letters[index]}">
 ${actions('save','Salva')}${choices.length?'<select aria-label="Configurazioni salvate" data-build-load>'+option('','Carica…','')+choices.map(([i,s])=>option(i,s.name,'')).join('')+'</select>':''}
 ${transfer?actions('send','Compare Vehicles ↗'):''}</div>`;
}
function saved(){
 return (Array.isArray(state.garage)?state.garage:[]).filter(s=>{try{return typeof s.name==='string'&&!!motor.clean(s.cfg,true)}catch{return false}});
}
function legacyStats(c){
 const keys=['Velocità (km/h)','Accelerazione (indice)','Slot Cargo','Celle bagagliaio',...groups.Controllo.slice(1)];
 return table('garage-configuration',['Statistica','Di serie','Configurato','Incremento'],keys.map(k=>{
   const v=c.values[k],base=c.base[k],gain=c.gains[k]??difference(v,base);
   return [cell(k,perf(k)),cell(base,n(base)),cell(v,n(v)),cell(gain,n(gain))];
 }));
}
function editPage(c){
 const base=motor.plan(motor.stock(c.car.id));
 const all=[...new Map(c.slots.flatMap(s=>s.options).map(o=>[o.item,o])).values()];
 return section('Configurazione del veicolo')+`<div class="build-box" data-editor="0">
 <div class="build-title">${objectLink(c.car,'md')}<span>${c.category} · ${c.slots.length} slot</span></div>
 ${slots(c)}${saveTools(c,0,true)}</div>
 <div class="build-results">${result(base,0,'Stock')}${result(c,1,'Personalizzata',null,true)}</div>
 ${comparison([base,c],['Stock','Personalizzata'],1)}
 ${c.tuning?'<details class="build-log"><summary>Incrementi e catalogo compatibile</summary>'+legacyStats(c)+partTable(all,null,'tuning-parts')+'</details>':''}`;
}
function effectSummary(slot,chosen,c){
 const vehicle=esc(c.car.name),levels=slot.options;
 const purpose={ECU:'Aumenta la velocità massima',Turbo:'Aumenta l’accelerazione',Intercooler:'Aumenta l’accelerazione',Sterzo:'Modifica l’aderenza in curva per asse',Freni:'Modifica l’aderenza a ruote bloccate per asse',Bagagliaio:'Aggiunge righe al bagagliaio',Portacarichi:'Aumenta gli slot Cargo',Radio:'Mostra gli eventi di Looty Bay'};
 const detail=p=>slotLabel(p)+(p.family==='Bagagliaio'&&p.kind==='add'&&known(p.delta[0])?' · '+signed(p.delta[0]*cellsPerRow)+' celle':'');
 return '<div class="panel module-effect" data-module="'+chosen.item+'"><div class="effect-main"><strong>'+detail(chosen)+'</strong><span>'+vehicle+'</span></div><p>'+purpose[slot.family]+'. '+(chosen.family==='Radio'?'Richiede lo slot dedicato di un’auto di proprietà. Il modello Epic portatile è distinto.':'L’effetto riportato si riferisce alla vettura selezionata. Un componente per slot compatibile.')+'</p>'+
 (levels.length>1?'<div class="effect-peers">'+levels.map(p=>'<div class="'+(p.item===chosen.item?'chosen':'')+'">'+link(p.record)+'<span>Livello '+p.level+' · '+detail(p)+'</span></div>').join('')+'</div>':'')+'</div>';
}
function partPage(item,c,list){
 const {slot,runs,active}=motor.levels(c.cfg,item.id);
 const chosen=slot.options[active-1];
 const titles=['Senza '+slot.title,...slot.options.map(o=>'Livello '+o.level)];
 return section('Effetti del potenziamento')+effectSummary(slot,chosen,c)+`<div class="build-box" data-editor="0">
 <div class="build-title"><span class="eyebrow">${slot.family} · Livello ${chosen.level} · ${item.rarity}</span><b>${purchaseLabel(chosen)}</b></div>
 <p class="muted">${chosen.delta.length?(chosen.kind==='percent'?'Variazione percentuale.':chosen.kind==='factor'?'Fattore moltiplicativo.':'Incrementi assoluti sul modello selezionato.'):'Funzione di gioco senza variazioni numeriche documentate.'} Una sola scelta per slot. Penalità aggiuntive N/A.</p>
 ${chooseCar(c,list.map(({car})=>motor.models.get(car.id)))}
 ${partTable(slot.options,item.id,'part-levels')}
 <details class="build-log"><summary>Modificatori per veicolo · ${list.length} compatibili</summary>${table('part-effects',['Veicolo','Effetto','Slot'],list.map(({car,option:p})=>[cell(car.name,link(car)),cell(p.delta[0],slotLabel(p)),cell(motor.models.get(car.id).slots.filter(s=>s.family===slot.family).length)]))}</details>
 ${section('Confronto a parità di configurazione')}
 ${slots(c,slot.id)}${saveTools(c,0,true)}</div>
 <div class="build-results">${runs.map((plan,i)=>result(plan,i,titles[i],slot.options[i-1]?.record,i===active)).join('')}</div>
 ${comparison(runs,titles,active,true)}`;
}
function comparePage(plans,categories){
 return `<div class="build-toolbar">
 ${actions('add','+ Configurazione',plans.length>=4)}${actions('clear','Azzera confronto')}${actions('export','Esporta JSON')}${actions('import','Importa JSON')}${actions('share','Copia link')}
 <input type="file" accept=".json,application/json" hidden data-build-file></div>
 <div class="build-cards" style="--cars:${plans.length}">${plans.map((c,i)=>`<article class="build-box" data-editor="${i}">
  <div class="build-title"><strong class="plate">${letters[i]}</strong>${esc(c.category)}<span>${identify(c)}</span></div>
  <div class="build-actions">${actions('duplicate','Duplica',plans.length>=4)}${actions('remove','Rimuovi',plans.length<=2)}</div>
  <label>Categoria<select data-car-category>${['',...new Set(models.map(m=>m.category))].map(k=>option(k,k||'Tutte',categories[i])).join('')}</select></label>
  ${chooseCar(c,models,categories[i])}
  <details class="build-log" ${c.slots.length?'':'open'}><summary>Personalizza · ${c.slots.length} slot</summary>${slots(c)}</details>
  ${saveTools(c,i)}
  ${headlineStats(c,true)}
  ${economy(c)}
 </article>`).join('')}</div>
 ${section('Statistiche e costi')}${comparison(plans,plans.map(p=>p.car.name))}`;
}
const wrap=html=>'<div id="garage">'+html+'</div>';
function current(record){
 if(!record){
   try{return motor.load({version:1,cars:state.vehicleComparison})}catch{return defaults()}
 }
 if(record.kind==='vehicle')return [vehiclePlan(record).cfg];
 const matches=motor.parts.get(record.id);
 const chosen=state.partCar,car=matches.find(m=>m.car.id===chosen)?.car||matches[0].car;
 const key='parts-'+car.id;
 const cfg=motor.clean(motor.stock(car.id,state.forms[key]||form('tuning-'+car.id)));
 const {runs,active}=motor.levels(cfg,record.id);
 return [runs[active].cfg];
}
function content(record,configs,categories=[]){
 const plans=configs.map(motor.plan);
 if(!record)return comparePage(plans,categories);
 if(record.kind==='vehicle')return editPage(plans[0]);
 return partPage(record,plans[0],motor.parts.get(record.id));
}
export function garage(record){return wrap(content(record,current(record)))}
export function compareVehicles(token,changed){
 if(token&&changed){
   try{state.vehicleComparison=motor.decode(token);save()}catch{notify('Link non valido. È rimasto il confronto locale.')}
 }
 return heading('Compare Vehicles','Confronta da due a quattro configurazioni. Puoi duplicare lo stesso veicolo e cambiare un solo componente.')+garage(null);
}
export function mountGarage(record){
 const root=document.querySelector('#garage');if(!root)return;
 let configs=current(record),categories=configs.map(()=>''),part=record?.type==='Car upgrade';
 const indexOf=t=>Number(t.closest('[data-editor]')?.dataset.editor||0);
 function refresh(){
   const opened=Array.from(root.querySelectorAll('[data-editor]')).map(e=>!!e.querySelector('.build-log[open]'));
   const changesOpen=root.querySelector('.stock-changes')?.open;
   const fields=Array.from(root.querySelectorAll('[data-build-name]'),t=>t.value);
   if(record){
     const c=configs[0];
     if(part)state.partCar=c.vehicle;
     state.forms[(part?'parts-':'tuning-')+c.vehicle]={...c.slots};
   }else{
     state.vehicleComparison=configs;
     if(location.hash.startsWith('#/confronta-veicoli/'))history.replaceState(null,'','#/confronta-veicoli');
   }
   save();root.innerHTML=content(record,configs,categories);
   const charts=root.querySelector('.stock-changes');
   if(charts&&changesOpen!==undefined)charts.open=changesOpen;
   root.querySelectorAll('[data-editor]').forEach((el,i)=>{
     if(opened[i]&&el.querySelector('.build-log'))el.querySelector('.build-log').open=true;
     if(fields[i])el.querySelector('[data-build-name]').value=fields[i];
   });
 }
 function set(i,c){
   const cfg=motor.clean(c,true);
   if(part){
     const {runs,active}=motor.levels(cfg,record.id);
     configs[i]=runs[active].cfg;
   }else configs[i]=cfg;
 }
 function pick(i,field,value){
   if(field==='model'){
     const slots=part?(state.forms['parts-'+value]||form('tuning-'+value)):{};
     set(i,motor.clean(motor.stock(value,slots)));
   }else set(i,motor.stock(configs[i].vehicle,{...configs[i].slots,[field]:value}));
   refresh();
 }
 async function file(t){
   try{
     if(!t.files.length)return;
     if(t.files[0].size>32768)throw Error('Dimensione');
     const parsed=motor.load(JSON.parse(await t.files[0].text()));
     if(!root.isConnected||!t.isConnected)return;
     configs=parsed;categories=[];refresh();notify('Confronto importato.');
   }catch{if(!root.isConnected||!t.isConnected)return;notify('File non valido o componenti incompatibili. Confronto invariato.');t.value=''}
 }
 root.onchange=e=>{
   const t=e.target,d=t.dataset,i=indexOf(t);
   if(t.hasAttribute('data-build-file')){file(t);return}
   if(t.hasAttribute('data-car-category')){
     categories[i]=t.value;
     if(t.value&&motor.models.get(configs[i].vehicle).category!==t.value)set(i,motor.stock(models.find(m=>m.category===t.value).car.id));
     refresh();return;
   }
   if(t.hasAttribute('data-build-load')&&t.value!==''){
     const value=saved()[+t.value];categories[i]='';set(i,value.cfg);refresh();
     root.querySelectorAll('[data-build-name]')[i].value=value.name;return;
   }
   if(t.hasAttribute('data-choose'))pick(i,d.field,t.value);
 };
 root.oninput=e=>{
   const menu=e.target.closest('.build-menu');
   if(menu)for(const b of menu.querySelectorAll('button'))b.hidden=!b.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase());
 };
 root.onclick=async e=>{
   const t=e.target.closest('button');if(!t)return;
   const i=indexOf(t),d=t.dataset,a=d.garage,c=configs[i],editor=t.closest('[data-editor]');
   if(d.pick!==undefined){pick(i,t.closest('.build-picker').querySelector('select').dataset.field,d.pick);return}
   if(!a&&d.transfer==null)return;
   e.stopPropagation();
   if(a==='send'||d.transfer!=null){
     const cfg=d.transfer==null?c:part?motor.levels(c,record.id).runs[+d.transfer].cfg:+d.transfer===0?motor.stock(c.vehicle):c;
     location.hash=motor.share([motor.stock(cfg.vehicle),cfg]);return;
   }
   if(a==='share'){
     const url=location.href.split('#')[0]+motor.share(configs);
     try{await navigator.clipboard.writeText(url);notify('Link del confronto copiato.')}catch{prompt('Copia il link',url)}return;
   }
   if(a==='export'){
     const link=document.createElement('a');link.download='rob-run-veicoli.json';
     link.href=URL.createObjectURL(new Blob([motor.serialize(configs)],{type:'application/json'}));link.click();
     setTimeout(()=>URL.revokeObjectURL(link.href),3000);return;
   }
   if(a==='import'){root.querySelector('[data-build-file]').click();return}
   if(a==='save'){
     const field=editor.querySelector('[data-build-name]'),name=field.value.trim()||motor.models.get(c.vehicle).car.name+' '+(saved().length+1);
     state.garage=[...saved().filter(s=>s.name!==name),{name,cfg:motor.clean(c)}];
     field.value=name;notify('Configurazione salvata · '+name);
   }
   if(a==='clear'){configs=defaults();categories=[]}
   if(a==='remove'&&configs.length>2){configs.splice(i,1);categories.splice(i,1)}
   if(a==='add'&&configs.length<4){configs.push(motor.stock(models.find(m=>!configs.some(k=>k.vehicle===m.car.id)).car.id));categories.push('')}
   if(a==='duplicate'&&configs.length<4){configs.push(motor.clean(c));categories.push(categories[i])}
   if(a==='stock'||a==='reset')set(i,motor.stock(c.vehicle));
   if(a==='max'||a.startsWith('level'))set(i,motor.preset(c.vehicle,a==='max'?a:Number(a.slice(5))));
   refresh();
 };
}
