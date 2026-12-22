import {browser} from '../scripts/chromium.mjs';
import {server} from '../scripts/server.mjs';
import {generatedFiles} from '../scripts/public-files.mjs';
import {setTimeout as delay} from 'node:timers/promises';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

// Bundle MIT di @guidepup/virtual-screen-reader 0.33.0, fornito solo alla prova locale.
const source=readFileSync(process.argv[2]);
assert.equal(createHash('sha256').update(source).digest('hex'),'461e696a21808af0d8c58846573305f278471dc72b0287d90545f08488dd8c7b');
const bundle=source.toString().split('export{jo as Virtual,X$ as virtual};')[0];
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const root='http://127.0.0.1:'+server.address().port;
const {send,evaluate:e,close}=await browser();
async function go(path,selector){
 await send('Page.navigate',{url:root+path});
 for(let i=0;i<100;i++){if(await e('location.href==='+JSON.stringify(root+path)+'&&document.readyState==="complete"&&!!document.querySelector('+JSON.stringify(selector)+')'))return;await delay(60)}
 throw Error(path);
}
async function scan(selector){
 const {frameTree}=await send('Page.getFrameTree');
 const {executionContextId}=await send('Page.createIsolatedWorld',{frameId:frameTree.frame.id,worldName:'rr-reader'});
 const expression='(async()=>{const reader=(()=>{'+bundle+'\nreturn X$})();const el=document.querySelector('+JSON.stringify(selector)+');await reader.start({container:el});for(let i=0;i<500;i++){if(/^(end of document|end of dialog,)/.test(await reader.lastSpokenPhrase()))break;await reader.next()}const phrases=await reader.spokenPhraseLog();await reader.stop();return phrases})()';
 const {result,exceptionDetails}=await send('Runtime.evaluate',{contextId:executionContextId,expression,awaitPromise:true,returnByValue:true});
 if(exceptionDetails)throw Error(exceptionDetails.exception?.description||exceptionDetails.text);
 return result.value;
}
try{
 await send('Page.enable');
 await send('Accessibility.enable');
 for(const path of generatedFiles.keys()){
   await go('/'+path.replace('index.html',''),'main h1');
   const log=await scan('body');
   assert.equal(log.at(-1),'end of document',path);
   const titles=await e('Array.from(document.querySelectorAll("h1,h2"),h=>h.textContent)');
   for(const title of titles)assert.ok(log.some(s=>s.startsWith('heading, '+title+',')),path+' '+title);
   assert.ok(log.includes('link, robrunwiki@gmail.com'),path);
   if(path.includes('/cookies/')){
     for(const name of ['rob-run-atlante.v1','rob-run-atlante.v2','rob-run-privacy.v1'])assert.ok(log.some(s=>s.includes(name)),name);
   }
   console.log(path,log.length,'annunci');
 }
 await go('/#/settings','#privacy-data');
 const click=selector=>e('document.querySelector('+JSON.stringify(selector)+').click()');
 for(const lang of ['it','en','ru']){
   await click('#language summary');await click('[data-lang='+lang+']');
   for(const checked of [false,true]){
     await click('#privacy-data button');
     const log=await scan('dialog');
     const [title,description]=await e('[document.querySelector("#privacy-heading").textContent,document.querySelector("#privacy-info-functional").textContent]');
     assert.ok(log.includes('dialog, '+title));
     assert.equal(log.at(-1),'end of dialog, '+title);
     assert.ok(log.some(line=>line.startsWith('checkbox, ')&&line.includes(description)&&line.endsWith(checked?', checked':', not checked')),lang);
     const controls=await e('Array.from(document.querySelectorAll("dialog button"),b=>b.textContent)');
     for(const label of controls)assert.ok(log.includes('button, '+label));
     await click('dialog input');
     // Gli stati dinamici sono esposti dal browser tramite la proprietà nativa checked.
     const tree=await send('Accessibility.getFullAXTree');
     const box=tree.nodes.find(n=>n.role.value==='checkbox'&&n.description?.value===description);
     assert.equal(box.properties.find(p=>p.name==='checked').value.value,String(!checked));
     await click('dialog [data-privacy=save]');
   }
   console.log(lang,'dialogo, descrizione, pulsanti e stati prima e dopo il salvataggio');
 }
}finally{await close();server.close()}
