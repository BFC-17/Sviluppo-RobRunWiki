import {patches} from './patches.js';
import {locale,t} from './i18n.js';
import {byId,esc,heading,objectLink} from './ui.js';

const relations={
 'small-update-2026-12-29':[['raid',8],['vehicles',9],['land-plot-title-uncommon',5],['land-plot-title-epic',5],['land-plot-title-legendary',5],
   ['settlement-title-uncommon',5],['settlement-title-epic',5],['settlement-title-legendary',5]],
 'hotfix-2026-12-11':[['notoriety',1]],
 'update-2026-12-10':[['notoriety',1]],
 'update-2026-12-04':[['mesh-fence-uncommon',5]],
 'update-2026-12-01':[['electronic-fuse-exotic',4]],
 'patch-2026-11-17':[['shipments',2],['eviction-right-exotic',7]],
 'first-changes-2026-11-04':[['vehicle-buletti-soltempra',9],['glass-cutter-legendary',10],['shipments',6]]
};

export function officialPatchNotes(patch){
 const date=new Intl.DateTimeFormat(locale,{dateStyle:'long',timeZone:'UTC'}).format(new Date(patch.date));
 const url='https://store.steampowered.com/news/app/4262460/view/'+patch.event;
 return '<details class="panel copy"'+(patch.id==='christmas'?'':' open')+'><summary>'+esc(t('patches.official'))+' · <time datetime="'+patch.date+'">'+esc(date)+'</time></summary>'+
   '<p><a class="link" href="'+url+'">Steam · '+esc(patch.officialTitle)+' ↗</a></p>'+
   '<ul>'+patch.notes[locale].map(note=>'<li>'+esc(note)+'</li>').join('')+'</ul></details>';
}

export function patchPage(patch){
 const records=(relations[patch.id]||[]).map(([id])=>byId.get(id)).filter(Boolean);
 return heading('patches.'+patch.id)+officialPatchNotes(patch)+
   (records.length?'<div class="holiday-items">'+records.map(record=>objectLink(record)).join('')+'</div>':'');
}

export function patchReferences(id){
 const refs=patches.flatMap(patch=>(relations[patch.id]||[]).filter(([target])=>target===id)
   .map(([,index])=>'<p><a class="link" href="#/'+patch.id+'">'+esc(t('patches.'+patch.id))+' · '+patch.date+' ↗</a><br>'+esc(patch.notes[locale][index])+'</p>'));
 return refs.length?'<details class="panel copy"><summary>'+esc(t('patches.title'))+'</summary>'+refs.join('')+'</details>':'';
}
