import {patches} from '../src/patches.js';
import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';
import {browser} from '../scripts/chromium.mjs';
import {server} from '../scripts/server.mjs';

await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const root='http://127.0.0.1:'+server.address().port;
const client=await browser(), evaluate=client.evaluate;
const size=(width,height)=>client.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<700});
async function waitFor(expr){
  for(let i=0;i<100;i++){if(await evaluate(expr))return;await delay(50)}
  throw Error(expr);
}
async function check(expr){assert.ok(await evaluate(expr),expr)}
async function click(selector){await evaluate('document.querySelector('+JSON.stringify(selector)+').click()')}
async function change(selector,value){
  await evaluate('(()=>{const el=document.querySelector('+JSON.stringify(selector)+');el.value='+JSON.stringify(value)+';el.dispatchEvent(new Event("change",{bubbles:true}))})()');
}
const route=async(id,element)=>{
  await evaluate('location.hash='+JSON.stringify('#/'+id));
  await waitFor('!!document.querySelector('+JSON.stringify(element)+')');
};

function inspectPage(){
  const q=s=>document.querySelector(s),errors=[];
  const image=q('header .brand img'), logo=image.getBoundingClientRect();
  const header=q('header').getBoundingClientRect();
  const controls=[image,q('header .search'),...document.querySelectorAll('header .social-link,.quick-links a,#language summary,#menu')].filter(el=>el.offsetWidth);
  const mobile=matchMedia('(max-width:740px)').matches;
  if(!image.complete||image.naturalWidth!==700||image.alt!=='ROB RUN WIKI by BFC & Doke'||
     Math.abs(logo.width/700-logo.height/340)>.001||logo.width<120||logo.top<0||logo.left>24||
     !document.elementFromPoint(logo.x+logo.width/2,logo.y+logo.height/2)?.closest('a[href="#/"]'))errors.push('logo');
  if(mobile&&logo.bottom>header.bottom||!mobile&&logo.bottom>q('#side').getBoundingClientRect().top)errors.push('limite logo');
  const rects=controls.map(el=>el.getBoundingClientRect());
  for(const [i,r] of rects.entries()){
    if(r.left<0||r.right>document.documentElement.clientWidth||r.top<0)errors.push('fuori dalla barra '+controls[i].outerHTML.slice(0,40));
    if(rects.slice(0,i).some(other=>r.left<other.right&&r.right>other.left&&r.top<other.bottom&&r.bottom>other.top)){
      errors.push('sovrapposizione '+controls[i].outerHTML.slice(0,40));
    }
  }
  if(document.documentElement.scrollWidth>document.documentElement.clientWidth+1)errors.push('larghezza '+document.documentElement.scrollWidth);
  if(q('header select, header #mode, header #level')||/Notoriety|Tutti i livelli/.test(q('header').textContent))errors.push('barra');
  if(document.querySelectorAll('#level').length!==1||document.querySelectorAll('#mode').length!==1)errors.push('selettori duplicati');
  if(q('main [data-level-slot]')&&!q('main [data-level-slot] #level')?.offsetWidth)errors.push('prezzo senza selezione');
  if(q('main').dataset.category!==q('.nav-link.active')?.dataset.category)errors.push('categoria');
  return errors;
}

function contrast(){
  const lum=rgb=>rgb.match(/[\d.]+/g).slice(0,3).reduce((sum,n,i)=>{
    const x=n/255;
    return sum+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
  },0);
  const ratio=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
  const check=(el,bg)=>ratio(lum(getComputedStyle(el).color),lum(bg||getComputedStyle(el).backgroundColor));
  return Math.min(...[...document.querySelectorAll('header .quick-links a,#level,.hero .primary')].map(e=>check(e)),
    ...[...document.querySelectorAll('.nav-link')].map(e=>check(e,'rgb(19,30,45)')),
    ...[...document.querySelectorAll('.card[data-category] strong,.card[data-category] small')].map(e=>check(e,'rgb(48,57,67)')));
}

