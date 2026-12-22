import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {economy} from '../src/economy.js';
import {productionScenario,schedule,stationCycle,stationModules} from '../src/production-model.js';
const db=Object.fromEntries(['items','cargo','rules','recipes','module-effects'].map(k=>[k,JSON.parse(readFileSync('data/'+k+'.json'))]));
const engine=economy(db.rules);
const farm=f=>stationCycle(db,engine,'plants',f,1);
const lab=f=>stationCycle(db,engine,'production',f,1);
test('Quattro tavoli, bonus additivi sul tempo di crescita, raccolta separata',()=>{
 const full={Fan:'on','UV Lamp':'on','Water Pump':'on',bushes:6,bags:2};
 const rows=[full,structuredClone(full),{},structuredClone(full)];
 rows[3].Fan='off';
 const plan=schedule(rows.map(f=>({...farm(f),wait:0})));
 assert.deepEqual(plan.jobs.map(j=>j.ms),[1830000,1830000,3605000,2262000]);
 assert.equal(plan.finish,3605000);assert.equal(plan.next,1830000);assert.equal(plan.units,39);
 assert.equal(plan.materials[0].required,19);
});
test('Laboratorio, competenza dei moduli, capacità e resa ignota',()=>{
 assert.equal(stationModules(db,'production',{stage:'concentrate'}).length,1);
 assert.equal(stationModules(db,'production',{reactor:'Legendary',stage:'concentrate'}).length,3);
 const f={stage:'powder'};
 assert.equal(lab(f).units,null);
 assert.equal(lab(f).ms-lab({...f,'laboratory-scales-uncommon':'on'}).ms,20000);
 assert.equal(schedule([{...lab(f),wait:0}],5).missingYield,true);
});
test('Cicli eterogenei, disponibilità e tempi residui, mai somma dei paralleli',()=>{
 const rows=[{...lab({stage:'concentrate'}),wait:60000},{...lab({reactor:'Epic',stage:'concentrate'}),wait:0}];
 const plan=schedule(rows,15,{[rows[0].input]:2});
 assert.deepEqual(plan.jobs.map(j=>j.cycles),[1,2]);
 assert.equal(plan.units,16);assert.equal(plan.cycles,3);assert.equal(plan.finish,106*60000);
 assert.equal(plan.materials[0].missing,1);assert.ok(plan.shortage);
 assert.equal(schedule([{...rows[0],wait:null}],4).finish,null);
 assert.equal(schedule([rows[1],rows[1]],6).cycles,1);
});
import {makeTimer,togglePause,startCycleTimers,restartTimer} from '../src/timer-model.js';
import {remaining} from '../src/production-model.js';
test('Timer assoluto, pausa persistita, ripresa dopo sospensione e scadenza',()=>{
 const timer=makeTimer('a',10000,5000);
 assert.equal(remaining(timer,10000),5000);
 assert.ok(togglePause(timer,10000));
 const restored=JSON.parse(JSON.stringify(timer));
 assert.equal(remaining(restored,500000),5000);
 assert.ok(togglePause(restored,500000));
 assert.equal(restored.end,505000);assert.equal(remaining(restored,600000),0);
 assert.equal(togglePause(restored,600000),false);
});
test('Nessuna duplicazione del timer di una postazione. Durata congelata',()=>{
 const rows=[{id:'one',config:{Fan:'on'}},{id:'two',config:{}}];
 const s={level:1,stations:{plants:rows},timers:[],planner:{},forms:{}};
 assert.equal(startCycleTimers(db,engine,s,'plants',rows,10),2);
 rows[0].config.Fan='off';
 assert.equal(s.timers[0].end,3173010);
 assert.equal(startCycleTimers(db,engine,s,'plants',rows,11),0);
});
test('Durata dal singolo risultato e capacità indipendente per tutte le nove coppie',()=>{
 const tiers=['Uncommon','Epic','Legendary'];
 const times=[3600000,3180000,2696000],sizes=[4,6,8];
 for(const [i,reactor] of tiers.entries()){
   assert.equal(lab({stage:'concentrate',reactor}).ms,times[i]);
   assert.equal(lab({reactor}).ms,times[i]+3600000);
   for(const [j,freezer] of tiers.entries()){
     const config={reactor,freezer,stage:'crystals'};
     const result=lab(config);
     assert.equal(result.units,sizes[i]);
     assert.equal(result.ms,times[i]+(i>j?2:1)*3600000);
     assert.deepEqual(result.phases.map(p=>p.count),[sizes[i],i>j?2:1]);
     const scenario=productionScenario(db,engine,'production','Uncommon',config,1);
     assert.equal(scenario.investment,[40000,300000,700000][i]+[20000,90000,250000][j]);
     assert.equal(scenario.cycleMs,result.ms);
   }
 }
 const full=lab({reactor:'Legendary',freezer:'Uncommon',stage:'powder',district:'on',
   'Quality Refrigerant':'on','Improved Evaporator':'on','laboratory-scales-uncommon':'on',powderYield:2});
 assert.deepEqual(full.phases.map(p=>p.ms),[2156800,3981600,32000]);
 assert.equal(full.units,16);
});

test('Riavvio della stessa postazione, durata originale, pause e conflitti',()=>{
 const timer=makeTimer('Tavolo A',1200,0,'a',12);
 const state={timers:[timer]};
 const id=timer.id;
 assert.ok(restartTimer(state,timer,2000));
 assert.deepEqual(timer,{id,name:'Tavolo A',units:12,station:'a',duration:1200,end:3200});
 togglePause(timer,2100);
 assert.ok(restartTimer(state,timer,2400));
 assert.equal(timer.end,3600);
 assert.equal(timer.remaining,undefined);
 const next=makeTimer('Tavolo A',800,4000,'a',4);
 state.timers.push(next);
 assert.equal(restartTimer(state,timer,4050),false);
 togglePause(next,4100);
 assert.equal(restartTimer(state,timer,4200),false);
 assert.equal(timer.end,3600);
 assert.equal(restartTimer(state,{end:15},5000),false);
});
