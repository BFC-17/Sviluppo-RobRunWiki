// Registro ordinato per data civile di rilascio, indipendente dal fuso del browser.
export const patches=[
 {id:'christmas',title:'Christmas Update',date:'2026-12-18'}
].sort((a,b)=>b.date.localeCompare(a.date));
export const patchEntries=patches.map(({id,title,date})=>[id,'',title,date]);
