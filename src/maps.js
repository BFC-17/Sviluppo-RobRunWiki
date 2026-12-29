import {assetURL} from './urls.js';
import {cargoAmount,cargoTypes} from './raid.js';
import {cameraMotion,interpolateCamera,scrollBehavior} from './motion.js';
import {locale,t} from './i18n.js';
import {tradeCards,placeCollections} from './exchanges.js';
import {db,byId,state,save,notify,form,fmt,field,metrics,pct,table,cell,cash,href,link,section,source,heading,esc,kindName} from './ui.js';
import {typesIT} from './catalog.js';
import {icon} from './visuals.js';
import {districtCells} from './settlements.js';
import {useMarker,matchingLayouts,clamp,destination,fold,filtered,lengthOf,mapAreas,mapLink,names,readView,shareView,project,unproject} from './map-model.js';

const standard=mapAreas(db),alternative=mapAreas(db,'v1');
let areas=standard;
const useIndex=new Map(areas.flatMap(area=>area.points.flatMap(point=>point.uses.map(use=>[use.id,{area,point:useMarker(area,point,use.id)}]))));
export function keyMap(item){
 const destination=useIndex.get(item.id);
 if(!destination)return '';
 const {area,point:p}=destination;
 const detail=p.use.lock?'Punto di utilizzo':area.id==='city'?'Edificio':'Zona di scambio';
 const href=mapLink(area.id,p.id)+'/uso/'+encodeURIComponent(item.id);
 const mapImage='<img src="'+assetURL('assets/maps/'+area.id+'.png')+'" alt="" loading="lazy" decoding="async" draggable="false">';
 return `<section class="key-location" data-key-map="${item.id}">
  <a class="key-preview" href="${href}" style="--u:${p.u*100}%;--v:${p.v*100}%;--scale:${area.id==='city'?6.5:4}" aria-label="${esc(t('Apri la mappa di {area} su {point}',{area:area.name,point:p.name}))}">
   ${mapImage}<span class="key-spot"></span><span class="key-overview">${mapImage}</span>
   <span class="key-zoom">${icon('mappa')} ${esc(area.name)}</span>
  </a>
  <div><h2>Dove si usa</h2><strong>${esc(p.name)}</strong>
   <p>${esc(p.use.target)}</p><small>${detail} · ${esc(area.name)}</small>
   <a class="btn" href="${href}">Apri nella mappa ↗</a>
  </div>
 </section>`;
}
const mapIndex=areas.flatMap(a=>a.points.map(p=>({name:p.name,area:a.name,href:mapLink(a.id,p.id),term:fold(p.name)})));
export function mapSuggestions(value){
 const q=fold(value);if(q.length<2)return '';
 return mapIndex.filter(m=>m.term.includes(q)).sort((a,b)=>Number(b.term===q)-Number(a.term===q)).slice(0,3)
  .map(m=>'<a href="'+m.href+'">⌖ '+esc(m.name)+' · '+esc(m.area)+'</a>').join('');
}
const icons={Heists:'armor',Shops:'equipment',Sell:'economia',Transport:'vehicles',Services:'gadget',Exits:'confronta',Loot:'cargo',Districts:'mappa',Destinations:'home',Buildings:'build',Hangars:'build'};
const colors={Heists:'#ff9582',Shops:'#80eafa',Sell:'#cee96d',Loot:'#fbd465',Exits:'#d5b1ff',Districts:'#c4f974',Buildings:'#ffcc76',Destinations:'#7cecff'};
const goMap=(id,pin='')=>'<a class="btn" href="'+mapLink(id,pin)+'" data-area="'+id+'">'+names[id]+' ↗</a>';
const findArea=f=>areas.find(a=>a.id===f.map)||areas.find(a=>a.id==='city');
const txt=l=>({Districts:'Distretti',Shops:'Negozi',Heists:'Rapine',Services:'Servizi',Sell:'Vendita',Transport:'Parcheggi',Exits:'Uscite',Hangars:'Hangar','Settlement services':'Servizi locali',Destinations:'Destinazioni',Buildings:'Edifici',Settlement:'Insediamenti','Land plots':'Lotti'})[l]||typesIT[l]||l;
let world=areas.find(a=>a.id==='world');
const alternate=()=>areas===alternative;
const districts=()=>alternate()?db.settlements.alternate:db.settlements.districts;
const scope=id=>alternate()?'v1-'+id:id;
const realm=()=>alternate()?'v1':undefined;
function chooseLayout(value){
 areas=value==='v1'?alternative:standard;
 world=areas.find(a=>a.id==='world');
}
let dispose;
// Un riscontro riguarda un singolo insediamento della partita del lettore.
const observationKey=id=>'observed-plots-'+scope(id);
function observed(id){
 const value=state.choices[observationKey(id)];
 return areas.find(a=>a.id===value?.map)?.plotSets?.[value?.plotSet-1]&&Number.isInteger(value.plotSet)?value:null;
}
function savedLayout(id){
 const entry=observed(id);
 if(!entry)return '';
 const {map,plotSet,comment,day}=entry;
 return '<p class="observed-layout"><a class="btn" data-observed href="'+shareView({map,plotSet,origin:id,realm:realm()})+'">Apri layout '+(map==='settlement'?'A · gruppo '+plotSet:'B · fisso')+' ↗</a><small>Osservazione personale · '+esc(day)+' <span translate="no">'+esc(comment)+'</span></small></p>';
}
function plotTools(context){
 const id=context?.number?context.id:null;
 const last=id?observed(id):null;
 return '<details class="plot-tools"><summary>Riconosci il layout'+(id?' · '+esc(context.name):'')+'</summary>'+
 '<p>Il server sceglie la mappa. Indica i numeri dei lotti attivi che riconosci sulla pianta, separati da spazi. La ricerca confronta i 16 gruppi delle due mappe.</p>'+
 '<label>Lotti osservati<input type="text" data-observed-plots maxlength="48" placeholder="5 9 15 16"></label><div class="geo-actions" data-layout-results aria-live="polite"></div>'+
 (id?'<label>Nota privata per questa partita<input data-layout-note maxlength="90" value="'+esc(last?.comment)+'" placeholder="Server, nome o modifiche della base"></label>'+
 '<div class="geo-actions"><button data-geo="remember">Salva il gruppo visualizzato</button>'+(last?'<button data-geo="forget">Dimentica</button>':'')+'</div>'+
 '<small>Il salvataggio sostituisce la tua osservazione per questa cella. La nota resta su questo dispositivo.</small>'+savedLayout(id):
 '<small>Per conservare un gruppo, apri la mappa da un insediamento numerato.</small>')+'</details>';
}
function settlementView(district) {
  const {settlements, places, columns} = districtCells(district);
  const settings = form(scope(district.id));
  const filter = places.some(p=>p.name===settings.near)?settings.near:'';
  const matches = settlements.filter(s => !filter || s.near.includes(filter));
  const selected = matches.find(s => s.number === Number(settings.number)) || matches[0];
  const position = cell => 'style="grid-column:'+cell.col+' / span 2;grid-row:'+cell.row+'"';
  const buttons = settlements.map(cell => {
    const active = selected === cell;
    const title = district.name+' #'+cell.number+' · '+(cell.near.join(', ') || 'Nessun edificio adiacente');
    return '<button class="plot" '+position(cell)+' data-district="'+scope(district.id)+'" data-number="'+cell.number+
      '" aria-pressed="'+active+'" title="'+esc(title)+'" aria-label="'+esc(title)+'"'+
      (matches.includes(cell)?'':' disabled')+'>'+cell.number+'</button>';
  });
  const landmarks = places.map((cell, index) =>
    '<button class="landmark" '+position(cell)+' data-district="'+scope(district.id)+'" data-near="'+esc(cell.name)+
    '" aria-label="'+esc(cell.name)+'" title="'+esc(cell.name)+'" aria-pressed="'+(cell.name===filter)+'">'+String.fromCharCode(65+index)+'</button>');
  const options = [['','Tutti'], ...places.map((cell,index)=>[cell.name,String.fromCharCode(65+index)+' · '+cell.name])];
  const links = [];
  if(selected.near.includes('Laboratory'))links.push('<a class="btn" href="#/production">Laboratorio</a>');
  if(selected.near.includes('Reservoir'))links.push('<a class="btn" href="#/plants">Coltivazione</a>');
  return section('Insediamenti di '+district.name)+
    '<div class="fields">'+field(scope(district.id),'near','Edificio adiacente',filter,{options})+
    field(scope(district.id),'number','Insediamento',selected.number,{options:matches.map(s=>[s.number,'#'+s.number])})+'</div>'+
    '<div class="district-layout"><div class="district-grid" style="--columns:'+columns+'">'+buttons.join('')+landmarks.join('')+'</div>'+
    '<div class="district-info"><h3>'+esc(district.name)+' #'+selected.number+'</h3>'+
    '<p class="muted">Griglia X '+selected.grid[0]+' / Y '+selected.grid[1]+' · '+matches.length+' di '+settlements.length+' insediamenti</p>'+
    '<p>Edifici adiacenti · '+(selected.near.map(esc).join(', ') || 'Nessuno')+'</p>'+links.join(' ')+
    savedLayout(district.id+'-'+selected.number)+
    '<p><button data-locate="'+district.id+'-'+selected.number+'">Centra sulla World Map</button></p><p>Seleziona una lettera per filtrare gli insediamenti adiacenti a un edificio. Selezionala di nuovo per mostrare tutti i numeri.</p>'+
    '<p class="source">Coordinate · Client Steam '+esc(db.settlements.steamBuild)+' · 18/12/2026. Gli effetti di Arms Factory, Black Market e Bunker richiedono conferma.</p></div></div>';
}
function seasonalOverlay(area){
 if(area.id!=='city')return '';
 return '<div class="geo-decorations" aria-hidden="true">'+db.christmas.decorations.map(([,x,z])=>{
   const [u,v]=project(area.bounds,[x,z]);
   return '<i style="left:'+u*100+'%;top:'+v*100+'%"></i>';
 }).join('')+'</div>';
}
function accessRow(k,selected){
 const item=byId.get(k.id);
 const guide=db.raid.rooms[k.id]?item:byId.get(Object.keys(db.raid.rooms).find(id=>db.raid.rooms[id].tools?.includes(k.id)));
 const advice=guide?'<a class="link key-guide" href="'+href(guide)+'/guida">'+esc(t('map.roomTips'))+' →</a>':
   k.id==='deposit-box-keys-legendary'?'<a class="link key-guide" href="'+href(item)+'">'+esc(t('map.tradeTips'))+' →</a>':'';
 return '<div'+(selected?' data-key-selected="'+k.id+'"':'')+'><div class="key-row">'+link(item)+advice+'</div><small>'+esc(k.target)+'</small></div>';
}
function cargoAt(p){
 const spots=db.raid.randomSpots[p.id];
 if(!spots)return '';
 const fixed=db.raid.fixedRooms[p.id];
 const ids=new Set(p.uses.map(k=>k.id));
 if(fixed)ids.add(fixed);
 const rows=[];
 for(const id of ids){
   const room=db.raid.rooms[id];
   if(!room)continue;
   const types=cargoTypes(room).trim();
   if(!types&&!room.cargo&&!room.estimate)continue;
   const target=p.uses.find(k=>k.id===id)?.target;
   const count=cargoAmount(room);
   const label=room.note==='vault'?t('map.vault'):target||t('map.fixedCargo');
   rows.push(`<div class="geo-room"><strong>${esc(label)}${count?' · '+count+' Cargo':''}</strong>
    <a class="link" href="${href(byId.get(id))}/guida">${esc(byId.get(id).name)} ↗</a>
    ${types}${room.cargo?.[1]===0?'<small>'+esc(t('raid.gold'))+'</small>':
      !types?'<small>'+esc(t('map.randomCargo'))+'</small>':''}</div>`);
 }
 return `<details class="geo-cargo" open><summary>${esc(t('map.cargo'))}</summary>
   ${rows.join('')}<small>${esc(t('map.spots',{n:spots}))}</small></details>`;
}
export function placeCargo(place){
 const matches=standard.find(a=>a.id==='city').points.filter(p=>p.buildings.some(b=>b.id===place.id));
 return matches.length===1?cargoAt(matches[0]):'';
}
function placeIcon(p){
 const {icons,points}=db['map-icons'];
 const sprite=icons[points[p.id]];
 return sprite?'<img class="place-icon" src="'+esc(assetURL(sprite.path))+'" alt="" draggable="false">':'';
}
function pinDetail(map,p){
 const buildings=p.buildings;
 const vendor=db.vendors.find(v=>v.places.includes(p.name));
 const offers=vendor?[...db.items,...db.cargo].flatMap(r=>(r.offers||[]).filter(o=>o.vendorId===vendor.id).map(o=>[cell(r.name,link(r)),cell(r.rarity),cash(o.price)])):[];
 const district=db.districts.districts.find(d=>map.id==='world'&&(d.name===p.name||db.settlements.districts.find(c=>c.id===p.district)?.name===d.name));
 let body='<h3>'+placeIcon(p)+esc(p.name)+'</h3><span class="muted">'+esc(txt(p.layer))+' · X '+fmt(p.position[0])+' / Z '+fmt(p.position[1])+'</span>';
 if(['poi-krankenhaus','poi-polizeiwache','poi-grand-hotel','poi-kunstgalerie','poi-looty-bay-bank'].includes(p.id))body+='<p><a class="link" href="#/christmas/decor">'+esc(t('holiday.decor'))+' ↗</a></p>';
 if(p.uses.length)body+='<div class="key-uses"><strong>'+(map.id==='lair'?'Scambi con oggetti completi':'Chiavi e accessi')+'</strong>'+p.uses.map(k=>accessRow(k,p.use===k)).join('')+'</div>';
 if(p.id==='hub-hubbar')body+='<details><summary>Barter · Suspicious Door ('+db.barter.length+')</summary><p>Al Motel, vicino al bancone. Porta gli strumenti completi.</p>'+tradeCards(db.barter)+'</details>';
 if(p.plot){
   const fixed=map.plotSets.length===1;
   body+=!p.groups.length?'<p>Posizione censita, inutilizzata nei gruppi documentati.</p>':
     fixed?'<p>Uno dei dieci lotti fissi del layout B.</p>':'<p>Gruppi che includono questo lotto · '+p.groups.join(', ')+'</p>';
 }
 if(buildings.length)body+='<p>'+(buildings.length>1?''+esc(t('map.twins'))+' ':'Bottino elencato nella scheda del luogo. ')+buildings.map(l=>link(l)).join(' · ')+'</p>';
 body+=cargoAt(p);
 if(p.loot.length)body+='<details open><summary>Bottino segnalato · '+p.loot.length+'</summary><div class="geo-list geo-loot">'+p.loot.map(link).join('')+'</div></details>';
 body+=placeCollections(p.sets);
 if(destination[p.id])body+='<p>'+goMap(destination[p.id])+'</p>';
 if(p.layer==='Heists')body+='<p>'+esc(t('map.heistNotice'))+'</p>';
 if(vendor?.id==='fence')body+='<p>Qui puoi vendere gli oggetti al Fence. Il ricavo usa il moltiplicatore del tuo livello di Notoriety.</p><a class="btn" href="#/notoriety">Calcola il Sell Price</a>';
 if(vendor?.id==='smuggler')body+='<p>Punto di consegna dei Cargo e delle casse Collection.</p><a class="btn" href="#/calcolatore">Calcola il viaggio</a>';
 if(offers.length)body+='<p>'+esc(t('holiday.payInfo'))+' <a class="link" href="#/christmas/payment">'+esc(t('holiday.pay'))+' ↗</a></p>';
 if(offers.length)body+=table('map-offers',['In vendita','Rarità','Prezzo di acquisto'],offers,{pageSize:8});
 if(district){
   const selectedDistrict=districts().find(d=>d.name===district.name);
   const names=alternate()?selectedDistrict.buildings.map(b=>b.name):district.buildings;
   body+=metrics([['Tier',fmt(district.tier)],['Insediamenti',fmt(db.districts.settlementsPerDistrict)],['Bonus vendita contrabbando nel distretto',pct(db.districts.contrabandBonusByTier[district.tier-1]*100)]])+
   '<p>Edifici speciali · '+names.map(esc).join(', ')+'</p><p>Distretti collegati · '+(p.connections||[]).map(esc).join(', ')+'</p>';
   const area=districts().find(d=>d.id===(p.district||p.id));
   body+='<p class="geo-actions">'+goMap('sectorcenter')+goMap('settlement')+goMap('settlement2')+'</p>'+
   '<p class="muted">Il server sceglie la rete stradale. Confronta le due mappe con la tua partita. La mappa standard ha 15 gruppi di lotti possibili, la seconda ne ha uno fisso. Il gruppo attivo e gli edifici personalizzati dipendono dal server.</p>';
   if(names.includes('Abandoned Checkpoint'))body+='<p>'+esc(t('holiday.wire'))+'</p>'+link(byId.get('barbed-wire'))+' · '+link(byId.get('electrified-barbed-wire'));
   body+=settlementView(area);
 }
 return '<div class="panel" data-map-point="'+esc(p.id)+'">'+body+'</div>';
}

