import {assetURL} from './urls.js';
import {tradeCards,evictionTimer} from './exchanges.js';
import {shareView} from './map-model.js';
import {t} from './i18n.js';
import {db,byId,objectLink,heading,esc,engine,state,table,cash,cell,money,fmt} from './ui.js';

const cards=ids=>'<div class="holiday-items">'+ids.map(id=>objectLink(byId.get(id),'md')).join('')+'</div>';
const gifts=db.items.filter(r=>r.openInInventory&&r.gameKey.startsWith('gift_')).map(r=>r.id);
const parcels=db.items.filter(r=>r.steamBuild&&r.openInInventory&&!gifts.includes(r.id)).map(r=>r.id);
const cargo=db.cargo.filter(r=>r.gameKey?.startsWith('cargo_newyear')).map(r=>r.id);
const wires=['barbed-wire','electrified-barbed-wire'];
const eviction=db.barterIndex.obtained.get('eviction-right-exotic')[0];
const decoders=eviction.give.map(p=>p.item);
const bank='place-looty-bay-bank-9';
const topics=[
 ['gifts','holiday.gifts','christmas.gift',gifts],
 ['cargo','holiday.cargo','christmas.seasonal',cargo],
 ['loot','holiday.loot','holiday.lootInfo',parcels,true],
 ['event','Valuable Cargo','christmas.event',['cargo-valuable-cargo-legendary','cargo-valuable-2'],false,'holiday.event'],
 ['pack','holiday.packs','holiday.skins',[],true],
 ['decor','holiday.decor','holiday.decorInfo',[],true],
 ['cars','holiday.vehicles','holiday.seats',['vehicle-longhorn-guard']],
 ['speed','holiday.speed','holiday.speedInfo',[]],
 ['payment','holiday.pay','holiday.payInfo',[bank],false,'holiday.bank'],
 ['wire','Abandoned Checkpoint','holiday.wire',wires],
 ['eviction','Eviction Right',null,['eviction-right-exotic',...decoders]],
 ['raid','Raid Block','holiday.raid',[]],
 ['additional','holiday.extra','holiday.signs',[db.christmas.revaluation.id]]
];
const badge=steam=>'<small class="eyebrow">'+esc(t(steam?'holiday.steam':'holiday.patch'))+(steam?' · '+db.descriptions.build:'')+'</small>';
const paragraph=key=>'<p>'+esc(t(key))+'</p>';
const relatedModels=skin=>skin.family?db.items.filter(r=>r.name.split(' Mk')[0]===skin.family):[];
function skinTile(skin){
     const photos=skin.images.map((src,i)=>{
       const label=skin.images.length>1?t(i?'holiday.female':'holiday.male'):'';
       return '<img src="'+esc(assetURL(src))+'" alt="'+esc([skin.name,label].filter(Boolean).join(' · '))+'" loading="lazy">';
     }).join('');
     const models=relatedModels(skin);
     return '<li data-skin="'+esc(skin.id)+'"><div class="skin-photos">'+photos+'</div>'+
       '<small>'+esc(skin.family||t('holiday.'+skin.kind))+'</small><strong>'+esc(skin.name)+'</strong>'+
       (skin.price?'<b>'+esc(t('holiday.coins',{price:fmt(skin.price)}))+'</b>':'')+
       (models.length?'<details><summary>'+esc(t('holiday.models'))+'</summary>'+models.map(r=>objectLink(r)).join('')+'</details>':'')+'</li>';
}
function skinGallery(){
 return db.christmas.packs.map(pack=>{
   const skins=pack.skins.map(skinTile).join('');
   return '<article class="skin-pack" data-pack="'+pack.id+'"><div class="skin-cover">'+
     '<img src="'+assetURL(pack.cover)+'" alt="'+esc(pack.name)+'" loading="lazy"><div><img src="'+assetURL(pack.icon)+'" alt="" loading="lazy">'+
     '<h3>'+esc(pack.name)+'</h3></div><b>'+esc(t('holiday.coins',{price:fmt(pack.price)}))+'</b>'+
     '<p>'+esc(t('holiday.shop'))+'</p><small>'+esc(t(pack.id==='christmas'?'holiday.patch':'holiday.unannounced'))+'</small></div>'+
     '<ul class="skin-list">'+skins+'</ul></article>';
 }).join('')+'<h3>'+esc(t('holiday.singles'))+'</h3>'+paragraph('holiday.singleInfo')+
   '<ul class="skin-list single-skins">'+db.christmas.singles.map(skinTile).join('')+'</ul>';
}
function eventComparison(ids){
 const variants=ids.map(id=>byId.get(id));
 const rows=db.rules.levels.map(level=>{
   const [normal,rare]=variants.map(r=>engine.sale(r.base,'smuggler',level).final);
   const row=[cell(level),cash(normal),cash(rare),cash(rare-normal)];
   row.active=level===state.level;
   return row;
 });
 const rewards=variants.map(r=>'<span class="'+r.rarity+'">'+esc(r.rarity)+' · '+money(r.seizure)+'</span>').join(' / ');
 return '<div data-price-levels data-event-prices><small class="eyebrow">'+esc(t('holiday.evidence'))+'</small>'+
   paragraph('holiday.saleNote')+table('holiday-event',['Notoriety',...variants.map(r=>r.rarity),t('holiday.bonus')],rows,{stack:true})+
   '<p>'+esc(t('Ricompensa sequestro'))+' · '+rewards+'</p></div>';
}
function decorLinks(){
 const city=db.maps.find(m=>m.id==='city');
 const pins=['poi-polizeiwache','poi-krankenhaus','poi-kunstgalerie','poi-grand-hotel','poi-looty-bay-bank'];
 return paragraph('holiday.decorLegend')+'<div class="geo-actions">'+pins.map(pin=>{
   const href=shareView({map:'city',pin,decorations:true});
   return '<a data-decor-pin="'+pin+'" class="btn" href="'+href+'">'+esc(city.points.find(p=>p.id===pin).name)+' ↗</a>';
 }).join('')+'</div>';
}
const parked=()=>'<small class="eyebrow">'+esc(t('holiday.evidence'))+'</small><p>'+esc(t('holiday.parked',db.christmas.decorativeVehicles))+'</p>';
function movement(id){
 const groups=db.christmas.movement.filter(group=>!id||group.items.includes(id));
 const modes=['sprint','walk','crouch'];
 const rows=groups.filter(g=>g.sprint).map(g=>[
   cell(g.id,esc(t('holiday.'+g.id))),...modes.map(mode=>{
     const [before,after]=g[mode];
     const delta=Math.round((after-before)*100)/100;
     return cell(after,fmt(before)+' → <b>'+fmt(after)+'</b> ('+fmt(delta)+')');
   })
 ]);
 return '<div data-movement><small class="eyebrow">'+esc(t('holiday.evidence'))+'</small>'+
   (rows.length?paragraph('holiday.movement')+table('holiday-speed',[t('holiday.speed'),...modes.map(k=>t('holiday.'+k))],rows,{stack:true}):'')+
   (groups.some(g=>!g.sprint)?paragraph('holiday.grenadesUnknown'):'')+
   (id?'':cards(groups.flatMap(g=>g.items)))+'</div>';
}
const raidInfo=()=>paragraph('holiday.restrict')+badge(true)+paragraph('holiday.raidClient')+'<p>'+esc(t('raid.timing',db.raid.timing))+'</p>'+
 '<small class="eyebrow">'+esc(t('holiday.evidence'))+'</small>'+paragraph('holiday.raidList');
