import {locale,t} from './i18n.js';
import {consentManager,privacyKey} from './consent.js';

const tr=k=>t('legal.'+k);
export const pages=['privacy','cookies','terms','disclaimer','credits','contact'];
const links=(ids=pages)=>ids.map(id=>'<a href="/'+locale+'/'+id+'/">'+tr(id)+'</a>').join('');
const action=(id,label=id)=>'<button type="button" data-privacy="'+id+'">'+tr(label)+'</button>';
export function privacySection(){
 return '<section class="panel privacy-panel" translate="no" id="privacy-data"><h2>'+tr('data')+'</h2><p>'+tr('separate')+'</p><div class="legal-links">'+action('manage')+links()+'</div></section>';
}
export function creditsLink(){
 return '<p class="legal-links">'+links(['credits','disclaimer','contact'])+'</p>';
}
export function mountPrivacy(manager=consentManager()){
 const host=document.querySelector('#legal-links'),notice=document.querySelector('#privacy-note');
 const modal=document.createElement('dialog');
 modal.setAttribute('translate','no');
 modal.className='privacy-dialog';
 modal.setAttribute('aria-labelledby','privacy-heading');
 document.body.append(modal);
 const optional=manager.enabled.some(p=>p!=='functional');
 const configurable=manager.enabled.length>0;
 const buttons=()=>configurable?'<div class="consent-pair">'+action('accept',optional?'accept':'rememberFilters')+
   action('reject',optional?'reject':'discardFilters')+'</div>':'';
 const policies=()=>links(['privacy','cookies']);
 function draw(){
   document.querySelector('#privacy-status').textContent='';
   host.setAttribute('aria-label',tr('data'));
   host.innerHTML=links()+action('manage');
   notice.hidden=!!(manager.cmp||manager.current);
   notice.setAttribute('aria-labelledby','privacy-note-heading');
   notice.innerHTML=notice.hidden?'':'<div class="consent-copy"><h2 id="privacy-note-heading">'+tr('banner')+'</h2>'+
     '<p>'+tr(optional?'optional':'local')+'</p><div class="legal-links">'+policies()+'</div></div>'+
     '<div class="consent-controls">'+buttons()+action('manage','customize')+'</div>'+
     '<button type="button" class="consent-close" data-privacy="close" aria-label="'+tr('close')+'">×</button>';
 }
 function open(){
   if(manager.cmp){manager.cmp.open();return}
   const row=manager.current;
   const fields=['necessary',...manager.enabled].map(p=>{
     const enabled=p!=='necessary';
     return '<div class="privacy-field"><label>'+(enabled?'<input type="checkbox" aria-describedby="privacy-info-'+p+'" name="'+p+'" '+(row?.allowed[p]?'checked':'')+'> ':'')+tr(p)+'</label>'+
       '<small id="privacy-info-'+p+'">'+tr(enabled?p+'Info':'required')+'</small></div>';
   }).join('');
   modal.innerHTML='<h2 tabindex="-1" autofocus id="privacy-heading">'+tr('manage')+'</h2><p>'+tr(optional?'optional':'note')+'</p>'+fields+
     '<p class="legal-links">'+links()+'</p><p>'+tr('separate')+'</p>'+
     (row?'<p>'+tr('last')+' · '+new Date(row.date).toLocaleString(locale)+' · '+row.version+'</p>':'')+
     '<div class="legal-links">'+buttons()+(configurable?action('save'):'')+(row?action('forget'):'')+action('close')+'</div>';
   if(!modal.open)modal.showModal();
   modal.querySelector('h2').focus();modal.scrollTop=0;
 }
 let trigger;
 function handle(id,button){
   if(id==='manage'){trigger=button;return open()}
   if(manager.cmp)return;
   if(id==='forget')manager.forget();
   else if(id!=='close'||!manager.current){
     const values=Object.fromEntries(manager.enabled.map(p=>[p,id==='accept'||(id==='save'&&modal.querySelector('[name="'+p+'"]')?.checked)]));
     manager.choose(values);
   }
   if(modal.open)modal.close();
   draw();
   document.querySelector('#privacy-status').textContent=tr(manager.volatile?'memory':id==='forget'?'forgot':id==='close'?'ack':'saved');
   const target=trigger?.isConnected?trigger:button?.closest('dialog')||location.hash==='#/settings/privacy'
     ?document.querySelector('#privacy-data button')||host.querySelector('button'):document.querySelector('main')||host.querySelector('button');
   target.focus({preventScroll:true});trigger=null;
 }
 modal.addEventListener('cancel',e=>{e.preventDefault();handle('close')});
 document.addEventListener('click',e=>{
   const button=e.target.closest('[data-privacy]');
   if(button)handle(button.dataset.privacy,button);
 });
 function sync(){
   const wasOpen=modal.open;
   manager.restore();draw();if(wasOpen)open();
 }
 window.addEventListener('storage',e=>{if(e.key===privacyKey||e.key===null)sync()});
 window.addEventListener('pageshow',e=>{if(e.persisted)sync()});
 function route(){if(location.hash==='#/settings/privacy')open();else if(modal.open)modal.close()}
 window.addEventListener('hashchange',route);
 draw();route();
 return draw;
}
