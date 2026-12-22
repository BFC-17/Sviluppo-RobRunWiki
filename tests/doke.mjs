import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';
import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {server} from '../scripts/server.mjs';
import {browser} from '../scripts/chromium.mjs';

await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const {send,evaluate,close}=await browser();
const click=selector=>evaluate('document.querySelector('+JSON.stringify(selector)+').click()');
const change=(selector,value)=>evaluate(`{
  const input=document.querySelector('${selector}');
  input.value=${JSON.stringify(value)};
  input.dispatchEvent(new Event('change',{bubbles:true}));
}`);
async function wait(condition){
  for(let i=0;i<100;i++){
    if(await evaluate(condition))return;
    await delay(50);
  }
  throw Error(condition+' '+JSON.stringify(await evaluate('[window.errors,window.notes,document.querySelector(".timer-audio")?.innerText]')));
}
async function screenshot(name){
  await delay(550);
  const {data}=await send('Page.captureScreenshot',{format:'jpeg',quality:90});
  writeFileSync(join(tmpdir(),'doke-'+name+'.jpg'),Buffer.from(data,'base64'));
}
try{
  await send('Page.enable');
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
  await send('Page.addScriptToEvaluateOnNewDocument',{source:`
    window.errors=[];window.confirm=()=>true;
    addEventListener('securitypolicyviolation',e=>errors.push(e.violatedDirective));
    addEventListener('error',e=>errors.push(e.message));
    addEventListener('unhandledrejection',e=>errors.push(String(e.reason)));
    window.notes=[];
    // Keep the real audio clock, with a silent destination for the test.
    const connect=AudioNode.prototype.connect;
    AudioNode.prototype.connect=function(node,...args){
      if(node instanceof AudioDestinationNode){
        const mute=this.context.createGain();
        mute.gain.value=0;
        connect.call(mute,node);
        return connect.call(this,mute);
      }
      return connect.call(this,node,...args);
    };
    const start=OscillatorNode.prototype.start;
    OscillatorNode.prototype.start=function(at){
      const note={hz:this.frequency.value,delay:at-this.context.currentTime};
      notes.push(note);
      this.onended=()=>note.ended=this.context.currentTime-at;
      return start.call(this,at);
    };
  `});
  await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port});
  await wait('!!document.querySelector(".hero .star")');
  for(const width of [360,1366]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:800,deviceScaleFactor:1,mobile:false});
    assert.ok(await evaluate(`(()=>{
      const box=document.querySelector('.hero').getBoundingClientRect();
      const star=document.querySelector('.hero .star').getBoundingClientRect();
      return star.top-box.top<20&&box.right-star.right<20;
    })()`));
  }
  assert.ok(await evaluate(`(()=>{
    const footer=document.querySelector('footer');
    const year=footer.querySelector('#copyright-year'),now=new Date().getFullYear();
    if(year.textContent!==String(now)||!footer.innerText.includes('BFC & Doke')||
       !footer.innerText.includes('Kefir')||!footer.querySelector('a[href="#/fonti"]'))return false;
    const original=Date.prototype.getFullYear;
    try{
      Date.prototype.getFullYear=()=>now+1;
      document.dispatchEvent(new Event('visibilitychange'));
      return year.textContent===String(now+1);
    }finally{
      Date.prototype.getFullYear=original;
      document.dispatchEvent(new Event('visibilitychange'));
    }
  })()`));
  await click('.hero .star');
  assert.equal(await evaluate('document.querySelector(".hero .star").ariaPressed'),'true');
  await evaluate('location.hash="/timers"');
  await wait('!!document.querySelector("[data-alert=sound]")');
  assert.equal(await evaluate('document.querySelector("[data-alert=sound]").checked'),false);
  const point=await evaluate(`(()=>{
    const r=document.querySelector('[data-alert=sound]').getBoundingClientRect();
    return {x:r.x+8,y:r.y+8};
  })()`);
  for(const type of ['mousePressed','mouseReleased']){
    await send('Input.dispatchMouseEvent',{type,...point,button:'left',clickCount:1});
  }
  await wait('document.querySelector("[data-alert=sound]").checked');
  await change('[data-alert=tone]','soft');
  await change('[data-alert=volume]',36);
  await click('[data-preview-alert]');
  await wait('notes.length===1');
  assert.equal(await evaluate('notes[0].hz'),440);
  await change('[data-field=minutes]',.05);
  await click('[data-start=manual]');
  await wait('notes.length===2');
  await click('[data-pause]');
  await wait('notes[1].ended<0');
  await click('[data-pause]');
  await wait('notes.length===3');
  await click('[data-remove-timer]');
  await wait('notes[2].ended<0');
  await change('[data-alert=tone]','double');
  await change('[data-field=minutes]',.02);
  await click('[data-start=manual]');
  await wait('notes.length===5');
  await evaluate('location.hash="/items"');
  await wait('notes[4].ended>0');
  assert.deepEqual(await evaluate('notes.slice(3).map(n=>n.hz)'),[880,880]);
  await evaluate('location.hash="/timers"');
  await wait('!!document.querySelector("[data-alert=sound]")');
  // Simula due timer avviati insieme, come due postazioni nello stesso ciclo.
  await change('[data-field=minutes]',.2);
  await evaluate(`(()=>{
    const clock=Date.now,now=clock();
    try{
      Date.now=()=>now;
      for(let i=0;i<2;i++)document.querySelector('[data-start=manual]').click();
    }finally{Date.now=clock}
  })()`);
  await wait('notes.length>=7');
  assert.equal(await evaluate('notes.length'),7);
  await click('[data-alert=sound]');
  await wait('notes[5].ended<0&&notes[6].ended<0');
  await click('[data-remove-timer]');
  await click('[data-remove-timer]');
  await click('[data-remove-timer]');
  await click('[data-alert=sound]');
  await evaluate('window.old=true');
  await send('Page.reload',{ignoreCache:true});
  await wait('!window.old&&!!document.querySelector("[data-alert=sound]")');
  assert.deepEqual(await evaluate('[document.querySelector("[data-alert=sound]").checked,document.querySelector("[data-alert=tone]").value,document.querySelector("[data-alert=volume]").value,notes.length]'),[true,'double','36',0]);
  await screenshot('timer');
  assert.equal(await evaluate('document.querySelector("[data-alert=tone]").options.length'),6);
  await change('[data-alert=tone]','melody');
  await click('[data-preview-alert]');
  await wait('notes.length===6');
  assert.ok(await evaluate('notes.at(-1).delay>2'));
  await click('[data-alert=sound]');
  await change('[data-field=minutes]',.01);
  await click('[data-start=manual]');
  await wait('!document.querySelector("[data-pause]")&&!!document.querySelector("[data-restart-timer]")');
  await click('[data-restart-timer]');
  assert.ok(await evaluate('document.querySelectorAll(".timer").length===1&&!!document.querySelector("[data-pause]")'));
  await click('[data-remove-timer]');
  await evaluate('location.hash="/mappa/city"');
  await wait('!!document.querySelector("[data-pin=poi-looty-bay-bank]")');
  await evaluate('document.querySelector(".geo-stage").scrollIntoView({block:"center"})');
  const mapWidth=()=>evaluate('document.querySelector(".geo-layer").getBoundingClientRect().width');
  await click('[data-geo=home]');
  await delay(500);
  const before=await mapWidth();
  await click('[data-pin=poi-looty-bay-bank]');
  await wait('document.querySelector(".geo-layer").getBoundingClientRect().width>'+before);
  const during=await mapWidth();
  await wait('document.querySelector(".geo-layer").getBoundingClientRect().width>'+before*2.79);
  const after=await mapWidth();
  assert.ok(before<during&&during<after,JSON.stringify({before,during,after}));
  assert.ok(await evaluate('document.querySelector(".geo-detail").textContent.includes("Grand Heist")&&!document.querySelector(".geo-detail").textContent.includes("N/A")'));
  await click('[data-pin=poi-apotheke-sunny-beach]');
  assert.ok(await evaluate('document.querySelectorAll(".pin-info").length===1&&document.querySelector(".pin-info strong").textContent===document.querySelector(".geo-detail h3").textContent'));
  await click('.geo-stage');
  assert.equal(await evaluate('document.querySelectorAll(".pin-info").length'),0);
  await click('[data-pin=poi-looty-bay-bank]');
  await screenshot('map');
  await click('.pin-info');
  await wait('document.activeElement.id==="geo-info"&&document.querySelector(".geo-detail").getBoundingClientRect().top<innerHeight/2');
  const coverage=await evaluate(`(async()=>{
    const {db}=await import('./src/ui.js');
    const {mapAreas}=await import('./src/map-model.js');
    const city=mapAreas(db).find(a=>a.id==='city');
    const seen=new Set(),crates=new Set(db.collections.map(c=>c.crate));
    let places=0,buildings=0;
    for(const point of city.points){
      const keys=point.uses.filter(k=>/^(room-key|keycard)-(epic|legendary)/.test(k.id));
      if(!point.buildings.length)continue;
      document.querySelector('[data-pin="'+point.id+'"]').click();
      const info=document.querySelector('.geo-detail');
      if(!info.querySelector('.geo-cargo')||info.querySelector('.geo-cargo [data-item^=set-]'))throw Error(point.id);
      buildings++;
      for(const k of keys){
        if(!info.querySelector('.key-guide[href="#/scheda/'+k.id+'/guida"]'))throw Error(k.id);
        seen.add(k.id);
      }
      if(point.sets.length){
        places++;
        if(info.querySelectorAll('.geo-sets [data-item^=set-]').length!==point.sets.length)throw Error(point.id);
        const items=Array.from(info.querySelectorAll('.geo-loot [data-item]'),a=>a.dataset.item);
        if(items.length!==point.loot.length||items.some(id=>crates.has(id)||id.startsWith('set-')))throw Error(point.id);
      }
    }
    return [seen.size,places,buildings];
  })()`);
  assert.deepEqual(coverage,[17,24,28]);
  await click('[data-pin=poi-reef-hotel]');
  await click('.pin-info');
  await delay(700);
  await screenshot('reef');
  assert.equal(await evaluate('document.querySelectorAll(".geo-detail .geo-loot [data-item]").length'),30);
  assert.equal(await evaluate('document.querySelectorAll(".geo-sets [data-item^=set-]").length'),17);
  assert.equal(await evaluate('document.querySelector(".geo-cargo [data-item=cargo-closed-money-bag-uncommon] b").textContent'),"×2");
  await click('.key-guide[href$="room-key-epic-6/guida"]');
  await wait('document.activeElement.dataset.raid==="room-key-epic-6"');
  await evaluate('location.hash="/shipments"');
  await wait('!!document.querySelector(".tree-stage")');
  const scale=()=>evaluate('new DOMMatrix(getComputedStyle(document.querySelector(".tree-stage")).transform).a');
  const initial=await scale();
  const samples=await evaluate(`new Promise(resolve=>{
    const scales=[];
    document.querySelector('.tree-stage [data-node=kl-545-mk1-uncommon]').click();
    function sample(){
      const scale=new DOMMatrix(getComputedStyle(document.querySelector('.tree-stage')).transform).a;
      scales.push(scale);
      if(scale===1||scales.length>100)resolve(scales);
      else requestAnimationFrame(sample);
    }
    sample();
  })`);
  assert.ok(samples.some(value=>value>initial+.001&&value<1),JSON.stringify(samples));
  assert.equal(samples.at(-1),1);
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await click('[data-ship=fit]');
  await click('.tree-stage [data-node=kl-545-mk1-uncommon]');
  assert.equal(await scale(),1);
  await evaluate('location.hash="/raid"');
  await wait('!!document.querySelector("[data-r=slot0]")');
  await change('[data-r=slot0]','trailer-uncommon');
  await click('[data-act=fill-0-electronic-fuse-uncommon]');
  await screenshot('raid');
  assert.ok(await evaluate('document.querySelector(".raid-structure").offsetWidth===document.querySelector(".raid-grid").offsetWidth'));
  assert.deepEqual(await evaluate('errors'),[]);
  assert.ok(await evaluate('document.querySelectorAll(".sponsor").length===1&&document.querySelector("main").lastElementChild.matches(".sponsor")'));
  await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/?adPreview=1#/timers'});
  await wait('document.querySelectorAll(".sponsor-preview").length===1&&!!document.querySelector(".timer-controls")');
  for(const width of [1440,820,360]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
    await screenshot('ads-'+width);
    assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth&&Array.from(document.querySelectorAll(".sponsor-unit")).every(el=>el.offsetWidth>0&&el.getBoundingClientRect().right<=innerWidth)'));
  }
  assert.deepEqual(await evaluate('errors'),[]);
  console.log('Home, audio, riavvio, mappa, raid e anteprime AdSense verificati.');
}finally{
  await close();
  server.close();
}
