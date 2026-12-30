import {socialLinks} from './social-links.mjs';
import {languages,parseLocale} from '../src/i18n.js';
import {categoryDescriptions,group,sections,titles,typesIT} from '../src/catalog.js';
import {patches} from '../src/patches.js';
import {pages as legalPages} from '../src/privacy.js';
import {siteOrigin,wikiPath} from '../src/urls.js';
import {escapeHTML as esc,metadata} from './seo-head.mjs';

const tools={
 economia:['Confronta entrate, costi e prezzi di vendita ai livelli di Notoriety.','Compare earnings, costs and sale prices across Notoriety levels.','Сравните доходы, расходы и цены продажи на уровнях известности.'],
 mappa:['Consulta luoghi, negozi, contenitori e punti di consegna di Looty Bay.','Explore Looty Bay locations, shops, containers and delivery points.','Изучите места, магазины, контейнеры и точки доставки в Лути-Бэй.'],
 shipments:['Consulta i rami di ricerca, i requisiti e il piano Shipments.','Explore research branches, requirements and the Shipments planner.','Посмотрите ветки исследований, требования и план поставок.'],
 notoriety:['Esplora i livelli di Notoriety e il loro effetto sui prezzi.','Explore Notoriety levels and their effect on prices.','Узнайте, как уровни известности влияют на цены.'],
 calcolatore:['Scegli un carico e un veicolo per stimare capacità, spese e ricavo del viaggio.','Choose a cargo and vehicle to estimate trip capacity, costs and proceeds.','Выберите груз и транспорт, чтобы оценить вместимость, расходы и доход рейса.'],
 raid:['Stima risorse e costi di un raid in ROB RUN usando i moduli difensivi del gioco.','Estimate ROB RUN raid resources and costs using in-game defense modules.','Рассчитайте ресурсы и стоимость рейда в ROB RUN с учётом защитных модулей игры.'],
 confronta:['Affianca oggetti e varianti per confrontare le caratteristiche note.','Compare known properties of items and their variants side by side.','Сравните известные характеристики предметов и вариантов.'],
 'confronta-armi':['Confronta il danno, la gittata e le munizioni delle armi di ROB RUN.','Compare ROB RUN weapon damage, range and ammunition.','Сравните урон, дальность и боеприпасы оружия ROB RUN.'],
 'confronta-armature':['Confronta protezione e prestazioni delle armature.','Compare armor protection and performance.','Сравните защиту и характеристики брони.'],
 'confronta-veicoli':['Confronta modelli, prestazioni e configurazioni dei veicoli.','Compare vehicle models, performance and configurations.','Сравните модели, характеристики и комплектацию транспорта.'],
 plants:['Pianifica coltivazioni e cicli di raccolta della base.','Plan base growing and harvesting cycles.','Спланируйте выращивание и сбор урожая на базе.'],
 production:['Pianifica ricette, materiali e cicli delle postazioni.','Plan recipes, materials and workstation cycles.','Спланируйте рецепты, материалы и циклы рабочих станций.'],
 fonti:['Consulta le fonti e il metodo di verifica dei dati della wiki.','Read the wiki’s sources and data verification method.','Посмотрите источники и метод проверки данных вики.'],
 timers:['Gestisci i timer personali della wiki.','Manage your wiki timers.','Управляйте личными таймерами.'],
 favorites:['Apri i preferiti salvati su questo dispositivo.','Open the favorites saved on this device.','Откройте избранное на этом устройстве.'],
 settings:['Gestisci le impostazioni e i salvataggi locali.','Manage settings and local saved data.','Управляйте настройками и локальными сохранениями.']
};
const guides={
 calcolatore:[
   'Confronta il numero di carichi trasportabili e il ricavo netto dopo le spese. Le schede Cargo riportano il valore e i tempi di apertura documentati.',
   'Compare how many loads fit and what the trip earns after costs. Cargo entries list documented values and opening times.',
   'Сравните вместимость и чистый доход рейса после расходов. В карточках грузов указаны известные цены и время вскрытия.'
 ],
 raid:[
   'Seleziona la configurazione delle difese e confronta i consumi delle opzioni disponibili. Le stime dipendono dai moduli selezionati e dai dati della versione riportata nella wiki.',
   'Select a defense configuration and compare the resources required by each option. Estimates depend on the selected modules and the game version documented in the wiki.',
   'Выберите конфигурацию защиты и сравните расход ресурсов для доступных вариантов. Расчёты зависят от выбранных модулей и версии игры, указанной в вики.'
 ],
 shipments:[
   'Il piano riunisce le dipendenze condivise e mostra i costi rimanenti. Lo stato delle ricerche è conservato sul dispositivo.',
   'The planner combines shared prerequisites and shows remaining costs. Research progress is stored on the device.',
   'План объединяет общие требования и показывает оставшиеся расходы. Прогресс исследований хранится на устройстве.'
 ]
};
const privateRoutes=new Set(['timers','favorites','settings']);
const names={
 home:['ROB RUN Wiki e database di gioco','ROB RUN Wiki and Game Database','ROB RUN Wiki и база данных игры'],
 patch:['Note sulla patch','Patch Notes','Обновления'],
 list:['Consulta il catalogo','Browse the catalog','Смотреть каталог'],
 data:['Dati di gioco','Game data','Данные игры'],
 related:['Schede collegate','Related entries','Связанные страницы'],
 notFound:['Pagina non trovata','Page not found','Страница не найдена'],
 language:['Lingua','Language','Язык'],
 menu:['Esplora la wiki','Explore the wiki','Разделы вики'],
 source:['Fonte ufficiale Steam','Official Steam announcement','Официальная новость Steam'],
 homeCopy:['Wiki indipendente di ROB RUN. Esplora armi, oggetti, veicoli, Collection e aggiornamenti, oppure pianifica carichi e raid con i calcolatori.','Independent ROB RUN wiki. Browse weapons, items, vehicles, collections and patch notes, or plan cargo and raids with the calculators.','Независимая вики ROB RUN. Изучите оружие, предметы, транспорт, коллекции и обновления или воспользуйтесь калькуляторами грузов и рейдов.'],
 item:['Scheda del database di ROB RUN.','ROB RUN database entry.','Запись в базе данных ROB RUN.']
};
const local=(variants,lang)=>variants[languages.indexOf(lang)];
const abs=path=>'/'+path;
const indexKey=path=>path.slice(1)+'index.html';
const money=(value,lang)=>new Intl.NumberFormat(lang,{style:'currency',currency:'USD',maximumFractionDigits:0}).format(value);
const plain=value=>String(value??'').replace(/<[^>]*>/g,'').trim();
const excerpt=value=>value.length>175?value.slice(0,170).replace(/\s+\S*$/,'')+'…':value;
const list=links=>'<ul class="seo-list">'+links.map(link=>'<li>'+link+'</li>').join('')+'</ul>';

