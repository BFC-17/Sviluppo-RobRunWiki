import {db,section,fmt,pct,link} from './ui.js';
import {family,mark,shot,distanceScale,plotSegments} from './compare-model.js';
import {rules,pointOptions,selectMode,thresholdsFor} from './chart-ui.js';
const colors=['#c2f66d','#6ddafa','#ffc777'];
function familyOf(record){
 return [record,...db.items.filter(r=>r.id!==record.id&&r.stats?.Caricatore&&family(r)===family(record)).sort((a,b)=>mark(a).localeCompare(mark(b)))];
}
const sampleLabel=s=>s.measured?' <small class="sample-warning">Stima</small>':'';
const retained=s=>s.drop==null?null:100-s.drop;
export function falloff(r){
 const s=shot(r,1,rules),others=familyOf(r);
 return section('Danno in funzione della distanza')+`<div class="panel falloff" data-falloff="${r.id}">
   <div class="fall-head">
     <span>Danno iniziale<strong>${fmt(s.base)} pt</strong></span>
     <span>Danno pieno fino a<strong>${fmt(s.range)} m</strong></span>
     <span>Minimo riportato<strong data-fall-min>${fmt(s.minimum)} pt a ${fmt(s.end)} m</strong></span>
   </div>
   <div class="fall-key">${others.map((row,i)=>`<div style="--series:${colors[i]}"><label><input type="checkbox" data-series="${i}" ${i===0?'checked':''}><i></i>${mark(row)}${i===0?' · scheda':''}</label>${i?link(row):''}</div>`).join('')}</div>
   <div class="fall-plot"><svg data-fall-chart role="img" aria-label="Punti di danno in gioco in funzione dei metri"></svg><div class="fall-tip" role="tooltip" hidden></div></div>
   <div class="fall-meter"><label>Distanza in gioco <input type="range" min="1" step="1" data-fall-slider></label>
   <label>Metri <input type="number" min="1" step="1" data-fall-input></label></div>
   <div class="fall-readout" aria-live="polite"></div>
   ${pointOptions('data-fall-samples')}
   <p class="source">Le curve usano segmenti lineari tra le soglie della variante. I rombi indicano campioni isolati. La fine tabella è distinta dalla portata massima, che resta N/A.${s.count>1?' Il totale di gioco considera tutti i '+s.count+' impatti.':''}</p>
   <p class="muted" data-curve-note></p><div class="tablebox fall-table"></div>
 </div>`;
}
let observer;
export function mountFalloff(record){
 observer?.disconnect();observer=null;
 const root=document.querySelector('[data-falloff]');if(!root)return;
 const $=s=>root.querySelector(s),svg=$('[data-fall-chart]'),tip=$('.fall-tip');
 const variants=familyOf(record),slider=$('[data-fall-slider]'),input=$('[data-fall-input]');
 const color=r=>colors[variants.indexOf(r)];
 let d=1,enabled,max,x,y,width;
 function read(m,tooltip=false){
   d=Math.max(1,Math.min(max,Math.round(m)));
   input.value=slider.value=d;
   const body=enabled.map(r=>{
     const s=shot(r,d,rules);
     return `<span style="--series:${color(r)}" data-reading="${r.id}" data-value="${s.value??''}"><b>${mark(r)} · ${fmt(s.value)} pt</b>${sampleLabel(s)} · mantenuto ${pct(retained(s))} · riduzione ${pct(s.drop)}</span>`;
   }).join('');
   $('.fall-readout').innerHTML=body;
   $('.fall-cross').innerHTML=`<line stroke="#f8fff8" stroke-dasharray="4 4" x1="${x(d)}" x2="${x(d)}" y1="27" y2="226"/>`+
     enabled.map(r=>{const s=shot(r,d,rules);return s.value==null?'':`<circle cx="${x(d)}" cy="${y(s.value)}" r="5" fill="#121919" stroke-width="3" stroke="${color(r)}"/>`}).join('');
   tip.hidden=!tooltip;
   if(tooltip){
     tip.innerHTML='<b>'+fmt(d)+' m</b>'+body;
     tip.style.left=Math.max(0,Math.min(svg.clientWidth-tip.offsetWidth,(x(d)/width*svg.clientWidth)+(d<max/2?10:-10-tip.offsetWidth)))+'px';
   }
 }
 function render(){
   const switches=Array.from(root.querySelectorAll('[data-series]'));
   enabled=variants.filter((r,i)=>switches[i].checked);
   const milestones=new Map(variants.map(r=>[r,new Map(thresholdsFor(r).map(([label,m])=>[m,label]))]));
   const main=shot(record,1,rules);
   $('[data-curve-note]').textContent=enabled.some(r=>!rules.curves?.[r.id]||!rules.plateaus?.[r.id])?
     'Dati parziali. I tratti mancanti non sono documentati.':'Build 4055 · Punti documentati e segmenti calcolati. Versione del server da verificare.';
   const firstMin=[...milestones.get(record)].find(([,label])=>label==='Danno minimo');
   $('[data-fall-min]').textContent=fmt(main.minimum)+' pt '+(firstMin?'da '+fmt(firstMin[0]):'a '+fmt(main.end))+' m';
   switches.forEach(t=>t.disabled=enabled.length===1&&t.checked);
   const scale=distanceScale(enabled,rules),thresholds=scale.thresholds;
   max=scale.max;
   slider.max=input.max=max;
   width=Math.max(340,Math.round(svg.clientWidth));svg.setAttribute('viewBox','0 0 '+width+' 262');
   const high=Math.max(...enabled.map(r=>shot(r,1,rules).base)),ceiling=Math.ceil(high/4)*4;
   x=m=>38+(m-1)*(width-65)/(max-1);y=v=>226-v/ceiling*190;
   const ticks=Array.from({length:5},(_,i)=>ceiling*i/4);
   const marks=[1,...Array.from({length:Math.floor(max/25)},(_,i)=>25*(i+1)).filter(t=>width>590||t%50===0)];
   const horizontal=ticks.map(v=>`<path d="M38 ${y(v)} H${width-22}"/><text x="26" y="${y(v)+4}" text-anchor="end">${fmt(v)}</text>`).join('');
   const vertical=marks.map(m=>`<path d="M${x(m)} 28 V226"/><text x="${x(m)}" y="248" text-anchor="middle">${m} m</text>`).join('');
   const lines=enabled.map(r=>{
     const i=variants.indexOf(r),c=color(r);
     const data=Array.from({length:max},(_,j)=>shot(r,j+1,rules));
     const {lines:groups,samples}=plotSegments(data);
     const curves=groups.map(list=>{
       const line=list.map(([m,v],j)=>(j?'L':'M')+x(m)+' '+y(v)).join(' ');
       return `<path d="${line} V226 H${x(list[0][0])} Z" fill="${c}" opacity=".085"/><path d="${line}" fill="none" stroke="${c}" stroke-width="${i?2.8:5.2}" stroke-dasharray="${['none','9 9','3 15'][i]}" stroke-dashoffset="${i===2?8:0}"/>`;
     }).join('');
     const points=samples.map(([m,v])=>`<path class="fall-sample" transform="translate(${x(m)} ${y(v)})" d="M0 -5 5 0 0 5-5 0Z" fill="${c}"/>`).join('');
     const markers=[...milestones.get(r).keys()].map(m=>`<path stroke="${c}" stroke-dasharray="3 5" opacity=".32" d="M${x(m)} 28 V226"/><circle data-break="${m}" cx="${x(m)}" cy="${y(shot(r,m,rules).value)}" r="4" fill="${c}"/>`).join('');
     return `<g data-line="${r.id}">${curves}${points}${markers}</g>`;
   }).join('');
   svg.innerHTML=`<g class="fall-grid">${horizontal}${vertical}<text x="4" y="15">Punti di gioco</text></g>${lines}<g class="fall-cross"></g>`;
   $('.fall-table').innerHTML=`<table><thead><tr><th>Distanza</th><th>Variante</th><th>Danno per colpo</th><th>Mantenuto</th><th>Riduzione</th></tr></thead><tbody>${thresholds.flatMap(m=>enabled.map(r=>{
     const s=shot(r,m,rules),label=milestones.get(r).get(m);
     return `<tr data-at="${m}" data-variant="${r.id}" class="${label?'selected':''}"><td><button data-fall-mark="${m}">${m} m</button>${label?' · '+label:''}</td><td style="color:${color(r)}">${mark(r)}</td><td data-value="${s.value??''}">${fmt(s.value)}${sampleLabel(s)}</td><td>${pct(retained(s))}</td><td>${pct(s.drop)}</td></tr>`;
   })).join('')}</tbody></table>`;
   read(d);
 }
 slider.oninput=()=>read(+slider.value);input.oninput=()=>{if(input.value&&input.checkValidity())read(+input.value)};
 input.onchange=()=>read(+input.value||1);
 root.onchange=e=>{
   if(e.target.matches('[data-curve-mode]')){selectMode(e.target.value);render()}
   if(e.target.matches('[data-series]'))render();
 };
 root.onclick=e=>{if(e.target.dataset.fallMark)read(+e.target.dataset.fallMark)};
 const hover=e=>{
   const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
   read(1+(pt.x-38)*(max-1)/(width-65),true);
 };
 svg.onpointerdown=hover;svg.onpointermove=hover;
 svg.onpointerleave=e=>{if(e.pointerType!=='touch')tip.hidden=true};
 observer=new ResizeObserver(()=>{if(Math.max(340,Math.round(svg.clientWidth))!==width)render()});observer.observe(svg);render();
}
