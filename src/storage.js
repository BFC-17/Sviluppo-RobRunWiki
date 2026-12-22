import {normalizeRaid} from './raid-model.js';
import {titles} from './catalog.js';
import {detect,languages} from './i18n.js';
import {shipmentGraph,normalizePlan} from './shipments-model.js';
export const storageKey='rob-run-atlante.v2';
export const legacyKey='rob-run-atlante.v1';
export const fresh=()=>({
 version:2,compact:false,language:detect(),level:1,all:false,owned:{},favorites:{},timers:[],forms:{},choices:{},
 navClosed:{},filters:{},sort:{},stations:{plants:[],production:[]},planner:{},gameSamples:false,endpointsOnly:false
});
const object=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const safeKey=k=>!Object.hasOwn(Object.prototype,k)&&k!=='prototype'&&k.length<160;
const entries=x=>object(x)?Object.entries(x).filter(([k])=>safeKey(k)):[];
const filter=(x,fn)=>Object.fromEntries(entries(x).filter(([k,v])=>fn(v,k)));
const text=x=>typeof x==='string'&&x.length<=512;
const scalar=x=>x===null||text(x)||typeof x==='boolean'||Number.isFinite(x)&&x>=0;
const fields=x=>filter(x,scalar);
const amounts=new Set(['qty','fee','cost','unitCost','investment','minutes','target','capacity','tripCost','expenses','powderYield','bags','bushes']);
const formFields=x=>filter(x,(v,k)=>amounts.has(k)?v===null||Number.isFinite(v)&&v>=0:scalar(v));
const array=x=>Array.isArray(x)?x:[];
const validID=x=>text(x)&&/^[\w-]+$/.test(x);
function unique(rows,valid){
 const seen=new Set();
 return array(rows).filter(r=>object(r)&&validID(r.id)&&!seen.has(r.id)&&valid(r)&&seen.add(r.id));
}
function configuration(input,db){
 const f=formFields(input);
 const p=db.rules.production;
 for (const k of ['grade','reactor','freezer'])if(!p.reactors.some(r=>r.rarity===f[k]))delete f[k];
 if(!['concentrate','crystals','powder'].includes(f.stage))delete f.stage;
 for(const [k,min,max] of [['bushes',1,p.growCapacity],['bags',...p.yieldRange],['powderYield',1,Number.MAX_SAFE_INTEGER]]){
   if(f[k]!==null&&(!Number.isSafeInteger(f[k])||f[k]<min||f[k]>max))delete f[k];
 }
 return f;
}
export function normalize(raw,db){
 const s=fresh();
 if(!object(raw))return s;
 // I salvataggi originali non contenevano un campo version.
 if((raw.version??1)>2)throw RangeError('Schema');
 if(languages.includes(raw.language))s.language=raw.language;
 if(db.rules.levels.includes(raw.level))s.level=raw.level;
 for(const k of ['compact','all','gameSamples','endpointsOnly'])s[k]=raw[k]===true;
 s.navClosed=filter(raw.navClosed,v=>v===true);
 s.favorites=filter(raw.favorites,(v,id)=>{
   const page=id.match(/^page:([\w-]+)(?:\/([\w-]+))?$/);
   return v===true&&(db.byId.has(id)||!!page&&Object.hasOwn(titles,page[1])&&
     (!page[2]||page[1]==='mappa'&&Object.hasOwn(db.cartography?.maps||{},page[2])));
 });
 s.owned=filter(raw.owned,(v,id)=>db.byId.has(id)&&Number.isSafeInteger(v)&&v>=0);
 for(const [key,v] of entries(raw.choices)){
   if(object(v))s.choices[key]=fields(v);
   else if(Number.isInteger(v))s.choices[key]=v;
 }
 for(const [key,v] of entries(raw.filters))s.filters[key]=filter(v,text);
 s.sort=filter(raw.sort,v=>Array.isArray(v)&&v.length===2&&Number.isSafeInteger(v[0])&&v[0]>=0&&[1,-1].includes(v[1]));
 for(const [key,v] of entries(raw.forms)){
   if(!object(v))continue;
   const f=s.forms[key]=['plants','production'].includes(key)?configuration(v,db):formFields(v);
   if(key==='raid'&&db.raid)s.forms.raid=normalizeRaid(db,f);
   if(key==='map'){
     if(f.decorations!==true)delete f.decorations;
     if(!text(f.q))delete f.q;
     f.hidden=array(v.hidden).filter(text);
     if(Array.isArray(v.camera)&&v.camera.length===3&&v.camera.every(Number.isFinite)&&v.camera[2]>0)f.camera=v.camera.map((n,i)=>i===2?Math.max(.6,Math.min(55,n)):Math.max(0,Math.min(1,n)));
   }
   if(key==='freight'&&db.byId.get(f.cargo)?.kind!=='cargo')delete f.cargo;
   if(key==='compare'&&!['vehicles','armor','weapons'].includes(f.type))delete f.type;
 }
 for(const key of Object.keys(s.stations)){
   s.stations[key]=unique(raw.stations?.[key],r=>object(r.config)).map(r=>({
     id:r.id,name:text(r.name)?r.name.slice(0,60):'',config:configuration(r.config,db)
   }));
 }
 s.planner=fields(raw.planner);
 if(!Number.isSafeInteger(s.planner.quantity)||s.planner.quantity<1||s.planner.quantity>1000000)delete s.planner.quantity;
 s.planner.stock=filter(raw.planner?.stock,(v,id)=>db.byId.has(id)&&Number.isSafeInteger(v)&&v>=0);
 s.planner.selected=[...new Set(array(raw.planner?.selected).filter(id=>s.stations.production.some(r=>r.id===id)))];
 s.timers=unique(raw.timers,t=>text(t.name)&&(
    Number.isFinite(t.end)&&t.end>0&&t.end<8.64e15||
    t.end===null&&Number.isFinite(t.remaining)&&t.remaining>0&&t.remaining<8e15
 )).map(t=>{
   const timer={id:t.id,end:t.end,name:t.name};
   if(Number.isFinite(t.duration)&&t.duration>=1&&t.duration<8.64e15)timer.duration=t.duration;
   if(t.end===null)timer.remaining=Math.min(t.remaining,timer.duration??Infinity);
   if(validID(t.station))timer.station=t.station;
   if(Number.isSafeInteger(t.units)&&t.units>=0)timer.units=t.units;
   if(validID(t.batch)&&db.byId.has(t.output)&&db.byId.has(t.input)&&Number.isSafeInteger(t.cycles)&&t.cycles>0){
     Object.assign(timer,{batch:t.batch,cycles:t.cycles,input:t.input,output:t.output,
       available:Number.isSafeInteger(t.available)&&t.available>=0?t.available:null});
   }
   return timer;
 });
 if(object(raw.shipmentProfile)){
   const {tier,jail}=raw.shipmentProfile;
   if([0,1,2,3].includes(tier)&&Number.isSafeInteger(jail)&&jail>=0)s.shipmentProfile={tier,jail};
 }
 if(raw.shipmentPlan){
   try{s.shipmentPlan=normalizePlan(shipmentGraph(db.shipments),raw.shipmentPlan)}catch{/* piano corrotto isolato */}
 }
 if(object(raw.shipmentView))s.shipmentView=fields(raw.shipmentView);
 if(object(raw.duel))s.duel={...fields(raw.duel),models:array(raw.duel.models).filter(validID),vests:array(raw.duel.vests).filter(validID)};
 if(validID(raw.partCar))s.partCar=raw.partCar;
 // La compatibilità degli slot è ricontrollata dal motore del garage.
 for(const k of ['garage','vehicleComparison'])if(Array.isArray(raw[k]))s[k]=raw[k].filter(object);
 return s;
}
export function replaceState(state,next){
 for(const k of Object.keys(state))delete state[k];
 Object.assign(state,next);
}
// Il testo digitato resta utilizzabile nella scheda anche quando non viene scritto su disco.
function withoutSearches(value){
 if(!object(value))return value;
 const copy=structuredClone(value);
 for(const fields of [...Object.values(copy.filters||{}),copy.forms?.map,copy.shipmentView]){
   if(object(fields)){delete fields.q;delete fields.query}
 }
 return copy;
}
export function createStorage(db,access=()=>localStorage,onError=()=>{},rememberSearches=()=>false){
 let previous=null,protectedSchema=false;
 const state=fresh();
 function load(){
   try{
     const storage=access();
     previous=storage.getItem(storageKey);
     const original=previous??storage.getItem(legacyKey);
     const raw=original?JSON.parse(original):null;
     protectedSchema=raw?.version>2;
     replaceState(state,normalize(rememberSearches()?raw:withoutSearches(raw),db));
     if(previous===null&&raw&&object(raw)&&save())storage.removeItem(legacyKey);
   }catch{replaceState(state,fresh());onError()}
 }
 function save(){
   try{
     const storage=access();
     if(protectedSchema)throw RangeError('Schema');
     // Una modifica più recente in un'altra scheda ha precedenza su una vista obsoleta.
     if(storage.getItem(storageKey)!==previous){load();onError();return false}
     const next=JSON.stringify(rememberSearches()?state:withoutSearches(state));
     if(next!==previous)storage.setItem(storageKey,next);
     previous=next;
     return true;
   }catch{onError();return false}
 }
 function clear(){
   try{
     const storage=access();
     storage.removeItem(legacyKey);storage.removeItem(storageKey);
     previous=null;protectedSchema=false;replaceState(state,fresh());return true;
   }catch{onError();return false}
 }
 load();
 function eraseSearches(){
   try{
     const storage=access();
     for(const key of [storageKey,legacyKey]){
       const saved=storage.getItem(key);
       if(!saved)continue;
       const raw=JSON.parse(saved);
       if(raw?.version>2)continue;
       const next=JSON.stringify(withoutSearches(raw));
       if(next!==saved)storage.setItem(key,next);
       if(key===storageKey&&previous===saved)previous=next;
     }
   }catch{onError()}
 }
 return {state,save,clear,load,eraseSearches,refresh(){
   try{if(access().getItem(storageKey)!==previous)load()}catch{onError()}
 },sync(event){
   if(event.key!==storageKey&&event.key!==null)return false;
   if(previous===event.newValue)return false;
   load();return true;
 }};
}

export function resetData(state,id){
 const defaults=fresh();
 if(id==='server'){
   const {language,compact,all,navClosed,favorites}=state;
   replaceState(state,{...defaults,language,compact,all,navClosed,favorites});return;
 }
 if(id==='preferences'){
   for(const k of ['language','compact','navClosed','filters','sort','all','endpointsOnly','gameSamples'])state[k]=defaults[k];
   delete state.shipmentView;
 }
 if(id==='favorites'){state.favorites={};delete state.filters.favorites}
 if(id==='timers'){state.timers=[];delete state.forms.timers}
 if(id==='plants'||id==='production'){
   state.stations[id]=[];delete state.forms[id];delete state.filters[id];
   if(id==='production'){state.planner={};delete state.forms.repack}
 }
}
