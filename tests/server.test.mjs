import test from 'node:test';
import assert from 'node:assert/strict';
import {generatedFiles,publicFile} from '../scripts/public-files.mjs';
import {server} from '../scripts/server.mjs';

test('Risorse pubbliche e protezioni del server locale',async t=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>server.close());
 const root='http://127.0.0.1:'+server.address().port;
 const page=await fetch(root);
 const policy=page.headers.get('content-security-policy');
 assert.ok(policy.split('; ').includes("script-src 'self' https://static.cloudflareinsights.com/beacon.min.js"));
 assert.ok(policy.split('; ').includes("connect-src 'self' blob: https://cloudflareinsights.com"));
 assert.match(policy,/frame-ancestors 'none'/);
 const html=await page.text();
 assert.ok(html.includes(policy.split('; frame-ancestors')[0]));
 assert.doesNotMatch(html,/<script\b[^>]*cloudflareinsights|data-cf-beacon/i);
 assert.equal(generatedFiles.size,18);
 for(const [file] of generatedFiles){
   const path='/'+file.replace(/index\.html$/,'');
   const legal=await fetch(root+path);
   assert.equal(legal.status,200,path);
   assert.equal(legal.headers.get('content-security-policy'),policy,path);
   const document=await legal.text();
   assert.match(document,new RegExp('<html lang="'+file.split('/')[0]+'">'));
   assert.doesNotMatch(document,/<script\b|data-cf-beacon/i);
   if(/\/(privacy|cookies)\//.test(file))assert.match(document,/Cloudflare Web Analytics/);
 }
 assert.equal(page.headers.get('referrer-policy'),'no-referrer');
 assert.equal(page.headers.get('x-content-type-options'),'nosniff');
 for(const name of ['src/debug.js','assets/backup.png','data/image-sources.json','data/private.json','PROGRESS.md','assets/rob-run.png'])assert.equal(publicFile(name),false,name);
 assert.match(policy,/worker-src 'none'/);
 assert.equal(page.headers.get('x-frame-options'),'DENY');
 for(const path of ['/.git/config','/.env','/data/image-sources.json','//index.html','/src/%61pp.js','/data/','/package.json','/AGENTS.md','/assets/shipments/shipment_tree.png']){
   assert.equal((await fetch(root+path)).status,404);
 }
 assert.equal((await fetch(root,{method:'POST'})).status,405);
 assert.equal((await fetch(root+'/src/app.js',{method:'HEAD'})).status,200);
});
