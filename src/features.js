// Snapshot 4055. Nessun peso documentato né valori per queste metriche.
// Riattivare solo con dati per variante e fonte nella stessa build.
export const features=Object.freeze({
 itemWeight:false,
 unavailableStats:['Resistenza','Rinculo','Durabilità','Penalità di movimento','Precisione (%)','Velocità del proiettile','Distanza massima']
});
export function visibleStat(name){
 return ['Peso','Weight'].includes(name)?features.itemWeight:!features.unavailableStats.includes(name);
}
