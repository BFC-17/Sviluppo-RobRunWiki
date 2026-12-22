import {db,byId,objectLink,heading,option,esc,fmt,money,state,engine,save} from './ui.js';
import {t} from './i18n.js';
import {motor} from './garage.js';
import {plot,normalizeRaid,orders,filters,combinations,ranked,transportOptions,fleets,cargoDemand,fleetOrders} from './raid-model.js';

const tr=(k,p)=>esc(t('raid.'+k,p));
const link=(id,n)=>objectLink(byId.get(id),'sm',n==null?'':`<b>×${fmt(n)}</b>`);
const chip=s=>`<span class="raid-chip">${s}</span>`;
const tag=k=>chip(tr(({cost:'bestCost',waste:'bestWaste',racks:'bestRacks'})[k]||k));
const note=k=>`<p class="muted">${tr(k)}</p>`;
const select=(key,values,selected)=>`<label>${tr(key)}<select data-r="${key}">${values.map(v=>option(v,t('raid.'+v),selected)).join('')}</select></label>`;
const name=p=>tr(p.group)+(p.group==='secondary'?' '+p.i:'');
const reset=(key,label)=>`<button type="button" class="danger" data-act="${key}">${tr(label)}</button>`;
const metric=(k,v)=>`<div><small>${tr(k)}</small><strong>${v}</strong></div>`;
const line=(label,value)=>`<div class="raid-line"><span>${label}</span><b>${value}</b></div>`;
const total=(parts,key)=>parts.reduce((s,p)=>s+(p[key]||0),0);
function structurePicker(p){
 const {i,group,id}=p;
 const choices=Object.entries(db.raid.structures).filter(([,v])=>v.group===group);
 const list=choices.map(([key,r])=>option(key,(r.technical?t('raid.preview')+' · ':'')+byId.get(key).name+(r.level?' · '+t('raid.tier',{n:r.level}):'')+' · '+r.base+' + '+r.slots+' '+t('raid.slots'),id).replace('<option ',r.technical?'<option disabled ':'<option ')).join('');
 return `<label>${name(p)}<select data-r="slot${i}">${option('',t('raid.empty'),id)}${list}</select></label>`;
}
function structure(p){
 const {i,id,slots,free}=p;
 const contents=`<div class="raid-line">${objectLink(byId.get(id),'md')}<strong>${p.total}</strong></div>
 ${slots?`<div class="raid-line"><span>${tr('slots')} · ${slots-free}/${slots}</span><span>${tr('free',{n:free})}</span></div>
 <progress value="${slots-free}" max="${slots}" aria-label="${tr('slots')}"></progress>
 ${p.fuses.map(f=>{
   const r=byId.get(f.item),label=esc(r.name+' '+r.rarity);
   return `<div class="raid-fuse"><div>${link(f.item)}<small>${r.rarity} · +${f.power}</small></div>
     <input type="number" min="0" max="${free+f.n}" value="${f.n}" aria-label="${name(p)} · ${label}" data-r="${f.key}">
     <b>+${f.value}</b><button type="button" data-act="fill-${f.key}" title="${tr('fillHelp')}" aria-label="${tr('fill')} · ${label}">${tr('fill')}</button></div>`;
 }).join('')}
 ${line(tr('base')+' + '+tr('fuses')+' + '+tr('bonus'),p.base+' + '+p.added+' + '+p.bonus+' = '+p.total)}`:note('noPanel')}
 <div class="raid-controls">${slots?`<button data-act="wipe-${i}">${tr('remove')}</button>`:''}${reset('clear'+i,'clear')}</div>`;
 return `<article class="panel raid-structure" data-part="${i}"><h3>${name(p)}</h3>${contents}</article>`;
}
function combinationCard(row,parts,types){
 const list=qty=>qty.map((n,j)=>n?link(types[j].id,n):'').join('');
 return `<details class="raid-combo"><summary><span>${row.count} · ${tr(row.mixed?'mixed':'single')}</span>
 <span>${row.best.map(tag).join('')}${!row.waste?tag('exact'):''}</span></summary>
 <div class="raid-links">${list(row.qty)}</div>
 ${line(tr('power')+' · '+tr('waste'),fmt(row.power)+' · +'+fmt(row.waste))}
 ${line(tr('placement'),tr('elapsed',{n:fmt(row.count*db.raid.timing.decoderSeconds)}))}
 ${Number.isFinite(row.cost)?line(tr('cost'),money(row.cost)):''}
 <div class="raid-steps">${row.steps.map(s=>`<div><small>${name(parts[s.i])} · ${s.power}/${parts[s.i].total}</small><div class="raid-links">${list(s.qty)}</div></div>`).join('')}</div></details>`;
}
function results(parts,form){
 const requirement=total(parts,'total');
 const types=Object.entries(db['module-effects'].breaching).map(([id,power])=>({
   id,power,cost:engine.sale(byId.get(id).base,'fence',state.level).final??Infinity
 }));
 const rows=ranked(combinations(parts,types),form.filter,form.order);
 return `<div class="raid-results"><section class="panel raid-total"><h2>${tr('requirement')}</h2>
 <output aria-live="polite" data-requirement>${fmt(requirement)}</output>
 <div class="raid-metrics">${['base','added','bonus'].map(k=>metric(k,total(parts,k))).join('')}</div>
 ${parts.filter(p=>p.id).map(p=>line(name(p)+' · '+esc(byId.get(p.id).name),p.base+' + '+p.added+' + '+p.bonus+' = '+p.total)).join('')}
 ${note('independent')}
 <div class="raid-links">${types.map(d=>link(d.id)+'<b>−'+d.power+'</b>').join('')}</div>
 ${note('economy')}<p class="muted">${tr('timing',db.raid.timing)}</p></section>
 <section class="panel"><h2>${tr('combos')}</h2><div class="raid-controls">${select('order',orders,form.order)}${select('filter',filters,form.filter)}</div>
 <div class="raid-scroll">${rows.length?rows.map((r,i)=>combinationCard(r,parts,types).replace('<details ',i?'<details ':'<details open ')).join(''):note(requirement?'noMatches':'start')}</div></section></div>`;
}
export function raidPage(){
 const form=normalizeRaid(db,state.forms.raid),parts=plot(db,form);
 return heading('Raid Calculator','raid.intro')+`<div class="raid" data-raid="plot">
 <div class="raid-controls"><label><input type="checkbox" data-r="bunker" ${form.bunker?'checked':''}> ${tr('bunker',{n:db.raid.bunker})}</label>
 <button data-act="configure">${tr('configure')} ↓</button>${reset('all','reset')}</div>
 ${results(parts,form)}
 <div class="raid-grid">
 <div class="panel raid-pickers">${parts.map(structurePicker).join('')}</div>
 ${parts.filter(p=>p.id).map(structure).join('')}</div>
 <button data-act="show">↑ ${tr('show')} · ${fmt(total(parts,'total'))}</button>${note('sources')}<div class="raid-links">${link('master-key-epic')}${link('eviction-right-exotic')}</div></div>`;
}
let transport;
function recommendation(row){
 return `<article class="raid-fleet">
 <div class="raid-line"><strong>${tr('fleet',{n:row.vehicles,seats:row.seats})}</strong><b>${tr('slots')} · ${row.capacity}</b></div>
 <div class="raid-links">${row.best.map(tag).join('')}${row.racks?'':tag('stock')}${row.waste?'':tag('exact')}</div>
 ${row.cars.map(p=>`<div class="raid-car"><div>${link(p.car.id)}<small>${tr('base')} ${p.car.capacity} + ${p.capacity-p.car.capacity} = ${p.capacity} · ${p.car.price==null?tr('rental'):money(p.car.price)}</small></div>
 <div>${p.picks.map(x=>`<div>${link(x.item)}<small>${tr('tier',{n:x.level})} · +${x.delta[0]} · ${money(x.price)}</small></div>`).join('')||tag('stock')}</div></div>`).join('')}
 ${line(tr('waste')+' · '+tr('racks'),row.waste+' · '+row.racks)}
 ${row.cost==null?'':line(tr('cost'),money(row.cost))}</article>`;
}
function fleetView(room,form){
 const players=[1,2,3].includes(form.players)?form.players:1;
 const order=fleetOrders.includes(form.sortFleet)?form.sortFleet:'vehicles';
 const [min,max]=room.cargo||[];
 if(max===0)return `<section class="panel raid-inventory"><h3>${tr('fleetTitle')}</h3>
 ${note('emptyLoad')}<a class="btn" href="#/scheda/${room.requires}/guida">${tr('fromVault')} →</a></section>`;
 const count=Number.isSafeInteger(form.load)&&form.load>=0&&form.load<=9999?form.load:max??room.estimate;
 const demand=cargoDemand(db,room,count);
 transport??=transportOptions(motor);
 const sorted=fleets(transport,players,demand,order);
 const first=sorted[0];
 // Show the best eligible fleet of each size, including smaller teams.
 const sizes=new Set();
 const representatives=sorted.filter(r=>!sizes.has(r.vehicles)&&sizes.add(r.vehicles));
 const choices=[...new Set([...representatives,...sorted])];
 const button=(key,value,label,on)=>`<button type="button" data-act="${key}${value}" aria-pressed="${on}">${label}</button>`;
 return `<section class="panel"><h3>${tr('fleetTitle')}</h3>
 <div class="raid-controls">${['solo','duo','trio'].map((k,i)=>button('team',i+1,tr(k),players===i+1)).join('')}</div>
 <div class="raid-controls">${min!=null&&min!==max?button('load',min,tr('min')+' '+min,count===min)+button('load',max,tr('max')+' '+max,count===max):''}
 <label>${tr('custom')}<input data-r="load" type="number" min="0" max="9999" value="${count??''}"></label>
 ${select('sortFleet',fleetOrders,order)}</div>
 ${note('manual')}
 ${first?`<div class="raid-line raid-demand"><strong>${tr('required')} · ${fmt(demand)}</strong><b>${tr('trips',{n:first.trips})}</b></div>
 ${first.trips>1?note('multiple'):''}
 ${choices.slice(0,3).map(recommendation).join('')}
 ${choices.length>3?`<details><summary>${tr('more')}</summary>${choices.slice(3,10).map(recommendation).join('')}</details>`:''}`:note(count?'noMatches':'emptyLoad')}
 ${note('vehicleNote')}</section>`;
}
export function cargoTypes(room){
 const {variants=[]}=room,max=room.cargo?.[1];
 return `${variants.length?`<p>${tr('guaranteed',{n:room.guaranteed,extra:max-room.guaranteed})}</p><div class="raid-links">${variants.map(id=>link(id)).join('')}</div>`:''}
 ${room.reported?`<p>${tr('reported')}</p><div class="raid-links">${room.reported.map(([id,n])=>link(id,n)).join('')}</div>`:''}
 ${room.random?`<p>${tr('possible')}</p>${room.random.map(id=>link(id)).join('')}`:''}`;
}
export function cargoAmount(room){
 if(!room.cargo)return '≈ '+room.estimate;
 const [min,max]=room.cargo;
 return min===max?String(min):min+'–'+max;
}
function loot(room){
 const [min,max]=room.cargo||[];
 const slots=x=>cargoDemand(db,room,x);
 const mapped=room.plan!=null;
 const variable=mapped&&min<max;
 const required=variable?'occupied':room.estimate?'estimate':'recommended';
 const capacity=room.estimate?'≈ '+slots(room.estimate):slots(max);
 return `<h3>${tr('loot')}</h3>
 ${line(tr(mapped?'cargo':'observed'),cargoAmount(room))}
 ${variable&&min?line(tr('fixed'),min):''}
 ${variable||room.floorSpots?line(tr('randomSpots'),room.floorSpots??max-min):''}
 ${max===0?'':`<div class="raid-demand"><strong>${tr('required')}</strong>
 ${min>0&&min!==max?`<div class="raid-metrics">${metric('min',slots(min))}${metric('max',slots(max))}${metric('recommended',slots(max))}</div>`:line(tr(required),capacity)}</div>`}
 ${cargoTypes(room)}
 ${variable||!mapped?note('random'):''}
 ${mapped?`<a class="raid-plan" href="${esc(db.raid.sources.floorPlans+room.plan)}" target="_blank" rel="noopener noreferrer">${tr('plan')} ↗</a>`:''}
 <h3>${tr('additional')}</h3>
 ${room.note?note(room.note):''}
 ${line(tr('cabinets'),room.cabinets)}
 ${line((room.cash?link('cash-uncommon')+' ':'')+tr('cash'),room.cash)}
 ${room.cashRanges?line(tr('range'),room.cashRanges.map(range=>range.map(money).join(' – ')).join(' / ')):''}
 ${room.goldPiles?line(tr('goldCount'),room.goldPiles+' × '+room.barsPerPile+' = '+(room.goldPiles*room.barsPerPile)):''}
 ${room.bushes?`<p>${tr('bushPossible')}</p><div class="raid-links">${room.bushes.map(id=>link(id)).join('')}</div>`:''}
 ${room.loot?`<p>${tr('possible')}</p><div class="raid-links">${room.loot.map(id=>link(id)).join('')}</div>`:''}
 ${room.next?line(tr('next'),link(room.next)):''}`;
}
export function roomGuide(record){
 const room=db.raid.rooms[record.id];
 if(!room)return '';
 const use=db.cartography.keyUses[record.id];
 const pin=db.maps.find(m=>m.id==='city').points.find(p=>p.id===(use?.pin||'poi-looty-bay-bank'));
 const computers=room.computers;
 return `<section class="raid raid-room" data-raid="${record.id}"><h2>${tr('room')}</h2>
 <p>${esc(pin?.name||record.name)} · ${tr('scope')}</p>
 <div class="raid-results${room.cargo?.[1]===0?' raid-no-cargo':''}"><section class="panel"><h3>${tr('equipment')}</h3>
 <div class="raid-links">${room.requires?link(room.requires,1):''}${link(record.id,1)}</div>
 ${line(tr('safes'),room.safes)}
 ${room.tools?line(tr('boxTool'),room.tools.map(id=>link(id)).join('')):''}
 ${room.safes?`${line(link('mini-drill-epic',room.safes),tr('uses',{n:room.safes}))}${note('singleDrill')}<small>${tr('safeTime',{n:db.raid.safeSeconds})}</small>
 ${line(link('code-tablet-epic-2'),tr('tablet',{n:room.safes,max:db.raid.tabletCapacity}))}`:''}
 ${line(tr('computers'),computers)}
 ${computers?`${line(link('usb-hacking-tool-legendary-2',1),tr('uses',{n:computers}))}
 ${line(tr('points'),computers+' × '+room.usb+' = '+(computers*room.usb))}
 <p class="muted">${tr('usb',{max:db.raid.usbCapacity})}</p>`:''}
 ${loot(room)}</section>${fleetView(room,state.forms['raid-'+record.id]||{})}</div></section>`;
}

