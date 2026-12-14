import {collectionPreview} from './exchanges.js';
import {label,objectLink,db,byId,engine,state,view,form,field,fmt,pct,money,tone,metrics,table,cell,cash,profit,link,esc,section,source,option,lootReport} from './ui.js';
export function analyze(s,l=state.level){
  return engine.collection(s,byId,l,state.owned,state.choices[s.id],form(s.id).fee??0);
}
function acquisition(item){
  const places=db.locations.filter(l=>l.items.includes(item.id));
  const shops=(item.offers||[]).map(o=>esc(o.vendor)+' · '+money(o.price));
  const methods=[...shops,...places.map(link)];
  if(item.loot)methods.push('Gruppo loot · '+esc(item.loot));
  const report=lootReport(item);
  const list=methods.join('<br>');
  const sources=methods.length>2?'<details class="object-sources"><summary>'+methods.length+' fonti</summary>'+list+'</details>':list;
  return cell(methods.length+Number(!!report),(sources+report)||'<span class="unknown">N/A</span>');
}
export function rankSets(list=db.collections){
 const f=view.filters.collections||{};
 const rows=list.map(s=>({s,a:analyze(s)})).filter(({s,a})=>
  (!f.q||s.name.toLowerCase().includes(f.q.toLowerCase()))&&(!f.slot||s.slot===+f.slot)&&
  (!f.progress|| (f.progress==='full'?a.completion===100:f.progress==='started'?a.completion>0:a.completion<100))&&
  (!f.action||a.action===f.action)&&
  (!f.metric||((f.min==null||f.min===''||(a[f.metric]!=null&&a[f.metric]>=Number(f.min)))&&(f.max==null||f.max===''||(a[f.metric]!=null&&a[f.metric]<=Number(f.max))))));
 return '<div class="filters"><label>Nome<input type="search" data-filter="q" value="'+esc(f.q)+'"></label>'+
   '<label>Slot<select data-filter="slot">'+option('','Tutti',f.slot)+db.rules.slots.map((t,i)=>option(i+1,t.name,f.slot)).join('')+'</select></label>'+
   '<label>Inventario<select data-filter="progress">'+[['','Tutto'],['started','Iniziati'],['full','Completi'],['missing','Incompleti']].map(([id,t])=>option(id,t,f.progress)).join('')+'</select></label>'+
   '<label>Decisione<select data-filter="action">'+['','Complete Collection','Sell Items Individually','Same Value'].map(v=>option(v,v||'Tutte',f.action)).join('')+'</select></label></div>'+
   '<details class="panel" '+(f.metric?'open':'')+'><summary>Filtri numerici</summary><div class="filters"><label>Indicatore<select data-filter="metric">'+[['','Nessuno'],['count','Pezzi richiesti'],['value','Valore oggetti'],['reward','Collection Reward'],['profit','Profit'],['percent','Profit %'],['completion','Completamento %']].map(([k,n])=>option(k,n,f.metric)).join('')+'</select></label><label>Minimo<input type="number" step="any" data-filter="min" value="'+esc(f.min)+'"></label><label>Massimo<input type="number" step="any" data-filter="max" value="'+esc(f.max)+'"></label></div></details>'+
   table('set-ranking',['Collection','Pezzi','Valore oggetti','Collection Reward','Profit','Profit %','Completamento','Difficoltà'],rows.map(({s,a})=>[cell(s.name,collectionPreview(s,a.rows)),cell(a.count),cash(a.value),cash(a.reward),profit(a.profit),cell(a.percent,pct(a.percent)),cell(a.completion,pct(a.completion)),cell(null)]),{initial:[4,-1],stack:true});
}
export function tracker(s){
 const a=analyze(s), crate=byId.get(s.crate),f=form(s.id);
 const rows=a.rows.map((r,i)=>{
   const item=byId.get(r.id),shared=db.collections.filter(v=>v.id!==s.id&&v.requirements.some(q=>q.item===r.id||q.alternatives?.includes(r.id)));
   return [cell(item.name,link(item)+(r.options.length>1?'<select data-choice="'+s.id+'" data-index="'+i+'">'+r.options.map(id=>option(id,label(byId.get(id)),r.id)).join('')+'</select>':'')),
     cell(item.rarity),cell(r.required),cell(r.owned,'<label><input type="checkbox" data-stock="'+r.id+'" data-threshold="'+r.threshold+'" data-previous="'+(r.threshold-r.required)+'" '+(r.missing===0?'checked':'')+'> In scorta</label><input aria-label="Quantità posseduta di '+esc(item.name)+'" type="number" min="0" step="1" data-owned="'+r.id+'" value="'+(state.owned[r.id]||0)+'">'),
     cell(r.missing),cash(r.unit),cash(r.value),acquisition(item),cell(shared.length,shared.map(link).join(', ')||'—')];
 });
 const tiers=db.rules.levels.map(l=>{const b=analyze(s,l),v=engine.sale(1,'fence',l);const row=[cell(l),cell(v.multiplier,'×'+fmt(v.multiplier)),cash(b.value),cash(b.reward),profit(b.profit),cell(b.percent,pct(b.percent)),cell(b.action,'<span class="'+tone(b.profit)+'">'+b.action+'</span>')];row.active=l===state.level;return row});
 const unlock=db.rules.slots[s.slot-1].unlock;
 return '<p class="intro">Riunisci i pezzi nello slot '+s.slot+' della Collection Table. La cassa da consegnare allo Smuggler è '+objectLink(crate,'sm','',s.slot===2?s:crate)+'. '+(unlock?'Documento richiesto · '+link(byId.get(unlock))+'.':'Slot iniziale della postazione.')+'</p>'+
 metrics([['Completamento',pct(a.completion)],['Valore posseduto',money(a.held)],['Valore mancante',money(a.missingValue)],['Profit','<span class="'+tone(a.profit)+'">'+money(a.profit)+'</span>']])+
 '<div class="bar" aria-label="Completamento '+pct(a.completion)+'"><i style="width:'+a.completion+'%"></i></div>'+section('Inventario richiesto')+
 table(s.id+'-stock',['Oggetto','Rarità','Richiesti','Posseduti','Mancanti','Sell Price','Valore richiesto','Dove ottenerlo','Altre Collection'],rows)+
 '<p class="source">Le quantità possedute sono condivise tra i set. Una stessa unità può essere assegnata a una sola consegna in gioco.</p>'+
 (a.rows.some(r=>r.options.length>1)?'<button data-cheapest="'+s.id+'">Scegli la combinazione meno costosa</button>':'')+
 section('Ricompensa per Notoriety')+'<div class="filters">'+field(s.id,'fee','Spese extra personali',f.fee??0)+field(s.id,'minutes','Minuti per completamento',f.minutes)+field(s.id,'investment','Investimento da recuperare',f.investment??db.rules.collectionSetup.slice(0,s.slot).reduce((a,b)=>a+b,0))+'</div>'+
 table(s.id+'-levels',['Notoriety','Item Sell Multiplier','Valore oggetti','Collection Reward','Profit','Profit %','Recommended Action'],tiers)+
 source([...s.provenance.sources,'shops','loot','places'],'Requisiti e totale dei pezzi confrontati per questo slot.',s)+
 '<p class="source"><a href="'+db.rules.sources.sets+'slot-'+s.slot+'/">Elenco dello slot '+s.slot+'</a></p>';
}

