import {visibleStat} from './features.js';
import {vehicleMetric,vehicleSummary,formatVehicleStat} from './vehicle-model.js';
import {db,byId,engine,state,view,form,fmt,field,metrics,money,pct,tone,table,cell,cash,profit,link,section,source,heading,esc,option,label,kindName,objectLink} from './ui.js';
import {group,typesIT} from './catalog.js';
import {analyze} from './collections.js';
import {scenario,freightPlan} from './activities.js';
import {performance,vehicleCosts} from './economy.js';
import {repack} from './repacking.js';

export function comparator(){
 const f=form('compare'),type=f.type||'vehicles';
 const rows=type==='vehicles'?db.vehicles:db.items.filter(r=>group(r)===type);
 const a=rows.find(r=>r.id===f.a)||rows[0],b=rows.find(r=>r.id===f.b)||rows[1],opts=rows.map(r=>[r.id,label(r)]);
 const data=new Map([a,b].map(r=>[r,type==='vehicles'?vehicleSummary(db,r):r.stats||{}]));
 const fields=['Prezzo di acquisto',...new Set([...Object.keys(data.get(a)),...Object.keys(data.get(b))])];
 if(type==='vehicles')fields.push('Sblocco cumulativo','Acquisto e sblocco','Slot Cargo','Slot Cargo massimi','Resistenza');
 if(type==='weapons')fields.push('Rinculo');
 if(type==='armor')fields.push('Durabilità','Penalità di movimento');
 function value(r,k){
   if(k==='Prezzo di acquisto')return r.price??(r.offers?.length?Math.min(...r.offers.map(o=>o.price)):null);
   if(k==='Sblocco cumulativo')return r.unlockTotal;
   if(k==='Acquisto e sblocco')return vehicleCosts(r).purchase;
   if(k==='Slot Cargo')return r.capacity;
   if(k==='Slot Cargo massimi')return r.maxCapacity;
   return data.get(r)[k]??null;
 }
 return heading('Comparatori','Affianca due modelli. Le barre confrontano soltanto valori della stessa statistica.')+
 '<div class="mode-links"><a class="btn" href="#/confronta-armi">Confronta armi →</a><a class="btn" href="#/confronta-armature">Confronta armature →</a><a class="btn" href="#/confronta-veicoli">Compare Vehicles →</a></div>'+
 '<div class="fields">'+field('compare','type','Categoria',type,{options:[['vehicles','Veicoli'],['weapons','Armi'],['armor','Armature']]})+field('compare','a','Modello A',a.id,{options:opts})+field('compare','b','Modello B',b.id,{options:opts})+'</div><div class="cards">'+[a,b].map(r=>'<div class="card">'+objectLink(r,'md')+'</div>').join('')+'</div>'+
 section('Statistiche a confronto')+table('comparator',['Statistica',label(a),label(b)],fields.filter(visibleStat).map(k=>{const x=value(a,k),y=value(b,k),max=Math.max(Number(x)||0,Number(y)||0);return [cell(type==='vehicles'?vehicleMetric(k):k),...[x,y].map(v=>cell(v,(v==null?'N/A':type==='vehicles'&&typeof v==='number'?formatVehicleStat(v):esc(v))+(typeof v==='number'&&max>0?'<div class="bar"><i style="width:'+100*v/max+'%"></i></div>':'')))]}))+
 source([type==='armor'?'gear':type]);
}
export function dashboard(){
 const sets=db.collections.map(s=>({r:s,p:analyze(s).profit})).sort((a,b)=>b.p-a.p);
 const items=db.items.filter(r=>r.base!=null&&!r.status).map(r=>({r,p:engine.sale(r.base,r.type==='Cash'?'cash':'fence',state.level).gross})).sort((a,b)=>b.p-a.p);
 const cargo=db.cargo.map(r=>{
   const {investment,result,estimated}=freightPlan(r);
   return {r,investment,estimated,...result};
 });
 const scenarios=['plants','production'].flatMap(t=>db.rules.production.reactors.map(r=>({type:t,rarity:r.rarity,...scenario(t,r.rarity)})));
 const comparisons=[];
 function compareActivity(name,href,type,net,minutes,invest){
   const p=performance(net,minutes,invest);
   comparisons.push([cell(name,'<a href="'+esc(href)+'">'+esc(name)+'</a>'),cell(type),profit(net),cash(invest),profit(p.hourly),cell(p.payback,fmt(p.payback)),cell(p.investmentROI,pct(p.investmentROI))]);
 }
 for(const {r,p} of sets){const f=form(r.id);compareActivity(r.name,'#/scheda/'+r.id,'Collection',p,f.minutes,f.investment??db.rules.collectionSetup.slice(0,r.slot).reduce((a,b)=>a+b,0))}
 for(const c of cargo)compareActivity(label(c.r),'#/scheda/'+c.r.id,c.estimated?'Cargo · investimento stimato':'Cargo',c.net,c.duration,c.investment);
 for(const s of scenarios)compareActivity(label(s.out),'#/'+s.type,s.type==='plants'?'Coltivazione':'Laboratorio',s.net,s.minutes,s.investment);
 const batch=repack();
 compareActivity('Contraband Workbench','#/scheda/'+db.rules.production.repacking.station,'Riconfezionamento',batch.net,batch.minutes,batch.investment);
 const bars=(rows)=>rows.slice(0,5).map((v,i)=>'<div class="rank"><span class="index">'+(i+1)+'</span>'+link(v.r)+'<strong>'+money(v.p)+'</strong></div><div class="bar"><i style="width:'+Math.max(0,100*v.p/rows[0].p)+'%"></i></div>').join('');
 return heading('Economy Dashboard','Classifiche alla Notoriety '+state.level+'. Le stime orarie usano i tempi e i costi salvati nei calcolatori.')+
 '<div class="home-grid"><section class="panel">'+section('Profit delle Collection','#/collections')+bars(sets)+'</section><section class="panel">'+section('Valore degli oggetti','#/items')+'<div data-sales-list>'+bars(items)+'</div></section></div>'+
 section('Redditività dei Cargo','#/calcolatore','Configura il viaggio →')+table('dashboard-cargo',['Cargo','Rarità','Ricavo totale','Net Profit','Profit per ora','ROI'],cargo.map(a=>[cell(a.r.name,link(a.r)),cell(a.r.rarity),cash(a.gross),profit(a.net),profit(a.hourly),cell(a.roi,pct(a.roi))]),{initial:[4,-1],pageSize:8})+
 section('Attività per rendimento orario')+table('dashboard-production',['Attività','Qualità','Investimento','Net Profit / ciclo','Profit per ora','ROI per ciclo','Ore al rientro'],scenarios.map(s=>[cell(s.type,'<a href="#/'+s.type+'">'+(s.type==='plants'?'Coltivazione':'Laboratorio')+'</a>'),cell(s.rarity),cash(s.investment),profit(s.net),profit(s.hourly),cell(s.roi,pct(s.roi)),cell(s.payback,fmt(s.payback))]),{initial:[4,-1]})+
 section('Confronto di tutti gli investimenti')+'<p class="intro">Per le Collection il guadagno è il vantaggio rispetto alla vendita dei pezzi. Per trasporto e produzione vale il guadagno al netto delle spese inserite. Il rientro richiede un guadagno orario positivo.</p>'+table('cross-ranking',['Attività','Categoria','Guadagno / ciclo','Investimento','Guadagno / ora','Rientro (ore)','ROI investimento / ciclo'],comparisons,{initial:[4,-1],pageSize:12})+source(['items','sets','cargo','production']);
}
export function notoriety(){
 const rows=db.rules.levels.map((l,i)=>{const points=db.rules.nextLevelPoints[i];const row=[cell(l),...['fence','smuggler','cash'].map(v=>{const k=engine.sale(1,v,l).multiplier;return cell(k,'×'+fmt(k))}),cell(points,points==null?'Livello massimo':fmt(points))];row.active=l===state.level;return row});
 return heading('Notoriety','La reputazione criminale determina il compenso del Fence e dello Smuggler. Il livello scelto nelle sezioni economiche viene salvato su questo dispositivo.')+
 table('levels',['Notoriety','Fence','Smuggler e Collection','Contanti','Punti al livello successivo'],rows)+
 '<div class="copy">'+section('Come leggere i livelli')+'<p>Le attività criminali aumentano la reputazione. Il dialogo con il Fence indica il livello dopo la vendita. I punti indicano il requisito per il passaggio successivo nella build 4055. La documentazione identifica i livelli con numeri da 1 a 5. La reputazione influenza anche la probabilità di bottino aggiuntivo. La percentuale esatta è N/A.</p><p>Il ruolo criminale accede ai bonus di vendita. In Duo si parte dal livello 2. Dal 10 dicembre il giocatore solo in modalità Mixed parte dal livello 5. La modalità temporanea Solo in città disattiva i bonus per chi gioca da solo.</p><p>La cassa completata segue il compenso Cargo dello Smuggler. Il valore alternativo dei pezzi segue il Fence. I contanti mantengono il valore nominale.</p></div>'+
 section('Notoriety Profit Calculator')+salePicker()+source(['progression','progressionCheck','levels','sets','payout']);
}
import {salePanel} from './ui.js';
function salePicker(){const choices=[...db.items,...db.cargo].filter(engine.variesByLevel),sel=choices.find(r=>r.id===form('notoriety').item)||byId.get('gold-bar-legendary')||choices[0];if(!sel)return '';return '<div class="filters">'+field('notoriety','item','Oggetto o Cargo',sel.id,{options:choices.map(r=>[r.id,label(r)])})+'</div>'+salePanel(sel)}

