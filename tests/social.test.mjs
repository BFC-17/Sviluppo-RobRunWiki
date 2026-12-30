import test from 'node:test';
import assert from 'node:assert/strict';
import {generatedFiles,seoFiles,publicFile} from '../scripts/public-files.mjs';

const names=['TikTok','Instagram','YouTube'];
const urls=['https://www.tiktok.com/@robrun_wiki','https://www.instagram.com/robrunwiki/','https://www.youtube.com/@robrunwiki'];
const groups=html=>[...html.matchAll(/<nav class="social-links([^"]*)"[^>]*>(.*?)<\/nav>/g)];

function checkGroup([,kind,html],compact){
 assert.equal(kind.includes('--compact'),compact);
 assert.deepEqual([...html.matchAll(/href="([^"]+)"/g)].map(([,url])=>url),urls);
 assert.deepEqual([...html.matchAll(compact?/aria-label="([^"]+)"/g:/<span>([^<]+)<\/span>/g)].map(([,name])=>name),names);
 assert.equal((html.match(/<svg [^>]+aria-hidden="true"/g)||[]).length,3);
}

test('I profili social sono link statici nelle tre lingue, nel footer e nei Contatti',()=>{
 assert.ok(publicFile('assets/social.css'));
 for(const [path,html] of [...seoFiles,...generatedFiles]){
   if(!path.endsWith('.html'))continue;
   const social=groups(html);
   const contacts=path.endsWith('/contact/index.html');
   if(path==='404.html'){
     assert.equal(social.length,1);
     checkGroup(social[0],false);
     continue;
   }
   assert.equal(social.length,contacts?3:2,path);
   checkGroup(social[0],true);
   for(const group of social.slice(1))checkGroup(group,false);
   assert.match(html,/<footer[\s\S]*<nav class="social-links"/);
   if(html.includes('class="quick-links"'))assert.ok(social[0].index<html.indexOf('class="quick-links"'));
   if(contacts)assert.ok(social[1].index<html.indexOf('<footer'));
 }
});
