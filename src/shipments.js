import {assetURL} from './urls.js';
import {cameraMotion,interpolateCamera,scrollBehavior} from './motion.js';
import {t} from './i18n.js';
import {db,byId,state,save,esc,fmt,money,pct,option,link,heading,source,notify} from './ui.js';
import {icon,rarities} from './visuals.js';
import {shipmentGraph,layout,computePlan,importPlan,exportPlan,togglePlan,availability,categories} from './shipments-model.js';
const graph=shipmentGraph(db.shipments);
const all=[...graph.values()];
const statusNames={unlocked:'Sbloccato',suspended:'Sospeso',ready:'Disponibile',locked:'Bloccato'};
const tier=n=>n?'Tier '+n:'—';
const total=list=>list.reduce((sum,n)=>sum+n.cost,0);
const profiles=Object.entries(categories).map(([name,symbol])=>{
 const nodes=all.filter(n=>n.category===name);
 const active=nodes.filter(n=>n.enabled);
 return {name,symbol,count:nodes.length,cost:total(nodes),active:active.length,availableCost:total(active)};
});
const offered=all.filter(n=>n.enabled);
const initial=()=>({q:'',rarity:'',max:'',min:'',status:'',requirement:'',plan:''});
const view={category:'All Shipments',list:false,zoom:1,focus:null,...initial()};
let currentRoute,revision=0;
export function resetShipmentPlan(keepProfile=false){
 revision++;
 const {tier,jail}=plan().state;
 delete state.shipmentPlan;
 delete state.shipmentView;
 delete state.shipmentProfile;
 if(keepProfile&&(tier||jail))state.shipmentProfile={tier,jail};
 currentRoute='root';
 Object.assign(view,initial(),{category:'All Shipments',list:false,focus:null,zoom:1});
 if(location.hash.startsWith('#/shipments/'))history.replaceState(null,'','#/shipments');
}
function plan(){
 try{return computePlan(graph,state.shipmentPlan??state.shipmentProfile)}
 catch{return computePlan(graph,{})}
}
function prefs(){
 state.shipmentView={category:view.category,zoom:view.zoom,list:view.list};
 for(const k of Object.keys(initial()))state.shipmentView[k]=view[k];
 save();
}
function restoreView(){
 const stored=state.shipmentView||{};
 Object.assign(view,initial(),{category:'All Shipments',list:stored.list===true,focus:null,zoom:1});
 if(Object.hasOwn(categories,stored.category))view.category=stored.category;
 if(Number.isFinite(stored.zoom)&&stored.zoom>=.016&&stored.zoom<=1.6)view.zoom=stored.zoom;
 for(const k of Object.keys(initial()))if(typeof stored[k]==='string')view[k]=stored[k];
}
const action=(key,title,text,extra='')=>'<button type="button" data-ship="'+key+'" title="'+esc(title)+'" aria-label="'+esc(title)+'" '+extra+'>'+text+'</button>';
function nodeCard(n,p,path,matched){
 const r=byId.get(n.id),status=availability(n,p),selected=p.goals.has(n.id),done=p.owned.has(n.id);
 const parent=n.parent?byId.get(n.parent):null;
 const notes=[!n.enabled?'Sospeso nella versione di riferimento':'Ricerca cumulativa '+money(n.total),parent?'Richiede '+parent.name+' · '+parent.rarity:n.enabled?'Nodo iniziale':'Fuori dal piano',
   'Settlement '+tier(n.tier),'Jail Time '+(n.jail===null?'—':fmt(n.jail))].join(' · ');
 return '<article data-node="'+n.id+'" class="ship-node '+status+(selected?' goal':p.ids.has(n.id)?' prerequisite':'')+(path.has(n.id)?' path':'')+(matched?'':' context')+'" title="'+esc(notes)+'">'+
   '<div class="node-id">'+link(r)+'<button class="path-button" data-ship="path" aria-label="Mostra percorso di '+esc(r.name)+'" title="Evidenzia i prerequisiti">↖</button></div>'+
   '<div class="node-price"><b>'+money(n.cost)+'</b><span>'+statusNames[status]+'</span></div>'+
   '<div class="node-parent" title="'+esc(notes)+'">'+(parent?'↳ '+esc(parent.name)+' · '+parent.rarity:n.enabled?'Nodo iniziale':'Fuori dal piano')+'</div>'+
   '<div class="node-req"><span>Settlement <b>'+tier(n.tier)+'</b></span><span>Jail Time <b>'+(n.jail||'—')+'</b></span></div>'+
   '<div class="node-actions">'+action('goal',selected?'Rimuovi obiettivo':'Aggiungi al piano',selected?'✓ Obiettivo':p.ids.has(n.id)?'+ Requisito':'+ Piano','aria-pressed="'+selected+'" '+(!n.enabled?'disabled':''))+
   action('owned',done?'Rimuovi sblocco e dipendenti':'Sblocca con i prerequisiti',done?'✓ Fatto':'Segna fatto','aria-pressed="'+done+'" '+(!n.enabled?'disabled':''))+'</div></article>';
}
function filters(){
 const pick=(key,title,values)=>'<label>'+title+'<select data-sf="'+key+'">'+[['','Tutti'],...values].map(([v,s])=>option(v,s,view[key])).join('')+'</select></label>';
 const input=(key,title,type)=>'<label>'+title+'<input type="'+type+'" '+(type==='number'?'min="0"':'placeholder="Nome o ID…"')+' data-sf="'+key+'" value="'+esc(view[key])+'"></label>';
 return '<div class="ship-filters">'+input('q','Cerca in tutti i rami','search')+pick('rarity','Rarità',rarities.map(x=>[x,x]))+
   input('min','Costo min.','number')+input('max','Costo max.','number')+pick('status','Stato',[['active','Solo ricerche attive'],...Object.entries(statusNames)])+
   pick('requirement','Requisiti',[['start','Senza prerequisiti'],['time','Jail Time'],...[1,2,3].map(n=>[n,'Settlement '+n])])+
   pick('plan','My Plan',[['in','Nel piano'],['goal','Obiettivi'],['required','Prerequisiti'],['out','Fuori piano']])+action('clear','Rimuovi filtri','Pulisci')+'</div>';
}
function matches(n,p){
 const item=byId.get(n.id),q=view.q.trim().toLowerCase();
 return (!q?(!Object.hasOwn(categories,view.category)||n.category===view.category):(item.name+' '+item.id).toLowerCase().includes(q))&&
   (!view.rarity||item.rarity===view.rarity)&&(!view.min||n.cost>=+view.min)&&(!view.max||n.cost<=+view.max)&&
   (view.status==='active'?n.enabled:!view.status||availability(n,p)===view.status)&&
   (!view.requirement||(view.requirement==='start'?!n.parent:view.requirement==='time'?n.jail>0:n.tier===+view.requirement))&&
   (!view.plan||(view.plan==='in'?p.ids.has(n.id):view.plan==='out'?!p.ids.has(n.id):view.plan==='goal'?p.goals.has(n.id):p.ids.has(n.id)&&!p.goals.has(n.id)));
}
function board(p){
 const rows=all.filter(n=>matches(n,p)),matched=new Set(rows.map(n=>n.id));
 const path=new Set(graph.get(view.focus)?.path||[]);
 const switcher='<select class="tree-switch" aria-label="Ramo a schermo intero">'+['All Shipments',...profiles.map(b=>b.name)].map(name=>option(name,name,view.category)).join('')+'</select>';
 const header='<div class="tree-toolbar">'+switcher+'<strong>'+rows.length+' '+(view.q?'risultati':view.category)+'</strong>'+
   action('tree','Vista ad albero','Albero','aria-pressed="'+!view.list+'"')+action('list','Vista elenco','Lista','aria-pressed="'+view.list+'"')+
   (view.list?'':action('minus','Riduci','−')+'<output data-zoom>'+Math.round(100*view.zoom)+'%</output>'+action('plus','Ingrandisci','+')+action('fit','Adatta al riquadro','Adatta')+action('center','Centra selezione o albero','Centra')+action('fullscreen','Schermo intero','⛶'))+'</div>';
 const route=path.size?'<div class="path-strip"><span>Percorso · '+money(graph.get(view.focus).total)+'</span>'+[...path].map(id=>link(byId.get(id))).join(' → ')+action('clearPath','Nascondi percorso','×')+'</div>':'';
 let result='';
 if(!rows.length)result='<div class="panel">Nessun nodo con questi filtri. '+action('clear','Ripristina filtri','Ripristina')+'</div>';
 else if(view.list)result='<div class="ship-list">'+rows.map(n=>nodeCard(n,p,path,true)).join('')+'</div>';
 else {
   const ids=new Set(rows.flatMap(n=>n.path));
   const spec=db['shipment-layout'],tree=layout(graph,ids,spec);
   const portrait=tree.portrait;
   const connector=({from,to,bend,via},root=false)=>{
     const x=from.x+122,y=from.y+94,x2=to.x+122,y2=to.y+94;
     const detour=via?' H'+(via.x+122)+' V'+(via.y+94):'';
     return '<path data-to="'+to.id+'" class="'+(path.has(to.id)?(root?'entry-hot':'hot'):p.ids.has(to.id)?'planned':'')+'" d="M'+x+' '+y+' V'+(bend+94)+detour+' H'+x2+' V'+y2+'"/>';
   };
   // L'ultimo tratto disegnato resta visibile quando i percorsi si sovrappongono.
   const priority=e=>path.has(e.to.id)?2:p.ids.has(e.to.id)?1:0;
   const wires=(edges,root=false)=>edges.sort((a,b)=>priority(a)-priority(b)).map(e=>connector(e,root)).join('');
   const edges=wires(tree.edges);
   const bus=tree.full?'<line x1="'+(tree.anchors[0].x+122-2*spec.sourceGrid[0]*tree.scale)+'" y1="'+(tree.origin.y+94)+'" x2="'+(tree.anchors.at(-1).x+122+2*spec.sourceGrid[0]*tree.scale)+'" y2="'+(tree.origin.y+94)+'"/>':'';
   const branches=tree.anchors.map(a=>`<button class="tree-hub" data-hub="${a.name}" title="Isola ${a.name}" style="left:${a.x+122}px;top:${a.y+94+a.dy}px;--title-offset:${a.caption}px">
     <img src="${esc(assetURL(a.art))}" alt="" draggable="false"><span>${a.name}</span></button>`).join('');
   const lines=tree.full?tree.anchors.map(a=>`<line x1="${a.x+122}" x2="${a.x+122}" y1="${a.y+94}" y2="${tree.origin.y+94}"/>`).join(''):'';
   const center=tree.full?`<div class="tree-center" style="left:${portrait.x+122}px;top:${portrait.y+94}px;width:${portrait.width}px;height:${portrait.height}px"><img src="${assetURL('assets/larry.png')}" alt="Larry"><b>Larry</b></div>`:'';
   result='<div class="tree-viewport" tabindex="0" aria-label="Albero delle ricerche, trascina per spostarti">'+
     '<div class="tree-space" style="width:'+tree.width*view.zoom+'px;height:'+tree.height*view.zoom+'px"><div class="tree-stage" style="--art-width:'+spec.artSize[0]*tree.scale+'px;--art-height:'+spec.artSize[1]*tree.scale+'px;--item-size:'+spec.itemSize*tree.scale+'px;width:'+tree.width+'px;height:'+tree.height+'px;transform:scale('+view.zoom+')">'+
     '<svg aria-hidden="true" width="'+tree.width+'" height="'+tree.height+'">'+edges+'</svg>'+
     '<div class="branch-wires"><svg aria-hidden="true" width="'+tree.width+'" height="'+tree.height+'">'+bus+lines+wires(tree.starts,true)+'</svg></div>'+branches+center+
     tree.cells.map(({id,x,y})=>'<div class="node-cell" style="left:'+x+'px;top:'+y+'px">'+nodeCard(graph.get(id),p,path,matched.has(id))+'</div>').join('')+
     '</div></div></div><p class="source">Ingrandisci un nodo per leggere costi e requisiti. Trascina lo sfondo per spostarti. ↖ evidenzia il percorso. I nodi attenuati sono prerequisiti dei risultati.</p>';
 }
 return header+route+result;
}
function planner(p){
 const unknownJail=p.order.some(id=>graph.get(id).jail===null);
 const jailLabel=unknownJail?(p.jail?'≥ '+fmt(p.jail):'—'):fmt(p.jail);
 const lines=p.order.map(id=>{
   const n=graph.get(id),goal=p.goals.has(id),done=p.owned.has(id);
   return '<li data-node="'+id+'" class="'+(done?'complete':'')+'">'+link(byId.get(id))+
     '<div><small>'+(goal?'Obiettivo':'Requisito')+' · '+money(n.cost)+'</small>'+
     action('jump','Localizza','↗')+action('owned',done?'Revoca':'Segna completato',done?'✓':'○','aria-pressed="'+done+'"')+
     (goal?action('goal','Rimuovi obiettivo','×'):'')+'</div></li>';
 }).join('');
 const rows=Object.entries(p.breakdown).map(([cat,b])=>'<div class="plan-row"><span>'+cat+' · '+b.count+'</span><b>'+money(b.left)+' / '+money(b.cost)+'</b></div>').join('');
 return '<div class="plan-head"><h2>My Plan</h2><strong>'+pct(p.progress)+'</strong></div>'+
   '<div class="bar"><i style="width:'+p.progress+'%"></i></div>'+
   '<div class="plan-total"><small>Costo residuo</small><strong data-left="'+p.left+'">'+money(p.left)+'</strong></div>'+
   '<div class="plan-row">Costo ricerche <b>'+money(p.cost)+'</b></div>'+
   '<div class="plan-row">Sblocchi <b>'+p.done+' / '+p.ids.size+'</b></div><div class="plan-row">Obiettivi <b>'+p.goals.size+'</b></div>'+
   '<div class="plan-row">Settlement <b>'+tier(p.tier)+'</b></div><div class="plan-row">Jail Time <b>'+jailLabel+'</b></div>'+
   (rows?'<h3>Residuo / totale</h3>'+rows:'<p class="muted">Seleziona + Piano su un nodo per includere tutta la catena. I requisiti condivisi contano una volta.</p>')+
   (db['shipment-layout'].isBlockedUnderRaid?'<p class="source" data-raid-limit>Durante un raid alla base l’albero di ricerca è bloccato in gioco. Puoi continuare a modificare il piano qui.</p>':'')+
   '<h3>Il mio profilo</h3><div class="profile-fields"><label>Settlement<select data-profile="tier">'+[0,1,2,3].map(n=>option(n,tier(n),p.state.tier)).join('')+'</select></label>'+
   '<label>Jail Time<input type="number" step="1" min="0" value="'+p.state.jail+'" data-profile="jail"></label></div>'+
   '<p class="source">Sbloccare un nodo include gli antecedenti. Revocarlo toglie anche gli sblocchi che dipendono da esso.</p>'+
   '<div class="plan-tools">'+action('export','Esporta piano','Esporta')+action('import','Importa piano','Importa')+action('reset','Azzera obiettivi e sblocchi','Azzera')+
   '<input type="file" accept=".json,application/json" hidden data-plan-file></div>'+
   (lines?'<h3>Ordine di ricerca</h3><ol class="plan-order">'+lines+'</ol>':'');
}
export function shipments(id){
 if(!id&&(currentRoute!=='root'||!document.querySelector('#shipments')))restoreView();
 if(graph.has(id)&&(currentRoute!==id||!document.querySelector('#shipments')))Object.assign(view,initial(),{category:graph.get(id).category,focus:id,zoom:1});
 currentRoute=id||'root';
 return heading('Shipments','Pianifica le ricerche della base. Confronta i costi e segui i rami di sblocco di Larry.')+
   '<div class="supply-counts"><b>'+all.length+' ricerche · '+money(total(all))+'</b><span>'+offered.length+' disponibili · '+money(total(offered))+'</span><span>Smoke Grenade sospesa</span></div>'+
   '<div id="shipments"><div class="branches"></div>'+filters()+
   '<div class="shipment-workspace"><div class="board"></div><aside class="plan panel"></aside></div></div>'+
   source(['metaShipments','shipments'],'Il totale lordo comprende anche la ricerca sospesa. Lo stato dipende dal profilo e dagli sblocchi impostati localmente.');
}

