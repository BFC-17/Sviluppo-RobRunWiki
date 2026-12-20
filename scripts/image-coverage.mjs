import {readFileSync as read,writeFileSync as write,existsSync} from 'node:fs';
import {group} from '../src/catalog.js';
const root=new URL('../',import.meta.url),get=name=>JSON.parse(read(new URL('data/'+name+'.json',root)));
const meta=get('image-sources'),art=get('art'),items=get('items'),cargo=get('cargo'),vehicles=get('vehicles');
const records=[...items,...cargo,...vehicles],valid=r=>!!art[r.id]&&existsSync(new URL(art[r.id],root));
const source=r=>meta.items[r.id]||{};
const yes=records.filter(valid),missing=records.filter(r=>!valid(r)),count=f=>records.filter(f).length;
const pct=(n,total)=>(100*n/total).toLocaleString('it-IT',{maximumFractionDigits:2})+'%';
const wrong=records.filter(r=>source(r).before==='wrong');
const groups=Object.groupBy(items,r=>group({...r,kind:'item'}));
Object.assign(groups,{cargo,vehicles,Shipments:get('shipments'),Collection:get('collections').map(s=>({id:s.crate,slot:s.slot,setId:s.id}))});
const covered=r=>{
  const extra=Object.values(meta.extras).find(e=>e.sets.includes(r.setId));
  return extra?existsSync(new URL(extra.path,root)):valid(r);
};
const types=Object.entries(Object.groupBy(records,r=>r.type)).sort(([k],[t])=>k.localeCompare(t));
const lines=['# Copertura delle immagini · ROB RUN Wiki','',
 'Revisione del '+meta.reviewed+'. Il catalogo ha '+(records.length+get("collections").length+get("locations").length)+' schede. Le '+records.length+' entità autonome comprendono inventario, Cargo e veicoli. Le Collection visualizzano le casse di ricompensa dello slot. I luoghi hanno schede geografiche, senza icona inventario. Gli Shipments riutilizzano gli ID degli oggetti.','',
 '| Indicatore | Totale |','|---|---:|',
 '| Collegamenti locali iniziali | '+count(r=>source(r).before!=='absent')+' |',
 '| Immagini conformi prima del controllo | '+count(r=>source(r).before==='valid')+' |',
 '| Associazioni corrette secondo lo sprite del client | '+wrong.length+' |',
 '| Nuove associazioni prima assenti | '+count(r=>valid(r)&&source(r).before==='absent')+' |',
 '| File manuali scollegati integrati | '+new Set(records.filter(r=>source(r).source==='manual').map(r=>art[r.id])).size+' |',
 '| PNG dagli atlanti locali, inclusa la cassa Additional | '+new Set([...Object.values(meta.items),...Object.values(meta.extras)].filter(r=>r.source==='steam-4k').map(r=>r.path)).size+' |',
 '| File acquisiti da MetaForge | '+new Set(records.filter(r=>source(r).source==='metaforge').map(r=>art[r.id])).size+' |',
 '| Immagini locali dopo la revisione | '+yes.length+' / '+records.length+' · '+pct(yes.length,records.length)+' |','',
 '## Categorie','','Le ultime due righe si sovrappongono alle precedenti. Le varianti con la stessa grafica ufficiale possono condividere un solo file.','','| Categoria | Locali | Voci | Copertura |','|---|---:|---:|---:|',
 ...Object.entries(groups).map(([k,a])=>'| '+k+' | '+a.filter(covered).length+' | '+a.length+' | '+pct(a.filter(covered).length,a.length)+' |'),'',
 '## Dettaglio per tipo','','| Tipo | Locali | Voci | Copertura |','|---|---:|---:|---:|',
 ...types.map(([k,a])=>'| '+k+' | '+a.filter(valid).length+' | '+a.length+' | '+pct(a.filter(valid).length,a.length)+' |'),'',
 '## Immagini mancanti','',...missing.map(i=>'- '+i.id+' · '+i.name+' · '+(source(i).placeholder?'Record tecnico. Il riferimento del client usa il nome '+source(i).placeholder.name+' e uno sprite sostitutivo ('+source(i).placeholder.sprite+'). Nessuna corrispondenza esatta nel catalogo MetaForge.':'Riferimento locale assente o illeggibile.')),'',
 'Il controllo degli sprite tecnici è riproducibile con scripts/verify-sprites.mjs. Anche la [rilevazione di ROB RUN City](https://robrun.city/datamining) identifica le sette voci come contenuti privi di grafica dedicata.','',
 '## Correzioni per variante','','| ID | Vecchia chiave grafica | Sprite indicato dal client |','|---|---|',...wrong.map(i=>'| '+i.id+' | '+source(i).previous+' | '+source(i).sprite+(source(i).spriteId?' ('+source(i).spriteId+')':'')+' |'),'',
 '## Fonti e limiti','',
 'Il [registro per ID](data/image-sources.json) documenta nome, rarità, tipo, chiave interna, sprite, percorso e provenienza. Il codice source rimanda a data, URL e condizioni in sources. Il campo acquisition, quando presente, indica la provenienza specifica del singolo file. Il 18 dicembre lo sprite di inventario di Settlement Title Uncommon ha sostituito il WebP omonimo. Le revisioni precedenti sono nella cronologia Git. I file manuali sono locali e non hanno URL pubblico. Per i risultati MetaForge il campo meta indica pagina e posizione assoluta. Gli ID rimangono distinti anche a parità di nome, prezzo e rarità.','',
 'Esaminate le 482 voci di [MetaForge](https://metaforge.app/rob-run/database/all/page/1) in 13 pagine. '+count(i=>!!source(i).meta)+' corrispondenze univoche usate per confronto. Per 16 chiavi con prezzi identici il riscontro usa i nomi dei luoghi e i distretti nelle descrizioni localizzate del client. La variante Exotic di Electronic Fuse è assente dallo snapshot economico. Harvest Package e Poker Chips corrispondono alle famiglie locali Harvest Bag e Chips per rarità, tipo e prezzo.','',
 'Il lettore web mostra la documentazione generale delle [API](https://metaforge.app/api-access). La shell non può scaricare file dal servizio. Le immagini provengono dal client Steam 27283535 del proprietario, tramite riferimenti diretti alle texture e alle varianti, o dai quattro file forniti. Le icone slot 1, 2, 3 e 4 usano Cargo_CollectionBox_01, 02, 03 e 04. Il secondo slot usa assets/icons/cargo/collection-slot-2.png, estratto il 12 dicembre 2026 con gli stessi diritti del client. Lo sblocco non cambia il valore della cassa.','',
 'Il modello Buletti Soltempra e la sua scheda inventario condividono il WebP fornito a risoluzione superiore. Golden Statue Legendary usa il PNG del canguro Cargo_Statue_01 dalla build 27506826. Le varianti 02, 03 e 04 riportano DRAFT. Cargo Sheet condivide le immagini tra rarità, distinguendo il foglio pieno da quello cumulativo. Il client conferma il riuso. Le immagini non sono ritagliate dal CSS.','',
 'Il registro holiday include '+Object.keys(meta.holiday).length+' anteprime e icone cosmetiche della build 27506826. Sono conteggiate separatamente dalle schede degli oggetti.','',
 'Uso locale. © Kefir e rispettivi titolari. Verificare le licenze di ogni risorsa prima della pubblicazione. [Condizioni MetaForge](https://metaforge.app/terms).'];
write(new URL('IMAGE_COVERAGE.md',root),lines.join('\n')+'\n');
console.log(yes.length,missing.map(r=>r.id));
