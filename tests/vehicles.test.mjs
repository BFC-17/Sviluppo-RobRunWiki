import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {database} from '../src/catalog.js';
const get=path=>JSON.parse(readFileSync(new URL('../'+path,import.meta.url)));
const original=globalThis.fetch;
globalThis.fetch=async path=>({ok:true,json:()=>get(path)});
const db=await database();
globalThis.fetch=original;
import {vehicleEngine,stockChanges,combinedStat,steeringDifference,vehicleSummary,families,difference,percentage,direction} from '../src/vehicle-model.js';
const m=vehicleEngine(db),id='vehicle-fukurou-tensa',guard='vehicle-longhorn-guard';
const parts={Intercooler0:'intercooler-epic',Turbo0:'turbo-kit-epic',ECU0:'improved-ecu-epic'};
const c={vehicle:id,slots:parts};
test('Fukurou Tensa Epic identica da tre schede, configuratore e link',()=>{
 const plan=m.plan(c);
 assert.equal(plan.spending,226500);assert.equal(plan.investment,426500);
 assert.equal(plan.values['Velocità (km/h)'],89.82);
 assert.equal(plan.values['Accelerazione (indice)'],9.2);
 assert.deepEqual(plan.contributions['Accelerazione (indice)'].map(r=>r.amount),[.5,.5]);
 for(const p of Object.values(parts)){
   const {slot,runs,active}=m.levels(c,p);
   assert.deepEqual(runs[active],plan);
   assert.equal(runs.length,slot.options.length+1);
   for(const run of runs)for(const [k,v] of Object.entries(parts))if(k!==slot.id)assert.equal(run.cfg.slots[k],v);
 }
 const pair=[m.stock(guard),c];
 assert.deepEqual(m.decode(m.share(pair).split('/').at(-1)),pair);
 assert.deepEqual(m.load(JSON.parse(m.serialize(pair))),pair);
 assert.equal(m.plan(pair[0]).investment,null);
 assert.throws(()=>m.serialize([c,{vehicle:guard,slots:parts}]));
 assert.throws(()=>m.serialize([c,c,c,c,c]));
 assert.throws(()=>m.serialize([c,{vehicle:id,slots:{ECU0:parts.Turbo0}}]));
 assert.equal(m.plan(m.preset(guard,'max')).slots.length,0);
});
test('Velocità di serie e geometria dipendono dal profilo specifico della finitura',()=>{
 const exact={
   'vehicle-longhorn-guard':100.98,'vehicle-longhorn-wild-guard':115.2,
   'vehicle-longhorn-outrider':102.6,'vehicle-fukurou-spark':75.6
 };
 for(const {car,profile:p} of m.models.values()){
   if(!p)continue;
   const stats=vehicleSummary(db,car);
   assert.equal(Math.round(stats['Velocità (km/h)']),car.stats['Velocità (km/h)']);
   assert.ok(p.track>0&&p.track<p.wheelbase);
   assert.equal(stats['Carreggiata (m)'],p.track);
   if(exact[car.id]){
     assert.equal(stats['Velocità (km/h)'],exact[car.id]);
     assert.equal(stats['Velocità potenziata (km/h)'],null);
   }
 }
 const spark=m.plan(m.stock('vehicle-fukurou-spark'));
 assert.equal(spark.profile.view,'fukurou_spark_6');
 assert.equal(spark.profile.handlingKey,'fukurou_spark_1');
 assert.equal(spark.profile.wheelsKey,'fukurou_spark_2');
 assert.equal(spark.values['Passo (m)'],2.63639);
 assert.equal(spark.values['Carreggiata (m)'],1.38106);
});
test('Romanov R8, il limite lineare resta distinto dalla velocità orizzontale',()=>{
 const aircraft=m.plan(m.stock('vehicle-romanov-r8')),v=aircraft.values;
 assert.equal(v['Velocità (km/h)'],null);
 assert.equal(v['Limite di velocità lineare (m/s)'],35);
 assert.equal(v['Inclinazione massima (°)'],50);
 assert.equal(v['Avviamento (ms)'],7000);
 assert.equal(v['Arresto motore (ms)'],7000);
 assert.equal(v['Massa (kg)'],780);
 assert.equal(aircraft.slots.length,0);
 assert.equal(direction('Carreggiata (m)'),0);
});
test('12 profili, 17 componenti, tutti i livelli e vincoli per slot',()=>{
 assert.equal(m.models.size,12);assert.equal(m.parts.size,17);
 let total=0;
 for(const {car,count,slots} of m.models.values()){
   const c=m.preset(car.id,'max'),stock=m.plan(m.stock(car.id));
   assert.equal(stock.capacity,car.capacity);assert.equal(m.plan(c).capacity,car.maxCapacity);
   total+=count;
   for(const s of slots)for(const p of s.options){
     assert.equal(p.list,p.record.list);
     assert.equal(p.price,p.item==='brake-rotor-uncommon'?null:p.list);
     const single=m.plan(m.stock(car.id,{[s.id]:p.item}));
     assert.equal(single.spending,p.price);
     assert.equal(single.investment,p.price==null?null:car.price+p.price);
     if(s.family==='Bagagliaio')assert.equal(single.gains['Celle bagagliaio'],p.delta[0]*6);
     if(s.family==='Portacarichi')assert.equal(single.capacity,car.capacity+p.delta[0]);
     if(s.family==='ECU'){
       const raw=db['vehicle-reference'].speed[car.id];
       assert.equal(single.values['Velocità (km/h)'],Number((raw[p.level]*3.6).toFixed(3)));
       assert.equal(Math.round(raw[0]*3.6),car.stats['Velocità (km/h)']);
       assert.equal(Number(p.delta[0].toFixed(1)),single.tuning.parts.find(a=>a.item===p.item).delta[0]);
     }
     if(s.family==='Turbo'||s.family==='Intercooler')assert.equal(single.gains['Accelerazione (indice)'],p.delta[0]);
     const {runs,active,slot}=m.levels(c,p.item);
     for(const run of runs)for(const k in c.slots)if(k!==slot.id)assert.equal(run.cfg.slots[k],c.slots[k]);
     if(p.price===null)assert.equal(runs[active].spending,null);
     else assert.equal(runs[active].spending-runs[0].spending,p.price);
   }
 }
 assert.equal(m.parts.get('cargo-rack-epic').length,6);
 assert.equal(percentage(4,0),null);assert.equal(percentage(4,2),100);assert.equal(difference(null,4),null);
 assert.equal(direction('Totale'),-1);assert.equal(direction('Marce'),0);
 console.log(total,'assegnazioni distinte per slot inclusi i profili Stock');
});
test('Radio Legendary per modello e Brake Rotor privo di prezzo di acquisto',()=>{
 let confirmed=0,priced=0,radioCount=0;
 for(const {car,count,pricedCount,slots,profile} of m.models.values()){
   confirmed+=count;priced+=pricedCount;
   const slot=slots.find(s=>s.family==='Radio');
   if(!slot){assert.equal(count,1);continue}
   radioCount++;
   assert.equal(profile.radio,true);
   const item='police-radio-legendary';
   assert.equal(m.preset(car.id,1).slots[slot.id],item);
   assert.equal(m.preset(car.id,'max').slots[slot.id],item);
   const radio=m.plan(m.stock(car.id,{[slot.id]:item}));
   assert.equal(radio.spending,300000);
   assert.throws(()=>m.clean(m.stock(car.id,{[slot.id]:'police-radio-epic'}),true));
   const combined=m.plan(m.stock(car.id,{[slot.id]:item,Freni0:'brake-rotor-uncommon'}));
   assert.equal(combined.spending,null);assert.equal(combined.investment,null);
   assert.equal(combined.partial,300000);
   assert.equal(combined.estimate.investment,car.price+311500);
   assert.equal(combined.estimate.withUnlock,car.price+car.unlockTotal+311500);
 }
 assert.equal(radioCount,7);
 assert.equal(confirmed,710213);assert.equal(priced,473477);
});
test('11 modelli di serie, indici, trasmissione e dati delle 41 marce',()=>{
 const cars=[...m.models.values()].filter(c=>c.profile);
 assert.equal(cars.length,11);
 const rental=m.plan(m.stock('vehicle-fukurou-spark'));
 assert.equal(rental.values.Noleggio,0);
 assert.equal(rental.investment,null);
 assert.equal(rental.values.Veicolo,null);
 assert.equal(cars.reduce((sum,c)=>sum+c.profile.gears.length,0),41);
 for(const {car,profile:p} of cars){
   const v=m.plan(m.stock(car.id)).values;
   assert.equal(p.url,'https://robrun.city/vehicles/'+car.id.slice(8));
   assert.equal(p.gears.length,car.stats.Marce);
   assert.equal(p.gears.at(-1)[1],car.stats['Velocità (km/h)']);
   assert.ok(p.gears.every(([f,k],i)=>f>0&&k>(p.gears[i-1]?.[1]||0)));
   assert.equal(v['Massa (kg)'],p.mass);assert.equal(direction('Massa (kg)'),0);
   assert.equal(v['Cambio marcia (ms)'],p.shift);assert.equal(direction('Cambio marcia (ms)'),-1);
   assert.equal(v['Ripartizione anteriore (%)'],p.front);
   assert.equal(v['Maneggevolezza · indice'],p.bars[2]);
   assert.equal(v['Aderenza Stock · anteriore'],p.tires[0]);
   assert.equal(v['Aderenza Stock · posteriore'],p.tires[1]);
 }
 const v=m.plan(c).values;
 assert.equal(v['Massa (kg)'],1350);assert.equal(v['Cambio marcia (ms)'],100);
 assert.equal(v['Aderenza in curva · anteriore'],2.34);
 assert.equal(v['Maneggevolezza · indice'],30);
});
test('Un prezzo mancante lascia il subtotale verificabile',()=>{
 const m2=vehicleEngine(db),p=m2.models.get(id).slots[0].options[0];
 p.price=null;
 const result=m2.plan(m2.stock(id,{...parts,ECU0:p.item}));
 assert.equal(result.spending,null);assert.equal(result.partial,151500);assert.equal(result.investment,null);
});
test('Statistiche rapide e pagine usano la stessa precisione del configuratore',()=>{
 for(const car of db.vehicles){
   const stats=vehicleSummary(db,car);
   const stock=m.plan(m.stock(car.id));
   for(const [key,value] of Object.entries(stats)){
     if(key==='Velocità potenziata (km/h)'){
       if(value!=null)assert.equal(value,m.plan(m.preset(car.id,'max')).values['Velocità (km/h)']);
     }else assert.equal(stock.values[key],value,car.id+' '+key);
   }
 }
});
test('Turbo e Intercooler, tutte le 63 combinazioni confrontate con le schede di entrambi gli slot',()=>{
 let count=0;
 const stat='Accelerazione (indice)';
 for(const {car,tuning,slots} of m.models.values()){
   if(!tuning)continue;
   const opts=key=>[null,...slots.find(s=>s.family===key).options];
   for(const turbo of opts('Turbo'))for(const cooler of opts('Intercooler')){
     const cfg=m.stock(car.id,{Turbo0:turbo?.item,Intercooler0:cooler?.item});
     const gain=[turbo,cooler].filter(Boolean).reduce((s,p)=>s+Math.round(100*tuning.parts.find(t=>t.item===p.item).delta[0]),0);
     const expected=(Math.round(car.stats[stat]*100)+gain)/100;
     assert.equal(m.plan(cfg).values[stat],expected);
     for(const p of [turbo,cooler].filter(Boolean)){
       const {runs,active}=m.levels(cfg,p.item);
       assert.equal(runs[active].values[stat],expected);
       assert.equal(runs[active].gains[stat],gain/100);
     }
     count++;
   }
 }
 assert.equal(count,63);
});
test('Decimali, unità, dati ignoti e tipo del modificatore',()=>{
 const calc=(base,...args)=>combinedStat(base,args.map(amount=>({amount})),'m/s²');
 assert.equal(calc('8,2 m/s²','+0.5 m/s^2','+0,5 m/s²').value,9.2);
 assert.equal(calc(8.2,0.0000000123,0).value,8.2000000123);
 assert.equal(calc('8.2').value,8.2);
 for(const bad of [null,undefined,'','N/A','10 %','3 km/h',Infinity,NaN])assert.equal(calc(8,bad).value,null);
 assert.deepEqual(calc(null,.5,.5),{gain:1,value:null});
 assert.equal(combinedStat(80,[{kind:'percent',amount:'12,5%'}]).value,90);
 assert.equal(combinedStat(80,[{kind:'factor',amount:'×1.5'}]).value,120);
 assert.equal(combinedStat(80,[{kind:'factor',amount:2},{amount:5}]).value,null);
});
test('Aderenza per asse, 63 combinazioni, nessuna somma fra coefficienti diversi',()=>{
 const stock=m.plan(m.stock(id));
 assert.equal(stock.values['Frenata anteriore (%)'],65);
 assert.equal(stock.values['Avviamento (ms)'],1000);
 assert.equal(stock.values['Attesa fra cambi (ms)'],200);
 assert.equal(stock.values['Freno a mano (m/s²)'],2.15);
 assert.equal(stock.values['Accelerazione in retromarcia (m/s²)'],8);
 assert.deepEqual(stock.profile.blocked,[2.34,2.5]);
 assert.deepEqual(stock.profile.tires,[2.34,2.46]);
 let count=0;
 for(const {car,tuning,profile,slots} of m.models.values()){
   if(!profile)continue;
   assert.equal(profile.blocked.length,2);
   assert.ok(profile.blocked.every(Number.isFinite));
   assert.deepEqual(families.Sterzo.map(k=>m.plan(m.stock(car.id)).values[k]),profile.tires);
   if(!tuning)continue;
   const opts=family=>[null,...slots.find(s=>s.family===family).options];
   for(const rack of opts('Sterzo'))for(const rotor of opts('Freni')){
     const cfg=m.stock(car.id,{Sterzo0:rack?.item,Freni0:rotor?.item});
     const p=m.plan(cfg);
     for(const i of [0,1]){
       const block=families.Freni[i],lateral=families.Sterzo[i];
       const gain=rotor?rotor.delta[i]:0;
       const total=(Math.round(1e5*profile.blocked[i])+Math.round(1e5*gain))/1e5;
       assert.equal(p.values[block],total);
       const grip=(Math.round(1e5*profile.tires[i])+Math.round(1e5*(rack?rack.delta[i]:0)))/1e5;
       assert.equal(p.values[lateral],grip);
       assert.equal(p.gains[lateral],rack?.delta[i]);
       assert.equal(p.gains[block],rotor?.delta[i]);
     }
     for(const part of [rack,rotor].filter(Boolean)){
       const {runs,active}=m.levels(cfg,part.item);
       assert.deepEqual(runs[active].values,p.values);
       assert.deepEqual(runs[active].gains,p.gains);
     }
     count++;
   }
 }
 assert.equal(count,63);
 const van=m.plan(m.stock('vehicle-longhorn-van',{Freni0:'brake-rotor-uncommon',Sterzo0:'steering-rack-epic'}));
 assert.equal(van.values[families.Freni[1]],1.76125);
 assert.equal(van.gains[families.Sterzo[0]],.0525);
});

