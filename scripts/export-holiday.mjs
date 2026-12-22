// Esportazione locale · build Steam 27506826. Il client resta in sola lettura.
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
import {browser} from './chromium.mjs';
import {initialize} from './texture.mjs';
import {objects,atlasFiles} from './atlas.mjs';
import {readBundle,bundleFiles} from './unity-bundle.mjs';

const dir=process.argv[2];
const build='27506826';
assert.ok(dir,'Specificare la cartella StandaloneWindows64');
const manifest=readFileSync(resolve(dir,'../../../../../../appmanifest_4262460.acf'),'utf8');
assert.equal(manifest.match(/"buildid"\s+"(\d+)"/i)?.[1],build);
const bundle=hash=>join(dir,hash+'.bundle');
const root=new URL('../assets/icons/holiday/',import.meta.url);
mkdirSync(root,{recursive:true});
const packs=[
 ['Bodies','613ac5857efbc07f2e077820a606856a','e66b34ab133bece88c954d5bddb759bb',['body_53_type_1_paint_1']],
 ['FBodies','9c9d74dd980f9eb40eab7690a29c0e65','cf09334235d41880b0a2c552613df2e9',['f_body_53_type_1_paint_1']],
 ['Keychains','252a7fe20121ab36484e81848f85be3f','73a70e83b761515832be1089fd2025e5',['keychain_53_paint_1','keychain_50_paint_1']],
 ['Weapons','021b82117d38a747114f7a8c54fcdd0b',null,['kl_545_s_16','mc_10_s_12','dp_9_s_14','rc_556_s_9','lbr_44_s_4','dp_9_s_11','vulture_50_s_3']],
 ['Masks','c5dba4e4ec752c37e06702e77eb12cd3','a7765ce7fcde8ca36d22294c62f79a3e',["mask_54_type_1_paint_1","mask_24_type_1_paint_1","mask_24_type_1_paint_2"]],
 ['FMasks','e58f958e49f57f1a16acde6068fc80a6','8438c0cc9f66db5bf08bf2abb523334b',["f_mask_54_type_1_paint_1","f_mask_24_type_1_paint_1","f_mask_24_type_1_paint_2"]],
 ['Bags','14f9bc3f3a18d232232854304387fd99','5ce4a9bf2d3ed86d9dfe2d0d9fcb6b56',["bag_34_type_1_paint_1","bag_17_type_1_paint_1","bag_17_type_1_paint_2"]],
 ['FBags','1d251c74e00f055b6affef692a7eb20f','64fe2319d5362b7e728351afb75163ce',["f_bag_34_type_1_paint_1","f_bag_17_type_1_paint_1","f_bag_17_type_1_paint_2"]],
 ['ShopPackSmall','97e36dca12071f199e4e20e77dd02689','bc94c3f5521394683e2ef9f9b082e319',['ShopPack_Christmas_Small','ShopPack_Veteran_Small']]
];
const records={};
const {evaluate,close}=await browser();
async function transfer(bytes){
 await evaluate('window.bytes=new Uint8Array('+bytes.length+');true');
 for(let i=0;i<bytes.length;i+=1048576){
   const part=bytes.subarray(i,i+1048576).toString('base64');
   await evaluate('bytes.set(Uint8Array.fromBase64('+JSON.stringify(part)+'),'+i+')');
 }
}
function save(sprite,spriteId,file,data,ext='png'){
 const path=sprite.toLowerCase().replaceAll('_','-')+'.'+ext;
 const bytes=Buffer.from(data,'base64');
 assert.ok(bytes.length>1000);
 records[sprite]={spriteId:String(spriteId),file,build,path:'assets/icons/holiday/'+path};
 writeFileSync(new URL(path,root),bytes);
 console.log(sprite,bytes.length);
}
try{
 await evaluate('('+initialize.toString()+')()');
 const pack='d8949b3d976e170ea7f80f6631404c07';
 const path=bundle(pack),[cab,res]=bundleFiles(path);
 for(const name of ['ShopPack_Christmas_Big','ShopPack_Veteran_Big']){
 const matching=objects(readBundle(path,cab.length)).filter(r=>[28,213].includes(r.type)&&r.data.toString('utf8',4,4+r.data.readUInt32LE(0))===name);
 assert.equal(matching.length,2);
 const texture=matching.find(r=>r.type===28),sprite=matching.find(r=>r.type===213);
 const d=texture.data,p=d.indexOf('archive:/');
 const key=Buffer.alloc(8);key.writeBigInt64LE(texture.id);
 assert.ok(sprite.data.includes(key));
 const k=4+4*Math.ceil(d.readUInt32LE(0)/4);
 const w=d.readUInt32LE(k+4),h=d.readUInt32LE(k+8);
 assert.equal(d.readUInt32LE(k+20),3);
 const start=res.start+Number(d.readBigUInt64LE(p-16));
 assert.equal(d.readUInt32LE(p-8),w*h*3);
 await transfer(readBundle(path,start+w*h*3,start).subarray(0,w*h*3));
 const image=await evaluate(`(()=>{
   const c=document.createElement('canvas'),x=c.getContext('2d');
   const w=c.width=${w},h=c.height=${h},im=x.createImageData(w,h);
   for(let i=0;i<w*h;i++){
     const j=((h-1-Math.floor(i/w))*w+i%w)*4;
     im.data[j]=bytes[i*3];im.data[j+1]=bytes[i*3+1];im.data[j+2]=bytes[i*3+2];im.data[j+3]=255;
   }
   x.putImageData(im,0,0);
   return c.toDataURL('image/webp',.94).split(',')[1];
 })()`);
 save(name,sprite.id,pack,image,'webp');
 }
 for(const [kind,hash,source,targets] of packs){
   const {textures,rects}=atlasFiles(bundle(hash),bundle(source||hash),kind+'SpriteAtlas_4K');
   for(const target of targets){
     const rows=rects.filter(r=>r.name===target);
     assert.equal(rows.length,1,target);
     const [rect]=rows;
     assert.equal(rect.rotation,0);
     const t=textures.find(r=>r.id===rect.texture);
     assert.match(t.name,/DXT5|BC7/);
     await transfer(t.bytes);
     await evaluate('loadTexture('+t.width+','+t.height+','+t.name.includes('DXT5')+')');
     save(target,rect.spriteId,hash,await evaluate('icon('+JSON.stringify(rect)+')'));
   }
 }
 writeFileSync(new URL('../qa-christmas/skin-sources.json',import.meta.url),JSON.stringify(records,null,2)+'\n');
}finally{await close()}
