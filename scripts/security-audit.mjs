import {execFileSync} from 'node:child_process';
import {existsSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

// Controllo euristico offline. I messaggi non riportano mai il valore rilevato.
const signatures=[
 /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/,
 /\b(?:gh[pousr]_[\w-]{30,}|github_pat_[\w-]{50,}|(?:AKIA|ASIA)[A-Z0-9]{16}|AIza[\w-]{35}|sk-[\w-]{30,}|xox[baprs]-[\w-]{20,})\b/,
 /(?:password|passwd|api[_-]?key|client[_-]?secret|access[_-]?token|auth[_-]?token)["']?\s*[:=]\s*["']?[\w.+/=-]{8,}/i,
 /(?:https?|mongodb|postgres):\/\/[^/\s:@]+:[^/\s@]+@/i,
 /Authorization:\s*Bearer\s+[\w.-]{16,}/i,
 /GPS(?:Latitude|Longitude)/
];
export function checkSecrets(bytes,name){
 const content=bytes.toString('latin1');
 const index=signatures.findIndex(re=>re.test(content));
 if(index>=0)throw Error('Verificare firma '+index+' in '+name);
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const git=(args,input)=>execFileSync('git',args,{input,maxBuffer:128*1024*1024});
 const files=git(['ls-files','--cached','--others','--exclude-standard','-z']).toString().split('\0').filter(f=>f&&existsSync(f));
 for(const f of files)checkSecrets(readFileSync(f),f);
 const ids=git(['rev-list','--objects','--all','--no-object-names']).toString().trim().split('\n');
 let blobs=0,commits=0;
 for(let i=0;i<ids.length;i+=64){
   const data=git(['cat-file','--batch'],ids.slice(i,i+64).join('\n')+'\n');
   let start=0;
   while(start<data.length){
     const end=data.indexOf(10,start);
     const [id,type,size]=data.toString('ascii',start,end).split(' ');
     if(!size||end<0||end+Number(size)+2>data.length)throw Error('Oggetto Git incompleto');
     start=end+1;
     if(type==='blob')blobs++;
     if(type==='commit')commits++;
     checkSecrets(data.subarray(start,start+Number(size)),id);
     start+=Number(size)+1;
   }
 }
 console.log(files.length,'file locali,',blobs,'blob,',commits,'commit raggiungibili. Nessuna firma rilevata.');
}
