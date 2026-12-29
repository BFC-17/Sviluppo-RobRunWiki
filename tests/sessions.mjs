import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';
import {server} from '../scripts/server.mjs';
import {browser} from '../scripts/chromium.mjs';

await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const root='http://127.0.0.1:'+server.address().port;
let chrome;
const e=s=>chrome.evaluate(s);
async function wait(s){
 for(let i=0;i<120;i++){if(await e(s))return;await delay(60)}
 throw Error(s+' · '+await e('document.body.innerText.slice(0,200)'));
}
async function open(page){
 await chrome.send('Page.enable');
 await chrome.send('Page.navigate',{url:root+'/#/'+page});
 await wait('!!document.querySelector("main[data-category] h1")');
}
async function key(key,code=key){
 for(const type of ['keyDown','keyUp'])await chrome.send('Input.dispatchKeyEvent',{type,key,code,text:key==='Enter'&&type==='keyDown'?'\r':'',windowsVirtualKeyCode:({Enter:13,ArrowDown:40,Escape:27})[key]});
}
try{
 chrome=await browser('about:blank','ru-RU');
 await open('plants');assert.equal(await e('document.documentElement.lang'),'ru');
 await chrome.close();
 chrome=await browser('about:blank','fr-FR');
 await open('plants');assert.equal(await e('document.documentElement.lang'),'en');
 await e('document.querySelector("#language summary").focus()');
 await key('Enter');await wait('document.querySelector("#language").open');await key('ArrowDown');await key('ArrowDown');await key('ArrowDown');
 assert.equal(await e('document.activeElement.dataset.lang'),'ru');
 await key('Enter');await wait('document.documentElement.lang==="ru"');
 await e('window.other=window.open("/#/plants","other"); void 0');
 await wait('!!other?.document.querySelector("main[data-category] h1")');
 await e('document.querySelector("[data-station-action=add]").click()');
 await wait('!!other.document.querySelector("[data-station]")');
 await e('other.document.querySelector("[data-lang=it]").click()');
 await wait('document.documentElement.lang==="it"');
 assert.equal(await e('document.querySelector("#sales-settings label span").textContent'),'Notoriety');
 await e('other.close();document.querySelector("[data-station-action=start]").click()');
 await e('location.hash="/timers"');await wait('!!document.querySelector("[data-pause]")');
 await e('document.querySelector("[data-pause]").click()');
 const left=await e('document.querySelector("time").dataset.paused');
 assert.ok(left>0);
 await e('(()=>{const n=document.querySelector("[data-field=minutes]");n.value="0.03";n.dispatchEvent(new Event("change",{bubbles:true}));document.querySelector("[data-start=manual]").click()})()');
 const until=await e('document.querySelectorAll("time")[1].dataset.until');
 assert.ok(Number(until)>Date.now());
 await e('location.hash="/raid"');await wait('!!document.querySelector("[data-requirement]")');
 await e(`(()=>{const s=document.querySelector('[data-r="slot0"]');s.value='small-house-epic';s.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('[data-act="fill-0-electronic-fuse-epic"]').click()})()`);
 await delay(400);chrome=await chrome.restart();
 await delay(Math.max(0,Number(until)-Date.now()+80));
 await open('raid');
 assert.equal(await e('document.querySelector("[data-requirement]").textContent'),'96');
 await e('location.hash="/timers"');await wait('!!document.querySelector("time")');
 assert.equal(await e('document.querySelectorAll("time")[1].textContent'),'Completato');
 assert.equal(await e('document.documentElement.lang'),'it');
 assert.equal(await e('document.querySelector("time").dataset.paused'),left);
 await e('document.querySelector("[data-pause]").click()');
 await e('window.realNow=Date.now;Date.now=()=>realNow()+4000000');
 await chrome.send('Page.setWebLifecycleState',{state:'frozen'});
 await delay(300);
 await chrome.send('Page.setWebLifecycleState',{state:'active'});
 await wait('document.querySelector("time").textContent==="Completato"');
 assert.equal(await e('document.querySelectorAll("time").length'),2);
 console.log('Lingua del browser, fallback, tastiera, due schede, riavvio Chromium, pausa, congelamento e scadenza verificati');
}finally{await chrome?.close();server.close()}
