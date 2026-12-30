import {socialLinks} from './social-links.mjs';
import {metadata} from './seo-head.mjs';
import {languages,parseLocale} from '../src/i18n.js';
import {storageKey,legacyKey} from '../src/storage.js';
import {privacyKey,policyVersion} from '../src/consent.js';
import {pages} from '../src/privacy.js';

const sections={
 privacy:['who','device','hosting','webAnalytics','mail','basis','recipients','rights','safety','external'],
 cookies:['storage','webAnalytics','progress','external'],
 terms:['independent','usage','accuracy','limits','rightsGame','support'],
 disclaimer:['independent','accuracy','limits','removal'],
 credits:['independent','rightsGame','origins','removal'],
 contact:['support','requests','removal','mail']
};
const external={
 webAnalytics:[['Cloudflare Web Analytics','https://developers.cloudflare.com/web-analytics/']],
 hosting:[['Cloudflare','https://www.cloudflare.com/privacypolicy/']],
 rights:[['Garante','https://www.garanteprivacy.it/']],
 mail:[['Gmail','https://policies.google.com/privacy']],
 rightsGame:[['gameTerms','https://store.steampowered.com/eula/4262460_eula_0']],
 origins:[['Steam','https://store.steampowered.com/app/4262460/ROB_RUN/'],['Kefir','https://kefirgames.com/games/rob-run'],['ROB RUN City','https://robrun.city/'],['MetaForge','https://metaforge.app/rob-run/']]
};
const email='robrunwiki@gmail.com';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function inventory(t){
 const rows=[
  [storageKey,'functional','gameUse','gameTime','gameConsent','deleteGame'],
  [legacyKey,'functional','legacyUse','legacyTime','no','deleteGame'],
  [privacyKey,'necessary','noticeUse','noticeTime','no','deleteNotice']
 ];
 return rows.map(([key,...fields])=>{
   const values=['localStorage','RobRunWiki · robrunwiki.pages.dev',...fields.map(t)];
   return '<table><caption><code>'+key+'</code></caption><tbody>'+
    ['tech','provider','category','purpose','duration','consent','delete'].map((k,i)=>'<tr><th scope="row">'+t(k)+'</th><td>'+values[i]+'</td></tr>').join('')+'</tbody></table>';
 }).join('');
}
export function generateLegal(read){
 const files=new Map();
 for(const lang of languages){
   const yaml=parseLocale(read('src/locales/'+lang+'.yaml'));
   const t=k=>{
     const text=yaml['legal.'+k];
     if(!text)throw Error(lang+' · legal.'+k);
     return esc(text);
   };
   const mail='<a href="mailto:'+email+'">'+email+'</a>';
   const link=(code,id,label,current)=>'<a href="/'+code+'/'+id+'/" hreflang="'+code+'"'+(current?' aria-current="page"':'')+'>'+label+'</a>';
   for(const id of pages){
     const body=sections[id].map(k=>{
       const refs=(external[k]||[]).map(([name,url])=>'<a rel="noreferrer" href="'+url+'">'+(yaml['legal.'+name]?t(name):name)+'</a>');
       if(['support','requests','removal'].includes(k))refs.push(mail);
       return '<section><h2>'+t(k)+'</h2><p>'+t(k+'Text')+'</p>'+refs.join(' · ')+(k==='progress'?inventory(t):'')+'</section>';
     }).join('');
     const description=t(sections[id][0]+'Text').replace(/&(?:amp|lt|gt|quot);/g,value=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"'}[value]));
     const head=metadata({lang,route:id,title:yaml['legal.'+id]+' · ROB RUN Wiki',description,structured:false});
     const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+
       '<meta name="referrer" content="no-referrer">'+head+
       '<link rel="icon" href="/assets/favicon.svg" sizes="any"><link rel="stylesheet" href="/assets/privacy.css"><link rel="stylesheet" href="/assets/social.css"></head><body class="legal-page"><main>'+
       '<div class="legal-social-top"><a class="brand" href="/"><img src="/assets/rob-run-wiki.svg" alt="ROB RUN Wiki by BFC &amp; Doke">← '+t('back')+'</a>'+socialLinks(lang,{compact:true})+'</div>'+
       '<nav aria-label="'+t('lang')+'">'+languages.map(code=>link(code,id,{it:'Italiano',en:'English',ru:'Русский'}[code],lang===code)).join('')+'</nav>'+
       '<h1>'+t(id)+'</h1><p class="edition">'+t('edition')+' '+policyVersion+'</p>'+
       '<p>'+t('owner')+' · RobRunWiki · '+mail+'</p><nav aria-label="'+t('data')+'"><a href="/#/settings/privacy">'+t('manage')+'</a><a href="/#/settings">'+t('reset')+'</a></nav>'+
       (id==='contact'?'<section><h2>'+t('contactSocial')+'</h2>'+socialLinks(lang)+'</section>':'')+
       body+'<footer><strong>ROB RUN Wiki · BFC &amp; Doke</strong>'+socialLinks(lang)+'<nav aria-label="ROB RUN Wiki">'+pages.map(p=>link(lang,p,t(p),id===p)).join('')+'<a href="/#/fonti">'+t('source')+'</a><a href="/#/settings/privacy">'+t('manage')+'</a></nav></footer></main></body></html>';
     files.set(lang+'/'+id+'/index.html',html);
   }
 }
 return files;
}
