import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

// Trascrizione della cattura per righe, da sinistra a destra, in metaIndex.
// Gli ID sono stati associati per icona, rarità, ramo e catena dei predecessori.
// Ascisse e ordinate vengono misurate sui pixel, senza leggere positions.
const rows=[
  [172,95,133,98,104,114,116,109,121,123,126,129,107,141,147,150,153,155,157,31],
  [140,144,146,149,152,154,27],
  [37,34,171,94,92,132,135,97,99,103,113,111,120,122,125,128,106,139,148,151,136,156,26],
  [36,33,131,134,101,100,115,110,119,127,105,138,143,145,29,30],
  [35,32,170,93,91,130,96,117,102,112,108,118,124,158,137,142,25,28,169],
  [1,15,38,44,53,62,76,71,82],
  [5,19,39,40,47,45,160,54,56,63,65,163,80,77,83,87],
  [3,8,16,42,41,48,50,46,161,55,59,57,64,68,66,166,164,78,72,84,74,88,86],
  [2,6,13,11,22,20,43,49,51,162,60,58,69,67,167,165,75,89],
  [4,7,14,9,12,17,23,18,21,52,61,70,168,81,79,73,85,159,90],
  [24,10]
];
const read=file=>readFileSync(new URL('../'+file,import.meta.url));
const {capture}=JSON.parse(read('data/shipment-layout.json'));
const indices=rows.flat();
const shipments=JSON.parse(read('data/shipments.json'));
const items=JSON.parse(read('data/items.json'));
const ids=indices.map(index=>shipments.find(n=>n.metaIndex===index).id);

async function measure(source,ids,shifted){
 const img=new Image();
 img.src=source;
 await img.decode();
 const canvas=document.createElement('canvas');
 canvas.width=img.width;canvas.height=img.height;
 const ctx=canvas.getContext('2d');
 ctx.drawImage(img,0,0);
 const data=ctx.getImageData(0,0,img.width,img.height).data;
 const colors={'255,213,0':'Legendary','227,117,255':'Epic','226,117,254':'Epic','103,248,53':'Uncommon','154,152,148':'Common','232,48,48':'Exotic'};
 // Le miniature sono quadrate di 100 unità, con 4.020 unità tra gli assi estremi.
 const halfSide=100*(1341.5-104.5)/4020/2;
 const rims=[];
 for(let y=0;y<img.height;y++){
   let x=0;
   while(x<img.width){
     const left=x,k=4*(y*img.width+x);
     do{x++}while(x<img.width&&[0,1,2].every(j=>data[k+j]===data[4*(y*img.width+x)+j]));
     if(x-left<30||x-left>31)continue;
     const rarity=colors[data.subarray(k,k+3).join()];
     if(rarity)rims.push({x:(left+x)/2,y:y+1-halfSide,rarity});
   }
 }
 const midpoint=selector=>{
   const rect=document.querySelector(selector).getBoundingClientRect();
   return [rect.left+rect.width/2,rect.top+rect.height/2];
 };
 // Una sola traslazione e un solo fattore per entrambi gli assi.
 const hub=name=>midpoint('[data-hub="'+name+'"]');
 const [left]=hub('Documents'),[right]=hub('Gadgets');
 const [,axis]=midpoint('.branch-wires line');
 const scale=(1341.5-104.5)/(right-left);
 const project=([x,y])=>[104.5+(x-left)*scale,368.5+(y-axis)*scale];
 // Il 18 dicembre le due nuove ricerche hanno spostato di due colonne la parte sinistra di Construction.
 const center=id=>project(midpoint('.tree-stage [data-node="'+id+'"] .pic'));
 const offset=center('electronic-fuse-uncommon')[0]-center('barbed-wire')[0];
 const centers=ids.map(id=>{
   const [x,y]=center(id);
   return [x+(shifted.includes(id)?offset:0),y];
 });
 const hubs=['Documents','Vehicles','Construction','Furnishings','Weapons','Production','Gear','Gadgets'].map(name=>project(hub(name)));
 const off=[];
 // Confronta i tratti orizzontali dei raccordi disegnati con quelli visibili.
 // Il percorso attivo attorno alla ricerca sospesa è verificato separatamente.
 let sections=0;
 for(const path of document.querySelectorAll('.tree-stage path[data-to]')){
   if(path.dataset.to==='barbed-wire')continue;
   const p=path.getAttribute('d').match(/[-0-9.]+/g).map(Number);
   if(p.length!==5||p[0]===p[3])continue;
   const point=x=>{
     const v=new DOMPoint(x,p[2]).matrixTransform(path.getScreenCTM());
     return project([v.x,v.y]);
   };
   const [start,y]=point(p[0]),[end]=point(p[3]);
   const shift=shifted.includes(path.dataset.to)?offset:0;
   const a=start+(path.closest('.branch-wires')?0:shift),b=end+shift;
   if(Math.abs(a-b)<1)continue; // Car Lift era allineato al centro del ramo.
   const line=Math.floor(y);
   let bright=0,n=0;
   for(let x=Math.ceil(Math.min(a,b))+2;x<Math.max(a,b)-2;x++){
     const l=i=>data[4*(i*img.width+x)];
     if(Math.max(l(line-1),l(line),l(line+1))>=Math.min(l(line-3),l(line+3))+10)bright++;
     n++;
   }
   if(!n||bright/n<.94)off.push(path.dataset.to);
   sections++;
 }
 return {rims,centers,hubs,portrait:project(midpoint('.tree-center')),sections,off};
}

export async function verifyTreeCapture(evaluate){
 // La cattura di riferimento resta disponibile solo al processo di test.
 const png=read(capture.source);
 assert.equal(createHash('sha256').update(png).digest('hex'),capture.sha256);
 assert.equal(new Set(ids).size,172);
 const shifted=shipments.filter(n=>[91,92,93,94,95,130,131,132,133,134,135].includes(n.metaIndex)).map(n=>n.id);
 const result=await evaluate('('+measure.toString()+')('+JSON.stringify('data:image/png;base64,'+png.toString('base64'))+','+JSON.stringify(ids)+','+JSON.stringify(shifted)+')');
 const {rims,centers,hubs,portrait,sections,off}=result;
 assert.equal(rims.length,172);
 assert.deepEqual(Object.values(Object.groupBy(rims,r=>r.y)).map(row=>row.length),rows.map(row=>row.length));
 const gaps=rims.map(({x,y,rarity},i)=>{
   const id=ids[i],[u,v]=centers[i];
   assert.equal(items.find(item=>item.id===id).rarity,rarity,id);
   const gap=Math.hypot(u-x,v-y);
   assert.ok(gap<=1,id+' · scarto '+gap+' px');
   return gap;
 });
 for(const [i,x] of [104.5,215.5,344.5,640,806,1009,1175,1341.5].entries()){
   const [u,v]=hubs[i];
   assert.ok(Math.hypot(u-x,v-([1,4,6].includes(i)?389.5:355.5))<=1,'Asse '+i);
 }
 assert.ok(Math.hypot(portrait[0]-483,portrait[1]-368.5)<=1);
 assert.deepEqual(off,[]);
 assert.equal(sections,58);
 console.log('Cattura Shipments ·',rims.length,'centri e rarità, 8 categorie, Larry,',sections,'raccordi orizzontali, scarto massimo',Math.max(...gaps).toFixed(2),'px');
}