function marker(p,selected){
 const small=p.layer==='Settlement';
 const number=small?p.number:p.layer==='Land plots'?p.name.split(' ')[1]:null;
 const label=p.layer==='Destinations'||p.layer==='Districts';
 return `<button class="pin ${small?'geo-cell':''} ${label?'geo-cap':''} ${p.groups?.length===0?'unused-plot':''}" data-kind="${esc(p.layer)}" data-pin="${esc(p.id)}" style="--ink:${colors[p.layer]||'#e3f0ef'};left:${100*p.u}%;top:${100*p.v}%" aria-label="${esc(p.name)}" aria-pressed="${p===selected}" title="${esc(p.name)}">${number||placeIcon(p)||icon(icons[p.layer]||'build')}${label?'<span>'+esc(p.name)+'</span>':''}</button>`;
}
function territory(area){
 if(area.id!=='world')return '';
 const paths=db.settlements.districts.map((district,k)=>{
   const cells=area.points.filter(p=>p.district===district.id);
   const hex=cells.map(({u,v})=>'M'+(100*u)+' '+(100*v-.585)+'l.50664 .2925v.585l-.50664 .2925l-.50664 -.2925v-.585Z').join('');
   return '<path fill="hsl('+((k*137)%360)+' 65% 58% / .17)" d="'+hex+'"/>';
 });
 return '<svg class="geo-terrain" viewBox="0 0 100 100" stroke="#faffde66" stroke-width=".023">'+paths.join('')+'</svg>';
}
export function mapView(path,changed){
 if(changed&&path[1]){
   const restored=readView(path,standard,alternative);
   if(restored){
     state.forms.map=restored;chooseLayout(restored.realm);
     const plot=restored.map==='world'&&world.points.find(p=>p.id===restored.pin&&p.number);
     if(plot)state.forms[scope(plot.district)]={number:plot.number};
     save();
   }
   else notify('Link mappa non valido.');
 }
 return heading('Mappa e luoghi','Cerca edifici, oggetti o Collection. Seleziona un punto per esplorare la zona.')+
 '<section class="atlas" id="atlas"></section>'+
 '<p class="source">Cartografia del client ROB RUN · '+db.cartography.build+' · <a href="#/fonti">Fonti e crediti</a></p>'+
 section('Luoghi visitabili')+table('locations',['Luogo','Tipo','Punti loot','Contenitori','Oggetti segnalati'],db.locations.map(r=>[cell(r.name,link(r)),cell(kindName(r)),cell(r.nodes),cell(r.containers),cell(r.items.length)]))+source(['places','city','districts','localMaps']);
}
export function releaseMap(){dispose?.();dispose=null}
export function mountMap(onEdit=()=>{},onArea=()=>{}){
 const el=document.querySelector('#atlas'),f=state.forms.map??={};
 let scene,area,stage,layer,cam,selected,points,frame,measure=false,line=[],dragged=false,resize;
 const pointers=new Map(),$=s=>el.querySelector(s);
 const active=()=>area.id==='world';
 // Evita la decodifica delle mappe più grandi sulle visuali compatte e touch.
 const compact=matchMedia('(max-width: 740px), (pointer: coarse)');
 function mapAssetError(event){
   const image=event.target;
   if(!(image instanceof HTMLImageElement))return;
   if(image.matches('.place-icon')){
     const layer=image.closest('[data-kind]')?.dataset.kind;
     image.insertAdjacentHTML('afterend',icon(icons[layer]||'build'));
     image.remove();
   }else if(image.matches('.geo-hd,.geo-inset')){
     image.hidden=true;
   }else if(image.matches('.geo-base')){
     if(image.dataset.fallback){
       const fallback=image.dataset.fallback;
       delete image.dataset.fallback;
       image.src=fallback;
     }else{
       image.hidden=true;
       $('.geo-image-status').hidden=false;
     }
   }
 }
 el.addEventListener('error',mapAssetError,true);

 let initial;
 function persist(){
   if(initial!==undefined&&initial!==JSON.stringify(f)){
     initial=undefined;
     onEdit();
   }
   save();
 }
 const home=()=>active()?[.49,.516,1.8]:[.5,.5,1];
 const motion=cameraMotion();
 let displayed;
 const reset=()=>flyTo(home());
 function flyTo(destination){
   cancelAnimationFrame(frame);
   const start=cam.slice();
   cam=destination;
   f.camera=destination.slice();
   motion.start(progress=>paint(interpolateCamera(start,destination,progress)));
 }
 function interrupt(){
   if(!motion.cancel())return;
   cam=displayed.slice();
   f.camera=cam.slice();
 }
 const scale=()=>Math.min(stage.clientWidth/area.bounds[2],stage.clientHeight/area.bounds[3])*cam[2];
 function draw(){
   f.camera=cam.slice();
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>paint(cam));
 }
 function paint([u,v,zoom]){
     displayed=[u,v,zoom];
     const factor=Math.min(stage.clientWidth/area.bounds[2],stage.clientHeight/area.bounds[3])*zoom;
     const w=area.bounds[2]*factor,h=area.bounds[3]*factor;
     const position=(stage.clientWidth/2-u*w)+'px,'+(stage.clientHeight/2-v*h)+'px';
     Object.assign(layer.style,{width:w+'px',height:h+'px',transform:compact.matches?'translate('+position+')':'translate3d('+position+',0)'});
     layer.classList.toggle('detailed',w>3600||!!f.q||['Buildings','Settlement'].includes(f.layer));
     layer.classList.toggle('sparse',w<780);
     layer.classList.toggle('overview',active()&&w<1850&&!f.q&&!f.layer&&!f.hidden?.length);
     $('[data-zoom-value]').textContent=fmt(zoom)+'×';
     if(measure&&line.length)trace();
     if(active()&&!compact.matches&&w>1920&&!$('.geo-hd').hasAttribute('src'))$('.geo-hd').src=assetURL('assets/maps/world.webp');
 }
 function focus(p,animate=true){
   if(!p)return;
   const destination=[p.u,p.v,Math.max(cam[2],p.use?7:p.district?Math.max(9,3400/stage.clientWidth):active()?3:area.id==='city'?2.8:area.id==='sectorcenter'?15:7)];
   if(animate){interrupt();flyTo(destination)}else{cam=destination;draw()}
 }
 function showDetail(){
   const p=selected;
   const near=p?points.filter(r=>r!==p&&(!active()||!r.district)&&Math.hypot((r.u-p.u)*area.bounds[2],(r.v-p.v)*area.bounds[3])*scale()<26):[];
   $('.geo-detail').innerHTML=(near.length?'<div class="geo-actions">Punti vicini '+near.map(r=>'<button data-locate="'+r.id+'">'+esc(r.name)+'</button>').join('')+'</div>':'')+(p?pinDetail(area,p):'<p>Nessun indicatore visibile. Cambia i filtri per vedere altri luoghi.</p>');
   for(const node of el.querySelectorAll('[data-area]')){
     if(node.dataset.area==='world'){
       if(alternate())node.href=shareView({map:'world',pin:f.origin,realm:realm()});
       continue;
     }
     const origin=active()?selected?.id:f.origin;
     if(origin)node.href=alternate()?shareView({map:node.dataset.area,origin,realm:realm()}):mapLink(node.dataset.area)+'/from/'+origin;
   }
 }
 function closePopup(){
   $('.pin-info')?.remove();
 }
 function openPopup(){
   if(!selected)return;
   closePopup();
   const button=document.createElement('button');
   button.className='pin-info';
   button.dataset.geo='detail';
   button.setAttribute('aria-controls','geo-info');
   button.style.left=100*selected.u+'%';
   button.style.top=100*selected.v+'%';
   const name=document.createElement('strong');
   name.textContent=selected.name;
   name.translate=false;
   button.append(name,t('map.viewInfo')+' ↓');
   layer.append(button);
   button.focus({preventScroll:true});
 }
 function filter(center=false){
   closePopup();
   points=filtered(area,f);
   selected=points.find(p=>p.id===f.pin)||points[0];
   if(f.keyId){
     const target=useMarker(area,selected,f.keyId);
     if(target?.use){
       points=points.map(p=>p===selected?target:p);
       selected=target;
     }else delete f.keyId;
   }
   f.pin=selected?.id;
   if((f.focus||center)&&selected?.number)state.forms[scope(selected.district)]={number:selected.number};
   $('.geo-pick').innerHTML=field('map','pin','Punto di interesse · '+points.length,f.pin,{options:points.map(p=>[p.id,p.name])});
   $('.geo-pins').innerHTML=points.map(p=>marker(p,selected)).join('');
   for(const b of el.querySelectorAll('[data-layer]'))b.setAttribute('aria-pressed',String((!f.layer||f.layer===b.dataset.layer)&&!f.hidden?.includes(b.dataset.layer)));
   if(center||f.focus)focus(selected,center);else draw();
   delete f.focus;showDetail();persist();
 }
 const plotKey=()=>'map-plots-'+area.id+'-'+(f.origin||'all');
 function toggleDecorations(enabled){
   if(area.id!=='city')return;
   if(enabled)f.decorations=true;else delete f.decorations;
   $('.geo-decorations').hidden=!enabled;
   $('[data-decor-note]').hidden=!enabled;
   $('[data-geo=decor]').setAttribute('aria-pressed',String(enabled));
 }
 function setup(){
   motion.cancel();
   resize?.disconnect();pointers.clear();
   chooseLayout(f.realm);
   area=findArea(f);f.map=area.id;onArea(area.id);
   if(area.plotSets){
     const choice=f.plotSet??state.choices[plotKey()];
     f.plotSet=Number.isInteger(choice)&&area.plotSets[choice-1]?choice:0;
   }
   const context=world.points.find(p=>p.id===f.origin);
   const fromDistrict=context&&(context.district||context.layer==='Districts');
   const target=Object.keys(destination).find(id=>destination[id]===area.id)||(fromDistrict?f.origin:'');
   const [x,y,w,h]=area.detail?.map(v=>v*100)||[];
   el.innerHTML=`<div class="geo-controls">
      ${field('map','map','Mappa',area.id,{options:areas.map(a=>[a.id,a.name])})}
      <label>Cerca nella mappa<input type="search" data-geo-query maxlength="100" placeholder="Nome, oggetto, Collection…" value="${esc(f.q)}"></label>
      ${field('map','layer','Categoria',f.layer||'',{options:[['','Tutte'],...area.layers.map(l=>[l,txt(l)])]})}
      <div class="geo-pick"></div>
    </div>
    ${active()?'<div class="geo-plots">'+field('map','realm',t('holiday.grid'),realm()||'v0',{options:[['v0','RealmGrid v0'],['v1','RealmGrid v1']]})+'<small>'+esc(t('holiday.gridNote'))+'</small></div>':''}
    ${area.plotSets?`<div class="geo-plots">${field('map','plotSet','Lotti · layout '+(area.id==='settlement'?'A':'B'),f.plotSet,{options:[[0,'Tutte le 31 posizioni'],...area.plotSets.map((g,i)=>[i+1,area.plotSets.length===1?'10 lotti fissi':'Gruppo '+(i+1)+' · 10 lotti'])]})}
      <small>${fromDistrict?esc(context.name)+' · ':''}${area.plotSets.length>1?'Scegli il gruppo che corrisponde al tuo insediamento. La scelta è personale.':'Il layout B utilizza sempre gli stessi dieci lotti.'} Il tratteggio distingue le posizioni inutilizzate.</small></div>`:''}
    <div class="geo-actions geo-layers"><button data-geo="all">Tutti</button><button data-geo="none">Nascondi tutti</button>
    ${area.layers.map(l=>'<button data-layer="'+esc(l)+'" style="--ink:'+(colors[l]||'#dce4e7')+'">'+icon(icons[l]||'build')+esc(txt(l))+'</button>').join('')}</div>
    ${area.id==='city'?'<div class="geo-actions"><button data-geo="decor">'+icon('christmas')+esc(t('holiday.decor'))+'</button><small data-decor-note>'+esc(t('holiday.decorLegend'))+'</small></div>':''}
    <div class="geo-stage" tabindex="0" aria-label="${area.name} · usa frecce e tasti più o meno">
     <div class="geo-layer">
      <img class="geo-base" draggable="false" alt="${esc(area.name)}" src="${assetURL('assets/maps/'+(active()?'world-preview.webp':area.id==='city'&&compact.matches?'city-mobile.webp':area.id+'.png'))}"${area.id==='city'&&compact.matches?' data-fallback="'+assetURL('assets/maps/city.png')+'"':''}>
      ${active()?`<img draggable="false" class="geo-base geo-hd" alt=""><img draggable="false" class="geo-inset" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" src="${assetURL('assets/maps/city-region.webp')}" alt="">`:''}
      ${territory(area)}<div class="geo-pins"></div>${seasonalOverlay(area)}
      <svg class="geo-trace" viewBox="0 0 ${area.bounds[2]} ${area.bounds[3]}"></svg>
     </div>
     <div class="geo-tools"><button data-geo="in" aria-label="Ingrandisci">+</button><output data-zoom-value></output><button data-geo="out" aria-label="Riduci">−</button><button data-geo="home" title="Ripristina mappa">↺</button><button data-geo="full" title="Schermo intero">⛶</button></div>
     <div class="geo-caption">${esc(area.name)}<span></span></div>
    </div>
    <p class="geo-image-status muted" role="status" hidden>${esc(t('map.backgroundUnavailable'))}</p>
    <div class="geo-actions">${active()?'':goMap('world',target)}
      <button data-geo="center">Centra punto</button><button data-geo="measure" aria-pressed="false">Misura</button>
      <button data-geo="undo" hidden>Annulla punto</button><button data-geo="share">Copia link</button>
      <a href="#geo-info" data-geo="detail">Dettagli ↓</a>
      <output class="geo-distance"></output></div>
    ${area.plotSets?plotTools(context)+'<p class="muted">Le mappe mostrano i lotti di base. Edifici personalizzati e occupazione dipendono dalla partita.</p>':''}
    <div class="geo-detail" id="geo-info"></div>`;
   toggleDecorations(f.decorations===true);
   stage=$('.geo-stage');layer=$('.geo-layer');scene=stage.getBoundingClientRect();
   cam=f.camera||home();displayed=cam;line=[];measure=false;draw();filter();
   resize=new ResizeObserver(()=>paint(displayed||cam));resize.observe(stage);
   stage.onwheel=e=>{e.preventDefault();zoom(Math.exp(-clamp(e.deltaY,-200,200)*.002),e);save()}; 
   stage.onpointerdown=start;stage.onpointermove=move;stage.onpointerup=stop;
   stage.onpointercancel=e=>pointers.delete(e.pointerId);
   stage.onkeydown=e=>{
     if(e.key==='Escape'&&$('.pin-info')){
       closePopup();
       $('.pin[aria-pressed=true]')?.focus({preventScroll:true});
       return;
     }
     const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
     if(d){e.preventDefault();pan(-60*d[0],-60*d[1])}
     const step=['+','=','-'].includes(e.key);
     if(step){e.preventDefault();zoom(e.key==='-'?.8:1.25)}
     if(d||step)persist();
   };
 }
 function pan(dx,dy){
   interrupt();
   cam[0]=clamp(cam[0]-dx/scale()/area.bounds[2],0,1);
   cam[1]=clamp(cam[1]-dy/scale()/area.bounds[3],0,1);draw();
 }
 function relative(e){
   scene=stage.getBoundingClientRect();
   return [e.clientX-scene.left-scene.width/2,e.clientY-scene.top-scene.height/2];
 }
 function zoom(mult,e){
   interrupt();
   const old=cam[2];cam[2]=clamp(old*mult,.6,55);
   const [x,y]=e?relative(e):[0,0];pan(x*(1-cam[2]/old),y*(1-cam[2]/old));
 }
 function position(e){return relative(e).map((a,i)=>cam[i]+a/(scale()*area.bounds[i+2]))}
 function span(){
   const [a,b]=pointers.values();
   return b?Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY):0;
 }
 function start(e){
   if(e.target.closest('.geo-tools,.pin-info')||e.button!==0)return;
   dragged=pointers.size>0;pointers.set(e.pointerId,e);
 }
 function move(e){
   const uv=position(e);
   $('.geo-caption span').textContent=uv.every(n=>n>=0&&n<=1)?' · '+unproject(area.bounds,uv).map(n=>fmt(n)).join(' / '):'';
   const last=pointers.get(e.pointerId);if(!last)return;
   const dx=e.clientX-last.clientX,dy=e.clientY-last.clientY;
   if(!dragged&&Math.hypot(dx,dy)<4)return;
   dragged=true;stage.setPointerCapture(e.pointerId);
   const before=span();pointers.set(e.pointerId,e);
   if(before){
     const [a,b]=pointers.values();
     zoom(span()/before,{clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2});pan(dx/2,dy/2);
   }else pan(dx,dy);
 }
 function stop(e){
   if(!pointers.delete(e.pointerId))return;
   if(!dragged&&measure){
     const uv=position(e);
     if(uv.every(n=>n>=0&&n<=1))line.push(unproject(area.bounds,uv));trace();
   }
   f.camera=cam.slice();persist();
 }
 function trace(){
   const pts=line.map(([x,z])=>[x-area.bounds[0],area.bounds[1]-z]);
   $('.geo-trace').innerHTML='<polyline stroke="#fefb83" stroke-width="3" vector-effect="non-scaling-stroke" fill="none" points="'+pts.join(' ')+'"/>'+pts.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="'+3/scale()+'" fill="white"/>').join('');
   $('[data-geo=undo]').hidden=!line.length;
   $('.geo-distance').textContent=!measure?'':line.length<2?'Seleziona '+(line.length?'il secondo punto':'il primo punto'):fmt(lengthOf(line))+' unità '+(active()?'mondiali':'locali')+' · '+(line.length-1)+(line.length===2?' tratto':' tratti')+' in linea retta';
 }
 function locate(id){
   const p=area.points.find(a=>a.id===id);if(!p)return;
   if(!points.some(point=>point.id===id)){delete state.choices[plotKey()];delete f.plotSet;f.layer='';f.hidden=[];f.q='';f.pin=id;f.focus=true;delete f.camera;setup();return}
   f.pin=id;filter(true);
 }
 el.oninput=e=>{
   if(e.target.matches('[data-observed-plots]')){
     const raw=e.target.value,matches=matchingLayouts(areas,raw);
     $('[data-layout-results]').innerHTML=!raw.trim()?'':!matches?'Usa i numeri da 1 a 31.':
       !matches.length?'Nessun gruppo compatibile. Controlla i lotti inseriti.':
       'Gruppi compatibili · '+matches.length+' '+matches.map(({map,plotSet})=>'<a class="btn" data-layout-match href="'+shareView({map,plotSet,origin:f.origin,realm:realm()})+'">'+(map==='settlement'?'A · '+plotSet:'B · fisso')+'</a>').join('');
     return;
   }
   if(e.target.matches('[data-geo-query]')){f.q=e.target.value;filter(!!f.q)}};
 el.onchange=e=>{
   const t=e.target,d=t.dataset;if(d.scope!=='map')return;
   e.stopPropagation();
   if(d.field==='map'){
     const origin=active()?f.pin:f.origin;
     delete f.plotSet;
     Object.assign(f,{map:t.value,layer:'',q:'',hidden:[],origin,pin:t.value==='world'?origin:null,camera:null,focus:t.value==='world'&&!!origin});
     setup();
   }else if(d.field==='realm'){
     f.realm=t.value==='v1'?'v1':undefined;
     delete f.origin;
     if(!selected?.number)f.pin=selected?.district||selected?.id;
     f.focus=true;setup();
   }else if(d.field==='plotSet'){
     state.choices[plotKey()]=f.plotSet=Number(t.value);filter();
   }else if(d.field==='layer'){f.layer=t.value;f.hidden=[];filter(true)}
   else locate(t.value);
 };
 el.onclick=async e=>{
   const t=e.target.closest('button,a');
   if(stage.contains(e.target)&&!t)closePopup();
   if(!t)return;
   const d=t.dataset,a=d.geo;
   if(d.pin){
     e.stopPropagation();if(!measure&&(!dragged||!e.detail)){locate(d.pin);openPopup()}return;
   }
   if(d.locate){locate(d.locate);stage.scrollIntoView({block:'center',behavior:scrollBehavior()});return}
   if(d.layer){
     f.hidden=f.layer?area.layers.filter(l=>l!==f.layer):f.hidden||[];f.layer='';
     $('[data-field=layer]').value='';
     f.hidden=f.hidden.includes(d.layer)?f.hidden.filter(l=>l!==d.layer):[...f.hidden,d.layer];filter();return;
   }
   if(!a)return;
   e.preventDefault();
   if(a==='remember'||a==='forget'){
     if(!area.plotSets||!world.points.some(p=>p.id===f.origin&&p.number))return;
     const key=observationKey(f.origin);
     if(a==='remember'){
       if(!area.plotSets[f.plotSet-1]){notify('Seleziona un gruppo di dieci lotti.');return}
       state.choices[key]={map:area.id,plotSet:f.plotSet,comment:$('[data-layout-note]').value.trim().slice(0,90),day:new Date().toLocaleDateString(locale)};
     }else delete state.choices[key];
     save();
     $('.plot-tools').outerHTML=plotTools(world.points.find(p=>p.id===f.origin));
     $('.plot-tools').open=true;
     notify(a==='remember'?'Layout salvato per questo insediamento.':'Osservazione rimossa.');
     return;
   }
   if(a==='decor'){toggleDecorations(!f.decorations);persist();return}
   if(a==='all'||a==='none'){
     if(a==='none')toggleDecorations(false);
     if(area.plotSets&&a==='all'){f.plotSet=0;delete state.choices[plotKey()];$('[data-field=plotSet]').value='0'}
     f.layer='';f.q='';f.hidden=a==='none'?[...area.layers]:[];$('[data-field=layer]').value='';$('[data-geo-query]').value='';filter()}
   if(a==='in'||a==='out')zoom(a==='in'?1.35:1/1.35);
   if(a==='home'){interrupt();reset()}
   if(a==='center')focus(selected);
   if(a==='detail'){
     closePopup();
     const info=$('.geo-detail');
     info.tabIndex=-1;
     info.focus({preventScroll:true});
     info.scrollIntoView({block:'start',behavior:scrollBehavior()});
   }
   if(a==='measure'||a==='home')closePopup();
   if(a==='measure')interrupt();
   if(a==='measure'){measure=!measure;t.setAttribute('aria-pressed',String(measure));line=[];stage.classList.toggle('measuring',measure);trace()}
   if(a==='undo'){line.pop();trace()}
   if(a==='share'){
     const url=location.href.split('#')[0]+shareView({...f,camera:cam});
     try{await navigator.clipboard.writeText(url);notify('Link mappa copiato.')}catch{prompt(t('Copia il link della mappa'),url)}
   }
   if(a==='full'){
     try{if(document.fullscreenElement)await document.exitFullscreen();else await el.requestFullscreen()}
     catch{el.classList.toggle('expanded-map')}
   }
   f.camera=cam.slice();persist();
 };
 setup();
 initial=JSON.stringify(f);
 dispose=()=>{el.removeEventListener('error',mapAssetError,true);motion.cancel();resize?.disconnect();cancelAnimationFrame(frame)};
}
