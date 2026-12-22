// Confronto delle traduzioni locali. La build effettiva è verificata da audit-stats.mjs.
import fs from 'node:fs';
import {join} from 'node:path';

import {readBundle} from './unity-bundle.mjs';
import assert from 'node:assert/strict';
const dir=process.argv[2];
if(!dir)throw Error('Indicare la cartella StandaloneWindows64 di ROB RUN.');
const get=f=>JSON.parse(fs.readFileSync(new URL('../data/'+f+'.json',import.meta.url)));
const items=get('items'),cargo=get('cargo'),vehicles=get('vehicles'),all=[...items,...cargo,...vehicles];
const keys={...get('icons'),...get('icon-references')};
const shared=readBundle(join(dir,'localization-assets-shared_assets_all.bundle'));
const eng=readBundle(join(dir,fs.readdirSync(dir).find(f=>f.startsWith('localization-string-tables-russian'))));
const token=(buf,at)=>buf.toString('hex',at,at+8);
const words=new Map(),dict={};
for(const {0:k,index:i} of shared.toString('latin1').matchAll(/[a-zA-Z0-9_]+/g)){
 if(i>=12&&shared.readUInt32LE(i-4)===k.length)words.set(token(shared,i-12),k);
}
for(let i=0;i<eng.length-12;i+=4){
 const k=words.get(token(eng,i)),size=eng.readUInt32LE(i+8);
 if(k&&size>0&&size<800)dict[k]=eng.toString('utf8',i+12,i+12+size);
}
const d=get('descriptions');
const extra=['Места','Ячейки багажника','Слоты груза','Сцепление в поворотах · перед / зад','Сцепление при блокировке · перед / зад','Радиус в игре','Задержка в игре','Очки брони','Слот коллекции','Слоты Lab Table','Полицейское радио','Шанс повысить качество','Получатели сигнала'];
const rows={it:[],en:[],ru:[]};
for(const [group,entries] of Object.entries({description:d.entries,stat:d.characteristics,more:d.supplementary})){
 for(const [k,v] of Object.entries(entries)){
   const key=group+'.'+k;
   const ru=group==='more'?extra.shift():dict[k].replace(/<[^>]+>/g,'').replaceAll('\\n','\n').trim();
   for(const [lang,text] of Object.entries({...v,ru})){
     assert.ok(text,key);
     rows[lang].push(key+': '+JSON.stringify(text));
   }
 }
}
for(const [lang,list] of Object.entries(rows)){
 const path=new URL('../src/locales/'+lang+'.yaml',import.meta.url);
 const part=list.join('\n')+'\n';
 if(process.argv.includes('--write'))fs.writeFileSync(path,part+(fs.existsSync(path)?fs.readFileSync(path,'utf8').split(/^# UI/m)[1]?.replace(/^/,'# UI')||'':''));
 assert.ok(fs.readFileSync(path,'utf8').replaceAll('\r\n','\n').startsWith(part),lang);
 console.log(lang,list.length,'voci controllate');
}
