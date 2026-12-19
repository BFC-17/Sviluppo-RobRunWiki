import {t,locale} from './i18n.js';
import {db,byId,section,link,fmt,money,pct,esc} from './ui.js';

// Le durate, le postazioni e gli slot provengono dalle stesse regole usate nei simulatori.
function buildEffects(){
 const effects=new Map(),p=db.rules.production,repack=p.repacking,cargo=db.workbench,m=db['module-effects'];
 const stations=id=>[...new Set(db.recipes.filter(r=>r.mods.includes(id)).map(r=>r.station))];
 const put=(id,family,stat,description,limits,targets=stations(id))=>{
   if(!byId.has(id)||effects.has(id)||targets.some(k=>!byId.has(k)))throw Error('Effetto non risolto · '+id);
   effects.set(id,{family,stat,description,limits,targets});
 };
 const duration=(id,family,process,reduction,minutes,limits)=>{
   put(id,family,'−'+pct(reduction*100)+' durata',t('Riduce del {reduction} il tempo di {phase}. Da solo porta il ciclo da {base} a {result} minuti.',{reduction:pct(reduction*100),phase:t(process),base:fmt(minutes),result:fmt(minutes*(1-reduction))}),limits);
 };
 for(const v of p.growUpgrades)duration(v.item,'Crescita','crescita',v.reduction,p.growMinutes,'Si somma agli altri moduli di crescita. Il tempo di raccolta resta separato.');
 for(const v of p.freezeUpgrades)duration(v.item,'Congelamento','congelamento',v.reduction,p.freezeMinutes,'La riduzione si somma agli altri moduli e al bonus di distretto applicabile. Vale per il congelamento.');
 for(const [id,value] of Object.entries(repack.printers))duration(id,'Stampa etichette','riconfezionamento',value,repack.minutes,'Due slot per le stampanti. Le riduzioni si sommano.');
 for(const [id,value] of Object.entries(repack.toolboxes))put(id,'Capacità del banco','+'+value+' slot','Permette di riconfezionare fino a '+(1+value)+' Cargo nello stesso ciclo.','Un solo slot di capacità. Le due versioni sono alternative.');
 for(const u of cargo.upgrades){
   if(u.slots)put(u.id,'Apertura simultanea','+'+u.slots+' slot',t('Porta da {start} a {end} i Cargo apribili in parallelo.',{start:cargo.baseSlots,end:cargo.baseSlots+u.slots}),'Una sola morsa. Il tempo del singolo Cargo resta invariato.',[cargo.station]);
   else put(u.id,'Tempo di apertura','−'+pct(u.reduction)+' durata','Riduce del '+pct(u.reduction)+' il tempo di apertura dei Cargo compatibili.','Un esemplare per tipo. Le riduzioni si sommano sulla durata di base.',[cargo.station]);
 }
 put(cargo.unavailable,'Tempo di apertura','−'+pct(m.unavailableReduction)+' teorico','Nei dati è prevista una riduzione del tempo di apertura.','Non ottenibile nella versione di riferimento. Escluso dal configuratore.',[cargo.station]);
 for(const [id,n] of Object.entries(m.parallel)){
   const size=db.recipes.find(r=>r.mods.includes(id)).capacity;
   put(id,'Capacità del Lab Table','+'+n+' slot',t('Porta la capacità del Lab Table da {start} a {end} lavorazioni parallele.',{start:size,end:size+n}),'Il modulo amplia la capacità. Il tempo per unità rimane invariato.');
 }
 for(const [id,value] of Object.entries(m.reactor))put(id,'Qualità del reattore','Qualità · '+value,'Aumenta '+value+' la probabilità di ottenere cristalli di qualità superiore.','Percentuale esatta N/A. Ogni tipo si installa una volta, solo sui reattori indicati.');
 db.rules.slots.forEach(({name,unlock},i)=>{
   if(!unlock)return;
   const count=db.collections.filter(s=>s.slot===i+1).length;
   put(unlock,'Slot Collection','Slot '+(i+1)+' · '+name,'Sblocca lo slot delle Collection '+name+' sul tavolo. Nel catalogo ci sono '+count+' set per questo slot.','Ogni modulo abilita la propria categoria. La ricompensa dipende dalla cassa e dalla Notoriety.',['collection-table-uncommon']);
 });
 for(const [id,value] of Object.entries(m.desk.bonuses))put(id,'Laundering Desk','+'+pct(value)+' velocità',t('Aumenta del {rate} la velocità del Laundering Desk. Con un solo contatore si passa da {start} a {end} all’ora.',{rate:pct(value),start:money(m.desk.hourly),end:money(m.desk.hourly*(100+value)/100)}),'Richiede uno slot del Laundering Desk. I bonus di più contatori si sommano sulla velocità base.');
 for(const [id,{damage,intervalSeconds,movementPercent}] of Object.entries(m.wire)){
   const stat=t('christmas.wireDamage',{damage,seconds:intervalSeconds.toLocaleString(locale),rate:damage/intervalSeconds});
   put(id,t('christmas.slot'),stat,t('christmas.climb',{speed:movementPercent}),t('christmas.wireLimits'),m.wireFences);
 }
 for(const [id,n] of Object.entries(m.defense))put(id,'Protezione della base','+'+n+' difesa','Aumenta il livello di difesa della struttura di '+n+(n===1?' punto.':' punti.'),'Richiede lo slot Protection del Security System.');
 for(const [id,who] of Object.entries(m.alerts))put(id,'Avvisi della base','Avviso · '+who,'All’inizio di un’intrusione nel gioco avvisa '+who+'.','Richiede lo slot Special Module del Security System. Cambiano i destinatari dell’avviso.');
 // Parametri di catalogo distinti dalla disponibilità effettiva nella partita.
 const {station,slots,speed,cooling,cards}=m.crypto;
 const limits='Record tecnico della build '+db.rules.build+'. Disponibilità in partita e rendimento per ora da verificare.';
 put(speed.id,'Crypto Workbench','Velocità · '+pct(speed.speedupModifier*100),
   t('Il banco prevede {n} slot per aumentare la velocità. La durata effettiva del ciclo è N/A.',{n:slots.speed}),limits,[station]);
 put(cooling.id,'Crypto Workbench','Consumo risorsa · ×'+fmt(cooling.resourceDecreaseModifier),
   'Riduce il consumo della risorsa della scheda video. '+t('Il banco prevede {n} slot per il raffreddamento.',{n:slots.cooling}),limits,[station]);
 for(const [id,card] of Object.entries(cards))put(id,'Schede video · Crypto Workbench',
   'Potenza '+fmt(card.power)+' · Risorsa '+fmt(card.resourcePoints),
   (card.power===0?'La scheda guasta ha potenza e risorsa esaurite.':'La scheda fornisce potenza al banco e ha una riserva espressa in punti.')+
   ' Il banco prevede '+slots.cards+' slot per schede video.',limits,[station]);
 return effects;
}
const localized=new Map();
export function moduleEffects(item){
 if(!localized.has(locale))localized.set(locale,buildEffects());
 const effects=localized.get(locale);
 const effect=effects.get(item.id);
 if(!effect)return '';
 const peers=[...effects].filter(([,e])=>e.family===effect.family);
 return '<section data-module="'+item.id+'">'+section('Effetti del modulo')+
  '<div class="panel module-effect"><div class="effect-main"><strong>'+esc(effect.stat)+'</strong><span>'+esc(effect.family)+'</span></div>'+
  '<p>'+esc(effect.description)+'</p><p class="muted">'+esc(effect.limits)+'</p>'+
  (effect.targets.length?'<div class="mode-links">'+effect.targets.map(id=>link(byId.get(id))).join('')+'</div>':'')+
  (peers.length>1?'<div class="effect-peers">'+peers.map(([id,e])=>'<div class="'+(id===item.id?'chosen':'')+'">'+link(byId.get(id))+'<span>'+esc(e.stat)+'</span></div>').join('')+'</div>':'')+'</div></section>';
}