export function mountRaid(refresh,record,openGuide=false){
 const root=document.querySelector('[data-raid]');
 const title=document.querySelector('main .item-title');
 if(title&&record){
   const id=record.id,effects=db['module-effects'];
   if(db.raid.rooms[id]){
     const jump=document.createElement('button');
     jump.className='raid-jump';
     jump.textContent=t('raid.room')+' ↓';
     jump.onclick=()=>{
       root.tabIndex=-1;
       root.focus({preventScroll:true});
       root.scrollIntoView({block:'start'});
     };
     title.after(jump);
     if(openGuide)jump.click();
   }else if(db.raid.structures[id]||effects.defense[id]||effects.breaching[id]){
     title.insertAdjacentHTML('afterend',`<a class="btn raid-jump" href="#/raid">${esc(t('Raid Calculator'))} ↗</a>`);
   }
 }
 if(!root)return;
 const isPlot=root.dataset.raid==='plot';
 const key=isPlot?'raid':'raid-'+root.dataset.raid;
 function apply(el){
   const {r,act}=el.dataset;
   if(act==='configure'||act==='show'){
     const target=root.querySelector(act==='show'?'.raid-results':'.raid-grid');
     target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start'});return;
   }
   const f={...state.forms[key]};
   if(r){
     if(r.startsWith('slot'))for(const id of Object.keys(db['module-effects'].defense))delete f[r.at(-1)+'-'+id];
     f[r]=el.type==='checkbox'?el.checked:el.type==='number'?el.value===''?null:Number(el.value):el.value;
   }else if(act==='all'){
     if(!confirm(t('raid.confirm')))return;
     delete state.forms[key];save();refresh();return;
   }else if(act.startsWith('team'))f.players=Number(act.slice(4));
   else if(act.startsWith('load'))f.load=Number(act.slice(4));
   else{
     const i=Number(act.startsWith('clear')?act.at(-1):act[5]);
     const part=plot(db,f)[i];
     if(!part?.id)return;
     for(const fuse of part.fuses)f[fuse.key]=act==='fill-'+fuse.key?part.slots:0;
     if(act.startsWith('clear'))delete f['slot'+i];
   }
   state.forms[key]=isPlot?normalizeRaid(db,f):f;
   const field=r?'data-r':'data-act',value=r||act;
   const y=el.getBoundingClientRect().top;
   save();refresh();
   const replacement=document.querySelector('[data-raid] ['+field+'="'+value+'"]');
   if(replacement){
     replacement.focus({preventScroll:true});
     window.scrollBy(0,replacement.getBoundingClientRect().top-y);
   }
 }
 root.addEventListener('click',e=>{
   const button=e.target.closest('[data-act]');
   if(button)apply(button);
 });
 root.addEventListener('change',e=>{
   if(e.target.dataset.r&&e.target.type!=='number')apply(e.target);
 });
 root.addEventListener('input',e=>{
   const el=e.target;
   if(el.type!=='number'||!el.dataset.r)return;
   if(el.value==='')return;
   el.value=Math.max(Number(el.min),Math.min(Number(el.max),Math.trunc(el.valueAsNumber)||0));
   apply(el);
 });
 root.addEventListener('change',e=>{
   if(e.target.type==='number'&&e.target.value==='')apply(e.target);
 });
}
