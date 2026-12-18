import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve, sep, extname} from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const types={'.yaml':'application/yaml','.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.md':'text/plain'};
export const server=http.createServer(async(req,res)=>{
  try{
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return}
    const path=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
    if(!path.startsWith(resolve(root)+sep)||!types[extname(path)]){res.writeHead(404).end();return}
    const body=await readFile(path);
    res.writeHead(200,{'Content-Type':types[extname(path)]+'; charset=utf-8','X-Content-Type-Options':'nosniff'});
    res.end(req.method==='HEAD'?undefined:body);
  }catch{res.writeHead(404).end('Risorsa assente')}
});
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  server.listen(Number(process.env.PORT||4173),'127.0.0.1',()=>console.log('ROB RUN Wiki · http://127.0.0.1:'+server.address().port));
}

