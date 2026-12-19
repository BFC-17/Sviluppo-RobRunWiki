export const categories={Documents:'fonti',Vehicles:'vehicles',Construction:'build',Furnishings:'furniture',Weapons:'weapons',Production:'production',Gear:'equipment',Gadgets:'gadget'};
export function shipmentGraph(nodes){
  const graph=new Map();
  for(const node of nodes){
    if(!node.id||graph.has(node.id)||!Object.hasOwn(categories,node.category)||
       ![node.cost,node.tier,...(node.jail===null?[]:[node.jail])].every(n=>Number.isSafeInteger(n)&&n>=0)||node.tier>3||
       typeof node.available!=='boolean')throw Error('Nodo Shipment non valido · '+node.id);
    graph.set(node.id,{...node,children:[]});
  }
  const visiting=new Set();
  function visit(id){
    const node=graph.get(id);
    if(!node)throw Error('Prerequisito mancante · '+id);
    if(visiting.has(id))throw Error('Dipendenza circolare · '+id);
    if(node.path)return node;
    visiting.add(id);
    const parent=node.parent?visit(node.parent):null;
    if(parent)parent.children.push(id);
    node.path=[...(parent?.path||[]),id];
    node.total=(parent?.total||0)+node.cost;
    node.requiredTier=Math.max(node.tier,parent?.requiredTier||0);
    node.requiredJail=Math.max(node.jail??0,parent?.requiredJail||0);
    node.enabled=node.available&&(!parent||parent.enabled);
    visiting.delete(id);
    return node;
  }
  for(const id of graph.keys())visit(id);
  return graph;
}
export function normalizePlan(graph,input={}){
  if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Piano non valido');
  const readIds=ids=>{
    if(!Array.isArray(ids)||ids.length>graph.size||ids.some(id=>!graph.get(id)?.enabled))throw Error('ID non valido o sospeso');
    return [...new Set(ids)];
  };
  const goals=readIds(input.goals??[]),owned=readIds(input.owned??[]);
  const tier=input.tier??0,jail=input.jail??0;
  if(!Number.isInteger(tier)||tier<0||tier>3||!Number.isSafeInteger(jail)||jail<0)throw Error('Requisiti non validi');
  return {goals,owned:[...new Set(owned.flatMap(id=>graph.get(id).path))],tier,jail};
}
export function importPlan(graph,data){
  const file=JSON.parse(data);
  if(file?.format!=='rob-run/shipments/1'||!Array.isArray(file.goals)||!Array.isArray(file.owned))throw Error('Formato piano non riconosciuto');
  return normalizePlan(graph,file);
}
export function exportPlan(graph,input){
  return JSON.stringify({format:'rob-run/shipments/1',...normalizePlan(graph,input)},null,2);
}
export function togglePlan(graph,input,field,id){
  const next=normalizePlan(graph,input);
  if(!graph.get(id)?.enabled||!['goals','owned'].includes(field))throw Error('Selezione non consentita');
  if(!next[field].includes(id))next[field].push(id);
  else next[field]=next[field].filter(k=>field==='owned'?!graph.get(k).path.includes(id):k!==id);
  return normalizePlan(graph,next);
}
export function computePlan(graph,input){
  const state=normalizePlan(graph,input),goals=new Set(state.goals),owned=new Set(state.owned);
  const ids=new Set(state.goals.flatMap(id=>graph.get(id).path));
  const result={state,goals,owned,ids,order:[...ids],cost:0,left:0,tier:0,jail:0,done:0,breakdown:{}};
  for(const id of ids){
    const n=graph.get(id),sub=result.breakdown[n.category]??={cost:0,left:0,count:0};
    result.cost+=n.cost;sub.cost+=n.cost;sub.count++;
    if(owned.has(id))result.done++;
    else {result.left+=n.cost;sub.left+=n.cost}
    result.tier=Math.max(result.tier,n.tier);result.jail=Math.max(result.jail,n.jail??0);
  }
  result.progress=ids.size?100*result.done/ids.size:0;
  return result;
}
export function availability(node,plan){
  if(!node.enabled)return 'suspended';
  if(plan.owned.has(node.id))return 'unlocked';
  return (!node.parent||plan.owned.has(node.parent))&&node.tier<=plan.state.tier&&(node.jail===null||node.jail<=plan.state.jail)?'ready':'locked';
}
// Coordinate di griglia fisse. Cambiare filtro ritaglia il piano, senza spostare i rami.
export function layout(graph,ids,spec){
 const included=new Set(ids),cells=[],edges=[];
 // La cattura comprende uno slot sospeso. I suoi vicini conservano la
 // progressione del client anche quando è visibile l'intero catalogo.
 const slot=spec.capture.reserved;
 const reserved=included.has(slot.id)&&!graph.get(slot.id).enabled;
 const full=included.size===graph.size||[...graph.values()].every(n=>!n.enabled||included.has(n.id));
 const groups=new Map();
 const [stepX,stepY]=spec.sourceGrid,scale=145/stepX;
 const units=n=>n/stepX*145;
 for(const id of included){
   const n=graph.get(id),[x,y]=spec.positions[n.gameKey];
   const row=reserved&&id===slot.below?y+slot.rows:y;
   cells.push({id,x:units(x*stepX),y:units(row*stepY),category:n.category});
   const hub=spec.hubs[n.category],offset=spec[hub.side];
   groups.set(n.category,{name:n.category,x:units(spec.axis[n.category]),y:-units(offset.childrenY),
     art:hub.path,dy:units(offset.childrenY-offset.artY),caption:units(offset.artY-offset.titleY)});
 }
 const anchors=[...groups.values()].sort((a,b)=>a.x-b.x);
 // L'asse centrale entra anche nel ritaglio di un solo ramo. Il titolo
 // sopra le miniature deve restare leggibile senza tagliare il bordo.
 const points=[...cells,...anchors];
 for(const a of anchors){
   points.push({x:a.x-375,y:a.y+a.dy-units(spec.artSize[1]/2)},
     {x:a.x+375,y:a.y+a.dy+a.caption+180});
 }
 if(full)points.push({x:0,y:0});
 const left=Math.min(...points.map(c=>c.x))-225,top=Math.min(...points.map(c=>c.y))-190;
 for(const p of points){p.x-=left;p.y-=top}
 const lookup=new Map(cells.map(c=>[c.id,c]));
 const starts=[];
 for(const cell of cells){
   const n=graph.get(cell.id);
   const parent=lookup.get(n.parent);
   if(!parent&&!n.enabled)continue;
   const from=parent||groups.get(n.category);
   const length=units(parent?stepY:spec.junctionOffset);
   const bend=from.y+Math.sign(cell.y-from.y)*length;
   // Passa nel corridoio tra due colonne, senza collegare la voce sospesa.
   const via=reserved&&cell.id===slot.below?{x:cell.x+units(stepX),y:cell.y-units(stepY)}:null;
   (parent?edges:starts).push({from,to:cell,bend,via});
 }
 const width=Math.max(...points.map(c=>c.x))+465,height=Math.max(...points.map(c=>c.y))+380;
 const portrait={x:units(spec.portrait.x)-left,y:-units(spec.portrait.y)-top,
   width:units(spec.portrait.width),height:units(spec.portrait.height)};
 return {cells,edges,anchors,starts,full,origin:{x:-left,y:-top},portrait,scale,level:units(stepY),width,height};
}
