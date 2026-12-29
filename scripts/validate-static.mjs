// Verifica e preparazione locale dell'app statica senza transpilation.
import {checkSecrets} from './security-audit.mjs';
import {headers,publicFiles,publicFile,generatedFiles,seoFiles} from './public-files.mjs';
import {mkdirSync,realpathSync,writeFileSync,readFileSync,readdirSync,existsSync,mkdtempSync,cpSync} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {tmpdir} from 'node:os';
import {join,resolve,relative} from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const root=fileURLToPath(new URL('../',import.meta.url));
const read=f=>readFileSync(join(root,f),'utf8');
const files=dir=>readdirSync(join(root,dir),{recursive:true,withFileTypes:true}).filter(e=>e.isFile())
 .map(e=>relative(root,join(e.parentPath,e.name)).replaceAll('\\','/'));
const code=['src','tests','scripts'].flatMap(files).filter(f=>/\.m?js$/.test(f));
const data=files('data').filter(f=>f.endsWith('.json'));
const styles=files('assets').filter(f=>f.endsWith('.css'));
const docs=readdirSync(root).filter(f=>f.endsWith('.md'));
const index=read('index.html');
const docLinks=docs.flatMap(f=>Array.from(read(f).matchAll(/\]\(([^):?#]+)\)/g),m=>m[1]));
const check=f=>assert.ok(existsSync(join(root,f)),f);
for(const path of code){
 execFileSync(process.execPath,['--check',join(root,path)]);
 const source=read(path);
 assert.doesNotMatch(source,/^(?:<{7}|>{7}|={7})/m,path);
 if(path.startsWith('src/'))assert.doesNotMatch(source,/\bdebugger\s*;|\beval\s*\(/,path);
}
for(const f of data)JSON.parse(read(f));
docLinks.forEach(check);
for(const [,f] of index.matchAll(/(?:src|href)="([^"#]+)"/g))if(!f.startsWith('https://'))check(f.replace(/^\//,''));
for(const f of styles){
 assert.ok(index.includes('href="'+f+'"'),f);
 const css=read(f).replace(/\/\*[\s\S]*?\*\//g,'');
 assert.equal(css.split('{').length,css.split('}').length,f);
 assert.doesNotMatch(css,/@import\s+|url\(\s*["']?https?:/i,f);
}
const modules=new Map();
function source(url){
 const local=fileURLToPath(url);
 assert.ok(relative(root,local).replaceAll('\\','/').startsWith('src/'));
 if(!modules.has(url.href))modules.set(url.href,new vm.SourceTextModule(readFileSync(local,'utf8'),{identifier:url.href}));
 return modules.get(url.href);
}
const entry=source(pathToFileURL(resolve(root,'src/app.js')));
await entry.link((path,from)=>source(new URL(path,from.identifier)));
console.log(code.length,'script validi,',modules.size,'moduli collegati,',styles.length,'CSS,',data.length,'JSON,',docs.length,'documenti.');
const publish=process.argv[2]==='public';
if(publish||process.argv[2]==='build'){
 const output=mkdtempSync(join(tmpdir(),'rob-run-local-'));
 // La cattura dell'utente serve solo alle prove di geometria.
 const reference=JSON.parse(read('data/shipment-layout.json')).capture.source;
 const generated=new Map([...generatedFiles,...seoFiles]);
 const entries=publish?[...publicFiles]:[...docs,...generated.keys(),...files('src'),...files('assets').filter(f=>f!==reference),...data];
 if(publish){
   for(const url of modules.keys())assert.ok(publicFile(relative(root,fileURLToPath(url)).replaceAll('\\','/')),url);
   for(const file of entries){
     if(!generated.has(file))assert.equal(realpathSync(join(root,file)),resolve(root,file),file);
     assert.ok(!file.includes('..')&&!file.startsWith('/'),file);
   }
   const rules=Object.entries({...headers,'Strict-Transport-Security':'max-age=86400'}).map(([name,value])=>'  '+name+': '+value);
   writeFileSync(join(output,'_headers'),['/*',...rules,''].join('\n'));
 }
 for(const f of entries){
   if(generated.has(f)){
     const html=generated.get(f);
     checkSecrets(Buffer.from(html),f);
     mkdirSync(resolve(output,f,'..'),{recursive:true});
     writeFileSync(join(output,f),html,{flag:'wx'});
     assert.equal(readFileSync(join(output,f),'utf8'),html);
     continue;
   }
   if(publish)checkSecrets(readFileSync(join(root,f)),f);
   cpSync(join(root,f),join(output,f),{errorOnExist:true,force:false});
   assert.ok(readFileSync(join(output,f)).equals(readFileSync(join(root,f))),f);
 }
 if(!publish)for(const file of docLinks)assert.ok(existsSync(join(output,file)),'Collegamento assente nella build · '+file);
 assert.ok(!existsSync(join(output,reference)),'La cattura è riservata ai test locali');
 console.log(publish?'Build pubblica verificata,':'Build locale verificata,',entries.length,'file in',output);
}
