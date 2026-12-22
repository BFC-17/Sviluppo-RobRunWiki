import {privacySection} from './privacy.js';
import {state,store,save,notify,heading,section,esc} from './ui.js';
import {resetShipmentPlan} from './shipments.js';
import {resetData} from './storage.js';
import {t} from './i18n.js';
const actions={
 server:['Nuovo server','Elimina tavoli, laboratori, Shipments, timer, inventario, progressi, garage, mappe, calcolatori e filtri. Conserva lingua, preferiti e grafica.'],
 plants:['Coltivazione','Elimina tavoli, moduli e impostazioni di coltivazione. I timer restano salvati.'],
 production:['Produzione','Elimina laboratori, moduli, piano, scorte e impostazioni di produzione. I timer restano salvati.'],
 shipments:['Shipments','Elimina obiettivi, sblocchi, percorso e profilo Shipments.'],
 timers:['Timer','Elimina timer attivi, in pausa, completati e preferenze del timer.'],
 favorites:['Preferiti','Elimina tutti i preferiti e i relativi filtri.'],
 preferences:['Preferenze','Ripristina lingua del browser, grafica, navigazione, filtri e ordinamenti.'],
 all:['Ripristina tutto','Elimina tutti i dati locali della Wiki, inclusi lingua, preferiti e grafica.']
};
export function settings(){
 return heading('Impostazioni')+privacySection()+section('Dati e preferenze')+
 '<label class="panel preference"><input type="checkbox" data-density '+(state.compact?'checked':'')+'> Vista compatta</label>'+
 '<div class="reset-list">'+Object.entries(actions).map(([id,[label,body]])=>
 '<div class="panel reset-row"><div><h3>'+esc(label)+'</h3><small>'+esc(body)+'</small></div><button data-reset="'+id+'" class="'+(id==='server'?'primary':'danger')+'">'+
 (id==='server'||id==='all'?label:'Azzera')+'</button></div>').join('')+'</div>';
}
export function resetDomain(id){
 if(!Object.hasOwn(actions,id))return false;
 const [name,body]=actions[id];
 if(!confirm(t(name)+'\n\n'+t(body)+'\n\n'+t('Confermi?')))return false;
 if(['shipments','server','all'].includes(id))resetShipmentPlan();
 if(id==='all'){
   if(!store.clear())return false;
 }else{
   resetData(state,id);
   if(!save())return false;
 }
 notify(t('Ripristino completato.',{},state.language));
 return true;
}