export function mountShipments(){
 const el=document.querySelector('#shipments'),find=q=>el.querySelector(q);
 const viewport=()=>find('.tree-viewport');
 const motion=cameraMotion();
 function camera(){
   const box=viewport(),stage=find('.tree-stage');
   if(!box||!stage)return null;
   const bounds=box.getBoundingClientRect(),rect=stage.getBoundingClientRect();
   const scale=rect.width/stage.offsetWidth;
   return [(bounds.left+bounds.width/2-rect.left)/scale,
     (bounds.top+bounds.height/2-rect.top)/scale,scale];
 }
 function center(from=null){
   const target=graph.has(view.focus)?find('.board [data-node="'+view.focus+'"]'):null;
   const box=viewport();
   if(!box){if(target)target.scrollIntoView({block:'nearest',behavior:scrollBehavior()});return}
   const node=target?.parentElement,stage=find('.tree-stage'),space=find('.tree-space');
   const width=stage.offsetWidth,height=stage.offsetHeight;
   const x=node?node.offsetLeft+122:width/2,y=node?node.offsetTop+94:height/2;
   const endZoom=view.zoom;
   function place(cx,cy,scale){
     view.zoom=scale;
     stage.style.transform='scale('+scale+')';
     space.style.width=width*scale+'px';
     space.style.height=height*scale+'px';
     styleZoom();
     box.scrollLeft=cx*scale-box.clientWidth/2;
     box.scrollTop=cy*scale-box.clientHeight/2;
     find('[data-zoom]').textContent=Math.round(100*scale)+'%';
   }
   if(!from){place(x,y,endZoom);return}
   const destination=[x,y,endZoom];
   motion.start(progress=>place(...interpolateCamera(from,destination,progress)));
 }
 function styleZoom(){
   const stage=find('.tree-stage');if(!stage)return;
   stage.classList.toggle('overview-tree',view.zoom<.52);
   stage.classList.toggle('mini-tree',view.zoom<.17);
   stage.style.setProperty('--caption-size',Math.min(104,Math.max(43,10/view.zoom))+'px');
 }
 // Il riquadro centra la scena con margini automatici finché è più piccola
 // della finestra. Per lo zoom conta la posizione effettiva del piano.
 let fitEnabled=false,gesture,wheelOrigin;
 const resize=new ResizeObserver(([entry])=>{
   if(fitEnabled&&!motion.active&&entry.target===viewport()&&el.isConnected)zoom(0);
 });
 function zoom(multiplier,anchor,target=anchor){
   motion.cancel();
   const box=viewport(),stage=find('.tree-stage'),space=find('.tree-space');
   if(!box||!box.clientWidth||!box.clientHeight)return;
   fitEnabled=multiplier===0;
   const width=stage.offsetWidth,height=stage.offsetHeight,initial=view.zoom;
   const rect=box.getBoundingClientRect(),before=space.getBoundingClientRect();
   const centerPoint=()=>({x:rect.left+box.clientLeft+box.clientWidth/2,y:rect.top+box.clientTop+box.clientHeight/2});
   const point=anchor||centerPoint();
   // Mantieni lo stesso punto anche se un bordo impedisce di centrarlo al primo scatto.
   const steady=anchor?.wheel&&wheelOrigin?.screenX===point.x&&wheelOrigin.screenY===point.y&&
     wheelOrigin.left===box.scrollLeft&&wheelOrigin.top===box.scrollTop;
   const x=steady?wheelOrigin.x:(point.x-before.left)/initial;
   const y=steady?wheelOrigin.y:(point.y-before.top)/initial;
   view.zoom=fitEnabled?
     Math.min(1,(box.offsetWidth-2*box.clientLeft-4)/width,(box.offsetHeight-2*box.clientTop-4)/height):
     Math.max(.016,Math.min(1.6,initial*multiplier));
   styleZoom();stage.style.transform='scale('+view.zoom+')';
   space.style.width=width*view.zoom+'px';space.style.height=height*view.zoom+'px';
   if(!fitEnabled){
     const after=space.getBoundingClientRect(),aim=target||centerPoint();
     box.scrollLeft+=after.left+x*view.zoom-aim.x;
     box.scrollTop+=after.top+y*view.zoom-aim.y;
   }
   wheelOrigin=anchor?.wheel?{x,y,screenX:point.x,screenY:point.y,left:box.scrollLeft,top:box.scrollTop}:null;
   find('[data-zoom]').textContent=Math.round(100*view.zoom)+'%';
 }
 function draw(reset=false,focus=false,anchor=null){
   motion.cancel();
   const from=(focus&&!reset)||anchor?camera():null;
   const p=plan(),x=viewport()?.scrollLeft||0,y=viewport()?.scrollTop||0;
   find('.branches').innerHTML='<button data-all-ships aria-pressed="'+(view.category==='All Shipments'&&!view.q)+'">'+icon('shipments')+'<span>All Shipments<small>'+all.length+' · '+money(total(all))+'</small></span></button>'+profiles.map(b=>'<button data-branch="'+b.name+'" aria-pressed="'+(view.category===b.name&&!view.q)+'">'+icon(b.symbol)+'<span>'+b.name+'<small>'+b.count+' · '+money(b.cost)+'</small>'+(b.active<b.count?'<small>'+b.active+' attivi · '+money(b.availableCost)+'</small>':'')+'</span></button>').join('');
   resize.disconnect();gesture=null;wheelOrigin=null;
   find('.board').innerHTML=board(p);
   if(viewport())resize.observe(viewport());
   const sidebar=find('.plan'),scroll=sidebar.scrollTop;
   sidebar.innerHTML=planner(p);sidebar.scrollTop=scroll;
   if(viewport()&&!reset){viewport().scrollLeft=x;viewport().scrollTop=y}
   styleZoom();
   syncFullscreen();
   if(focus)fitEnabled=false;
   if(reset&&viewport()&&!focus)zoom(0);
   if(anchor&&from){
     const next=find(anchor.selector);
     if(next){
       from[0]+=next.offsetLeft-anchor.x;
       from[1]+=next.offsetTop-anchor.y;
     }
   }
   if(focus||reset)center(from);
 }
 function branch(name,id=null){
   const selector='[data-hub="'+CSS.escape(name)+'"]';
   const hub=find(selector);
   const anchor=hub?{selector,x:hub.offsetLeft,y:hub.offsetTop}:null;
   Object.assign(view,initial(),{category:name,focus:id,zoom:1});
   for(const input of el.querySelectorAll('[data-sf]'))input.value='';
   prefs();draw(true,!!id,anchor);
 }
 function update(data){
   revision++;delete state.shipmentProfile;state.shipmentPlan=data;save();draw();
 }
 const boardEl=find('.board');
 function syncFullscreen(){
   if(!viewport())return;
   const expanded=document.fullscreenElement===boardEl||boardEl.classList.contains('expanded-tree');
   const control=find('[data-ship=fullscreen]');
   control.title=t(expanded?'Esci da schermo intero':'Schermo intero');
   control.setAttribute('aria-label',control.title);
   control.setAttribute('aria-pressed',String(expanded));
 }
 const refit=()=>{
   if(!viewport())return;
   syncFullscreen();
   zoom(0);center();
 };
 boardEl.onfullscreenchange=()=>requestAnimationFrame(refit);
 async function fullscreen(){
   if(document.fullscreenElement===boardEl){await document.exitFullscreen();return}
   if(!boardEl.classList.contains('expanded-tree')){
     try{await boardEl.requestFullscreen();return}catch{}
   }
   boardEl.classList.toggle('expanded-tree');
   requestAnimationFrame(refit);
 }
 el.addEventListener('click',e=>{
   const card=e.target.closest('.tree-stage [data-node]');
   if(card&&view.zoom<.52&&!e.target.closest('button')){
     e.preventDefault();e.stopPropagation();view.focus=card.dataset.node;view.zoom=1;draw(false,true);return;
   }
   if(card&&!e.target.closest('button,a')){view.focus=card.dataset.node;draw(false,true);return}
   const btn=e.target.closest('button');
   if(!btn)return;
   e.stopPropagation();
   const key=btn.dataset.ship,id=btn.closest('[data-node]')?.dataset.node;
   if(btn.hasAttribute('data-all-ships')){view.list=false;return branch('All Shipments')}
   if(btn.dataset.hub)return branch(btn.dataset.hub);
   if(btn.dataset.branch)return branch(btn.dataset.branch);
   if(key==='clear')return branch(view.category);
   if(key==='list'&&document.fullscreenElement===boardEl)document.exitFullscreen();
   if(key==='list')boardEl.classList.remove('expanded-tree');
   if(key==='tree'||key==='list'){view.list=key==='list';prefs();draw(true,!!view.focus)}
   if(key==='plus'||key==='minus'||key==='fit'){zoom(({plus:1.2,minus:1/1.2,fit:0})[key]);prefs()}
   if(key==='center')center(camera());
   if(key==='fullscreen')fullscreen();
   if(key==='path'||key==='jump'){
     if(!view.q&&find('.board [data-node="'+id+'"]')){
       view.focus=id;
       if(key==='jump')view.zoom=1;
       draw(false,true);
     }else branch(graph.get(id).category,id);
     if(key==='jump')find('.board').scrollIntoView({block:'nearest',behavior:scrollBehavior()});
   }
   if(key==='clearPath'){view.focus=null;draw()}
   if(key==='goal'||key==='owned'){view.focus=id;update(togglePlan(graph,plan().state,key==='goal'?'goals':'owned',id))}
   if(key==='reset'&&confirm(t('Azzerare obiettivi, sblocchi e percorso? Il profilo resta salvato.'))){
     resetShipmentPlan(true);
     for(const input of el.querySelectorAll('[data-sf]'))input.value='';
     save();draw(true);find('[data-ship=reset]').focus({preventScroll:true});
   }
   if(key==='import')find('[data-plan-file]').click();
   if(key==='export'){
     const a=document.createElement('a');
     a.download='rob-run-shipments.json';a.href=URL.createObjectURL(new Blob([exportPlan(graph,plan().state)],{type:'application/json'}));
     a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
   }
 });
 el.addEventListener('input',e=>{
   const key=e.target.dataset.sf;
   if(key){
     view[key]=e.target.value;view.focus=null;
     const p=plan(),found=view.q?all.filter(n=>matches(n,p)):[];
     if(found.length===1){view.focus=found[0].id;view.zoom=1}
     prefs();draw(true,!!view.focus);
   }
 });
 el.addEventListener('change',async e=>{
   e.stopPropagation();
   const target=e.target;
   if(target.matches('.tree-switch'))return branch(target.value);
   if(target.dataset.profile){
     const n=Number(target.value);
     if(!target.checkValidity()||!Number.isSafeInteger(n)||target.value===''){
       target.value=plan().state[target.dataset.profile];notify('Inserisci un requisito intero valido.');return;
     }
     update({...plan().state,[target.dataset.profile]:n});
   }
   if(target.hasAttribute('data-plan-file')&&target.files?.[0]){
     const token=++revision;
     try{
       const file=target.files[0];if(file.size>100000)throw Error('File troppo grande');
       const contents=await file.text();
       if(token!==revision||!el.isConnected)return;
       const data=importPlan(graph,contents);
       update(data);notify('Piano importato.');
     }catch{if(token===revision)notify('Piano non valido. I dati precedenti sono rimasti intatti.')}
     target.value='';
   }
 });
 el.addEventListener('wheel',e=>{
   if(!e.target.closest('.tree-viewport')||!e.deltaY)return;
   e.preventDefault();
   zoom(e.deltaY<0?1.2:1/1.2,{x:e.clientX,y:e.clientY,wheel:true});
   prefs();
 },{passive:false});
 function pinch(e){
   if(e.touches.length!==2||!e.target.closest('.tree-viewport'))return null;
   const [a,b]=e.touches;
   if(![a,b].every(t=>viewport().contains(t.target)))return null;
   const span=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
   return span?{x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,span}:null;
 }
 el.addEventListener('touchstart',e=>{
   gesture=pinch(e);
   if(gesture)e.preventDefault();
 },{passive:false});
 el.addEventListener('touchmove',e=>{
   if(!gesture)return;
   e.preventDefault();
   const next=pinch(e);
   if(next)zoom(next.span/gesture.span,gesture,next);
   gesture=next;
 },{passive:false});
 const finishPinch=()=>{if(gesture)prefs();gesture=null};
 el.addEventListener('touchend',finishPinch);
 el.addEventListener('touchcancel',finishPinch);
 let drag;
 el.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&boardEl.classList.contains('expanded-tree')){boardEl.classList.remove('expanded-tree');refit()}
   if(e.target.closest('.tree-viewport')&&e.target.matches('a[data-item]')&&e.key==='Enter'&&view.zoom<.52){
     e.preventDefault();view.focus=e.target.closest('[data-node]').dataset.node;view.zoom=1;draw(false,true);
     find('[data-node="'+view.focus+'"] a')?.focus({preventScroll:true});
   }
 });
 el.addEventListener('pointerdown',e=>{
   const box=e.target.closest('.tree-viewport');
   if(box)motion.cancel();
   if(!box||e.target.closest('a,button,.node-cell')||e.button!==0||e.pointerType==='touch')return;
   box.setPointerCapture(e.pointerId);box.classList.add('dragging');
   drag={box,x:e.clientX+box.scrollLeft,y:e.clientY+box.scrollTop};
 });
 el.addEventListener('pointermove',e=>{
   if(drag){drag.box.scrollLeft=drag.x-e.clientX;drag.box.scrollTop=drag.y-e.clientY}
 });
 el.addEventListener('lostpointercapture',()=>{drag?.box.classList.remove('dragging');drag=null});
 draw(true,!!view.focus||!!state.shipmentView?.zoom);
 return ()=>{motion.cancel();revision++;resize.disconnect()};
}
