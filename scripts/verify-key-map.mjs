// Controllo in sola lettura della scena city nelle build Steam storica e natalizia.
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {readFileSync,existsSync} from 'node:fs';
import {bundleFiles,readBundle} from './unity-bundle.mjs';
import {objects} from './atlas.mjs';
const dir=process.argv[2];
if(!dir)throw Error('Indicare la cartella StandaloneWindows64 di ROB RUN.');
const get=f=>JSON.parse(readFileSync(new URL('../data/'+f+'.json',import.meta.url)));
const {records}=get('descriptions'),{keyUses,maps}=get('cartography');
const current=join(dir,'4d3749dc5bee93a06ec48849cb9ebc1b.bundle');
const file=existsSync(current)?current:join(dir,'location-city-standalone_scenes_city_standalone.unity.bundle');
const {start,length}=bundleFiles(file)[maps.city.scene[1]];
const scene=objects(readBundle(file,start+length,start).subarray(0,length));
const index=new Map(scene.map(o=>[o.id,o]));
const point=(data,at)=>index.get(data.readBigInt64LE(at));
const candidates=new Map();
// Applica la scala, il quaternione e la traslazione di ogni genitore.
function position(transform){
 let p=[0,0,0];
 while(transform){
   assert.equal(transform.type,4);
   const d=transform.data;
   const [x,y,z,w,tx,ty,tz,sx,sy,sz]=Array.from({length:10},(_,i)=>d.readFloatLE(12+i*4));
   const a=p[0]*sx,b=p[1]*sy,c=p[2]*sz;
   const u=2*(y*c-z*b),v=2*(z*a-x*c),l=2*(x*b-y*a);
   p=[a+w*u+y*l-z*v+tx,b+w*v+z*u-x*l+ty,c+w*l+x*v-y*u+tz];
   transform=point(d,60+d.readUInt32LE(52)*12);
 }
 return [p[0],p[2]];
}
for(const {type,data} of scene){
 if(type!==1)continue;
 const at=data.readUInt32LE(0)*12+8;
 const name=data.toString('utf8',at+4,at+4+data.readUInt32LE(at));
 const tag=name.match(/(Room|Vip|Safe)Key(\d+)$/);
 if(!tag)continue;
 const key=tag[1].toLowerCase()+'_key_'+tag[2]+'_description';
 if(!candidates.has(key))candidates.set(key,[]);
 candidates.get(key).push(position(point(data,8)));
}
const anchors=new Map([...Object.entries(maps.city.anchors),...maps.city.extra.map(([id,,,x,z])=>[id,[x,z]])]);
let verified=0;
for(const [id,{pin,lock}] of Object.entries(keyUses)){
 if(!lock)continue;
 const [x,z]=anchors.get(pin);
 // SafeKey9 compare anche su un oggetto della farmacia. La descrizione indica il minimarket.
 const hits=candidates.get(records[id]).filter(([a,b])=>Math.hypot(a-x,b-z)<32);
 assert.equal(hits.length,1,id);
 assert.deepEqual(hits[0].map(n=>Number(n.toFixed(3))),lock,id);
 verified++;
}
assert.equal(verified,28);
console.log(verified,'punti di utilizzo verificati nella scena city.');

const decorations=[];
for(const {type,data} of scene){
 if(type!==1)continue;
 const at=data.readUInt32LE(0)*12+8;
 const name=data.toString('utf8',at+4,at+4+data.readUInt32LE(at)).replace(/ \(\d+\)$/,'');
 if(!/^(?:NewYearChristmasTree_01|NewYearSurfTree_01|NewYearGarlandGreen_04|(?:Hospital|PoliceStation|CityEntrance)PalmGarland_\d+|NewYearBow_\d+(?:_\w+)?|NewYear_GiftBox_\d+_\w+)$/.test(name)||name.includes('LOD'))continue;
 decorations.push([name,...position(point(data,8)).map(n=>Number(n.toFixed(3)))]);
}
decorations.sort(([a,x,z],[b,u,v])=>a<b?-1:a>b?1:x-u||z-v);
if(file===current){
 assert.deepEqual(decorations,get('christmas').decorations);
 console.log(decorations.length,'decorazioni in posizione nella scena city');
}

function objectName(data){
 const offset=data.readUInt32LE(0)*12+8;
 return data.toString('utf8',offset+4,offset+4+data.readUInt32LE(offset));
}
export function cityObjects(pattern){
 const result=[];
 for(const {data,type} of scene){
   if(type!==1)continue;
   const name=objectName(data);
   if(!pattern.test(name))continue;
   const transform=point(data,8);
   let root=name;
   for(let node=transform;node;){
     const d=node.data;
     root=objectName(point(d,4).data);
     node=point(d,60+d.readUInt32LE(52)*12);
   }
   result.push({name,transform,root});
 }
 return result;
}
export const scenePoint=o=>position(o.transform);
