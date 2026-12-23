import assert from 'node:assert/strict';
import {writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {setTimeout as delay} from 'node:timers/promises';
import {server as local} from '../scripts/server.mjs';
import {preview} from './pages-preview.mjs';
const server=process.argv[2]?preview(process.argv[2]):local;
import {browser} from '../scripts/chromium.mjs';
import {generatedFiles} from '../scripts/public-files.mjs';

await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const root='http://127.0.0.1:'+server.address().port;
const {send,evaluate:e,close,onEvent}=await browser('about:blank','it-IT');
const dir=join(tmpdir(),'rr-privacy');
mkdirSync(dir,{recursive:true});
const errors=[],requests=new Set();
onEvent((name,p)=>{
 if(name==='Network.requestWillBeSent'&&/^https?:/.test(p.request.url)){
   const u=new URL(p.request.url);requests.add(u.pathname);
   if(u.origin!==root||p.request.method!=='GET')errors.push(u.origin);
 }
 if(name==='Network.responseReceived'&&p.response.status>=400)errors.push(p.response.url);
 if(name==='Runtime.exceptionThrown'||name==='Runtime.consoleAPICalled'&&p.type==='error'||name==='Log.entryAdded'&&p.entry.level==='error')errors.push(p.entry?.text||p.exceptionDetails?.text||p.type);
});
async function wait(expr){
 for(let i=0;i<120;i++){if(await e(expr))return;await delay(60)}
 throw Error(expr+JSON.stringify(errors));
}
async function go(path,selector){
 await send('Page.navigate',{url:root+path});
 await wait('location.href==='+JSON.stringify(root+path)+'&&document.readyState==="complete"&&!!document.querySelector('+JSON.stringify(selector)+')');
}
async function snap(key){
 await delay(180);
 assert.ok(await e('document.documentElement.scrollWidth<=innerWidth'),key);
 const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:90});
 writeFileSync(join(dir,key+'.jpg'),Buffer.from(shot.data,'base64'));
}
const button=id=>'[data-privacy="'+id+'"]';
const click=selector=>e('document.querySelector('+JSON.stringify(selector)+').click()');
const action=id=>click('dialog '+button(id));
const privacy='localStorage.getItem("rob-run-privacy.v1")';
const game='localStorage.getItem("rob-run-atlante.v2")';
try{
 for(const domain of ['Network','Log','Runtime','Page','Accessibility'])await send(domain+'.enable');
 await go('/','.hero');await wait('!document.querySelector("#privacy-note").hidden');
 console.log('First visit',await e('Object.keys(localStorage)'));
 assert.equal(await e(privacy),null);
 assert.deepEqual(await e('Object.keys(sessionStorage)'),[]);
 assert.deepEqual(await e('indexedDB.databases().then(d=>d.map(r=>r.name))'),[]);
 assert.equal(await e('document.querySelectorAll("#privacy-note [data-privacy=accept]").length'),1);
 await click('#privacy-note '+button('accept'));
 assert.deepEqual(await e('JSON.parse('+privacy+').allowed'),{functional:true});
 await send('Page.reload',{ignoreCache:true});await delay(400);await wait('!!document.querySelector(".hero")');
 assert.ok(await e('document.querySelector("#privacy-note").hidden'));
 await click('#legal-links button');await action('reject');
 assert.deepEqual(await e('JSON.parse('+privacy+').allowed'),{functional:false});
 await e('location.hash="/raid"');await wait('!!document.querySelector("[data-requirement]")');
 await click('#legal-links button');await action('forget');
 assert.equal(await e(privacy),null);
 await click('#privacy-note '+button('close'));
 assert.deepEqual(await e('JSON.parse('+privacy+').allowed'),{functional:false});
 await e('location.hash="/settings"');await wait('!!document.querySelector("#privacy-data")');
 const query=`(async()=>{
   const {state,save}=await import('/src/ui.js');
   state.filters.items={q:'local-only',type:'key'};
   state.forms.map={q:'local-only'};
   state.shipmentView={q:'local-only'};
   save();
   return state.filters.items.q;
 })()`;
 assert.equal(await e(query),'local-only');
 assert.ok(!(await e(game)).includes('local-only'));
 await click('#privacy-data button');
 assert.equal(await e('document.querySelector("dialog input").checked'),false);
 await click('dialog input');await action('save');
 assert.ok((await e(game)).includes('local-only'));
 await send('Page.reload',{ignoreCache:true});await delay(500);
 await wait('!!document.querySelector("#privacy-data")');
 assert.equal(await e('import("/src/ui.js").then(m=>m.state.filters.items.q)'),'local-only');
 await click('#privacy-data button');await click('dialog input');await action('save');
 assert.ok(!(await e(game)).includes('local-only'));
 assert.equal(await e('JSON.parse('+game+').filters.items.type'),'key');
 await click('[data-density]');const before=await e(game);assert.ok(before);
 await send('Page.reload',{ignoreCache:true});await delay(500);
 await wait('!!document.querySelector("#privacy-data")');
 assert.ok(await e('document.querySelector("#privacy-note").hidden'));
 await click('#privacy-data button');await action('forget');
 assert.equal(await e(privacy),null);assert.equal(await e(game),before);
 await click('#privacy-data button');await action('close');
 const choice=await e(privacy);
 await e('window.confirm=()=>true');await click('[data-reset=all]');
 assert.equal(await e(game),null);assert.equal(await e(privacy),choice);
 for(const width of [360,820,1366]){
   await send('Emulation.setDeviceMetricsOverride',{width,height:800,deviceScaleFactor:1,mobile:false});
   for(const lang of ['it','en','ru']){
     await go('/#/settings','#privacy-data');
     await click('#language summary');await click('[data-lang='+lang+']');
     await wait('document.documentElement.lang==="'+lang+'"');
     await click('#privacy-data button');await action('forget');
     await e('window.scrollTo(0,0)');
     const same=await e(`(()=>{
       const note=document.querySelector('#privacy-note');
       const pair=Array.from(note.querySelectorAll('.consent-pair button'),el=>{
         const s=getComputedStyle(el),b=el.getBoundingClientRect();
         return [Math.round(b.width),b.height,b.top,s.backgroundColor,s.color,s.fontWeight,s.fontSize,s.border];
       });
       const rect=note.getBoundingClientRect();
       return pair.length===2&&JSON.stringify(pair[0])===JSON.stringify(pair[1])&&pair[0][1]>=44&&rect.top>=0&&rect.bottom<=innerHeight;
     })()`);
     assert.ok(same,lang+width+' banner');
     await snap(lang+width+'banner');
     await click('#privacy-note '+button('manage'));
     assert.equal(await e('document.querySelectorAll("dialog input:checked").length'),0);
     await action('reject');
     const paths=await e('Array.from(document.querySelectorAll("#legal-links a"),a=>a.pathname)');
     assert.equal(paths.length,6);
     assert.deepEqual(await e('Array.from(document.querySelectorAll("#privacy-data a"),a=>a.pathname)'),paths);
     await click('#privacy-data button');
     assert.deepEqual(await e('Array.from(document.querySelectorAll("dialog a"),a=>a.pathname)'),paths);
     assert.deepEqual(await e('Array.from(document.querySelectorAll("dialog .privacy-field small"),el=>el.id)'),['privacy-info-necessary','privacy-info-functional']);
     const ax=(await send('Accessibility.getFullAXTree')).nodes;
     assert.ok(ax.some(n=>n.role.value==='dialog'&&n.name.value));
     assert.ok(ax.some(n=>n.role.value==='checkbox'&&n.name.value&&n.description?.value.length>30));
     await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
     assert.ok(await e('document.activeElement.closest("dialog")!==null'));
     await snap(lang+width+'dialog');
     await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
     await wait('!document.querySelector("dialog").open');
     assert.ok(await e('document.activeElement.matches("#privacy-data button")'));
     await e('document.querySelector("footer").scrollIntoView()');await snap(lang+width+'footer');
     for(const path of paths){
       assert.ok(generatedFiles.has(path.slice(1)+'index.html'));
       await go(path,'body.legal-page');
       assert.deepEqual(await e('[document.documentElement.lang,document.scripts.length,document.documentElement.scrollWidth<=innerWidth]'),[lang,0,true]);
       if(path.endsWith('/cookies/')){await e('document.querySelector("table").scrollIntoView()');await snap(lang+width+'table')}
     }
   }
 }
 await go('/#/settings/privacy','dialog[open]');
 await action('close');
 // Local fixtures only. No provider SDK, ID or third-party request.
 await go('/it/contact/','.legal-page');
 await e(`(async()=>{
   document.body.innerHTML='<div id="legal-links"></div><section id="privacy-note"></section><div id="privacy-status"></div>';
   const {mountPrivacy}=await import('/src/privacy.js');
   const {consentManager}=await import('/src/consent.js');
   const {initialize}=await import('/src/i18n.js');
   await initialize('it',{all:[],maps:[]});
   window.calls=[];
   const services=['analytics','advertising'].map(purpose=>({purpose,start:()=>calls.push('+'+purpose),stop:()=>calls.push('-'+purpose)}));
   window.manager=consentManager({services});mountPrivacy(manager);
 })()`);
 assert.deepEqual(await e('calls'),[]);
 await click('#privacy-note '+button('manage'));
 assert.equal(await e('document.querySelectorAll("dialog input:checked").length'),0);
 await action('close');assert.deepEqual(await e('calls'),[]);
 await click('#legal-links button');await action('accept');
 assert.deepEqual(await e('calls'),['+analytics','+advertising']);
 await click('#legal-links button');await click('dialog [name=advertising]');await action('save');
 assert.deepEqual(await e('manager.current.allowed'),{analytics:true,advertising:false});
 await click('#legal-links button');await action('reject');
 assert.deepEqual(await e('calls'),['+analytics','+advertising','-advertising','-analytics']);
 await e('manager.restore()');
 assert.deepEqual(await e('manager.current.allowed'),{analytics:false,advertising:false});
 await send('Page.addScriptToEvaluateOnNewDocument',{source:'Object.defineProperty(window,"localStorage",{get(){throw Error("blocked")}})'});
 await go('/it/privacy/','.legal-page');
 await go('/#/raid','[data-requirement]');await click('#legal-links button');await action('close');
 assert.ok(await e('document.querySelector("#privacy-status").textContent.length>0'));
 assert.deepEqual((await send('Storage.getCookies')).cookies,[]);
 assert.deepEqual(errors,[]);
 await returningVisitor();
 await privateSessions();
 console.log('18 documents × 3 widths, dialog, keyboard, storage, network',requests.size,'paths',dir);
}finally{await close();server.close()}

