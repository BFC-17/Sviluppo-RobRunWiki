import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {shipmentGraph,layout,computePlan,importPlan,exportPlan,togglePlan,availability,categories} from '../src/shipments-model.js';
const get=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url)));
const nodes=get('shipments'),graph=shipmentGraph(nodes),items=get('items'),art=get('art');
test('174 Shipments, 8 categorie, tutte le schede e tutti gli archi',()=>{
 assert.equal(graph.size,174);assert.equal(graph.size,nodes.length);
 assert.equal(nodes.reduce((t,n)=>t+n.cost,0),36422000);
 const active=nodes.filter(n=>n.available);
 assert.equal(active.length,173);assert.equal(active.reduce((t,n)=>t+n.cost,0),36372000);
 assert.equal(computePlan(graph,{goals:active.map(n=>n.id)}).cost,36372000);
 const sources=get('image-sources');
 assert.deepEqual(nodes.map(n=>n.metaIndex).sort((a,b)=>a-b),Array.from({length:174},(_,i)=>i+1));
 assert.equal(nodes.filter(n=>!n.parent).length,31);
 for(const n of graph.values()){
   assert.equal(sources.items[n.id].key,n.gameKey);
   const legacy=items.find(r=>r.id===(n.full||n.id)),item=items.find(r=>r.id===n.id);
   assert.ok(item&&art[n.id]&&legacy?.unlock,n.id);
   assert.equal(n.tier,legacy.unlock.tier??0,n.id);assert.equal(n.cost,legacy.unlock.cost,n.id);
   assert.equal(items.find(i=>i.id===n.parent)?.name??null,legacy.unlock.requires,n.id);
   if(n.full)assert.equal(item.type,'Chargeable item');
   assert.equal(n.enabled,n.available);assert.equal(new Set(n.path).size,n.path.length);
 }
 for(const cat of Object.keys(categories)){
   const ids=nodes.filter(n=>n.category===cat).map(n=>n.id);
   const tree=layout(graph,ids,get("shipment-layout"));
   assert.ok(ids.length);
   assert.equal(tree.cells.length,ids.length);
   assert.equal(tree.edges.length,ids.filter(id=>graph.get(id).parent).length);
   assert.deepEqual(new Set(tree.cells.map(c=>c.id)),new Set(ids));
   assert.ok(tree.edges.every(({from,to})=>Math.sign(to.y-from.y)===(["Gear","Weapons","Vehicles"].includes(cat)?1:-1)&&graph.get(to.id).parent===from.id));
 }
});
test('piano ordinato, dipendenze condivise, costo residuo e rimozione coerente',()=>{
 const first='action-camera-uncommon-2',second='cargo-sheet-epic-2',third='code-tablet-epic-2';
 const p=computePlan(graph,{goals:[second,third,second],owned:[first]});
 assert.deepEqual(p.order,[first,second,third]);
 assert.deepEqual([p.done,p.cost,p.left,p.tier,p.jail],[1,80000,75000,2,410]);
 assert.equal(p.progress,100/3);assert.equal(p.breakdown.Gadgets.left,75000);
 assert.equal(availability(graph.get(second),p),'locked');
 assert.equal(availability(graph.get(second),computePlan(graph,{...p.state,tier:2,jail:410})),'ready');
 let q=togglePlan(graph,p.state,'owned',second);
 assert.equal(computePlan(graph,q).left,25000);
 q=togglePlan(graph,q,'owned',first);assert.deepEqual(q.owned,[]);
 const car=computePlan(graph,{goals:['buletti-soltempra-exotic']});assert.equal(car.cost,2750000);
 for(const id of car.order)assert.ok(car.order.indexOf(graph.get(id).parent)<car.order.indexOf(id));
});
test('import ed export sicuri, nodi non disponibili, cicli e prerequisiti mancanti',()=>{
 const state={goals:['longhorn-van-uncommon'],owned:[],tier:1,jail:30};
 assert.deepEqual(importPlan(graph,exportPlan(graph,state)),state);
 for(const data of ['[]','bad',exportPlan(graph,state).replace('longhorn-van-uncommon','sconosciuto'),exportPlan(graph,state).replace('longhorn-van-uncommon','smoke-grenade-epic')])assert.throws(()=>importPlan(graph,data));
 assert.throws(()=>shipmentGraph([{...nodes[0],parent:'assente'}]),/mancante/);
 assert.throws(()=>shipmentGraph([{...nodes[0],parent:nodes[1].id},{...nodes[1],parent:nodes[0].id}]),/circolare/);
});

