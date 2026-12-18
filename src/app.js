import {mountFalloff} from './falloff.js';
import {compareVehicles,mountGarage} from './garage.js';
import {mapView,mountMap,releaseMap,mapSuggestions} from './maps.js';
import {placeLink} from './map-model.js';
import {comparison,mountComparison,compareFromRecord} from './comparisons.js';
import {shipments,mountShipments} from './shipments.js';
import {navigation,icon} from './visuals.js';
import {db,byId,engine,state,view,save,notify,form,fmt,money,pct,tone,section,source,heading,esc,option,label,image,link,href,crumb,field,salePanel,objectLink} from './ui.js';
import {group,titles,sections} from './catalog.js';
import {rankSets,analyze} from './collections.js';
import {activity,cargoTool,timerList,tick,startTimer} from './activities.js';
import {dashboard,notoriety,comparator} from './explore.js';
import {detail,catalog} from './records.js';
const $=s=>document.querySelector(s),main=$('#content');
let page,key,record,previous='';
const route=()=>decodeURIComponent(location.hash.slice(1)).split('/').filter(Boolean);
const pick=id=>byId.get(id);
// Un solo selettore conserva il livello salvato anche cambiando vista.
const prices=$('#sales-settings');
function mountPrices(){
 const catalog=main.querySelector('[data-sale-catalog]');
 const breakdown=main.querySelector('[data-prices]');
 const summary=main.querySelector('[data-sale-summary], [data-level-slot]')||
   (page==='collections'&&main.querySelector(':scope > .filters'));
 const contextual=['economia','collections','notoriety','calcolatore','plants','production','confronta'].includes(page)
   || record?.kind==='set'||main.querySelector('[data-price-levels]');
 const anchor=main.querySelector(':scope > .intro')||main.querySelector(':scope > .item-title, :scope > h1');
 prices.hidden=!(catalog||summary||breakdown||contextual);
 const mode=$('#mode');
 mode.hidden=!(catalog||breakdown);
 mode.setAttribute('aria-pressed',String(state.all));
 mode.classList.toggle('active',state.all);
 if(catalog||summary)(catalog||summary).append(prices);
 else if(contextual&&anchor)anchor.after(prices);
 else if(breakdown)breakdown.before(prices);
}
function quickLinks(){
 const counts={timers:state.timers.length,preferiti:Object.values(state.favorites).filter(Boolean).length};
 $('.quick-links').innerHTML=Object.entries(counts).map(([id,count])=>
   '<a href="#/'+id+'" data-category="'+id+'" '+(page===id?'aria-current="page"':'')+' aria-label="'+titles[id]+(count?' · '+count:'')+'" title="'+titles[id]+'">'+
   icon(id)+'<span>'+titles[id]+'</span>'+(count?'<b>'+count+'</b>':'')+'</a>').join('');
}
function contextPrices(){
 // Solo elenchi economici che dichiarano i propri oggetti principali.
 if(main.querySelector('[data-price-levels]'))return '';
 const ids=new Set([...main.querySelectorAll('[data-sales-list] a[data-item]')].map(a=>a.dataset.item));
 const rows=[...ids].map(id=>byId.get(id)).filter(engine.variesByLevel);
 if(!rows.length)return '';
 const scope='compare-levels-'+(record?.id||page),sel=rows.find(r=>r.id===form(scope).item)||rows[0];
 return '<details class="panel" style="margin-top:20px" '+(state.all||view.openPrices?'open':'')+' data-prices><summary>Prezzi e profitto per tutti i livelli di Notoriety</summary><div class="filters">'+field(scope,'item','Elemento',sel.id,{options:rows.map(r=>[r.id,label(r)])})+'</div>'+salePanel(sel)+'</details>';
}
function home(){
 const cards=[['items','gold-bar-legendary',db.items.length+' voci'],['collections','collection-table-uncommon',db.collections.length+' set'],['vehicles','vehicle-longhorn-van',db.vehicles.length+' modelli'],['weapons','kl-545-mk1-uncommon','46 varianti con statistiche'],['plants','grow-table-uncommon','Resa e timer'],['production','chemical-reactor-epic','Cicli virtuali']];
 const best=db.collections.map(r=>({r,a:analyze(r)})).sort((x,y)=>y.a.profit-x.a.profit).slice(0,4);
 return '<section class="hero"><div><span class="eyebrow">ROB RUN / DATABASE DI GIOCO</span><h1>Atlante di<br><span>Looty Bay</span></h1><p>Trova il valore del bottino e scegli cosa vendere, trasportare o conservare per la prossima Collection.</p><div class="actions"><a class="primary" href="#/items">Esplora gli oggetti ↗</a><a class="btn" href="#/economia">Economy Dashboard →</a></div></div></section>'+
 section('Accesso al database')+'<div class="cards">'+cards.map(([id,n,sub])=>'<a class="card" data-category="'+id+'" href="#/'+id+'">'+image(pick(n))+'<span><strong>'+esc(titles[id])+'</strong><small>'+esc(sub)+'</small></span></a>').join('')+'</div>'+
 '<div class="home-grid"><section>'+section('Collection più redditizie','#/collections','Classifica completa →')+'<div class="panel"><div data-sale-summary></div>'+best.map(({r,a},i)=>'<div class="rank"><span class="index">0'+(i+1)+'</span>'+link(r)+'<strong class="'+tone(a.profit)+'">'+money(a.profit)+'</strong></div>').join('')+'</div></section><section>'+section('Pianifica la sessione')+'<div class="panel">'+[['calcolatore','Calcola un viaggio','Capacità, spese e ricavo Cargo'],['mappa','Consulta la mappa','Negozi, carichi e punti di consegna'],['timers','Controlla i timer',state.timers.length+' scadenze salvate']].map(([id,t,s])=>'<a class="rank" href="#/'+id+'"><span>'+t+'<br><small>'+s+'</small></span><strong>↗</strong></a>').join('')+'</div></section></div>';
}
function revisionReferences(){
 const {groups,reviewed,conditions}=db['revision-sources'];
 return section('Fonti del terzo aggiornamento')+'<p>Verifica del '+esc(reviewed)+'. '+esc(conditions)+'</p>'+
 groups.map(g=>'<details class="credit"><summary>'+esc(g.title)+' · '+esc(g.status)+'</summary><p>'+esc(g.scope)+'</p><p>Acquisizione '+esc(g.acquired)+' · Versione '+esc(g.version||'non indicata')+'</p>'+
 (g.vehicles?g.urls.concat(Object.values(db['vehicle-reference'].driving).map(v=>v.url)):g.urls).map(url=>'<a class="pill" href="'+esc(url)+'" target="_blank" rel="noreferrer">'+esc(new URL(url).hostname+' '+new URL(url).pathname)+'</a>').join(' ')+'</details>').join('')+
 '<p><a href="TERZO_GOAL.md">Dettagli e formule</a> · <a href="data/revision-sources.json">Registro JSON</a></p>';
}
function sourcesPage(){return heading('Fonti e crediti','Il catalogo economico fotografa la build 4055 del 27 novembre 2026. Le icone locali provengono dalle build Steam 27283535 e 27322087 e dai file del proprietario.')+
 '<div class="copy">'+section('Attendibilità')+'<p><b>Verified</b> identifica un fatto confermato da una fonte primaria, come titolo, sviluppatore e app Steam. <b>Community Reported</b> identifica i dati del client pubblicati dalla community e i set documentati. <b>Unverified</b> segnala record o comportamenti da confermare. <b>Outdated</b> indica valori superati da un aggiornamento documentato.</p>'+
 revisionReferences()+section('Banchi e calcolatori')+'<p>Le stime usano il modello della community solo quando richiesto. Le ipotesi e le date di verifica sono riportate nei registri qui sotto. Per i tempi del banco sono stati confrontati '+db.workbench.sources.map(url=>'<a href="'+esc(url)+'">'+esc(new URL(url).hostname+new URL(url).pathname)+'</a>').join(' · ')+'.</p>'+section('Risorse')+'<p><a href="https://metaforge.app/rob-run/database">MetaForge · ROB RUN</a> per il confronto delle varianti e dei piani di sblocco. Le immagini sono locali, dal client Steam o fornite dal proprietario. <a href="IMAGE_COVERAGE.md">Copertura delle immagini</a>.</p>'+
 section('Cronologia')+'<p><b>13 dicembre 2026</b> · Configuratori, mappe del client, albero Shipments, otto scambi del Motel e schede degli effetti. I prezzi per livello compaiono solo dove variano. <a href="data/barter.json">Registro Barter</a>.</p><p><b>12 dicembre 2026 · Revisione</b> · Catalogo locale con 551 immagini associate a 558 voci, comparatori con dati di gioco, 172 ricerche in Shipments e salvataggio di My Plan. <a href="data/image-sources.json">Registro delle immagini</a>.</p><p><b>12 dicembre 2026</b> · Aggiunti 510 insediamenti, indicazioni di bottino per i 108 requisiti delle Collection, profili dei veicoli e confronti per Notoriety sui lotti salvati.</p>'+
 '<p><b>11 dicembre 2026</b> · Pubblicazione dello snapshot italiano, con tabelle di vendita e confronto fra ricompensa e costo opportunità.</p><p><b>10 dicembre 2026</b> · Il bonus iniziale del giocatore solo in Mixed è passato dal livello 4 al livello 5. Il livello 4 iniziale appartiene alle versioni precedenti.</p>'+
 section('Dati e metodo')+'<p>Statistiche e prezzi possono cambiare con patch e impostazioni del server. I dati manuali nei calcolatori valgono soltanto come stime personali. N/A indica un valore mancante o un rapporto indefinito.</p>'+
 Object.entries(db.rules.sources).map(([k,url])=>'<a class="pill" href="'+esc(url)+'">'+esc(new URL(url).hostname+' / '+k)+'</a>').join('')+
 '<p><a href="SOURCES.md">Registro delle fonti</a> · <a href="MISSING_DATA.md">Lacune documentate</a> · <a href="ECONOMY.md">Formule economiche</a> · <a href="CHANGELOG.md">Changelog</a> · <a href="PROGRESS.md">Avanzamento del progetto</a></p></div>'}
