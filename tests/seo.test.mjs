import test from 'node:test';
import assert from 'node:assert/strict';
import {headers,generatedFiles,seoFiles,publicFile} from '../scripts/public-files.mjs';
import {execFileSync} from 'node:child_process';
import {readFileSync,rmSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {server} from '../scripts/server.mjs';
import {siteOrigin,wikiPath} from '../src/urls.js';

const url=path=>siteOrigin+path;
const go=(lang,route)=>seoFiles.get(wikiPath(lang,route).slice(1)+'index.html');
const sitemapResources={
 'sitemap.xml':'application/xml; charset=utf-8',
 'sitemap.txt':'text/plain; charset=utf-8',
 'robots.txt':'text/plain; charset=utf-8'
};
const userAgents=['Mozilla/5.0','Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'];
const canonical=html=>html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];

test('La sitemap contiene tutti e soli i documenti canonici indicizzabili',()=>{
 const sitemap=seoFiles.get('sitemap.xml');
 const entries=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([,u])=>u);
 const indexed=new Set(entries);
 assert.match(sitemap,/^<\?xml version="1\.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9" xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml">/);
 assert.doesNotMatch(sitemap,/<!DOCTYPE|<!ENTITY|<html\b/i);
 assert.ok(Buffer.byteLength(sitemap)<=52_428_800);
 assert.ok(entries.length<=50_000);
 assert.equal(seoFiles.get('sitemap.txt'),entries.join('\n')+'\n');
 const xmlEntries=new Map();
 for(const [,location,alternates] of sitemap.matchAll(/<url><loc>([^<]+)<\/loc>((?:<xhtml:link rel="alternate" hreflang="[^"]+" href="[^"]+"\/>)+)<\/url>/g)){
   const address=new URL(location);
   assert.equal(address.origin,siteOrigin,location);
   assert.equal(location,address.origin+address.pathname,location);
   assert.ok(address.pathname.endsWith('/'),location);
   assert.ok(location.length<2048);
   const links=[...alternates.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(([,lang,target])=>[lang,target]);
   assert.deepEqual(links.map(([lang])=>lang).sort(),['en','it','ru','x-default']);
   assert.equal(new Map(links).get('x-default'),new Map(links).get('en'));
   xmlEntries.set(location,new Map(links));
 }
 assert.equal(xmlEntries.size,entries.length);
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
     const htmlAlternates=[...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map(([,code,alt])=>[code,alt]);
     assert.equal(htmlAlternates.length,4,file);
     assert.deepEqual(new Map(htmlAlternates),xmlEntries.get(page),file);
     for(const [,alt] of htmlAlternates){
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
 for(const [file,mime] of Object.entries(sitemapResources)){
   for(const agent of userAgents){
     for(const method of ['GET','HEAD']){
       const response=await fetch(root+'/'+file,{method,headers:{'User-Agent':agent},redirect:'manual'});
       assert.equal(response.status,200,file);
       assert.equal(response.headers.get('content-type'),mime,file);
       assert.equal(response.headers.get('location'),null,file);
       assert.equal(response.headers.get('x-robots-tag'),null,file);
       assert.equal(response.headers.get('x-content-type-options'),'nosniff',file);
       assert.equal(await response.text(),method==='GET'?seoFiles.get(file):'',file);
     }
   }
 }
});


test('La directory consegnata a Pages include le risorse di indicizzazione',t=>{
 const cwd=fileURLToPath(new URL('../',import.meta.url));
 const result=execFileSync(process.execPath,['--experimental-vm-modules','scripts/validate-static.mjs','public'],{
   cwd,encoding:'utf8',stdio:['ignore','pipe','pipe']
 });
 const output=result.match(/^Build pubblica verificata, \d+ file in (.+)$/m)?.[1];
 assert.ok(output?.startsWith(join(resolve(tmpdir()),'rob-run-local-')));
 t.after(()=>rmSync(output,{recursive:true,force:true}));
 for(const file of Object.keys(sitemapResources))assert.equal(readFileSync(join(output,file),'utf8'),seoFiles.get(file),file);
 assert.match(readFileSync(join(output,'404.html'),'utf8'),/<meta name="robots" content="noindex">/);
 const homepage=readFileSync(join(output,'index.html'),'utf8');
 assert.match(homepage,/<meta name="google-site-verification" content="JgPQne9TwUPRBJoznI6U7lYyWGEZQNnEchzosgvCz_U"/);
 assert.doesNotMatch(homepage,/data-cf-beacon|<script\b[^>]*src="https:\/\/static\.cloudflareinsights/);
 const rules=readFileSync(join(output,'_headers'),'utf8');
 assert.match(rules,/^\/\*\r?\n/);
 assert.match(rules,/connect-src 'self' blob: https:\/\/cloudflareinsights\.com;/);
 const publicResources=new Set(['/*',...Object.keys(sitemapResources).map(file=>'/'+file)]);
 for(const block of rules.split(/\r?\n(?=\/|https?:\/\/)/)){
   if(publicResources.has(block.split(/\r?\n/,1)[0]))assert.doesNotMatch(block,/x-robots-tag|location:/i);
 }
});