function priceChange(){
 const {id,previousList,previousSale}=db.christmas.revaluation;
 const item=byId.get(id);
 return '<p>'+esc(t('holiday.shell',{old:money(previousList),current:money(item.list),oldSale:money(previousSale),sale:money(item.base)}))+'</p>';
}
export function holidayPage(){
 return heading('Christmas Update','holiday.intro')+
   '<div class="holiday-grid">'+topics.map(([id,title,copy,items,steam,extra])=>
    '<section class="panel" tabindex="-1" data-holiday="'+id+'">'+(id==='additional'?'<small class="eyebrow">'+esc(t('holiday.evidence'))+'</small>':badge(steam))+
    '<h2>'+esc(t(title))+'</h2>'+(id==='eviction'?evictionTimer():paragraph(copy))+
    (extra?badge(true)+paragraph(extra):'')+
    (id==='raid'?raidInfo():id==='speed'?movement():'')+
    (id==='additional'?paragraph('holiday.extraRules')+paragraph('holiday.settings')+priceChange():id==='decor'?decorLinks():id==='pack'?skinGallery():id==='cars'?parked():id==='wire'?badge(true)+paragraph('holiday.effects')+'<small class="eyebrow">'+esc(t('holiday.evidence'))+'</small>'+paragraph('holiday.wireLimits')+cards(db['module-effects'].wireFences):'')+
    (id==='eviction'?tradeCards([eviction]):items.length?cards(items):'')+(id==='event'?eventComparison(items):'')+'</section>').join('')+'</div>'+paragraph('holiday.other');
}
export function holidayNote(topic,exclude){
 const [,title,copy,ids]=topics.find(row=>row[0]===topic);
 return '<aside class="panel copy holiday-note"><a class="link" href="#/christmas/'+topic+'">'+esc(t(title))+' ↗</a>'+
   (topic==='eviction'?evictionTimer():paragraph(copy))+(topic==='payment'?paragraph('holiday.bank'):'')+
   (topic==='cars'?parked():topic==='raid'?raidInfo():topic==='speed'?movement(exclude):'')+
   (topic==='eviction'||topic==='wire'||topic==='event'?cards(ids.filter(id=>id!==exclude)):'')+'</aside>';
}
export function holidayRecord(r){
 const {rarities,types,name}=db.christmas.raid;
 let extra='';
 if(r.kind==='item'&&(rarities.includes(r.rarity)||types.includes(r.type)||r.name===name)){
   extra+='<p data-raid-item><a class="link" href="#/christmas/raid">Raid Block ↗</a> · '+esc(t('holiday.raidItem'))+'</p>';
 }
 if(r.offers?.length||r.shipmentId){
   extra+='<details class="holiday-payment"><summary>'+esc(t('holiday.pay'))+'</summary>'+holidayNote('payment')+'</details>';
 }
 if(db['module-effects'].breaching[r.id]||db['module-effects'].defense[r.id])extra+='<p>'+esc(t('raid.timing',db.raid.timing))+'</p>';
 return relatedUpdate(r)+extra;
}
function relatedUpdate(r){
 if(r.kind==='item'){
   const links=[...db.christmas.packs,{name:t('holiday.singles'),skins:db.christmas.singles}].flatMap(pack=>
     pack.skins.filter(s=>relatedModels(s).includes(r)).map(skin=>
       '<a class="skin-related panel" href="#/christmas/pack"><img src="'+assetURL(skin.images[0])+'" alt=""><span>'+
     esc(pack.name)+' · '+esc(skin.name)+'<br>'+esc(t('holiday.models'))+' · '+esc(skin.family)+' ↗</span></a>'));
   if(links.length)return links.join('');
 }
 if(topics.find(row=>row[0]==='event')[3].includes(r.id))return holidayNote('event',r.id);
 if(r.id===db.christmas.revaluation.id)return '<aside class="panel holiday-note"><a class="link" href="#/christmas/additional">'+esc(t('holiday.evidence'))+' ↗</a>'+priceChange()+'</aside>';
 if(r.id==='farm-fence-common')return '<p>'+esc(t('holiday.wireLimits'))+'</p>';
 if(r.id===bank)return holidayNote('payment');
 if(r.id===eviction.receive.item||decoders.includes(r.id))return '<p><a class="link" href="#/christmas/eviction">'+esc(t('Christmas Update'))+' · Eviction Right ↗</a></p>';
 if(db['module-effects'].wireFences.includes(r.id))return holidayNote('wire');
 if(db.christmas.movement.some(g=>g.items.includes(r.id)))return holidayNote('speed',r.id);
 const topic=topics.find(row=>row[3].includes(r.id));
 return topic?'<p><a class="btn" href="#/christmas/'+topic[0]+'">'+esc(t('Christmas Update'))+' · '+esc(t(topic[1]))+' ↗</a></p>':'';
}