function shell(template,{lang,route,head,body,nav,footer,fixed=false}){
 return template.replace('<html lang="en">','<html lang="'+lang+'"'+(fixed?' data-wiki-route="'+esc(route)+'"':'')+'>')
   .replace(/<title>[^<]*<\/title>/,()=>head)
   .replace(/<meta name="google-site-verification"[^>]*>/,tag=>fixed?'':tag)
   .replace(/\b(src|href)="((?:assets|src)\/[^"]+)"/g,'$1="/$2"')
   .replace('href="#/"','href="'+wikiPath(lang)+'"')
   .replace('<main id="content" tabindex="-1"><p>…</p></main>',()=>'<main id="content" tabindex="-1">'+body+'</main>')
   .replace('</nav>',()=>nav+'</nav>')
   .replace('<!-- wiki-social-header -->',()=>socialLinks(lang,{compact:true}))
   .replace('<!-- wiki-social-footer -->',()=>socialLinks(lang))
   .replace('<nav id="legal-links" class="legal-links" translate="no"></nav>',()=>'<nav id="legal-links" class="legal-links" translate="no">'+footer+'</nav>');
}

export function generateSEO(read,legal){
 const get=name=>JSON.parse(read('data/'+name+'.json'));
 const records=Object.entries({items:'item',cargo:'cargo',vehicles:'vehicle',collections:'set',locations:'place'})
   .flatMap(([name,kind])=>get(name).map(row=>({...row,kind})));
 const byId=new Map(records.map(row=>[row.id,row]));
 const art=get('art'),descriptions=get('descriptions'),weaponDetails=get('weapon-details'),variantsById=get('item-variants');
 const template=read('index.html');
 const routes=sections.flatMap(([,entries])=>entries.map(([id])=>id)).filter(id=>id!=='home');
 const files=new Map(),indexable=new Set(),variants=new Map();
 for(const lang of languages){
   const yaml=parseLocale(read('src/locales/'+lang+'.yaml')),l=key=>local(names[key],lang);
   const t=key=>yaml[key]??key;
   const link=(route,title)=>'<a href="'+wikiPath(lang,route)+'">'+esc(title)+'</a>';
   const baseTitle=row=>[row.name,row.rarity&&t(row.rarity),variantsById[row.id]&&t(variantsById[row.id])].filter(Boolean).join(' · ');
   const counts=new Map();
   for(const row of records)counts.set(baseTitle(row),(counts.get(baseTitle(row))||0)+1);
   const recordTitle=row=>counts.get(baseTitle(row))>1?baseTitle(row)+' · '+row.id:baseTitle(row);
   const recordLink=row=>link('scheda/'+row.id,recordTitle(row));
   const footer=legalPages.map(id=>link(id,t('legal.'+id))).join(' ');
   const nav=list(routes.filter(id=>!privateRoutes.has(id)).map(id=>link(id,t(titles[id]))));
   function create(route,title,description,content,{parent,kind='WebPage',image,index=true,datePublished}={}){
     const path=wikiPath(lang,route);
     const crumbs=[[l('home'),''],...(parent?[[t(titles[parent]),parent]]:[]),...(route?[[title,route]]:[])];
     const bread=route?'<nav class="crumb" aria-label="'+esc(l('menu'))+'">'+crumbs.map(([label,id],i)=>i===crumbs.length-1?'<span aria-current="page">'+esc(label)+'</span>':link(id,label)).join(' / ')+'</nav>':'';
     const languageNav='<nav class="legal-links" aria-label="'+esc(l('language'))+'">'+languages.map(code=>'<a hreflang="'+code+'" lang="'+code+'" href="'+wikiPath(code,route)+'"'+(code===lang?' aria-current="page"':'')+'>'+{it:'Italiano',en:'English',ru:'Русский'}[code]+'</a>').join(' ')+'</nav>';
     const head=metadata({lang,route,title:route?title+' · ROB RUN Wiki':title,description,kind,crumbs,image,index,datePublished});
     const body=bread+'<h1>'+esc(title)+'</h1><p class="intro">'+esc(description)+'</p>'+content+languageNav;
     files.set(indexKey(path),shell(template,{lang,route,head,body,nav,footer,fixed:path!=='/'}));
     if(index){indexable.add(path);variants.set(path,route);}
   }
   create('',l('home'),l('homeCopy'),'<section class="panel copy"><h2>'+esc(l('menu'))+'</h2>'+nav+'</section>');
   for(const route of routes){
     const patch=patches.find(p=>p.id===route);
     if(patch){
       const date=new Intl.DateTimeFormat(lang,{dateStyle:'long',timeZone:'UTC'}).format(new Date(patch.date));
       const title=t(titles[route])+' · '+date;
       const description=excerpt(patch.notes[lang][0]);
       const content='<article class="panel copy"><h2>'+esc(l('patch'))+'</h2><ul>'+patch.notes[lang].map(note=>'<li>'+esc(note)+'</li>').join('')+'</ul><p><a href="https://store.steampowered.com/news/app/4262460/view/'+patch.event+'">'+esc(l('source'))+'</a></p></article>';
       create(route,title,description,content,{kind:'Article',datePublished:patch.date});
       continue;
     }
     const rows=route==='items'?records.filter(r=>r.kind==='item'):records.filter(r=>group(r)===route);
     const description=tools[route]?local(tools[route],lang):t(categoryDescriptions[route]||titles[route]);
     const catalog=rows.length?'<section class="panel copy"><h2>'+esc(l('list'))+'</h2>'+list(rows.map(recordLink))+'</section>':'';
     const related=!rows.length&&!privateRoutes.has(route)?'<section class="panel copy"><h2>'+esc(l('related'))+'</h2>'+list(['items','cargo','vehicles','collections','upgrades'].map(id=>link(id,t(titles[id]))))+'</section>':'';
     const guide=guides[route]?'<p>'+esc(local(guides[route],lang))+'</p>':'';
     create(route,t(titles[route]),description,guide+catalog+related,{index:!privateRoutes.has(route),kind:rows.length?'CollectionPage':'WebPage'});
   }
   for(const row of records){
     const {id,rarity}=row,parent=group(row),type=t(typesIT[row.type]||row.type||titles[parent]);
     const title=recordTitle(row);
     const descriptionKey=descriptions.records[id];
     const copy=yaml['description.'+descriptionKey]??descriptions.entries[descriptionKey]?.[lang]??'';
     const gameText=plain(copy.replaceAll('{0}',descriptions.notoriety[id]??'')).trim();
     const description=excerpt([title+' · '+type+'.',gameText||l('item')].join(' '));
     const icon=row.slot===2&&row.kind==='set'?'assets/icons/cargo/collection-slot-2.png':art[row.crate||id];
     const facts=Object.entries({...row.stats,...weaponDetails[id]?.stats});
     for(const [key,value] of [['Rarità',rarity],['Ingombro',row.size],['Valore base',row.base==null?null:money(row.base,lang)],['Tempo di apertura',row.openTime],['Slot Cargo',row.cargoSlots??row.capacity],['Contenitori',row.containers]]){
       if(value!=null)facts.push([key,value]);
     }
     const stats=facts.filter(([,v])=>typeof v==='string'||typeof v==='number').map(([key,v])=>'<dt>'+esc(t('stat.'+key)===('stat.'+key)?t(key):t('stat.'+key))+'</dt><dd>'+esc(t(String(v)))+'</dd>').join('');
     const related=[...(row.requirements||[]).map(r=>[r.item,r.quantity]),...(row.items||[]).map(id=>[id]),...(row.crate?[[row.crate]]:[])].filter(([id])=>byId.has(id));
     const image=icon?'<img class="seo-icon" src="'+abs(icon)+'" alt="'+esc(title)+'" width="160" height="160" decoding="async">':'';
     const detail='<section class="panel copy">'+image+'<h2>'+esc(l('data'))+'</h2><p>'+esc(type)+(gameText?' · '+esc(gameText):'')+'</p>'+
       (stats?'<dl class="seo-facts">'+stats+'</dl>':'')+'</section>'+
       (related.length?'<section class="panel copy"><h2>'+esc(l('related'))+'</h2>'+list(related.map(([id,qty])=>recordLink(byId.get(id))+(qty?' × '+qty:'')))+'</section>':'');
     create('scheda/'+id,title,description,detail,{parent,image:icon?abs(icon):undefined,index:row.status!=='Unverified'});
   }
   for(const file of legalPages){
     const path=wikiPath(lang,file);
     if(!legal.has(indexKey(path)))throw Error('Missing legal page '+path);
     indexable.add(path);variants.set(path,file);
   }
 }
 const map='<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+
   [...indexable].map(path=>'<url><loc>'+siteOrigin+path+'</loc>'+[...languages,'x-default'].map(lang=>{
     const alt=wikiPath(lang==='x-default'?'en':lang,variants.get(path));
     if(!indexable.has(alt))throw Error('Missing alternate '+alt);
     return '<xhtml:link rel="alternate" hreflang="'+lang+'" href="'+siteOrigin+alt+'"/>';
   }).join('')+'</url>').join('\n')+'</urlset>';
 files.set('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n'+map+'\n');
 // Formato alternativo per diagnosticare l'acquisizione, con gli stessi URL canonici.
 files.set('sitemap.txt',[...indexable].map(path=>siteOrigin+path).join('\n')+'\n');
 files.set('robots.txt','User-agent: *\nAllow: /\nSitemap: '+siteOrigin+'/sitemap.xml\n');
 files.set('404.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>404 · ROB RUN Wiki</title><link rel="stylesheet" href="/assets/privacy.css"><link rel="stylesheet" href="/assets/social.css"></head><body class="legal-page"><main><h1>404 · Page not found</h1><ul>'+languages.map(lang=>'<li><a href="'+wikiPath(lang)+'">'+esc(local(names.home,lang))+'</a></li>').join('')+'</ul><footer>'+socialLinks('en')+'</footer></main></body></html>');
 return files;
}
