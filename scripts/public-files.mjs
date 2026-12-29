import {generateSEO} from './seo-pages.mjs';
import {generateLegal} from './legal-pages.mjs';
import {existsSync,readFileSync,realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {tableNames} from '../src/catalog.js';

export const headers={
 'Content-Security-Policy':"default-src 'self'; script-src 'self' https://static.cloudflareinsights.com/beacon.min.js; script-src-attr 'none'; worker-src 'none'; font-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' blob: https://cloudflareinsights.com; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
 'X-Frame-Options':'DENY',
 'X-Content-Type-Options':'nosniff',
 'Referrer-Policy':'no-referrer',
 'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
 'Cross-Origin-Resource-Policy':'same-origin',
 'Cross-Origin-Opener-Policy':'same-origin',
 'Cache-Control':'no-cache'
};

// Nessuna directory viene pubblicata per intero. I percorsi dinamici sono espliciti.
export const publicFiles=new Set(['index.html','assets/larry.png','assets/looty-bay.jpg',
 'assets/rob-run-wiki.svg','assets/icons/cargo/collection-slot-2.png',
 ...['it','en','ru'].map(lang=>'src/locales/'+lang+'.yaml'),
 ...['city-region.webp','world-preview.webp','world.webp','city.png','city-mobile.webp','lair.png','prison.png',
    'sectorcenter.png','settlement.png','settlement2.png'].map(file=>'assets/maps/'+file)]);
export const publicFile=name=>publicFiles.has(name);
const root=new URL('../',import.meta.url);
function read(file){
 const path=fileURLToPath(new URL(file,root));
 if(realpathSync(path)!==path)throw Error('Percorso indiretto '+file);
 return readFileSync(path,'utf8');
}
for(const [,file] of read('index.html').matchAll(/href="(assets\/[\w.-]+\.(?:svg|css))"/g))publicFiles.add(file);
function moduleTree(file){
 if(publicFile(file))return;
 publicFiles.add(file);
 for(const [,dependency] of read(file).matchAll(/(?:from\s*|import\s*)['"]\.\/([\w-]+\.js)['"]/g))moduleTree('src/'+dependency);
}
moduleTree('src/app.js');
for(const key of tableNames){
 const file='data/'+key+'.json';
 publicFiles.add(file);
 for(const [,image] of read(file).matchAll(/"(assets\/(?:icons|shipments|maps)\/(?:[\w-]+\/)*[\w-]+\.(?:png|webp|jpg|svg))"/g)){
   if(image!=='assets/shipments/shipment_tree.png')publicFiles.add(image);
 }
}

export const generatedFiles=generateLegal(read);
export const seoFiles=generateSEO(read,generatedFiles);
for(const file of [...generatedFiles.keys(),...seoFiles.keys()])publicFiles.add(file);
// Il file viene predisposto dal titolare soltanto dopo autorizzazione.
if(existsSync(new URL('ads.txt',root))){
 const ads=read('ads.txt');
 if(!/^google\.com,\s*pub-\d{16},\s*DIRECT,\s*f08c47fec0942fa0\s*$/i.test(ads))throw Error('Verificare ads.txt');
 publicFiles.add('ads.txt');
}
