import {star} from './favorites.js';
import {availability} from './availability.js';
import {features,visibleStat} from './features.js';
import {t,locale,count} from './i18n.js';
import {keyMap,placeCargo} from './maps.js';
import {moduleEffects} from './module-effects.js';
import {barterSections,collectionPreview,placeCollections} from './exchanges.js';
import {falloff} from './falloff.js';
import {characteristics} from './characteristics.js';
import {garage,motor} from './garage.js';
import {placeLink,relatedCollections} from './map-model.js';
import {workbench} from './workbench.js';
import {carriesCargo,vehicleMetric,vehicleSummary,formatVehicleStat} from './vehicle-model.js';
import {db,byId,engine,state,view,form,fmt,field,metrics,money,pct,tone,table,cell,cash,profit,link,section,source,heading,esc,option,label,kindName,image,salePanel,saleLink,breakdown,summary,href,gradeClass} from './ui.js';
import {group,titles,categoryDescriptions} from './catalog.js';
import {rankSets,tracker,analyze} from './collections.js';
import {repackingPanel} from './repacking.js';
import {vehicleCosts} from './economy.js';
export function catalog(key,list){
 const f=view.filters[key]||{}, term=(f.q||'').toLocaleLowerCase('it');
 const find=list.filter(r=>(!term||label(r).toLowerCase().includes(term))&&(!f.type||r.type===f.type)&&(!f.rarity||r.rarity===f.rarity)&&(!f.set||db.collections.some(s=>s.requirements.some(q=>q.item===r.id)))&&(!f.status||(r.status||'Community Reported')===f.status));
 const opts=(values,selected)=>option('','Tutti',selected)+[...new Set(values.filter(Boolean))].sort().map(v=>option(v,v,selected)).join('');
 const rows=find.map(r=>{
   const name=cell(r.name,link(r));
   const values=[name,cell(kindName(r)),cell(r.rarity,'<span class="'+esc(r.rarity)+'">'+esc(r.rarity||'N/A')+'</span>')];
   if(state.all){for(const l of db.rules.levels)values.push(cash(engine.sale(r.base,r.kind==='cargo'?'smuggler':r.type==='Cash'?'cash':'fence',l).final))}
   else values.push(cash(summary(r).final));
   if(key!=='cargo')values.push(cell(r.size??null));values.push(cell(r.id,saleLink(r)));return values;
 });
 return heading(titles[key]||'Preferiti',categoryDescriptions[key]||'Le schede salvate su questo dispositivo.')+
 (['weapons','armor'].includes(key)?'<p><a class="btn" href="#/confronta-'+(key==='weapons'?'armi':'armature')+'">Apri il comparatore avanzato →</a></p>':'')+
 (key==='weapons'?'<p class="copy">Le varianti Mk incorporano le modifiche alla configurazione. Il colpo in mischia di base infligge 15 punti di danno nel gioco, 18 alla testa.</p>':'')+
 '<div class="filters" data-sale-catalog><label>Nome<input type="search" data-filter="q" value="'+esc(f.q)+'"></label><label>Tipo<select data-filter="type">'+opts(list.map(r=>r.type),f.type)+'</select></label><label>Rarità<select data-filter="rarity">'+opts(list.map(r=>r.rarity),f.rarity)+'</select></label>'+
 '<label>Attendibilità<select data-filter="status">'+opts(['Community Reported','Unverified','Verified','Outdated'],f.status)+'</select></label><label>Uso in Collection<select data-filter="set">'+option('','Tutti',f.set)+option('yes','Richiesti',f.set)+'</select></label></div>'+
 '<p class="source">'+count(find.length,'{n} voce','{n} voci','{n} elementi')+' · Notoriety '+state.level+'</p>'+(key==='cargo'?'<p class="cargo-note">Ogni elemento Cargo occupa 1 slot Cargo.</p>':'')+table(key,['Nome','Tipo','Rarità',...(state.all?db.rules.levels.map(l=>'Sell Price · '+l):['Sell Price']),...(key==='cargo'?[]:['Ingombro']),'Per livello'],rows)+breakdown()+source(['items',key==='vehicles'?'vehicles':key==='cargo'?'cargo':key==='weapons'?'weapons':'loot']);
}
function vehicleProfile(car){
 const {purchase}=vehicleCosts(car);
 const price=car.price==null?[]:[['Prezzo del veicolo',money(car.price)],['Sblocco cumulativo',money(car.unlockTotal)],
   ['Acquisto e sblocco',money(purchase)],['Distretto minimo',fmt(car.tier)]];
 const prerequisite=car.prerequisite?'<p>Sblocca prima '+link(byId.get(car.prerequisite))+'. È sufficiente averne completato la ricerca.</p>':'';
 return section('Vantaggi e limiti')+'<div class="panel copy" data-vehicle-profile><p><strong>Vantaggio</strong> '+esc(car.advantage)+'</p>'+
   '<p><strong>Limite</strong> '+esc(car.limitation)+'</p>'+prerequisite+
   '</div>'+
   metrics([...price,['Slot Cargo di serie',fmt(car.capacity)],['Slot Cargo massimi',fmt(car.maxCapacity)]])+
   (car.price==null?'':'<p class="source">Lo sblocco cumulativo include i modelli precedenti. Strutture e ricerca dei componenti sono escluse.</p>');
}
function description(r,sets){
 if(r.status==='Unverified')return 'Voce tecnica presente nei dati del client. Disponibilità e uso nella sessione di gioco sono ancora da confermare.';
 if(r.kind==='vehicle'){
   if(r.type==='Police car')return 'Mezzo di servizio della polizia. Non è acquistabile dal portatile della base. Le condizioni di accesso per il giocatore sono da confermare.';
   if(r.id==='vehicle-fukurou-spark')return 'Noleggio gratuito. All’arrivo dell’auto di proprietà, la Spark viene ritirata. Svuota prima il bagagliaio.';
   return 'Sblocca il modello nelle spedizioni e acquistalo dal portatile della base in un distretto di tier '+r.tier+' o superiore.';
 }
 if(r.openAt)return t(r.gameKey.startsWith('cargo_newyear')?'christmas.seasonal':'christmas.event');
 if(r.kind==='cargo')return (sets.length?'Cassa ottenibile completando i set elencati sotto. ':'')+'Puoi consegnare questo carico allo Smuggler’s Van.';
 if(r.type==='Cash')return 'Contanti di gioco. Il valore nominale resta costante a ogni livello di Notoriety.';
 if(sets.length)return 'È un requisito di '+sets.length+(sets.length===1?' Collection.':' Collection diverse.')+' Confronta il Profit dei set prima di cederlo al Fence.';
 if(r.stats?.['Caricatore'])return 'Questa variante in gioco ha un caricatore da '+r.stats.Caricatore+' colpi e una cadenza di '+r.stats['Cadenza (RPM)']+' RPM.';
 if(r.type==='Car upgrade')return 'Componente del garage. Il beneficio dipende dal modello del veicolo e dagli slot disponibili.';
 if(r.type==='Loot to sell')return 'Bottino destinato alla rivendita. Questa variante occupa '+r.size+' celle di inventario.';
 return (r.size?'In inventario occupa '+r.size+' celle. ':'')+(r.stack>1?'Una pila contiene fino a '+r.stack+' unità.':r.shipmentId?'È associato a un nodo di ricerca delle spedizioni.':'Variante censita nella categoria «'+kindName(r)+'».');
}
function researchInfo(r){
 const n=db.shipments.find(n=>n.id===r.id);
 return '<p><strong>Ricerca</strong> '+money(n.cost)+' · '+(n.parent?link(byId.get(n.parent)):'Nodo iniziale')+
 (n.tier?' · Distretto '+n.tier:'')+(n.jail?' · Jail Time '+fmt(n.jail):'')+(n.available?'':' · Sospesa')+'</p>';
}
function placeProfile(r){
 const sets=relatedCollections(db,new Set([...r.items,...r.collectionDrops.map(d=>d.id)]));
 const loot=r.items.map(id=>'<span class="pill">'+link(byId.get(id))+'</span>').join('');
 const rows=r.collectionDrops.map(({id,count})=>{
   const item=byId.get(id);
   return [cell(item.name,link(item)),cell(item.rarity),cell(count)];
 });
 const report=rows.length?section('Oggetti delle Collection')+
   '<p class="source">Community Reported · '+esc(db['collection-loot'].reviewed)+' · Uno stesso punto può contenere oggetti diversi. I conteggi per oggetto non si sommano.</p>'+
   table('place-'+r.id,['Oggetto','Rarità','Punti possibili'],rows,{initial:[2,-1]}):'';
 return '<p class="intro">Edificio di Looty Bay. La scheda di gioco segnala '+r.items.length+' varianti di bottino.</p>'+
   metrics([['Punti loot',fmt(r.nodes)],['Contenitori',fmt(r.containers)]])+(loot?section('Bottino segnalato')+loot:'')+
   '<a class="btn" href="'+placeLink(db,r)+'">Apri mappa</a>'+placeCargo(r)+placeCollections(sets)+report+source(r.provenance.sources,'',r);
}
function copyLine(lang,text,value){
 return '<p lang="'+lang+'"><span aria-hidden="true">'+lang.toUpperCase()+'</span><span>'+esc(text)+'</span>'+
   (value===undefined?'':'<strong'+(value.length>12?' data-long':'')+'>'+esc(value)+'</strong>')+'</p>';
}
function itemDescription(r,sets){
 const tip=esc(description(r,sets)),text=r.gameDescription;
 if(!text)return '<p class="intro">'+tip+'</p>'+(r.status==='Unverified'?'<p class="muted">Descrizione specifica di gioco non disponibile.</p>':'');
 const note=sets.length||r.kind!=='item'||r.stats?.Caricatore||r.type==='Car upgrade';
 const intro='<div class="game-copy intro" data-description="'+esc(r.id)+'">'+copyLine(locale,t('description.'+db.descriptions.records[r.id],{0:db.descriptions.notoriety[r.id]}))+'</div>';
 const rows=characteristics(db,r,motor);
 const extra=r.id===db.workbench.unavailable?'Valore teorico · componente non ottenibile':
   r.type==='Car upgrade'&&rows.some(row=>row.en[1].includes(' – '))?'Intervallo calcolato sui veicoli compatibili':
   r.type==='Car keys'&&rows.length?'Indici della scheda di gioco su 100. Capacità del veicolo di serie.':
   r.stats?.Caricatore?'Danno alla testa calcolato sul danno iniziale':'';
 const length=text.en.length+text.it.length;
 const size=length>185?' long-copy':length<=90?' short-copy':'';
 const panels=rows.length?'<div class="item-windows'+size+'" role="group" aria-label="Descrizione e caratteristiche" tabindex="0">'+intro+
   '<section class="game-copy game-properties" aria-label="Caratteristiche" data-properties="'+esc(r.id)+'">'+
   rows.map(row=>'<div data-property="'+esc(row.key)+'">'+copyLine(locale,t((db.descriptions.characteristics[row.key]?'stat.':'more.')+row.key),locale==='ru'?t(row.ru[1]):row[locale][1])+'</div>').join('')+
   '</section></div>':intro;
 return panels+(extra?'<p class="item-note">'+esc(extra)+'</p>':'')+(note?'<p class="item-note">'+tip+'</p>':'');
}
export function detail(r){
 const title='<div class="item-title">'+image(r,'lg')+'<div><span class="eyebrow">'+esc(kindName(r))+'</span><h1 class="object-name '+gradeClass(r)+'">'+esc(r.name)+'</h1>'+(r.variant?'<div class="variant-detail">'+esc(r.variant)+'</div>':'')+(r.rarity?'<span class="tag '+r.rarity+'">'+r.rarity+'</span>':'')+'</div>'+star(r.id)+'</div>';
 if(r.kind==='set')return title+tracker(r);
 if(r.kind==='place')return title+placeProfile(r);
 const sets=db.collections.filter(s=>s.crate===r.id||s.requirements.some(q=>q.item===r.id||q.alternatives?.includes(r.id)));
 const locations=db.locations.filter(l=>l.items.includes(r.id));
 const unit=summary(r);
 let output=title+itemDescription(r,sets);
 if(!r.steamBuild||unit.final!=null)output+=metrics([...(engine.variesByLevel(r)?[['Sell Price',money(unit.final)],['Notoriety','<span data-level-slot></span>'],['Venditore',r.kind==='cargo'?'Smuggler':'Fence']]:r.type==='Cash'?[['Valore nominale',money(r.list)]]:[['Sell Price',money(unit.final)]]),...(r.kind==='item'?[['Ingombro',esc(r.size||'N/A')],...(r.stack==null?[]:[['Pila massima',fmt(r.stack)]])]:[])]);
 if(r.openInInventory){
   output+=section(t('christmas.open'))+'<div class="panel copy" data-open-inventory>'+
     '<p class="muted">'+esc(t('christmas.noLoot'))+'</p></div>';
 }
 output+=availability(r,locations,sets);
 if(r.kind==='item'){
   output+=keyMap(r);
   if(r.steamBuild&&r.openInInventory&&r.list!=null)output+='<p class="muted">'+esc(t('holiday.evidence'))+' · '+esc(t('holiday.valueInfo'))+'</p>';
   if(!r.steamBuild||r.list!=null||r.shipmentId)output+='<div class="panel copy">'+
   (r.shipmentId&&r.shipmentId===r.id?researchInfo(r):'')+
   (r.list==null?'':'<p><strong>Base Value</strong> '+money(r.list)+(features.itemWeight&&r.weight!=null?' · <strong>Peso</strong> '+fmt(r.weight):'')+'</p>')+'</div>';
 }
 if(r.shipmentId){
   const node=db.shipments.find(n=>n.id===r.shipmentId);
   if(r.steamBuild||!node.available||node.full===r.id)output+='<p class="related-model"><a class="btn" href="#/shipments/'+node.id+'">Shipments · '+esc(node.category)+' ↗</a> '+(node.full&&node.full===r.id?'Ricerca della variante da riempire · '+link(byId.get(node.id)):'')+'</p>';
 }
 if(r.keyItem||r.model)output+='<p class="related-model">'+(r.keyItem?'Scheda inventario':'Scheda del veicolo')+' · '+link(byId.get(r.keyItem||r.model))+'</p>';
 if(r.stats){
   const car=r.kind==='vehicle',stats=car?vehicleSummary(db,r):r.stats;
   output+=section('Statistiche')+metrics(Object.entries(stats).filter(([k,v])=>v!=null&&visibleStat(k)).map(([k,v])=>[car?vehicleMetric(k):k,typeof v==='number'?formatVehicleStat(v):esc(v??'N/A')]));
 }
 if(r.stats?.Caricatore)output+=falloff(r);
 if(r.kind==='item')output+=moduleEffects(r)+barterSections(r);
 const recipes=db.recipes.filter(p=>p.station===r.id||p.room===r.id||p.inputs.includes(r.id)||p.outputs.includes(r.id)||p.mods.includes(r.id));
 if(recipes.length)output+=section('Lavorazioni collegate')+table('recipes',['Postazione','Input','Prodotto','Capacità','Tempo base','Resa','Moduli'],recipes.map(p=>[cell(byId.get(p.station).name,link(byId.get(p.station))),cell(p.inputs.length,p.inputs.map(id=>link(byId.get(id))).join(' · ')),cell(p.outputs.length,p.outputs.map(id=>link(byId.get(id))).join(' · ')),cell(p.capacity),cell(p.time),cell(p.yield),cell(p.mods.length,p.mods.map(id=>link(byId.get(id))).join(' · '))]))+source(['production']);
 if(r.kind==='vehicle')output+=vehicleProfile(r)+garage(r);
 if(r.type==='Car upgrade')output+=garage(r);
 if(r.kind==='cargo'){
   if(r.openAt)output+='<p class="muted">'+esc(t('holiday.evidence'))+' · '+esc(t('holiday.cargoInfo'))+'</p>';
   output+=workbench(r)+section('Movimentazione')+metrics([...(r.id.startsWith('cargo-hard-crystals-')?[['Lab Table',esc(r.openTime)]]:[]),...(r.seizure==null?[]:[['Ricompensa sequestro',money(r.seizure)]]),['N. Slot Cargo',fmt(r.cargoSlots)]])+'<p>Veicoli con slot di serie</p><p>'+db.vehicles.filter(carriesCargo).map(v=>'<span class="pill">'+link(v)+'</span>').join('')+'</p><button data-freight="'+r.id+'">Valuta il viaggio →</button>';
 }
 const activities=relatedActivities(r);
 if(activities)output+=section('Postazioni e attività')+activities;
 if(sets.length){
  output+=section('Collection collegate')+table('related-sets',['Collection','Quantità','Profit','Decisione'],sets.map(s=>{
   const a=analyze(s);
   const qty=s.requirements.find(q=>q.item===r.id||q.alternatives?.includes(r.id))?.quantity??1;
   return [cell(s.name,collectionPreview(s,a.rows,r.id)),cell(qty),profit(a.profit),cell(a.action)];
  }),{stack:true});
 }else if(r.kind==='item')output+='<p class="source">Presenza nei 34 set censiti · Nessun requisito corrispondente.</p>';
 if(engine.variesByLevel(r))output+=section('Prezzi per Notoriety')+salePanel(r);
 if(['weapons','vehicles','armor'].includes(group(r)))output+='<div class="mode-links"><button data-compare="'+r.id+'">Confronta questo modello →</button>'+
   (r.stats?.Caricatore||r.type==='Armor'?'<button data-advanced="'+r.id+'">Confronto avanzato →</button>':'')+'</div>';
 return output+source([...new Set([...r.provenance.sources,...(locations.length?['places']:[]),...(recipes.length?['production']:[]),...(sets.length?['sets']:[])])],'',r)+(db.art[r.id]?'<p class="source">Icona locale · '+(['vehicle-buletti-soltempra','buletti-soltempra-exotic','cargo-golden-statue-legendary','cargo-sheet-legendary','cargo-sheet-legendary-2'].includes(r.id)?'File del proprietario':'Client Steam ROB RUN')+' · © Kefir.</p>':'');
}
function relatedActivities(r){
 if(r.name==='Collection Table'||r.type==='Collection table upgrade')return '<p>La Collection Table converte un set completo in un Cargo da consegnare allo Smuggler. Ricerca iniziale $ 5.000, acquisto $ 15.000. Gli slot aggiuntivi si sbloccano con i documenti di ricerca.</p><a class="btn" href="#/collections">Apri i 34 set</a>';
 if(/Bush|Harvest Bag|Grow Table|Grow Room|Water Pump|UV Lamp|^Fan$/.test(r.name))return '<a class="btn" href="#/plants">Grow Table · Fasi, resa e timer →</a>';
 if(/Reactor|Freezer|Reagent|Hard Crystals|Crystalline|Lab Table|Industrial Thermometer|Chemical Converter|Refrigerant|Evaporator/.test(r.name))return '<a class="btn" href="#/production">Chemical Laboratory · Tempi e profitti →</a>';
 if(r.id===db.rules.production.repacking.station)return repackingPanel()+'<a class="btn" href="#/timers">Timer di lavorazione</a>';
 if(r.name==='Cargo Workbench')return '<p>Il banco apre i Cargo. La durata dipende dal tipo di carico e dai moduli installati.</p><a class="btn" href="#/cargo">Consulta i Cargo</a>';
 return '';
}

