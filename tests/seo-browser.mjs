import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';
import {browser} from '../scripts/chromium.mjs';
import {server} from '../scripts/server.mjs';

await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const root='http://127.0.0.1:'+server.address().port;
const client=await browser();
const {send,evaluate:e}=client;
async function wait(expression){
 for(let attempt=0;attempt<120;attempt++){
   if(await e(expression).catch(()=>false))return;
   await delay(50);
 }
 throw Error('Verifica browser scaduta · '+expression);
}
async function go(path,ready){
 await send('Page.navigate',{url:root+path});
 await wait('location.pathname+location.hash==='+JSON.stringify(path)+'&&('+ready+')');
}
try{
 await send('Page.enable');
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`
   window.wikiErrors=[];
   addEventListener('error',event=>wikiErrors.push(event.message||event.target?.src||event.target?.href));
   addEventListener('unhandledrejection',event=>wikiErrors.push(String(event.reason)));
   addEventListener('securitypolicyviolation',event=>wikiErrors.push(event.effectiveDirective));
   window.seoMetrics={cls:0};
   new PerformanceObserver(list=>{for(const entry of list.getEntries())seoMetrics.firstInputDelay=entry.processingStart-entry.startTime}).observe({type:'first-input',buffered:true});
   new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)seoMetrics.cls+=entry.value}).observe({type:'layout-shift',buffered:true});
   new PerformanceObserver(list=>{for(const entry of list.getEntries())seoMetrics.lcp=entry.startTime}).observe({type:'largest-contentful-paint',buffered:true});
 `});
 // Browser senza script: H1, contenuto, immagine e navigazione devono già esistere.
 await send('Emulation.setScriptExecutionDisabled',{value:true});
 await send('Page.navigate',{url:root+'/ru/scheda/kl-545-mk1-uncommon/'});
 await send('DOM.enable');
 const {root:document}=await send('DOM.getDocument');
 const {nodeId}=await send('DOM.querySelector',{nodeId:document.nodeId,selector:'#content'});
 const {outerHTML}=await send('DOM.getOuterHTML',{nodeId});
 assert.match(outerHTML,/Надежная штурмовая винтовка/);
 assert.match(outerHTML,/href="\/ru\/weapons\/"/);
 await send('Emulation.setScriptExecutionDisabled',{value:false});
 // Vista interattiva canonica e caricamento degli asset anche dopo il refresh.
 for(const [width,height] of [[1440,900],[390,844]]){
   await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
   await go('/it/scheda/vehicle-longhorn-guard/','!!document.querySelector("main [data-fav]")');
   assert.equal(await e('document.documentElement.lang'),'it');
   assert.ok(await e('document.querySelector("main img").decode().then(()=>true)'));
   assert.ok(await e('document.documentElement.scrollWidth<=innerWidth'));
   assert.equal(await e(`document.querySelector('main .crumb a[href="/it/vehicles/"]')?.pathname`),'/it/vehicles/');
   await e('document.querySelector("main [data-fav]").click()');
   const favorite=await e('document.querySelector("main [data-fav]").getAttribute("aria-pressed")');
   assert.ok(['true','false'].includes(favorite));
   await send('Page.reload',{ignoreCache:true});
   await wait('!!document.querySelector("main [data-fav]")');
   assert.equal(await e('document.querySelector("main [data-fav]").getAttribute("aria-pressed")'),favorite);
   assert.deepEqual(await e('wikiErrors'),[]);
 }
 await go('/en/calcolatore/','!!document.querySelector("main select")');
 assert.equal(await e('document.documentElement.lang'),'en');
 assert.ok(await e('document.title.includes("Cargo Calculator")'));
 await go('/ru/weapons/','!!document.querySelector("main .filters")');
 assert.equal(await e('document.documentElement.lang'),'ru');
 assert.ok(await e('document.querySelector("main a[data-item]").pathname.startsWith("/ru/scheda/")'));
 await e('document.querySelector("#language summary").click();document.querySelector("[data-lang=en]").click();void 0');
 await wait('location.pathname==="/en/weapons/"&&!!document.querySelector("main .filters")');
 assert.equal(await e('document.documentElement.lang'),'en');

 await go('/it/mappa/','!!document.querySelector(".geo-stage")');
 await e('document.querySelectorAll("main img")[0].decode()');
 assert.deepEqual(await e('wikiErrors'),[]);
 await go('/#/scheda/vehicle-longhorn-guard','!!document.querySelector("main [data-fav]")');
 assert.ok(await e('document.querySelector("main h1").textContent.includes("Longhorn Guard")'));
 await go('/#/settings/privacy','!!document.querySelector("dialog[open] [data-privacy=reject]")');
 await e('document.querySelector("dialog [data-privacy=reject]").click()');
 assert.deepEqual(await e('JSON.parse(localStorage.getItem("rob-run-privacy.v1")).allowed'),{functional:false});
 assert.deepEqual(await e('wikiErrors'),[]);
 await go('/en/vehicles/','!!document.querySelector("main .filters")');
 await delay(700);
 const field=await e('(()=>{const box=document.querySelector("#global").getBoundingClientRect();return {x:box.x+box.width/2,y:box.y+box.height/2}})()');
 await send('Input.dispatchMouseEvent',{type:'mousePressed',...field,button:'left',clickCount:1});
 await send('Input.dispatchMouseEvent',{type:'mouseReleased',...field,button:'left',clickCount:1});
 await delay(150);
 const metrics=await e('({...seoMetrics,domContentLoaded:performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd})');
 console.log('SEO Chromium · 1440 e 390 px, refresh, preferiti, cambio lingua, mappa, calcolatore e link legacy superati.');
 console.log('Misura locale mobile · '+JSON.stringify(metrics));
 for(const width of [1440,390,320]){
   await send('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<600});
   await go('/it/weapons/','!!document.querySelector("#language summary")');
   const toolbar=await e(`(()=>{
     const header=document.querySelector('header'), links=[...header.querySelectorAll('.social-link')];
     const timer=header.querySelector('[data-category="timers"]'), language=header.querySelector('#language summary');
     const buttonRects=[...links,timer,language,header.querySelector('#menu')].filter(el=>el.offsetWidth).map(el=>el.getBoundingClientRect());
     return {
       names:links.map(link=>link.getAttribute('aria-label')),
       before:links.every(link=>link.compareDocumentPosition(timer)&Node.DOCUMENT_POSITION_FOLLOWING),
       visible:links.every(link=>link.offsetWidth>=36&&link.offsetHeight>=36),
       contained:buttonRects.every(r=>r.left>=0&&r.right<=innerWidth),
       overlap:buttonRects.some((r,i)=>buttonRects.slice(0,i).some(o=>r.left<o.right&&r.right>o.left&&r.top<o.bottom&&r.bottom>o.top))
     };
   })()`);
   assert.deepEqual(toolbar,{names:['TikTok','Instagram','YouTube'],before:true,visible:true,contained:true,overlap:false},String(width));
   await go('/it/contact/','document.querySelectorAll(".social-links").length===3');
   assert.deepEqual(await e(`[...document.querySelectorAll('main section .social-link, footer .social-link')].map(link=>link.textContent)`),
     ['TikTok','Instagram','YouTube','TikTok','Instagram','YouTube']);
   assert.ok(await e('document.documentElement.scrollWidth<=innerWidth'));
   assert.deepEqual(await e('wikiErrors'),[]);
 }
 console.log('Social · ordine, pulsanti e Contatti verificati a 1440, 390 e 320 px.');

}finally{await client.close();server.close()}
