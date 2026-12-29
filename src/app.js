import {wikiPath} from './urls.js';
import {mountPrivacy,creditsLink} from './privacy.js';
import {raidPage,roomGuide,mountRaid} from './raid.js';
import {patches} from './patches.js';
import {officialPatchNotes,patchPage,patchReferences} from './patch-view.js';
import {holidayPage,holidayNote,holidayRecord} from './christmas.js';
import {count,t as translate} from './i18n.js';
import {settings,resetDomain} from './settings.js';
import {mountProduction} from './production.js';
import {mountStations} from './stations.js';
import {favorites,attachStar,star as favoriteStar} from './favorites.js';
import {initialize,selectLocale,locale,t,watchViews} from './i18n.js';
import {languageMenu,bindLanguage} from './language-menu.js';
import {mountFalloff} from './falloff.js';
import {compareVehicles,mountGarage} from './garage.js';
import {mapView,mountMap,releaseMap,mapSuggestions} from './maps.js';
import {placeLink} from './map-model.js';
import {comparison,mountComparison,compareFromRecord} from './comparisons.js';
import {shipments,mountShipments,resetShipmentPlan} from './shipments.js';
import {navigation,icon} from './visuals.js';
import {db,byId,engine,state,store,privacyManager,view,save,notify,form,fmt,money,pct,tone,section,source,heading,esc,option,label,image,link,href,crumb,field,salePanel,objectLink} from './ui.js';
import {group,titles,sections} from './catalog.js';
import {rankSets,analyze} from './collections.js';
import {syncAlerts,enableAudio,changeAlert,previewAlert} from './timer-audio.js';
import {timerList,tick,timerAction} from './timers.js';
import {activity,cargoTool} from './activities.js';
import {dashboard,notoriety,comparator} from './explore.js';
import {detail,catalog} from './records.js';
const $=s=>document.querySelector(s),main=$('#content');
const canonicalEntry=document.documentElement.dataset.wikiRoute;
const canonicalLanguage=canonicalEntry!==undefined?document.documentElement.lang:null;
await initialize(canonicalLanguage||state.language,db);
watchViews();
if($('#notice').textContent)$('#notice').textContent=t($('#notice').textContent);
let drawPrivacy;
function translateShell(){
 drawPrivacy?.();
 for(const el of document.querySelectorAll('[data-text]'))el.textContent=t(el.dataset.text);
 for(const el of document.querySelectorAll('[data-label]'))el.setAttribute('aria-label',t(el.dataset.label));
 $('#mode').title=t('Alterna il riepilogo personale e la vista di tutti i livelli');
 $('.brand').setAttribute('aria-label','ROB RUN WIKI by BFC & Doke · '+t('Torna alla panoramica'));
 sizeSearch();
}
bindLanguage(lang=>{
 state.language=lang;
 if(canonicalEntry!==undefined){
   save();
   location.assign(wikiPath(lang,canonicalEntry)+location.hash);
   return;
 }
 selectLocale(lang);translateShell();update();suggestions();
});
const showAdExamples=['localhost','127.0.0.1','[::1]'].includes(location.hostname)&&new URLSearchParams(location.search).get('adPreview')!=='0';
let page,key,record,previous='';
function route(){
 try{return decodeURIComponent(location.hash==='#content'||!location.hash?(canonicalEntry||''):location.hash.slice(1)).split('/').filter(Boolean)}
 catch{return ['invalid']}
}
function canonicalLinks(host,fromHome=false){
 if(canonicalEntry===undefined&&!fromHome)return;
 for(const link of host.querySelectorAll('a[href^="#/"]')){
   const route=link.getAttribute('href').slice(2);
   if(!route||Object.hasOwn(titles,route)&&route!=='home'||/^scheda\/[a-z0-9-]+$/.test(route)&&byId.has(route.slice(7))){
     // Una pagina pubblica conserva anche nei link l'URL condivisibile.
     link.href=wikiPath(canonicalLanguage||locale,route);
   }
 }
}
function openRoute(route){
 if(canonicalEntry===undefined)location.hash='/'+route;
 else location.assign(wikiPath(canonicalLanguage,route));
}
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
 const anchor=main.querySelector(':scope > .intro')||main.querySelector(':scope > .item-title, :scope > .page-title, :scope > h1');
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
 const counts={timers:state.timers.length,favorites:Object.values(state.favorites).filter(Boolean).length};
 $('.quick-links').innerHTML=Object.entries(counts).map(([id,count])=>(id==='favorites'?languageMenu():'')+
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
 '<div class="home-grid"><section>'+section('Collection più redditizie','#/collections','Classifica completa →')+'<div class="panel"><div data-sale-summary></div>'+best.map(({r,a},i)=>'<div class="rank"><span class="index">0'+(i+1)+'</span>'+link(r)+'<strong class="'+tone(a.profit)+'">'+money(a.profit)+'</strong></div>').join('')+'</div></section><section>'+section('Pianifica la sessione')+'<div class="panel">'+[['calcolatore','Calcola un viaggio','Capacità, spese e ricavo Cargo'],['mappa','Consulta la mappa','Negozi, carichi e punti di consegna'],['timers','Controlla i timer',count(state.timers.length,'{n} scadenza salvata','{n} scadenze salvate','{n} timer salvati')]].map(([id,t,s])=>'<a class="rank" href="#/'+id+'"><span>'+t+'<br><small>'+s+'</small></span><strong>↗</strong></a>').join('')+'</div></section></div>';
}
function sourcesPage(){
 return heading('Fonti e crediti','Wiki indipendente di ROB RUN · Materiale di gioco © Kefir')+
 '<section class="panel copy"><h2>Immagini e diritti</h2><p>I crediti riportano le fonti delle immagini utilizzate dalla wiki. Marchi, immagini e contenuti di gioco appartengono ai rispettivi titolari.</p>'+
 '<h2>Dati e metodo</h2><p>Catalogo economico · Build 4055 · 27/11/2026</p>'+
 '<p>Prezzi e statistiche possono variare con gli aggiornamenti e il server. Le schede distinguono dati della community, stime e valori non verificati.</p>'+
 '<p>Le durate e le rese personalizzate sono stime di pianificazione. I dati della sessione restano su questo dispositivo.</p></section>'+creditsLink();
}
let releaseView;
function render(){
 releaseView?.();releaseView=null;
 const path=route();
 if(previous!==path.join('/')&&path[1]&&['mappa','confronta-veicoli'].includes(path[0]))store.refresh();
 page=path[0]==='preferiti'?'favorites':path[0]||'home';key=page;record=page==='scheda'?byId.get(path[1]):null;
 const routeId=path.join('/'),changed=previous!==routeId;
 releaseMap();
 if(previous!==routeId){view.expanded=null;previous=routeId;document.body.classList.remove('open');$('#menu').setAttribute('aria-expanded','false');$('#suggest').replaceChildren();$('#global').value='';scrollTo(0,0)}
 document.body.classList.toggle('compact',state.compact);
 const active=record?group(record):page;
 $('#level').innerHTML=db.rules.levels.map(l=>option(l,'Lv. '+l,state.level)).join('');
 main.dataset.category=active;
 main.before(prices);
 quickLinks();
 const closed=state.navClosed??={};
 if(view.navPage!==active){
   delete closed[sections.findIndex(([,entries])=>entries.some(([id])=>id===active))];
   if(patches.some(p=>p.id===active))delete closed.patches;
   view.navPage=active;
 }
 $('#nav').innerHTML=navigation(sections,active,closed);
 const patch=patches.find(entry=>entry.id===page);
 let body;
 if(page==='home')body=home();
 else if(page==='christmas')body=holidayPage()+officialPatchNotes(patch);
 else if(patch)body=patchPage(patch);
 else if(page==='scheda')body=record?detail(record):heading('Scheda non trovata');
 else if(page==='collections')body=heading('Collection Table','Confronta le ricompense e registra i pezzi che hai già trovato. La classifica usa il valore di vendita al tuo livello di Notoriety.')+rankSets()+source(['sets','payout']);
 else if(page==='economia')body=dashboard();
 else if(page==='shipments')body=shipments(path[1]);
 else if(page==='mappa')body=mapView(path,changed);
 else if(page==='confronta-veicoli')body=compareVehicles(path[1],changed);
 else if(page.startsWith('confronta-'))body=comparison(page==='confronta-armature');
 else if(page==='confronta')body=comparator();
 else if(page==='notoriety')body=notoriety();
 else if(page==='raid')body=raidPage();
 else if(page==='calcolatore')body=cargoTool();
 else if(page==='plants'||page==='production')body=activity(page);
 else if(page==='timers')body=timerList();
 else if(page==='fonti')body=sourcesPage();
 else if(page==='settings')body=settings();
 else if(page==='favorites')body=favorites();
 else if(Object.hasOwn(titles,page))body=catalog(page,page==='items'?db.items:db.all.filter(r=>group(r)===page));
 else body=heading('Pagina non trovata')+'<a href="#/">Torna alla panoramica</a>';
 if(record)body+=holidayRecord(record)+roomGuide(record);
 body+=patchReferences(record?.id||page);
 if(['economia','shipments'].includes(page))body+=holidayNote('payment');
 if(page==='items')body+=holidayNote('raid');
 if(page==='vehicles')body+=holidayNote('cars');
 main.innerHTML=crumb(record?[[active,titles[active]],record.name]:[titles[page]||'Scheda'])+body;
 attachStar(page,record,path);
 if(page==='raid'||record)mountRaid(render,record,changed&&path[2]==='guida');
 if(page==='christmas'&&path[1]){
   const target=Array.from(main.querySelectorAll('[data-holiday]')).find(el=>el.dataset.holiday===path[1]);
   if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'start'})}
 }
 if(page==='plants'||page==='production')mountStations(page,render);
 if(page==='production')mountProduction(render);
 mountFalloff(record);
 if(page==='mappa')mountMap(()=>{
   // Un link iniziale non deve sovrascrivere una nuova visuale al ricaricamento.
   if(location.hash.startsWith('#/mappa/')){
     history.replaceState(null,'','#/mappa');
     previous='mappa';
   }
 },map=>{
   const star=main.querySelector('.page-title [data-fav]');
   if(star&&star.dataset.fav!=='page:mappa/'+map)star.outerHTML=favoriteStar('page:mappa/'+map);
 });
 if(page==='shipments')releaseView=mountShipments();
 if(page==='confronta-veicoli'||record?.kind==='vehicle'||record?.type==='Car upgrade')mountGarage(record);
 else if(page.startsWith('confronta-'))releaseView=mountComparison(page==='confronta-armature');
 main.insertAdjacentHTML('beforeend',contextPrices());
 mountPrices();
 if(showAdExamples&&page!=='settings'&&page!=='favorites'&&page!=='fonti'&&(page!=='scheda'||record)){
   const sponsor=document.createElement('aside');
   sponsor.className='sponsor sponsor-preview';
   sponsor.dataset.adsensePosition=page==='home'?'home':Object.hasOwn(titles,page)&&main.querySelector('.filters')?'catalog':'end';
   sponsor.setAttribute('aria-label',t('ads.label'));
   sponsor.innerHTML='<small>'+esc(t('ads.example'))+'</small><div class="sponsor-unit"><strong translate="no">SONARA H7</strong><span>'+esc(t('ads.headphones'))+'</span></div>';
   const anchor=page==='home'?main.querySelector('.hero'):null;
   if(anchor)anchor.after(sponsor);
   else if(sponsor.dataset.adsensePosition==='catalog')main.querySelector('.filters').before(sponsor);
   else main.append(sponsor);
 }
 activeIds=runningTimers();
 syncAlerts();
 canonicalLinks(document);
 if(page==='home'&&canonicalEntry===undefined)canonicalLinks(main,true);
 if(location.hash.startsWith('#/'))document.title=(record?.name||t(titles[page]||'Scheda'))+' · ROB RUN Wiki';
 tick();
}
function update(){save();render()}
window.addEventListener('hashchange',render);
window.addEventListener('storage',e=>{
 const hadPlan=!!state.shipmentPlan;
 if(store.sync(e)){
   if(hadPlan&&!state.shipmentPlan)resetShipmentPlan(true);
   selectLocale(canonicalLanguage||state.language);translateShell();view.expanded=null;view.page={};render();
 }
});
if(canonicalEntry===undefined)$('.brand').setAttribute('href','#/');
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
const compactSearch=matchMedia('(max-width:1030px)');
function sizeSearch(){search.placeholder=t(compactSearch.matches?'Cerca…':'Cerca oggetti, luoghi, Collection…')}
compactSearch.addEventListener('change',sizeSearch);
translateShell();
function suggestions(){const term=search.value.slice(0,200).trim().toLowerCase();if(!term){suggest.replaceChildren();return}
 const a=db.all.filter(r=>label(r).toLowerCase().includes(term)).sort((a,b)=>Number(b.name.toLowerCase().startsWith(term))-Number(a.name.toLowerCase().startsWith(term))).slice(0,8);
 const views=Object.entries(titles).filter(([,n])=>t(n).toLowerCase().includes(term)).slice(0,3);
 suggest.innerHTML=a.map(r=>objectLink(r,'sm','<small>'+esc([r.rarity,titles[group(r)]&&t(titles[group(r)])].filter(Boolean).join(' · '))+'</small>')+(r.kind==='place'?'<a href="'+placeLink(db,r)+'">⌖ '+esc(r.name)+' '+esc(t('sulla mappa'))+'</a>':'')).join('')+views.map(([k,n])=>'<a href="#/'+k+'">'+esc(t(n))+'</a>').join('')+mapSuggestions(term)||'<p class="panel">'+esc(t('Nessun risultato.'))+'</p>';
 canonicalLinks(suggest);
}
search.addEventListener('input',suggestions);search.addEventListener('focus',suggestions);
document.addEventListener('click',e=>{if(!e.target.closest('.search'))suggest.replaceChildren()});
document.addEventListener('keydown',e=>{if((e.key==='/'&&!e.target.matches('input,textarea,select'))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();search.focus()}if(e.key==='Escape'){if(e.target.closest('.search'))e.target.blur();if(document.body.classList.contains('open'))$('#menu').focus();suggest.replaceChildren();document.body.classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
 if(e.target===search&&['Enter','ArrowDown'].includes(e.key)){const a=suggest.querySelector('a');if(a){e.preventDefault();if(e.key==='Enter')a.click();else a.focus()}}});
// Un gesto esplicito riabilita Web Audio dopo la riapertura del browser.
document.addEventListener('pointerdown',enableAudio);
document.addEventListener('keydown',enableAudio);
main.addEventListener('pointerdown',e=>{
 const input=e.target;
 if(input.matches('input[type=number]')&&input!==document.activeElement&&input.value!==''){
   input.addEventListener('click',()=>input.select(),{once:true});
 }
});
main.addEventListener('input',e=>{
 if(e.target.dataset.alert==='volume')e.target.nextElementSibling.textContent=e.target.value+'%';
});
main.addEventListener('change',e=>{
 const t=e.target,d=t.dataset;
 view.openPrices=!!t.closest('[data-prices]');
 if(t.type==='number'&&t.value!==''&&!Number.isSafeInteger(Math.trunc(t.valueAsNumber)))return;
 if(!t.checkValidity()) {t.reportValidity();return}
 if(d.alert){changeAlert(t);return}
 if(t.hasAttribute('data-density')){state.compact=t.checked;save();document.body.classList.toggle('compact',state.compact);return}
 if(d.filter){(view.filters[key]??={})[d.filter]=t.value.slice(0,256);view.page[key]=0;view.page['set-ranking']=0;update();return}
 if(d.bench){(state.forms.workbench??={})[d.bench]=t.checked?'on':'off';update();main.querySelector('[data-bench="'+d.bench+'"]')?.focus({preventScroll:true});return}
 if(d.owned){state.owned[d.owned]=t.value===''?0:Number(t.value)}
 else if(d.stock){state.owned[d.stock]=t.checked?Math.max(state.owned[d.stock]||0,Number(d.threshold)):Number(d.previous)}
 else if(d.choice){(state.choices[d.choice]??={})[d.index]=t.value}
 else if(d.scope){const cfg=state.forms[d.scope]??={};cfg[d.field]=t.type==='number'?(t.value===''?null:Number(t.value)):t.value;
 if(d.scope==='timers'&&d.field==='minutes'){save();return}
 if(d.scope==='freight'&&d.field==='vehicle'){delete cfg.capacity;delete cfg.investment;delete cfg.missingPrice}
 if(d.scope==='freight'&&['purchaseScope','missingPrice'].includes(d.field))delete cfg.investment;
 if(d.scope==='freight'&&d.field==='investment')delete cfg.missingPrice;
 if(d.scope==='compare'&&d.field==='type'){delete cfg.a;delete cfg.b}
 }else return;
 update();
});
main.addEventListener('error',e=>{
 const img=e.target;if(img.tagName!=='IMG'||!img.closest('.pic'))return;
 const p=img.parentElement;p.classList.add('missing');p.textContent='Foto N/A';p.title=t('Immagine autentica non disponibile');
},true);
main.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(t.hasAttribute('data-preview-alert')){previewAlert();return}
 if(d.reset){
   if(resetDomain(d.reset)){
     view.page={};view.expanded=null;view.openPrices=false;selectLocale(canonicalLanguage||state.language);translateShell();render();
     main.querySelector('[data-reset="'+d.reset+'"]')?.focus({preventScroll:true});
   }
   return;
 }
 if(d.sort){const i=+d.col,s=view.sort[d.sort];const shown=t.closest('th').getAttribute('aria-sort');view.sort[d.sort]=[i,s?.[0]===i?-s[1]:shown==='ascending'?-1:shown==='descending'?1:1];view.page[d.sort]=0;update();return}
 if(d.page){view.page[d.page]=+d.to;render();return}
 if(d.expand){view.expanded=view.expanded===d.expand?null:d.expand;render();if(view.expanded)main.querySelector('[data-scope="sale-'+d.expand+'"]')?.scrollIntoView({block:'center'});return}
 if(d.fav){
   if(state.favorites[d.fav])delete state.favorites[d.fav];else state.favorites[d.fav]=true;
   update();main.querySelector('[data-fav="'+CSS.escape(d.fav)+'"]')?.focus({preventScroll:true});return;
 }
 else if(t.hasAttribute('data-clear-favorites')){
   if(!confirm(translate('Eliminare tutti i preferiti salvati su questo dispositivo?')))return;
   state.favorites={};delete state.filters.favorites;
 }
 else if(d.district){
   const district=state.forms[d.district]??={};
   if(d.number)district.number=d.number;
   else district.near=district.near===d.near?'':d.near;
 }
 else if(d.cheapest){const selected=engine.cheapest(byId.get(d.cheapest),byId,state.level);if(selected)state.choices[d.cheapest]=selected}
 else if(d.freight){(state.forms.freight??={}).cargo=d.freight;save();openRoute('calcolatore');return}
 else if(d.advanced){compareFromRecord(d.advanced);return}
 else if(d.compare){state.forms.compare={type:group(byId.get(d.compare)),a:d.compare};save();openRoute('confronta');return}
 else if(d.start||d.pause||d.restartTimer||d.removeTimer||t.hasAttribute('data-pick-all')){
   if(timerAction(t)){
     if(d.start==='eviction'){openRoute('timers');return}
     render();
     if(d.pause||d.restartTimer)main.querySelector('[data-pause="'+(d.pause||d.restartTimer)+'"]')?.focus({preventScroll:true})}
   return;
 }
 else return;update();
});
const copyright=$('#copyright-year');
function updateCopyright(){
 const year=String(new Date().getFullYear());
 if(copyright.textContent!==year)copyright.textContent=year;
}
updateCopyright();
let activeIds=runningTimers();
render();
drawPrivacy=mountPrivacy(privacyManager);
function runningTimers(){return state.timers.filter(t=>t.end>Date.now()).map(t=>t.id).join(',')}
function refreshTimers(){
 updateCopyright();
 syncAlerts();
 const active=runningTimers();
 if(active!==activeIds&&['plants','production','timers'].includes(page)){
   if(main.querySelector('input:focus,select:focus')){tick();return}
   render();
 }
 activeIds=active;tick();
}
setInterval(refreshTimers,1000);
window.addEventListener('pageshow',refreshTimers);
document.addEventListener('visibilitychange',refreshTimers);

