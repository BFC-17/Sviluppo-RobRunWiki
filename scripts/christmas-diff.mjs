import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {isDeepStrictEqual as equal} from 'node:util';

const base='49a710dbb2523e2ae23bff0ad04f8f94bc21f109';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});
const read=file=>fs.readFileSync(file,'utf8');
const previous=git('ls-tree','-r','--name-only',base,'data').trim().split('\n');
const current=fs.readdirSync('data').map(name=>'data/'+name);
const tables={};
for(const file of [...new Set([...previous,...current])].sort()){
 if(!file.endsWith('.json'))continue;
 const old=previous.includes(file)?JSON.parse(git('show',base+':'+file)):null;
 const now=current.includes(file)?JSON.parse(read(file)):null;
 if(equal(old,now)){tables[file]='unchanged';continue}
 if(!old||!now){tables[file]=old?'removed':'added';continue}
 const keyed=[old,now].every(a=>Array.isArray(a)&&a.every(r=>r?.id)&&new Set(a.map(r=>r.id)).size===a.length);
 const index=a=>keyed?Object.fromEntries(a.map(r=>[r.id,r])):a;
 const a=index(old),b=index(now);
 const changed={},added=[],removed=[];
 for(const id of new Set([...Object.keys(a),...Object.keys(b)])){
   if(!Object.hasOwn(a,id))added.push(id);
   else if(!Object.hasOwn(b,id))removed.push(id);
   else if(!equal(a[id],b[id]))changed[id]=keyed?[...new Set([...Object.keys(a[id]),...Object.keys(b[id])])].filter(f=>!equal(a[id][f],b[id][f])):true;
 }
 tables[file]={added,removed,changed};
}
const rows=read('qa-bfc/statistiche.csv').trimEnd().split(/\r?\n/).slice(1).map(line=>Array.from(line.matchAll(/"((?:""|[^"])*)"(?:,|$)/g),m=>m[1].replaceAll('""','"')));
const latest=new Map(rows.map(r=>[r[0]+'|'+r[1],r]));
const steam={same:0,changed:[],suspended:[],otherSnapshots:[],absent:[]};
for(const [id,field,value] of JSON.parse(read('qa-bfc/steam-27322087.json'))){
 const k=id+'|'+field,row=latest.get(k);
 if(!row)steam.absent.push(k);
 else if(row[3]==='Non ancora implementato o sospeso')steam.suspended.push(k);
 else if(row[3]!=='Confermato'||row[4]!=='Steam 27506826')steam.otherSnapshots.push(k);
 else if(equal(JSON.parse(value),JSON.parse(row[2])))steam.same++;
 else steam.changed.push({id,field,before:JSON.parse(value),after:JSON.parse(row[2])});
}
fs.writeFileSync('qa-christmas/comparison.json',JSON.stringify({base,tables,steam},null,2)+'\n');
console.log(tables['data/items.json'],tables['data/vehicles.json'],Object.keys(tables).length,steam.same,steam.changed.length,steam.otherSnapshots.length,steam.absent.length);
