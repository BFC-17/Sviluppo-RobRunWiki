// YAML 1.2 ridotto a mappe piatte di stringhe su una riga, senza tag né alias.
// Le chiavi UI sono messaggi sorgente (gettext), quelle del client ID stabili.
export const languages=['it','en','ru'];
export function parseLocale(source){
 const data=Object.create(null);
 for(const [i,line] of source.split(/\r?\n/).entries()){
   if(!line.trim()||line.startsWith('#'))continue;
   const pair=line.match(/^([\w.-]+|"(?:[^"\\]|\\.)*"): ("(?:[^"\\]|\\.)*")$/);
   if(!pair)throw SyntaxError('YAML · '+(i+1));
   const key=pair[1][0]==='"'?JSON.parse(pair[1]):pair[1],value=JSON.parse(pair[2]);
   if(Object.hasOwn(data,key)||!key.trim()||!value.trim())throw Error('YAML · '+key);
   data[key]=value;
 }
 return data;
}
export function detect(tag=globalThis.navigator?.language){
 const code=tag?.toLowerCase().split('-')[0];
 return languages.includes(code)?code:'en';
}
const dictionaries={},numbers=new Map();
export let locale='it';
export async function initialize(language,db){
 await Promise.all(languages.map(async lang=>{
   const res=await fetch(new URL('./locales/'+lang+'.yaml',import.meta.url));
   if(!res.ok)throw Error('YAML '+lang);
   dictionaries[lang]=parseLocale(await res.text());
 }));
 // Un nome di oggetto può contenere parole usate anche nei comandi (Cargo, Armor, No.).
 protectedNames=new Set([...db.all,...db.maps.filter(m=>m.id==='city').flatMap(m=>m.points||[])].map(r=>r.name).filter(s=>s&&!Object.hasOwn(dictionaries.en,s)));
 fragments=undefined;
 selectLocale(language);
}
export function selectLocale(language){
 locale=detect(language);
 document.documentElement.lang=locale;
}
export function t(key,params={},lang=locale){
 const value=dictionaries[lang]?.[key]??dictionaries.en?.[key];
 if(!value)return /^(description|stat|more)\./.test(key)?'':key;
 return value.replace(/\{(\w+)\}/g,(_,name)=>params[name]??'');
}
export function number(n,digits=2){
 const id=locale+digits;
 if(!numbers.has(id))numbers.set(id,new Intl.NumberFormat(locale,{maximumFractionDigits:digits}));
 return numbers.get(id).format(n);
}
export const clockTime=ms=>new Date(ms).toLocaleString(locale,{dateStyle:'short',timeStyle:'short'});
export function count(n,one,many,few=many){
 const rule=new Intl.PluralRules(locale).select(n);
 return t(rule==='one'?one:rule==='few'?few:many,{n:number(n)});
}

// Adattatore per le viste HTML della wiki. Traduce solo testo e attributi
// descrittivi, senza riscrivere il markup, gli ID, i valori o gli handler.
let fragments,protectedNames;
function translate(text){
 if(!text||!/[a-zÀ-ÿ]/i.test(text))return text;
 const key=text.trim();
 if(protectedNames.has(key))return text;
 if(Object.hasOwn(dictionaries.en,key))return text.replace(key,()=>t(key));
 // Etichette composte con quantità, valuta, frecce e separatori.
 fragments??=new RegExp('(?<![\\p{L}\\p{N}_])(?:'+[...protectedNames,...Object.keys(dictionaries.en)]
   .filter(k=>!k.includes('{')&&!/^(description|stat|more)\./.test(k))
   .sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^$!{}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}\\p{N}_])','gu');
 return text.replace(fragments,s=>protectedNames.has(s)?s:t(s));
}
const attrs=['title','aria-label','placeholder','data-column','aria-valuetext'];
function localizeNode(node){
 if(node.nodeType===3){
   const value=translate(node.data);
   if(value!==node.data)node.data=value;
 }else if(node.nodeType===1){
   for(const a of attrs)if(node.hasAttribute(a)){
     const old=node.getAttribute(a),value=translate(old);
     if(old!==value)node.setAttribute(a,value);
   }
 }
}
const skip='.object-name:not([data-ui]), [data-build-load] option, [translate=no], [lang]:not(html), script, style, code, img';
export function localize(root){
 if(!root||root.parentElement?.closest(skip))return;
 if(root.nodeType===1&&root.matches(skip))return;
 localizeNode(root);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{
   acceptNode:n=>n.matches?.(skip)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT
 });
 while(walker.nextNode())localizeNode(walker.currentNode);
}
export function watchViews(){
 const observer=new MutationObserver(records=>{
   for(const record of records)for(const n of record.addedNodes)if(n.isConnected)localize(n);
 });
 observer.observe(document.body,{childList:true,subtree:true});
}
