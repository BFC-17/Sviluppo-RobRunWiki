import {districtCells} from './settlements.js';

export const gridWorld=([x,y])=>[(x+Math.abs(y%2)/2)*1.0132785,-y*.8775];
export const project=([left,top,w,h],[x,z])=>[(x-left)/w,(top-z)/h];
export const unproject=([left,top,w,h],[u,v])=>[left+w*u,top-h*v];
export const lengthOf=points=>points.slice(1).reduce((s,[x,z],i)=>s+Math.hypot(x-points[i][0],z-points[i][1]),0);
export const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
export const fold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f'’]/g,'').trim().toLowerCase();
export const names={world:'World Map',city:'Looty Bay',lair:'Lenny’s Motel',sectorcenter:'Sales Center',settlement:'Settlement · standard',settlement2:'Settlement · strade alternative',prison:'Prison'};
export const destination={'world-hub':'lair','world-city':'city','world-prison':'prison'};
export const mapLink=(map,pin='')=>'#/mappa/'+map+(pin?'/'+encodeURIComponent(pin):'');
export function placesAt(db,p){
 const explicit=db.cartography.maps.city.places[p.id];
 if(explicit)return db.locations.filter(r=>explicit.includes(r.id));
 if(p.name.startsWith('Cottage No.'))return db.locations.filter(r=>r.name.endsWith('Cottage'));
 return db.locations.filter(r=>r.name===p.name);
}
export function placeLink(db,place){
 const matches=db.maps.find(m=>m.id==='city').points.filter(p=>placesAt(db,p).some(r=>r.id===place.id));
 return matches.length===1?mapLink('city',matches[0].id):mapLink('city')+'/search/'+encodeURIComponent(place.name.replace('Elite ',''));
}
// Un collegamento da una chiave può centrare la serratura, senza spostare il POI originale.
export function useMarker(area,p,id){
 const use=p?.uses.find(u=>u.id===id);
 if(!use)return p;
 const position=use.lock||p.position;
 const [u,v]=project(area.bounds,position);
 return {...p,use,position,u,v};
}
export function relatedCollections(db,drops){
 return drops.size?db.collections.filter(c=>c.requirements.some(r=>[r.item,...r.alternatives||[]].some(k=>drops.has(k)))):[];
}
export function mapAreas(db,realm='v0'){
 const districts=realm==='v1'?db.settlements.alternate:db.settlements.districts;
 const uses=new Map();
 for(const [id,use] of Object.entries(db.cartography.keyUses||{})){
   if(!uses.has(use.pin))uses.set(use.pin,[]);
   uses.get(use.pin).push({id,...use});
 }
 return Object.entries(db.cartography.maps).map(([id,cfg])=>{
   const previous=db.maps.find(m=>m.id===id);
   const points=(previous?.points||[]).map(p=>({...p,position:id==='world'?
     unproject(cfg.bounds,[p.x/previous.width,p.y/previous.height]):cfg.anchors[p.id]}));
   for(const [key,name,layer,x,z] of cfg.extra||[])points.push({id:key,name,layer,position:[x,z]});
   if(id==='settlement2')db.cartography.exits.forEach((position,i)=>points.push({id:'alt-exit-'+i,name:'Settlement exit '+(i+1),layer:'Exits',position}));
   if(id==='world')for(const district of districts){
     const {settlements,places}=districtCells(district);
     const buildingIds=new Map();
     for(const c of places){
       const n=(buildingIds.get(c.name)||0)+1;buildingIds.set(c.name,n);if(n>1)c.name+=' '+n;
     }
     for(const c of [...settlements,...places])points.push({
       ...c,id:district.id+'-'+(c.number||fold(c.name).replaceAll(' ','-')),district:district.id,
       name:district.name+' '+(c.number?'#'+c.number:'· '+c.name),layer:c.number?'Settlement':'Buildings',position:gridWorld(c.grid)
     });
   }
   for(const p of points){
     [p.u,p.v]=project(cfg.bounds,p.position);
     if(cfg.plotSets&&p.layer==='Land plots'){
       p.plot=Number(p.id.split('-').at(-1));
       p.groups=cfg.plotSets.flatMap((numbers,i)=>numbers.includes(p.plot)?[i+1]:[]);
     }
     p.uses=uses.get(p.id)||[];
     p.buildings=id==='city'?placesAt(db,p):[];
     const place=p.buildings.length===1?p.buildings[0]:null;
     const drops=new Set([...(place?.items||[]),...(place?.collectionDrops||[]).map(d=>d.id),...p.itemIds||[]]);
     p.loot=[...drops].map(k=>db.byId.get(k)).filter(Boolean);
     p.sets=relatedCollections(db,drops);
     p.index=fold([p.name,p.layer,...p.buildings.map(r=>r.name),...p.uses.map(k=>[db.byId.get(k.id)?.name,db.byId.get(k.id)?.variant,k.target].join(" ")),...p.loot.map(r=>r.name),...p.sets.map(r=>r.name),...p.near||[]].join(' '));
   }
   return {id,...cfg,name:names[id],points,layers:[...new Set(points.map(p=>p.layer))]};
 });
}
export function filtered(area,f){
 const term=fold(f.q||'');
 const group=area.plotSets?.[f.plotSet-1];
 return area.points.filter(p=>(!group||!p.plot||group.includes(p.plot))&&(!f.layer||p.layer===f.layer)&&!f.hidden?.includes(p.layer)&&(!term||p.index.includes(term)));
}
export function shareView(f){
 const {map,pin,layer,hidden,q,camera,origin,plotSet,keyId,realm,decorations}=f;
 return '#/mappa/v1/'+btoa(unescape(encodeURIComponent(JSON.stringify({map,pin,layer,hidden,q,camera,origin,plotSet,keyId,realm,decorations})))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
}
export function readView(path,areas,alternate){
 let v={map:path[1],pin:path[2],keyId:path[3]==='uso'?path[4]:null,q:path[2]==='search'?path[3]:''};
 if(path[1]==='v1'){
   try{
     if(path[2].length>5000)return null;
     v=JSON.parse(decodeURIComponent(escape(atob(path[2].replaceAll('-','+').replaceAll('_','/')))));
   }catch{return null}
 }
 if(alternate&&v?.realm==='v1')areas=alternate;
 const area=areas.find(a=>a.id===v?.map);
 if(!area)return null;
 const f={map:area.id,pin:area.points.find(p=>p.id===v.pin)?.id,layer:area.layers.includes(v.layer)?v.layer:'',
   hidden:area.layers.filter(l=>Array.isArray(v.hidden)&&v.hidden.includes(l)),q:typeof v.q==='string'?v.q.slice(0,100):''};
 if(area.id==='city'&&v.decorations===true)f.decorations=true;
 if(alternate&&v.realm==='v1')f.realm='v1';
 if(area.points.some(p=>p.id===f.pin&&p.uses.some(k=>k.id===v.keyId)))f.keyId=v.keyId;
 if(area.plotSets&&path[1]==='v1')f.plotSet=Number.isInteger(v.plotSet)&&area.plotSets[v.plotSet-1]?v.plotSet:0;
 const origin=path[2]==='from'?path[3]:v.origin;
 if(areas.find(a=>a.id==='world').points.some(p=>p.id===origin))f.origin=origin;
 if(Array.isArray(v.camera)&&v.camera.length===3&&v.camera.every(Number.isFinite)){
   f.camera=v.camera.map((n,i)=>i===2?clamp(n,.6,55):clamp(n,0,1));
 }else if(f.pin)f.focus=true;
 return f;
}
export function matchingLayouts(areas,text){
 const tokens=text.trim().split(/[\s,;]+/).filter(Boolean);
 if(!tokens.length)return [];
 if(tokens.some(t=>!/^\d{1,2}$/.test(t)||+t<1||+t>31))return null;
 const numbers=[...new Set(tokens.map(Number))];
 return areas.flatMap(area=>(area.plotSets||[]).flatMap((set,i)=>
   numbers.every(n=>set.includes(n))?[{map:area.id,plotSet:i+1}]:[]));
}
