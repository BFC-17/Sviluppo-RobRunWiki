import {byId,db,state,esc,image,objectLink,heading,option} from './ui.js';
import {titles,group,categoryDescriptions} from './catalog.js';
import {names} from './map-model.js';
import {t} from './i18n.js';
import {icon} from './visuals.js';

const previews={
 raid:['decoder-epic','raid.intro'],
 plants:['grow-table-uncommon','Segui la crescita nel Grow Room e stima il valore dei sacchi per raccolto.'],
 production:['chemical-reactor-epic','Pianifica i cicli virtuali del Chemical Laboratory e il valore del Cargo prodotto.'],
 shipments:[null,'Pianifica le ricerche della base. Confronta i costi e segui i rami di sblocco di Larry.'],
 timers:[null,'Le scadenze sono salvate su questo dispositivo e proseguono anche a pagina chiusa.'],
 mappa:[null,'Cerca edifici, oggetti o Collection. Seleziona un punto per esplorare la zona.'],
 calcolatore:[null,'Scegli il veicolo e valuta una consegna. Il tempo di viaggio comprende carico, tragitto e consegna.']
};
export function star(id){
 const active=!!state.favorites[id];
 const title=active?'Rimuovi dai preferiti':'Aggiungi ai preferiti';
 return '<button class="star" data-fav="'+esc(id)+'" title="'+title+'" aria-label="'+title+'" aria-pressed="'+active+'">'+(active?'★':'☆')+'</button>';
}
export function attachStar(page,record,path){
 if(record||!titles[page]||['favorites','settings'].includes(page))return;
 const target=document.querySelector('main h1');
 if(!target)return;
 const map=state.forms.map?.map||path[1]||'city';
 const sub=page==='mappa'&&Object.hasOwn(names,map)?'/'+map:'';
 const id='page:'+page+sub;
 const container=document.createElement('div');
 container.className='page-title';
 target.replaceWith(container);container.append(target);
 container.insertAdjacentHTML('beforeend',star(id));
}
function entry(id){
 const item=byId.get(id);
 if(item){
   const category=group(item),key=db.descriptions.records[id];
   return {id,category,name:item.name,body:objectLink(item,'md'),description:key?t('description.'+key,{0:db.descriptions.notoriety[id]}):item.variant||item.type||''};
 }
 const [page,map]=id.slice(5).split('/');
 if(!Object.hasOwn(titles,page))return null;
 const name=t(titles[page])+(map?' · '+t(names[map]||map):'');
 const [art,summary]=previews[page]||[];
 const url='#/'+(page==='home'?'':id.slice(5));
 return {id,category:'pages',name,body:'<a class="object-link" href="'+esc(url)+'">'+(art?image(byId.get(art),'md'):icon(page))+esc(name)+'</a>',description:summary||categoryDescriptions[page]||''};
}
export function favorites(){
 const all=Object.keys(state.favorites).map(entry).filter(Boolean);
 const f=state.filters.favorites||{},q=f.q?.trim().toLowerCase();
 const cats=[...new Set(all.map(x=>x.category))];
 const filter=cats.includes(f.type)?f.type:'';
 const rows=all.filter(x=>(!filter||x.category===filter)&&(!q||[x.name,x.id,t(x.description)].join(' ').toLowerCase().includes(q)));
 const title=id=>id==='pages'?'Pagine':titles[id];
 return heading('Preferiti','Le schede salvate su questo dispositivo.')+
 (!all.length?'<p class="panel">Usa la stella accanto al titolo per salvare una pagina.</p>':
 '<div class="filters"><label>Cerca<input type="search" data-filter="q" value="'+esc(f.q)+'"></label><label>Categoria<select data-filter="type">'+option('','Tutte',filter)+cats.map(k=>option(k,title(k),filter)).join('')+'</select></label><button class="danger" data-clear-favorites>Elimina tutti i preferiti</button></div>'+
 (rows.length?'<div class="cards favorite-grid" data-sales-list>'+rows.map(r=>'<article class="panel favorite" data-category="'+r.category+'"><div>'+r.body+star(r.id)+'</div><small>'+esc(title(r.category))+'</small><p>'+esc(r.description)+'</p></article>').join('')+'</div>':'<p class="panel">Nessun risultato per questi filtri.</p>'));
}