let releaseView;
function render(){
 releaseView?.();releaseView=null;
 const path=route();page=path[0]||'home';key=page;record=page==='scheda'?byId.get(path[1]):null;
 const routeId=path.join('/'),changed=previous!==routeId;
 releaseMap();
 if(previous!==routeId){view.expanded=null;previous=routeId;document.body.classList.remove('open');$('#menu').setAttribute('aria-expanded','false');$('#suggest').replaceChildren();$('#global').value='';scrollTo(0,0)}
 const active=record?group(record):page;
 $('#level').innerHTML=db.rules.levels.map(l=>option(l,'Lv. '+l,state.level)).join('');
 main.dataset.category=active;
 main.before(prices);
 quickLinks();
 const closed=state.navClosed??={};
 if(view.navPage!==active){delete closed[sections.findIndex(([,entries])=>entries.some(([id])=>id===active))];view.navPage=active}
 $('#nav').innerHTML=navigation(sections,active,closed);
 let body;
 if(page==='home')body=home();
 else if(page==='scheda')body=record?detail(record):heading('Scheda non trovata');
 else if(page==='collections')body=heading('Collection Table','Confronta le ricompense e registra i pezzi che hai già trovato. La classifica usa il valore di vendita al tuo livello di Notoriety.')+rankSets()+source(['sets','payout']);
 else if(page==='economia')body=dashboard();
 else if(page==='shipments')body=shipments(path[1]);
 else if(page==='mappa')body=mapView(path,changed);
 else if(page==='confronta-veicoli')body=compareVehicles(path[1],changed);
 else if(page.startsWith('confronta-'))body=comparison(page==='confronta-armature');
 else if(page==='confronta')body=comparator();
 else if(page==='notoriety')body=notoriety();
 else if(page==='calcolatore')body=cargoTool();
 else if(page==='plants'||page==='production')body=activity(page);
 else if(page==='timers')body=timerList();
 else if(page==='fonti')body=sourcesPage();
 else if(page==='preferiti'){const list=db.all.filter(r=>state.favorites[r.id]);body=heading('Preferiti',list.length+' schede salvate su questo dispositivo.')+'<div class="cards" data-sales-list>'+list.map(r=>'<div class="card">'+objectLink(r,'md')+'</div>').join('')+'</div>'}
 else if(titles[page])body=catalog(page,page==='items'?db.items:db.all.filter(r=>group(r)===page));
 else body=heading('Pagina non trovata')+'<a href="#/">Torna alla panoramica</a>';
 main.innerHTML=crumb(record?[[active,titles[active]],record.name]:[titles[page]||'Scheda'])+body;
 mountFalloff(record);
 if(page==='mappa')mountMap(()=>{
   // Un link iniziale non deve sovrascrivere una nuova visuale al ricaricamento.
   if(location.hash.startsWith('#/mappa/')){
     history.replaceState(null,'','#/mappa');
     previous='mappa';
   }
 });
 if(page==='shipments')releaseView=mountShipments();
 if(page==='confronta-veicoli'||record?.kind==='vehicle'||record?.type==='Car upgrade')mountGarage(record);
 else if(page.startsWith('confronta-'))releaseView=mountComparison(page==='confronta-armature');
 main.insertAdjacentHTML('beforeend',contextPrices());
 mountPrices();
 document.title=(record?.name||titles[page]||'Scheda')+' · ROB RUN Wiki';tick();
}
function update(){save();render()}
window.addEventListener('hashchange',render);
window.addEventListener('storage',e=>{if(e.key==='rob-run-atlante.v1'&&e.newValue){try{Object.assign(state,JSON.parse(e.newValue));render()}catch{}}});
$('.brand').onclick=()=>scrollTo(0,0);
$('#menu').innerHTML=icon('menu');
$('.search>span').innerHTML=icon('search');
$('#nav').addEventListener('click',e=>{
 const button=e.target.closest('[data-nav]');
 if(button){const i=button.dataset.nav,closed=state.navClosed;closed[i]=!closed[i];save();
   button.setAttribute('aria-expanded',!closed[i]);$('#nav-'+i).hidden=closed[i]}
 if(e.target.closest('a')){document.body.classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
});
document.addEventListener('click',e=>{if(!e.target.closest('#side,#menu')){document.body.classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}});
$('#menu').onclick=()=>{
 const open=document.body.classList.toggle('open');
 $('#menu').setAttribute('aria-expanded',open);
 if(open)$('#nav .active')?.focus({preventScroll:true});
};
$('#level').onchange=e=>{state.level=Number(e.target.value);update();$('#level').focus({preventScroll:true})};
$('#mode').onclick=()=>{state.all=!state.all;view.openPrices=state.all;update();$('#mode').focus({preventScroll:true})};
const search=$('#global'),suggest=$('#suggest');
const compactSearch=matchMedia('(max-width:740px)'),searchHint=search.placeholder;
function sizeSearch(){search.placeholder=compactSearch.matches?'Cerca…':searchHint}
compactSearch.addEventListener('change',sizeSearch);
sizeSearch();
function suggestions(){const term=search.value.trim().toLowerCase();if(!term){suggest.replaceChildren();return}
 const a=db.all.filter(r=>label(r).toLowerCase().includes(term)).sort((a,b)=>Number(b.name.toLowerCase().startsWith(term))-Number(a.name.toLowerCase().startsWith(term))).slice(0,8);
 const views=Object.entries(titles).filter(([,n])=>n.toLowerCase().includes(term)).slice(0,3);
 suggest.innerHTML=a.map(r=>objectLink(r,'sm','<small>'+esc([r.rarity,titles[group(r)]].filter(Boolean).join(' · '))+'</small>')+(r.kind==='place'?'<a href="'+placeLink(db,r)+'">⌖ '+esc(r.name)+' sulla mappa</a>':'')).join('')+views.map(([k,n])=>'<a href="#/'+k+'">'+esc(n)+'</a>').join('')+mapSuggestions(term)||'<p class="panel">Nessun risultato.</p>';
}
search.addEventListener('input',suggestions);search.addEventListener('focus',suggestions);
document.addEventListener('click',e=>{if(!e.target.closest('.search'))suggest.replaceChildren()});
document.addEventListener('keydown',e=>{if((e.key==='/'&&!e.target.matches('input,textarea,select'))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();search.focus()}if(e.key==='Escape'){if(document.body.classList.contains('open'))$('#menu').focus();suggest.replaceChildren();document.body.classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
 if(e.target===search&&['Enter','ArrowDown'].includes(e.key)){const a=suggest.querySelector('a');if(a){e.preventDefault();if(e.key==='Enter')a.click();else a.focus()}}});
main.addEventListener('change',e=>{
 const t=e.target,d=t.dataset;
 view.openPrices=!!t.closest('[data-prices]');
 if(!t.checkValidity()) {t.reportValidity();return}
 if(d.filter){(view.filters[key]??={})[d.filter]=t.value;view.page[key]=0;view.page['set-ranking']=0;render();return}
 if(d.bench){(state.forms.workbench??={})[d.bench]=t.checked?'on':'off';update();main.querySelector('[data-bench="'+d.bench+'"]')?.focus({preventScroll:true});return}
 if(d.owned){state.owned[d.owned]=t.value===''?0:Number(t.value)}
 else if(d.stock){state.owned[d.stock]=t.checked?Math.max(state.owned[d.stock]||0,Number(d.threshold)):Number(d.previous)}
 else if(d.choice){(state.choices[d.choice]??={})[d.index]=t.value}
 else if(d.scope){const cfg=state.forms[d.scope]??={};cfg[d.field]=t.type==='number'?(t.value===''?null:Number(t.value)):t.value;
 if(d.scope==='freight'&&d.field==='vehicle'){delete cfg.capacity;delete cfg.investment;delete cfg.missingPrice}
 if(d.scope==='freight'&&['purchaseScope','missingPrice'].includes(d.field))delete cfg.investment;
 if(d.scope==='freight'&&d.field==='investment')delete cfg.missingPrice;
 if(d.scope==='compare'&&d.field==='type'){delete cfg.a;delete cfg.b}
 }else return;
 update();
});
main.addEventListener('error',e=>{
 const img=e.target;if(img.tagName!=='IMG'||!img.closest('.pic'))return;
 const p=img.parentElement;p.classList.add('missing');p.textContent='Foto N/A';p.title='Immagine autentica non disponibile';
},true);
main.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.sort){const i=+d.col,s=view.sort[d.sort];const shown=t.closest('th').getAttribute('aria-sort');view.sort[d.sort]=[i,s?.[0]===i?-s[1]:shown==='ascending'?-1:shown==='descending'?1:1];view.page[d.sort]=0;render();return}
 if(d.page){view.page[d.page]=+d.to;render();return}
 if(d.expand){view.expanded=view.expanded===d.expand?null:d.expand;render();if(view.expanded)main.querySelector('[data-scope="sale-'+d.expand+'"]')?.scrollIntoView({block:'center'});return}
 if(d.fav){state.favorites[d.fav]=!state.favorites[d.fav]}
 else if(d.district){
   const district=state.forms[d.district]??={};
   if(d.number)district.number=d.number;
   else district.near=district.near===d.near?'':d.near;
 }
 else if(d.cheapest){const selected=engine.cheapest(byId.get(d.cheapest),byId,state.level);if(selected)state.choices[d.cheapest]=selected}
 else if(d.freight){(state.forms.freight??={}).cargo=d.freight;save();location.hash='/calcolatore';return}
 else if(d.advanced){compareFromRecord(d.advanced);return}
 else if(d.compare){state.forms.compare={type:group(byId.get(d.compare)),a:d.compare};save();location.hash='/confronta';return}
 else if(d.start){if(!startTimer(d.start)){notify('Inserisci una durata positiva.');return}notify('Timer avviato.')}
 else if(d.removeTimer){state.timers=state.timers.filter(t=>t.id!==d.removeTimer)}
 else return;update();
});
render();setInterval(tick,1000);

