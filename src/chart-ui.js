import {db,state,save,tip} from './ui.js';
import {chartRules,curvePoints,shot} from './compare-model.js';

export const rules=chartRules(db.comparison,state);
export function pointOptions(samples){
  const active=rules.showMeasurements?'samples':rules.showCurves?'curves':'ends';
  const modes=[['curves','Curve documentate'],['ends','Solo estremi'],['samples','Campioni ogni 25 m · stima']];
  return '<div class="point-options" role="group" aria-label="Dati del grafico">'+modes.map(([value,label])=>
    '<label class="simulation"><input type="radio" name="curve-mode" value="'+value+'" data-curve-mode '+(value==='samples'?samples:'')+
    (active===value?' checked':'')+'>'+tip(label)+'</label>'
  ).join('')+'</div>';
}
export function selectMode(mode){
  state.gameSamples=mode==='samples';
  state.endpointsOnly=mode==='ends';
  save();
}
export function thresholdsFor(row){
  const {range,end}=shot(row,1,rules);
  const mid=curvePoints(row,rules);
  const limits=[['Danno pieno',range]];
  for(const [i,[meters,value]] of mid.entries()){
    limits.push([value===rules.plateaus[row.id][1]?'Danno minimo':'Soglia '+(i+1),meters]);
  }
  if(end!=null)limits.push([mid.length&&mid.at(-1)[1]>rules.plateaus[row.id][1]?'Danno minimo':'Fine tabella',end]);
  return limits;
}
