import {headers,publicFile,generatedFiles,seoFiles} from './public-files.mjs';
import http from 'node:http';
import {readFile,realpath} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve, sep, extname} from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const types={'.txt':'text/plain','.xml':'application/xml','.yaml':'application/yaml','.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.md':'text/plain'};
const rootPath=await realpath(root);
const localDocs=new Set(['CHANGELOG.md','ECONOMY.md','IMAGE_COVERAGE.md','MISSING_DATA.md','PROGRESS.md','SOURCES.md','TERZO_GOAL.md']);
const fixtures=new Set(['assets/rob-run.png','assets/icons/items/parcel-uncommon.webp','assets/icons/items/buletti-soltempra-exotic.webp']);
const allowed=name=>localDocs.has(name)||fixtures.has(name)||publicFile(name);
export const server=http.createServer(async(req,res)=>{
  for(const [name,value] of Object.entries(headers))res.setHeader(name,value);
  try{
    if(!/^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(req.headers.host||'')){res.writeHead(403).end();return}
    if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'}).end();return}
    const pathname=req.url.split('?',1)[0];
    if(!/^\/(?:[\w.-]+\/)*[\w.-]*$/.test(pathname)||pathname.includes('..')){res.writeHead(404).end();return}
    const name=pathname.slice(1)+(pathname.endsWith('/')?'index.html':'');
    const generated=generatedFiles.get(name)??seoFiles.get(name);
    if(generated!==undefined){
      res.writeHead(200,{'Content-Type':types[extname(name)]+'; charset=utf-8'});
      res.end(req.method==='HEAD'?undefined:generated);return;
    }
    if(!pathname.endsWith('/')&&[generatedFiles,seoFiles].some(files=>files.has(name+'/index.html'))){
      res.writeHead(301,{Location:pathname+'/'+req.url.slice(pathname.length)}).end();return;
    }
    if(!allowed(name)){
      res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});
      res.end(req.method==='HEAD'?undefined:seoFiles.get('404.html'));return;
    }
    const path=await realpath(resolve(rootPath,name));
    if(!path.startsWith(rootPath+sep)||path!==resolve(rootPath,name)){res.writeHead(404).end();return}
    const body=await readFile(path);
    res.writeHead(200,{'Content-Type':types[extname(path)]+'; charset=utf-8'});
    res.end(req.method==='HEAD'?undefined:body);
  }catch{res.writeHead(404).end('Risorsa assente')}
});
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  server.listen(Number(process.env.PORT||4173),'127.0.0.1',()=>console.log('ROB RUN Wiki · http://127.0.0.1:'+server.address().port));
}

