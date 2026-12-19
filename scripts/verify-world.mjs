// Verifica indipendente delle 13 aree e delle celle usando i triangoli del client.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {objects} from './atlas.mjs';
import {readBundle} from './unity-bundle.mjs';
import {gridWorld,unproject} from '../src/map-model.js';
const get=f=>JSON.parse(readFileSync(new URL('../data/'+f+'.json',import.meta.url)));
const path=join(process.argv[2],'space-realm_assets_all.bundle');
const align=n=>Math.ceil(n/4)*4;
const nm=o=>o.data.toString('utf8',4,4+o.data.readUInt32LE(0));
const area=get('maps').find(m=>m.id==='world'),bounds=get('cartography').maps.world.bounds;
const data=get('settlements');
const layouts=[data.districts,data.alternate].filter(Boolean);
const remaining=layouts.map(districts=>new Set(districts.map((_,i)=>i)));
const seen=new Map();
let areas=0,count=0;
for (const o of objects(readBundle(path,Number(readBundle(path,64).readBigUInt64BE(24)))).filter(o=>o.type===43&&/^(Sector\d|SectorCenter\d|Location\d)$/.test(nm(o)))){
 const d=o.data,k=align(nm(o).length)+4,q=k+100+align(d.readUInt32LE(k+96))+68,n=d.readUInt32LE(k+24),pts=Array.from({length:n},(_,i)=>[0,4,8].map(j=>+d.readFloatLE(q+i*56+j).toFixed(4)));
const cells=pts.filter((a,i)=>[3,6,9,12,15].every(j=>String(a)===String(pts[i+j])));
 const r=[0,2].map(j=>+(cells.reduce((v,p)=>v+p[j],0)/cells.length).toFixed(4));
 const name=nm(o),i=+name.at(-1);
 if(/^Sector\d$/.test(name)){
   // L'ordine delle mesh non corrisponde all'ordine dei due layout.
   const match=layouts.findIndex((districts,k)=>{
     if(!remaining[k].has(i))return false;
     const district=districts[i];
     const buildings=Array.isArray(district.buildings)?district.buildings.map(b=>b.grid):Object.values(district.buildings);
     const expected=[...district.settlements,...buildings].map(gridWorld);
     return cells.length===expected.length&&expected.every(([x,z])=>cells.some(([u,,v])=>Math.hypot(u-x,v-z)<.001));
   });
   assert.notEqual(match,-1,name);
   remaining[match].delete(i);
   count+=cells.length;
 }else{
   const id=name.startsWith('SectorCenter')?'district-'+i:['world-hub','world-prison','world-city'][i];
   const p=area.points.find(a=>a.id===id);
   const [x,z]=unproject(bounds,[p.x/area.width,p.y/area.height]);
   assert.ok(Math.hypot(r[0]-x,r[1]-z)<.001,name);
   seen.set(id,(seen.get(id)||0)+1);
   areas++;
 }
}
for(const pending of remaining)assert.equal(pending.size,0);
assert.equal(seen.size,13);
for(const n of seen.values())assert.equal(n,layouts.length);
assert.equal(count,layouts.length===2?1088:537);
console.log(count,'celle e',areas,'centri verificati sul client. Tolleranza < 0,001 unità.');