test('Le coordinate rimangono fisse dopo il filtro di categoria',()=>{
 const spec=get('shipment-layout'),tree=layout(graph,graph.keys(),spec);
 assert.equal(tree.cells.length,174);assert.equal(tree.starts.length,30);
 assert.equal(tree.anchors.length,8);assert.equal(tree.edges.length,143);assert.ok(tree.full);
 assert.deepEqual(tree.anchors.map(a=>a.name),['Documents','Vehicles','Construction','Furnishings','Weapons','Production','Gear','Gadgets']);
 for(const a of tree.anchors)assert.equal(a.x-tree.origin.x,spec.axis[a.name]/60*145);
 for(const a of tree.cells){
   for(const b of tree.cells)if(a.id!==b.id)assert.ok(Math.abs(a.x-b.x)>=244||Math.abs(a.y-b.y)>=188);
   const r=graph.get(a.id),p=spec.positions[r.gameKey];
   if(r.available)assert.equal(Math.abs(p[1]-(r.parent?spec.positions[graph.get(r.parent).gameKey][1]:0)),p[5]);
 }
 for(const cat of Object.keys(categories)){
   const list=tree.cells.filter(c=>c.category===cat);
   const branch=layout(graph,list.map(c=>c.id),spec);
   for(const c of branch.cells){
     const ref=list.find(t=>t.id===c.id);
     assert.equal(c.x-branch.origin.x,ref.x-tree.origin.x);
     assert.equal(c.y-branch.origin.y,ref.y-tree.origin.y);
   }
 }
});
test('Geometria delle categorie, illustrazioni originali e raccordi liberi',()=>{
 const spec=get('shipment-layout'),tree=layout(graph,graph.keys(),spec);
 const {scale,portrait,origin}=tree;
 assert.equal(portrait.x,origin.x-30*scale);
 assert.equal(portrait.y,origin.y);
 assert.equal(tree.level,217.5);
 assert.equal(new Set(Object.values(spec.hubs).map(h=>h.id)).size,8);
 for(const a of tree.anchors){
   const image=readFileSync(new URL('../'+a.art,import.meta.url));
   assert.deepEqual([image.readUInt32BE(16),image.readUInt32BE(20)],[312,348]);
   const above=['Documents','Construction','Furnishings','Production','Gadgets'].includes(a.name);
   assert.ok(Math.abs((a.y-origin.y)/scale-(above?-130:186))<.001);
   assert.ok(Math.abs((a.y+a.dy-origin.y)/scale-(above?-43:69))<.001);
   assert.ok(Math.abs((a.y+a.dy+a.caption-origin.y)/scale-(above?64:176))<.001);
 }
 for(const {from,to,via,bend:elbow} of [...tree.edges,...tree.starts]){
   const delta=from.name?(from.y<origin.y?-170:226):Math.sign(to.y-from.y)*90;
   assert.ok(Math.abs((elbow-(from.name?origin.y:from.y))/scale-delta)<.001,to.id);
   assert.ok((elbow-from.y)*(to.y-elbow)>0,to.id);
   const corners=[from,{x:from.x,y:elbow},...(via?[{x:via.x,y:elbow},via]:[]),{x:to.x,y:via?.y??elbow},to];
   for(let i=1;i<corners.length;i++){
     const a=corners[i-1],b=corners[i];
     assert.ok(a.x===b.x||a.y===b.y);
     for(const c of tree.cells){
       if(c===from||c===to)continue;
       const overlap=(axis,r)=>Math.min(a[axis],b[axis])-r<c[axis]&&Math.max(a[axis],b[axis])+r>c[axis];
       assert.ok(!overlap('x',122)||!overlap('y',121),to.id+' / '+c.id);
     }
   }
 }
});