test('Aderenza laterale, differenze esatte tra i livelli su entrambi gli assi',()=>{
 let comparisons=0;
 for(const {car,tuning} of m.models.values()){
   if(!tuning)continue;
   const {runs}=m.levels(m.stock(car.id),'steering-rack-epic');
   for(const a of runs)for(const b of runs)for(const k of families.Sterzo){
     const x=a.picks.length?a.gains[k]:0,y=b.picks.length?b.gains[k]:0;
     assert.equal(difference(a.values[k],b.values[k]),difference(x,y));
     assert.equal(steeringDifference(a,b,k),difference(x,y));
     comparisons++;
   }
 }
 assert.equal(comparisons,126);
 const [base,a,b]=m.levels(m.stock(id),'steering-rack-epic').runs;
 const key=families.Sterzo[0];
 assert.equal(steeringDifference(b,a,key),.0525);
 assert.equal(steeringDifference(a,b,key),-.0525);
 assert.equal(steeringDifference(a,m.plan(m.stock('vehicle-longhorn-van')),key),null);
 assert.equal(steeringDifference(a,base,families.Freni[0]),null);
 a.gains[key]=null;
 assert.equal(steeringDifference(b,a,key),null);
 a.gains[key]=.0525;
 a.contributions[key][0].kind='percent';
 assert.equal(steeringDifference(b,a,key),null);
});
test('Differenze Stock, unità distinte e sezioni di ciascun incremento',()=>{
 const stock=m.plan(m.stock(id)),tensa=m.plan(c);
 const rows=stockChanges([m.plan(m.stock(guard)),tensa]);
 assert.equal(rows.length,2);
 const speed=rows.find(r=>r.key==='Velocità (km/h)');
 assert.equal(speed.cells[1].gain,6.12);
 const drive=rows.find(r=>r.key==='Accelerazione (indice)');
 assert.equal(drive.cells[0].gain,0);
 assert.equal(drive.cells[1].gain,1);
 assert.equal(drive.cells[1].percent,percentage(9.2,8.2));
 assert.equal(drive.cells[1].combined,true);
 assert.deepEqual(drive.cells[1].segments,[{part:parts.Intercooler0,amount:.5},{part:parts.Turbo0,amount:.5}]);
 const rack=m.plan(m.stock(id,{Sterzo0:'steering-rack-epic'}));
 const [front,rear]=stockChanges([stock,rack,m.plan(m.stock(guard))]);
 assert.deepEqual(front.cells.map(c=>c.gain),[0,.0525,0]);
 assert.deepEqual(rear.cells.map(c=>c.gain),[0,.15,0]);
 assert.deepEqual([front.cells[1].bonusOnly,front.cells[1].percent],[false,percentage(2.3925,2.34)]);
 assert.equal(rear.cells[1].percent,percentage(2.61,2.46));
 assert.deepEqual(stockChanges([stock,m.plan(m.stock(id,{Radio0:'police-radio-legendary'}))]),[]);
 const missing=vehicleEngine(db);
 missing.models.get(id).slots.find(s=>s.family==='Intercooler').options[0].delta[0]=null;
 const gap=stockChanges([stock,missing.plan(c)]).find(r=>r.key==='Accelerazione (indice)').cells[1];
 assert.deepEqual([gap.gain,gap.percent,gap.combined,gap.segments],[null,null,false,[]]);
});
test('Una base laterale ignota resta distinta dalla base a ruote bloccate',()=>{
 const conf=m.stock(id,{Sterzo0:'steering-rack-epic'});
 const ref=structuredClone(db['vehicle-reference']),p=ref.driving[id];
 const engine=vehicleEngine({...db,'vehicle-reference':ref});
 const [front,rear]=families.Sterzo;
 p.tires=[null,'2,46'];
 let plan=engine.plan(conf);
 assert.equal(plan.values[front],null);
 assert.equal(plan.values[rear],2.61);
 assert.equal(steeringDifference(plan,engine.plan(m.stock(id)),front),.0525);
 assert.equal(plan.values[families.Freni[0]],2.34);
 const gap=stockChanges([plan])[0].cells[0];
 assert.deepEqual([gap.gain,gap.percent,gap.bonusOnly],[.0525,null,true]);
 p.tireKey='profilo-non-censito';
 plan=engine.plan(conf);
 assert.equal(plan.values[rear],null);
 assert.equal(plan.gains[rear],.15);
});

test('Christmas Update · posti della vettura standard e varianti di servizio',()=>{
 const police=db.vehicles.filter(v=>v.type==='Police car');
 assert.deepEqual(Object.fromEntries(police.map(v=>[v.id,v.stats.Posti])),{
   'vehicle-longhorn-guard':2,'vehicle-longhorn-wild-guard':2,'vehicle-longhorn-outrider':4
 });
 for(const v of police){
   assert.equal(v.capacity,0);
   assert.equal(v.maxCapacity,0);
 }
});
