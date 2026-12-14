import {spawn} from 'node:child_process';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
export async function browser(start='about:blank'){
  const profile=await mkdtemp(join(tmpdir(),'rob-run-chrome-'));
  const child=spawn(process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
    ['--headless=new','--remote-debugging-port=0','--disable-background-networking','--disable-extensions','--no-first-run','--disable-sync','--enable-unsafe-swiftshader',...(process.env.RR_TEST_SINGLE_PROCESS==='1'?['--no-sandbox','--single-process','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1']:[]),'--user-data-dir='+profile,start],
    {windowsHide:true,stdio:'ignore'});
  let port, socket,seq=0;
  const pending=new Map();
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
    socket.onmessage=({data})=>{const m=JSON.parse(data),p=pending.get(m.id);if(p){pending.delete(m.id);if(m.error)p.reject(Error(m.error.message));else p.resolve(m.result)}};
    function send(method,params={}){return new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}))})}
    async function evaluate(expression){const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value}
    return {send,evaluate,close};
  }catch(e){await close();throw e}
}

