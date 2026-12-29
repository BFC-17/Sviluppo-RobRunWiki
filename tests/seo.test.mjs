import test from 'node:test';
import assert from 'node:assert/strict';
import {headers,generatedFiles,seoFiles,publicFile} from '../scripts/public-files.mjs';
import {server} from '../scripts/server.mjs';
import {siteOrigin,wikiPath} from '../src/urls.js';

const url=path=>siteOrigin+path;
const go=(lang,route)=>seoFiles.get(wikiPath(lang,route).slice(1)+'index.html');
const canonical=html=>html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];

test('La sitemap contiene tutti e soli i documenti canonici indicizzabili',()=>{
 const sitemap=seoFiles.get('sitemap.xml');
 const entries=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([,u])=>u);
 const indexed=new Set(entries);
 assert.equal(indexed.size,entries.length);
 assert.match(seoFiles.get('robots.txt'),/^User-agent: \*\nAllow: \/\nSitemap: https:\/\/robrunwiki\.pages\.dev\/sitemap\.xml\n$/);
 const titles=new Map();
 for(const [file,html] of [...seoFiles,...generatedFiles]){
   if(!file.endsWith('index.html'))continue;
   const page=url('/'+file.replace(/index\.html$/,''));
   assert.ok(publicFile(file),file);
   assert.equal(canonical(html),page,file);
   assert.match(html,/<meta name="description" content="[^"]+">/);
   assert.match(html,/<h1>[\s\S]+?<\/h1>/);
   assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,file);
   assert.equal(indexed.has(page),!html.includes('<meta name="robots" content="noindex">'),file);
   const lang=html.match(/<html lang="([^"]+)"/)[1],title=html.match(/<title>(.*?)<\/title>/)[1];
   const k=lang+':'+title;
   assert.ok(!titles.has(k),file+' duplicates '+titles.get(k));
   titles.set(k,file);
   if(indexed.has(page)){
     assert.match(html,new RegExp('hreflang="'+lang+'" href="'+page+'">'));
     for(const [,alt] of html.matchAll(/<link rel="alternate" hreflang="[^"]+" href="([^"]+)">/g)){
       assert.ok(indexed.has(alt),alt);
       const target=alt.slice(siteOrigin.length+1)+'index.html';
       assert.ok((seoFiles.get(target)||generatedFiles.get(target)).includes('hreflang="'+lang+'" href="'+page+'"'));
     }
   }
   for(const [,path] of html.matchAll(/(?:src|href)="(\/(?!\/)[^"#]*)(?:#[^"]*)?"/g)){
     const local=path.slice(1)+(path.endsWith('/')?'index.html':'');
     assert.ok(publicFile(local),file+' → '+path);
   }
 }
 assert.ok(entries.length>1900);
 assert.equal((go('en','').match(/name="google-site-verification"/g)||[]).length,1);
 assert.match(go('en',''),/name="google-site-verification" content="JgPQne9TwUPRBJoznI6U7lYyWGEZQNnEchzosgvCz_U"/);
 assert.doesNotMatch(go('ru',''),/google-site-verification/);
 assert.match(go('it','scheda/kl-545-mk1-uncommon'),/Un fucile d’assalto affidabile|Un fucile d'assalto affidabile/);
 assert.match(go('ru','scheda/kl-545-mk1-uncommon'),/Надежная штурмовая винтовка/);
 assert.match(go('en','scheda/kl-545-mk1-uncommon'),/A reliable assault rifle/);
 assert.match(go('it','scheda/kl-545-mk1-uncommon'),/application\/ld\+json.*BreadcrumbList/);
 assert.equal(indexed.has(url('/it/settings/')),false);
 assert.equal(indexed.has(url('/en/scheda/crypto-wallet-uncommon/')),false);
});

test('Il server espone HTML diretto, redirect canonico e 404 effettivi',async t=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>server.close());
 const root='http://127.0.0.1:'+server.address().port;
 const document=await fetch(root+'/it/scheda/vehicle-longhorn-guard/');
 assert.equal(document.status,200);
 assert.equal(document.headers.get('content-security-policy'),headers['Content-Security-Policy']);
 const html=await document.text();
 assert.match(html,/<h1>Longhorn Guard/);
 assert.match(html,/href="\/it\/vehicles\/">/);
 const redirect=await fetch(root+'/it/vehicles?test=1',{redirect:'manual'});
 assert.equal(redirect.status,301);
 assert.equal(redirect.headers.get('location'),'/it/vehicles/?test=1');
 for(const path of ['/en/scheda/does-not-exist/','/it/nessuna-sezione/','/missing.webp']){
   const response=await fetch(root+path);
   assert.equal(response.status,404);
   assert.match(await response.text(),/<meta name="robots" content="noindex">/);
 }
 assert.match((await fetch(root+'/sitemap.xml')).headers.get('content-type'),/^application\/xml/);
});
