import {t} from './i18n.js';
import {byId,db,engine,state,money,section,esc,fmt,label,href,image,gradeClass,link} from './ui.js';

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
export function placeCollections(sets){
 if(!sets.length)return '';
 const cards=sets.map(set=>{
   // Basic sets also require a stack of common materials, sometimes in the first slot.
   const tiles=[],materials=[];
   for(const {item,quantity} of set.requirements){
     const record=byId.get(item);
     if(record.rarity==='Common')materials.push('<a class="link" href="'+href(record)+'">+ '+fmt(quantity)+' × '+esc(record.name)+'</a>');
     else tiles.push(itemTile(item,quantity));
   }
   return '<div class="place-set"><div>'+link(set)+materials.join('')+'</div>'+
     '<span class="tile-row" role="group" aria-label="'+esc(t('Oggetti richiesti'))+'">'+tiles.join('')+'</span></div>';
 });
 return '<details open><summary>'+esc(t('Collection collegate'))+' · '+sets.length+'</summary>'+
   '<div class="geo-list geo-sets">'+cards.join('')+'</div></details>';
}
export function tradeCards(trades,id){
 const tile=p=>itemTile(p.item,p.quantity,{current:p.item===id,barter:true});
 return '<div class="trade-list">'+trades.map(({give,receive,gameKey})=>
  '<div class="trade-card" data-trade="'+esc(gameKey)+'"><div><small>Consegni</small><span class="tile-row">'+give.map(tile).join('')+'</span></div>'+
  '<span class="trade-arrow" aria-hidden="true">→</span><div><small>Ricevi</small>'+tile(receive)+'</div></div>').join('')+'</div>';
}
export function evictionTimer(){
 const {previousSeconds:before,seconds:after}=db.christmas.eviction;
 return '<p>'+esc(t('holiday.evict',{before,after}))+'</p>'+
   '<button class="btn" data-start="eviction">'+esc(t('Avvia timer'))+' · '+after+' s</button>';
}
function evictionDetails(trade){
 const format=p=>fmt(p.quantity)+' × '+label(byId.get(p.item));
 const sale=(p,level)=>engine.sale(byId.get(p.item).base,'fence',level,p.quantity).gross;
 const rows=db.rules.levels.map(level=>{
   const prices=trade.give.map(p=>sale(p,level));
   const cost=prices.every(Number.isFinite)?prices.reduce((sum,n)=>sum+n,0):null;
   const result=sale(trade.receive,level);
   const difference=cost!=null&&result!=null?result-cost:null;
   return '<tr class="'+(level===state.level?'selected':'')+'"><th scope="row">'+level+'</th><td>'+money(cost)+'</td><td>'+money(result)+'</td><td>'+money(difference)+'</td></tr>';
 }).join('');
 return '<div class="eviction-summary"><strong>'+esc(trade.give.map(format).join(' + ')+' → '+format(trade.receive))+'</strong>'+
   '<p class="muted">'+esc(t('barter.recipe'))+'</p>'+evictionTimer()+
   '<details><summary>'+esc(t('barter.opportunity'))+'</summary><div class="eviction-values" tabindex="0"><table><thead><tr><th>Notoriety</th>'+
   ['given','received','delta'].map(k=>'<th>'+esc(t('barter.'+k))+'</th>').join('')+
   '</tr></thead><tbody>'+rows+'</tbody></table></div><p>'+esc(t('barter.note'))+'</p></details></div>';
}
export function barterSections(r){
 const {used,obtained}=db.barterIndex;
 const group=(trades,title,kind)=>trades?.length?'<section data-barter="'+kind+'">'+section(title,'#/mappa/lair/hub-hubbar','Lenny’s Motel ↗')+
   '<p class="muted">Suspicious Door · Ogni freccia indica uno scambio distinto.</p>'+tradeCards(trades,r.id)+trades.filter(trade=>trade.gameKey==='evict_plot_1').map(evictionDetails).join('')+'</section>':'';
 return group(used.get(r.id),'Used in Barter','used')+group(obtained.get(r.id),'Obtainable through Barter','obtained');
}
