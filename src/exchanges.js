import {byId,db,section,esc,fmt,label,href,image,gradeClass,link} from './ui.js';

export function itemTile(id,qty,{current=false,barter=false}={}){
 const item=byId.get(id),cash=item.type==='Cash';
 const amount=cash?'$ '+fmt(qty):'×'+fmt(qty);
 const title=label(item)+' · '+amount;
 const variant=barter&&item.variant?'<span class="trade-variant">'+esc(item.variant)+'</span>':'';
 return '<a class="item-tile '+gradeClass(item)+(cash?' is-money':'')+'" data-item="'+esc(id)+'" data-qty="'+qty+'"'+(current?' aria-current="page"':'')+' href="'+href(item)+'" aria-label="'+esc(title)+'" title="'+esc(title)+'"><span class="tile-art">'+image(item,'tile-icon')+
   (qty>1||barter?'<b aria-hidden="true">'+amount+'</b>':'')+'</span>'+variant+'</a>';
}
export function collectionPreview(set,rows,currentId){
 const tiles=rows.map(p=>itemTile(p.id,p.required,{current:p.id===currentId})).join('');
 return '<div class="collection-preview">'+link(set)+
   '<span class="tile-row" role="group" aria-label="Oggetti richiesti">'+tiles+'</span></div>';
}
export function tradeCards(trades,id){
 const tile=p=>itemTile(p.item,p.quantity,{current:p.item===id,barter:true});
 return '<div class="trade-list">'+trades.map(({give,receive})=>
  '<div class="trade-card"><div><small>Consegni</small><span class="tile-row">'+give.map(tile).join('')+'</span></div>'+
  '<span class="trade-arrow" aria-hidden="true">→</span><div><small>Ricevi</small>'+tile(receive)+'</div></div>').join('')+'</div>';
}
export function barterSections(r){
 const {used,obtained}=db.barterIndex;
 const group=(trades,title,kind)=>trades?.length?'<section data-barter="'+kind+'">'+section(title,'#/mappa/lair/hub-hubbar','Lenny’s Motel ↗')+
   '<p class="muted">Suspicious Door · Ogni freccia indica uno scambio distinto.</p>'+tradeCards(trades,r.id)+'</section>':'';
 return group(used.get(r.id),'Used in Barter','used')+group(obtained.get(r.id),'Obtainable through Barter','obtained');
}