try{
  const response=await fetch(root+'/assets/rob-run-wiki.svg',{method:'HEAD'});
  assert.match(response.headers.get('content-type'),/^image\/svg\+xml/);
  await size(1920,1080);
  await client.send('Page.enable');
  await client.send('Page.navigate',{url:root});
  await waitFor('!!document.querySelector(".hero")&&document.querySelector(".brand img").complete');
  const nav=await evaluate('[...document.querySelectorAll("#nav a")].map(a=>a.hash.slice(2))');
  assert.equal(nav.length,26+patches.length);
  const minimum=await evaluate('('+contrast+')()');
  assert.ok(minimum>=4.5,'Contrasto minimo '+minimum);
  assert.ok(await evaluate('new Set([...document.querySelectorAll(".card[data-category] strong")].map(el=>getComputedStyle(el).color)).size')>=5);
  await client.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await check('[...document.querySelectorAll(".card,.brand img,.nav-link,.nav-section>div")].every(e=>getComputedStyle(e).animationName==="none"&&getComputedStyle(e).transitionDuration==="0s")');
  await client.send('Input.dispatchKeyEvent',{type:'keyDown',key:'/',code:'Slash'});
  await check('document.activeElement===document.querySelector("#global")');
  await client.send('Input.dispatchKeyEvent',{type:'keyUp',key:'/',code:'Slash'});
  await route('scheda/set-1','main [data-owned]');
  const profit='document.querySelector("main .metrics").innerText';
  const initial=await evaluate(profit);
  await change('#level','5');
  assert.notEqual(await evaluate(profit),initial);
  await check('document.activeElement.id==="level"');
  await click('[data-fav]');
  await check('document.querySelector(".quick-links [href*=favorites] b").textContent==="1"');
  await click('.quick-links [href*=favorites]');
  await waitFor('!!document.querySelector("main [data-item=set-1]")');
  await click('.quick-links [href*=timers]');
  await waitFor('!!document.querySelector("main [data-start=manual]")');
  await change('main [data-field=minutes]','5');
  await click('[data-start=manual]');
  await check('document.querySelector(".quick-links [href*=timers] b").textContent==="1"');
  await route('items','[data-sale-catalog]');
  await click('#mode');
  const all='document.querySelectorAll("main [data-sale-catalog] #mode[aria-pressed=true]").length===1&&document.querySelector("thead").textContent.includes("Prezzo di vendita · 5")';
  await check(all);
  await client.send('Page.reload',{ignoreCache:true});
  await waitFor(all);
  await check('document.querySelector("#level").value==="5"');
  await click('#mode');
  await check('!document.querySelector("thead").textContent.includes("Prezzo di vendita · 5")');
  console.log('Logo, contrasto minimo',minimum.toFixed(2),'su 1, tastiera, movimento ridotto, preferiti, timer, ricalcolo e persistenza superati');

  const details=['set-1','versatile-pouch-legendary','vehicle-fukurou-tensa','black-pirate-bottle-uncommon'];
  for(const [w,h] of [[2560,1440],[1920,1080],[820,1180],[390,844],[360,780]]){
    await size(w,h);
    const errors=[];
    for(const id of [...nav,...details.map(id=>'scheda/'+id)]){
      const selector=id.startsWith('scheda/')?'main [data-fav="'+id.slice(7)+'"]':'main[data-category="'+(id||'home')+'"]';
      await route(id,selector);
      const issues=await evaluate('('+inspectPage+')()');
      if(issues.length)errors.push([w,id,issues]);
    }
    await evaluate('scrollTo(0,document.documentElement.scrollHeight)');
    await click('.brand');
    await waitFor('!!document.querySelector(".hero")&&scrollY===0');
    assert.deepEqual(errors,[]);
    console.log(w,h,nav.length,'sezioni e',details.length,'schede con ritorno alla home');
  }
  await check('performance.getEntriesByType("resource").every(r=>new URL(r.name).origin===location.origin||r.name.startsWith("blob:"))');
}finally{await client.close();server.close()}
