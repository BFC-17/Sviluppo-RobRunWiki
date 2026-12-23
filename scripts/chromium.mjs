import {spawn} from 'node:child_process';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
export async function browser(start='about:blank',locale='it-IT',incognito=false){
  return launch(start,locale,await mkdtemp(join(tmpdir(),'rob-run-chrome-')),incognito);
}
async function launch(start,locale,profile,incognito){
  const child=spawn(process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
    ['--headless=new',...(incognito?['--incognito']:[]),'--lang='+locale,'--remote-debugging-port=0','--disable-background-networking','--disable-extensions','--no-first-run','--disable-sync','--enable-unsafe-swiftshader',...(process.env.RR_TEST_SINGLE_PROCESS==='1'?['--no-sandbox','--single-process','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1']:[]),'--user-data-dir='+profile,start],
    {windowsHide:true,stdio:'ignore'});
  let port, socket,seq=0;
  const pending=new Map(),events=new Set();
  async function close(){
    socket?.close();child.kill();
    for(let i=0;i<15;i++){try{await rm(profile,{recursive:true,force:true});break}catch{await delay(200)}}
  }
  try{
    for(let i=0;i<100&&!port;i++){await delay(100);try{port=+(await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]}catch{}}
    if(!port)throw Error('Chromium non ha aperto la porta locale di test');
    const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
    socket=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl);
    await new Promise((ok,no)=>{socket.onopen=ok;socket.onerror=no});
    socket.onmessage=({data})=>{const m=JSON.parse(data),p=pending.get(m.id);if(m.method)for(const listener of events)listener(m.method,m.params);if(p){pending.delete(m.id);if(m.error)p.reject(Error(m.error.message));else p.resolve(m.result)}};
    function send(method,params={}){return new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}))})}
    async function evaluate(expression){const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value}
    await send('Page.addScriptToEvaluateOnNewDocument',{source:"Object.defineProperty(navigator,'language',{configurable:true,value:"+JSON.stringify(locale)+"})"});
    async function restart(){
      // Chiusura normale e riuso del solo profilo temporaneo di questo test.
      const exited=new Promise(resolve=>child.once('exit',resolve));
      socket.send(JSON.stringify({id:++seq,method:'Browser.close'}));
      const code=await Promise.race([exited,delay(8000,undefined,{ref:false})]);
      if(code!==0)throw Error('Chiusura Chromium · '+code);
      await rm(join(profile,'DevToolsActivePort'),{force:true});
      return launch('about:blank',locale,profile,incognito);
    }
    return {send,evaluate,close,restart,onEvent:fn=>events.add(fn)};
  }catch(e){await close();throw e}
}