test('Shipments_3, Production conserva gli interassi del client nella vista completa e nel filtro',()=>{
 const spec=get('shipment-layout');
 // Rilievi indipendenti in pixel del fotogramma, senza usare i valori di positions.
 const samples=[
   ['grow-room-epic',177,267],['chemical-laboratory-epic',269,267],
   ['grow-table-uncommon',177,129],['lab-table-uncommon',269,129],
   ['fan-uncommon',177],['chemical-reactor-uncommon',361],
   ['industrial-engine-uncommon',452.5],['industrial-freezer-uncommon',544.5]
 ];
 const branch=nodes.filter(n=>n.category==='Production');
 assert.equal(branch.length,19);
 for(const ids of [graph.keys(),branch.map(n=>n.id)]){
   const tree=layout(graph,ids,spec),hub=tree.anchors.find(a=>a.name==='Production');
   const scale=46/145,root=tree.cells.find(c=>c.id==='chemical-laboratory-epic');
   assert.equal(hub.x,root.x);
   const midpoint=(root.x+tree.cells.find(c=>c.id==='grow-room-epic').x)/2;
   for(const [id,x,y] of samples){
     const cell=tree.cells.find(c=>c.id===id);
     assert.ok(Math.abs((cell.x-midpoint)*scale+223-x)<=2,id);
     if(y!=null)assert.ok(Math.abs((cell.y-root.y)*scale+267-y)<=2,id);
   }
   const roots=tree.starts.filter(edge=>edge.from===hub);
   assert.equal(roots.length,2);
   for(const e of roots)assert.ok(Math.abs((e.bend-root.y)/tree.scale-190)<.001);
 }
});

test('La ricerca sospesa occupa solo lo spazio del catalogo, senza diventare un requisito',()=>{
 const spec=get('shipment-layout'),{id,below}=spec.capture.reserved;
 const catalog=layout(graph,graph.keys(),spec);
 const live=layout(graph,nodes.filter(n=>n.available).map(n=>n.id),spec);
 const spot=(tree,id)=>tree.cells.find(c=>c.id===id);
 assert.ok(live.full&&catalog.full);
 assert.equal(spot(live,id),undefined);
 assert.ok(!graph.get(below).path.includes(id));
 assert.equal(spot(catalog,below).y-spot(catalog,id).y,2*catalog.level);
 assert.equal(spot(catalog,id).y-catalog.origin.y,spot(live,below).y-live.origin.y);
 assert.deepEqual(catalog.edges.filter(e=>e.via).map(e=>e.to.id),[below]);
 assert.ok(live.edges.every(e=>!e.via));
 assert.deepEqual(catalog.edges.map(e=>[e.from.id,e.to.id]),live.edges.map(e=>[e.from.id,e.to.id]));
 for(const p of live.cells){
   const n=graph.get(p.id),[x,y]=spec.positions[n.gameKey];
   assert.equal(p.x-live.origin.x,x*145,n.id);
   assert.equal(p.y-live.origin.y,y*live.level,n.id);
 }
});

test('Construction · cattura 0.7.4.4084, prerequisito e costo delle due recinzioni',()=>{
 const tree=layout(graph,graph.keys(),get('shipment-layout'));
 const hub=tree.anchors.find(a=>a.name==='Construction');
 const cell=id=>tree.cells.find(c=>c.id===id);
 const first=cell('barbed-wire'),second=cell('electrified-barbed-wire');
 assert.ok(tree.starts.some(e=>e.from===hub&&e.to===first));
 assert.ok(tree.edges.some(e=>e.from===first&&e.to===second));
 // Centri nella schermata del proprietario, 41,6 pixel per colonna.
 for(const [id,x,y] of [['mesh-fence-uncommon',537,661],['trailer-uncommon',620,661],['car-lift-uncommon',745,661],['workshop-epic',786,537],['barbed-wire',870,661],['electrified-barbed-wire',870,412],['electronic-fuse-uncommon',953,661]]){
   const c=cell(id);
   assert.ok(Math.abs((c.x-hub.x)*41.6/145+828-x)<2,id);
   assert.ok(Math.abs((c.y-first.y)*41.6/145+661-y)<2,id);
 }
 const p=computePlan(graph,{goals:[second.id]});
 assert.deepEqual(p.order,[first.id,second.id]);
 assert.equal(p.cost,240000);
 assert.equal(computePlan(graph,{goals:[second.id],owned:[first.id]}).left,180000);
 assert.deepEqual(p.order.map(id=>items.find(r=>r.id===id).rarity),['Uncommon','Epic']);
});
