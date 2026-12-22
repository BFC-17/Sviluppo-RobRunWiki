// Paths originali su griglia 24x24, con tratto comune per menu e controlli.
const paths={
 patches:'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3',
 raid:'M12 2 3 6v5c0 5 4 9 9 11 5-2 9-6 9-11V6zM9 10V9a3 3 0 0 1 6 0v1M8 10h8v6H8zM12 12v2',
 christmas:'M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C2 9 5 0 9 4l3 5 3-5c4-4 7 5-3 5',
 home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',
 economia:'M3 20h18M5 16v-5m6 5V8m6 8V5M3 8l6-4 4 1 7-3',
 mappa:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17',
 items:'M3 6c0-5 18-5 18 0s-18 5-18 0v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0',
 collections:'M3 5l9-3 9 3-9 4zM3 11l9 4 9-4M3 17l9 4 9-4',
 cargo:'M3 6h18v14H3zM3 10h18M9 6V3h6v3m-7 4v10m8-10v10',
 shipments:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
 tables:'M2 8h20v4H2zM5 12v9m14-9v9M4 17h16M7 8V4h5v4',
 vehicles:'M3 10l3-6h12l3 6v8H3zM4 10h16M6 14h2m8 0h2M5 18v2m14-2v2',
 upgrades:'M3 6h6m4 0h8M3 12h12m4 0h2M3 18h3m4 0h11M9 4h4v4H9zM15 10h4v4h-4zM6 16h4v4H6z',
 weapons:'M12 3a9 9 0 1 0 .01 0M12 8a4 4 0 1 0 .01 0M12 1v4m0 14v4M1 12h4m14 0h4',
 armor:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM12 6v11',
 equipment:'M5 21V9a7 7 0 1 1 14 0v12zM8 21v-8h8v8M10 8h4',
 plants:'M4 18C-1 6 13 7 20 2c2 15-3 20-16 16ZM3 22 15 10',
 production:'M9 3h6m-5 0v7L3 20q0 1 2 1h14q2 0 2-1l-7-10V3M7 15h10',
 notoriety:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 calcolatore:'M5 2h14v20H5zM8 6h8v3H8zM9 13h.5m5 0h.5M9 17h.5m5 0h.5',
 confronta:'M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4',
 timers:'M12 6a8 8 0 1 0 .01 0M9 2h6m-3 0v4m6 2 2-2m-8 4v4l3 2',
 favorites:'M5 3h14v18l-7-5-7 5z',
 fonti:'M4 3h11l5 5v13H4zM14 3v6h6M8 13h8m-8 4h6',
 chevron:'M6 9l6 6 6-6',search:'M10 3a7 7 0 1 0 .01 0M15 15l6 6',
 menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M19 5 5 19',
 build:'M2 21h20M4 21V9l8-6 8 6v12M8 21v-8h8v8',
 furniture:'M5 12V5h14v7M2 10h4v5h12v-5h4v9H2zM5 19v2m14-2v2',
 gadget:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3'
};
paths.settings='M3 6h5m4 0h9M3 12h10m4 0h4M3 18h3m4 0h11M8 4h4v4H8zM13 10h4v4h-4zM6 16h4v4H6z';
paths['confronta-veicoli']='M3 9l2-5h10l2 5v6H3zM4 9h12M6 12h1m6 0h1M5 18h16m-3-3 3 3-3 3';
paths['confronta-armi']=paths.weapons;
paths['confronta-armature']=paths.armor;
export const icon=id=>'<svg width="20" height="20" aria-hidden="true" class="outline-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+(paths[id]||paths.items)+'"/></svg>';
export const rarities=['Common','Uncommon','Epic','Legendary','Exotic'];
export function rarityClass(grade){return rarities.includes(grade)?grade:'ungraded'}
import {t,locale} from './i18n.js';
export function navigation(groups,active,closed){
 const row=([id,,name,date])=>{
   const label=date?t(name)+' <span data-release="'+date+'">('+new Intl.DateTimeFormat(locale,{dateStyle:'long',timeZone:'UTC'}).format(new Date(date))+')</span>':t(name);
   return '<a data-category="'+id+'" class="nav-link '+(active===id?'active':'')+'" '+(active===id?'aria-current="page"':'')+' href="#/'+(id==='home'?'':id)+'">'+icon(id)+'<span>'+label+'</span></a>';
 };
 return groups.map(([title,entries],i)=>{
   const notes=entries.filter(entry=>entry[3]);
   const links=entries.map(entry=>{
     if(!entry[3])return row(entry);
     if(entry!==notes[0])return '';
     return '<button class="patch-toggle" type="button" data-nav="patches" aria-controls="nav-patches" aria-expanded="'+!closed.patches+'">'+icon('patches')+t('patches.title')+icon('chevron')+'</button>'+
       '<div id="nav-patches" '+(closed.patches?'hidden':'')+'>'+notes.map(row).join('')+'</div>';
   }).join('');
   return '<div class="nav-section"><button class="nav-group" data-nav="'+i+'" aria-controls="nav-'+i+'" aria-expanded="'+!closed[i]+'">'+t(title)+icon('chevron')+'</button>'+
     '<div id="nav-'+i+'" '+(closed[i]?'hidden':'')+'>'+links+'</div></div>';
 }).join('');
}
