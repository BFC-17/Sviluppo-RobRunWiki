import {db,byId,esc,link,section,money,lootReport} from './ui.js';
import {t} from './i18n.js';
import {placeLink,mapLink} from './map-model.js';

// La destinazione di una chiave e il punto di vendita del bottino non sono fonti.
export function availability(r,locations,sets){
 const entries=[];
 const add=(name,body)=>{if(body)entries.push('<div class="obtain"><strong>'+name+'</strong>'+body+'</div>')};
 const places=list=>list.map(place=>'<span>'+link(place)+' <a class="pill" href="'+placeLink(db,place)+'">⌖ Mappa</a></span>').join('');
 const buildings=r.lootReport?.buildings.map(b=>byId.get(b.placeId)).filter(Boolean)||[];
 add('Luoghi visitabili',places([...new Set([...locations,...buildings])]));
 if(r.id==="electronic-fuse-exotic")add("Loot",esc(t("holiday.rareFuse")));
 if(r.openInInventory)add('Loot',esc(t(r.gameKey.startsWith('gift_')?'christmas.gift':'holiday.random')));
 if(r.id==='cargo-valuable-2'||r.id==='cargo-valuable-cargo-legendary')add('Valuable Cargo','<a class="pill" href="#/christmas/event">'+esc(t('holiday.event'))+'</a>');
 if(r.loot)add('Loot',esc(r.loot));
 for(const o of r.offers||[]){
   const vendor=db.vendors.find(v=>v.id===o.vendorId);
   const sites=db.locations.filter(l=>vendor?.places.includes(l.name));
   const points=db.maps.flatMap(area=>(area.points||[]).filter(p=>vendor?.places.includes(p.name)&&!sites.some(s=>s.name===p.name))
     .map(p=>'<a class="pill" href="'+mapLink(area.id,p.id)+'">⌖ Mappa · '+esc(area.name)+'</a>'));
   add('Acquisto','<span>'+esc(o.vendor)+(o.price!=null?' · '+money(o.price):'')+'</span>'+places(sites)+points.join(''));
 }
 const stations=db.recipes.filter(p=>p.outputs.includes(r.id)).map(p=>byId.get(p.station));
 if(stations.length)add('Produzione',[...new Set(stations)].map(link).join(''));
 const crates=sets.filter(s=>s.crate===r.id);
 if(crates.length)add('Collection Reward',crates.map(link).join(''));
 if(db.barterIndex.obtained.has(r.id))add('Obtainable through Barter','<a class="pill" href="'+mapLink('lair','hub-hubbar')+'">Lenny’s Motel · Suspicious Door</a>');
 const node=db.shipments.find(n=>n.id===r.shipmentId&&n.available&&n.full!==r.id);
 if(node)add('Ricerca','<a class="pill" href="#/shipments/'+node.id+'">Shipments · '+esc(node.category)+'</a>');
 if(!entries.length&&!r.lootReport)return '';
 return '<section data-find>'+section('Dove trovarlo')+'<div class="obtain-grid">'+entries.join('')+'</div>'+lootReport(r)+'</section>';
}
