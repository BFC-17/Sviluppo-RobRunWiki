import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('percentuali e barre del checkpoint corrispondono alle verifiche elencate',()=>{
  const markdown=readFileSync(new URL('../PROGRESS.md',import.meta.url),'utf8');
  const lines=markdown.split(/\r?\n/);
  const criteria=s=>s==='—'?0:s.split(' · ').length;
  const result=(done,total)=>{
    const filled=Math.floor(10*done/total);
    return {percent:Math.round(100*done/total),bar:'█'.repeat(filled)+'░'.repeat(10-filled)};
  };
  let done=0,total=0;
  for(const line of lines){
    const fields=line.split('|').map(s=>s.trim());
    if(!['Completata','In sviluppo','Da implementare'].includes(fields[2]))continue;
    const passed=criteria(fields[4]),pending=criteria(fields[5]);
    const {percent,bar}=result(passed,passed+pending);
    assert.equal(fields[3],'`'+bar+'` '+percent+'%',fields[1]);
    done+=passed;total+=passed+pending;
  }
  assert.ok(total>0);
  const summary=lines.find(s=>s.startsWith('**Completamento complessivo'));
  const {percent,bar}=result(done,total);
  assert.ok(summary.includes(percent+'%')&&summary.includes(bar)&&summary.includes(done+' verifiche soddisfatte su '+total+'.'));
  assert.match(markdown,/Ultimo aggiornamento \*\*\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2} [+-]\d{2}:\d{2} \(Europe\/Rome\)\*\*/);
});
