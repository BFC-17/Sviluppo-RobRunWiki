// Cartografia del client del proprietario. Proietta esclusivamente le mesh MapMeshView.
// Il lettore supporta la struttura degli asset della build Steam 27283535.
import {readFileSync,writeFileSync,mkdirSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {readBundle,bundleFiles} from './unity-bundle.mjs';
import {objects} from './atlas.mjs';
import {browser} from './chromium.mjs';
const dir=process.argv[2];
if(!dir)throw Error('Indicare la directory StandaloneWindows64');
const out=new URL('../assets/maps/',import.meta.url);
mkdirSync(out,{recursive:true});
const maps=JSON.parse(readFileSync(new URL('../data/cartography.json',import.meta.url))).maps;
const align=n=>Math.ceil(n/4)*4;
const word=(d,p=0)=>d.toString('utf8',p+4,p+4+d.readUInt32LE(p));
function scene(name,index){
 const path=join(dir,readdirSync(dir).find(f=>f.includes(name)&&f.includes('_scenes_')));
 const file=bundleFiles(path)[index];
 return readBundle(path,file.start+file.length,file.start).subarray(0,file.length);
}
function sharedMaterials(){
 const materials=new Map();
 for(const group of ['desert','common']){
   const file=join(dir,'shared-environment-'+group+'_assets_all.bundle');
   const header=readBundle(file,64);
   for(const r of objects(readBundle(file,Number(header.readBigUInt64BE(24))))){
     if(r.type===21)materials.set(r.id,r.data);
   }
 }
 return materials;
}
function geometry(d,getStream){
 const a=align(d.readUInt32LE(0))+4;
 assert.equal(d.readUInt32LE(a),1);
 const count=d.readUInt32LE(a+8),n=d.readUInt32LE(a+24);
 let vertices,indices,bounds=a+28;
 if(d[a+88]){
   let p=a+168;
   function unpack(float){
     const length=d.readUInt32LE(p),range=float?d.readFloatLE(p+4):0,start=float?d.readFloatLE(p+8):0;
     p+=float?12:4;
     const bytes=d.readUInt32LE(p),at=p+4;
     p=at+align(bytes);
     const bits=d[p];p+=4;
     assert.ok(bits<=24);
     const mask=(1<<bits)-1;
     const out=new Float64Array(length);
     for(let i=0;i<length;i++){
       const bit=i*bits;
       const value=(d.readUInt32LE(at+(bit>>3))>>>(bit&7))&mask;
       out[i]=float?start+value*range/mask:value;
     }
     return out;
   }
   vertices=unpack(true);
   for(const floats of [true,true,true,false,false,false,true,false])unpack(floats);
   indices=unpack(false);
   // Le estensioni oltre i sottoinsiemi sono comprese nel volume dell’intera mesh.
   bounds=p+4;
 }else{
   assert.equal(d.readUInt32LE(a+92),0);
   indices=Array.from({length:count},(_,i)=>d.readUInt16LE(a+100+i*2));
   const pos=d.indexOf('archive:')-16;
   assert.ok(pos>0);
   const stream=getStream(),offset=Number(d.readBigUInt64LE(pos)),stride=d.readUInt32LE(pos+8)/n;
   assert.equal(stride,28);
   vertices=Array.from({length:n*3},(_,i)=>stream.readFloatLE(offset+Math.floor(i/3)*stride+(i%3)*4));
 }
 assert.equal(indices.length,count);assert.equal(vertices.length,n*3);
 const points=[];
 for(const i of indices){
   assert.ok(i<n);
   const x=vertices[3*i],z=vertices[3*i+2];
   assert.ok(Math.abs(x-d.readFloatLE(bounds))<=d.readFloatLE(bounds+12)+.1,word(d));
   assert.ok(Math.abs(z-d.readFloatLE(bounds+8))<=d.readFloatLE(bounds+20)+.1,word(d));
   points.push(+x.toFixed(3),+z.toFixed(3));
 }
 return points;
}
function localData(info,materials){
 const [name,index,assets]=info.scene;
 const sceneRows=objects(scene(name,index)),idx=new Map(sceneRows.map(r=>[r.id,r]));
 const shared=new Map(objects(scene(name,assets)).map(r=>[r.id,r]));
 let res;
 const layers=[];
 for(const o of sceneRows.filter(o=>o.type===1)){
   const d=o.data,n=d.readUInt32LE(0),label=word(d,8+12*n);
   if(d.readUInt32LE(4+n*12)!==11||!(/^(layer_|Water$)/.test(label)))continue;
   const components=Array.from({length:n},(_,i)=>idx.get(d.readBigInt64LE(8+i*12)));
   const mesh=components.find(c=>c.type===33),renderer=components.find(c=>c.type===23);
   if(!mesh||!renderer)continue;
   const id=renderer.data.readBigInt64LE(88);
   const material=materials.get(id)||shared.get(id)?.data;
   assert.ok(material,label);
   const colorAt=align(material.indexOf('_BaseColor')+10);
   assert.ok(colorAt>=12);
   const color=Array.from({length:4},(_,i)=>Math.round(255*material.readFloatLE(colorAt+i*4)));
   const layer={label,material:word(material),color,depth:components[0].data.readFloatLE(32)};
   if(label!=='Water'){
     const geo=shared.get(mesh.data.readBigInt64LE(16));
     assert.equal(geo.type,43);assert.match(word(geo.data),/^map_layer/);
     layer.points=geometry(geo.data,()=>res??=scene(name,assets+1));
   }
   layers.push(layer);
 }
 assert.ok(layers.length>=6);
 return layers.sort((a,b)=>a.depth-b.depth);
}
function paint(info,layers){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 const [left,top,w,h]=info.bounds,scale=info.density;
 canvas.width=w*scale;canvas.height=h*scale;
 ctx.setTransform(scale,0,0,-scale,-left*scale,top*scale);
 for(const {color:[r,g,b,a],points:p} of layers){
   ctx.fillStyle='rgba('+[r,g,b,a/255].join(',')+')';
   if(!p){ctx.fillRect(left,top-h,w,h);continue}
   ctx.beginPath();
   for(let j=0;j<p.length;j+=6){
     ctx.moveTo(p[j],p[j+1]);ctx.lineTo(p[j+2],p[j+3]);ctx.lineTo(p[j+4],p[j+5]);ctx.closePath();
   }
   ctx.fill();
 }
 return canvas.toDataURL('image/png').split(',')[1];
}
function paintWorld(size,outputSize){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=outputSize;
 const gl=canvas.getContext('webgl2',{alpha:false,preserveDrawingBuffer:true});
 const ext=gl.getExtension('EXT_texture_compression_bptc');
 if(!ext)throw Error('BC7 non disponibile');
 const program=gl.createProgram();
 for(const [kind,src] of [[gl.VERTEX_SHADER,'#version 300 es\nout vec2 uv;void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0,1);}'],[gl.FRAGMENT_SHADER,'#version 300 es\nprecision highp float;in vec2 uv;uniform sampler2D tex;out vec4 col;void main(){col=vec4(texture(tex,uv).rgb,1.);}']]){
   const shader=gl.createShader(kind);gl.shaderSource(shader,src);gl.compileShader(shader);gl.attachShader(program,shader);
 }
 gl.linkProgram(program);gl.useProgram(program);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.compressedTexImage2D(gl.TEXTURE_2D,0,ext.COMPRESSED_RGBA_BPTC_UNORM_EXT,size,size,0,window.bytes);
 gl.drawArrays(gl.TRIANGLES,0,3);
 if(gl.getError()!==0)throw Error('Decodifica GlobalMap');
 const result=canvas.toDataURL('image/webp',.94).split(',')[1];gl.getExtension('WEBGL_lose_context')?.loseContext();return result;
}
const requested=process.argv.slice(3);
const active=id=>!requested.length||requested.includes(id);
const client=await browser();
const save=(name,data)=>{assert.ok(data?.length>500);writeFileSync(new URL(name,out),Buffer.from(data,'base64'));console.log(name,Math.round(data.length*.75/1024)+' KiB')};
try{
 for(const region of [false,true]){
   if(!active(region?'region':'world'))continue;
   const d=objects(scene('space-realm',0)).find(o=>o.type===28&&word(o.data)===(region?'GlobalMap_City':'GlobalMap')).data;
   const addr=d.indexOf('archive:')-16;
   let offset=Number(d.readBigUInt64LE(addr));
   const stream=scene('space-realm',1);
   const size=d.readUInt32LE(align(d.readUInt32LE(0))+8);
   assert.equal(size,region?2048:8192);
   for(const [name,res] of region?[['city-region.webp',size]]:[['world.webp',size],['world-preview.webp',size/4]]){
     const start=offset+(res===size?0:size*size+size*size/4);
     const bytes=stream.subarray(start,start+res*res);
     await client.evaluate('window.bytes=new Uint8Array('+bytes.length+');true');
     for(let i=0;i<bytes.length;i+=1048576){
       const part=bytes.subarray(i,i+1048576).toString('base64');
       await client.evaluate('bytes.set(Uint8Array.fromBase64('+JSON.stringify(part)+'),'+i+')');
     }
     save(name,await client.evaluate('('+paintWorld.toString()+')('+res+','+res+')'));
   }
 }
 const materials=sharedMaterials();
 for(const [id,info] of Object.entries(maps)){
   if(!info.scene||!active(id))continue;
   const layers=localData(info,materials);
   console.log(id,layers.map(l=>l.material).join(', '));
   save(id+'.png',await client.evaluate('('+paint.toString()+')('+JSON.stringify(info)+','+JSON.stringify(layers)+')'));
 }
}finally{await client.close()}
