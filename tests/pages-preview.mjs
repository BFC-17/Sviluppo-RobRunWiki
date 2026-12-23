// Prova locale dell'output statico. Nessun contatto con Cloudflare.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFileSync,readdirSync,statSync,realpathSync} from 'node:fs';
import {extname,join,resolve} from 'node:path';
import {publicFiles,generatedFiles,headers} from '../scripts/public-files.mjs';

export function preview(folder){
 const root=realpathSync(folder);
 const files=readdirSync(root,{recursive:true}).filter(p=>statSync(join(root,p)).isFile()).map(p=>p.replaceAll('\\','/'));
 assert.deepEqual(new Set(files),new Set(['_headers',...publicFiles]));
 for(const file of files)assert.equal(realpathSync(join(root,file)),resolve(root,file));
 for(const [name,html] of generatedFiles)assert.equal(readFileSync(join(root,name),'utf8'),html);
 const [scope,...lines]=readFileSync(join(root,'_headers'),'utf8').trim().split(/\r?\n/);
 assert.equal(scope,'/*');
 const policy=Object.fromEntries(lines.map(line=>{
   const start=line.indexOf(':');
   return [line.slice(0,start).trim(),line.slice(start+1).trim()];
 }));
 assert.deepEqual(policy,{...headers,'Strict-Transport-Security':'max-age=86400'});
 const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.yaml':'application/yaml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.txt':'text/plain'};
 return createServer((req,res)=>{
   const path=req.url.split('?',1)[0].slice(1);
   const name=path===''||path.endsWith('/')?path+'index.html':path;
   if(!publicFiles.has(name)||req.method!=='GET')return res.writeHead(404).end();
   res.writeHead(200,{...policy,'Content-Type':mime[extname(name)]+'; charset=utf-8'});
   res.end(readFileSync(join(root,name)));
 });
}
