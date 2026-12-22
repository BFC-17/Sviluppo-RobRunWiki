import {readBundle} from './unity-bundle.mjs';
import {join} from 'node:path';
import {existsSync,readdirSync} from 'node:fs';
const align = n=>Math.ceil(n/4)*4;
const stringAt=(b,p)=>b.toString('utf8',p+4,p+4+b.readUInt32LE(p));
export function objects(b, fieldName) {
  const offset=Number(b.readBigUInt64BE(32));
  let p=b.indexOf(0,48)+6;
  // Unity 6000.3 può omettere il TypeTree e le dipendenze dei tipi.
  const hasTree=b[p-1]===1;
  if(!hasTree&&fieldName)throw Error("TypeTree assente, campo non verificabile: "+fieldName);
  const count=b.readUInt32LE(p);p+=4;
  const types=[];
  for(let i=0;i<count;i++){
    const type=b.readInt32LE(p);
    p+=23+(type===114?16:0);
    if(!hasTree){types.push(type);continue;}
    const nodes=b.readUInt32LE(p),strings=b.readUInt32LE(p+4);
    p+=8+nodes*32;
    const matches=!fieldName||b.subarray(p,p+strings).includes(fieldName+'\0');
    types.push(matches?type:null);
    p+=strings;
    p+=4+b.readUInt32LE(p)*4;
  }
  const records=[], num=b.readUInt32LE(p);p+=4;
  for(let i=0;i<num;i++){
    p=align(p);
    const at=offset+Number(b.readBigUInt64LE(p+8));
    const type=types[b.readInt32LE(p+20)];
    if(type!==null)records.push({id:b.readBigInt64LE(p),type,data:b.subarray(at,at+b.readUInt32LE(p+16))});
    p+=24;
  }
  return records;
}

export function readAtlas(dir,variant='hd') {
  const cars=variant==='cars';
  // Build 27506826. I nomi fisici sono hash, verifichiamo il nome interno.
  const bundles={cars:'d3984aea2330033c77cda0692a858ef6',hd:'dd0d3b9972beadf6076253d086a3278d',qhd:'361777d4ecee2c333b3982268ba708c1','4k':'a3a419192025bca0708946c9a7ed36dc'};
  const hashed=join(dir,bundles[variant]+'.bundle');
  const current=existsSync(hashed);
  const file=current?hashed:join(dir,cars?'ui-spriteatlas_assets_carsspriteatlas_4k.bundle':
    readdirSync(dir).find(f=>f.includes('fullspriteatlas_'+variant+'.spriteatlasv2')));
  const spriteFile=current&&cars?join(dir,'72d2eaf4744fbd4eb68a03c54ffb5895.bundle'):join(dir,cars?'ui-skincenter-icons_assets_vehicles.bundle':'space-global_assets_all.bundle');
  return atlasFiles(file,spriteFile,current?(cars?'CarsSpriteAtlas_4K':'_FullSpriteAtlas_'+variant.toUpperCase()):null);
}

export function atlasFiles(file,spriteFile,expected){
  const b=readBundle(file), all=objects(b);
  const a=all.find(o=>o.type===687078895).data;
  if(expected&&stringAt(a,0)!==expected)throw Error('Atlante inatteso');
  const meta=readBundle(spriteFile,64);
  const source=objects(readBundle(spriteFile,Number(meta.readBigUInt64BE(24))));
  const sprites=new Map(source.filter(o=>o.type===213).map(o=>[String(o.id),o.data]));
  let p=align(4+a.readUInt32LE(0));
  const n=a.readUInt32LE(p);p+=4;
  const namesByKey=new Map();
  for(let i=0;i<n;i++,p+=12){
    const spriteId=String(a.readBigInt64LE(p+4)),s=sprites.get(spriteId);
    if(!s)continue;
    const name=stringAt(s,0), k=align(4+s.readUInt32LE(0))+60;
    namesByKey.set(s.subarray(k,k+24).toString('hex'),{name,spriteId});
  }
  const names=a.readUInt32LE(p);p+=4;
  for(let i=0;i<names;i++)p=align(p+4+a.readUInt32LE(p));
  const rects=[], entries=a.readUInt32LE(p);p+=4;
  for(let i=0;i<entries;i++){
    const sprite=namesByKey.get(a.subarray(p,p+24).toString('hex'));
    const texture=String(a.readBigInt64LE(p+28));
    const [x,y,width,height]=[48,52,56,60].map(k=>a.readFloatLE(p+k));
    const scale=a.readFloatLE(p+96),flags=a.readUInt32LE(p+100);
    if(sprite)rects.push({...sprite,texture,x,y,width,height,scale,rotation:(flags>>2)&15});
    const secondaries=a.readUInt32LE(p+104);p+=108;
    if(secondaries)throw Error('Texture secondarie non supportate');
  }
  // Resource data follows the serialized file in this UnityFS bundle.
  const resourceStart=Number(b.readBigUInt64BE(24));
  const textures=all.filter(o=>o.type===28).map(o=>{
    const t=o.data,k=align(4+t.readUInt32LE(0));
    const name=stringAt(t,0);
    const pathAt=t.indexOf('archive:/');
    const start=Number(t.readBigUInt64LE(pathAt-16))+resourceStart;
    const size=t.readUInt32LE(pathAt-8);
    return {id:String(o.id),name,width:t.readInt32LE(k+4),height:t.readInt32LE(k+8),bytes:b.subarray(start,start+size)};
  });
  return {rects,textures};
}

