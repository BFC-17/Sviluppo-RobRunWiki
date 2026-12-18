import {locale,languages,t} from './i18n.js';
const labels={it:['ITA','Italiano'],en:['ENG','English'],ru:['RU','Русский']};
function flag(lang){
 const rect=(fill,x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>';
 return '<svg viewBox="0 0 30 18" width="25" height="15" aria-hidden="true">'+rect('white',0,0,30,18)+
 (lang==='it'?rect('#009246',0,0,10,18)+rect('#ce2b37',20,0,10,18):
 lang==='ru'?rect('#0039a6',0,6,30,6)+rect('#d52b1e',0,12,30,6):
 '<path fill="#012169" d="M0 0H30V18H0Z"/><path stroke="white" stroke-width="4" d="M0 0L30 18M0 18L30 0"/><path stroke="#c8102e" stroke-width="1.5" d="M0 0L30 18M0 18L30 0"/>'+rect('white',11,0,8,18)+rect('white',0,5,30,8)+rect('#c8102e',13,0,4,18)+rect('#c8102e',0,7,30,4))+'</svg>';
}
export function languageMenu(){
 return '<details id="language" translate="no"><summary aria-label="'+t('Lingua')+' · '+labels[locale][1]+'">'+flag(locale)+'<b>'+labels[locale][0]+'</b> ▾</summary><div>'+
 languages.map(l=>'<button data-lang="'+l+'" lang="'+l+'" aria-pressed="'+(l===locale)+'">'+flag(l)+labels[l].join(' — ')+'</button>').join('')+'</div></details>';
}
export function bindLanguage(change){
 const menu=()=>document.querySelector('#language');
 document.addEventListener('keydown',e=>{
   const m=menu();if(!m?.open)return;
   if(e.key==='Escape'){m.open=false;m.querySelector('summary').focus()}
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){
     const list=[...m.querySelectorAll('button')],i=list.indexOf(document.activeElement);
     e.preventDefault();list[(i+(e.key==='ArrowDown'?1:i<0?0:-1)+list.length)%list.length].focus();
   }
 });
 document.addEventListener('click',e=>{
   const m=menu(),lang=e.target.closest('[data-lang]')?.dataset.lang;
   if(lang){change(lang);menu().querySelector('summary').focus()}
   else if(m&&!m.contains(e.target))m.open=false;
 });
 document.addEventListener('focusin',e=>{const m=menu();if(m&&!m.contains(e.target))m.open=false});
}
