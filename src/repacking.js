import {db,engine,state,form,field,metrics,fmt,money,batchPrices,section,link} from './ui.js';
import {repackingScenario} from './production-model.js';

export const repack=(level=state.level)=>repackingScenario(db,engine,form('repack'),level);

export function repackingPanel(){
 const key='repack',f=form(key),r=repack(),rule=db.rules.production.repacking;
 const toggle=[['off','Assente'],['on','Presente']];
 const options=db.byId.get(rule.input).offers.map(o=>[o.vendorId,o.vendor+' · '+money(o.price)]);
 return section('Rendimento del riconfezionamento')+'<p>Ogni ciclo trasforma un lotto di Contraband Cargo. Scegli i moduli installati e il luogo di acquisto. Il prodotto si vende allo Smuggler.</p><div class="fields">'+
   field(key,'vendor','Acquisto del Cargo',f.vendor||'motel-cargo',{options:[...options,['manual','Costo personale']]})+
   (f.vendor==='manual'?field(key,'unitCost','Costo per unità',f.unitCost):'')+
   field(key,'expenses','Spese extra per ciclo',f.expenses??0)+
   field(key,'district','Bonus Black Market (ipotesi)',f.district||'off',{options:toggle})+
   Object.keys(rule.printers).map(id=>field(key,id,'Label Printer · '+db.byId.get(id).rarity,f[id]||'off',{options:toggle})).join('')+
   field(key,'toolbox','Tool Box',f.toolbox||'',{options:[['','Assente'],...Object.keys(rule.toolboxes).map(id=>[id,db.byId.get(id).rarity])]})+'</div>'+
   metrics([['Prodotto',link(r.out)],['Cargo per lotto pieno',fmt(r.capacity)],['Durata (min)',fmt(r.minutes)],['Investimento',money(r.investment)]])+
   batchPrices('repack-levels',r.out,repack)+
   '<p class="source">Stima a lotti pieni e cicli consecutivi. I tempi di rifornimento, trasporto e attesa dipendono dalla sessione. L’effetto di Black Market sulle celle adiacenti è da confermare. <a href="'+db.rules.sources.settlementBenefits+'">Bonus di zona</a></p>';
}
