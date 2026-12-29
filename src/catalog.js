import {assetURL} from './urls.js';
import {patchEntries} from './patches.js';
import {t} from './i18n.js';
import {barterIndex} from './barter-model.js';
export const tableNames=['map-icons','raid','christmas','items','cargo','vehicles','collections','locations','maps','rules','art','tuning','weapon-details','recipes','vendors','districts','settlements','collection-loot','shipments','comparison','item-variants','workbench','cartography','shipment-layout','vehicle-reference','revision-sources','barter','module-effects','descriptions'];
function recordSources(r){
  if(r.kind==='set')return ['sets','cargo','payout','levels'];
  if(r.kind==='place')return ['places','city'];
  if(r.kind==='vehicle')return ['vehicles','vehicleGuide','upgrades','levels'];
  const keys=new Set(r.kind==='cargo'?['cargo','levels']:['items','levels']);
  const section=group(r);
  if(section==='weapons')keys.add('weapons');
  if(['armor','equipment'].includes(section))keys.add('gear');
  if(r.type==='Car upgrade')keys.add('vehicles');
  if(section==='tables'||r.offers?.some(o=>o.vendorId==='motel-cargo'))keys.add('production');
  if(r.offers?.some(o=>o.vendorId.startsWith('city-')))keys.add('shops');
  if(r.shipmentId||r.unlock)keys.add('shipments');
  if(r.loot)keys.add('loot');
  return [...keys];
}
export async function database(){
  const data=Object.fromEntries(await Promise.all(tableNames.map(async key=>{
    const res=await fetch(assetURL('data/'+key+'.json'));if(!res.ok)throw Error(key);
    return [key,await res.json()];
  })));
  for(const cargo of data.cargo)cargo.cargoSlots??=data.rules.cargoSlots;
  const reports=data['collection-loot'];
  const placesByName=new Map();
  for(const place of data.locations){
    place.collectionDrops=[];
    placesByName.set(place.name,placesByName.has(place.name)?null:place);
  }
  for(const item of data.items){
    item.variant=data['item-variants'][item.id];
    const report=reports.items[item.id];
    if(report){
      const {spots,buildings}=reports.groups[report.group];
      const entries=buildings.map(([name,count])=>{
        const place=placesByName.get(name);
        if(place)place.collectionDrops.push({id:item.id,count});
        return {name,count,placeId:place?.id};
      });
      item.lootReport={spots,buildings:entries,reviewed:reports.reviewed,url:data.rules.sources.collectionLoot+report.slug};
    }
    const weapon=data['weapon-details'][item.id];
    if(weapon){Object.assign(item.stats,weapon.stats);item.reference=weapon.url}
  }
  for(const car of data.vehicles)car.base??=data.tuning.find(t=>t.vehicle===car.id)?.base??null;
  for(const car of data.vehicles){
    const key=data.items.find(i=>['Car keys','Helicopter keys'].includes(i.type)&&i.id===car.id.slice(8)+'-'+i.rarity.toLowerCase());
    if(key){car.rarity=key.rarity;car.keyItem=key.id;key.model=car.id}
  }
  const kinds={items:'item',cargo:'cargo',vehicles:'vehicle',collections:'set',locations:'place'};
  for(const [table,kind] of Object.entries(kinds))for(const r of data[table])r.kind=kind;
  data.all=Object.keys(kinds).flatMap(k=>data[k]);
  data.byId=new Map(data.all.map(r=>[r.id,r]));
  data.barterIndex=barterIndex(data.barter,data.byId);
  for(const node of data.shipments){
    const target=data.byId.get(node.id);
    target.shipmentId=node.id;
    if(node.full)data.byId.get(node.full).shipmentId=node.id;
  }
  const vendorsByName=new Map(data.vendors.map(v=>[v.name,v]));
  const {version,build,snapshot,reviewed}=data.rules;
  const versionId='game-'+build;
  data.versions=new Map([[versionId,{id:versionId,version,build,snapshot}]]);
  data.sources=new Map(Object.entries(data.rules.sources).map(([id,url])=>[id,{id,url}]));
  const copy=data.descriptions;
  const variants={cargo_newyear_1:'gold',cargo_newyear_common_1:'green',cargo_newyear_common_2:'blue',valuable_cargo_2:'black'};
  const steamId='steam-'+copy.build;
  data.versions.set(steamId,{id:steamId,version:'Steam',build:copy.build,snapshot:copy.reviewed});
  data.sources.set('christmas-report',{id:'christmas-report',url:null});
  data.sources.set(steamId,{id:steamId,url:null});
  for(const r of data.all){
    const text=copy.entries[copy.records[r.id]];
    if(text){
      const level=copy.notoriety[r.id];
      const render=value=>level==null?value:value.replaceAll('{0}',String(level));
      r.gameDescription={en:render(text.en),it:render(text.it)};
    }
    for(const o of r.offers||[])o.vendorId=vendorsByName.get(o.vendor).id;
    if(r.steamBuild||r.reviewBuild||r.id===data.christmas.revaluation.id){
      const variant=variants[r.gameKey];
      if(variant)Object.defineProperty(r,'variant',{get:()=>t('christmas.'+variant)});
      r.status='Community Reported';
      r.provenance={versionId:steamId,reviewed:r.reviewed||copy.reviewed,status:r.status,sources:[steamId,'christmas-report']};
      continue;
    }
    r.provenance={versionId,reviewed:r.reviewed||reviewed,status:r.status||'Community Reported',sources:recordSources(r)};
  }
  return data;
}
export const sections=[
  ['Esplora',[['home','⌂','Panoramica'],...patchEntries,['economia','↗','Economy Dashboard'],['mappa','⌖','Mappa e luoghi']]],
  ['Database',[['items','▦','Oggetti'],['collections','▤','Collection'],['cargo','▣','Cargo'],['shipments','','Shipments'],['tables','⊞','Tavoli e postazioni'],['vehicles','◇','Veicoli'],['upgrades','⇧','Potenziamenti'],['weapons','⊕','Armi'],['armor','⬡','Armature'],['equipment','▥','Dotazioni'],['plants','♧','Coltivazione'],['production','◈','Laboratorio']]],
  ['Strumenti',[['notoriety','◒','Notoriety'],['calcolatore','∑','Cargo Calculator'],['raid','','Raid Calculator'],['confronta','⇄','Comparatori'],['confronta-armi','','Confronta armi'],['confronta-armature','','Confronta armature'],['confronta-veicoli','','Compare Vehicles'],['timers','◷','Timer'],['favorites','☆','Preferiti'],['settings','⚙','Impostazioni'],['fonti','≡','Fonti e crediti']]]
];
export const titles=Object.fromEntries(sections.flatMap(s=>s[1].map(([id,,name])=>[id,name])));
export function group(r){
  if(r.kind==='set')return 'collections';
  if(r.kind==='cargo')return 'cargo';
  if(r.kind==='vehicle')return 'vehicles';
  if(r.kind==='place')return 'mappa';
  if(['Assault rifle','SMG','Shotgun','Handgun','Ammo','Grenade'].includes(r.type))return 'weapons';
  if(['Armor','Armor plate'].includes(r.type))return 'armor';
  if(['Backpack','Belt','Medicine','Consumable','Lockpick','Bolt cutter','Decoder','Police radio','Police badge'].includes(r.type))return 'equipment';
  if(r.type==='Car upgrade')return 'upgrades';
  if(/workbench|^Furniture$|Lab upgrade|Grow room upgrade|table upgrade|desk upgrade|Crypto rig upgrade/.test(r.type)||['Workshop','Grow Room','Chemical Laboratory'].includes(r.name))return 'tables';
  return 'items';
}
export const categoryDescriptions={
  items:'Prezzi di vendita, ingombro e impieghi dei materiali di Looty Bay.',
  collections:'Confronta la ricompensa dello Smuggler con il valore dei pezzi al Fence. Apri un set per registrare il tuo inventario.',
  cargo:'Valore alla consegna, rarità e tempi di apertura dei carichi.',
  tables:'Postazioni della base, moduli e prodotti ottenibili.',
  vehicles:'Modelli, posti, capacità di trasporto e prestazioni.',
  upgrades:'Componenti del garage, costi e requisiti di ricerca.',
  weapons:'Statistiche di gioco per modello e variante Mk.',
  armor:'Giubbotti e piastre protettive del catalogo.',
  equipment:'Zaini, cinture, consumabili e strumenti da portare in città.'
};
export const hints={
  'Somma calcolata':'Forza motrice di serie più i contributi di Turbo e Intercooler in m/s². Il totale è calcolato dai valori di gioco.',
  'Aderenza in curva · anteriore':'Coefficiente laterale anteriore di serie più il contributo dello sterzo. Il terreno può influire sulla tenuta effettiva.',
  'Aderenza in curva · posteriore':'Coefficiente laterale posteriore di serie più il contributo dello sterzo. Il disco freno agisce separatamente a ruote bloccate.',
  'Variazioni dallo Stock':'Ogni barra parte da zero. La scala di ogni statistica comprende soltanto le variazioni note delle configurazioni mostrate.',
  'Limite di velocità lineare (m/s)':'Limite del modello fisico del Romanov R8. La velocità orizzontale effettiva non è documentata.',
  'Danno pieno':'Seleziona la distanza fino alla quale si mantiene il valore iniziale.',
  'Danno minimo':'Primo punto della curva in cui si raggiunge il minimo documentato.',
  'Curve documentate':'Segmenti lineari calcolati sui punti della singola variante. I valori sono di gioco e possono cambiare con la versione.',
  'Solo estremi':'Mostra la fascia a danno pieno e il minimo a fine tabella. Le distanze intermedie restano N/A.',
  'Campioni ogni 25 m · stima':'Mostra le misurazioni facoltative dei giocatori, di versione ignota, come rombi isolati.',
  'Soglia 1':'Termine del primo intervallo di riduzione.',
  'Soglia 2':'Termine del secondo intervallo di riduzione.',
  'Fine tabella':'Ultimo punto dei dati di gioco. La portata massima effettiva non è documentata.',
  'Scala estesa':'Include tutte le soglie documentate dei modelli selezionati. Disattiva per tornare alla scala da 1 a 100 m.',
  'Sblocco cumulativo':'Spedizioni necessarie al veicolo, comprese quelle dei modelli precedenti.',
  'Acquisto e sblocco':'Prezzo di listino più sblocco cumulativo. Sono esclusi gli edifici e i componenti.',
  'Investimento veicolo':'Usa il costo del mezzo configurato o inserisci la tua spesa, comprese eventuali strutture.',
  'Base Sell Price':'Prezzo di vendita di una singola unità al livello di base.',
  'Sell Modifier':'Variazione percentuale del prezzo del venditore rispetto al livello base.',
  'Extra sulla base':'Ricavo dell’intero lotto meno il ricavo dello stesso lotto alla Notoriety di base.',
  'Δ precedente':'Variazione del ricavo dell’intero lotto rispetto al livello di Notoriety precedente.',
  'Acquisition Cost':'Somma dei costi di acquisto delle unità selezionate.',
  'Rientro (ore)':'Capitale investito diviso per il guadagno netto orario positivo.',
  'Costo del lotto':'Costi di acquisizione o produzione e spese operative dichiarate per il lotto.',
  'Profit per ora':'Net Profit del lotto rapportato a sessanta minuti di attività.',
  'ROI investimento / ciclo':'Rendimento di un ciclo rapportato al capitale iniziale.',
  'Base Value':'Valore di listino nello snapshot del gioco.',
  'Sell Price':'Prezzo di vendita in valuta di gioco per una unità.',
  'Net Profit':'Ricavo totale meno i costi dichiarati.',
  'Profit':'Vantaggio della Collection rispetto alla vendita individuale dei pezzi.',
  'ROI':'Profitto diviso per il costo, espresso in percentuale.',
  'Collection Reward':'Ricavo dalla vendita della cassa allo Smuggler.',
  'Notoriety':'Livello criminale che modifica i prezzi del venditore.',
  'Profit %':'Vantaggio percentuale rispetto al valore dei pezzi richiesti.',
  'N/A':'Dato assente, non verificato o rapporto con denominatore zero.'
};
export const typesIT={'Loot to sell':'Bottino','Car upgrade':'Potenziamento veicolo','Furniture':'Arredo','Building':'Edificio','Large Business':'Grande esercizio','Medium Business':'Medio esercizio','Small Business':'Piccolo esercizio','Armor':'Armatura','Armor plate':'Piastra','Backpack':'Zaino','Belt':'Cintura','Medicine':'Medicina','Chargeable item':'Oggetto accumulabile','Car keys':'Chiave veicolo','Cargo workbench upgrade':'Modulo Cargo','Exchange workbench upgrade':'Modulo di scambio','Collection table upgrade':'Modulo Collection','Grow room upgrade':'Modulo coltivazione','Lab upgrade':'Modulo laboratorio','Outbuilding':'Edificio secondario','Container key':'Chiave contenitore','Warehouse key':'Chiave magazzino','Title deed':'Atto di proprietà','Protected':'Protetto','Collection':'Collection','Value':'Valore','Reagents':'Reagenti virtuali','Contraband':'Contrabbando','Poison':'Merce virtuale','Sell':'Venditori','Shops':'Negozi','Heists':'Obiettivi','Other':'Altri luoghi','Land plots':'Terreni'};