async function returningVisitor(){
 let session=await browser();
 try{
   let previous=null;
   for(const action of ['reject','accept',null]){
     if(previous)session=await session.restart();
     const {send,evaluate:e}=session;
     await send('Page.navigate',{url:root+'/'});
     for(let i=0;i<100&&!await e('!!document.querySelector(".hero")');i++)await delay(60);
     assert.equal(await e(privacy),previous);
     assert.equal(await e('document.querySelector("#privacy-note").hidden'),!!previous);
     if(!action)break;
     if(previous)await e('document.querySelector("#legal-links button").click()');
     const selector=(previous?'dialog ':'#privacy-note ')+button(action);
     await e('document.querySelector('+JSON.stringify(selector)+').click()');
     previous=await e(privacy);
     assert.equal(JSON.parse(previous).allowed.functional,action==='accept');
   }
 }finally{await session.close()}
}

async function privateSessions(){
 let session=await browser('about:blank','en-GB',true);
 try{
   for(let visit=0;visit<2;visit++){
     if(visit)session=await session.restart();
     const {send,evaluate:e}=session;
     await send('Page.navigate',{url:root+'/'});
     for(let i=0;i<100&&!await e('!!document.querySelector(".hero")');i++)await delay(60);
     assert.equal(await e(privacy),null,'incognito '+visit);
     assert.ok(await e('!document.querySelector("#privacy-note").hidden'));
     await e('document.querySelector("#privacy-note [data-privacy=reject]").click()');
     assert.equal(await e('JSON.parse('+privacy+').allowed.functional'),false);
     await send('Page.reload',{ignoreCache:true});await delay(400);
     for(let i=0;i<100&&!await e('!!document.querySelector(".hero")');i++)await delay(60);
     assert.ok(await e('document.querySelector("#privacy-note").hidden'));
     if(visit){
       await send('Storage.clearDataForOrigin',{origin:root,storageTypes:'all'});
       await send('Page.reload',{ignoreCache:true});await delay(400);
       for(let i=0;i<100&&!await e('!!document.querySelector(".hero")');i++)await delay(60);
       assert.equal(await e(privacy),null);
       assert.ok(await e('!document.querySelector("#privacy-note").hidden'));
     }
   }
 }finally{await session.close()}
}
