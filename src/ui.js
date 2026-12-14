import {icon,rarityClass} from './visuals.js';
import {database,group,hints,titles,typesIT} from './catalog.js';
import {economy,known} from './economy.js';
export const db=await database(),engine=economy(db.rules),byId=db.byId;
const storageKey='rob-run-atlante.v1';
export const defaults={level:1,all:false,owned:{},favorites:{},timers:[],forms:{},choices:{},plans:{}};
function restore(){
  let v={};try{v=JSON.parse(localStorage.getItem(storageKey))||{}}catch{}
  const state={...defaults,...v};
  if(!db.rules.levels.includes(state.level))state.level=1;
  for(const k of ['forms','choices','plans','owned','favorites'])if(!state[k]||typeof state[k]!=='object'||Array.isArray(state[k]))state[k]={};
  if(!Array.isArray(state.timers))state.timers=[];
  return state;
}
export const state=restore();
export const view={sort:{},page:{},filters:{},expanded:null};
export function save(){try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{notify('Salvataggio locale non disponibile in questo browser.')}}
export function notify(msg){const n=document.querySelector('#notice');n.textContent=msg;clearTimeout(notify.timeout);notify.timeout=setTimeout(()=>n.textContent='',2600)}
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const numbers=new Intl.NumberFormat('it-IT',{maximumFractionDigits:2});
export const fmt=n=>known(n)?numbers.format(n):'N/A';
export const money=n=>known(n)?'$ '+fmt(n):'N/A';
export const pct=n=>known(n)?fmt(n)+'%':'N/A';
export const tone=n=>!known(n)?'unknown':n>0?'pos':n<0?'neg':'neutral';
export const tip=(s)=>hints[s]?'<span class="tip" title="'+esc(hints[s])+'">'+esc(s)+'</span>':esc(s);
export const kindName=r=>typesIT[r.type]||r.type||titles[group(r)];
export const href=r=>'#/scheda/'+r.id;
export const gradeOf=r=>r.kind==='set'?byId.get(r.crate)?.rarity:r.rarity;
export const gradeClass=r=>rarityClass(gradeOf(r));
export function objectLink(r,size='sm',extra='',artwork=r){
 if(!r)return 'N/A';
 if(r.kind==='place')return '<a class="link" href="'+href(r)+'">'+esc(r.name)+'</a>';
 const title=label(r);
 const name='<span class="object-name">'+esc(r.name)+'</span>';
 const caption=r.variant?'<span class="variant-label">'+name+'<small>'+esc(r.variant)+'</small></span>':name;
 return '<a data-item="'+esc(r.id)+'" class="object-link '+gradeClass(r)+'" href="'+href(r)+'" title="'+esc(title)+'" aria-label="'+esc(title)+'">'+image(artwork,size)+caption+extra+'</a>';
}
export const link=r=>objectLink(r);
export function lootReport(item){
  const report=item.lootReport;
  if(!report)return '';
  const {spots,buildings,reviewed,url}=report;
  const title=spots?spots+' punti possibili · '+buildings.length+' edifici':'Contenitori e Cargo casuali';
  const rows=buildings.map(({name,count,placeId})=>{
    return '<li>'+(placeId?link(byId.get(placeId)):esc(name))+' <b>'+count+'</b></li>';
  });
  const body=spots?'<ul>'+rows.join('')+'</ul>Punti dove il bottino può comparire. La probabilità per visita è sconosciuta.':'La fonte non indica punti di ritrovamento precisi. Il contenuto varia a ogni apertura.';
  return '<details class="loot-report" data-loot="'+esc(item.id)+'"><summary><span>'+esc(item.name)+'</span>'+title+'</summary>'+body+
    '<div class="source"><a href="'+esc(url)+'" target="_blank" rel="noreferrer">ROB RUN Database</a> · Community Reported · '+esc(reviewed)+'</div></details>';
}
export const label=r=>[r.name,gradeOf(r),r.variant].filter(Boolean).join(' · ');
export function image(r,size=''){
  if(r.kind==='place')return '<span class="pic ungraded '+size+' place-symbol">'+icon('mappa')+'</span>';
  const target=r.kind==='set'?byId.get(r.crate):r;
  const alternate=r.kind==='set'&&r.slot===2;
  const src=alternate?'assets/icons/cargo/collection-slot-2.png':db.art[target.id];
  const cls='pic '+gradeClass(r)+' '+size;
  if(!src)return '<span class="'+cls+' missing" title="Immagine autentica mancante">Foto<br>N/A</span>';
  return '<span class="'+cls+'"><img loading="lazy" decoding="async" src="'+esc(src)+'" alt="'+esc(r.name)+'" title="'+esc(label(r))+'"></span>';
}
export const heading=(t,s='')=>'<h1>'+esc(t)+'</h1>'+(s?'<p class="intro">'+esc(s)+'</p>':'');
export const section=(t,url='',action='Apri →')=>'<div class="section-title"><h2>'+esc(t)+'</h2>'+(url?'<a href="'+esc(url)+'">'+esc(action)+'</a>':'')+'</div>';
export const crumb=(items=[])=>'<div class="crumb"><a href="#/">Atlante</a>'+items.map(x=>' <span>/</span> '+(Array.isArray(x)?'<a href="#/'+x[0]+'">'+esc(x[1])+'</a>':esc(x))).join('')+'</div>';
export const metric=(t,h)=>'<div class="metric"><small>'+tip(t)+'</small><b>'+h+'</b></div>';
export const metrics=a=>'<div class="metrics">'+a.map(([t,h])=>metric(t,h)).join('')+'</div>';
export function source(keys,extra='',record=null){
  const meta=record?.provenance,version=db.versions.get(meta?.versionId)||db.rules;
  const links=keys.map(k=>db.sources.get(k)).filter(Boolean).map(s=>'<a href="'+esc(s.url)+'" target="_blank" rel="noreferrer">'+esc(new URL(s.url).hostname+' / '+s.id)+'</a>');
  return (extra?'<p class="source">'+esc(extra)+'</p>':'')+'<details class="credit" '+(meta?'data-provenance="'+esc(meta.status)+'"':'')+'><summary>Fonti e versione · '+esc(meta?.status||'Community Reported')+'</summary><div>'+esc(version.version)+' · build '+esc(version.build)+' · '+esc(version.snapshot)+' · ultima verifica '+esc(meta?.reviewed||db.rules.reviewed)+'<br>'+links.join(' · ')+' · <a href="#/fonti">Fonti e crediti</a></div></details>';
}
export const option=(value,text,selected)=>'<option value="'+esc(value)+'"'+(String(value)===String(selected)?' selected':'')+'>'+esc(text)+'</option>';
export function field(scope,key,title,value,opts={}){
  const attrs=' data-scope="'+esc(scope)+'" data-field="'+esc(key)+'"';
  const options=opts.options;
  return '<label>'+tip(title)+(options?'<select'+attrs+'>'+options.map(([id,n])=>option(id,n,value)).join('')+'</select>':'<input type="number" min="'+(opts.min??0)+'" step="'+(opts.step??'any')+'" '+(opts.max!=null?'max="'+opts.max+'"':'')+' value="'+esc(value)+'" placeholder="N/A"'+attrs+'>')+'</label>';
}
export const form=key=>state.forms[key]||{};
export function textval(value, fallback){return value===undefined?fallback:value}
export function cell(v,h){return {v,h:h??esc(v??'N/A')}}
export const cash=n=>cell(n,money(n));
export const profit=n=>cell(n,'<span class="'+tone(n)+'">'+money(n)+'</span>');
export function batchPrices(key,product,calculate){
  let previous=null;
  const rows=db.rules.levels.map(level=>{
    const batch=calculate(level);
    const change=known(previous)&&known(batch.gross)?batch.gross-previous:null;
    previous=batch.gross;
    const modifier=known(batch.multiplier)?(batch.multiplier-1)*100:null;
    const row=[
      cell(level),cash(batch.gross),cash(batch.costs),profit(batch.net),profit(batch.hourly),
      cell(batch.roi,pct(batch.roi)),cell(batch.payback,fmt(batch.payback)),
      cell(batch.units,fmt(batch.units)),cash(product.base),cell(modifier,pct(modifier)),
      cash(batch.final),cash(batch.additional),cash(change)
    ];
    if(key==='freight-levels')row.push(cash(batch.acquisition),cash(batch.operating),profit(batch.perTrip));
    row.active=level===state.level;
    return row;
  });
  const columns=['Notoriety','Ricavo totale','Costo del lotto','Net Profit','Profit per ora','ROI','Rientro (ore)',
    'Quantità','Base Sell Price','Sell Modifier','Sell Price','Extra sulla base','Δ precedente'];
  if(key==='freight-levels')columns.push('Acquisition Cost','Spese operative','Profit per viaggio');
  return table(key,columns,rows);
}
export function table(key,columns,rows,{pageSize=40,initial=null,stack=false}={}){
  const sorted=[...rows], sort=view.sort[key]||initial;
  if(sort){const [col,dir]=sort;sorted.sort((a,b)=>{const x=a[col].v,y=b[col].v;if(x==null)return y==null?0:1;if(y==null)return -1;return dir*(typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y),'it',{numeric:true}))})}
  const pages=Math.max(1,Math.ceil(sorted.length/pageSize));const page=Math.min(view.page[key]||0,pages-1);
  const pager=pages>1?'<div class="pager"><button data-page="'+key+'" data-to="'+(page-1)+'" '+(!page?'disabled':'')+'>←</button><small>Pagina '+(page+1)+' di '+pages+' · '+rows.length+' voci</small><button data-page="'+key+'" data-to="'+(page+1)+'" '+(page+1===pages?'disabled':'')+'>→</button></div>':'';
  const byLevel=columns.includes('Notoriety')||columns.some(c=>c.startsWith('Sell Price · '));
  return '<div class="tablebox'+(stack?' stack-rows':'')+'"'+(byLevel?' data-price-levels':'')+'><table><thead><tr>'+columns.map((c,i)=>'<th scope="col"'+(sort?.[0]===i?' aria-sort="'+(sort[1]>0?'ascending':'descending')+'"':'')+'><button data-sort="'+key+'" data-col="'+i+'">'+tip(c)+' '+(sort?.[0]===i?(sort[1]>0?'↑':'↓'):'↕')+'</button></th>').join('')+'</tr></thead><tbody>'+sorted.slice(page*pageSize,(page+1)*pageSize).map(row=>'<tr'+(row.active?' class="selected"':'')+'>'+row.map((c,i)=>'<td'+(stack?' data-column="'+esc(columns[i])+'"':'')+'>'+c.h+'</td>').join('')+'</tr>').join('')+'</tbody></table>'+(rows.length?'':'<p class="panel">Nessun risultato per questi filtri.</p>')+'</div>'+pager;
}
function purchaseCost(r,cfg){
  if(cfg.method==='loot')return 0;
  const offer=r.offers?.find(o=>o.vendor===cfg.method);
  return offer?.price??cfg.cost??null;
}
export function summary(r){const cfg=form('sale-'+r.id);return engine.sale(r.base,r.kind==='cargo'?'smuggler':r.type==='Cash'?'cash':'fence',state.level,textval(cfg.qty,1),purchaseCost(r,cfg))}
export function salePanel(r){if(!engine.variesByLevel(r))return '';const scope='sale-'+r.id, f=form(scope),qty=textval(f.qty,1),cost=purchaseCost(r,f);
  const vendor=r.kind==='cargo'?'smuggler':r.type==='Cash'?'cash':'fence';
  const rows=db.rules.levels.map(l=>{
    const v=engine.sale(r.base,vendor,l,qty,cost),before=engine.sale(r.base,vendor,l-1,qty,cost);
    const row=[cell(l),cell(v.multiplier,pct(known(v.multiplier)?(v.multiplier-1)*100:null)),cash(r.base),cash(v.final),cash(v.gross),cash(v.additional),cash(known(v.gross)&&known(before.gross)?v.gross-before.gross:null),cash(v.costs),profit(v.net),cell(v.roi,pct(v.roi))];
    row.active=l===state.level;return row;
  });
  const methods=[['manual','Costo personale'],['loot','Loot gratuito'],...(r.offers||[]).map(o=>[o.vendor,o.vendor+' · '+money(o.price)])];
  return '<div class="filters">'+field(scope,'qty','Quantità',qty,{step:1})+field(scope,'method','Acquisizione',f.method||'manual',{options:methods})+(!f.method||f.method==='manual'?field(scope,'cost','Costo per unità',cost):'')+'</div>'+table(scope,['Notoriety','Sell Modifier','Base Sell Price','Sell Price','Ricavo totale','Extra sulla base','Δ precedente','Acquisition Cost','Net Profit','ROI'],rows);
}
export function saleLink(r){if(!engine.variesByLevel(r))return '—';return '<button class="mini" data-expand="'+r.id+'" title="Confronta tutti i livelli di Notoriety">'+(state.all?'Costi e profitto':'Confronta')+' ↧</button>'}
export function breakdown(){const r=byId.get(view.expanded);return engine.variesByLevel(r)?section(r.name)+'<div class="panel">'+link(r)+salePanel(r)+'</div>':''}

