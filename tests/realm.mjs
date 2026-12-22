import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';
import {server} from '../scripts/server.mjs';
import {browser} from '../scripts/chromium.mjs';
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const root='http://127.0.0.1:'+server.address().port;
const client=await browser();
const evaluate=client.evaluate;
async function waitFor(expr){for(let i=0;i<80;i++){if(await evaluate(expr))return;await delay(60)}throw Error('Controllo scaduto: '+expr)}
async function route(path,title){await evaluate('location.hash='+JSON.stringify('/'+path));await waitFor('document.querySelector("main h1")?.textContent==='+JSON.stringify(title))}
async function change(selector,value){await evaluate('(()=>{const e=document.querySelector('+JSON.stringify(selector)+');e.value='+JSON.stringify(String(value))+';e.dispatchEvent(new Event("change",{bubbles:true}))})()')}
async function click(selector){await evaluate('document.querySelector('+JSON.stringify(selector)+').click()')}
const q=selector=>'document.querySelector('+JSON.stringify(selector)+')';
async function input(selector,value){
 await evaluate('(()=>{const t='+q(selector)+';t.value='+JSON.stringify(value)+';t.dispatchEvent(new Event("input",{bubbles:true}))})()');
}
const size=(width,height)=>client.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
const check=async expression=>assert.ok(await evaluate(expression),expression);
const count=async selector=>evaluate('document.querySelectorAll('+JSON.stringify(selector)+').length');
const noOverflow=async()=>assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth'),await evaluate('[location.hash,innerWidth,document.documentElement.scrollWidth].join(" ")'));
try{
 await size(1920,1080);
 await client.send('Page.enable');
 await client.send('Page.addScriptToEvaluateOnNewDocument',{source:`
   window.wikiErrors=[];addEventListener('error',e=>{if(e.message)wikiErrors.push(e.message)});
   addEventListener('unhandledrejection',e=>wikiErrors.push(String(e.reason)));
   window.confirm=()=>true;
 `});
 await client.send('Page.navigate',{url:root});await waitFor('document.querySelector(".hero")');

 await size(390,844);
 await evaluate("location.hash='/mappa/world/district-9-23'");
 await waitFor('document.querySelector("[data-field=realm]")');
 for(const key of ['v0','v1']){
   await change('[data-field=realm]',key);
   await click('[data-pin=district-9-23]');
   assert.equal(await count('.district-grid .landmark'),key==='v1'?9:6);
   assert.equal(await count('.district-info [data-observed]'),0);
   await click('[data-area=settlement]');
   await waitFor('document.querySelector(".plot-tools")');
   await click('.plot-tools summary');
   await input('[data-observed-plots]','10');
   await click('[data-layout-match]');
   await waitFor('document.querySelector("[data-field=map]").value==="settlement2"');
   await click('.plot-tools summary');
   await input('[data-layout-note]','Nota '+key);
   await click('[data-geo=remember]');
   await click('[data-area=world]');
   await waitFor('document.querySelector(".district-info [data-observed]")');
   await check('document.querySelector("[data-field=realm]").value==="'+key+'"');
   await noOverflow();
 }
 await evaluate('window.beforeReload=true');await client.send('Page.reload');
 await waitFor('!window.beforeReload&&document.querySelector(".district-info [data-observed]")');
 for(const key of ['v1','v0','v1']){
   await change('[data-field=realm]',key);
   await check('document.querySelector(".observed-layout").textContent.includes("Nota '+key+'")');
 }
 assert.deepEqual(await evaluate('window.wikiErrors'),[]);
 console.log('RealmGrid v0 e v1 · note indipendenti e ritorno dopo ricarica verificati');
}finally{await client.close();server.close()}
