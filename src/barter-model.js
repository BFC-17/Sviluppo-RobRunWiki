// Un solo elenco genera gli indici dei materiali e delle ricompense.
export function barterIndex(trades,byId){
 const used=new Map(),obtained=new Map(),seen=new Set(),gameKeys=new Set();
 function index(map,part,trade){
   const {item,quantity}=part;
   if(byId.get(item)?.kind!=='item'||!Number.isSafeInteger(quantity)||quantity<=0)
     throw Error('Voce Barter non valida · '+item);
   if(!map.has(item))map.set(item,[]);
   map.get(item).push(trade);
 }
 for(const trade of trades){
   if(!trade.gameKey||typeof trade.gameKey!=='string'||gameKeys.has(trade.gameKey))throw Error('ID Barter non valido · '+trade.gameKey);
   gameKeys.add(trade.gameKey);
   const ids=trade.give.map(p=>p.item);
   const key=JSON.stringify([trade.receive.item,trade.receive.quantity,trade.give.map(p=>[p.item,p.quantity]).sort()]);
   if(!ids.length||new Set(ids).size!==ids.length||seen.has(key))throw Error('Ricetta Barter non valida · '+key);
   seen.add(key);
   index(obtained,trade.receive,trade);
   for(const p of trade.give)index(used,p,trade);
 }
 return {used,obtained};
}
