import {siteOrigin,wikiPath} from '../src/urls.js';
import {languages} from '../src/i18n.js';

export const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json=value=>JSON.stringify(value).replaceAll('<','\\u003c');

export function metadata({lang,route,title,description,kind='WebPage',crumbs=[],image='/assets/looty-bay.jpg',index=true,datePublished,structured=true}){
 const url=siteOrigin+wikiPath(lang,route),esc=escapeHTML;
 const nodes=[{'@type':kind,'@id':url+'#page',url,name:title,description,inLanguage:lang,
   ...(datePublished?{datePublished,headline:title,image:siteOrigin+image,publisher:{'@type':'Organization',name:'ROB RUN Wiki'}}:{}),...(crumbs.length>1?{breadcrumb:{'@id':url+'#breadcrumbs'}}:{})}];
 if(!route)nodes.push({'@type':'WebSite','@id':siteOrigin+'/#website',url:siteOrigin+'/',name:'ROB RUN Wiki',inLanguage:languages});
 if(crumbs.length>1)nodes.push({'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:crumbs.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:siteOrigin+wikiPath(lang,path)}))});
 return '<title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'">'+
   '<link rel="canonical" href="'+url+'">'+
   (index?[...languages,'x-default'].map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+siteOrigin+wikiPath(code==='x-default'?'en':code,route)+'">').join(''):'<meta name="robots" content="noindex">')+
   Object.entries({'og:type':kind==='Article'?'article':'website','og:site_name':'ROB RUN Wiki','og:title':title,'og:description':description,'og:url':url,
     'og:image':siteOrigin+image,'og:image:alt':title,'og:locale':{it:'it_IT',en:'en_US',ru:'ru_RU'}[lang]}).map(([k,v])=>'<meta property="'+k+'" content="'+esc(v)+'">').join('')+
   Object.entries({'twitter:card':image==='/assets/looty-bay.jpg'?'summary_large_image':'summary','twitter:title':title,'twitter:description':description,'twitter:image':siteOrigin+image,'twitter:image:alt':title}).map(([k,v])=>'<meta name="'+k+'" content="'+esc(v)+'">').join('')+
   (structured?'<script type="application/ld+json">'+json({'@context':'https://schema.org','@graph':nodes})+'</script>':'');
}
