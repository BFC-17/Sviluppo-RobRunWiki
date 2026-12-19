import {db,byId,link,fmt,money,pct,metrics,section,form,cell,table} from './ui.js';
import {opening,combinations} from './workbench-model.js';
import {t} from './i18n.js';
const rule=db.workbench;
function time(seconds){
 const s=Math.round(seconds);
 return [Math.floor(s/3600)?Math.floor(s/3600)+' h':'',Math.floor(s/60)%60?Math.floor(s/60)%60+' min':'',s%60||!s?s%60+' s':''].filter(Boolean).join(' ');
}
export function workbench(cargo){
 if(!rule.cargo.includes(cargo.id))return '';
 const scope='workbench',chosen=rule.upgrades.filter(u=>form(scope)[u.id]==='on').map(u=>u.id);
 const value=opening(cargo,rule,chosen,byId);
 if(!value)return '<div class="panel copy">'+link(byId.get(rule.station))+' · '+t('christmas.noDuration')+'</div>';
 const modules=rule.upgrades.map(u=>'<div class="bench-slot">'+link(byId.get(u.id))+
   '<label><input type="checkbox" data-bench="'+u.id+'" '+(chosen.includes(u.id)?'checked':'')+'> '+(u.slots?'+1 slot':'−'+pct(u.reduction)+' durata')+' · '+money(byId.get(u.id).list)+'</label></div>').join('');
 const rows=combinations(rule).map(ids=>{
   const a=opening(cargo,rule,ids,byId);
   const row=[cell(ids.length,ids.map(id=>link(byId.get(id))).join('<br>')||'Standard'),cell(a.slots),cell(a.reduction,pct(a.reduction)),cell(a.rate,'+'+pct(a.rate)),cell(a.seconds,time(a.seconds)),cell(a.saved,time(a.saved)),cell(a.cost,money(a.cost))];
   row.active=ids.length===chosen.length&&chosen.every(k=>ids.includes(k));return row;
 });
 return '<section class="bench" data-opening="'+cargo.id+'">'+section('Apertura')+'<div class="panel"><div class="bench-heading">'+link(byId.get(rule.station))+'<span>Durata standard · <b>'+time(value.base)+'</b></span></div>'+
   '<div class="bench-slots">'+modules+'</div>'+
   '<div aria-live="polite" data-opening-seconds="'+value.seconds+'">'+metrics([['Tempo di apertura',time(value.seconds)],['Tempo risparmiato',time(value.saved)],['Riduzione durata',pct(value.reduction)],['Velocità per slot','+'+pct(value.rate)],['Slot attivi',fmt(value.slots)],['Costo moduli',money(value.cost)],['Cargo / ora',fmt(value.hourly)],['Cargo / 24 ore',fmt(value.daily)]])+'</div>'+
   '<p class="muted">Ogni attrezzo si installa una volta. I due utensili riducono la durata base del 20% ciascuno. La morsa aggiunge uno slot parallelo. Le medie teoriche presuppongono slot sempre pieni e nessuna pausa.</p>'+
   '<p class="source">'+link(byId.get(rule.unavailable))+' non ottenibile nella versione di riferimento. Le bilance sono dedicate al Lab Table.</p></div>'+
   '<details open><summary>Confronto delle configurazioni</summary>'+table('opening-'+cargo.id,['Moduli','Slot','Riduzione tempo','Velocità per slot','Durata','Risparmio','Costo moduli'],rows)+'</details></section>';
}
